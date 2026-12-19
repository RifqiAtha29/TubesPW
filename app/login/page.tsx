"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/app/lib/auth-client";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await authClient.signIn.email({
        email,
        password,
        callbackURL: "/",
      });

      if (result.error) {
        setError(result.error.message || "Email atau password salah.");
        return;
      }

      router.push("/");
      router.refresh();
    } catch {
      setError("Terjadi kesalahan. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition focus:border-lime-500 focus:ring-2 focus:ring-lime-100";

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f8f5] px-5 py-12">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl md:grid-cols-2">

        {/* LEFT PANEL */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-[#14231d] p-12 text-white md:flex">
          <Link href="/" className="text-2xl font-bold">
            courtly<span className="text-lime-400">.</span>
          </Link>

          <div className="relative z-10">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-lime-400">
              Welcome to Courtly
            </p>

            <h1 className="text-5xl font-bold leading-tight">
              Ready to play?
              <br />
              Let&apos;s get you
              <br />
              <span className="text-lime-400">back in the game.</span>
            </h1>

            <p className="mt-6 max-w-sm text-sm leading-7 text-gray-300">
              Temukan lapangan favoritmu, atur jadwal bermain, dan nikmati
              pengalaman booking yang lebih mudah bersama Courtly.
            </p>
          </div>

          <p className="text-sm text-gray-400">
            © 2026 Courtly. All rights reserved.
          </p>

          <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full border-[50px] border-lime-400/10" />
        </div>

        {/* LOGIN FORM */}
        <div className="flex flex-col justify-center px-7 py-12 sm:px-12 lg:px-16">
          <Link href="/" className="mb-10 text-2xl font-bold text-[#14231d] md:hidden">
            courtly<span className="text-lime-500">.</span>
          </Link>

          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-lime-600">
              Welcome back
            </p>

            <h2 className="text-3xl font-bold text-[#14231d]">
              Login to your account
            </h2>

            <p className="mt-3 text-sm text-gray-500">
              Masuk untuk melanjutkan booking lapangan favoritmu.
            </p>
          </div>

          <form onSubmit={handleLogin} className="mt-9 space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Email address
              </label>

              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@email.com"
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Password
              </label>

              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password"
                className={inputClass}
              />
            </div>

            {error && (
              <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[#14231d] py-4 font-semibold text-white transition hover:bg-[#263d32] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Memproses..." : "Login"}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-gray-500">
            Belum punya akun?{" "}
            <Link
              href="/register"
              className="font-semibold text-[#6b9e25] hover:underline"
            >
              Daftar sekarang
            </Link>
          </p>

          <Link
            href="/"
            className="mt-8 text-center text-sm text-gray-400 hover:text-gray-700"
          >
            ← Kembali ke beranda
          </Link>
        </div>
      </div>
    </main>
  );
}
