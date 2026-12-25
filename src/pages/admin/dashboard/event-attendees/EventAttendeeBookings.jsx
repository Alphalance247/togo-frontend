import { useMemo, useState } from "react";
import dayjs from "dayjs";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Search,
  Ticket,
  X,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { useAttendeeBookings } from "@/hooks/useQuery/event-attendee/useAttendeeBookings";
import { getApiErrorMessage } from "@/lib/api-error";
import { cn } from "@/lib/utils";
import { BottomNavBar } from "@/pages/admin/dashboard/components/common";
import {
  EVENT_ATTENDEE_BASE_PATH,
  EVENT_ATTENDEE_NAV_ITEMS,
} from "./navItems";

const formatStatus = (raw) => {
  const value = String(raw || "Pending").trim();
  if (!value) return "Pending";
  return value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
};

const formatAmount = (amount, currency) => {
  const num = Number(String(amount ?? 0).replace(/,/g, ""));
  const formatted = Number.isFinite(num)
    ? num.toLocaleString("en-NG", { maximumFractionDigits: 2 })
    : String(amount ?? "0");
  if (!currency || String(currency).toUpperCase() === "NGN") {
    return `₦${formatted}`;
  }
  return `${String(currency).toUpperCase()} ${formatted}`;
};

const getStatusBadgeClasses = (status) => {
  const normalized = String(status || "").toLowerCase();
  if (["paid", "success", "successful", "completed", "confirmed"].includes(normalized)) {
    return "bg-emerald-100/80 text-emerald-700";
  }
  if (["failed", "cancelled", "canceled", "declined"].includes(normalized)) {
    return "bg-red-100/80 text-red-600";
  }
  return "bg-amber-100/80 text-amber-700";
};

