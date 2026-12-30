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
    const searchParam = searchParams.get("search")?.trim();
    const pageParam = searchParams.get("page");
    const limitParam = searchParams.get("limit");

    const page = pageParam ? Number(pageParam) : 1;
    const limit = limitParam ? Number(limitParam) : 10;

    if (!Number.isInteger(page) || page <= 0) {
      return NextResponse.json({ error: "Parameter page tidak valid." }, { status: 400 });
    }
    if (!Number.isInteger(limit) || limit <= 0 || limit > 50) {
      return NextResponse.json({ error: "Parameter limit harus antara 1 sampai 50." }, { status: 400 });
    }

    const where: {
      jenisLapanganId?: number;
      statusAktif?: boolean;
      OR?: Array<{ nama?: { contains: string; mode: "insensitive" }; lokasi?: { contains: string; mode: "insensitive" } }>;
    } = {};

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

    if (searchParam) {
      where.OR = [
        { nama: { contains: searchParam, mode: "insensitive" } },
        { lokasi: { contains: searchParam, mode: "insensitive" } },
      ];
    }

    const skip = (page - 1) * limit;

    const [total, data] = await prisma.$transaction([
      prisma.lapangan.count({ where }),
      prisma.lapangan.findMany({
        where,
        skip,
        take: limit,
        orderBy: { id: "desc" },
        include: lapanganInclude,
      }),
    ]);

    return NextResponse.json({
      data,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.max(1, Math.ceil(total / limit)),
      },
    });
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
