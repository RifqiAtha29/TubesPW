"use server";

import { refresh } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/app/lib/auth";
import { prisma } from "@/app/lib/prisma";

export async function buatBooking(_pesan: string, formData: FormData): Promise<string> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  const lapanganId = Number(formData.get("lapanganId"));
  const durasi = Number(formData.get("durasi"));
  const mulai = new Date(`${formData.get("tanggal")}T${formData.get("jam")}:00+07:00`); // WIB

  if (!Number.isInteger(lapanganId) || lapanganId < 1) return "Pilih lapangan.";
  if (!Number.isInteger(durasi) || durasi < 1 || durasi > 6) return "Durasi harus 1 sampai 6 jam.";
  if (!(mulai.getTime() > Date.now())) return "Pilih jadwal yang belum lewat.";

  const selesai = new Date(mulai.getTime() + durasi * 3_600_000);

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
