import { useState } from "react";
import { Calendar, ChevronLeft, MapPin } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { BottomNavBar } from "./components/common";
import {
  EVENT_ORGANIZER_BASE_PATH,
  EVENT_ORGANIZER_NAV_ITEMS,
} from "./event-organizers/navItems";
import {
  ACTIVE_EVENT_TICKETS,
  USED_EVENT_TICKETS,
} from "./event-organizers/ticketsData";

function EventTickets() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("active");

  const tickets =
    activeTab === "active" ? ACTIVE_EVENT_TICKETS : USED_EVENT_TICKETS;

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
            aria-selected={activeTab === "active"}
            onClick={() => setActiveTab("active")}
            className={cn(
              "h-full rounded-[30px] text-sm sm:text-base font-medium font-poppins transition-colors",
              activeTab === "active"
                ? "bg-slate-950 text-white"
                : "text-black hover:text-stone-700"
            )}
          >
            Active tickets
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "used"}
            onClick={() => setActiveTab("used")}
            className={cn(
              "h-full rounded-[30px] text-sm sm:text-base font-medium font-poppins transition-colors",
              activeTab === "used"
                ? "bg-slate-950 text-white"
                : "text-black hover:text-stone-700"
            )}
          >
            Used Tickets
          </button>
        </div>

        {/* Ticket Cards List */}
        <section
          aria-label={
            activeTab === "active" ? "Active event tickets" : "Used event tickets"
          }
          className="mt-6 flex flex-col gap-4"
        >
          {tickets.map((ticket) => (
            <Link
              key={ticket.id}
              to={`${EVENT_ORGANIZER_BASE_PATH}/tickets/${ticket.id}`}
              className="w-full p-3 bg-white rounded-[10px] border border-gray-200 flex items-center gap-4 hover:border-zinc-300 active:scale-[0.99] transition"
            >
              <div className="relative w-28 h-32 rounded-md overflow-hidden shrink-0 bg-zinc-100">
                <img
                  src={ticket.image}
                  alt={ticket.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute left-1.5 bottom-1.5 px-2 py-1 bg-gold-500 rounded-[30px] text-stone-900 text-xs font-medium leading-none">
                  {ticket.ticketCountLabel}
                </span>
              </div>

              <div className="flex flex-col gap-2.5 min-w-0 flex-1">
                <h2 className="text-black text-base font-semibold font-poppins leading-snug line-clamp-2">
                  {ticket.title}
                </h2>
                <div className="flex flex-col gap-1.5 text-zinc-800 text-sm font-normal font-poppins">
                  <p className="flex items-center gap-2 min-w-0">
                    <MapPin className="w-4 h-4 text-zinc-800 shrink-0" />
                    <span className="truncate">{ticket.location}</span>
                  </p>
                  <p className="flex items-start gap-2 min-w-0">
                    <Calendar className="w-4 h-4 text-zinc-800 shrink-0 mt-0.5" />
                    <span className="leading-snug">{ticket.dateSummary}</span>
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </section>
      </main>

      <BottomNavBar items={EVENT_ORGANIZER_NAV_ITEMS} />
    </div>
  );
}

export default EventTickets;
