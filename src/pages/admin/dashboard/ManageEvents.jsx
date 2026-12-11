import { useMemo, useState } from "react";
import { format, isValid } from "date-fns";
import { CalendarPlus, Check, ChevronLeft, Link2 } from "lucide-react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { AboutHero } from "@assets";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { useEvents } from "@/hooks/useQuery/event-organizer/useEvents";
import { getApiErrorMessage } from "@/lib/api-error";
import { EventListSkeleton } from "./event-organizers/components/EventCardSkeleton";
import { newNotification } from "@/reducers/notificationReducer";
import { BottomNavBar } from "./components/common";
import {
  EVENT_ORGANIZER_BASE_PATH,
  EVENT_ORGANIZER_NAV_ITEMS,
} from "./event-organizers/navItems";

// Dummy content for anything the API does not return.
const PLACEHOLDER = {
  image: AboutHero,
  backdropClass: "from-[#2d2116] via-[#4a3723] to-[#1a1410]",
  category: "Event",
  date: "Date to be announced",
  venue: "Venue to be announced",
  location: "Location to be announced",
};

const DAY_NAMES = {
  sun: "Sunday",
  mon: "Monday",
  tue: "Tuesday",
  wed: "Wednesday",
  thu: "Thursday",
  fri: "Friday",
  sat: "Saturday",
};

const toDate = (value) => {
  const date = value ? new Date(value) : null;
  return date && isValid(date) ? date : null;
};

/** Map an API event to the shape this page (and the edit form) uses. */
const toEventCard = (event) => {
  const startsAt = toDate(event.event_date);
  return {
    id: event.id,
    category: event.category || PLACEHOLDER.category,
    title: event.name,
    date: startsAt ? format(startsAt, "MMM do, yyyy") : PLACEHOLDER.date,
    venue: event.venue_address || PLACEHOLDER.venue,
    location: event.location || PLACEHOLDER.location,
    image: event.banner || PLACEHOLDER.image,
    backdropClass: PLACEHOLDER.backdropClass,
    startsAt,
    // Fields used by the edit form (CreateEvent / CreateEventDetails)
    fullLocation: event.location || "",
    email: event.email || "",
    phoneNumber: event.phone_no || "",
    estimatedAttendees:
      event.estimated_attendees != null
        ? String(event.estimated_attendees)
        : "",
    venueAddress: event.venue_address || "",
    description: event.description || "",
    eventTime: startsAt ? format(startsAt, "HH:mm") : "",
    ticketOptions: (event.ticket_options || []).map((ticket) => ({
      name: ticket?.name || "",
      price: ticket?.price ?? "",
    })),
    selectedDays: (event.event_days || [])
      .map((day) => DAY_NAMES[day])
      .filter(Boolean),
  };
};

/** Group events by the month they start in, soonest first. */
const groupByMonth = (cards) => {
  const groups = new Map();
  [...cards]
    .sort(
      (a, b) =>
        (a.startsAt?.getTime() ?? Infinity) -
        (b.startsAt?.getTime() ?? Infinity),
    )
    .forEach((card) => {
      const id = card.startsAt ? format(card.startsAt, "yyyy-MM") : "no-date";
      const label = card.startsAt
        ? format(card.startsAt, "MMM yyyy")
        : PLACEHOLDER.date;
      if (!groups.has(id)) groups.set(id, { id, label, events: [] });
      groups.get(id).events.push(card);
    });
  return [...groups.values()];
};

