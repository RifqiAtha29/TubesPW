import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";
import { validateJenisLapangan } from "@/app/lib/validators/lapangan";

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
    const { data, error } = validateJenisLapangan(body);
    if (error || !data) {
      return NextResponse.json({ error }, { status: 400 });
    }

    const updated = await prisma.jenisLapangan.update({
      where: { id },
      data: {
        nama: data.nama,
        deskripsi: data.deskripsi ?? null,
      },
    });

    return NextResponse.json({ data: updated });
  } catch (error: unknown) {
    const prismaErr = error as { code?: string };
    if (prismaErr?.code === "P2025") {
      return NextResponse.json(
        { error: "Jenis lapangan tidak ditemukan." },
        { status: 404 }
      );
    }
    if (prismaErr?.code === "P2002") {
      return NextResponse.json(
        { error: "Nama jenis lapangan sudah terdaftar." },
        { status: 409 }
      );
    }
    console.error("PATCH /api/jenis-lapangan/[id] error:", error);
    return NextResponse.json(
      { error: "Gagal mengubah jenis lapangan." },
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

    await prisma.jenisLapangan.delete({ where: { id } });
    return NextResponse.json({ message: "Jenis lapangan berhasil dihapus." });
  } catch (error: unknown) {
    const prismaErr = error as { code?: string };
    if (prismaErr?.code === "P2025") {
      return NextResponse.json(
        { error: "Jenis lapangan tidak ditemukan." },
        { status: 404 }
      );
    }
    if (prismaErr?.code === "P2003") {
      return NextResponse.json(
        { error: "Jenis lapangan masih dipakai oleh lapangan." },
        { status: 409 }
      );
    }
    console.error("DELETE /api/jenis-lapangan/[id] error:", error);
    return NextResponse.json(
      { error: "Gagal menghapus jenis lapangan." },
      { status: 500 }
    );
  }
}