import Link from "next/link";
import { auth } from "@/app/lib/auth";
import { prisma } from "@/app/lib/prisma";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function AdminLapanganPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/login");
  }

  if (session.user.role !== "ADMIN") {
    redirect("/");
  }

  const lapangan = await prisma.lapangan.findMany({
    include: {
      jenisLapangan: true,
      fasilitas: {
        include: {
          fasilitas: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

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
            Daftar Lapangan
          </h1>

          <p className="mt-2 text-gray-600">
            Informasi seluruh lapangan yang tersedia di Courtly.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-100 p-6">
            <h2 className="text-lg font-bold text-gray-950">
              Daftar Lapangan ({lapangan.length})
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-100 text-gray-700">
                <tr>
                  <th className="p-4 font-semibold">Nama Lapangan</th>
                  <th className="p-4 font-semibold">Jenis Olahraga</th>
                  <th className="p-4 font-semibold">Lokasi</th>
                  <th className="p-4 font-semibold">Harga / Jam</th>
                  <th className="p-4 font-semibold">Fasilitas</th>
                  <th className="p-4 font-semibold">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {lapangan.map((item) => (
                  <tr
                    key={item.id}
                    className="text-gray-800 transition hover:bg-green-50"
                  >
                    <td className="p-4 font-semibold">{item.nama}</td>

                    <td className="p-4">
                      {item.jenisLapangan.nama}
                    </td>

                    <td className="p-4">{item.lokasi}</td>

                    <td className="p-4 font-medium">
                      Rp
                      {Number(item.hargaPerJam).toLocaleString("id-ID")}
                    </td>

                    <td className="p-4">
                      {item.fasilitas.length > 0
                        ? item.fasilitas
                            .map((f) => f.fasilitas.nama)
                            .join(", ")
                        : "-"}
                    </td>

                    <td className="p-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          item.statusAktif
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {item.statusAktif ? "Aktif" : "Tidak Aktif"}
                      </span>
                    </td>
                  </tr>
                ))}

                {lapangan.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      className="p-8 text-center text-gray-500"
                    >
                      Belum ada data lapangan.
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