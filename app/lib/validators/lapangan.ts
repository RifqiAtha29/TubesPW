export interface JenisLapanganInput {
  nama: string;
  deskripsi?: string | null;
}

export interface FasilitasInput {
  nama: string;
}

export interface LapanganInput {
  nama: string;
  deskripsi?: string | null;
  lokasi: string;
  hargaPerJam: number;
  statusAktif?: boolean;
  jenisLapanganId: number;
  fasilitasIds?: number[];
}

export function validateJenisLapangan(body: unknown): {
  data?: JenisLapanganInput;
  error?: string;
} {
  const b = body as Record<string, unknown>;
  const nama = typeof b?.nama === "string" ? b.nama.trim() : "";
  if (!nama) return { error: "Nama jenis lapangan wajib diisi." };

  const deskripsi =
    typeof b?.deskripsi === "string" ? b.deskripsi.trim() || null : null;

  return { data: { nama, deskripsi } };
}

export function validateFasilitas(body: unknown): {
  data?: FasilitasInput;
  error?: string;
} {
  const b = body as Record<string, unknown>;
  const nama = typeof b?.nama === "string" ? b.nama.trim() : "";
  if (!nama) return { error: "Nama fasilitas wajib diisi." };

  return { data: { nama } };
}

export function validateLapangan(body: unknown): {
  data?: LapanganInput;
  error?: string;
} {
  const b = body as Record<string, unknown>;
  const nama = typeof b?.nama === "string" ? b.nama.trim() : "";
  const lokasi = typeof b?.lokasi === "string" ? b.lokasi.trim() : "";
  const hargaPerJam = Number(b?.hargaPerJam);
  const jenisLapanganId = Number(b?.jenisLapanganId);

  if (!nama) return { error: "Nama lapangan wajib diisi." };
  if (!lokasi) return { error: "Lokasi lapangan wajib diisi." };
  if (Number.isNaN(hargaPerJam) || hargaPerJam < 0) {
    return { error: "Harga per jam harus berupa angka >= 0." };
  }
  if (!Number.isInteger(jenisLapanganId) || jenisLapanganId <= 0) {
    return { error: "Jenis lapangan wajib dipilih." };
  }

  const deskripsi =
    typeof b?.deskripsi === "string" ? b.deskripsi.trim() || null : null;
  const statusAktif =
    typeof b?.statusAktif === "boolean" ? b.statusAktif : true;
  const fasilitasIds = Array.isArray(b?.fasilitasIds)
    ? b.fasilitasIds
        .map((id) => Number(id))
        .filter((id) => Number.isInteger(id) && id > 0)
    : [];

  return {
    data: {
      nama,
      deskripsi,
      lokasi,
      hargaPerJam,
      statusAktif,
      jenisLapanganId,
      fasilitasIds,
    },
  };
}
