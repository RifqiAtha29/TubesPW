"use client";

import { authClient } from "@/app/lib/auth-client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type User = {
  id: string;
  name: string;
  email: string;
  role: string;
  createdAt: string;
};

export default function AdminUsersPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isPending) {
      if (!session?.user) {
        router.replace("/login");
      } else if (session.user.role !== "ADMIN") {
        router.replace("/");
      }
    }
  }, [session, isPending, router]);

  useEffect(() => {
    if (!isPending && session?.user?.role === "ADMIN") {
      async function fetchUsers() {
        try {
          const response = await fetch("/api/admin/users");
          const result = await response.json();

          if (response.ok) {
            setUsers(result.data);
          }
        } catch (error) {
          console.error("Gagal mengambil data pengguna:", error);
        } finally {
          setLoading(false);
        }
      }

      fetchUsers();
    }
  }, [session, isPending]);

  if (isPending || !session?.user || session.user.role !== "ADMIN") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100 text-gray-700">
        Memeriksa akses...
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6 text-gray-900 md:p-8">
      <div className="mx-auto max-w-7xl">
        {/* Tombol Kembali */}
        <button
          onClick={() => router.push("/admin")}
          className="mb-6 rounded-xl bg-green-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-800"
        >
          ← Kembali ke Dashboard
        </button>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-950">
            Manajemen Pengguna
          </h1>
          <p className="mt-2 text-gray-600">
            Daftar seluruh pengguna yang terdaftar di Courtly.
          </p>
        </div>

        {/* Tabel Pengguna */}
        <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
          <div className="border-b border-gray-100 p-6">
            <h2 className="text-lg font-bold text-gray-950">
              Daftar Pengguna ({users.length})
            </h2>
          </div>

          {loading ? (
            <p className="p-6 text-gray-500">
              Memuat data pengguna...
            </p>
          ) : users.length === 0 ? (
            <p className="p-6 text-gray-500">
              Belum ada pengguna terdaftar.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-100 text-gray-700">
                  <tr>
                    <th className="px-6 py-4 font-semibold">Nama</th>
                    <th className="px-6 py-4 font-semibold">Email</th>
                    <th className="px-6 py-4 font-semibold">Role</th>
                    <th className="px-6 py-4 font-semibold">
                      Tanggal Daftar
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {users.map((user) => (
                    <tr
                      key={user.id}
                      className="transition hover:bg-green-50"
                    >
                      <td className="px-6 py-4 font-medium text-gray-800">
                        {user.name}
                      </td>

                      <td className="px-6 py-4 text-gray-600">
                        {user.email}
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-bold ${
                            user.role === "ADMIN"
                              ? "bg-green-100 text-green-800"
                              : "bg-blue-100 text-blue-700"
                          }`}
                        >
                          {user.role}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-gray-600">
                        {new Date(user.createdAt).toLocaleDateString(
                          "id-ID",
                          {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          }
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
