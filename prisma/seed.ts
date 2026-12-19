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
    deskripsi: "Lapangan futsal indoor dengan rumput sintetis berkualitas dan pencahayaan terang.",
    fasilitas: ["Parkir", "Toilet", "Kantin", "Ruang Ganti"],
  },
  {
    nama: "Grand Badminton Center",
    jenis: "Badminton",
    lokasi: "Bandung, Jawa Barat",
    harga: 75000,
    deskripsi: "Lapangan badminton dengan lantai karpet standar turnamen.",
    fasilitas: ["Parkir", "Toilet", "Mushola", "Wi-Fi"],
  },
  {
    nama: "Urban Basketball Court",
    jenis: "Basket",
    lokasi: "Cimahi, Jawa Barat",
    harga: 120000,
    deskripsi: "Lapangan basket outdoor dengan ring standar dan area tribun.",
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
    if (sudahAda) continue;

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