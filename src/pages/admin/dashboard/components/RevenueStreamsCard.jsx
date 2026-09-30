import React, { useEffect, useMemo,useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import DatePickerWithRange from "./DatePickerWithRange";
import { useQuery } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { getRevenueTracking } from "@/services/admin";
import moment from "moment";

const RevenueStreamsCard = () => {
  const { token } = useSelector((state) => state.user);
  const today = new Date();
    const oneMonthAgo = new Date();
  oneMonthAgo.setMonth(today.getMonth() - 1);
  
  const [selectedDateRange, setSelectedDateRange] = useState({
    from: oneMonthAgo,
    to: today,
  });
 useEffect(() => {
    if (selectedDateRange.from && selectedDateRange.to) {
      // Fetch your data based on date range
      console.log("Date range selected:", selectedDateRange);
      // fetchRevenueData(selectedDateRange.from, selectedDateRange.to);
    }
  }, [selectedDateRange]);
  
  const { data, isLoading, error } = useQuery({
    queryKey: ["revenueTracking", token, moment(selectedDateRange.from).format("YYYY-MM-DD"), moment(selectedDateRange.to).format("YYYY-MM-DD")],
    queryFn: () => getRevenueTracking(token, moment(selectedDateRange.from).format("YYYY-MM-DD"), moment(selectedDateRange.to).format("YYYY-MM-DD")),
    onError: (error) => {
      console.error("Error fetching revenue tracking data:", error);
    },
  });
  
  // Process the revenue data for the chart
  const chartData = useMemo(() => {
    if (!data || !data.revenue_by_payment_method) {
      return [];
    }

    // Create a standardized data object with all payment types
    const paymentMethods = {};
    
    // Extract all payment types and initialize them
    data.revenue_by_payment_method.forEach(item => {
      // Convert to lowercase for consistency
      const paymentType = item.payment_type.toLowerCase();
      paymentMethods[paymentType] = item.total_revenue;
    });

    // For this example, we're creating a single data point
    // In a real app, you might have time-series data with multiple points
    return [paymentMethods];
  }, [data]);

  // Fallback to sample data if no real data is available
  const sampleData = [
    { card: 4, cash: 7 },
    { card: 16, cash: 20 },
    { card: 20, cash: 40 },
    { card: 20, cash: 35 },
    { card: 35, cash: 38 },
    { card: 46, cash: 55 },
    { card: 60, cash: 52 },
    { card: 50, cash: 50 },
    { card: 70, cash: 100 },
  ];

  // Use real data if available, otherwise use sample data
  const displayData = chartData.length > 0 ? chartData : sampleData;

  // Dynamically determine which payment methods to display as lines
  const paymentMethods = useMemo(() => {
    if (chartData.length > 0) {
      // Use the keys from the first data point to determine available payment methods
      return Object.keys(chartData[0]);
    }
    // Default payment methods from sample data
    return ["card", "cash"];
  }, [chartData]);

  // Define colors for different payment methods
  const paymentColors = {
    card: "#B9B9B9",
    cash: "#D3BD1E",
    pending: "#6B8E23", // Adding a color for "pending" type
    // Add more colors as needed for other payment types
  };

  if (isLoading) {
    return <div className="bg-white rounded-[10px] p-4 font-poppins">Loading...</div>;
  }

  if (error) {
    return (
      <div className="bg-white rounded-[10px] p-4 font-poppins">
        Error loading revenue data
      </div>
    );
  }

  return (
    <div className="bg-white rounded-[10px] p-4 font-poppins">
      <div className="flex flex-wrap justify-between items-center gap-2">
        <p>Earnings Analysis</p>
        <div className="">
          <DatePickerWithRange className={"opacity-50 px-0"}
          value={selectedDateRange}
          onChange={setSelectedDateRange}
          />
        </div>
      </div>
      <div className="mt-8 flex w-full">
        <div className="w-[100%] driver-analytics-chart">
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={displayData} maxLineSize={16}>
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
                domain={[0, 'auto']}
                padding={{ top: 10, bottom: 10 }}
                tickFormatter={(value) => {
                  if (value >= 1000000) {
                    return `${(value / 1000000).toFixed(1)}M`;
                  } else if (value >= 1000) {
                    return `${(value / 1000).toFixed(1)}K`;
                  }
                  return value;
                }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend content={<CustomLegend selectedDateRange={selectedDateRange} />} />

              {/* Dynamically generate Line components based on available payment methods */}
              {paymentMethods.map(method => (
                <Line
                  key={method}
                  dataKey={method}
                  stroke={paymentColors[method] || "#000000"} // Use default color if not defined
                  radius={4}
                  type={"monotone"}
                  dot={false}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default RevenueStreamsCard;

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-2 bg-white border rounded-lg shadow-md custom-tooltip">
        {payload.map((entry, index) => (
          <p key={index} style={{ color: entry.color }}>
            {`${entry.name}: ${entry.value}`}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const CustomLegend = ({ payload,selectedDateRange }) => {
  return (
    <div className="flex items-end">
      <span className="flex-1 text-center ml-16 text-[8px] text-[#343434]">
        {selectedDateRange.from && selectedDateRange.to && (
          < >
            Showing data from {moment(selectedDateRange.from).format("DD MMM YYYY")} to {moment(selectedDateRange.to).format("DD MMM YYYY")}
          </>
        )}
      </span>
      <ul className="flex space-x-4">
        {payload && payload.map((entry, index) => (
          <li key={`item-${index}`} className="flex items-center space-x-2">
            <span
              className="inline-block w-4 h-4 rounded"
              style={{ backgroundColor: entry.color }}
            ></span>
            <span className="text-[10px]">
              {/* Capitalize first letter for display */}
              {entry.value.charAt(0).toUpperCase() + entry.value.slice(1)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};