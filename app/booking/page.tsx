import { Suspense } from "react";
import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/app/lib/auth";
import { prisma } from "@/app/lib/prisma";
import FormBooking from "./form";

type SearchParams = Promise<{ lapanganId?: string }>;

async function Isi({ searchParams }: { searchParams: SearchParams }) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  const { lapanganId } = await searchParams;
  const data = await prisma.lapangan.findMany({
    where: { statusAktif: true },
    orderBy: { nama: "asc" },
  });

  if (data.length === 0) return <p className="mt-8 text-gray-500">Belum ada lapangan yang bisa dipesan.</p>;

  const lapangan = data.map((l) => ({
    id: l.id,
    label: `${l.nama} (Rp${Number(l.hargaPerJam).toLocaleString("id-ID")}/jam)`,
  }));

  return <FormBooking lapangan={lapangan} terpilih={lapanganId} />;
}

export default function BookingPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <main className="min-h-screen bg-[#f7f8f5] px-5 py-12">
      <div className="mx-auto max-w-lg rounded-3xl bg-white p-8 shadow-xl">
        <h1 className="text-3xl font-bold text-[#14231d]">Booking lapangan</h1>
        <Link href="/booking/riwayat" className="mt-3 inline-block text-sm text-[#6b9e25] underline">
          Lihat riwayat booking
        </Link>
        <Suspense fallback={<p className="mt-8 text-gray-500">Memuat...</p>}>
          <Isi searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
}
