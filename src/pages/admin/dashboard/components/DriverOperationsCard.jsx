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



const DriverOperationsCard = () => {
  const sampleData = [
    {
      day: "Mon",
      demand: 65,
      availableDrivers: 100,
    },
    {
      day: "Tue",
      demand: 18,
      availableDrivers: 25,
    },
    {
      day: "Wed",
      demand: 80,
      availableDrivers: 98,
    },
    {
      day: "Thu",
      demand: 40,
      availableDrivers: 20,
    },
    {
      day: "Fri",
      demand: 83,
      availableDrivers: 100,
    },
    {
      day: "Sat",
      demand: 16,
      availableDrivers: 60,
    },
    {
      day: "Sun",
      demand: 17,
      availableDrivers: 22,
    },
  ];
  return (
    <div className="bg-white rounded-[10px] p-4 font-poppins">
      <div className="flex flex-wrap justify-between items-center gap-2">
        <p>Driver Operations</p>
        <div className="flex flex-wrap gap-4 items-center">
          <select className="bg-[#F3F3F3] outline-none rounded-lg px-2 text-[#B1B1B1] font-normal h-8 text-opacity-50 text-xs">
            <option>This week</option>
            <option>Last week</option>
          </select>
          <select className="bg-[#F3F3F3] outline-none rounded-lg px-2 text-[#B1B1B1] font-normal h-8 text-opacity-50 text-xs">
            <option>Select Region</option>
            <option>Lagos</option>
            <option>Abuja</option>
            <option>Kaduna</option>
            <option>Niger</option>
          </select>
        </div>
      </div>
      <div className="mt-8 flex w-full flex-col md:flex-row">
        <div className="w-full md:w-[88%] driver-analytics-chart">
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={sampleData} maxBarSize={16}>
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
              <Bar
                dataKey="demand"
                fill="#B1B1B1"
                fillOpacity={0.2}
                radius={4}
              />
              <Bar
                dataKey="availableDrivers"
                fill="#695E0F"
                fillOpacity={0.2}
                radius={4}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="flex flex-wrap md:flex-col gap-4 w-full md:w-[12%] relative mt-4 md:mt-0">
          <div className="md:absolute md:right-0 h-12 flex gap-2 items-center bg-[#F3F3F3] outline-none rounded-lg p-2 text-[#343434] font-normal text-[7.5px] w-[92px] ">
            <img src={checkMarkIconGold} alt="" />
            <div className="flex flex-col">
                <p>Total Active Drivers</p>
                <p className="text-[10px]">340</p>
            </div>
          </div>
          <div className="md:absolute md:right-0 top-16 h-12 flex gap-2 items-center bg-[#F3F3F3] outline-none rounded-lg p-2 text-[#343434] font-normal text-[7.5px] w-[92px] ">
            {/* <img src={averageAvailabilityIcon} alt="" /> */}
            <PiSteeringWheelFill size={30} />
            <div className="flex flex-col">
                <p>Average Availability</p>
                <p className="text-[10px]">65</p>
            </div>
          </div>
          <div className="md:absolute md:right-0 top-32 h-12 flex gap-2 items-center bg-[#F3F3F3] outline-none rounded-lg p-2 text-[#343434] font-normal text-[6.8px] w-[92px] ">
            <img src={pieChartIconColored} alt=""  />
            <div className="flex flex-col">
                <p>Peak Demand Coverage</p>
                <p className="text-[10px]">82%</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DriverOperationsCard;

const CustomTooltip = ({ payload, active }) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-2 bg-white border rounded-lg shadow-md custom-tooltip">
        <p>{`Demand: ${payload[0].payload.demand}`}</p>
        <p>{`Available Drivers: ${payload[0].payload.availableDrivers}`}</p>
      </div>
    );
  }
  return null;
};

const CustomLegend = ({ payload }) => {
  const legendLabels = {
    demand: "Demand",
    availableDrivers: "Available Drivers",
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
