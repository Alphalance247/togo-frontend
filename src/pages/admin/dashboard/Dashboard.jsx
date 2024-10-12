import React from "react";
import { Link } from "react-router-dom";
import { Layout, DashboardCard } from "./components";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

function Dashboard() {
  const cards = [
    {
      title: "Total Rides",
      value: "42,365",
      percentageChange: 1.2,
      link: "/rides",
      lineColor: "#8a7d14",
      chartData: [
        { name: "Page A", uv: 4000, pv: 2400, amt: 2400 },
        { name: "Page B", uv: 8000, pv: 1800, amt: 2200 },
        { name: "Page C", uv: 2000, pv: 5000, amt: 2900 },
        { name: "Page D", uv: 1000, pv: 10000, amt: 3500 },
        { name: "Page E", uv: 12000, pv: 400, amt: 3800 },
        { name: "Page F", uv: 3000, pv: 7000, amt: 2700 },
        { name: "Page G", uv: 6000, pv: 4000, amt: 3100 },
      ],
    },
    {
      title: "Active Users",
      value: "34,988",
      percentageChange: 3.5,
      link: "/active-users",
      lineColor: "#82ca9d",
      chartData: [
        { name: "Page A", uv: 3000, pv: 1500, amt: 2400 },
        { name: "Page B", uv: 9000, pv: 2300, amt: 2700 },
        { name: "Page C", uv: 1000, pv: 8000, amt: 3200 },
        { name: "Page D", uv: 12000, pv: 500, amt: 2800 },
        { name: "Page E", uv: 8000, pv: 4000, amt: 3100 },
        { name: "Page F", uv: 2500, pv: 6500, amt: 2700 },
        { name: "Page G", uv: 7000, pv: 3000, amt: 2500 },
      ],
    },
    {
      title: "Ride Bookings",
      value: "65,009",
      percentageChange: -3.2,
      link: "/bookings",
      lineColor: "#ff7300",
      chartData: [
        { name: "Page A", uv: 6000, pv: 4000, amt: 3000 },
        { name: "Page B", uv: 300, pv: 5000, amt: 2500 },
        { name: "Page C", uv: 8000, pv: 2000, amt: 3200 },
        { name: "Page D", uv: 5000, pv: 7000, amt: 2700 },
        { name: "Page E", uv: 12000, pv: 300, amt: 3500 },
        { name: "Page F", uv: 7000, pv: 2000, amt: 2800 },
        { name: "Page G", uv: 10000, pv: 400, amt: 3100 },
      ],
    },
    {
      title: "Total Revenue",
      value: "234,098",
      percentageChange: -3.1,
      link: "/revenue",
      lineColor: "#387908",
      chartData: [
        { name: "Page A", uv: 5000, pv: 8000, amt: 2900 },
        { name: "Page B", uv: 12000, pv: 4000, amt: 3500 },
        { name: "Page C", uv: 6000, pv: 5000, amt: 2800 },
        { name: "Page D", uv: 1000, pv: 10000, amt: 3500 },
        { name: "Page E", uv: 14000, pv: 1000, amt: 3200 },
        { name: "Page F", uv: 5000, pv: 3000, amt: 2700 },
        { name: "Page G", uv: 8000, pv: 7000, amt: 3000 },
      ],
    },
  ];
  

  return (
    <Layout pageTitle="Dashboard" pageSubtitle="Overview and Insights of To-Go Metrics">
      <div className="grid grid-cols-1 gap-4 mb-4 md:grid-cols-4">
        {cards.map((card, index) => (
          <DashboardCard
            key={index}
            title={card.title}
            value={card.value}
            percentageChange={card.percentageChange}
          >
            <ResponsiveContainer width="100%" height={70}>
              <LineChart data={card.chartData}>
                <XAxis dataKey="name" hide />
                <YAxis hide />
                <Tooltip />
                <Line type="monotone" dataKey="pv" stroke={card.lineColor} />
              </LineChart>
            </ResponsiveContainer>
            <Link to={card.link} className="block mt-2 text-sm text-gold-800 hover:underline">
              See All
            </Link>
          </DashboardCard>
        ))}
      </div>
    </Layout>
  );
}

export default Dashboard;
