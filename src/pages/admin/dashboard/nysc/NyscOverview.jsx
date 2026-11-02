import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useQuery } from "@tanstack/react-query";
import { Layout } from "../components";
import { getNyscAnalytics } from "@/services/nysc";
import NyscStatCards from "./components/NyscStatCards";
import NyscBookingsTrendCard from "./components/NyscBookingsTrendCard";
import NyscStatusBreakdownCard from "./components/NyscStatusBreakdownCard";
import NyscTopRoutesCard from "./components/NyscTopRoutesCard";
import NyscScheduleOccupancyCard from "./components/NyscScheduleOccupancyCard";
import NyscSettingsCard from "./components/NyscSettingsCard";
import PartnerBankAccount from "../partner/PartnerBankAccount";

/** NYSC analytics overview: funnel, trends, top routes and occupancy. */
const NyscOverview = () => {
  const { token } = useSelector((state) => state.user);
  const [timeframe, setTimeframe] = useState("Monthly");

  const { data, isLoading } = useQuery({
    queryKey: ["nyscAnalytics", token, timeframe],
    queryFn: () =>
      getNyscAnalytics(token, { timeframe: timeframe.toLowerCase() }),
  });

  return (
    <div className="w-full poppins">
      <Layout
        pageTitle="NYSC Analytics"
        pageSubtitle="Overview of NYSC ride bookings, departures and revenue"
      >
        <NyscStatCards summary={data?.summary} isLoading={isLoading} />

        <div className="mt-4">
          <NyscSettingsCard />
        </div>

        <div className="mt-4">
          <PartnerBankAccount />
        </div>

        <div className="flex flex-col lg:flex-row gap-4 mt-4 items-stretch">
          <div className="flex-1 min-w-0 flex">
            <NyscBookingsTrendCard
              data={data?.bookings_trend || []}
              isLoading={isLoading}
              timeframe={timeframe}
              setTimeframe={setTimeframe}
            />
          </div>
          <div className="flex-1 min-w-0 flex">
            <NyscStatusBreakdownCard
              statuses={data?.status_breakdown || []}
              isLoading={isLoading}
            />
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-4 mt-4 items-stretch">
          <div className="flex-1 min-w-0 flex">
            <NyscTopRoutesCard
              routes={data?.top_routes || []}
              isLoading={isLoading}
            />
          </div>
          <div className="flex-1 min-w-0 flex">
            <NyscScheduleOccupancyCard
              departures={data?.schedule_occupancy || []}
              isLoading={isLoading}
            />
          </div>
        </div>
      </Layout>
    </div>
  );
};

export default NyscOverview;
