import React from "react";
import { Skeleton } from "@mui/material";
import { formatNumber, statusStyle } from "../utils";

/** Booking lifecycle funnel: bookings and seats per status. */
const NyscStatusBreakdownCard = ({ statuses = [], isLoading }) => {
  const maxBookings = Math.max(
    ...statuses.map((row) => row.bookings || 0),
    1
  );
  const totalBookings = statuses.reduce((sum, row) => sum + (row.bookings || 0), 0);

  return (
    <div className="bg-white rounded-[10px] p-4 font-poppins w-full h-full flex flex-col">
      <p>Booking Status Breakdown</p>

      {isLoading ? (
        <div className="mt-6 flex flex-col gap-4">
          {[...Array(5)].map((_, index) => (
            <Skeleton key={index} variant="rounded" height={40} />
          ))}
        </div>
      ) : totalBookings === 0 ? (
        <div className="flex-1 flex items-center justify-center text-gray-500 py-12">
          <p>No bookings yet</p>
        </div>
      ) : (
        <div className="mt-6 flex flex-col gap-4">
          {statuses.map((row) => (
            <div key={row.status}>
              <div className="flex items-center justify-between text-xs">
                <span
                  className={`px-2 py-0.5 rounded-lg ${statusStyle(row.status)}`}
                >
                  {row.label}
                </span>
                <span className="text-[#343434]">
                  {formatNumber(row.bookings)} booking(s) ·{" "}
                  {formatNumber(row.seats)} seat(s)
                </span>
              </div>
              <div className="mt-2 h-2 w-full rounded bg-[#F3F3F3]">
                <div
                  className="h-2 rounded bg-[#EAD221]"
                  style={{
                    width: `${Math.round(((row.bookings || 0) / maxBookings) * 100)}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default NyscStatusBreakdownCard;
