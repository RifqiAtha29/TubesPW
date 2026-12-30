import { DURASI_MAKS, OFFSET_WIB } from "./konstanta";

export type InputBooking = {
  lapanganId: number;
  durasi: number;
  mulai: Date;
  selesai: Date;
};

type Hasil = { ok: true; data: InputBooking } | { ok: false; pesan: string };

// Membaca dan memeriksa isian form booking
export function bacaInputBooking(formData: FormData): Hasil {
  const lapanganId = Number(formData.get("lapanganId"));
  const durasi = Number(formData.get("durasi"));
  const mulai = new Date(`${formData.get("tanggal")}T${formData.get("jam")}:00${OFFSET_WIB}`);

  if (!Number.isInteger(lapanganId) || lapanganId < 1) {
    return { ok: false, pesan: "Pilih lapangan." };
  }
  if (!Number.isInteger(durasi) || durasi < 1 || durasi > DURASI_MAKS) {
    return { ok: false, pesan: `Durasi harus 1 sampai ${DURASI_MAKS} jam.` };
  }
  if (!(mulai.getTime() > Date.now())) {
    return { ok: false, pesan: "Pilih jadwal yang belum lewat." };
  }

  const selesai = new Date(mulai.getTime() + durasi * 3_600_000);
  return { ok: true, data: { lapanganId, durasi, mulai, selesai } };
}
