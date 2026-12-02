import { useEffect, useState } from "react";
import { Check, ChevronLeft, Link2 } from "lucide-react";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { AboutHero, TourHero } from "@assets";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { newNotification } from "@/reducers/notificationReducer";
import { BottomNavBar } from "./components/common";
import {
  EVENT_ORGANIZER_BASE_PATH,
  EVENT_ORGANIZER_NAV_ITEMS,
} from "./event-organizers/navItems";

const INITIAL_EVENT_GROUPS = [
  {
    id: "oct-nov-2025",
    label: "Oct - Nov 2025",
    events: [
      {
        id: "manage-evt-1",
        category: "Conference",
        title: "Wizkid Lagos Concert",
        date: "Dec 29th, 2025",
        venue: "TBS",
        location: "Lagos, Nigeria",
        fullLocation: "Tafawa Balewa Square (TBS), Lagos, Nigeria",
        email: "events@stakesevents.com",
        phoneNumber: "09067 767 0988",
        estimatedAttendees: "2500",
        venueAddress: "Tafawa Balewa Square, Lagos Island",
        eventTime: "18:00",
        ticketOptions: ["Regular", "VIP"],
        selectedDays: ["Monday", "Tuesday", "Wednesday", "Thursday"],
        slug: "wizkid-lagos-concert-oct-1",
        image: AboutHero,
        backdropClass: "from-[#2d2116] via-[#4a3723] to-[#1a1410]",
      },
      {
        id: "manage-evt-2",
        category: "Conference",
        title: "Wizkid Lagos Concert",
        date: "Dec 29th, 2025",
        venue: "TBS",
        location: "Lagos, Nigeria",
        fullLocation: "Landmark, Lekki Phase 1, Lagos, Nigeria",
        email: "events@stakesevents.com",
        phoneNumber: "09067 767 0988",
        estimatedAttendees: "5000",
        venueAddress: "Landmark Centre, Lekki Phase 1",
        eventTime: "19:00",
        ticketOptions: ["General Admission", "Table"],
        selectedDays: ["Friday", "Saturday"],
        slug: "wizkid-lagos-concert-oct-2",
        image: AboutHero,
        backdropClass: "from-[#2d2116] via-[#4a3723] to-[#1a1410]",
      },
    ],
  },
  {
    id: "nov-dec-2025",
    label: "Nov - Dec 2025",
    events: [
      {
        id: "manage-evt-3",
        category: "Conference",
        title: "Wizkid Lagos Concert",
        date: "Dec 29th, 2025",
        venue: "TBS",
        location: "Lagos, Nigeria",
        fullLocation: "Eko Convention Centre, Victoria Island, Lagos",
        email: "events@stakesevents.com",
        phoneNumber: "09067 767 0988",
        estimatedAttendees: "2500",
        venueAddress: "Eko Hotel & Suites, Victoria Island",
        eventTime: "20:00",
        ticketOptions: ["Standard", "VVIP"],
        selectedDays: ["Saturday", "Sunday"],
        slug: "wizkid-lagos-concert-nov-1",
        image: TourHero,
        backdropClass: "from-[#120b2e] via-[#2c1250] to-[#0b1f3a]",
      },
      {
        id: "manage-evt-4",
        category: "Conference",
        title: "Wizkid Lagos Concert",
        date: "Dec 29th, 2025",
        venue: "TBS",
        location: "Lagos, Nigeria",
        fullLocation: "Muri Okunola Park, Victoria Island, Lagos",
        email: "events@stakesevents.com",
        phoneNumber: "09067 767 0988",
        estimatedAttendees: "1000",
        venueAddress: "Muri Okunola Park, Victoria Island",
        eventTime: "16:00",
        ticketOptions: ["Early Bird", "Regular"],
        selectedDays: ["Monday", "Wednesday", "Friday"],
        slug: "wizkid-lagos-concert-nov-2",
        image: AboutHero,
        backdropClass: "from-[#2d2116] via-[#4a3723] to-[#1a1410]",
      },
    ],
  },
];

