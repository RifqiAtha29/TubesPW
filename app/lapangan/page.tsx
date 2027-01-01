import { Suspense } from "react";
import Link from "next/link";
import { prisma } from "@/app/lib/prisma";
import { formatRupiah, gambarLapangan } from "@/app/lib/lapangan";
import type { Prisma } from "@/app/generated/prisma/client";

export const metadata = { title: "Cari Lapangan | Courtly" };

const PER_HALAMAN = 6;

const URUTAN = {
  terbaru: { createdAt: "desc" },
  termurah: { hargaPerJam: "asc" },
  termahal: { hargaPerJam: "desc" },
} as const;

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function satu(v: string | string[] | undefined) {
  return Array.isArray(v) ? v[0] : v;
}

function banyak(v: string | string[] | undefined) {
  return Array.isArray(v) ? v : v ? [v] : [];
}

function angka(v: string | undefined) {
  if (!v) return undefined;
  const n = Number(v);
  return Number.isFinite(n) && n >= 0 ? n : undefined;
}

export default function KatalogLapanganPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <p className="text-sm font-bold uppercase tracking-widest text-lime-600">
        Katalog
      </p>
      <h1 className="mt-2 text-4xl font-bold">Cari Lapangan</h1>
      <p className="mt-2 text-gray-600">
        Temukan lapangan olahraga yang cocok untuk jadwal mainmu.
      </p>

      <Suspense fallback={<KerangkaKatalog />}>
        <HasilKatalog searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

