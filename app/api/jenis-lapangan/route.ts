import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";
import { validateJenisLapangan } from "@/app/lib/validators/lapangan";

export async function GET() {
  try {
    const data = await prisma.jenisLapangan.findMany({
      orderBy: { nama: "asc" },
      include: { _count: { select: { lapangan: true } } },
    });
    return NextResponse.json({ data });
  } catch (error) {
    console.error("GET /api/jenis-lapangan error:", error);
    return NextResponse.json(
      { error: "Gagal mengambil data jenis lapangan." },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { data, error } = validateJenisLapangan(body);
    if (error || !data) {
      return NextResponse.json({ error }, { status: 400 });
    }

    const created = await prisma.jenisLapangan.create({
      data: {
        nama: data.nama,
        deskripsi: data.deskripsi ?? null,
      },
    });

    return NextResponse.json({ data: created }, { status: 201 });
  } catch (error: unknown) {
    const prismaErr = error as { code?: string };
    if (prismaErr?.code === "P2002") {
      return NextResponse.json(
        { error: "Nama jenis lapangan sudah terdaftar." },
        { status: 409 }
      );
    }
    console.error("POST /api/jenis-lapangan error:", error);
    return NextResponse.json(
      { error: "Gagal menambah jenis lapangan." },
      { status: 500 }
    );
  }
}
