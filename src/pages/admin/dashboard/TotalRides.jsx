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

const TotalRides = () => {
  const { token } = useSelector((state) => state.user);
  const [order, setOrder] = useState("recent");
  const [query, setQuery] = useState("");

  const { data, isLoading, error } = useQuery({
    queryKey: ["totalRidesData", order, query],
    queryFn: () => getTotalRidesData(token, order, query),
  });

  let rides = [];

  console.log(data)

  if (data) {
    rides = data.rides_list.rides;
  }

  const { currentItems, currentPage, totalPages, handleNext, handlePrevious } =
    useScrollPagination(rides);

  return (
    <div>
      <Layout
        pageTitle="Total Rides"
        pageSubtitle="Insights and Metrics on Ride Performance"
      >
        {/* [
        { type: "Cars", count: 6745, percentage: "70" },
        { type: "2-wheels", count: 987, percentage: "13" },
        { type: "Trucks", count: 831, percentage: "12" },
        { type: "Vans", count: 421, percentage: "5" }
      ] */}
        <main>
          <div className="grid grid-cols-1 gap-4 mb-4 md:grid-cols-2">
            <RideChart data={data?.monthly_rides} isLoading={isLoading} />
            <TransportModesChart data={data?.transport_modes} isLoading={isLoading} />
          </div>
       <RideList/>
        </main>
      </Layout>
    </div>
  );
};

export default TotalRides;
