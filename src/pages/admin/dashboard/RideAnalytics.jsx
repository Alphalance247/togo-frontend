import React from "react";
import TotalRides from "./TotalRides";

/**
 * Ride Analytics page — reuses the TotalRides dashboard component and its
 * already-integrated data endpoints, presented under its own route and
 * sidebar entry.
 */
const RideAnalytics = () => (
  <TotalRides
    pageTitle="Ride Analytics"
    pageSubtitle="Insights and Metrics on Ride Performance"
  />
);

export default RideAnalytics;