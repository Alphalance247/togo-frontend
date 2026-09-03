import React, { useState } from "react";
import Funnel from "../../../../assets/Funnel.png";
import { CiSearch } from "react-icons/ci";
import { useQuery } from "@tanstack/react-query";
import { Layout, ScrollMenu, LoadingTableRows } from "./components";
import { useSelector } from "react-redux";
import { getTotalRidesData } from "@/services/admin";

import { SearchPopover } from "./components";
import { formatLastLogin } from "@/utils";
import useScrollPagination from "@/hooks/usePagination";
import EmptyTableRows from "./components/EmptyTableRows";
import RideChart from "./components/RideChart";
import TransportModesChart from "./components/TransportModesChart";
import RideList from "./components/RidesList";

const TotalRides = ({
  pageTitle = "Total Rides",
  pageSubtitle = "Insights and Metrics on Ride Performance",
}) => {
  const { token } = useSelector((state) => state.user);

  const [year, setYear] = useState(new Date().getFullYear());
  const { data, isLoading, error } = useQuery({
    queryKey: ["totalRidesData", year],
    queryFn: () => getTotalRidesData(token, year),
  });



 

  

  return (
    <div>
      <Layout pageTitle={pageTitle} pageSubtitle={pageSubtitle}>
        {/* [
        { type: "Cars", count: 6745, percentage: "70" },
        { type: "2-wheels", count: 987, percentage: "13" },
        { type: "Trucks", count: 831, percentage: "12" },
        { type: "Vans", count: 421, percentage: "5" }
      ] */}
        <main>
          <div className="grid grid-cols-1 gap-4 mb-4 md:grid-cols-2">
            <RideChart data={data?.monthly_rides} isLoading={isLoading}
            year={year} setYear={setYear} />
            
            <TransportModesChart data={data?.transport_modes} isLoading={isLoading}
            year={year} setYear={setYear} />
          </div>
       <RideList/>
        </main>
      </Layout>
    </div>
  );
};

export default TotalRides;
