import React from 'react';
import { Bar } from 'react-chartjs-2';

function RevenueChart() {
  const data = {
    labels: Array.from({ length: 25 }, (_, i) => `Day ${i + 1}`),
    datasets: [
      {
        label: 'Revenue Earned Over Time',
        data: [30, 40, 55, 70, 87, 60, 50, 45, 40, 35, 30, 25, 20, 15, 10, 5, 50, 60, 70, 80, 90, 100, 110, 120, 130],
        backgroundColor: 'rgba(75, 192, 192, 0.6)',
        borderColor: 'rgba(75, 192, 192, 1)',
        borderWidth: 1,
      },
    ],
  };

  const options = {
    maintainAspectRatio: false,
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 20,
        },
      },
    },
  };

  return (
    <div className="bg-white shadow-md rounded-lg p-6 mt-4 h-[400px] poppins">
      <Bar data={data} options={options} />
    </div>
  );
}

export default RevenueChart;
