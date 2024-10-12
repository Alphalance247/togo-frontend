import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Rectangle } from "recharts";

function RevenueChart() {
  // Data for the bar chart
  const data = [
    { day: "01", revenue: 2000, dateRange: "07/11/2023 - 14/11/2023", amount: "₦2,000" },
    { day: "02", revenue: 3000, dateRange: "07/11/2023 - 14/11/2023", amount: "₦3,000" },
    { day: "03", revenue: 1500, dateRange: "07/11/2023 - 14/11/2023", amount: "₦1,500" },
    { day: "04", revenue: 3500, dateRange: "07/11/2023 - 14/11/2023", amount: "₦3,500" },
    { day: "05", revenue: 2500, dateRange: "07/11/2023 - 14/11/2023", amount: "₦2,500" },
    { day: "06", revenue: 3000, dateRange: "07/11/2023 - 14/11/2023", amount: "₦3,000" },
    { day: "07", revenue: 4000, dateRange: "07/11/2023 - 14/11/2023", amount: "₦4,000" },
    { day: "08", revenue: 4000, dateRange: "07/11/2023 - 14/11/2023", amount: "₦4,000" },
    { day: "09", revenue: 5000, dateRange: "07/11/2023 - 14/11/2023", amount: "₦5,000" },
    { day: "10", revenue: 3000, dateRange: "07/11/2023 - 14/11/2023", amount: "₦3,000" },
    { day: "11", revenue: 4000, dateRange: "07/11/2023 - 14/11/2023", amount: "₦4,000" },
    { day: "12", revenue: 8000, dateRange: "07/11/2023 - 14/11/2023", amount: "₦5,000" },
    { day: "13", revenue: 6000, dateRange: "07/11/2023 - 14/11/2023", amount: "₦6,000" },
    { day: "14", revenue: 4000, dateRange: "07/11/2023 - 14/11/2023", amount: "₦4,000" },
    { day: "15", revenue: 3000, dateRange: "07/11/2023 - 14/11/2023", amount: "₦3,000" },
    { day: "16", revenue: 9500, dateRange: "07/11/2023 - 14/11/2023", amount: "₦2,500" },
    { day: "17", revenue: 3000, dateRange: "07/11/2023 - 14/11/2023", amount: "₦3,000" },
    { day: "18", revenue: 2000, dateRange: "07/11/2023 - 14/11/2023", amount: "₦2,000" },
    { day: "19", revenue: 3500, dateRange: "07/11/2023 - 14/11/2023", amount: "₦3,500" },
    { day: "20", revenue: 2500, dateRange: "07/11/2023 - 14/11/2023", amount: "₦2,500" },
    { day: "21", revenue: 2000, dateRange: "07/11/2023 - 14/11/2023", amount: "₦2,000" },
    { day: "22", revenue: 3000, dateRange: "07/11/2023 - 14/11/2023", amount: "₦3,000" },
    { day: "23", revenue: 2500, dateRange: "07/11/2023 - 14/11/2023", amount: "₦2,500" },
    { day: "24", revenue: 4000, dateRange: "07/11/2023 - 14/11/2023", amount: "₦4,000" },
    { day: "25", revenue: 3500, dateRange: "07/11/2023 - 14/11/2023", amount: "₦3,500" },
  ];

  // Custom Tooltip to display revenue and date range
  const CustomTooltip = ({ payload, active }) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-2 bg-white border rounded-lg shadow-md custom-tooltip">
          <p>{`Date Range: ${payload[0].payload.dateRange}`}</p>
          <p>{`Revenue: ${payload[0].payload.amount}`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="p-4 bg-white rounded-lg shadow-md">
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} maxBarSize={12}>
          <XAxis dataKey="day" axisLine={false} tickLine={false} />
          <YAxis domain={[0, 10000]} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip />} cursor={false} />
          <Bar dataKey="revenue" fill="#8a7c1431" activeBar={<Rectangle fill="#8a7c14" />}  />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default RevenueChart;
