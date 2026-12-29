"use client";

export default function ErrorLapangan({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="mx-auto max-w-2xl px-6 py-24 text-center">
      <h1 className="text-2xl font-bold">Gagal memuat lapangan</h1>
      <p className="mt-2 text-gray-600">
        Terjadi masalah saat mengambil data. Periksa koneksi lalu coba lagi.
      </p>
      <button
        type="button"
        onClick={() => reset()}
        className="mt-6 rounded-xl bg-[#14231d] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#263d32]"
      >
        Coba lagi
      </button>
    </main>
  );
}
