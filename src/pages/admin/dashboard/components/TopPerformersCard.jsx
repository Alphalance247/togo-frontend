import React from "react";
import { Link } from "react-router-dom";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { checkMarkIconGold, pieChartIconColored } from "@assets";
import { Skeleton } from "@mui/material";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const YEARS = (() => {
  const currentYear = new Date().getFullYear();
  return Array.from({ length: 6 }, (_, i) => currentYear - i);
})();

const STAT_CARD_CLASS =
  "md:absolute md:right-0 h-[80px] flex flex-col justify-between bg-[#F3F3F3] outline-none rounded-lg p-2 text-[#343434] font-normal text-[10px] w-[145px]";

const TopPerformersCard = ({
  topPerformers = [],
  isLoading,
  month,
  year,
  setMonth,
  setYear,
}) => {
  const totalPerformers = topPerformers?.length || 0;

  const peakEntry = topPerformers?.reduce(
    (best, entry) =>
      (entry.total_bookings || 0) > (best?.total_bookings || 0)
        ? entry
        : best,
    null
  );
  const peakPeriod = peakEntry
    ? peakEntry.name || peakEntry.email || "—"
    : "—";

  // Build chart data from the top performers' booking counts
  const chartData =
    topPerformers?.map((u, idx) => ({
      name: u.name || u.email || `User ${idx + 1}`,
      bookings: u.total_bookings || 0,
    })) || [];

  return (
    <div className="bg-white rounded-[10px] p-4 font-poppins w-full h-full flex flex-col">
      <div className="flex flex-wrap justify-between items-center gap-2">
        <p>Top Performing Users</p>
        <div className="flex flex-wrap gap-4 items-center">
          <select
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            className="bg-[#F3F3F3] outline-none rounded-lg px-2 text-[#B1B1B1] font-normal h-8 text-opacity-50 text-xs w-[100px]"
          >
            <option value="">Month</option>
            {MONTHS.map((m, i) => (
              <option key={m} value={String(i + 1).padStart(2, "0")}>
                {m}
              </option>
            ))}
          </select>
          <select
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="bg-[#F3F3F3] outline-none rounded-lg px-2 text-[#B1B1B1] font-normal h-8 text-opacity-50 text-xs w-[80px]"
          >
            <option value="">Year</option>
            {YEARS.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Chart + stat pills — DriverEarningsCard template style */}
      <div className="mt-8 flex w-full flex-1 flex-col md:flex-row">
        <div className="w-full md:w-[75%] driver-analytics-chart">
          {isLoading ? (
            <div className="h-[250px] flex items-center justify-center">
              <Skeleton
                variant="rectangular"
                className="w-full h-full rounded"
              />
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={chartData} maxBarSize={16}>
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#1D1E1D" }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fontSize: 12,
                    fill: "#695E0F",
                    textAnchor: "end",
                  }}
                  domain={[0, "dataMax"]}
                  allowDecimals={false}
                />
                <Tooltip content={CustomTooltip} />
                <Legend content={CustomLegend} />
                <Bar
                  dataKey="bookings"
                  fill="#695E0F"
                  fillOpacity={0.2}
                  radius={4}
                />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="flex flex-wrap md:flex-col gap-4 w-full md:w-[25%] relative mt-4 md:mt-0">
          <div className={STAT_CARD_CLASS}>
            <div>
              <p>Top Performers</p>
              <p className="text-[6.5px] mt-3">
                Users with most bookings
              </p>
            </div>
            <div className="flex gap-1">
              <img src={checkMarkIconGold} alt="" />
              <p className="text-[10px]">{totalPerformers}</p>
            </div>
          </div>

          <div className="md:absolute md:right-0 top-24 h-[90px] flex flex-col justify-between bg-[#F3F3F3] outline-none rounded-lg p-2 text-[#343434] font-normal text-[10px] w-[145px]">
            <div>
              <p>Peak Performer</p>
              <p className="text-[6.5px] mt-1">{peakPeriod}</p>
            </div>
            <div className="flex gap-1">
              <img src={pieChartIconColored} alt="" />
              <p className="text-[10px]">1</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const d = payload[0].payload;
    return (
      <div className="p-2 bg-white border rounded-lg shadow-md custom-tooltip">
        <p className="font-medium">{d.name}</p>
        <p>{`${d.bookings} bookings`}</p>
      </div>
    );
  }
  return null;
};

const CustomLegend = ({ payload }) => {
  const legendLabels = {
    bookings: "Total Bookings",
  };
  return (
    <div className="flex justify-center">
      <ul className="flex space-x-4">
        {payload.map((entry, index) => (
          <li
            key={`item-${index}`}
            className="flex items-center space-x-2"
          >
            <span
              className="inline-block w-4 h-4 rounded"
              style={{ backgroundColor: entry.color, opacity: 0.2 }}
            ></span>
            <span className="text-[10px]">
              {legendLabels[entry.dataKey]}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TopPerformersCard;
