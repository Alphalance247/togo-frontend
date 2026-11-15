import React from "react";
import { Layout } from "../components";
import PartnerBookingsTable from "./components/PartnerBookingsTable";

/** Every partner booking with search, status/route filters and pagination. */
const PartnerBookings = () => {

  return (
    <div className="w-full poppins">
      <Layout
        pageTitle="Partner Bookings"
        pageSubtitle="Search and audit every partner seat booking"
      >
        <div className="mt-4">
          <PartnerBookingsTable />
        </div>
      </Layout>
    </div>
  );
};

export default PartnerBookings;
