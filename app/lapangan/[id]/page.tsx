import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/app/lib/prisma";
import { formatRupiah, gambarLapangan } from "@/app/lib/lapangan";
import LapanganSerupa from "./LapanganSerupa";

export const metadata = { title: "Detail Lapangan | Courtly" };

type Params = Promise<{ id: string }>;

export default function DetailLapanganPage({ params }: { params: Params }) {
  return (
    <Suspense
      fallback={
        <main className="mx-auto max-w-5xl px-6 py-12">
          <p className="text-sm text-gray-500">Memuat lapangan...</p>
        </main>
      }
    >
      <DetailLapangan params={params} />
    </Suspense>
  );
}

async function DetailLapangan({ params }: { params: Params }) {
  const { id } = await params;
  const lapanganId = Number(id);
  if (!Number.isInteger(lapanganId) || lapanganId <= 0) notFound();

  const lapangan = await prisma.lapangan.findFirst({
    where: { id: lapanganId, statusAktif: true },
    include: {
      jenisLapangan: true,
      fasilitas: { include: { fasilitas: true } },
    },
  });
  if (!lapangan) notFound();

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <Link
        href="/lapangan"
        className="text-sm font-semibold text-gray-500 hover:text-lime-600"
      >
        ← Kembali ke katalog
      </Link>

      <div className="mt-6 grid gap-10 md:grid-cols-[1.4fr_1fr]">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={gambarLapangan(lapangan.jenisLapangan.nama)}
            alt={lapangan.nama}
            className="h-80 w-full rounded-2xl object-cover"
          />

          <span className="mt-6 inline-block rounded-full bg-[#14231d] px-3 py-1 text-xs font-bold uppercase text-lime-400">
            {lapangan.jenisLapangan.nama}
          </span>
          <h1 className="mt-3 text-4xl font-bold">{lapangan.nama}</h1>
          <p className="mt-2 text-gray-500">{lapangan.lokasi}</p>

          {lapangan.deskripsi && (
            <p className="mt-6 leading-relaxed text-gray-700">
              {lapangan.deskripsi}
            </p>
          )}

          <h2 className="mt-8 text-lg font-bold">Fasilitas</h2>
          {lapangan.fasilitas.length === 0 ? (
            <p className="mt-2 text-sm text-gray-500">
              Belum ada data fasilitas.
            </p>
          ) : (
            <ul className="mt-3 flex flex-wrap gap-2">
              {lapangan.fasilitas.map(({ fasilitas }) => (
                <li
                  key={fasilitas.id}
                  className="rounded-full bg-lime-50 px-4 py-1.5 text-sm font-medium text-lime-700"
                >
                  {fasilitas.nama}
                </li>
              ))}
            </ul>
          )}
        </div>

        <aside className="h-fit rounded-2xl bg-white p-6 shadow-sm">
          <p className="text-sm text-gray-500">Harga sewa</p>
          <p className="mt-1 text-3xl font-bold text-lime-600">
            {formatRupiah(Number(lapangan.hargaPerJam))}
            <span className="text-base font-normal text-gray-500"> / jam</span>
          </p>
          <button
            type="button"
            disabled
            className="mt-6 w-full cursor-not-allowed rounded-xl bg-gray-200 py-3.5 text-sm font-semibold text-gray-500"
          >
            Booking segera hadir
          </button>
        </aside>
      </div>

      <Suspense fallback={null}>
        <LapanganSerupa
          jenisLapanganId={lapangan.jenisLapanganId}
          jenisNama={lapangan.jenisLapangan.nama}
          idSaatIni={lapangan.id}
        />
      </Suspense>
    </main>
  );
}