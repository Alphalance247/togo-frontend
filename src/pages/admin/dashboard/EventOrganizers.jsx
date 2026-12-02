import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { TourHero, AboutHero } from "@assets";
import {
  BottomNavBar,
  MobileTopHeader,
} from "./components/common";
import { EVENT_ORGANIZER_NAV_ITEMS } from "./event-organizers/navItems";

const TicketActionIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className="w-5 h-5 text-gold-500"
  >
    <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v2.05a2.25 2.25 0 0 0 0 4.4V15.5a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 15.5v-2.55a2.25 2.25 0 0 0 0-4.4V6.5Zm7.25 2.25v1.75H9.5v1.5h1.75v1.75h1.5V12h1.75v-1.5h-1.75V8.75h-1.5Z" />
  </svg>
);

const ManageEventsIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className="w-5 h-5 text-gold-500"
  >
    <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v2.05a2.25 2.25 0 0 0 0 4.4V15.5a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 15.5v-2.55a2.25 2.25 0 0 0 0-4.4V6.5Zm4.5 2.75a1 1 0 0 0 0 2h7a1 1 0 1 0 0-2h-7Zm0 4a1 1 0 0 0 0 2h4.5a1 1 0 1 0 0-2H8.5Z" />
  </svg>
);

const UPCOMING_EVENTS = [
  {
    id: "evt-1",
    category: "Concert",
    title: "Wizkid Lagos Concert",
    date: "Dec 29th, 2025",
    venue: "TBS",
    location: "Lagos, Nigeria",
    image: TourHero,
    backdropClass: "from-[#120b2e] via-[#2c1250] to-[#0b1f3a]",
  },
  {
    id: "evt-2",
    category: "Conference",
    title: "Wizkid Lagos Concert",
    date: "Dec 29th, 2025",
    venue: "TBS",
    location: "Lagos, Nigeria",
    image: AboutHero,
    backdropClass: "from-[#2d2116] via-[#4a3723] to-[#1a1410]",
  },
  {
    id: "evt-3",
    category: "Concert",
    title: "Wizkid Lagos Concert",
    date: "Dec 29th, 2025",
    venue: "TBS",
    location: "Lagos, Nigeria",
    image: TourHero,
    backdropClass: "from-[#120b2e] via-[#2c1250] to-[#0b1f3a]",
  },
];

function EventOrganizers() {
  const { user } = useSelector((state) => state.user);

  const organizerName =
    user?.organization_name ||
    [user?.first_name, user?.last_name].filter(Boolean).join(" ") ||
    "Stakes Events";

  return (
    <div className="min-h-dvh bg-white flex flex-col">
      <main className="w-full max-w-[440px] mx-auto px-4 pt-2 pb-28 flex-1">
        <MobileTopHeader
          subtitle={organizerName}
          avatarSrc={user?.user_picture}
          hasUnread
        />

        {/* Quick Actions */}
        <section aria-label="Quick actions" className="mt-5 grid grid-cols-2 gap-4">
          <Link
            to="/admin/dashboard/event-organizers/create"
            className="h-36 p-5 bg-[#F5F5F5] rounded-[10px] border border-gray-300 flex flex-col items-center justify-center gap-3.5 hover:bg-gray-200/70 active:scale-[0.99] transition"
          >
            <div className="w-11 h-11 rounded-full bg-stone-900 flex items-center justify-center">
              <TicketActionIcon />
            </div>
            <span className="text-black text-base font-medium font-poppins text-center">
              Create Event
            </span>
          </Link>

          <Link
            to="/admin/dashboard/event-organizers/events"
            className="h-36 p-5 bg-[#F5F5F5] rounded-[10px] border border-gray-300 flex flex-col items-center justify-center gap-3.5 hover:bg-gray-200/70 active:scale-[0.99] transition"
          >
            <div className="w-11 h-11 rounded-full bg-stone-900 flex items-center justify-center">
              <ManageEventsIcon />
            </div>
            <span className="text-black text-base font-medium font-poppins text-center">
              Manage Events
            </span>
          </Link>
        </section>

        {/* Upcoming Events */}
        <section aria-labelledby="upcoming-events-heading" className="mt-7">
          <div className="flex items-center justify-between mb-4">
            <h2
              id="upcoming-events-heading"
              className="text-black text-base font-medium font-poppins"
            >
              Your upcoming events
            </h2>
            <Link
              to="/admin/dashboard/event-organizers/events"
              className="text-neutral-500 text-sm font-normal font-poppins leading-4 hover:text-black transition-colors"
            >
              See all
            </Link>
          </div>

          <div className="flex flex-col gap-5">
            {UPCOMING_EVENTS.map((event) => (
              <article
                key={event.id}
                className={`relative h-44 w-full rounded-[10px] overflow-hidden bg-gradient-to-br ${event.backdropClass}`}
              >
                <img
                  src={event.image}
                  alt={event.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-55"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/25"
                />

                <div className="relative z-10 h-full p-4 flex flex-col justify-between items-start">
                  <span className="px-3 py-1 bg-[#9E933B]/90 backdrop-blur-xs rounded-2xl text-white text-xs font-medium font-poppins">
                    {event.category}
                  </span>

                  <div className="flex flex-col items-start gap-1.5">
                    <h3 className="text-white text-xl font-semibold leading-snug">
                      {event.title}
                    </h3>
                    <div className="flex flex-col gap-0.5 text-zinc-300 text-sm font-normal font-poppins">
                      <p className="flex items-center gap-1.5">
                        <span>{event.date}</span>
                        <span aria-hidden="true">•</span>
                        <span>{event.venue}</span>
                      </p>
                      <p>{event.location}</p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <BottomNavBar items={EVENT_ORGANIZER_NAV_ITEMS} />
    </div>
  );
}

export default EventOrganizers;

