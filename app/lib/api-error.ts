import { NextResponse } from "next/server";

type PrismaErrorLike = {
  code?: string;
  meta?: { target?: string[] };
};

export function handlePrismaError(error: unknown, fallbackMessage: string) {
  const err = error as PrismaErrorLike;

  if (err?.code === "P2002") {
    return NextResponse.json(
      { error: "Data sudah terdaftar (duplikat).", fields: err.meta?.target ?? [] },
      { status: 409 }
    );
  }

  if (err?.code === "P2003") {
    return NextResponse.json(
      { error: "jenisLapanganId atau fasilitasId tidak ditemukan." },
      { status: 400 }
    );
  }

  if (err?.code === "P2025") {
    return NextResponse.json({ error: "Data tidak ditemukan." }, { status: 404 });
  }

  console.error("[API_ERROR]", error);
  return NextResponse.json({ error: fallbackMessage }, { status: 500 });
}
