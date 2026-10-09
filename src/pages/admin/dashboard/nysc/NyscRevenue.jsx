import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useQuery } from "@tanstack/react-query";
import { Layout } from "../components";
import { getNyscAnalytics, getNyscRoutesReport } from "@/services/nysc";
import NyscStatCards from "./components/NyscStatCards";
import NyscRevenueTrendCard from "./components/NyscRevenueTrendCard";
import NyscRevenueRoutesTable from "./components/NyscRevenueRoutesTable";

/** Collected NYSC revenue over time and per route. */
const NyscRevenue = () => {
  const { token } = useSelector((state) => state.user);
  const [timeframe, setTimeframe] = useState("Monthly");

  const { data, isLoading } = useQuery({
    queryKey: ["nyscAnalytics", token, timeframe],
    queryFn: () =>
      getNyscAnalytics(token, { timeframe: timeframe.toLowerCase() }),
  });
  const { data: routesData, isLoading: isRoutesLoading } = useQuery({
    queryKey: ["nyscRoutesReport", token],
    queryFn: () => getNyscRoutesReport(token),
  });

  return (
    <div className="w-full poppins">
      <Layout
        pageTitle="NYSC Revenue"
        pageSubtitle="Collected, pending and per-route NYSC booking revenue"
      >
        <NyscStatCards summary={data?.summary} isLoading={isLoading} />

        <div className="mt-4">
          <NyscRevenueTrendCard
            data={data?.revenue_trend || []}
            isLoading={isLoading}
            summary={data?.summary}
            timeframe={timeframe}
            setTimeframe={setTimeframe}
          />
        </div>

        <div className="mt-4">
          <NyscRevenueRoutesTable
            routes={routesData?.routes || []}
            isLoading={isRoutesLoading}
          />
        </div>
      </Layout>
    </div>
  );
};

export default NyscRevenue;
