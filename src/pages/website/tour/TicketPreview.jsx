import { useSelector } from 'react-redux';
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

export default function TicketPreview({ isOpen, onClose }) {
  const booking = useSelector((state) => state.booking);
  const ticketDetails = booking?.ticketDetails || {
    riderName: 'Daniel Rasheed',
    ticketId: 'ABJT23CD',
    tourDate: '12/12/2025',
    paymentMethod: 'Cash',
    totalAmount: 5000,
    tourTime: '8:20 am',
    paymentStatus: 'Paid',
    ticketPrice: 5000,
    destination: 'Kubwa',
    price: 400
  };

  const handleDownload = () => {
    // Implement ticket download functionality
    console.log('Downloading ticket...');
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Preview Ticket</DialogTitle>
        </DialogHeader>
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-500">Rider's Name</p>
              <p className="font-medium">{ticketDetails.riderName}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Ticket ID</p>
              <p className="font-medium">{ticketDetails.ticketId}</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-gray-500">Tour Date</p>
              <p className="font-medium">{ticketDetails.tourDate}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Payment Method</p>
              <p className="font-medium">{ticketDetails.paymentMethod}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Total Ticket</p>
              <p className="font-medium">N {ticketDetails.totalAmount.toLocaleString()}</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-gray-500">Tour Time</p>
              <p className="font-medium">{ticketDetails.tourTime}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Payment Status</p>
              <p className="font-medium">{ticketDetails.paymentStatus}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Ticket Price</p>
              <p className="font-medium">N {ticketDetails.ticketPrice.toLocaleString()}</p>
            </div>
          </div>

          <div className="pt-4 border-t">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Tour Destination</p>
                <p className="font-medium">{ticketDetails.destination}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Price</p>
                <p className="font-medium">{ticketDetails.price}</p>
              </div>
            </div>
          </div>

          <Button
            className="w-full py-6"
            onClick={handleDownload}
          >
            Download
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