function KerangkaKatalog() {
  return (
    <div className="mt-8">
      <div className="h-36 animate-pulse rounded-2xl bg-white shadow-sm" />
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="overflow-hidden rounded-2xl bg-white shadow-sm"
          >
            <div className="h-48 animate-pulse bg-gray-200" />
            <div className="space-y-3 p-5">
              <div className="h-5 w-3/4 animate-pulse rounded bg-gray-200" />
              <div className="h-4 w-1/2 animate-pulse rounded bg-gray-200" />
              <div className="h-5 w-1/3 animate-pulse rounded bg-gray-200" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

async function HasilKatalog({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;

  const keyword = (satu(sp.q) ?? "").trim();
  const jenisId = Number(satu(sp.jenis));
  const jenisValid = Number.isInteger(jenisId) && jenisId > 0;
  const urutRaw = satu(sp.urut) ?? "terbaru";
  const urutKey = urutRaw in URUTAN ? (urutRaw as keyof typeof URUTAN) : "terbaru";
  const min = angka(satu(sp.min));
  const max = angka(satu(sp.max));
  const fasilitasIds = banyak(sp.fasilitas)
    .map(Number)
    .filter((n) => Number.isInteger(n) && n > 0);
  const halamanReq = Number(satu(sp.page));

  const where: Prisma.LapanganWhereInput = {
    statusAktif: true,
    ...(jenisValid ? { jenisLapanganId: jenisId } : {}),
    ...(keyword
      ? {
          OR: [
            { nama: { contains: keyword, mode: "insensitive" } },
            { lokasi: { contains: keyword, mode: "insensitive" } },
          ],
        }
      : {}),
    ...(min !== undefined || max !== undefined
      ? {
          hargaPerJam: {
            ...(min !== undefined ? { gte: min } : {}),
            ...(max !== undefined ? { lte: max } : {}),
          },
        }
      : {}),
    ...(fasilitasIds.length > 0
      ? {
          AND: fasilitasIds.map((id) => ({
            fasilitas: { some: { fasilitasId: id } },
          })),
        }
      : {}),
  };

  const [daftarJenis, daftarFasilitas, total] = await Promise.all([
    prisma.jenisLapangan.findMany({ orderBy: { nama: "asc" } }),
    prisma.fasilitas.findMany({ orderBy: { nama: "asc" } }),
    prisma.lapangan.count({ where }),
  ]);

  const totalHalaman = Math.max(1, Math.ceil(total / PER_HALAMAN));
  const halaman =
    Number.isInteger(halamanReq) && halamanReq >= 1
      ? Math.min(halamanReq, totalHalaman)
      : 1;

  const lapangan = await prisma.lapangan.findMany({
    where,
    include: {
      jenisLapangan: true,
      fasilitas: { include: { fasilitas: true } },
    },
    orderBy: URUTAN[urutKey],
    skip: (halaman - 1) * PER_HALAMAN,
    take: PER_HALAMAN,
  });

  const adaFilter =
    keyword !== "" ||
    jenisValid ||
    min !== undefined ||
    max !== undefined ||
    fasilitasIds.length > 0 ||
    urutKey !== "terbaru";

  function buatHref(page: number) {
    const p = new URLSearchParams();
    if (keyword) p.set("q", keyword);
    if (jenisValid) p.set("jenis", String(jenisId));
    if (urutKey !== "terbaru") p.set("urut", urutKey);
    if (min !== undefined) p.set("min", String(min));
    if (max !== undefined) p.set("max", String(max));
    fasilitasIds.forEach((id) => p.append("fasilitas", String(id)));
    if (page > 1) p.set("page", String(page));
    const s = p.toString();
    return s ? `/lapangan?${s}` : "/lapangan";
  }

  const inputClass =
    "rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-lime-500 focus:ring-2 focus:ring-lime-100";

  return (
    <>
      <form
        method="get"
        className="mt-8 space-y-4 rounded-2xl bg-white p-4 shadow-sm"
      >
        <div className="grid gap-3 md:grid-cols-[1fr_200px_200px]">
          <input
            type="search"
            name="q"
            defaultValue={keyword}
            placeholder="Cari nama atau lokasi..."
            className={inputClass}
          />
          <select
            name="jenis"
            defaultValue={jenisValid ? String(jenisId) : ""}
            className={inputClass}
          >
            <option value="">Semua olahraga</option>
            {daftarJenis.map((j) => (
              <option key={j.id} value={j.id}>
                {j.nama}
              </option>
            ))}
          </select>
          <select name="urut" defaultValue={urutKey} className={inputClass}>
            <option value="terbaru">Terbaru</option>
            <option value="termurah">Harga termurah</option>
            <option value="termahal">Harga termahal</option>
          </select>
        </div>

        <div className="grid gap-3 md:grid-cols-[200px_200px_1fr]">
          <input
            type="number"
            name="min"
            min={0}
            defaultValue={min ?? ""}
            placeholder="Harga minimum"
            className={inputClass}
          />
          <input
            type="number"
            name="max"
            min={0}
            defaultValue={max ?? ""}
            placeholder="Harga maksimum"
            className={inputClass}
          />
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {daftarFasilitas.map((f) => (
              <label
                key={f.id}
                className="flex items-center gap-2 text-sm text-gray-700"
              >
                <input
                  type="checkbox"
                  name="fasilitas"
                  value={f.id}
                  defaultChecked={fasilitasIds.includes(f.id)}
                  className="h-4 w-4 accent-lime-600"
                />
                {f.nama}
              </label>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button
            type="submit"
            className="rounded-xl bg-[#14231d] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#263d32]"
          >
            Cari
          </button>
          {adaFilter && (
            <Link
              href="/lapangan"
              className="text-sm font-semibold text-lime-600 hover:underline"
            >
              Reset filter
            </Link>
          )}
        </div>
      </form>

      <p className="mt-6 text-sm text-gray-500">
        {total} lapangan ditemukan
        {total > 0 && ` · halaman ${halaman} dari ${totalHalaman}`}
      </p>

      {lapangan.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-gray-300 bg-white p-12 text-center">
          <p className="font-semibold">Lapangan tidak ditemukan</p>
          <p className="mt-1 text-sm text-gray-500">
            Coba ubah kata kunci atau filter yang dipakai.
          </p>
          <Link
            href="/lapangan"
            className="mt-4 inline-block text-sm font-semibold text-lime-600 hover:underline"
          >
            Reset filter
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {lapangan.map((l) => {
            const tampil = l.fasilitas.slice(0, 3);
            const sisa = l.fasilitas.length - tampil.length;
            return (
              <Link
                key={l.id}
                href={`/lapangan/${l.id}`}
                className="group overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative h-48 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={gambarLapangan(l.jenisLapangan.nama)}
                    alt={l.nama}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#14231d] px-3 py-1 text-xs font-bold uppercase text-lime-400">
                    {l.jenisLapangan.nama}
                  </span>
                </div>
                <div className="p-5">
                  <h2 className="text-lg font-bold">{l.nama}</h2>
                  <p className="mt-1 text-sm text-gray-500">{l.lokasi}</p>

                  {tampil.length > 0 && (
                    <div className="mt-3 flex flex-wrap items-center gap-1.5">
                      {tampil.map(({ fasilitas }) => (
                        <span
                          key={fasilitas.id}
                          className="rounded-full bg-lime-50 px-2.5 py-0.5 text-xs font-medium text-lime-700"
                        >
                          {fasilitas.nama}
                        </span>
                      ))}
                      {sisa > 0 && (
                        <span className="px-1 text-xs text-gray-500">
                          +{sisa}
                        </span>
                      )}
                    </div>
                  )}

                  <p className="mt-4 text-lg font-bold text-lime-600">
                    {formatRupiah(Number(l.hargaPerJam))}
                    <span className="text-sm font-normal text-gray-500">
                      {" "}
                      / jam
                    </span>
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      )}

      {totalHalaman > 1 && (
        <nav className="mt-10 flex items-center justify-center gap-4 text-sm">
          {halaman > 1 ? (
            <Link
              href={buatHref(halaman - 1)}
              className="rounded-xl border border-gray-200 bg-white px-4 py-2 font-semibold hover:border-lime-500"
            >
              ← Sebelumnya
            </Link>
          ) : (
            <span className="rounded-xl border border-gray-100 px-4 py-2 text-gray-400">
              ← Sebelumnya
            </span>
          )}
          <span className="text-gray-500">
            Halaman {halaman} dari {totalHalaman}
          </span>
          {halaman < totalHalaman ? (
            <Link
              href={buatHref(halaman + 1)}
              className="rounded-xl border border-gray-200 bg-white px-4 py-2 font-semibold hover:border-lime-500"
            >
              Berikutnya →
            </Link>
          ) : (
            <span className="rounded-xl border border-gray-100 px-4 py-2 text-gray-400">
              Berikutnya →
            </span>
          )}
        </nav>
      )}
    </>
  );
}