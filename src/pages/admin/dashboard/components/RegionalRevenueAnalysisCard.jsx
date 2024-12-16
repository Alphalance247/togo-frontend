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
import { PiSteeringWheelFill } from "react-icons/pi";

const RegionalRevenueAnalysisCard = () => {
  const sampleData = [
    {
      region: "LAG",
      revenue: 65,
    },
    {
      region: "OGU",
      revenue: 18,
    },
    {
      region: "KAD",
      revenue: 80,
    },
    {
      region: "ABJ",
      revenue: 40,
    },
    {
      region: "ZAR",
      revenue: 83,
    },
    {
      region: "NIG",
      revenue: 16,
    },
    {
      region: "KWA",
      revenue: 17,
    },
    {
      region: "OYO",
      revenue: 17,
    },
    {
      region: "KAN",
      revenue: 17,
    },
  ];
  return (
    <div className="bg-white rounded-[10px] p-4 font-poppins">
      <div className="flex justify-between items-center">
        <p>Regional Revenue Analysis</p>
      </div>
      <div className="mt-8 flex w-full">
        <div className="w-[88%] driver-analytics-chart">
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={sampleData} maxBarSize={16}>
              <XAxis
                dataKey={"region"}
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "#1D1E1D" }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "#695E0F", textAnchor: "end" }}
                domain={[0, 100]}
              />
              <Tooltip content={CustomTooltip} />
              <Bar
                dataKey="revenue"
                fill="#B1B1B1"
                fillOpacity={0.2}
                radius={4}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="flex flex-col justify-end gap-4 w-[12%] relative">
          <div className="absolute bottom-4 right-0 h-12 flex gap-2 items-center bg-[#F3F3F3] outline-none rounded-lg p-2 text-[#343434] font-normal text-[7.5px] w-[92px] ">
            <img src={checkMarkIconGold} alt="" />
            <div className="flex flex-col">
              <p>Total Active Drivers</p>
              <p className="text-[10px]">340</p>
            </div>
          </div>
          <div className="absolute right-0 top-16 h-12 flex gap-2 items-center bg-[#F3F3F3] outline-none rounded-lg p-2 text-[#343434] font-normal text-[7.5px] w-[92px] ">
            {/* <img src={averageAvailabilityIcon} alt="" /> */}
            <PiSteeringWheelFill size={30} />
            <div className="flex flex-col">
              <p>Average Availability</p>
              <p className="text-[10px]">65</p>
            </div>
          </div>
          <div className="absolute right-0 top-32 h-12 flex gap-2 items-center bg-[#F3F3F3] outline-none rounded-lg p-2 text-[#343434] font-normal text-[6.8px] w-[92px] ">
            <img src={pieChartIconColored} alt="" />
            <div className="flex flex-col">
              <p>Peak revenue Coverage</p>
              <p className="text-[10px]">82%</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegionalRevenueAnalysisCard;


const CustomTooltip = ({ payload, active }) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-2 bg-white border rounded-lg shadow-md custom-tooltip">
          <p>{`revenue: ${payload[0].payload.revenue}`}</p>
          <p>{`region: `}</p>
        </div>
      );
    }
    return null;
  };