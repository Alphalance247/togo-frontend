import React from "react";
import { useSelector } from "react-redux";
import { useQuery } from "@tanstack/react-query";
import { Layout } from "../components";
import { getNyscAnalytics } from "@/services/nysc";
import NyscStatCards from "./components/NyscStatCards";
import NyscBookingsTable from "./components/NyscBookingsTable";

/** Every NYSC booking with search, status/route filters and pagination. */
const NyscBookings = () => {
  const { token } = useSelector((state) => state.user);

  const { data, isLoading } = useQuery({
    queryKey: ["nyscAnalyticsSummary", token],
    queryFn: () => getNyscAnalytics(token),
  });

  return (
    <div className="w-full poppins">
      <Layout
        pageTitle="NYSC Bookings"
        pageSubtitle="Search and audit every NYSC seat booking"
      >
        <NyscStatCards summary={data?.summary} isLoading={isLoading} />
        <div className="mt-4">
          <NyscBookingsTable />
        </div>
      </Layout>
    </div>
  );
};

export default NyscBookings;
