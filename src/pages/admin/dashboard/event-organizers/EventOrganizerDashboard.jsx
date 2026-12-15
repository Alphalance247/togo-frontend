import { Link } from "react-router-dom";
import { format, isValid, parseISO } from "date-fns";
import { CalendarCog, CalendarPlus } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useEvents } from "@/hooks/useQuery/event-organizer/useEvents";
import { getApiErrorMessage } from "@/lib/api-error";
import {
  BottomNavBar,
  MobileTopHeader,
} from "@/pages/admin/dashboard/components/common";
import QuickActionCard from "./components/QuickActionCard";
import UpcomingEventCard from "./components/UpcomingEventCard";
import {
  EVENT_ORGANIZER_BASE_PATH,
  EVENT_ORGANIZER_NAV_ITEMS,
} from "./navItems";

const formatCategory = (category) => {
  if (!category) return "Event";
  const text = String(category).trim();
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : "Event";
};

const formatEventSchedule = (event) => {
  if (event?.starts_at) {
    const parsed = parseISO(event.starts_at);
    if (isValid(parsed)) {
      return {
        date: format(parsed, "MMM do, yyyy"),
        time: format(parsed, "h:mm a"),
      };
    }
  }

  let dateLabel = "TBD";
  if (event?.event_date) {
    const parsedDate = parseISO(event.event_date);
    dateLabel = isValid(parsedDate)
      ? format(parsedDate, "MMM do, yyyy")
      : event.event_date;
  }

  return {
    date: dateLabel,
    time: event?.event_time || "",
  };
};

const EventOrganizerDashboard = () => {
  const { user } = useAuth();
  const organizerName =
    [user?.first_name, user?.last_name].filter(Boolean).join(" ") ||
    user?.email ||
    "Event Organiser";

  const {
    data: events = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useEvents();

  return (
    <div className="min-h-screen bg-white">
      <main className="mx-auto w-full max-w-[480px] px-4 pt-6 pb-36 flex flex-col gap-8">
        <MobileTopHeader
          subtitle={organizerName}
          avatarSrc={user?.user_picture || null}
        />

        <section aria-label="Quick actions" className="grid grid-cols-2 gap-4">
          <QuickActionCard
            label="Create Event"
            icon={CalendarPlus}
            to={`${EVENT_ORGANIZER_BASE_PATH}/create`}
          />
          <QuickActionCard
            label="Manage Events"
            icon={CalendarCog}
            to={`${EVENT_ORGANIZER_BASE_PATH}/events`}
          />
        </section>

        <section className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="text-black text-base font-medium font-['Poppins']">
              Your upcoming events
            </h2>
            <Link
              to={`${EVENT_ORGANIZER_BASE_PATH}/events`}
              className="text-neutral-500 text-sm font-normal font-['Poppins'] hover:text-neutral-700"
            >
              See all
            </Link>
          </div>

          {isLoading ? (
            <div className="flex flex-col gap-6" aria-busy="true">
              {[0, 1, 2].map((idx) => (
                <div
                  key={idx}
                  className="h-44 w-full rounded-[10px] bg-zinc-200 animate-pulse"
                />
              ))}
            </div>
          ) : isError ? (
            <div className="rounded-[10px] border border-red-200 bg-red-50 p-4 text-center flex flex-col items-center gap-3">
              <p className="text-red-700 text-sm font-['Poppins']">
                {getApiErrorMessage(error, "Unable to load your events.")}
              </p>
              <button
                type="button"
                onClick={() => refetch()}
                className="px-4 py-1.5 rounded-full bg-stone-900 text-white text-xs font-medium font-['Poppins'] hover:bg-stone-800 transition"
              >
                Try again
              </button>
            </div>
          ) : events.length === 0 ? (
            <p className="py-10 text-center text-neutral-500 text-sm font-['Poppins']">
              You have no upcoming events yet.
            </p>
          ) : (
            <div className="flex flex-col gap-6">
              {events.map((event) => {
                const { date, time } = formatEventSchedule(event);
                return (
                  <UpcomingEventCard
                    key={event.id}
                    to={`${EVENT_ORGANIZER_BASE_PATH}/events/${event.id}`}
                    title={event.name || "Untitled Event"}
                    category={formatCategory(event.category)}
                    date={date}
                    time={time}
                    location={event.location || event.venue_address || ""}
                    image={event.banner || undefined}
                  />
                );
              })}
            </div>
          )}
        </section>
      </main>

      <BottomNavBar items={EVENT_ORGANIZER_NAV_ITEMS} />
    </div>
  );
};

export default EventOrganizerDashboard;
