import React from 'react';

function DashboardCard({ title, value, percentageChange, children }) {
  return (
    <div className="flex flex-col justify-between w-full p-4 bg-white rounded-lg shadow-md">
      <h3 className="text-sm text-gray-600">{title}</h3>
      <div className="flex items-center justify-between">
        
        <p className="text-2xl font-bold">{value}</p>
        <p className={`text-sm ${percentageChange > 0 ? 'text-green-500' : 'text-red-500'}`}>
          {percentageChange > 0 ? `+${percentageChange}%` : `${percentageChange}%`}
        </p>
      </div>
      <div className="flex items-center justify-between mt-4">
        
        
      </div>
      <div className="w-full h-24">
          {children} {/* This is where the chart will be rendered */}
        </div>
    </div>
  );
}

export default DashboardCard;
