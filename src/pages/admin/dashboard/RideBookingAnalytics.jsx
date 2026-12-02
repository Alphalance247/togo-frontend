import { useState } from "react";
import { ChevronLeft } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { cn } from "@/lib/utils";
import { EVENT_ORGANIZER_BASE_PATH } from "./event-organizers/navItems";

const WEEKLY_TICKET_SALES = [
  { day: "Mon", trackClass: "h-40", fillClass: "h-32", count: 22 },
  { day: "Tue", trackClass: "h-28", fillClass: "h-20", count: 14 },
  { day: "Wed", trackClass: "h-40", fillClass: "h-20", count: 16 },
  { day: "Thu", trackClass: "h-48", fillClass: "h-40", count: 28 },
  { day: "Fri", trackClass: "h-40", fillClass: "h-32", count: 22 },
  { day: "Sat", trackClass: "h-48", fillClass: "h-32", count: 24 },
  { day: "Sun", trackClass: "h-32", fillClass: "h-20", count: 13 },
];

const GoldStatBadgeIcon = () => (
  <svg
    viewBox="0 0 20 20"
    fill="none"
    aria-hidden="true"
    className="w-5 h-5 text-gold-500 shrink-0"
  >
    <rect
      x="1.75"
      y="1.75"
      width="16.5"
      height="16.5"
      rx="4.25"
      stroke="currentColor"
      strokeWidth="1.6"
    />
    <rect x="5.5" y="8.75" width="3" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
    <rect x="11.25" y="4.75" width="3" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
  </svg>
);

function RideBookingAnalytics() {
  const { ticketId } = useParams();
  const navigate = useNavigate();
  const [selectedDay, setSelectedDay] = useState("Sat");

  const resolvedTicketId = ticketId || "tech-innovators";

  return (
    <div className="min-h-dvh bg-white flex flex-col">
      <main className="w-full max-w-[440px] mx-auto px-4 pt-5 pb-10 flex-1 flex flex-col">
        {/* Top Back Header */}
        <header className="flex items-center gap-4">
          <button
            type="button"
            onClick={() =>
              navigate(`${EVENT_ORGANIZER_BASE_PATH}/tickets/${resolvedTicketId}`)
            }
            aria-label="Back to event details"
            className="w-10 h-10 shrink-0 rounded-[10px] border border-zinc-400 bg-white flex items-center justify-center hover:bg-gray-50 active:scale-95 transition"
          >
            <ChevronLeft className="w-5 h-5 text-zinc-800" />
          </button>
          <h1 className="text-black text-xl font-semibold font-poppins">
            Ride Booking Analytics
          </h1>
        </header>

        {/* Ticket Sales Analytics */}
        <section aria-labelledby="ticket-sales-heading" className="mt-7">
          <h2
            id="ticket-sales-heading"
            className="text-black text-lg font-semibold"
          >
            Ticket Sales Analytics
          </h2>

          <div className="mt-6 flex flex-col gap-1.5">
            <span className="text-stone-950 text-3xl font-bold leading-8">
              139
            </span>
            <span className="text-neutral-500 text-base font-medium leading-4">
              Total Tickets Bought
            </span>
          </div>

          {/* 7-day Bar Chart */}
          <div className="mt-6 grid grid-cols-7 items-end gap-3 pt-2">
            {WEEKLY_TICKET_SALES.map((item) => {
              const isSelected = selectedDay === item.day;
              return (
                <button
                  key={item.day}
                  type="button"
                  onClick={() => setSelectedDay(item.day)}
                  aria-label={`${item.day}: ${item.count} tickets`}
                  className="flex flex-col items-center gap-3 group focus:outline-none"
                >
                  <div
                    className={cn(
                      "w-4 bg-zinc-100 rounded-[10px] flex items-end overflow-hidden",
                      item.trackClass
                    )}
                  >
                    <div
                      className={cn(
                        "w-full rounded-[10px] transition-colors",
                        item.fillClass,
                        isSelected
                          ? "bg-black"
                          : "bg-stone-900/90 group-hover:bg-black"
                      )}
                    />
                  </div>
                  <span
                    className={cn(
                      "text-sm leading-4 text-stone-950 transition-opacity",
                      isSelected ? "font-medium opacity-100" : "font-normal opacity-40"
                    )}
                  >
                    {item.day}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Summary Metric Cards */}
        <section aria-label="Ride booking summary" className="mt-8 flex flex-col gap-4">
          <div className="p-4 bg-white rounded-[10px] border border-gray-200 flex flex-col gap-5">
            <div className="flex items-center gap-2">
              <GoldStatBadgeIcon />
              <span className="text-neutral-500 text-sm font-medium">
                Event attendees who booked rides
              </span>
            </div>
            <span className="text-black text-3xl font-semibold">86</span>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <div className="p-4 bg-white rounded-[10px] border border-gray-200 flex flex-col gap-7">
              <div className="flex items-center gap-2">
                <GoldStatBadgeIcon />
                <span className="text-neutral-500 text-sm font-medium">
                  Event earnings
                </span>
              </div>
              <span className="text-black text-2xl sm:text-3xl font-semibold">
                N 65,876
              </span>
            </div>

            <div className="p-4 bg-white rounded-[10px] border border-gray-200 flex flex-col gap-7">
              <div className="flex items-center gap-2">
                <GoldStatBadgeIcon />
                <span className="text-neutral-500 text-sm font-medium">
                  Ride Bookings
                </span>
              </div>
              <span className="text-black text-2xl sm:text-3xl font-semibold">
                50
              </span>
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <div className="mt-auto pt-8">
          <button
            type="button"
            onClick={() =>
              navigate(
                `${EVENT_ORGANIZER_BASE_PATH}/tickets/${resolvedTicketId}/commission-history`
              )
            }
            className="w-full h-14 px-4 rounded-[30px] bg-black hover:bg-stone-900 text-white text-lg font-bold transition-colors"
          >
            View Commission History
          </button>
        </div>
      </main>
    </div>
  );
}

export default RideBookingAnalytics;
