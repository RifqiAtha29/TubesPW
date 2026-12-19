import Link from "next/link";

export default function LapanganTidakDitemukan() {
  return (
    <main className="mx-auto max-w-xl px-6 py-24 text-center">
      <h1 className="text-3xl font-bold">Lapangan tidak ditemukan</h1>
      <p className="mt-2 text-gray-500">
        Lapangan ini tidak ada atau sudah tidak aktif.
      </p>
      <Link
        href="/lapangan"
        className="mt-6 inline-block rounded-xl bg-[#14231d] px-6 py-3 text-sm font-semibold text-white"
      >
        Kembali ke katalog
      </Link>
    </main>
  );
}