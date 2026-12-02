import { Link } from "react-router-dom";
import { CalendarCog, CalendarPlus } from "lucide-react";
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

// TODO: replace with the organiser profile and events from the API.
const ORGANIZER = { name: "Stakes Events", avatar: null };

const UPCOMING_EVENTS = [
  {
    id: 1,
    title: "Wizkid Lagos Concert",
    category: "Concert",
    date: "Dec 29th, 2025",
    time: "",
    location: "Lagos, Nigeria",
  },
  {
    id: 2,
    title: "Wizkid Lagos Concert",
    category: "Conference",
    date: "Dec 29th, 2025",
    time: "",
    location: "Lagos, Nigeria",
  },
  {
    id: 3,
    title: "Wizkid Lagos Concert",
    category: "Concert",
    date: "Dec 29th, 2025",
    time: "",
    location: "Lagos, Nigeria",
  },
];

const EventOrganizerDashboard = () => {
  return (
    <div className="min-h-screen bg-white">
      <main className="mx-auto w-full max-w-[480px] px-4 pt-6 pb-36 flex flex-col gap-8">
        <MobileTopHeader
          subtitle={ORGANIZER.name}
          avatarSrc={ORGANIZER.avatar}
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

          {UPCOMING_EVENTS.length === 0 ? (
            <p className="py-10 text-center text-neutral-500 text-sm font-['Poppins']">
              You have no upcoming events yet.
            </p>
          ) : (
            <div className="flex flex-col gap-6">
              {UPCOMING_EVENTS.map((event) => (
                <UpcomingEventCard key={event.id} {...event} />
              ))}
            </div>
          )}
        </section>
      </main>

      <BottomNavBar items={EVENT_ORGANIZER_NAV_ITEMS} />
    </div>
  );
};

export default EventOrganizerDashboard;
