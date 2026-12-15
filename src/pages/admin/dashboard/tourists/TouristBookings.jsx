import { useMemo, useState } from "react";
import {
  Building2,
  Calendar,
  Car,
  ChevronLeft,
  FileText,
  Gift,
  MapPin,
} from "lucide-react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { ConfirmModal } from "@/components/ui/confirm-modal";
import { cn } from "@/lib/utils";
import { newNotification } from "@/reducers/notificationReducer";
import { BottomNavBar } from "@/pages/admin/dashboard/components/common";
import { TOURIST_BASE_PATH, TOURIST_NAV_ITEMS } from "./navItems";
import { TOURIST_BOOKINGS } from "./touristsData";

function TouristBookings() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [activeTab, setActiveTab] = useState("upcoming");
  const [cancelledIds, setCancelledIds] = useState([]);
  const [bookingToCancel, setBookingToCancel] = useState(null);

  const visibleBookings = useMemo(
    () =>
      TOURIST_BOOKINGS.filter(
        (b) => b.status === activeTab && !cancelledIds.includes(b.id)
      ),
    [activeTab, cancelledIds]
  );

  const handleConfirmCancel = () => {
    if (!bookingToCancel) return;
    setCancelledIds((prev) => [...prev, bookingToCancel.id]);
    dispatch(
      newNotification({
        message: "Tour cancelled",
        extraMessage: `${bookingToCancel.title} has been cancelled.`,
        type: "success",
      })
    );
    setBookingToCancel(null);
  };

  const handleViewDetails = (booking) => {
    navigate(`${TOURIST_BASE_PATH}/tours/${encodeURIComponent(booking.id)}`, {
      state: { tour: booking },
    });
  };

  return (
    <div className="min-h-dvh bg-white flex flex-col">
      <main className="mx-auto w-full max-w-[480px] px-4 pt-5 pb-32 flex-1 flex flex-col">
        {/* Top Back Header */}
        <header className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => navigate(TOURIST_BASE_PATH)}
            aria-label="Back to Tourist Home"
            className="w-10 h-10 shrink-0 rounded-[10px] border border-zinc-400 bg-white flex items-center justify-center hover:bg-gray-50 active:scale-95 transition"
          >
            <ChevronLeft className="w-5 h-5 text-zinc-800" />
          </button>
          <h1 className="text-neutral-900 text-base font-semibold font-['Poppins'] leading-6">
            My bookings
          </h1>
        </header>

        {/* Upcoming / Past Segmented Toggle */}
        <div
          role="tablist"
          aria-label="Booking status"
          className="mt-6 grid grid-cols-2 rounded-[20px] bg-zinc-100 border border-gray-300 p-0.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "upcoming"}
            onClick={() => setActiveTab("upcoming")}
            className={cn(
              "py-2.5 px-3 rounded-[18px] text-sm font-['Poppins'] transition-colors",
              activeTab === "upcoming"
                ? "bg-gold-500 text-stone-900 font-medium"
                : "text-stone-900 font-normal hover:bg-zinc-200/60"
            )}
          >
            Upcoming Bookings
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "past"}
            onClick={() => setActiveTab("past")}
            className={cn(
              "py-2.5 px-3 rounded-[18px] text-sm font-['Poppins'] transition-colors",
              activeTab === "past"
                ? "bg-gold-500 text-stone-900 font-medium"
                : "text-stone-900 font-normal hover:bg-zinc-200/60"
            )}
          >
            Past Bookings
          </button>
        </div>

        {/* Booking Cards */}
        <section
          aria-label="Tour bookings"
          className="mt-6 flex flex-col gap-5"
        >
          {visibleBookings.length === 0 ? (
            <p className="py-12 text-center text-sm text-neutral-500 font-['Poppins']">
              {activeTab === "upcoming"
                ? "You have no upcoming tour bookings."
                : "You have no past tour bookings."}
            </p>
          ) : (
            visibleBookings.map((booking) => (
              <article
                key={booking.id}
                className="w-full p-4 bg-white rounded-xl border border-slate-200 flex flex-col gap-4"
              >
                {/* Header: Thumbnail + Title + Location + Gift */}
                <div className="flex items-start gap-3.5">
                  <img
                    src={booking.image}
                    alt={booking.title}
                    className="size-11 rounded-md object-cover shrink-0"
                  />
                  <div className="flex flex-col gap-1 min-w-0">
                    <h2 className="text-black text-sm font-medium font-['Poppins'] leading-snug">
                      {booking.title}
                    </h2>
                    <p className="inline-flex items-center gap-1 text-gray-700 text-[11px] font-normal font-['Poppins']">
                      <MapPin className="size-3 text-zinc-800 shrink-0" />
                      <span>{booking.location}</span>
                    </p>
                    {booking.giftedTo && (
                      <p className="inline-flex items-center gap-1 text-amber-600 text-[11px] font-medium font-['Poppins']">
                        <Gift className="size-3 text-amber-600 shrink-0" />
                        <span>Gifted to: {booking.giftedTo}</span>
                      </p>
                    )}
                  </div>
                </div>

                <hr className="border-gray-200" />

                {/* Booking Metadata */}
                <div className="flex flex-col gap-2 text-stone-900 text-[11px] font-normal font-['Poppins']">
                  <p className="inline-flex items-center gap-2">
                    <Calendar className="size-3.5 text-stone-800 shrink-0" />
                    <span>{booking.date}</span>
                  </p>
                  <p className="inline-flex items-center gap-2">
                    <FileText className="size-3.5 text-stone-800 shrink-0" />
                    <span>{booking.passLabel}</span>
                  </p>
                  {booking.hasRideService && (
                    <p className="inline-flex items-center gap-2">
                      <Car className="size-3.5 text-stone-800 shrink-0" />
                      <span>Ride Services Added</span>
                    </p>
                  )}
                  {booking.hasAccommodation && (
                    <p className="inline-flex items-center gap-2">
                      <Building2 className="size-3.5 text-stone-800 shrink-0" />
                      <span>Accommodation Services Added</span>
                    </p>
                  )}
                </div>

                <hr className="border-gray-200" />

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-3">
                  {activeTab === "upcoming" ? (
                    <button
                      type="button"
                      onClick={() => setBookingToCancel(booking)}
                      className="py-2.5 px-3 rounded-lg border border-stone-900 bg-white hover:bg-zinc-50 text-stone-900 text-sm font-medium font-['Poppins'] transition-colors"
                    >
                      Cancel tour
                    </button>
                  ) : (
                    <span />
                  )}
                  <button
                    type="button"
                    onClick={() => handleViewDetails(booking)}
                    className={cn(
                      "py-2.5 px-3 rounded-lg bg-stone-900 hover:bg-black text-white text-sm font-medium font-['Poppins'] transition-colors",
                      activeTab === "past" && "col-span-2"
                    )}
                  >
                    View details
                  </button>
                </div>
              </article>
            ))
          )}
        </section>
      </main>

      <BottomNavBar items={TOURIST_NAV_ITEMS} />

      <ConfirmModal
        open={Boolean(bookingToCancel)}
        onOpenChange={(open) => {
          if (!open) setBookingToCancel(null);
        }}
        title="Cancel tour?"
        description={
          bookingToCancel
            ? `Are you sure you want to cancel your booking for "${bookingToCancel.title}"?`
            : ""
        }
        confirmLabel="Cancel tour"
        onConfirm={handleConfirmCancel}
      />
    </div>
  );
}

export default TouristBookings;
