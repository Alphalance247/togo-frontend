import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Skeleton } from "@mui/material";
import { TIMEFRAMES, formatNumber } from "../utils";

const PILL_CLASS =
  "md:absolute md:right-0 h-[76px] flex flex-col justify-between bg-[#F3F3F3] outline-none rounded-lg p-2 text-[#343434] font-normal text-[7.5px] w-[118px]";

/** New NYSC bookings and reserved seats over time. */
const NyscBookingsTrendCard = ({
  data = [],
  isLoading,
  timeframe = "Monthly",
  setTimeframe,
}) => {
  const totalBookings = data.reduce((sum, entry) => sum + (entry.bookings || 0), 0);
  const totalSeats = data.reduce((sum, entry) => sum + (entry.seats || 0), 0);
  const peakEntry = data.reduce(
    (best, entry) => ((entry.bookings || 0) > (best?.bookings || 0) ? entry : best),
    null
  );
  const peakLabel =
    timeframe === "Monthly"
      ? "Peak Month"
      : timeframe === "Weekly"
      ? "Peak Week"
      : "Peak Day";

  return (
    <div className="bg-white rounded-[10px] p-4 font-poppins w-full h-full flex flex-col">
      <div className="flex flex-wrap justify-between items-center gap-2">
        <p>NYSC Bookings Trend</p>
        <select
          value={timeframe}
          onChange={(e) => setTimeframe(e.target.value)}
          className="bg-[#F3F3F3] outline-none rounded-lg px-2 text-[#B1B1B1] font-normal h-8 text-xs"
        >
          {TIMEFRAMES.map((tf) => (
            <option key={tf} value={tf}>
              {tf}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-8 flex w-full flex-1 flex-col md:flex-row">
        <div className="w-full md:w-[78%] driver-analytics-chart">
          {isLoading ? (
            <div className="h-[250px] flex items-center justify-center">
              <Skeleton variant="rectangular" className="w-full h-full rounded" />
            </div>
          ) : data.length === 0 ? (
            <div className="h-[250px] flex items-center justify-center text-gray-500">
              <p>No data available</p>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={data} maxBarSize={14}>
                <XAxis
                  dataKey="label"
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
                <Tooltip content={<BookingsTooltip />} />
                <Legend content={<BookingsLegend />} />
                <Bar
                  dataKey="bookings"
                  fill="#695E0F"
                  fillOpacity={0.2}
                  radius={4}
                />
                <Bar dataKey="seats" fill="#8a7c14" fillOpacity={0.55} radius={4} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="flex flex-wrap md:flex-col gap-4 w-full md:w-[22%] relative mt-4 md:mt-0">
          <div className={PILL_CLASS}>
            <div>
              <p>Bookings</p>
              <p className="text-[6.5px] mt-1">In selected period</p>
            </div>
            <p className="text-[11px]">{formatNumber(totalBookings)}</p>
          </div>
          <div className={`${PILL_CLASS} md:top-24`}>
            <div>
              <p>Seats Reserved</p>
              <p className="text-[6.5px] mt-1">In selected period</p>
            </div>
            <p className="text-[11px]">{formatNumber(totalSeats)}</p>
          </div>
          <div className={`${PILL_CLASS} md:top-48`}>
            <div>
              <p>{peakLabel}</p>
              <p className="text-[6.5px] mt-1">{peakEntry?.label || "—"}</p>
            </div>
            <p className="text-[11px]">{formatNumber(peakEntry?.bookings || 0)}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NyscBookingsTrendCard;

const BookingsTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const point = payload[0].payload;
    return (
      <div className="p-2 bg-white border rounded-lg shadow-md custom-tooltip">
        <p className="font-medium">{point.label}</p>
        <p>{`${point.bookings} booking(s)`}</p>
        <p>{`${point.seats} seat(s)`}</p>
      </div>
    );
  }
  return null;
};

const BookingsLegend = ({ payload }) => {
  const labels = { bookings: "Bookings", seats: "Seats" };
  return (
    <div className="flex justify-center">
      <ul className="flex space-x-4">
        {payload?.map((entry, index) => (
          <li key={`item-${index}`} className="flex items-center space-x-2">
            <span
              className="inline-block w-4 h-4 rounded"
              style={{ backgroundColor: entry.color, opacity: 0.4 }}
            ></span>
            <span className="text-[10px]">{labels[entry.dataKey]}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};
