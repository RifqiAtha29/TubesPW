"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/app/lib/auth-client";

export default function Navbar() {
  const router = useRouter();

  const { data: session, isPending } = authClient.useSession();

  async function handleLogout() {
    await authClient.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        <Link href="/" className="text-2xl font-bold text-[#14231d]">
          courtly<span className="text-lime-500">.</span>
        </Link>

        <div className="hidden items-center gap-8 text-sm font-medium text-gray-600 md:flex">
          <Link href="/" className="transition hover:text-lime-600">
            Beranda
          </Link>

          <Link href="/lapangan" className="transition hover:text-lime-600">
            Cari Lapangan
          </Link>

          <Link href="/tentang" className="transition hover:text-lime-600">
            Tentang Kami
          </Link>
        </div>

        <div className="flex items-center gap-3">
          {isPending ? (
            <div className="h-10 w-24 animate-pulse rounded-xl bg-gray-100" />
          ) : session?.user ? (
            <>
              <span className="hidden text-sm font-semibold text-[#14231d] sm:block">
                Halo, {session.user.name}
              </span>

              {session.user.role === "ADMIN" && (
                <Link
                  href="/admin"
                  className="rounded-xl bg-lime-400 px-4 py-2.5 text-sm font-bold text-[#14231d] transition hover:bg-lime-500"
                >
                  Dashboard Admin
                </Link>
              )}

              <button
                onClick={handleLogout}
                className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-xl px-4 py-2.5 text-sm font-semibold text-[#14231d] transition hover:bg-gray-100"
              >
                Login
              </Link>

              <Link
                href="/register"
                className="rounded-xl bg-[#14231d] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#263d32]"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}