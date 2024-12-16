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

const RevenueStreamsCard = () => {
    const sampleData = [
        {
          
          cash: 7,
          card: 4
        },
        {
          cash: 20,
          card: 16
        },
        {
          cash: 40,
          card: 20
        },
        {
          cash: 35,
          card: 20
        },
        {
          cash: 38,
          card: 35
        },
        {
          cash: 55,
          card: 46
        },
        {
          cash: 52,
          card: 60
        },
        {
          cash: 50,
          card: 50
        },
        {
          cash: 100,
          card: 70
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
        <div className="w-[100%] driver-analytics-chart">
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={sampleData} maxLineSize={16}>
              <XAxis
                dataKey={""}
                hide
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "#1D1E1D" }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "#695E0F", textAnchor: "end" }}
                domain={[0, 100]}
                ticks={[0, 20, 40, 60, 80, 100]}
                padding={{ top: 10, bottom: 10 }}
              />
              <Tooltip content={CustomTooltip} />
              <Legend content={CustomLegend} />
              <Line
                dataKey="cash"
                stroke="#D3BD1E"
                radius={4}
                type={"monotone"}
                dot={false}
              />
              <Line
                dataKey="card"
                stroke="#B9B9B9"
                radius={4}
                type={"monotone"}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

       
      </div>
    </div>
  );
};

export default RevenueStreamsCard;

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const { cash, card } = payload[0].payload;
    return (
      <div className="p-2 bg-white border rounded-lg shadow-md custom-tooltip">
        <p>{`Cash: ${cash}`}</p>
        <p>{`Card: ${card}`}</p>
      </div>
    );
  }
  return null;
};
const CustomLegend = ({ payload }) => {
    return (
      <div className="flex items-end">
        <span className="flex-1 text-center ml-16 text-[8px] text-[#B9B9B9]">
          20th January 2024 to 10th December 2024
        </span>
        <ul className="flex space-x-4">
          {payload.map((entry, index) => (
            <li key={`item-${index}`} className="flex items-center space-x-2">
              <span
                className="inline-block w-4 h-4 rounded"
                style={{ backgroundColor: entry.color }}
              ></span>
              <span className="text-[10px]">{entry.value}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  };
