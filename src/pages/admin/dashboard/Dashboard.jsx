import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getDashboardData } from "@/services/admin";
import { format } from "date-fns";
import { Card, Layout, RevenueChart } from "./components";
import { useSelector, useDispatch } from "react-redux";
import { newNotification } from "@/reducers/notificationReducer";
import { canViewPassengerAnalytics } from "@/utils";
import Skeleton from '@mui/material/Skeleton';


function Dashboard() {
  const [view, setView] = useState("daily");
  const [startDate, setStartDate] = useState("2024-12-01");
  const [dateCount, setDateCount] = useState(25);
  const { token, user } = useSelector((state) => state.user);
  // Total Platform Revenue is confidential: admins only, never Partners.
  // (Same admin gate as Sidebar.jsx.)
  const isAdmin = Boolean(user?.is_staff || user?.is_superuser);

  const { data, isLoading, error } = useQuery({
    queryKey: ["dashboardData", view, startDate, dateCount],
    queryFn: () =>
      getDashboardData(token, view, format(startDate, "yyyy-MM-dd"), dateCount),
  });
  // if (error) return <div>{error.message}</div>;

  const cards = [
    {
      title: "Total Rides",
      value: data?.total_rides_completed,
      percentageChange: 1.2,
      link: "/admin/dashboard/rides",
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
      value: data?.total_active_users,
      percentageChange: 3.5,
      link: canViewPassengerAnalytics(user)
        ? "/admin/user-analytics"
        : undefined,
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
      value: data?.total_ride_bookings,
      percentageChange: -3.2,
      link: "/admin/dashboard/rides",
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
      value: data?.total_revenue,
      percentageChange: -3.1,
      link: "/admin/financial-analytics",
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
    
    // ...(isAdmin
    //   ? [
    //       {
    //         title: "Total Platform Revenue",
    //         value: `N${data?.total_driver_payout}`,
    //         percentageChange: 4.2,
    //         link: "/admin/financial-analytics",
    //         lineColor: "#7c3aed",
    //         chartData: [
    //           { name: "Page A", uv: 4000, pv: 6000, amt: 2400 },
    //           { name: "Page B", uv: 7000, pv: 5000, amt: 2600 },
    //           { name: "Page C", uv: 3000, pv: 9000, amt: 3000 },
    //           { name: "Page D", uv: 9000, pv: 4000, amt: 2800 },
    //           { name: "Page E", uv: 6000, pv: 8000, amt: 3200 },
    //           { name: "Page F", uv: 11000, pv: 6000, amt: 3000 },
    //           { name: "Page G", uv: 8000, pv: 10000, amt: 3400 },
    //         ],
    //       },
    //     ]
    //   : []),
  ];

  const revenueChartData = {
    startDate: data?.start_date,
    endDate: data?.end_date,
    earnings: data?.revenue_earned_overtime,
  };

  return (
    <Layout
      pageTitle="Dashboard"
      pageSubtitle="Overview and Insights of To-Go Metrics"
    >
      {isLoading && (
        <div>
          {/* Display skeletons while loading */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4 md:grid-cols-4">
            {[...Array(cards.length)].map((_, index) => (
              <Skeleton
                key={index}
                variant="rounded"
                height={200}
              />
            ))}
          </div>
        </div>
      )}
      {!isLoading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4 md:grid-cols-4">
          {cards.map((card, index) => (
            <Card
              key={index}
              title={card.title}
              value={card.value}
              percentageChange={card.percentageChange}
              chartData={card.chartData}
              link={card.link}
              lineColor={card.lineColor}
            />
          ))}
        </div>
      )}

      <RevenueChart
        view={view}
        setView={setView}
        isLoading={isLoading}
        date={startDate}
        setDate={setStartDate}
        dateCount={dateCount}
        setDateCount={setDateCount}
        data={revenueChartData}
      />
    </Layout>
  );
}

export default Dashboard;
