import React from "react";
import { DriverProfileCard, Layout } from "./components";

const DriverProfile = () => {
  return (
    <div>
      <Layout
        pageTitle="Driver Profile"
        pageSubtitle="Overview of Rider Information"
      >
        <DriverProfileCard />
      </Layout>
    </div>
  );
};

export default DriverProfile;
