import React from 'react';

function DashboardCard({ title, value, percentageChange, children }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 w-full flex flex-col justify-between">
      <h3 className="text-gray-600 text-sm">{title}</h3>
      <div className="flex justify-between items-center">
        
        <p className="text-2xl font-bold">{value}</p>
        <p className={`text-sm ${percentageChange > 0 ? 'text-green-500' : 'text-red-500'}`}>
          {percentageChange > 0 ? `+${percentageChange}%` : `${percentageChange}%`}
        </p>
      </div>
      <div className="flex justify-between items-center mt-4">
        
        
      </div>
      <div className="w-full h-24">
          {children} {/* This is where the chart will be rendered */}
        </div>
    </div>
  );
}

export default DashboardCard;
