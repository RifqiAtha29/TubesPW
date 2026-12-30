"use server";

import { refresh } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/app/lib/auth";
import { prisma } from "@/app/lib/prisma";
import { bacaInputBooking } from "./validasi";

export async function buatBooking(_pesan: string, formData: FormData): Promise<string> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  const hasil = bacaInputBooking(formData);
  if (!hasil.ok) return hasil.pesan;
  const { lapanganId, durasi, mulai, selesai } = hasil.data;

  try {
    const pesan = await prisma.$transaction(
      async (tx) => {
        const lapangan = await tx.lapangan.findFirst({
          where: { id: lapanganId, statusAktif: true },
        });
        if (!lapangan) return "Lapangan tidak tersedia.";

        const bentrok = await tx.booking.findFirst({
          where: {
            lapanganId,
            status: { in: ["PENDING", "CONFIRMED"] },
            mulai: { lt: selesai },
            selesai: { gt: mulai },
          },
        });
        if (bentrok) return "Jadwal itu sudah dipesan. Pilih jam lain.";

        await tx.booking.create({
          data: {
            userId: session.user.id,
            lapanganId,
            mulai,
            selesai,
            totalHarga: lapangan.hargaPerJam.mul(durasi),
          },
        });
        return "";
      },
      { isolationLevel: "Serializable" },
    );
    if (pesan) return pesan;
  } catch (error) {
    console.error(error);
    return "Booking gagal disimpan. Coba lagi.";
  }

  redirect("/booking/riwayat");
}

export async function batalkanBooking(formData: FormData) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id)) return;

  // hanya booking milik sendiri yang belum mulai
  await prisma.booking.updateMany({
    where: {
      id,
      userId: session.user.id,
      status: { in: ["PENDING", "CONFIRMED"] },
      mulai: { gt: new Date() },
    },
    data: { status: "CANCELLED" },
  });

  refresh();
}
