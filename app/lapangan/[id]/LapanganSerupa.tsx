import Link from "next/link";
import { prisma } from "@/app/lib/prisma";
import { formatRupiah, gambarLapangan } from "@/app/lib/lapangan";

export default async function LapanganSerupa({
  jenisLapanganId,
  jenisNama,
  idSaatIni,
}: {
  jenisLapanganId: number;
  jenisNama: string;
  idSaatIni: number;
}) {
  const serupa = await prisma.lapangan.findMany({
    where: {
      statusAktif: true,
      jenisLapanganId,
      id: { not: idSaatIni },
    },
    include: { jenisLapangan: true },
    orderBy: { createdAt: "desc" },
    take: 3,
  });

  if (serupa.length === 0) return null;

  return (
    <section className="mt-16">
      <h2 className="text-2xl font-bold">Lapangan {jenisNama} lainnya</h2>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {serupa.map((l) => (
          <Link
            key={l.id}
            href={`/lapangan/${l.id}`}
            className="group overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="h-40 overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={gambarLapangan(l.jenisLapangan.nama)}
                alt={l.nama}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-4">
              <h3 className="font-bold">{l.nama}</h3>
              <p className="mt-1 text-sm text-gray-500">{l.lokasi}</p>
              <p className="mt-3 font-bold text-lime-600">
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
    </section>
  );
}