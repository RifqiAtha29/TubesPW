import Link from "next/link";
import { auth } from "@/app/lib/auth";
import { prisma } from "@/app/lib/prisma";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function AdminDashboard() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/login");
  }

  if (session.user.role !== "ADMIN") {
    redirect("/");
  }

  const [totalPengguna, totalLapangan, totalBooking] =
    await Promise.all([
      prisma.user.count(),
      prisma.lapangan.count(),
      prisma.booking.count(),
    ]);

  const statistik = [
    {
      judul: "Total Pengguna",
      jumlah: totalPengguna,
      deskripsi: "Jumlah seluruh pengguna Courtly.",
      link: "/admin/users",
      tombol: "Lihat Pengguna",
    },
    {
      judul: "Total Lapangan",
      jumlah: totalLapangan,
      deskripsi: "Lihat daftar dan jenis lapangan.",
      link: "/admin/lapangan",
      tombol: "Lihat Lapangan",
    },
    {
      judul: "Total Booking",
      jumlah: totalBooking,
      deskripsi: "Lihat seluruh transaksi booking.",
      link: "/admin/booking",
      tombol: "Lihat Booking",
    },
  ];

  return (
    <main className="min-h-screen bg-gray-100 p-6 text-gray-900 md:p-10">
      <div className="mx-auto max-w-7xl">
        {/* Header Dashboard */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-950">
              Dashboard Admin
            </h1>
            <p className="mt-2 text-gray-600">
              Selamat datang, {session.user.name}!
            </p>
          </div>

          <Link
            href="/"
            className="rounded-xl bg-green-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-800"
          >
            ← Kembali ke Beranda
          </Link>
        </div>

        {/* Statistik */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {statistik.map((item) => (
            <div
              key={item.judul}
              className="rounded-2xl bg-white p-6 shadow-sm"
            >
              <h2 className="text-lg font-semibold text-gray-700">
                {item.judul}
              </h2>

              <p className="mt-4 text-4xl font-bold text-green-800">
                {item.jumlah}
              </p>

              <p className="mt-3 text-sm text-gray-500">
                {item.deskripsi}
              </p>

              <Link
                href={item.link}
                className="mt-6 inline-block rounded-xl bg-green-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-800"
              >
                {item.tombol} →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
