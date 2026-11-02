import React from "react";
import { Link } from "react-router-dom";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

function DashboardCard({ title, value, percentageChange, chartData, link, lineColor }) {
  return (
    <div className="p-4 bg-white rounded-lg shadow-md">
      <h3 className="text-sm text-gray-600">{title}</h3>
      <div className="flex items-center justify-between">
        <p className="text-2xl font-bold">{value}</p>
        <p
          className={`text-sm ${
            percentageChange > 0 ? "text-green-500" : "text-red-500"
          }`}
        >
          {percentageChange > 0
            ? `+${percentageChange}%`
            : `${percentageChange}%`}
        </p>
      </div>
      <ResponsiveContainer width="100%" height={70}>
        <LineChart data={chartData}>
          <XAxis dataKey="name" hide />
          <YAxis hide />
          <Tooltip />
          <Line type="monotone" dataKey="pv" stroke={lineColor} dot={false} />
        </LineChart >
      </ResponsiveContainer>
      {link && (
        <Link
          to={link}
          className="block mt-2 text-sm text-gold-800 hover:underline"
        >
          See All
        </Link>
      )}
    </div>
  );
}

export default DashboardCard;
