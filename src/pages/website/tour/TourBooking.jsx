import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Button } from "@/components/ui/button";  
import { toggleTour } from '../../../reducers/tourBookingSlice';
import BookingSuccess from './BookingSuccess';
import TicketPreview from './TicketPreview';

export default function TourBooking() {
  const dispatch = useDispatch();
  const booking = useSelector(state => state.booking) || {
    availableTours: [],
    selectedTours: [],
    totalAmount: 0
  };

  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [isTicketModalOpen, setIsTicketModalOpen] = useState(false);

  const { availableTours, selectedTours, totalAmount } = booking;

  const handleTourToggle = (tourId) => {
    dispatch(toggleTour(tourId));
  };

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
    <div className="max-w-2xl p-4 mx-auto">
      <div className="mb-6">
        <h1 className="mb-2 text-xl font-semibold">Register Tour</h1>
      </div>

      <div className="space-y-4">
        {availableTours.map((tour) => (
          <div
            key={tour.id}
            className="flex items-center justify-between p-4 rounded-lg bg-gray-50"
          >
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={selectedTours.includes(tour.id)}
                onChange={() => handleTourToggle(tour.id)}
                className="w-5 h-5"
              />
              <span className="text-lg">{tour.name}</span>
            </div>
            <span className="text-lg">₦{tour.price.toLocaleString()}</span>
          </div>
        ))}
      </div>

        <div className="max-w-2xl mx-auto mt-10">
          <div className="flex items-center justify-between mb-4 text-black">
            <span className="text-2xl">Total</span>
            <span className="text-2xl">₦{totalAmount.toLocaleString()}</span>
          </div>
          <Button
            className="w-full py-6"
            onClick={handleProceedToPayment}
            disabled={selectedTours.length === 0}
          >
            Proceed to Pay
          </Button>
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

