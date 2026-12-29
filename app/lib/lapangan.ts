const GAMBAR_DEFAULT =
  "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=900";

const GAMBAR_PER_JENIS: Record<string, string> = {
  futsal: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=900",
  badminton: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=900",
  basket: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=900",
  voli: "https://images.unsplash.com/photo-1728971124745-423b12df446d?w=900",
  tenis: "https://images.unsplash.com/photo-1600614282844-a885427b0c15?w=900",
};

export function gambarLapangan(jenis: string): string {
  return GAMBAR_PER_JENIS[jenis.toLowerCase()] ?? GAMBAR_DEFAULT;
}

export function formatRupiah(nilai: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(nilai);
}