import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";

function parseId(raw: string): number | null {
  const id = Number(raw);
  return Number.isInteger(id) && id > 0 ? id : null;
}

const lapanganInclude = {
  jenisLapangan: true,
  fasilitas: { include: { fasilitas: true } },
} as const;

export async function GET(_req: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const id = parseId((await context.params).id);
    if (!id) return NextResponse.json({ error: "ID lapangan tidak valid." }, { status: 400 });

    const lapangan = await prisma.lapangan.findUnique({
      where: { id },
      include: lapanganInclude,
    });
    if (!lapangan) return NextResponse.json({ error: "Lapangan tidak ditemukan." }, { status: 404 });

    return NextResponse.json({ data: lapangan.fasilitas.map((item) => item.fasilitas) });
  } catch (error) {
    console.error("GET /api/lapangan/[id]/fasilitas error:", error);
    return NextResponse.json({ error: "Gagal mengambil fasilitas lapangan." }, { status: 500 });
  }
}

export async function POST(req: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const lapanganId = parseId((await context.params).id);
    if (!lapanganId) return NextResponse.json({ error: "ID lapangan tidak valid." }, { status: 400 });

    const body = await req.json();
    const rawIds = Array.isArray(body?.fasilitasIds)
      ? body.fasilitasIds
      : body?.fasilitasId !== undefined
        ? [body.fasilitasId]
        : [];
    const fasilitasIds: number[] = [...new Set<number>(rawIds.map((n: unknown) => Number(n)).filter((n: number): n is number => Number.isInteger(n) && n > 0))];

    if (fasilitasIds.length === 0) {
      return NextResponse.json({ error: "fasilitasId atau fasilitasIds wajib diisi." }, { status: 400 });
    }

    const exists = await prisma.lapangan.findUnique({ where: { id: lapanganId }, select: { id: true } });
    if (!exists) return NextResponse.json({ error: "Lapangan tidak ditemukan." }, { status: 404 });

    await prisma.lapanganFasilitas.createMany({
      data: fasilitasIds.map((fasilitasId) => ({ lapanganId, fasilitasId })),
      skipDuplicates: true,
    });

    const updated = await prisma.lapangan.findUnique({
      where: { id: lapanganId },
      include: lapanganInclude,
    });

    return NextResponse.json({ data: updated }, { status: 201 });
  } catch (error: unknown) {
    const code = (error as { code?: string })?.code;
    if (code === "P2003") return NextResponse.json({ error: "fasilitasId tidak ditemukan." }, { status: 400 });
    console.error("POST /api/lapangan/[id]/fasilitas error:", error);
    return NextResponse.json({ error: "Gagal menghubungkan fasilitas ke lapangan." }, { status: 500 });
  }
}

export async function DELETE(req: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const lapanganId = parseId((await context.params).id);
    if (!lapanganId) return NextResponse.json({ error: "ID lapangan tidak valid." }, { status: 400 });

    const { searchParams } = new URL(req.url);
    const queryFasilitasId = searchParams.get("fasilitasId");
    let bodyFasilitasId: unknown = undefined;
    try {
      const body = await req.json();
      bodyFasilitasId = body?.fasilitasId;
    } catch {
      // boleh kosong kalau pakai query param
    }

    const fasilitasId = parseId(String(queryFasilitasId ?? bodyFasilitasId ?? ""));
    if (!fasilitasId) return NextResponse.json({ error: "fasilitasId tidak valid." }, { status: 400 });

    await prisma.lapanganFasilitas.delete({
      where: { lapanganId_fasilitasId: { lapanganId, fasilitasId } },
    });

    return NextResponse.json({ message: "Fasilitas berhasil dilepas dari lapangan." });
  } catch (error: unknown) {
    const code = (error as { code?: string })?.code;
    if (code === "P2025") return NextResponse.json({ error: "Relasi fasilitas lapangan tidak ditemukan." }, { status: 404 });
    console.error("DELETE /api/lapangan/[id]/fasilitas error:", error);
    return NextResponse.json({ error: "Gagal melepas fasilitas dari lapangan." }, { status: 500 });
  }
}