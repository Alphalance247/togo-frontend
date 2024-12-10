import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { checkMarkIconGold } from "@assets";
import { PiSteeringWheelFill } from "react-icons/pi";
import Head from "@assets/Ellipse2.png";
import DatePickerWithRange from "./DatePickerWithRange";

const DriverEarningsCard = () => {
  const sampleData = [
    {
      earningsPercentage: 18,
    },
    {
      earningsPercentage: 10,
    },
    {
      earningsPercentage: 45,
    },
    {
      earningsPercentage: 38,
    },
    {
      earningsPercentage: 55,
    },
    {
      earningsPercentage: 50,
    },
  ];
  return (
    <div className="bg-white rounded-[10px] p-4 font-poppins">
      <div className="flex justify-between items-center">
        <p>Earnings Analysis</p>
        <div className="">
        
          <DatePickerWithRange className={"opacity-50 px-0"} />
        
        </div>
      </div>
      <div className="mt-8 flex w-full">
        <div className="w-[75%] driver-analytics-chart">
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={sampleData} maxLineSize={16}>
              <XAxis
                dataKey={"day"}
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
              <Legend content={CustomLegend} />
              <Line
                dataKey="earningsPercentage"
                stroke="#D3BD1E"
                radius={4}
                type={"monotone"}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="flex flex-col gap-4 w-[25%] relative">
          <div className="absolute right-0  h-[80px] flex flex-col justify-between bg-[#F3F3F3] outline-none rounded-lg p-2 text-[#343434] font-normal text-[10px] w-[145px]">
            <div>
              <p>Top 5 Performers</p>
              <p className="text-[6.5px] mt-3">
                Drivers earning within 20-30k per week
              </p>
            </div>

            <div className="flex gap-1 ">
              <img src={Head} alt="" className="w-4 h-4" />
              <img src={Head} alt="" className="w-4 h-4" />
              <img src={Head} alt="" className="w-4 h-4" />
              <img src={Head} alt="" className="w-4 h-4" />
              <img src={Head} alt="" className="w-4 h-4" />
            </div>
          </div>

          <div className="absolute right-0 top-24  h-[90px] flex flex-col justify-between bg-[#F3F3F3] outline-none rounded-lg p-2 text-[#343434] font-normal text-[10px] w-[145px]">
            <div>
              <p>Low Earners</p>
              <p className="text-[6.5px] mt-1">
                Drivers with significant drops or earning below the earnings
                threshold (2k per week)
              </p>
            </div>

            <div className="flex gap-1 ">
              <img src={Head} alt="" className="w-4 h-4" />
              <img src={Head} alt="" className="w-4 h-4" />
              <img src={Head} alt="" className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DriverEarningsCard;

const CustomTooltip = ({ payload, active }) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-2 bg-white border rounded-lg shadow-md custom-tooltip">
        <p>{`Earnings (%): ${payload[0].payload.earningsPercentage}%`}</p>
      </div>
    );
  }
  return null;
};

const CustomLegend = ({ payload }) => {
  //   const legendLabels = {
  //     demand: "Demand",
  //     availableDrivers: "Available Drivers",
  //   };
  return (
    <div className="flex justify-center">
      <ul className="flex space-x-4">
        {payload.map((entry, index) => (
          <li key={`item-${index}`} className="flex items-center space-x-2">
            <span
              className="inline-block w-4 h-4 rounded"
              style={{ backgroundColor: entry.color, opacity: 0.2 }}
            ></span>
            <span className="text-[10px]">
              20th January 2024 to 10th December 2024
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};
