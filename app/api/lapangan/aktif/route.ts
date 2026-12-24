import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";

const lapanganInclude = {
  jenisLapangan: true,
  fasilitas: { include: { fasilitas: true } },
} as const;

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const jenisIdRaw = searchParams.get("jenisId");
    const jenisId = jenisIdRaw ? Number(jenisIdRaw) : null;

    const where = {
      statusAktif: true,
      ...(jenisId && Number.isInteger(jenisId) && jenisId > 0
        ? { jenisLapanganId: jenisId }
        : {}),
    };

    const data = await prisma.lapangan.findMany({
      where,
      include: lapanganInclude,
      orderBy: { id: "asc" },
    });

    return NextResponse.json({
      total: data.length,
      data,
    });
  } catch (error) {
    console.error("GET /api/lapangan/aktif error:", error);
    return NextResponse.json(
      { error: "Gagal mengambil daftar lapangan aktif." },
      { status: 500 }
    );
  }
}