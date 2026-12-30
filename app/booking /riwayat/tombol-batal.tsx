"use client";

import { useFormStatus } from "react-dom";

export default function TombolBatal() {
  const { pending } = useFormStatus();

  return (
    <button
      disabled={pending}
      onClick={(e) => {
        if (!confirm("Batalkan booking ini?")) e.preventDefault();
      }}
      className="mt-2 rounded-lg border border-red-200 px-3 py-1.5 font-semibold text-red-600 disabled:opacity-60"
    >
      {pending ? "Membatalkan..." : "Batalkan booking"}
    </button>
  );
}
