import dayjs from "dayjs";
import { Calendar, ChevronLeft, Clock, MapPin, MoreVertical } from "lucide-react";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { newNotification } from "@/reducers/notificationReducer";
import { EVENT_ORGANIZER_BASE_PATH } from "./event-organizers/navItems";
import { ALL_EVENT_TICKETS } from "./event-organizers/ticketsData";

function EventTicketDetails() {
  const { ticketId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const apiTicket = location.state?.ticket || null;
  const fallbackTicket =
    ALL_EVENT_TICKETS.find((item) => item.id === ticketId) ||
    ALL_EVENT_TICKETS[1];

  const startsAt = apiTicket?.event_starts_at
    ? dayjs(apiTicket.event_starts_at)
    : null;

  const ticket = apiTicket
    ? {
        id: apiTicket.id,
        shortTitle: apiTicket.event_name || "Event Ticket",
        title: apiTicket.event_name || "Untitled Event",
        location: apiTicket.event_location || "Location TBA",
        timeRange:
          startsAt && startsAt.isValid() ? startsAt.format("h:mm A") : "Time TBA",
        fullDate:
          startsAt && startsAt.isValid()
            ? startsAt.format("dddd MMM D YYYY")
            : "Date TBA",
        about: [
          apiTicket.ticket_option && `Ticket Option: ${apiTicket.ticket_option}`,
          apiTicket.price && `Price: ₦${Number(apiTicket.price).toLocaleString("en-NG")}`,
          apiTicket.code && `Ticket Code: ${apiTicket.code}`,
          apiTicket.used_at &&
            dayjs(apiTicket.used_at).isValid() &&
            `Used on: ${dayjs(apiTicket.used_at).format("MMM D, YYYY h:mm A")}`,
        ]
          .filter(Boolean)
          .join(" • ") || "Event ticket details.",
      }
    : fallbackTicket;

  const handleActionClick = (label) => {
    dispatch(
      newNotification({
        message: label,
        extraMessage: `${ticket.title} analytics view coming soon.`,
        type: "info",
      })
    );
  };

  return (
    <div className="min-h-dvh bg-white flex flex-col">
      <main className="w-full max-w-[440px] mx-auto px-4 pt-5 pb-10 flex-1 flex flex-col">
        {/* Top Back Header */}
        <header className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => navigate(`${EVENT_ORGANIZER_BASE_PATH}/tickets`)}
              aria-label="Back to Event Tickets"
              className="w-10 h-10 shrink-0 rounded-[10px] border border-zinc-400 bg-white flex items-center justify-center hover:bg-gray-50 active:scale-95 transition"
            >
              <ChevronLeft className="w-5 h-5 text-zinc-800" />
            </button>
            <h1 className="text-black text-xl font-semibold font-poppins truncate">
              {ticket.shortTitle}
            </h1>
          </div>

          <button
            type="button"
            aria-label="More options"
            onClick={() => handleActionClick("Event options")}
            className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-gray-100 transition"
          >
            <MoreVertical className="w-5 h-5 text-black" />
          </button>
        </header>

        {/* Event Title & Meta */}
        <section className="mt-8 flex flex-col gap-3">
          <h2 className="text-neutral-900 text-xl font-semibold font-poppins">
            {ticket.title}
          </h2>

          <div className="flex flex-col gap-3 text-neutral-500 text-base">
            <p className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-neutral-500 shrink-0" />
              <span>{ticket.detailLocation || ticket.location}</span>
            </p>
            <p className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-neutral-500 shrink-0" />
              <span>{ticket.timeRange}</span>
            </p>
            <p className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-neutral-500 shrink-0" />
              <span>{ticket.fullDate}</span>
            </p>
          </div>
        </section>

        {/* About this event */}
        <section className="mt-8 flex flex-col gap-3">
          <h3 className="text-neutral-900 text-lg font-medium font-poppins">
            About this event
          </h3>
          <p className="text-zinc-600 text-sm font-normal font-poppins leading-5">
            {ticket.about}
          </p>
        </section>

        {/* Bottom Actions */}
        <div className="mt-auto pt-10 flex flex-col gap-3.5">
          <button
            type="button"
            onClick={() =>
              navigate(
                `${EVENT_ORGANIZER_BASE_PATH}/tickets/${ticket.id}/commission-history`
              )
            }
            className="w-full h-14 px-4 rounded-[30px] bg-black hover:bg-stone-900 text-white text-lg font-bold transition-colors"
          >
            View Commission History
          </button>
          <button
            type="button"
            onClick={() =>
              navigate(
                `${EVENT_ORGANIZER_BASE_PATH}/tickets/${ticket.id}/analytics`
              )
            }
            className="w-full h-14 px-4 rounded-[30px] border border-neutral-200 bg-white hover:bg-neutral-50 text-neutral-700 text-lg font-bold transition-colors"
          >
            Ride Bookings Analytics
          </button>
        </div>
      </main>
    </div>
  );
}

export default EventTicketDetails;
