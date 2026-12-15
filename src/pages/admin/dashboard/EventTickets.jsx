import { useState } from "react";
import dayjs from "dayjs";
import { Calendar, ChevronLeft, MapPin } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { TourHero } from "@assets";
import { useEvents } from "@/hooks/useQuery/event-organizer/useEvents";
import { getApiErrorMessage } from "@/lib/api-error";
import { cn } from "@/lib/utils";
import { BottomNavBar } from "./components/common";
import {
  EVENT_ORGANIZER_BASE_PATH,
  EVENT_ORGANIZER_NAV_ITEMS,
} from "./event-organizers/navItems";

const formatEventDate = (event) => {
  const raw = event?.starts_at || event?.event_date;
  if (!raw) return "Date TBA";
  const parsed = dayjs(raw);
  return parsed.isValid() ? parsed.format("ddd, MMM D, h:mm A") : "Date TBA";
};

const formatTicketBadge = (event, isActive) => {
  if (event?.attendee_count != null) {
    const count = Number(event.attendee_count);
    return `${count} ${count === 1 ? "ticket" : "tickets"}`;
  }
  if (Array.isArray(event?.ticket_options) && event.ticket_options.length > 0) {
    const count = event.ticket_options.length;
    return `${count} ${count === 1 ? "option" : "options"}`;
  }
  return isActive ? "Active" : "Used";
};

function EventTickets() {
  const navigate = useNavigate();
  const [isActiveTab, setIsActiveTab] = useState(true);

  const {
    data: events = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useEvents({ is_active: isActiveTab ? "True" : "False" });

  return (
    <div className="min-h-dvh bg-white flex flex-col">
      <main className="w-full max-w-[440px] mx-auto px-4 pt-5 pb-28 flex-1">
        {/* Top Back Header */}
        <header className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate(EVENT_ORGANIZER_BASE_PATH)}
            aria-label="Back to Event Organizers"
            className="w-10 h-10 rounded-[10px] border border-zinc-400 bg-white flex items-center justify-center hover:bg-gray-50 active:scale-95 transition"
          >
            <ChevronLeft className="w-5 h-5 text-zinc-800" />
          </button>
          <h1 className="text-black text-base font-bold">Event Ticket</h1>
        </header>

        {/* Active / Used Segmented Tabs */}
        <div
          role="tablist"
          aria-label="Ticket status"
          className="mt-6 w-full h-12 p-1 bg-stone-50 rounded-[30px] grid grid-cols-2 items-center"
        >
          <button
            type="button"
            role="tab"
            aria-selected={isActiveTab}
            onClick={() => setIsActiveTab(true)}
            className={cn(
              "h-full rounded-[30px] text-sm sm:text-base font-medium font-poppins transition-colors",
              isActiveTab
                ? "bg-slate-950 text-white"
                : "text-black hover:text-stone-700"
            )}
          >
            Active tickets
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={!isActiveTab}
            onClick={() => setIsActiveTab(false)}
            className={cn(
              "h-full rounded-[30px] text-sm sm:text-base font-medium font-poppins transition-colors",
              !isActiveTab
                ? "bg-slate-950 text-white"
                : "text-black hover:text-stone-700"
            )}
          >
            Used Tickets
          </button>
        </div>

        {/* Event Ticket Cards List */}
        <section
          aria-label={isActiveTab ? "Active event tickets" : "Used event tickets"}
          className="mt-6 flex flex-col gap-4"
        >
          {isLoading ? (
            Array.from({ length: 3 }).map((_, idx) => (
              <div
                key={idx}
                className="w-full p-3 bg-white rounded-[10px] border border-gray-200 flex items-center gap-4 animate-pulse"
              >
                <div className="w-28 h-32 rounded-md bg-zinc-200 shrink-0" />
                <div className="flex-1 flex flex-col gap-3">
                  <div className="h-4 w-3/4 rounded bg-zinc-200" />
                  <div className="h-3.5 w-1/2 rounded bg-zinc-200" />
                  <div className="h-3.5 w-2/3 rounded bg-zinc-200" />
                </div>
              </div>
            ))
          ) : isError ? (
            <div className="p-6 rounded-[10px] border border-red-200 bg-red-50/50 text-center flex flex-col items-center gap-3">
              <p className="text-sm text-red-700 font-poppins">
                {getApiErrorMessage(error, "Unable to load tickets right now.")}
              </p>
              <button
                type="button"
                onClick={() => refetch()}
                className="px-4 py-2 rounded-full bg-stone-900 text-white text-xs font-medium font-poppins hover:bg-black transition"
              >
                Try again
              </button>
            </div>
          ) : events.length === 0 ? (
            <p className="py-12 text-center text-neutral-500 text-sm font-poppins">
              {isActiveTab
                ? "No active tickets found."
                : "No used tickets found."}
            </p>
          ) : (
            events.map((event) => (
              <Link
                key={event.id}
                to={`${EVENT_ORGANIZER_BASE_PATH}/events/${event.id}`}
                state={{ event }}
                className="w-full p-3 bg-white rounded-[10px] border border-gray-200 flex items-center gap-4 hover:border-zinc-300 active:scale-[0.99] transition"
              >
                <div className="relative w-28 h-32 rounded-md overflow-hidden shrink-0 bg-zinc-100">
                  <img
                    src={event.banner || TourHero}
                    alt={event.name || "Event banner"}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute left-1.5 bottom-1.5 max-w-[calc(100%-0.75rem)] truncate px-2 py-1 bg-gold-500 rounded-[30px] text-stone-900 text-xs font-medium leading-none">
                    {formatTicketBadge(event, isActiveTab)}
                  </span>
                </div>

                <div className="flex flex-col gap-2.5 min-w-0 flex-1">
                  <h2 className="text-black text-base font-semibold font-poppins leading-snug line-clamp-2">
                    {event.name || "Untitled Event"}
                  </h2>
                  <div className="flex flex-col gap-1.5 text-zinc-800 text-sm font-normal font-poppins">
                    <p className="flex items-center gap-2 min-w-0">
                      <MapPin className="w-4 h-4 text-zinc-800 shrink-0" />
                      <span className="truncate">
                        {event.location || event.venue_address || "Location TBA"}
                      </span>
                    </p>
                    <p className="flex items-start gap-2 min-w-0">
                      <Calendar className="w-4 h-4 text-zinc-800 shrink-0 mt-0.5" />
                      <span className="leading-snug">
                        {formatEventDate(event)}
                      </span>
                    </p>
                  </div>
                </div>
              </Link>
            ))
          )}
        </section>
      </main>

      <BottomNavBar items={EVENT_ORGANIZER_NAV_ITEMS} />
    </div>
  );
}

export default EventTickets;
