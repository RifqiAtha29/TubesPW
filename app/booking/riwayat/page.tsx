import { Suspense } from "react";
import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/app/lib/auth";
import { ambilRiwayat } from "../data";
import KartuBooking from "./kartu-booking";

async function Daftar() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  const bookings = await ambilRiwayat(session.user.id);
  const sekarang = new Date();

  if (bookings.length === 0) return <p className="mt-8 text-gray-500">Belum ada booking.</p>;

  return (
    <ul className="mt-8 divide-y divide-gray-200">
      {bookings.map((b) => (
        <KartuBooking
          key={b.id}
          booking={b}
          bisaDibatalkan={(b.status === "PENDING" || b.status === "CONFIRMED") && b.mulai > sekarang}
        />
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
