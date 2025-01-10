import { useState } from "react";
import {useSelector } from "react-redux";
import BookingSuccess from "./BookingSuccess";
import TicketPreview from "./TicketPreview";
import TourList from "../components/TourList";
import TourDetails from "../components/TogoDetails";

export default function TourBooking() {
  const {viewMode } = useSelector((state) => state.booking);

  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [isTicketModalOpen, setIsTicketModalOpen] = useState(false);

  const handleProceedToPayment = () => {
    // In a real application, you would handle the payment process here
    // For this example, we'll just open the success modal
    setIsSuccessModalOpen(true);
  };

  const handleViewTicket = () => {
    setIsSuccessModalOpen(false);
    setIsTicketModalOpen(true);
  };

  return (
    <div className="max-w-4xl p-4 mx-auto">
      <div className="space-y-4">
        {viewMode === "list" ? <TourList /> : <TourDetails handleProceedToPayment={handleProceedToPayment} />}
      </div>
      <BookingSuccess
        isOpen={isSuccessModalOpen}
        onClose={() => setIsSuccessModalOpen(false)}
        onViewTicket={handleViewTicket}
      />

      <TicketPreview
        isOpen={isTicketModalOpen}
        onClose={() => setIsTicketModalOpen(false)}
      />
    </div>
  );
}