function ManageEvents() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const {
    data: events = [],
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useEvents();
  const [copiedId, setCopiedId] = useState(null);

  const eventGroups = useMemo(
    () => groupByMonth(events.map(toEventCard)),
    [events],
  );

  const handleCopyLink = async (e, eventItem) => {
    e.stopPropagation();
    // The API has no slug / public link yet, so the event id is used.
    const link = `${window.location.origin}/register-events?event=${eventItem.id}`;
    try {
      await navigator.clipboard.writeText(link);
      setCopiedId(eventItem.id);
      setTimeout(() => {
        setCopiedId((prev) => (prev === eventItem.id ? null : prev));
      }, 2000);
      dispatch(
        newNotification({
          message: "Event link copied!",
          extraMessage: eventItem.title,
          type: "success",
        }),
      );
    } catch {
      dispatch(
        newNotification({
          message: "Unable to copy automatically",
          extraMessage: link,
          type: "warning",
        }),
      );
    }
  };

  const handleOpenEventDetails = (eventItem) => {
    navigate(`${EVENT_ORGANIZER_BASE_PATH}/events/${eventItem.id}`, {
      state: { event: eventItem },
    });
  };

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
          <h1 className="text-black text-xl font-semibold font-poppins">
            Manage Events
          </h1>
        </header>

        {/* Grouped Event Lists */}
        {isLoading ? (
          <EventListSkeleton />
        ) : isError ? (
          <ErrorState
            title="Couldn't load your events"
            description={getApiErrorMessage(error)}
            onRetry={refetch}
            isRetrying={isFetching}
          />
        ) : eventGroups.length === 0 ? (
          <EmptyState
            icon={CalendarPlus}
            title="No events yet"
            description="Create your first event and it will show up here."
            action={
              <button
                type="button"
                onClick={() => navigate(`${EVENT_ORGANIZER_BASE_PATH}/create`)}
                className="h-11 px-6 rounded-[30px] bg-stone-900 hover:bg-stone-800 text-white text-sm font-semibold transition-colors"
              >
                Create event
              </button>
            }
          />
        ) : (
          <div className="mt-7 flex flex-col gap-7">
            {eventGroups.map((group) => (
              <section
                key={group.id}
                aria-labelledby={`group-${group.id}`}
                className="flex flex-col gap-4"
              >
                <h2
                  id={`group-${group.id}`}
                  className="text-black text-lg font-medium font-poppins"
                >
                  {group.label}
                </h2>

                <div className="flex flex-col gap-5">
                  {group.events.map((eventItem) => {
                    const isCopied = copiedId === eventItem.id;
                    return (
                      <article
                        key={eventItem.id}
                        role="button"
                        tabIndex={0}
                        onClick={() => handleOpenEventDetails(eventItem)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            handleOpenEventDetails(eventItem);
                          }
                        }}
                        className={`relative h-44 w-full rounded-[10px] overflow-hidden bg-gradient-to-br cursor-pointer focus:outline-none focus:ring-2 focus:ring-stone-900 ${eventItem.backdropClass}`}
                      >
                        <img
                          src={eventItem.image}
                          alt={eventItem.title}
                          className="absolute inset-0 w-full h-full object-cover opacity-55"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/25"
                        />

                        <div className="relative z-10 h-full p-4 flex flex-col justify-between">
                          <div className="flex items-center justify-between gap-2">
                            <span className="capitalize px-3 py-1 bg-[#9E933B]/90 backdrop-blur-xs rounded-2xl text-white text-xs font-medium font-poppins">
                              {eventItem.category}
                            </span>

                            <button
                              type="button"
                              onClick={(e) => handleCopyLink(e, eventItem)}
                              aria-label={`Copy link for ${eventItem.title}`}
                              className="h-7 px-3 rounded-[30px] bg-white/25 backdrop-blur-xs border border-white/30 inline-flex items-center gap-1.5 text-white text-xs font-normal hover:bg-white/35 active:scale-95 transition"
                            >
                              <span>{isCopied ? "Copied" : "Copy link"}</span>
                              {isCopied ? (
                                <Check className="w-3.5 h-3.5" />
                              ) : (
                                <Link2 className="w-3.5 h-3.5" />
                              )}
                            </button>
                          </div>

                          <div className="flex flex-col items-start gap-1">
                            <h3 className="text-white text-base font-semibold font-poppins leading-snug">
                              {eventItem.title}
                            </h3>
                            <div className="flex flex-col gap-0.5 text-zinc-300 text-sm font-normal font-poppins">
                              <p className="flex items-center gap-1.5">
                                <span>{eventItem.date}</span>
                                <span aria-hidden="true">•</span>
                                <span>{eventItem.venue}</span>
                              </p>
                              <p>{eventItem.location}</p>
                            </div>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        )}
      </main>

      <BottomNavBar items={EVENT_ORGANIZER_NAV_ITEMS} />
    </div>
  );
}

export default ManageEvents;
