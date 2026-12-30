import { ZONA_WAKTU } from "./konstanta";

const formatWaktuWib = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: ZONA_WAKTU,
});

export function formatRupiah(nilai: unknown): string {
  return `Rp${Number(nilai).toLocaleString("id-ID")}`;
}

export function formatWaktu(tanggal: Date): string {
  return formatWaktuWib.format(tanggal);
}
