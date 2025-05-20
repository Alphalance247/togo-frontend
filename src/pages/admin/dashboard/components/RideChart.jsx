import { useQuery } from "@tanstack/react-query";
import React, { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell
} from "recharts";

export const RideChart = ({ data, isLoading }) => {
  const [year, setYear] = useState(new Date().getFullYear());
  const [activeBar, setActiveBar] = useState(null);

 
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-gray-800 text-white p-3 rounded shadow-lg">
          <p className="text-center">{`${data.month} ${year}`}</p>
          <p className="text-center font-bold text-xl">{`${data.rides} rides`}</p>
        </div>
      );
    }
    return null;
  };

  // Custom bar shape to get rounded tops
  const CustomBar = (props) => {
    const { x, y, width, height, index } = props;
    const isActive = activeBar === index;
    
    return (
      <g>
        <rect
          x={x}
          y={y}
          width={width}
          height={height}
          rx={8}
          fill={isActive ? "#d4770e" : "#e9e2cd"}
          className="transition-colors duration-300"
        />
        {isActive && (
          <rect
            x={x}
            y={y + height - 6}
            width={width}
            height={6}
            fill="#c23327"
          />
        )}
      </g>
    );
  };

 // ...existing code...
const YearSelector = () => {
  const startYear = 2023;
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: currentYear - startYear + 1 }, (_, i) => startYear + i);

  return (
    <div className="relative">
      <select
        value={year}
        onChange={(e) => setYear(parseInt(e.target.value))}
        className="appearance-none bg-gray-200 px-4 py-2 pr-8 rounded-lg text-lg"
      >
        {years.map((y) => (
          <option key={y} value={y}>{y}</option>
        ))}
      </select>
      <div className="absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
        </svg>
      </div>
    </div>
  );
};
// ...existing code...

  return (
    <div className="bg-white rounded-lg p-4 font-sans w-full">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Rides Over Time</h2>
        <YearSelector />
      </div>
      
      {isLoading ? (
        <div className="pt-4">
          <div className="flex items-end justify-between h-80 w-full">
            {[...Array(12)].map((_, index) => (
              <div
                key={index}
                style={{
                  width: '16px',
                  height: `${40 + Math.random() * 180}px`,
                  borderRadius: '4px 4px 0 0'
                }}
                className="bg-gray-200 mx-1 animate-pulse"
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
              onMouseMove={(data) => {
                if (data && data.activeTooltipIndex !== undefined) {
                  setActiveBar(data.activeTooltipIndex);
                }
              }}
              onMouseLeave={() => setActiveBar(null)}
            >
              <XAxis 
                dataKey="month" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#666666' }}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#666666' }}
                domain={[0, 'dataMax + 100']}
                ticks={[0, 200, 400, 600, 800]}
              />
              <Tooltip 
                content={<CustomTooltip />}
                cursor={false}
              />
              <Bar 
                dataKey="rides" 
                shape={<CustomBar />}
                barSize={40}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

export default RideChart;