import { ChevronLeft, Ticket } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { BottomNavBar } from "@/pages/admin/dashboard/components/common";
import {
  EVENT_ATTENDEE_BASE_PATH,
  EVENT_ATTENDEE_NAV_ITEMS,
} from "./navItems";

function EventAttendeeBookings() {
  const navigate = useNavigate();

  return (
    <div className="min-h-dvh bg-white flex flex-col">
      <main className="mx-auto w-full max-w-[480px] px-4 pt-5 pb-32 flex-1 flex flex-col">
        {/* Top Back Header */}
        <header className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => navigate(EVENT_ATTENDEE_BASE_PATH)}
            aria-label="Back to Event Attendees Home"
            className="w-10 h-10 shrink-0 rounded-[10px] border border-zinc-400 bg-white flex items-center justify-center hover:bg-gray-50 active:scale-95 transition"
          >
            <ChevronLeft className="w-5 h-5 text-zinc-800" />
          </button>
          <h1 className="text-neutral-900 text-base font-semibold font-poppins leading-6">
            My Bookings
          </h1>
        </header>

        {/* Coming Soon Card */}
        <section className="mt-10 rounded-[16px] border border-zinc-200 bg-zinc-50 px-6 py-10 flex flex-col items-center text-center gap-4">
          <div className="size-14 rounded-full bg-gold-500/20 flex items-center justify-center">
            <Ticket className="size-7 text-stone-900" strokeWidth={1.75} />
          </div>

          <span className="px-3 py-1 rounded-full bg-white border border-zinc-200 text-zinc-600 text-xs font-medium font-poppins">
            Coming soon
          </span>

          <div className="flex flex-col gap-1.5">
            <h2 className="text-neutral-900 text-lg font-semibold font-poppins">
              Your Event Bookings
            </h2>
            <p className="text-neutral-500 text-sm font-poppins leading-relaxed">
              Your purchased event tickets, booking history, and digital passes
              will appear here soon.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate(`${EVENT_ATTENDEE_BASE_PATH}/explore`)}
            className="mt-2 h-11 px-6 rounded-[30px] bg-stone-900 hover:bg-black text-white text-sm font-semibold font-poppins transition-colors"
          >
            Explore Events
          </button>
        </section>
      </main>

      <BottomNavBar items={EVENT_ATTENDEE_NAV_ITEMS} />
    </div>
  );
}

export default EventAttendeeBookings;
