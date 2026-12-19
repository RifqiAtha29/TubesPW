import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../app/generated/prisma/client";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error("DATABASE_URL belum dikonfigurasi");

const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString }) });

const JENIS = ["Futsal", "Badminton", "Basket"];
const FASILITAS = ["Parkir", "Toilet", "Kantin", "Mushola", "Ruang Ganti", "Wi-Fi"];

const LAPANGAN = [
  {
    nama: "Arena Futsal Premium",
    jenis: "Futsal",
    lokasi: "Bandung, Jawa Barat",
    harga: 150000,
    deskripsi:
      "Arena Futsal Premium menawarkan lapangan futsal indoor dengan rumput sintetis berkualitas tinggi yang nyaman untuk bermain dan aman bagi sendi. Pencahayaan lampu yang terang dan merata membuat pertandingan tetap seru, baik untuk latihan rutin, sparring antar tim, maupun turnamen kecil bersama teman kantor atau komunitas. Tersedia ruang ganti yang bersih, area parkir yang luas, dan kantin yang siap melengkapi waktu istirahat di sela pertandingan. Lokasinya mudah dijangkau dari pusat kota Bandung sehingga cocok untuk bermain sepulang kerja maupun di akhir pekan.",
    fasilitas: ["Parkir", "Toilet", "Kantin", "Ruang Ganti"],
  },
  {
    nama: "Grand Badminton Center",
    jenis: "Badminton",
    lokasi: "Bandung, Jawa Barat",
    harga: 75000,
    deskripsi:
      "Grand Badminton Center menyediakan lapangan badminton indoor dengan lantai karpet standar turnamen yang empuk dan tidak licin, sehingga pergerakan lebih leluasa dan risiko cedera lebih kecil. Ruangannya luas dengan sirkulasi udara yang baik dan pencahayaan yang tidak menyilaukan pemain. Cocok untuk bermain santai bersama keluarga, latihan rutin klub, hingga persiapan menjelang pertandingan. Di lokasi tersedia mushola, toilet, area parkir, serta jaringan Wi-Fi untuk menunggu giliran bermain.",
    fasilitas: ["Parkir", "Toilet", "Mushola", "Wi-Fi"],
  },
  {
    nama: "Urban Basketball Court",
    jenis: "Basket",
    lokasi: "Cimahi, Jawa Barat",
    harga: 120000,
    deskripsi:
      "Urban Basketball Court adalah lapangan basket outdoor dengan ring berstandar dan permukaan lapangan yang rata, nyaman untuk latihan menembak, permainan setengah lapangan, maupun pertandingan penuh. Area tribun di sisi lapangan memungkinkan teman dan penonton ikut menyaksikan dan memberi dukungan. Suasananya terbuka dan santai, cocok untuk komunitas basket, latihan tim sekolah, atau sekadar bermain bersama di sore hari. Tersedia area parkir, toilet, dan kantin yang menjual makanan serta minuman ringan.",
    fasilitas: ["Parkir", "Toilet", "Kantin"],
  },
];

async function main() {
  for (const nama of JENIS) {
    await prisma.jenisLapangan.upsert({ where: { nama }, update: {}, create: { nama } });
  }
  for (const nama of FASILITAS) {
    await prisma.fasilitas.upsert({ where: { nama }, update: {}, create: { nama } });
  }

  for (const l of LAPANGAN) {
    const sudahAda = await prisma.lapangan.findFirst({ where: { nama: l.nama } });
    if (sudahAda) {
      await prisma.lapangan.update({
        where: { id: sudahAda.id },
        data: { deskripsi: l.deskripsi },
      });
      continue;
    }

    const jenis = await prisma.jenisLapangan.findUniqueOrThrow({ where: { nama: l.jenis } });
    const fasilitas = await prisma.fasilitas.findMany({ where: { nama: { in: l.fasilitas } } });

    await prisma.lapangan.create({
      data: {
        nama: l.nama,
        deskripsi: l.deskripsi,
        lokasi: l.lokasi,
        hargaPerJam: l.harga,
        jenisLapanganId: jenis.id,
        fasilitas: {
          create: fasilitas.map((f) => ({ fasilitasId: f.id })),
        },
      },
    });
  }
  console.log("Seed selesai.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());