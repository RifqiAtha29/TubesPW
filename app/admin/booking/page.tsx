import Link from "next/link";
import { auth } from "@/app/lib/auth";
import { prisma } from "@/app/lib/prisma";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function AdminBookingPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/login");
  }

  if (session.user.role !== "ADMIN") {
    redirect("/");
  }

  const bookings = await prisma.booking.findMany({
    include: {
      user: {
        select: {
          name: true,
          email: true,
        },
      },
      lapangan: {
        include: {
          jenisLapangan: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  function formatTanggal(tanggal: Date) {
    return new Intl.DateTimeFormat("id-ID", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(tanggal);
  }

  function formatHarga(harga: number) {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(harga);
  }

  function warnaStatus(status: string) {
    switch (status) {
      case "PENDING":
        return "bg-yellow-100 text-yellow-800";
      case "CONFIRMED":
        return "bg-green-100 text-green-800";
      case "CANCELLED":
        return "bg-red-100 text-red-800";
      case "COMPLETED":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6 text-gray-900 md:p-8">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/admin"
          className="inline-block rounded-xl bg-green-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-800"
        >
          ← Kembali ke Dashboard
        </Link>

        <div className="mb-8 mt-6">
          <h1 className="text-3xl font-bold text-gray-950">
            Daftar Booking
          </h1>

          <p className="mt-2 text-gray-600">
            Informasi seluruh pemesanan lapangan di Courtly.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-100 p-6">
            <h2 className="text-lg font-bold text-gray-950">
              Daftar Booking ({bookings.length})
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-100 text-gray-700">
                <tr>
                  <th className="p-4 font-semibold">Pengguna</th>
                  <th className="p-4 font-semibold">Lapangan</th>
                  <th className="p-4 font-semibold">Jenis Olahraga</th>
                  <th className="p-4 font-semibold">Mulai</th>
                  <th className="p-4 font-semibold">Selesai</th>
                  <th className="p-4 font-semibold">Total Harga</th>
                  <th className="p-4 font-semibold">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {bookings.map((booking) => (
                  <tr
                    key={booking.id}
                    className="text-gray-800 transition hover:bg-green-50"
                  >
                    <td className="p-4">
                      <p className="font-semibold">
                        {booking.user.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {booking.user.email}
                      </p>
                    </td>

                    <td className="p-4 font-medium">
                      {booking.lapangan.nama}
                    </td>

                    <td className="p-4">
                      {booking.lapangan.jenisLapangan.nama}
                    </td>

                    <td className="p-4">
                      {formatTanggal(booking.mulai)}
                    </td>

                    <td className="p-4">
                      {formatTanggal(booking.selesai)}
                    </td>

                    <td className="p-4 font-medium">
                      {formatHarga(Number(booking.totalHarga))}
                    </td>

                    <td className="p-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${warnaStatus(
                          booking.status
                        )}`}
                      >
                        {booking.status}
                      </span>
                    </td>
                  </tr>
                ))}

                {bookings.length === 0 && (
                  <tr>
                    <td
                      colSpan={7}
                      className="p-8 text-center text-gray-500"
                    >
                      Belum ada data booking.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}