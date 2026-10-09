import React from "react";
import { Skeleton } from "@mui/material";
import { formatMoney, formatNumber, formatPercent } from "../utils";

const HEAD =
  "py-3 px-4 text-left text-[11px] font-medium text-[#B1B1B1] whitespace-nowrap";
const CELL = "py-3 px-4 text-left whitespace-nowrap text-sm text-[#343434]";

/** Revenue contribution of each route (share of total collected revenue). */
const NyscRevenueRoutesTable = ({ routes = [], isLoading }) => {
  const totalRevenue = routes.reduce((sum, route) => sum + (route.revenue || 0), 0);
  const sorted = [...routes].sort((a, b) => (b.revenue || 0) - (a.revenue || 0));

  return (
    <div className="overflow-x-auto rounded-[11px] bg-white">
      <div className="flex flex-wrap justify-between items-center gap-2 px-4 pt-4">
        <p>Revenue by Route</p>
        <span className="text-[11px] text-[#B1B1B1]">
          Total collected: {formatMoney(totalRevenue)}
        </span>
      </div>

      {isLoading ? (
        <div className="p-4 flex flex-col gap-3">
          {[...Array(4)].map((_, index) => (
            <Skeleton key={index} variant="rounded" height={40} />
          ))}
        </div>
      ) : sorted.length === 0 ? (
        <div className="p-10 text-center text-gray-500">
          <p>No routes configured yet</p>
        </div>
      ) : (
        <table className="min-w-full mt-2">
          <thead>
            <tr className="border-b border-gray-200">
              <th className={HEAD}>Route</th>
              <th className={HEAD}>Avg Fare</th>
              <th className={HEAD}>Seats Sold</th>
              <th className={HEAD}>Paid Bookings</th>
              <th className={HEAD}>Revenue</th>
              <th className={HEAD}>Share</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((route) => (
              <tr
                key={route.id}
                className="border-b border-gray-200 hover:bg-gray-50"
              >
                <td className={CELL}>
                  <div className="font-medium">{route.display_title}</div>
                  <div className="text-[10px] text-[#B1B1B1]">
                    {route.pickup_state} → {route.orientation_state}
                  </div>
                </td>
                <td className={CELL}>
                  {route.avg_fare == null ? "—" : formatMoney(route.avg_fare)}
                </td>
                <td className={CELL}>{formatNumber(route.seats_sold)}</td>
                <td className={CELL}>{formatNumber(route.bookings)}</td>
                <td className={CELL}>{formatMoney(route.revenue)}</td>
                <td className={CELL}>
                  <div className="h-2 w-[110px] rounded bg-[#F3F3F3]">
                    <div
                      className="h-2 rounded bg-[#EAD221]"
                      style={{
                        width: `${
                          totalRevenue
                            ? Math.round(
                                ((route.revenue || 0) / totalRevenue) * 100
                              )
                            : 0
                        }%`,
                      }}
                    />
                  </div>
                  <div className="text-[10px] text-[#B1B1B1] mt-1">
                    {formatPercent(
                      totalRevenue ? ((route.revenue || 0) / totalRevenue) * 100 : 0
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default NyscRevenueRoutesTable;
