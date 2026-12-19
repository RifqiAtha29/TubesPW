import { Suspense } from "react";
import Link from "next/link";
import { prisma } from "@/app/lib/prisma";
import { formatRupiah, gambarLapangan } from "@/app/lib/lapangan";

export const metadata = { title: "Cari Lapangan | Courtly" };

type SearchParams = Promise<{ q?: string; jenis?: string; urut?: string }>;

const URUTAN = {
  terbaru: { createdAt: "desc" },
  termurah: { hargaPerJam: "asc" },
  termahal: { hargaPerJam: "desc" },
} as const;

const inputClass =
  "rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-lime-500 focus:ring-2 focus:ring-lime-100";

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

      <Suspense
        fallback={
          <div className="mt-8 h-20 animate-pulse rounded-2xl bg-gray-100" />
        }
      >
        <HasilKatalog searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function HasilKatalog({ searchParams }: { searchParams: SearchParams }) {
  const { q = "", jenis = "", urut = "terbaru" } = await searchParams;
  const keyword = q.trim();
  const jenisId = Number(jenis);
  const jenisValid = Number.isInteger(jenisId) && jenisId > 0;
  const urutKey = urut in URUTAN ? (urut as keyof typeof URUTAN) : "terbaru";

  const [daftarJenis, lapangan] = await Promise.all([
    prisma.jenisLapangan.findMany({ orderBy: { nama: "asc" } }),
    prisma.lapangan.findMany({
      where: {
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
      },
      include: { jenisLapangan: true },
      orderBy: URUTAN[urutKey],
    }),
  ]);

  return (
    <>
      <form
        method="get"
        className="mt-8 grid gap-3 rounded-2xl bg-white p-4 shadow-sm md:grid-cols-[1fr_200px_200px_auto]"
      >
        <input
          type="search"
          name="q"
          defaultValue={keyword}
          placeholder="Cari nama atau lokasi..."
          className={inputClass}
        />
        <select
          name="jenis"
          defaultValue={jenisValid ? jenis : ""}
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
        <button
          type="submit"
          className="rounded-xl bg-[#14231d] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#263d32]"
        >
          Cari
        </button>
      </form>

      <p className="mt-6 text-sm text-gray-500">
        {lapangan.length} lapangan ditemukan
      </p>

      {lapangan.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-gray-300 bg-white p-12 text-center">
          <p className="font-semibold">Lapangan tidak ditemukan</p>
          <p className="mt-1 text-sm text-gray-500">
            Coba ubah kata kunci atau filter olahraga.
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
          {lapangan.map((l) => (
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
                <p className="mt-4 text-lg font-bold text-lime-600">
                  {formatRupiah(Number(l.hargaPerJam))}
                  <span className="text-sm font-normal text-gray-500">
                    {" "}
                    / jam
                  </span>
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}