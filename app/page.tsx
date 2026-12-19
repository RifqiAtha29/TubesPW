import Link from "next/link";
import Navbar from "@/app/components/Navbar";



const sports = [
  { name: "Futsal", icon: "⚽", venues: "12 Lapangan" },
  { name: "Badminton", icon: "🏸", venues: "18 Lapangan" },
  { name: "Basket", icon: "🏀", venues: "8 Lapangan" },
  { name: "Tenis", icon: "🎾", venues: "6 Lapangan" },
  { name: "Voli", icon: "🏐", venues: "9 Lapangan" },
];

const venues = [
  {
    name: "Arena Futsal Premium",
    location: "Bandung, Jawa Barat",
    category: "FUTSAL",
    price: "150.000",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=900",
  },
  {
    name: "Grand Badminton Center",
    location: "Bandung, Jawa Barat",
    category: "BADMINTON",
    price: "75.000",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=900",
  },
  {
    name: "Urban Basketball Court",
    location: "Cimahi, Jawa Barat",
    category: "BASKET",
    price: "120.000",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=900",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8faf9] text-[#14231d]">
      <Navbar />
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#14231d]">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=2000"
            alt="Lapangan olahraga"
            className="h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#14231d] via-[#14231d]/90 to-[#14231d]/30" />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-28 md:grid-cols-2 md:py-36">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-lime-300/30 bg-lime-300/10 px-4 py-2 text-xs font-semibold tracking-wide text-lime-300">
              <span className="h-2 w-2 rounded-full bg-lime-400" />
              THE NEW WAY TO PLAY
            </div>

            <h1 className="max-w-xl text-5xl leading-[1.1] font-black tracking-tight text-white md:text-7xl">
              Find your
              <br />
              game. <span className="text-lime-400">Book</span>
              <br />
              your court.
            </h1>

            <p className="mt-7 max-w-lg text-base leading-8 text-gray-300 md:text-lg">
              Temukan lapangan olahraga terbaik di sekitarmu.
              Booking lebih mudah, bermain lebih seru bersama Courtly.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/lapangan"
                className="rounded-full bg-lime-400 px-7 py-4 text-sm font-bold text-[#14231d] transition hover:bg-lime-300"
              >
                Cari Lapangan →
              </Link>
              <Link
                href="#kategori"
                className="rounded-full border border-white/30 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Jelajahi Olahraga
              </Link>
            </div>

            <div className="mt-14 flex gap-10">
              <div>
                <p className="text-3xl font-black text-white">50+</p>
                <p className="mt-1 text-sm text-gray-400">Lapangan tersedia</p>
              </div>
              <div>
                <p className="text-3xl font-black text-white">5</p>
                <p className="mt-1 text-sm text-gray-400">Jenis olahraga</p>
              </div>
              <div>
                <p className="text-3xl font-black text-white">24/7</p>
                <p className="mt-1 text-sm text-gray-400">Booking online</p>
              </div>
            </div>
          </div>

          <div className="hidden md:block">
            <div className="ml-auto max-w-md rounded-3xl border border-white/15 bg-white/10 p-3 shadow-2xl backdrop-blur-sm">
              <img
                src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=900"
                alt="Lapangan sepak bola"
                className="h-[390px] w-full rounded-2xl object-cover"
              />
              <div className="flex items-center justify-between px-3 py-5">
                <div>
                  <p className="font-bold text-white">Your next game starts here.</p>
                  <p className="mt-1 text-sm text-gray-300">Book. Play. Repeat.</p>
                </div>
                <span className="rounded-full bg-lime-400 px-4 py-2 text-xs font-black text-[#14231d]">
                  COURTLY
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEARCH */}
      <section className="relative z-10 mx-auto -mt-8 max-w-6xl px-6">
        <div className="grid gap-4 rounded-2xl bg-white p-5 shadow-xl shadow-black/5 md:grid-cols-4 md:items-end">
          <div>
            <label className="mb-2 block text-xs font-bold tracking-wide text-gray-500">
              LOKASI
            </label>
            <input
              type="text"
              placeholder="Cari kota atau lokasi"
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-lime-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-bold tracking-wide text-gray-500">
              OLAHRAGA
            </label>
            <select className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-lime-500">
              <option>Semua olahraga</option>
              <option>Futsal</option>
              <option>Badminton</option>
              <option>Basket</option>
              <option>Tenis</option>
              <option>Voli</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-xs font-bold tracking-wide text-gray-500">
              TANGGAL
            </label>
            <input
              type="date"
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-lime-500"
            />
          </div>

          <Link
            href="/lapangan"
            className="rounded-xl bg-[#14231d] px-5 py-3.5 text-center text-sm font-bold text-white transition hover:bg-lime-700"
          >
            Cari Lapangan →
          </Link>
        </div>
      </section>

      {/* CATEGORY */}
      <section id="kategori" className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-black tracking-[0.2em] text-lime-700">
              EXPLORE SPORTS
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight md:text-4xl">
              Main olahraga favoritmu
            </h2>
            <p className="mt-3 text-sm text-gray-500">
              Pilih olahraga dan temukan tempat bermain terbaik.
            </p>
          </div>
          <Link href="/lapangan" className="text-sm font-bold text-lime-700 hover:text-lime-800">
            Lihat semua →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
          {sports.map((sport) => (
            <Link
              key={sport.name}
              href="/lapangan"
              className="group rounded-2xl border border-gray-100 bg-white p-6 transition hover:-translate-y-1 hover:border-lime-300 hover:shadow-lg"
            >
              <span className="text-4xl">{sport.icon}</span>
              <h3 className="mt-5 font-bold">{sport.name}</h3>
              <p className="mt-1 text-xs text-gray-500">{sport.venues}</p>
              <p className="mt-5 text-sm font-bold text-lime-700 transition group-hover:translate-x-1">
                Jelajahi →
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* POPULAR VENUES */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-black tracking-[0.2em] text-lime-700">
                TOP DESTINATIONS
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-tight md:text-4xl">
                Lapangan pilihan
              </h2>
              <p className="mt-3 text-sm text-gray-500">
                Tempat bermain pilihan untuk pengalaman olahraga terbaik.
              </p>
            </div>
            <Link href="/lapangan" className="text-sm font-bold text-lime-700 hover:text-lime-800">
              Lihat semua lapangan →
            </Link>
          </div>

          <div className="grid gap-7 md:grid-cols-3">
            {venues.map((venue) => (
              <article
                key={venue.name}
                className="group overflow-hidden rounded-2xl border border-gray-100 bg-white transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={venue.image}
                    alt={venue.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-2 text-[10px] font-black tracking-wider">
                    {venue.category}
                  </span>
                  <span className="absolute right-4 top-4 rounded-full bg-white px-3 py-2 text-xs font-bold">
                    ★ {venue.rating}
                  </span>
                </div>

                <div className="p-6">
                  <p className="text-xs text-gray-500">📍 {venue.location}</p>
                  <h3 className="mt-3 text-lg font-bold">{venue.name}</h3>
                  <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-5">
                    <div>
                      <p className="text-xs text-gray-500">Mulai dari</p>
                      <p className="mt-1 text-lg font-black">
                        Rp{venue.price}
                        <span className="text-xs font-normal text-gray-500"> / jam</span>
                      </p>
                    </div>
                    <Link
                      href="/lapangan"
                      className="rounded-full bg-[#14231d] px-5 py-3 text-xs font-bold text-white transition hover:bg-lime-700"
                    >
                      Booking →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-lime-400 px-6 py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 md:flex-row">
          <div>
            <p className="text-xs font-black tracking-[0.2em] text-[#334d1b]">
              READY TO PLAY?
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#14231d] md:text-5xl">
              Lapangan impianmu
              <br />
              hanya sejauh satu klik.
            </h2>
          </div>
          <Link
            href="/register"
            className="rounded-full bg-[#14231d] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#263d31]"
          >
            Mulai Booking Sekarang →
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#14231d] px-6 py-14 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
          <div>
            <Link href="/" className="text-3xl font-black tracking-tight">
              courtly<span className="text-lime-400">.</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-7 text-gray-400">
              Platform booking lapangan olahraga yang membuat pengalaman
              bermain menjadi lebih mudah dan praktis.
            </p>
          </div>

          <div>
            <h3 className="font-bold">Navigasi</h3>
            <div className="mt-5 flex flex-col gap-3 text-sm text-gray-400">
              <Link href="/" className="hover:text-lime-400">
                Beranda
              </Link>
              <Link href="/lapangan" className="hover:text-lime-400">
                Cari Lapangan
              </Link>
              <Link href="/tentang" className="hover:text-lime-400">
                Tentang Kami
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-bold">Courtly</h3>
            <p className="mt-5 text-sm leading-7 text-gray-400">
              Book your court.
              <br />
              Find your game.
              <br />
              Enjoy every moment.
            </p>
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-7 text-center text-xs text-gray-500">
          © 2026 Courtly. All rights reserved.
        </div>
      </footer>
    </main>
  );
}