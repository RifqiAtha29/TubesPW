import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";
import { validateLapangan } from "@/app/lib/validators/lapangan";

const lapanganInclude = {
  jenisLapangan: true,
  fasilitas: { include: { fasilitas: true } },
} as const;

function parseId(raw: string): number | null {
  const id = Number(raw);
  return Number.isInteger(id) && id > 0 ? id : null;
}

export async function GET(_req: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const id = parseId((await context.params).id);
    if (!id) return NextResponse.json({ error: "ID lapangan tidak valid." }, { status: 400 });
    const data = await prisma.lapangan.findUnique({ where: { id }, include: lapanganInclude });
    if (!data) return NextResponse.json({ error: "Lapangan tidak ditemukan." }, { status: 404 });
    return NextResponse.json({ data });
  } catch (error) {
    console.error("GET /api/lapangan/[id] error:", error);
    return NextResponse.json({ error: "Gagal mengambil detail lapangan." }, { status: 500 });
  }
}

export async function PATCH(req: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const id = parseId((await context.params).id);
    if (!id) return NextResponse.json({ error: "ID lapangan tidak valid." }, { status: 400 });

    const existing = await prisma.lapangan.findUnique({ where: { id } });
    if (!existing) return NextResponse.json({ error: "Lapangan tidak ditemukan." }, { status: 404 });

    const body = await req.json();
    const mergedPayload = {
      nama: body?.nama ?? existing.nama,
      deskripsi: body?.deskripsi !== undefined ? body.deskripsi : existing.deskripsi,
      lokasi: body?.lokasi ?? existing.lokasi,
      hargaPerJam: body?.hargaPerJam ?? Number(existing.hargaPerJam),
      statusAktif: body?.statusAktif ?? existing.statusAktif,
      jenisLapanganId: body?.jenisLapanganId ?? existing.jenisLapanganId,
    };

    const { data, error } = validateLapangan(mergedPayload);
    if (error || !data) return NextResponse.json({ error }, { status: 400 });

    const hasFasilitasIds = Array.isArray(body?.fasilitasIds);
    const fasilitasIds: number[] = hasFasilitasIds
      ? [...new Set<number>(body.fasilitasIds.map((n: unknown) => Number(n)).filter((n: number): n is number => Number.isInteger(n) && n > 0))]
      : [];

    const updated = await prisma.lapangan.update({
      where: { id },
      data: {
        nama: data.nama,
        deskripsi: data.deskripsi ?? null,
        lokasi: data.lokasi,
        hargaPerJam: data.hargaPerJam,
        statusAktif: data.statusAktif ?? true,
        jenisLapanganId: data.jenisLapanganId,
        ...(hasFasilitasIds
          ? { fasilitas: { deleteMany: {}, create: fasilitasIds.map((fasilitasId) => ({ fasilitasId })) } }
          : {}),
      },
      include: lapanganInclude,
    });
    return NextResponse.json({ data: updated });
  } catch (error: unknown) {
    const code = (error as { code?: string })?.code;
    if (code === "P2025") return NextResponse.json({ error: "Lapangan tidak ditemukan." }, { status: 404 });
    if (code === "P2003") return NextResponse.json({ error: "jenisLapanganId atau fasilitasId tidak ditemukan." }, { status: 400 });
    console.error("PATCH /api/lapangan/[id] error:", error);
    return NextResponse.json({ error: "Gagal memperbarui lapangan." }, { status: 500 });
  }
}

export async function DELETE(_req: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const id = parseId((await context.params).id);
    if (!id) return NextResponse.json({ error: "ID lapangan tidak valid." }, { status: 400 });
    await prisma.lapangan.delete({ where: { id } });
    return NextResponse.json({ message: "Lapangan berhasil dihapus." });
  } catch (error: unknown) {
    const code = (error as { code?: string })?.code;
    if (code === "P2025") return NextResponse.json({ error: "Lapangan tidak ditemukan." }, { status: 404 });
    if (code === "P2003") return NextResponse.json({ error: "Lapangan masih memiliki data booking." }, { status: 409 });
    console.error("DELETE /api/lapangan/[id] error:", error);
    return NextResponse.json({ error: "Gagal menghapus lapangan." }, { status: 500 });
  }
}