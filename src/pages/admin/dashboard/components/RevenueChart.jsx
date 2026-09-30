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
import Funnel from "@assets/Funnel.png";
import { CiSearch } from "react-icons/ci";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useNavigate } from "react-router-dom";
import DatePicker from "./DatePicker";
import Skeleton from "@mui/material/Skeleton";
import { format } from "date-fns";
import { debounce } from 'lodash';

function RevenueChart({
  isLoading,
  view,
  setView,
  date,
  setDate,
  dateCount,
  setDateCount,
  data,
}) {

  const formatChartDate = (dateString) => {
    const date = new Date(dateString);
    return format(date, "yyyy-MM-dd");
  };

  const getDateKey = (view) => {
    switch (view.toLowerCase()) {
      case "daily":
        return "day";
      case "weekly":
        return "week";
      case "monthly":
        return "month";
      default:
        return "day";
    }
  };

  const dateKey = getDateKey(view);

  const formatDisplayDate = (dateString) => {
    const date = new Date(dateString);
    return format(date, "do MMMM yyyy");
  };

  const displayStartDate = data?.startDate ? formatDisplayDate(data.startDate) : '';
  const displayEndDate = data?.endDate ? formatDisplayDate(data.endDate) : '';

  const CustomTooltip = ({ payload, active }) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-2 bg-white border rounded-lg shadow-md custom-tooltip">
          <p>{`${formatChartDate(payload[0].payload[getDateKey(view)])}`}</p>
          <p>{`Revenue: N${payload[0].payload.total_revenue}`}</p>
        </div>
      );
    }
    return null;
  };
console.log(data);
  

  return (
    <div className="p-4 bg-white rounded-lg shadow-md max-h-[80vh]">
      <div className="flex flex-wrap justify-between items-center gap-3">
        <div className="flex gap-4 items-end">
          <h2 className="font-semibold">Revenue Earned over time</h2>
        </div>
        <div className="flex items-center gap-1">
          <Button
            onClick={() => setView("daily")}
            disabled={isLoading}
            className={
              view === "daily"
                ? "bg-[#FCF8DE] text-[#1D1E1D] hover:bg-[#FFF]"
                : "bg-transparent shadow-transparent text-[#B9B9B9] hover:bg-[#FCF8DE]"
            }
          >
            Daily
          </Button>
          <Button
            onClick={() => setView("weekly")}
            disabled={isLoading}
            className={
              view === "weekly"
                ? "bg-[#FCF8DE] text-[#1D1E1D] hover:bg-[#FFF]"
                : "bg-transparent shadow-transparent text-[#B9B9B9] hover:bg-[#FCF8DE]"
            }
          >
            Weekly
          </Button>
          <Button
            onClick={() => setView("monthly")}
            disabled={isLoading}
            className={
              view === "monthly"
                ? "bg-[#FCF8DE] text-[#1D1E1D] hover:bg-[#FFF]"
                : "bg-transparent shadow-transparent text-[#B9B9B9] hover:bg-[#FCF8DE]"
            }
          >
            Monthly
          </Button>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <p className="text-[#1D1E1D]">From</p>
            <DatePicker date={date} setDate={setDate} isLoading={isLoading} />
          </div>

          <div className="flex items-center gap-2">
            <p className="text-[#1D1E1D]">Up to</p>
            <Input
              className="w-[49px] height-[44px] bg-[#f3f3f3]"
              placeholder="25"
              value={dateCount}
              onChange={e => setDateCount(e.target.value)}
            />
            <p className="text-[#1D1E1D]">
              {view === "daily" && "days"}
              {view === "weekly" && "weeks"}
              {view === "monthly" && "months"}
            </p>
          </div>
        </div>
      </div>
      {isLoading && (
        <div className="pt-4">
          <div className="flex items-end justify-between h-[430px] w-full">
            {[...Array(20)].map((_, index) => (
              <Skeleton
                key={index}
                variant="rounded"
                width={16}
                height={index % 2 === 0 ? 215 : 400} // Add fixed height or use percentage
                className="rounded-t-sm bg-gray-200 mx-1" // Add background color and margin
                style={{
                  transform: "translateY(0)", // Ensure proper positioning
                  display: "block", // Ensure visibility
                }}
              />
            ))}
          </div>
        </div>
      )}

      {!isLoading &&
        (data.earnings && data.earnings[0] !== 0 ? (
          <div className="dashboard-analytics-chart pt-4">
            <ResponsiveContainer width="100%" height={430}>
              <BarChart
                data={data.earnings}
                maxBarSize={16}
                margin={{ top: 0, right: 0, left: 0, bottom: 0 }}
                padding={{ top: 0, right: 0, left: 0, bottom: 0 }}
              >
                <XAxis
                  dataKey={dateKey}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#1D1E1D" }}
                  tickFormatter={formatChartDate}
                />
                <YAxis
                  domain={[0, "data range"]}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#1D1E1D", textAnchor: "end" }}
                />
                <Tooltip content={<CustomTooltip />} cursor={false} />
                <Bar
                  dataKey="total_revenue"
                  fill="#8a7c1431"
                  activeBar={<Rectangle fill="#8a7c14" />}
                  radius={4}
                />
              </BarChart>
            </ResponsiveContainer>
            <p className="text-center text-[13.33px] text-[#B9B9B9] mt-4">
              {/* 12th September 2023 to 5th March 2024 */}
              <span>{displayStartDate}</span> to <span>{displayEndDate}</span>
            </p>
          </div>
        ) : (
          <div className="h-[500px] w-full flex items-center justify-center text-gray-500">
            <p>No data available</p>
          </div>
        ))}
    </div>
  );
}

export default RevenueChart;
