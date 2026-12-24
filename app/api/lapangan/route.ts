import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";
import { validateLapangan } from "@/app/lib/validators/lapangan";

const lapanganInclude = {
  jenisLapangan: true,
  fasilitas: { include: { fasilitas: true } },
} as const;

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const jenisIdParam = searchParams.get("jenisLapanganId");
    const aktifParam = searchParams.get("statusAktif");
    const where: { jenisLapanganId?: number; statusAktif?: boolean } = {};

    if (jenisIdParam !== null) {
      const jenisId = Number(jenisIdParam);
      if (!Number.isInteger(jenisId) || jenisId <= 0) {
        return NextResponse.json({ error: "Parameter jenisLapanganId tidak valid." }, { status: 400 });
      }
      where.jenisLapanganId = jenisId;
    }
    if (aktifParam === "true" || aktifParam === "false") {
      where.statusAktif = aktifParam === "true";
    }

    const data = await prisma.lapangan.findMany({ where, orderBy: { id: "desc" }, include: lapanganInclude });
    return NextResponse.json({ data });
  } catch (error) {
    console.error("GET /api/lapangan error:", error);
    return NextResponse.json({ error: "Gagal mengambil data lapangan." }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { data, error } = validateLapangan(body);
    if (error || !data) return NextResponse.json({ error }, { status: 400 });

    const fasilitasIds: number[] = Array.isArray(body?.fasilitasIds)
      ? [...new Set<number>(body.fasilitasIds.map((n: unknown) => Number(n)).filter((n: number): n is number => Number.isInteger(n) && n > 0))]
      : [];

    const created = await prisma.lapangan.create({
      data: {
        nama: data.nama,
        deskripsi: data.deskripsi ?? null,
        lokasi: data.lokasi,
        hargaPerJam: data.hargaPerJam,
        statusAktif: data.statusAktif ?? true,
        jenisLapanganId: data.jenisLapanganId,
        fasilitas: fasilitasIds.length > 0 ? { create: fasilitasIds.map((fasilitasId) => ({ fasilitasId })) } : undefined,
      },
      include: lapanganInclude,
    });
    return NextResponse.json({ data: created }, { status: 201 });
  } catch (error: unknown) {
    const code = (error as { code?: string })?.code;
    if (code === "P2003") return NextResponse.json({ error: "jenisLapanganId atau fasilitasId tidak ditemukan." }, { status: 400 });
    console.error("POST /api/lapangan error:", error);
    return NextResponse.json({ error: "Gagal menambah lapangan." }, { status: 500 });
  }
}