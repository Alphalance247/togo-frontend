import React from "react";
import { ChevronRight } from "lucide-react";
import { formatDate, formatMoney, formatNumber, formatPercent } from "../utils";

/**
 * A single departure's seat occupancy, shared by the occupancy cards/tables.
 *
 * When `onOpen` is given the row renders as a button that opens the departure's
 * bookings detail page (passenger list, amounts paid, PDF export).
 */
const NyscDepartureRow = ({ departure, onOpen }) => {
  const baseClass =
    "flex flex-wrap items-center justify-between gap-2 py-2 border-b border-gray-100 last:border-b-0 w-full text-left";

  const body = (
    <>
      <div className="min-w-[120px]">
        <p className="text-xs text-[#343434]">
          {formatDate(departure.departure_date)} · {departure.departure_time}
        </p>
        <p className="text-[10px] text-[#B1B1B1]">
          {departure.route_name} · {departure.status}
        </p>
        <p className="text-[10px] text-[#B1B1B1]">
          {formatMoney(departure.price)}
          {departure.pickup_location ? ` · ${departure.pickup_location}` : ""}
          {departure.bookings_enabled ? "" : " · bookings closed"}
        </p>
      </div>
      <div className="flex-1 min-w-[140px]">
        <div className="h-2 w-full rounded bg-[#F3F3F3]">
          <div
            className="h-2 rounded bg-[#695E0F]"
            style={{
              width: `${Math.min(departure.occupancy_pct || 0, 100)}%`,
            }}
          />
        </div>
        <p className="text-[10px] text-[#B1B1B1] mt-1">
          {formatNumber(departure.booked_seats)}/{formatNumber(departure.capacity)}{" "}
          seats · {formatPercent(departure.occupancy_pct)}
        </p>
      </div>
      <p className="text-xs text-[#28A72E] min-w-[70px] text-right">
        {formatNumber(departure.remaining_seats)} left
      </p>
    </>
  );

  if (onOpen) {
    return (
      <button
        type="button"
        onClick={() => onOpen(departure)}
        className={`${baseClass} cursor-pointer hover:bg-white`}
      >
        {body}
        <span className="flex items-center gap-1 text-xs text-[#695E0F] min-w-[70px] justify-end">
          View
          <ChevronRight className="h-3 w-3" />
        </span>
      </button>
    );
  }

  return <div className={baseClass}>{body}</div>;
};

export default NyscDepartureRow;
