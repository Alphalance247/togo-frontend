import React from "react";
import { DriverProfileCard, Layout } from "./components";
import DriverDocumentsCard from "./components/DriverDocumentsCard";
import DriverRecentActivityCard from "./components/DriverRecentActivityCard";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { useQuery } from "@tanstack/react-query";
import { getDriverData } from "@/services/admin";

const DriverProfile = () => {
  const { driverId } = useParams();
  const { token } = useSelector((state) => state.user);
  const { data, isLoading, error } = useQuery({
    queryKey: ["driverProfile", driverId],
    queryFn: () => getDriverData(token, driverId),

    onError: (error) => {
      console.error("Error fetching driver data:", error);
    },
  });
  return (
    <div>
      <Layout
        pageTitle="Driver Profile"
        pageSubtitle="Overview of Rider Information"
      >
        {!isLoading && <DriverProfileCard props={data} />}
        <div className="grid grid-cols-1 md:grid-cols-4 mt-8 gap-4">
          <div className="md:col-span-3">
            <DriverDocumentsCard driverId={driverId} token={token} />
          </div>
          <div>
            <DriverRecentActivityCard />
          </div>
        </div>
      </Layout>
    </div>
  );
};

export default DriverProfile;
