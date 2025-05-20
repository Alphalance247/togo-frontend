import React, { useState } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Sector } from "recharts";

export const TransportModesChart = ({ data, isLoading }) => {
  console.log("Transport Modes Chart Data:", data);
  const [year, setYear] = useState(new Date().getFullYear());
  const [activeIndex, setActiveIndex] = useState(null);

  // Process and filter data to only show non-zero values
  const processData = (rawData) => {
    console.log("Raw Data:", rawData);
    // Filter out zero values and map data to the format needed for the chart
    const filteredData = (rawData || [])
      .filter(item => item.count > 0)
      .map(item => ({
        name: item.type,
        value: item.count,
        percentage: parseFloat(item.percentage.replace('%', ''))
      }));
    
    // Return the filtered data even if empty
    return filteredData;
  };

  const chartData = processData(data);

  // Define colors for each transport mode
  const COLORS = ["#F9EDAF", "#BDBDBD", "#F6B4AA", "#C3E5C9"];

  // Custom shape for the pie sector
  const renderActiveShape = (props) => {
    const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill } = props;
    
    return (
      <g>
        <Sector
          cx={cx}
          cy={cy}
          innerRadius={innerRadius}
          outerRadius={outerRadius}
          startAngle={startAngle}
          endAngle={endAngle}
          fill={fill}
        />
      </g>
    );
  };

  // Year selector dropdown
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


  // Connector lines for the labels
  const renderConnectorLines = () => {
    if (chartData.length === 0) return null;
    
    const cx = 150;
    const cy = 150;
    const radius = 85;
    
    return chartData.map((entry, index) => {
      // Calculate the position based on the middle angle of the pie sector
      let startAngle = 0;
      for (let i = 0; i < index; i++) {
        startAngle += (chartData[i].percentage / 100) * 360;
      }
      const midAngle = startAngle + ((entry.percentage / 100) * 360) / 2;
      const midAngleRad = (midAngle * Math.PI) / 180;
      
      // Calculate endpoints for the connector lines
      const x1 = cx + radius * Math.cos(midAngleRad);
      const y1 = cy + radius * Math.sin(midAngleRad);
      
      // Determine which direction to extend the line
      const isRight = midAngle < 90 || midAngle > 270;
      
      // Extend line outward
      const lineLength = 20;
      const horizontalLength = 40;
      const x2 = x1 + (isRight ? lineLength : -lineLength);
      const y2 = y1;
      
      // Add horizontal extension
      const x3 = x2 + (isRight ? horizontalLength : -horizontalLength);
      const y3 = y2;
      
      // Text positioning
      const textX = x3 + (isRight ? 5 : -5);
      const textY = y3;
      const textAnchor = isRight ? "start" : "end";
      
      return (
        <g key={`connector-${index}`}>
          <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={COLORS[index % COLORS.length]} strokeWidth={1} />
          <line x1={x2} y1={y2} x2={x3} y2={y3} stroke={COLORS[index % COLORS.length]} strokeWidth={1} />
          <circle cx={x3} cy={y3} r={3} fill={COLORS[index % COLORS.length]} />
          <text x={textX} y={textY} textAnchor={textAnchor} dominantBaseline="middle" className="text-xs">
            {entry.percentage}%
          </text>
        </g>
      );
    });
  };

  // Custom loading state
  const renderLoadingState = () => {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="w-32 h-32 rounded-full bg-gray-200 animate-pulse relative">
          <div className="w-16 h-16 rounded-full bg-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-lg p-4 font-sans w-full">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Modes of Transport</h2>
        <YearSelector />
      </div>
      
      {isLoading ? (
        renderLoadingState()
      ) : chartData.length > 0 ? (
        <div className="relative">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  dataKey="value"
                  onMouseEnter={(_, index) => setActiveIndex(index)}
                  onMouseLeave={() => setActiveIndex(null)}
                  activeIndex={activeIndex}
                  activeShape={renderActiveShape}
                  startAngle={90}
                  endAngle={450}
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                {renderConnectorLines()}
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          {/* Legend and counts */}
          <div className="flex flex-wrap justify-center mt-4 gap-x-6">
            {chartData.map((entry, index) => (
              <div key={`legend-${index}`} className="flex items-center mb-2">
                <div 
                  className="w-4 h-4 mr-2" 
                  style={{ backgroundColor: COLORS[index % COLORS.length] }}
                ></div>
                <span className="mr-2">{entry.name}</span>
                <span className="font-bold">{entry.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex justify-center items-center h-64">
          <div className="text-center">
            <p className="text-lg text-gray-500 font-medium">No data available</p>
            <p className="text-sm text-gray-400">No transport mode data to display for this period</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default TransportModesChart;