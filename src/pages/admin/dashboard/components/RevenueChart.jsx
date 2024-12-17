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

function RevenueChart() {
  // Data for the bar chart
  const data = [
    {
      day: "01",
      revenue: 2000,
      dateRange: "07/11/2023 - 14/11/2023",
      amount: "₦2,000",
    },
    {
      day: "02",
      revenue: 3000,
      dateRange: "07/11/2023 - 14/11/2023",
      amount: "₦3,000",
    },
    {
      day: "03",
      revenue: 1500,
      dateRange: "07/11/2023 - 14/11/2023",
      amount: "₦1,500",
    },
    {
      day: "04",
      revenue: 3500,
      dateRange: "07/11/2023 - 14/11/2023",
      amount: "₦3,500",
    },
    {
      day: "05",
      revenue: 2500,
      dateRange: "07/11/2023 - 14/11/2023",
      amount: "₦2,500",
    },
    {
      day: "06",
      revenue: 3000,
      dateRange: "07/11/2023 - 14/11/2023",
      amount: "₦3,000",
    },
    {
      day: "07",
      revenue: 4000,
      dateRange: "07/11/2023 - 14/11/2023",
      amount: "₦4,000",
    },
    {
      day: "08",
      revenue: 4000,
      dateRange: "07/11/2023 - 14/11/2023",
      amount: "₦4,000",
    },
    {
      day: "09",
      revenue: 5000,
      dateRange: "07/11/2023 - 14/11/2023",
      amount: "₦5,000",
    },
    {
      day: "10",
      revenue: 3000,
      dateRange: "07/11/2023 - 14/11/2023",
      amount: "₦3,000",
    },
    {
      day: "11",
      revenue: 4000,
      dateRange: "07/11/2023 - 14/11/2023",
      amount: "₦4,000",
    },
    {
      day: "12",
      revenue: 8000,
      dateRange: "07/11/2023 - 14/11/2023",
      amount: "₦5,000",
    },
    {
      day: "13",
      revenue: 6000,
      dateRange: "07/11/2023 - 14/11/2023",
      amount: "₦6,000",
    },
    {
      day: "14",
      revenue: 4000,
      dateRange: "07/11/2023 - 14/11/2023",
      amount: "₦4,000",
    },
    {
      day: "15",
      revenue: 3000,
      dateRange: "07/11/2023 - 14/11/2023",
      amount: "₦3,000",
    },
    {
      day: "16",
      revenue: 9500,
      dateRange: "07/11/2023 - 14/11/2023",
      amount: "₦2,500",
    },
    {
      day: "17",
      revenue: 3000,
      dateRange: "07/11/2023 - 14/11/2023",
      amount: "₦3,000",
    },
    {
      day: "18",
      revenue: 2000,
      dateRange: "07/11/2023 - 14/11/2023",
      amount: "₦2,000",
    },
    {
      day: "19",
      revenue: 3500,
      dateRange: "07/11/2023 - 14/11/2023",
      amount: "₦3,500",
    },
    {
      day: "20",
      revenue: 2500,
      dateRange: "07/11/2023 - 14/11/2023",
      amount: "₦2,500",
    },
    {
      day: "21",
      revenue: 2000,
      dateRange: "07/11/2023 - 14/11/2023",
      amount: "₦2,000",
    },
    {
      day: "22",
      revenue: 3000,
      dateRange: "07/11/2023 - 14/11/2023",
      amount: "₦3,000",
    },
    {
      day: "23",
      revenue: 2500,
      dateRange: "07/11/2023 - 14/11/2023",
      amount: "₦2,500",
    },
    {
      day: "24",
      revenue: 4000,
      dateRange: "07/11/2023 - 14/11/2023",
      amount: "₦4,000",
    },
    {
      day: "25",
      revenue: 3500,
      dateRange: "07/11/2023 - 14/11/2023",
      amount: "₦3,500",
    },
  ];

  // Custom Tooltip to display revenue and date range
  const CustomTooltip = ({ payload, active }) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-2 bg-white border rounded-lg shadow-md custom-tooltip">
          <p>{`${payload[0].payload.dateRange}`}</p>
          <p>{`Revenue: ${payload[0].payload.amount}`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="p-4 bg-white rounded-lg shadow-md min-h-[80vh]">
      <div className="flex justify-between items-center">
        <div className="flex gap-4 items-end">
          <h2 className="font-semibold">Revenue Earned over time</h2>
        </div>
        <div className="flex items-center gap-1">
          <Button className="bg-[#FCF8DE] text-[#1D1E1D] hover:bg-[#FFF]">
            Daily
          </Button>
          <Button className="bg-transparent shadow-transparent  text-[#B9B9B9] border-none outline-none hover:bg-[#FCF8DE]">
            Weekly
          </Button>
          <Button className="bg-transparent shadow-transparent  text-[#B9B9B9] border-none outline-none hover:bg-[#FCF8DE]">
            Monthly
          </Button>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <p className="text-[#1D1E1D]">From</p>
            <DatePicker />
          </div>

          <div className="flex items-center gap-2">
            <p className="text-[#1D1E1D]">Up to</p>
            <Input
              className="w-[49px] height-[44px] bg-[#f3f3f3]"
              placeholder="25"
            />
            <p className="text-[#1D1E1D]">days</p>
          </div>
        </div>
      </div>
      <div className="dashboard-analytics-chart pt-4">
        <ResponsiveContainer width="100%" height={430}>
          <BarChart
            data={data}
            maxBarSize={16}
            margin={{ top: 0, right: 0, left: 0, bottom: 0 }}
            padding={{ top: 0, right: 0, left: 0, bottom: 0 }}
          >
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: "#1D1E1D" }}
            />
            <YAxis
              domain={[0, 10000]}
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: "#1D1E1D", textAnchor: "end" }}
            />
            <Tooltip content={<CustomTooltip />} cursor={false} />
            <Bar
              dataKey="revenue"
              fill="#8a7c1431"
              activeBar={<Rectangle fill="#8a7c14" />}
              radius={4}
            />
          </BarChart>
        </ResponsiveContainer>
        <p className="text-center text-[13.33px] text-[#B9B9B9] mt-4">12th September 2023 to 5th March 2024</p>
      </div>
    </div>
  );
}

export default RevenueChart;
