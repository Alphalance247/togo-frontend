import { useDispatch, useSelector } from "react-redux";
import { Button } from "@/components/ui/button";
import { useParams } from "react-router-dom";
import { fetchTourTicket } from "../../../reducers/tourBookingSlice";
import { useEffect } from "react";
import { toggleLoader } from "@/reducers/loaderReducer";

export default function TicketPreview() {
  const { trxref } = useParams();
  const dispatch = useDispatch();
  const { ticketDetails, ticketView, ticketStatus } = useSelector(
    (state) => state.booking
  );

  useEffect(() => {
    if (ticketStatus === "idle") {
      dispatch(toggleLoader(true)); // Show loader while fetching
      dispatch(fetchTourTicket(trxref));
    } else if (
      ticketStatus === "succeeded" ||
      ticketStatus === "failed" ||
      !ticketDetails
    ) {
      dispatch(toggleLoader(false)); // Hide loader when done
    }
  }, [ticketStatus, dispatch, trxref]);

  const splitTickerId = ticketDetails?.ticket_id?.split("-")[0];

  const handleDownload = () => {
    if (ticketView && ticketDetails?.ticket_id) {
      const blob = new Blob([ticketView], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${ticketDetails.ticket_id}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  if (ticketStatus === "loading") {
    return (
      <section className="p-6 text-center">
        <p>Loading ticket details...</p>
      </section>
    );
  }

  if (ticketStatus === "failed") {
    return (
      <section className="p-6 text-center bg-red-100">
        <p className="text-red-500">
          Failed to load ticket details. Please try again later.
        </p>
      </section>
    );
  }

  if (ticketStatus === "processing" || ticketStatus === "idle" || !ticketDetails) {
    return (
      <section className="p-6 text-center bg-yellow-100">
        <p className="text-yellow-500">
          Your ticket is still being processed. Please check back later.
        </p>

        <Button
          className="mt-6"
          onClick={() => dispatch(fetchTourTicket(trxref))}
        >
          Refresh
        </Button>
      </section>
    );
  }

  const formatTime = (time) => {
    const [hour, minute] = time.split(":");
    const period = hour >= 12 ? "PM" : "AM";
    const formattedHour = hour % 12 || 12;
    return `${formattedHour}:${minute} ${period}`;
  };

  return (
    <div className="max-w-[450px] mt-20 mx-auto p-6 bg-white">
      <header className="mb-8">
        <h2 className="text-lg font-semibold text-center">Preview Ticket</h2>
      </header>

      <section className="space-y-6">
        <div className="flex justify-between gap-4">
          <div>
            <p className="text-xs text-gray-500">Rider's Name</p>
            <p className="text-xs font-medium">{ticketDetails?.full_name}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Ticket ID</p>
            <p className="text-xs font-medium">{splitTickerId}</p>
          </div>
        </div>

        <div className="flex justify-between gap-4">
          <div>
            <p className="text-xs text-gray-500">Tour Date</p>
            <p className="text-xs font-medium">{ticketDetails?.tour_date}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Payment Method</p>
            <p className="text-xs font-medium">
              {ticketDetails?.payment_method}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Total Ticket</p>
            <p className="text-xs font-medium">
              N {ticketDetails?.total_price?.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="flex justify-between gap-4">
          <div>
            <p className="text-xs text-gray-500">Tour Time</p>
            <p className="text-xs font-medium">
              {formatTime(ticketDetails?.tour_start_time)}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Payment Status</p>
            <p className="text-xs font-medium">
              {ticketDetails?.payment_status}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Ticket Price</p>
            <p className="text-xs font-medium">
              N {ticketDetails?.total_price?.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-black border-dashed">
          {ticketDetails?.experiences_selected?.experiences_selected?.map(
            (experience, index) => (
              <div className="flex items-center justify-between" key={index}>
                <div>
                  <p className="text-xs text-gray-500">Tour Destination</p>
                  <p className="text-xs font-medium">
                    {experience.tour_experience}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Price</p>
                  <p className="text-xs font-medium">{experience.price}</p>
                </div>
              </div>
            )
          )}
        </div>

        <Button className="w-full py-6 mt-6" onClick={handleDownload}>
          Download
        </Button>
      </section>
    </div>
  );
}
