import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";
import { validateFasilitas } from "@/app/lib/validators/lapangan";

function parseId(raw: string): number | null {
  const id = Number(raw);
  return Number.isInteger(id) && id > 0 ? id : null;
}

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id: rawId } = await context.params;
    const id = parseId(rawId);
    if (!id) {
      return NextResponse.json({ error: "ID tidak valid." }, { status: 400 });
    }

    const body = await req.json();
    const { data, error } = validateFasilitas(body);
    if (error || !data) {
      return NextResponse.json({ error }, { status: 400 });
    }

    const updated = await prisma.fasilitas.update({
      where: { id },
      data: { nama: data.nama },
    });

    return NextResponse.json({ data: updated });
  } catch (error: unknown) {
    const prismaErr = error as { code?: string };
    if (prismaErr?.code === "P2025") {
      return NextResponse.json(
        { error: "Fasilitas tidak ditemukan." },
        { status: 404 }
      );
    }
    if (prismaErr?.code === "P2002") {
      return NextResponse.json(
        { error: "Nama fasilitas sudah terdaftar." },
        { status: 409 }
      );
    }
    console.error("PATCH /api/fasilitas/[id] error:", error);
    return NextResponse.json(
      { error: "Gagal mengubah fasilitas." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id: rawId } = await context.params;
    const id = parseId(rawId);
    if (!id) {
      return NextResponse.json({ error: "ID tidak valid." }, { status: 400 });
    }

    await prisma.fasilitas.delete({ where: { id } });
    return NextResponse.json({ message: "Fasilitas berhasil dihapus." });
  } catch (error: unknown) {
    const prismaErr = error as { code?: string };
    if (prismaErr?.code === "P2025") {
      return NextResponse.json(
        { error: "Fasilitas tidak ditemukan." },
        { status: 404 }
      );
    }
    console.error("DELETE /api/fasilitas/[id] error:", error);
    return NextResponse.json(
      { error: "Gagal menghapus fasilitas." },
      { status: 500 }
    );
  }
}