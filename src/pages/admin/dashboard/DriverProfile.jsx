import React from "react";
import { DriverProfileCard, Layout } from "./components";
import DriverDocumentsCard from "./components/DriverDocumentsCard";
import DriverRecentActivityCard from "./components/DriverRecentActivityCard";

const DriverProfile = () => {
  return (
    <div>
      <Layout
        pageTitle="Driver Profile"
        pageSubtitle="Overview of Rider Information"
      >
        <DriverProfileCard />
        <div className="grid grid-cols-1 md:grid-cols-4 mt-8 gap-4">
          <div className="md:col-span-3">
            <DriverDocumentsCard />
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
