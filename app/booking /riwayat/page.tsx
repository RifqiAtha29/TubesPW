import { Suspense } from "react";
import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/app/lib/auth";
import { prisma } from "@/app/lib/prisma";
import { batalkanBooking } from "../actions";
import TombolBatal from "./tombol-batal";

const waktu = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Jakarta",
});

async function Daftar() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  const bookings = await prisma.booking.findMany({
    where: { userId: session.user.id },
    include: { lapangan: true },
    orderBy: { mulai: "desc" },
  });

  if (bookings.length === 0) return <p className="mt-8 text-gray-500">Belum ada booking.</p>;

  return (
    <ul className="mt-8 divide-y divide-gray-200">
      {bookings.map((b) => (
        <li key={b.id} className="py-4 text-sm text-gray-600">
          <p className="text-base font-bold text-[#14231d]">{b.lapangan.nama}</p>
          <p>{waktu.format(b.mulai)} sampai {waktu.format(b.selesai)} WIB</p>
          <p>Rp{Number(b.totalHarga).toLocaleString("id-ID")}, status {b.status}</p>
          {(b.status === "PENDING" || b.status === "CONFIRMED") && b.mulai > new Date() && (
            <form action={batalkanBooking}>
              <input type="hidden" name="id" value={b.id} />
              <TombolBatal />
            </form>
          )}
        </li>
      ))}
    </ul>
  );
}

export default function RiwayatPage() {
  return (
    <main className="min-h-screen bg-[#f7f8f5] px-5 py-12">
      <div className="mx-auto max-w-2xl rounded-3xl bg-white p-8 shadow-xl">
        <h1 className="text-3xl font-bold text-[#14231d]">Riwayat booking</h1>
        <Link href="/booking" className="mt-3 inline-block text-sm text-[#6b9e25] underline">
          Booking lagi
        </Link>
        <Suspense fallback={<p className="mt-8 text-gray-500">Memuat...</p>}>
          <Daftar />
        </Suspense>
      </div>
    </main>
  );
}
