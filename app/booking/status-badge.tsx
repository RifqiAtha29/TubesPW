const WARNA: Record<string, string> = {
  PENDING: "bg-amber-50 text-amber-700",
  CONFIRMED: "bg-lime-50 text-lime-700",
  CANCELLED: "bg-red-50 text-red-600",
  COMPLETED: "bg-gray-100 text-gray-600",
};

export default function StatusBadge({ status }: { status: string }) {
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${WARNA[status] ?? WARNA.COMPLETED}`}>
      {status}
    </span>
  );
}
