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

  // Mengambil statistik langsung dari database
  const [totalPengguna, totalLapangan, totalBooking] =
    await Promise.all([
      prisma.user.count(),
      prisma.lapangan.count(),
      prisma.booking.count(),
    ]);

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-3xl font-bold text-[#14231d]">
          Dashboard Admin
        </h1>

        <p className="mt-2 text-gray-600">
          Selamat datang, {session.user.name}!
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="text-sm font-medium text-gray-500">
              Total Pengguna
            </h2>
            <p className="mt-3 text-3xl font-bold">
              {totalPengguna}
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="text-sm font-medium text-gray-500">
              Total Lapangan
            </h2>
            <p className="mt-3 text-3xl font-bold">
              {totalLapangan}
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="text-sm font-medium text-gray-500">
              Total Booking
            </h2>
            <p className="mt-3 text-3xl font-bold">
              {totalBooking}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}