import React from "react";
import { Layout, DriverOperationsCard } from "./components";
import DriverEarningsCard from "./components/DriverEarningsCard";
import ListOfDrivers from "./components/ListOfDrivers";
const DriverAnalytics = () => {
  return (
    <div>
      {" "}
      <Layout
        pageTitle="Driver Analytics"
        pageSubtitle="Comprehensive Insights into Driver Behaviour"
      >
        <main>
          <div className="grid grid-cols-1 gap-4 mb-4 md:grid-cols-2">
            <DriverOperationsCard />
            <DriverEarningsCard />
          </div>
          <ListOfDrivers />
        </main>
      </Layout>
    </div>
  );
};

export default DriverAnalytics;
