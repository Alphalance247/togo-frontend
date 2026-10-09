import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Skeleton } from "@mui/material";
import { formatMoney, formatNumber, formatPercent } from "../utils";

const PILL_CLASS =
  "md:absolute md:right-0 h-[76px] flex flex-col justify-between bg-[#F3F3F3] outline-none rounded-lg p-2 text-[#343434] font-normal text-[7.5px] w-[120px]";

const shorten = (value, length = 3) =>
  String(value || "")
    .substring(0, length)
    .toUpperCase();

/** Routes ranked by seats sold, with revenue and occupancy. */
const NyscTopRoutesCard = ({ routes = [], isLoading }) => {
  const chartData = routes.map((route) => ({
    ...route,
    code: `${shorten(route.pickup_state)}→${shorten(route.orientation_state)}`,
  }));
  const totalSeats = routes.reduce((sum, route) => sum + (route.seats_sold || 0), 0);
  const topRoute = routes[0];

  return (
    <div className="bg-white rounded-[10px] p-4 font-poppins w-full h-full flex flex-col">
      <div className="flex flex-wrap justify-between items-center gap-2">
        <p>Top Performing Routes</p>
        <span className="text-[10px] text-[#B1B1B1]">
          By seats sold · {routes.length} route(s)
        </span>
      </div>

      {isLoading ? (
        <div className="mt-8 h-[250px] flex items-center justify-center">
          <Skeleton variant="rectangular" className="w-full h-full rounded" />
        </div>
      ) : routes.length === 0 ? (
        <div className="flex-1 h-[250px] flex items-center justify-center text-gray-500">
          <p>No routes configured yet</p>
        </div>
      ) : (
        <div className="mt-8 flex w-full flex-1 flex-col md:flex-row">
          <div className="w-full md:w-[76%] driver-analytics-chart">
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={chartData} maxBarSize={20}>
                <XAxis
                  dataKey="code"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 10, fill: "#1D1E1D" }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#695E0F", textAnchor: "end" }}
                  domain={[0, "dataMax"]}
                  allowDecimals={false}
                />
                <Tooltip content={<RouteTooltip />} cursor={false} />
                <Bar dataKey="seats_sold" fill="#695E0F" fillOpacity={0.25} radius={4} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="flex flex-wrap md:flex-col gap-4 w-full md:w-[24%] relative mt-4 md:mt-0">
            <div className={PILL_CLASS}>
              <div>
                <p>Top Route</p>
                <p className="text-[6.5px] mt-1 line-clamp-2">
                  {topRoute?.display_title || "—"}
                </p>
              </div>
              <p className="text-[11px]">{formatNumber(topRoute?.seats_sold || 0)} seats</p>
            </div>
            <div className={`${PILL_CLASS} md:top-24`}>
              <div>
                <p>Seats Sold</p>
                <p className="text-[6.5px] mt-1">Across top routes</p>
              </div>
              <p className="text-[11px]">{formatNumber(totalSeats)}</p>
            </div>
            <div className={`${PILL_CLASS} md:top-48`}>
              <div>
                <p>Fleet Occupancy</p>
                <p className="text-[6.5px] mt-1">
                  {formatNumber(
                    routes.reduce((sum, route) => sum + (route.booked_seats || 0), 0)
                  )}{" "}
                  seats taken
                </p>
              </div>
              <p className="text-[11px]">
                {formatPercent(
                  routes.reduce((sum, route) => sum + (route.occupancy_pct || 0), 0) /
                    (routes.length || 1)
                )}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NyscTopRoutesCard;

const RouteTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const point = payload[0].payload;
    return (
      <div className="p-2 bg-white border rounded-lg shadow-md custom-tooltip">
        <p className="font-medium">{point.display_title}</p>
        <p>{`Seats sold: ${point.seats_sold}`}</p>
        <p>{`Bookings: ${point.bookings}`}</p>
        <p>{`Revenue: ${formatMoney(point.revenue)}`}</p>
      </div>
    );
  }
  return null;
};
