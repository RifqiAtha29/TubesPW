import Link from "next/link";

export default function LapanganLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#f8faf9] text-[#14231d]">
      <header className="sticky top-0 z-50 border-b border-gray-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-2xl font-bold">
            courtly<span className="text-lime-500">.</span>
          </Link>
          <nav className="flex items-center gap-8 text-sm font-medium text-gray-600">
            <Link href="/" className="transition hover:text-lime-600">
              Beranda
            </Link>
            <Link href="/lapangan" className="text-lime-600">
              Cari Lapangan
            </Link>
          </nav>
        </div>
      </header>
      {children}
    </div>
  );
}