function ManageEvents() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const [eventGroups, setEventGroups] = useState(INITIAL_EVENT_GROUPS);
  const [copiedId, setCopiedId] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);

  useEffect(() => {
    const updatedEvent = location.state?.updatedEvent;
    if (!updatedEvent?.id) return;

    setEventGroups((prev) =>
      prev.map((group) => ({
        ...group,
        events: group.events.map((item) =>
          item.id === updatedEvent.id
            ? {
                ...item,
                title: updatedEvent.eventName || item.title,
                fullLocation: updatedEvent.location || item.fullLocation,
                location: updatedEvent.location || item.location,
                venue: updatedEvent.venueAddress || item.venue,
                venueAddress: updatedEvent.venueAddress || item.venueAddress,
                email: updatedEvent.email || item.email,
                phoneNumber: updatedEvent.phoneNumber || item.phoneNumber,
                estimatedAttendees:
                  updatedEvent.estimatedAttendees || item.estimatedAttendees,
                eventTime: updatedEvent.eventTime || item.eventTime,
                ticketOptions: updatedEvent.ticketOptions || item.ticketOptions,
                selectedDays: updatedEvent.selectedDays || item.selectedDays,
              }
            : item
        ),
      }))
    );
  }, [location.state]);

  const handleCopyLink = async (e, eventItem) => {
    e.stopPropagation();
    const link = `${window.location.origin}/register-events?event=${eventItem.slug}`;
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
        })
      );
    } catch {
      dispatch(
        newNotification({
          message: "Unable to copy automatically",
          extraMessage: link,
          type: "warning",
        })
      );
    }
  };

  const handleEditEvent = () => {
    if (!selectedEvent) return;
    const eventToEdit = selectedEvent;
    setSelectedEvent(null);
    navigate(`${EVENT_ORGANIZER_BASE_PATH}/create`, {
      state: { editEvent: eventToEdit },
    });
  };

  const handleDeleteEvent = () => {
    if (!selectedEvent) return;
    const target = selectedEvent;

    setEventGroups((prev) =>
      prev
        .map((group) => ({
          ...group,
          events: group.events.filter((item) => item.id !== target.id),
        }))
        .filter((group) => group.events.length > 0)
    );
    setSelectedEvent(null);

    dispatch(
      newNotification({
        message: "Event deleted",
        extraMessage: `${target.title} has been removed.`,
        type: "success",
      })
    );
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
        {eventGroups.length === 0 ? (
          <p className="py-16 text-center text-neutral-500 text-sm font-poppins">
            No events available. Create a new event to get started.
          </p>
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
                        onClick={() => setSelectedEvent(eventItem)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setSelectedEvent(eventItem);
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
                            <span className="px-3 py-1 bg-[#9E933B]/90 backdrop-blur-xs rounded-2xl text-white text-xs font-medium font-poppins">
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

      {/* Edit / Delete Event Action Modal */}
      <Dialog
        open={Boolean(selectedEvent)}
        onOpenChange={(open) => {
          if (!open) setSelectedEvent(null);
        }}
      >
        <DialogContent className="w-[calc(100%-2.5rem)] max-w-[340px] rounded-[28px] bg-white p-6 border-0 shadow-xl [&>button]:hidden">
          <DialogTitle className="sr-only">
            {selectedEvent?.title || "Event options"}
          </DialogTitle>
          <DialogDescription className="sr-only">
            Choose to edit or delete this event.
          </DialogDescription>

          <div className="flex flex-col gap-3.5">
            <button
              type="button"
              onClick={handleEditEvent}
              className="w-full px-5 py-4 rounded-2xl bg-zinc-100 hover:bg-zinc-200/80 text-left text-stone-900 text-base font-medium font-poppins transition-colors"
            >
              Edit Event
            </button>

            <button
              type="button"
              onClick={handleDeleteEvent}
              className="w-full px-5 py-4 rounded-2xl bg-zinc-100 hover:bg-red-50 text-left text-red-500 text-base font-medium font-poppins transition-colors"
            >
              Delete Event
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default ManageEvents;
