import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Rectangle,
} from "recharts";
import { Skeleton } from "@mui/material";
import { TIMEFRAMES, formatMoney, formatPercent } from "../utils";

const PILL_CLASS =
  "md:absolute md:right-0 h-[76px] flex flex-col justify-between bg-[#F3F3F3] outline-none rounded-lg p-2 text-[#343434] font-normal text-[7.5px] w-[128px]";

/** Collected NYSC revenue (confirmed + completed bookings) over time. */
const NyscRevenueTrendCard = ({
  data = [],
  isLoading,
  summary,
  timeframe = "Monthly",
  setTimeframe,
}) => {
  const totalRevenue = data.reduce((sum, entry) => sum + (entry.revenue || 0), 0);
  const totalBookings = data.reduce((sum, entry) => sum + (entry.bookings || 0), 0);
  const peakEntry = data.reduce(
    (best, entry) => ((entry.revenue || 0) > (best?.revenue || 0) ? entry : best),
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
        <p>Revenue Trend</p>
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
        <div className="w-full md:w-[76%] driver-analytics-chart">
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
              <BarChart data={data} maxBarSize={18}>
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
                  tickFormatter={compactAxisMoney}
                />
                <Tooltip content={<RevenueTooltip />} cursor={false} />
                <Bar
                  dataKey="revenue"
                  fill="#8a7c1431"
                  activeBar={<Rectangle fill="#8a7c14" />}
                  radius={4}
                />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="flex flex-wrap md:flex-col gap-4 w-full md:w-[24%] relative mt-4 md:mt-0">
          <div className={PILL_CLASS}>
            <div>
              <p>Period Revenue</p>
              <p className="text-[6.5px] mt-1">{`${totalBookings} paid booking(s)`}</p>
            </div>
            <p className="text-[11px]">{formatMoney(totalRevenue)}</p>
          </div>
          <div className={`${PILL_CLASS} md:top-24`}>
            <div>
              <p>{peakLabel}</p>
              <p className="text-[6.5px] mt-1">{peakEntry?.label || "—"}</p>
            </div>
            <p className="text-[11px]">{formatMoney(peakEntry?.revenue || 0)}</p>
          </div>
          <div className={`${PILL_CLASS} md:top-48`}>
            <div>
              <p>Avg Booking Value</p>
              <p className="text-[6.5px] mt-1">
                {`Conversion ${formatPercent(summary?.conversion_pct)}`}
              </p>
            </div>
            <p className="text-[11px]">{formatMoney(summary?.avg_booking_value)}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NyscRevenueTrendCard;

const compactAxisMoney = (value) => {
  const amount = Number(value || 0);
  if (amount >= 1000000) {
    return `₦${(amount / 1000000).toFixed(1)}M`;
  }
  if (amount >= 1000) {
    return `₦${(amount / 1000).toFixed(1)}K`;
  }
  return `₦${amount.toFixed(0)}`;
};

const RevenueTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const point = payload[0].payload;
    return (
      <div className="p-2 bg-white border rounded-lg shadow-md custom-tooltip">
        <p className="font-medium">{point.label}</p>
        <p>{`Revenue: ${formatMoney(point.revenue)}`}</p>
        <p>{`${point.bookings} paid booking(s)`}</p>
      </div>
    );
  }
  return null;
};
