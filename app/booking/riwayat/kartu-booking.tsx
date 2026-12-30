import { batalkanBooking } from "../actions";
import type { BookingRiwayat } from "../data";
import { formatRupiah, formatWaktu } from "../format";
import StatusBadge from "../status-badge";
import TombolBatal from "./tombol-batal";

type Props = { booking: BookingRiwayat; bisaDibatalkan: boolean };

export default function KartuBooking({ booking: b, bisaDibatalkan }: Props) {
  return (
    <li className="py-4 text-sm text-gray-600">
      <div className="flex items-center justify-between gap-3">
        <p className="text-base font-bold text-[#14231d]">{b.lapangan.nama}</p>
        <StatusBadge status={b.status} />
      </div>
      <p className="mt-1">{formatWaktu(b.mulai)} sampai {formatWaktu(b.selesai)} WIB</p>
      <p>{formatRupiah(b.totalHarga)}</p>

      {bisaDibatalkan && (
        <form action={batalkanBooking}>
          <input type="hidden" name="id" value={b.id} />
          <TombolBatal />
        </form>
      )}
    </li>
  );
}
