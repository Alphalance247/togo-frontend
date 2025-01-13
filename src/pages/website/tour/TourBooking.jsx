import { useState } from "react";
import {useSelector } from "react-redux";
import BookingSuccess from "./BookingSuccess";
import TicketPreview from "./TicketPreview";
import TourList from "../components/TourList";
import TourDetails from "../components/TogoDetails";

export default function TourBooking() {
  const {viewMode } = useSelector((state) => state.booking);

  return (
    <div className="max-w-5xl p-4 mx-auto">
      <div className="space-y-4">
        {viewMode === "list" ? <TourList /> : <TourDetails />}
      </div>
      <BookingSuccess
        isOpen={isSuccessModalOpen}
        onClose={() => setIsSuccessModalOpen(false)}
      />

      <TicketPreview
        isOpen={isTicketModalOpen}
        onClose={() => setIsTicketModalOpen(false)}
      />
    </div>
  );
}