function EventAttendeeBookings() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useAttendeeBookings();

  const bookings = useMemo(() => {
    const rawList = data?.results || [];
    return rawList.map((booking) => {
      const status = formatStatus(
        booking?.booking_status || booking?.payment_status
      );
      const dateRaw = booking?.paid_at || booking?.date_booked;
      const formattedDate =
        dateRaw && dayjs(dateRaw).isValid()
          ? dayjs(dateRaw).format("MMM D, YYYY • h:mm A")
          : "";

      return {
        id: booking.id,
        eventId: booking.event_id,
        eventName: booking.event_name || "Event Ticket",
        ticketOption: booking?.ticket_option?.name || "Standard Ticket",
        quantity: booking?.quantity ?? 1,
        amount: formatAmount(booking?.amount ?? booking?.total_amount, booking?.currency),
        status,
        reference: booking?.payment_reference || "",
        date: formattedDate,
        raw: booking,
      };
    });
  }, [data]);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredBookings = useMemo(() => {
    if (!normalizedQuery) return bookings;
    return bookings.filter(
      (b) =>
        b.eventName.toLowerCase().includes(normalizedQuery) ||
        b.ticketOption.toLowerCase().includes(normalizedQuery) ||
        b.reference.toLowerCase().includes(normalizedQuery)
    );
  }, [bookings, normalizedQuery]);

  return (
    <div className="min-h-dvh bg-white flex flex-col">
      <main className="mx-auto w-full max-w-[480px] px-4 pt-5 pb-32 flex-1 flex flex-col">
        {/* Top Back Header */}
        <header className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => navigate(EVENT_ATTENDEE_BASE_PATH)}
              aria-label="Back to Event Attendees Home"
              className="w-10 h-10 shrink-0 rounded-[10px] border border-zinc-400 bg-white flex items-center justify-center hover:bg-gray-50 active:scale-95 transition"
            >
              <ChevronLeft className="w-5 h-5 text-zinc-800" />
            </button>
            <h1 className="text-neutral-900 text-base font-semibold font-poppins leading-6 truncate">
              My Bookings
            </h1>
          </div>

          {!isLoading && bookings.length > 0 && (
            <span className="px-2.5 py-1 rounded-full bg-zinc-100 text-zinc-700 text-xs font-medium font-poppins shrink-0">
              {bookings.length} {bookings.length === 1 ? "booking" : "bookings"}
            </span>
          )}
        </header>

        {/* Search Bar */}
        {!isLoading && !isError && bookings.length > 0 && (
          <div className="mt-5 relative">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by event name or reference..."
              aria-label="Search my bookings"
              className="w-full h-11 pl-10 pr-10 rounded-[10px] bg-gray-50 border border-gray-300 text-sm text-zinc-900 placeholder:text-neutral-400 font-poppins focus:outline-none focus:border-stone-900 focus:bg-white transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-neutral-400 hover:text-zinc-800 hover:bg-zinc-200/70 transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}

        {/* Content States */}
        {isLoading ? (
          <div className="mt-6 flex flex-col gap-4 animate-pulse" aria-busy="true">
            {[0, 1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="h-32 w-full rounded-[12px] bg-zinc-100 border border-zinc-200"
              />
            ))}
          </div>
        ) : isError ? (
          <div className="mt-6">
            <ErrorState
              title="Couldn't load your bookings"
              description={getApiErrorMessage(error)}
              onRetry={refetch}
              isRetrying={isFetching}
            />
          </div>
        ) : bookings.length === 0 ? (
          <EmptyState
            icon={Ticket}
            title="No bookings yet"
            description="Events you book will show up here with your digital ticket passes."
            action={
              <button
                type="button"
                onClick={() => navigate(`${EVENT_ATTENDEE_BASE_PATH}/explore`)}
                className="h-11 px-6 rounded-[30px] bg-stone-900 hover:bg-black text-white text-sm font-semibold font-poppins transition-colors"
              >
                Explore Events
              </button>
            }
          />
        ) : filteredBookings.length === 0 ? (
          <EmptyState
            icon={Search}
            title="No matching bookings"
            description={`No bookings found matching "${searchQuery.trim()}".`}
            action={
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="px-4 py-2 rounded-[10px] bg-stone-900 text-white text-xs font-medium font-poppins hover:bg-black transition-colors"
              >
                Clear search
              </button>
            }
          />
        ) : (
          <section
            aria-label="Event bookings list"
            className="mt-5 flex flex-col gap-4"
          >
            {filteredBookings.map((booking) => (
              <button
                key={booking.id}
                type="button"
                onClick={() =>
                  navigate(
                    `${EVENT_ATTENDEE_BASE_PATH}/bookings/${booking.id}`,
                    { state: { bookingSummary: booking.raw } }
                  )
                }
                className="w-full text-left p-4 rounded-[12px] bg-gray-50 hover:bg-gray-100/90 active:scale-[0.99] border border-gray-200 flex flex-col gap-3 transition"
              >
                <div className="flex items-start justify-between gap-3 w-full">
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-[10px] bg-stone-900 text-gold-500 flex items-center justify-center shrink-0">
                      <Ticket className="w-5 h-5" />
                    </div>
                    <div className="min-w-0 flex flex-col gap-0.5">
                      <h2 className="text-zinc-900 text-sm font-semibold font-poppins truncate">
                        {booking.eventName}
                      </h2>
                      <p className="text-neutral-600 text-xs font-poppins truncate">
                        {booking.ticketOption}
                        {booking.quantity > 0 ? ` × ${booking.quantity}` : ""}
                      </p>
                    </div>
                  </div>

                  <span
                    className={cn(
                      "px-2.5 py-1 rounded-[8px] text-[11px] font-semibold font-poppins shrink-0",
                      getStatusBadgeClasses(booking.status)
                    )}
                  >
                    {booking.status}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-gray-200 w-full">
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span className="text-black text-base font-bold font-poppins">
                      {booking.amount}
                    </span>
                    {booking.date && (
                      <span className="inline-flex items-center gap-1 text-[11px] text-neutral-500 font-poppins">
                        <Calendar className="w-3 h-3 shrink-0" />
                        <span className="truncate">{booking.date}</span>
                      </span>
                    )}
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-medium text-stone-900 font-poppins shrink-0">
                    <span>View details</span>
                    <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              </button>
            ))}
          </section>
        )}
      </main>

      <BottomNavBar items={EVENT_ATTENDEE_NAV_ITEMS} />
    </div>
  );
}

export default EventAttendeeBookings;
