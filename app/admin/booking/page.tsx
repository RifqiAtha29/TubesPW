"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { authClient } from "@/app/lib/auth-client";

type Booking = {
  id: number;
  mulai: string;
  selesai: string;
  totalHarga: string;
  status: "PENDING" | "CONFIRMED" | "CANCELLED" | "COMPLETED";
  user: {
    name: string;
    email: string;
  };
  lapangan: {
    nama: string;
    jenisLapangan: {
      nama: string;
    };
  };
};

export default function AdminBookingPage() {
  const { data: session, isPending } = authClient.useSession();

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isPending) return;

    if (!session?.user || session.user.role !== "ADMIN") {
      window.location.href = "/";
      return;
    }

    async function fetchBookings() {
      try {
        const response = await fetch("/api/admin/booking");
        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Gagal mengambil data booking.");
        }

        setBookings(result.data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Terjadi kesalahan."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchBookings();
  }, [session, isPending]);

  if (isPending || loading) {
    return (
      <div className="min-h-screen bg-gray-100 p-8 text-gray-700">
        Memuat data booking...
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-100 p-8 font-medium text-red-700">
        {error}
      </div>
    );
  }

  function formatTanggal(tanggal: string) {
    return new Date(tanggal).toLocaleString("id-ID", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  }

  function formatHarga(harga: string) {
    return Number(harga).toLocaleString("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    });
  }

  function warnaStatus(status: Booking["status"]) {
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
        {/* Tombol Kembali */}
        <Link
          href="/admin"
          className="inline-block rounded-xl bg-green-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-800"
        >
          ← Kembali ke Dashboard
        </Link>

        {/* Header */}
        <div className="mb-8 mt-6">
          <h1 className="text-3xl font-bold text-gray-950">
            Daftar Booking
          </h1>

          <p className="mt-2 text-gray-600">
            Informasi seluruh pemesanan lapangan di Courtly.
          </p>
        </div>

        {/* Tabel Booking */}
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
                      {formatHarga(booking.totalHarga)}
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
