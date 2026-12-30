import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../app/generated/prisma/client";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL belum diatur di environment.");
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

async function main() {
  const jenisData = [
    { nama: "Futsal", deskripsi: "Lapangan futsal indoor standar" },
    { nama: "Badminton", deskripsi: "Lapangan bulu tangkis karpet" },
    { nama: "Basket", deskripsi: "Lapangan basket half/full court" },
    { nama: "Mini Soccer", deskripsi: "Lapangan rumput sintetis mini soccer" },
  ];

  for (const item of jenisData) {
    await prisma.jenisLapangan.upsert({
      where: { nama: item.nama },
      update: { deskripsi: item.deskripsi },
      create: item,
    });
  }

  const fasilitasNames = ["Lampu LED", "Ruang Ganti", "Parkir Luas", "Toilet", "Kantin"];
  for (const nama of fasilitasNames) {
    await prisma.fasilitas.upsert({
      where: { nama },
      update: {},
      create: { nama },
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (err) => {
    console.error("Seed error:", err);
    await prisma.$disconnect();
    process.exit(1);
  });
