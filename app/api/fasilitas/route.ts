import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";
import { validateFasilitas } from "@/app/lib/validators/lapangan";

export async function GET() {
  try {
    const data = await prisma.fasilitas.findMany({
      orderBy: { nama: "asc" },
      include: { _count: { select: { lapangan: true } } },
    });
    return NextResponse.json({ data });
  } catch (error) {
    console.error("GET /api/fasilitas error:", error);
    return NextResponse.json(
      { error: "Gagal mengambil data fasilitas." },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { data, error } = validateFasilitas(body);
    if (error || !data) {
      return NextResponse.json({ error }, { status: 400 });
    }

    const created = await prisma.fasilitas.create({
      data: { nama: data.nama },
    });

    return NextResponse.json({ data: created }, { status: 201 });
  } catch (error: unknown) {
    const prismaErr = error as { code?: string };
    if (prismaErr?.code === "P2002") {
      return NextResponse.json(
        { error: "Nama fasilitas sudah terdaftar." },
        { status: 409 }
      );
    }
    console.error("POST /api/fasilitas error:", error);
    return NextResponse.json(
      { error: "Gagal menambah fasilitas." },
      { status: 500 }
    );
  }
}
