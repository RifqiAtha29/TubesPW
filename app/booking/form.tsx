"use client";

import { startTransition, useActionState } from "react";
import { buatBooking } from "./actions";
import { DURASI_MAKS } from "./konstanta";

type Props = {
  lapangan: { id: number; label: string }[];
  terpilih?: string;
};

export default function FormBooking({ lapangan, terpilih }: Props) {
  const [pesan, action, pending] = useActionState(buatBooking, "");
  const inputClass =
    "mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900";

  return (
    <form
      onSubmit={(e) => {
        // kirim manual supaya isian tidak di-reset saat ada pesan error
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => action(data));
      }}
      className="mt-8 space-y-5 text-sm font-semibold text-gray-700">
      <label className="block">
        Lapangan
        <select name="lapanganId" required defaultValue={terpilih} className={inputClass}>
          {lapangan.map((l) => (
            <option key={l.id} value={l.id}>{l.label}</option>
          ))}
        </select>
      </label>
      <label className="block">
        Tanggal
        <input type="date" name="tanggal" required className={inputClass} />
      </label>
      <label className="block">
        Jam mulai (WIB)
        <input type="time" name="jam" required className={inputClass} />
      </label>
      <label className="block">
        Durasi (jam)
        <input type="number" name="durasi" min={1} max={DURASI_MAKS} defaultValue={1} required className={inputClass} />
      </label>

      {pesan && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-red-600">{pesan}</p>}

      <button disabled={pending} className="w-full rounded-xl bg-[#14231d] py-4 text-white disabled:opacity-60">
        {pending ? "Memproses..." : "Booking sekarang"}
      </button>
    </form>
  );
}
