import { ChevronLeft, Share } from "lucide-react";
import { useDispatch } from "react-redux";
import {
  useLocation,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import { useEventDetail } from "@/hooks/useQuery/event-organizer/useEventDetail";
import { newNotification } from "@/reducers/notificationReducer";
import { mapApiEventToAttendeeCard } from "./eventMapper";
import { EVENT_ATTENDEE_BASE_PATH } from "./navItems";

const readStoredBooking = (eventId) => {
  try {
    const raw = window.sessionStorage.getItem("togo_pending_event_booking");
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed?.eventId && eventId && String(parsed.eventId) !== String(eventId)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
};

function EventAttendeeTicketPass() {
  const { eventId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const { data: fetchedEvent } = useEventDetail(eventId);
  const eventItem = fetchedEvent ? mapApiEventToAttendeeCard(fetchedEvent) : {};

  const storedBooking = readStoredBooking(eventId);
  const booking = location.state?.booking || storedBooking || {};
  const callbackReference =
    searchParams.get("reference") || searchParams.get("trxref") || "";

  const category = booking.category || eventItem.category || "Event";
  const title = booking.title || eventItem.title || "Event Ticket";
  const subtitle = booking.subtitle || booking.tierName || "";
  const venue = booking.venue || eventItem.detailLocation || "Venue TBA";
  const date = booking.date || eventItem.date || "Date TBA";
  const time = booking.time || eventItem.timeRange || "Time TBA";
  const orderNumber =
    callbackReference || booking.paymentReference || booking.orderNumber || "—";
  const eventLength = booking.eventLength || "1 day";
  const cost =
    booking.cost !== undefined
      ? `N${Number(booking.cost).toLocaleString("en-NG")}`
      : eventItem.priceLabel || "—";

  const handleShare = async () => {
    const shareUrl = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title, url: shareUrl });
        return;
      }
      await navigator.clipboard.writeText(shareUrl);
      dispatch(
        newNotification({
          message: "Ticket link copied!",
          extraMessage: title,
          type: "success",
        })
      );
    } catch {
      dispatch(
        newNotification({
          message: "Share link ready",
          extraMessage: shareUrl,
          type: "info",
        })
      );
    }
  };

  const handleBookRide = () => {
    navigate(`${EVENT_ATTENDEE_BASE_PATH}/events/${eventId}/book-ride`, {
      state: { event: fetchedEvent || booking?.raw?.event, booking },
    });
  };

  return (
    <div className="min-h-dvh bg-white flex flex-col">
      <main className="mx-auto w-full max-w-[480px] px-4 pt-5 pb-10 flex-1 flex flex-col">
        {/* Top Back Header */}
        <header className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate(EVENT_ATTENDEE_BASE_PATH)}
            aria-label="Back to Events"
            className="w-10 h-10 shrink-0 rounded-[10px] border border-zinc-400 bg-white flex items-center justify-center hover:bg-gray-50 active:scale-95 transition"
          >
            <ChevronLeft className="w-5 h-5 text-zinc-800" />
          </button>
          <h1 className="text-neutral-900 text-base font-semibold font-poppins leading-6">
            Ticket Booking
          </h1>
        </header>

        {/* Ticket Pass Card */}
        <section
          aria-label="Booked ticket summary"
          className="mt-8 relative bg-zinc-100 rounded-t-[16px] px-6 pt-6 pb-10 overflow-hidden"
        >
          {/* Top badge + Share */}
          <div className="flex items-center justify-between gap-3">
            <span className="px-3 py-1 bg-gold-500 rounded-[10px] text-stone-900 text-sm font-semibold font-poppins">
              {category}
            </span>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 text-black text-base font-normal hover:opacity-75 transition-opacity"
            >
              <Share className="w-4 h-4 text-zinc-800" />
              <span>Share</span>
            </button>
          </div>

          {/* Title & Subtitle */}
          <div className="mt-6 flex flex-col gap-1">
            <h2 className="text-neutral-900 text-base font-semibold font-poppins">
              {title}
            </h2>
            <p className="text-zinc-500 text-sm font-normal font-poppins">
              {subtitle}
            </p>
          </div>

          <hr className="my-5 border-zinc-400" />

          {/* Venue & Metadata Grid */}
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <span className="text-neutral-600 text-sm font-normal font-poppins">
                venue
              </span>
              <span className="text-neutral-700 text-sm font-semibold font-poppins">
                {venue}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-y-6 gap-x-4">
              <div className="flex flex-col gap-1">
                <span className="text-neutral-600 text-sm font-normal font-poppins">
                  Date
                </span>
                <span className="text-neutral-700 text-sm font-semibold font-poppins">
                  {date}
                </span>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-neutral-600 text-sm font-normal font-poppins">
                  Time
                </span>
                <span className="text-neutral-700 text-sm font-semibold font-poppins">
                  {time}
                </span>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-neutral-600 text-sm font-normal font-poppins">
                  Order number
                </span>
                <span className="text-neutral-700 text-sm font-semibold font-poppins">
                  {orderNumber}
                </span>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-neutral-600 text-sm font-normal font-poppins">
                  Event length
                </span>
                <span className="text-neutral-700 text-sm font-semibold font-poppins">
                  {eventLength}
                </span>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-neutral-600 text-sm font-normal font-poppins">
                  Cost
                </span>
                <span className="text-neutral-700 text-sm font-semibold font-poppins">
                  {cost}
                </span>
              </div>
            </div>
          </div>

          {/* Perforated Tear Line with Side Cutouts */}
          <div className="relative my-7 flex items-center">
            <span
              aria-hidden="true"
              className="w-7 h-7 rounded-full bg-white -ml-9 shrink-0"
            />
            <div className="flex-1 border-t-2 border-dashed border-neutral-300" />
            <span
              aria-hidden="true"
              className="w-7 h-7 rounded-full bg-white -mr-9 shrink-0"
            />
          </div>

          {/* Book Ride CTA */}
          <button
            type="button"
            onClick={handleBookRide}
            className="w-full h-14 px-4 rounded-[30px] bg-black hover:bg-stone-900 text-white text-lg font-bold transition-colors"
          >
            Book Ride for Event
          </button>

          {/* Scalloped Ticket Bottom Edge */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 -bottom-3 flex justify-between px-1"
          >
            {Array.from({ length: 12 }).map((_, idx) => (
              <span key={idx} className="w-6 h-6 rounded-full bg-white shrink-0" />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default EventAttendeeTicketPass;
