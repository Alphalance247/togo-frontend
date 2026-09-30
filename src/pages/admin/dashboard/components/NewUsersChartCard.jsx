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
import { checkMarkIconGold, pieChartIconColored } from "@assets";
import { Skeleton } from "@mui/material";

const TIMEFRAMES = ["Monthly", "Weekly", "Daily"];


const NewUsersChartCard = ({
  data = [],
  isLoading,
  timeframe = "Monthly",
  setTimeframe,
}) => {
  const totalNewUsers = data.reduce(
    (sum, entry) => sum + (entry.new_users || 0),
    0
  );
  const peakEntry = data.reduce(
    (best, entry) =>
      (entry.new_users || 0) > (best?.new_users || 0) ? entry : best,
    null
  );
  const peakPeriod = peakEntry ? peakEntry.label : "—";
  const peakLabel =
    timeframe === "Monthly"
      ? "Peak Month"
      : timeframe === "Weekly"
      ? "Peak Week"
      : "Peak Day";

  return (
    <div className="bg-white rounded-[10px] p-4 font-poppins w-full h-full flex flex-col">
      <div className="flex flex-wrap justify-between items-center gap-2">
        <p>New Users Registered</p>
        <div className="flex gap-4 items-center">
          <select
            value={timeframe}
            onChange={(e) => setTimeframe(e.target.value)}
            className="bg-[#F3F3F3] outline-none rounded-lg px-2 text-[#B1B1B1] font-normal h-8 text-opacity-50 text-xs"
          >
            {TIMEFRAMES.map((tf) => (
              <option key={tf} value={tf}>
                {tf}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="mt-8 flex w-full flex-1 flex-col md:flex-row">
        <div className="w-full md:w-[88%] driver-analytics-chart">
          {isLoading ? (
            <div className="h-[250px] flex items-center justify-center">
              <Skeleton
                variant="rectangular"
                className="w-full h-full rounded"
              />
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={data} maxBarSize={16}>
                <XAxis
                  dataKey="label"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#1D1E1D" }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#695E0F", textAnchor: "end" }}
                  domain={[0, "dataMax"]}
                  allowDecimals={false}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend content={<CustomLegend />} />
                <Bar
                  dataKey="new_users"
                  fill="#695E0F"
                  fillOpacity={0.2}
                  radius={4}
                />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="flex flex-wrap md:flex-col gap-4 w-full md:w-[12%] relative mt-4 md:mt-0">
          <div className="md:absolute md:right-0 h-12 flex gap-2 items-center bg-[#F3F3F3] outline-none rounded-lg p-2 text-[#343434] font-normal text-[7.5px] w-[92px]">
            <img src={checkMarkIconGold} alt="" />
            <div className="flex flex-col">
              <p>Total New Users</p>
              <p className="text-[10px]">{totalNewUsers}</p>
            </div>
          </div>
          <div className="md:absolute md:right-0 top-16 h-12 flex gap-2 items-center bg-[#F3F3F3] outline-none rounded-lg p-2 text-[#343434] font-normal text-[6.8px] w-[92px]">
            <img src={pieChartIconColored} alt="" />
            <div className="flex flex-col">
              <p>{peakLabel}</p>
              <p className="text-[10px]">{peakPeriod}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewUsersChartCard;

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="p-2 bg-white border rounded-lg shadow-md custom-tooltip">
        <p className="font-medium">{data.label}</p>
        <p>{`${data.new_users} new users`}</p>
      </div>
    );
  }
  return null;
};

const CustomLegend = ({ payload }) => {
  const legendLabels = {
    new_users: "New Users",
  };
  return (
    <div className="flex justify-center">
      <ul className="flex space-x-4">
        {payload.map((entry, index) => (
          <li key={`item-${index}`} className="flex items-center space-x-2">
            <span
              className="inline-block w-4 h-4 rounded"
              style={{ backgroundColor: entry.color, opacity: 0.2 }}
            ></span>
            <span className="text-[10px]">{legendLabels[entry.dataKey]}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};
