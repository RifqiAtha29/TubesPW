import { prisma } from "@/app/lib/prisma";

// Daftar lapangan yang bisa dipesan
export function ambilLapanganAktif() {
  return prisma.lapangan.findMany({
    where: { statusAktif: true },
    orderBy: { nama: "asc" },
  });
}

// Riwayat booking milik satu user, terbaru di atas
export function ambilRiwayat(userId: string) {
  return prisma.booking.findMany({
    where: { userId },
    include: { lapangan: true },
    orderBy: { mulai: "desc" },
  });
}

export type BookingRiwayat = Awaited<ReturnType<typeof ambilRiwayat>>[number];
