import { useState } from "react";
import {
  Activity,
  Building2,
  Calendar,
  Car,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronUp,
  Clock,
  FileText,
  MapPin,
  QrCode,
} from "lucide-react";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { ConfirmModal } from "@/components/ui/confirm-modal";
import { newNotification } from "@/reducers/notificationReducer";
import { BottomNavBar } from "@/pages/admin/dashboard/components/common";
import { TOURIST_BASE_PATH, TOURIST_NAV_ITEMS } from "./navItems";
import { DEFAULT_TOUR_DETAIL, TOURIST_BOOKINGS } from "./touristsData";

const AccordionCard = ({ title, isOpen, onToggle, children }) => (
  <section className="w-full rounded-2xl border border-gray-300 overflow-hidden bg-white">
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={isOpen}
      className="w-full px-4 py-3 bg-gold-500 flex items-center justify-between text-left"
    >
      <span className="text-neutral-900 text-sm font-medium font-['Poppins'] leading-4">
        {title}
      </span>
      {isOpen ? (
        <ChevronUp className="size-4 text-neutral-700" />
      ) : (
        <ChevronDown className="size-4 text-neutral-700" />
      )}
    </button>
    {isOpen && <div className="p-4">{children}</div>}
  </section>
);

function TouristBookingDetails() {
  const { bookingId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const decodedId = bookingId ? decodeURIComponent(bookingId) : "TGM-T/6754";
  const matched =
    location.state?.booking ||
    TOURIST_BOOKINGS.find((item) => String(item.id) === String(decodedId)) ||
    TOURIST_BOOKINGS[0];

  const booking = {
    id: matched?.id || decodedId,
    title: matched?.title || DEFAULT_TOUR_DETAIL.title,
    location: matched?.location || DEFAULT_TOUR_DETAIL.location,
    date: matched?.date || "Wed, Aug 6, 2025",
    passLabel: matched?.passLabel || "Standard Pass (x2)",
    packageName: matched?.packageName || "Standard Package",
    quantity: matched?.quantity || 2,
    totalPaid: matched?.totalPaid ?? 10000,
    hasRideService: matched?.hasRideService ?? true,
    hasAccommodation: matched?.hasAccommodation ?? false,
    image: matched?.image || DEFAULT_TOUR_DETAIL.gallery[0],
    landmarks: matched?.landmarks || DEFAULT_TOUR_DETAIL.landmarks,
    duration: matched?.duration || DEFAULT_TOUR_DETAIL.duration,
    paymentMethod: matched?.paymentMethod || "Paystack Checkout",
    paymentDate: matched?.paymentDate || "Aug 6, 2025",
  };

  const [openSections, setOpenSections] = useState({
    itinerary: true,
    payment: true,
  });
  const [showCancelModal, setShowCancelModal] = useState(false);

  const toggleSection = (key) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleShare = async () => {
    const shareText = `To-Go Tour Ticket • ${booking.title} • Booking ID: ${booking.id}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: booking.title, text: shareText });
        return;
      }
      await navigator.clipboard.writeText(shareText);
      dispatch(
        newNotification({
          message: "Ticket copied!",
          extraMessage: booking.id,
          type: "success",
        })
      );
    } catch {
      dispatch(
        newNotification({
          message: "Share ready",
          extraMessage: booking.id,
          type: "info",
        })
      );
    }
  };

  const handleDownload = () => {
    dispatch(
      newNotification({
        message: "Ticket downloaded",
        extraMessage: `Digital pass ${booking.id} saved.`,
        type: "success",
      })
    );
  };

  const handleConfirmCancel = () => {
    setShowCancelModal(false);
    dispatch(
      newNotification({
        message: "Booking cancelled",
        extraMessage: `${booking.title} (${booking.id}) has been cancelled.`,
        type: "success",
      })
    );
    navigate(`${TOURIST_BASE_PATH}/bookings`, { replace: true });
  };

  return (
    <div className="min-h-dvh bg-white flex flex-col">
      <main className="mx-auto w-full max-w-[480px] px-4 pt-5 pb-32 flex-1 flex flex-col gap-6">
        {/* Top Back Header */}
        <header className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => navigate(`${TOURIST_BASE_PATH}/bookings`)}
            aria-label="Back to My Bookings"
            className="w-10 h-10 shrink-0 rounded-[10px] border border-zinc-400 bg-white flex items-center justify-center hover:bg-gray-50 active:scale-95 transition"
          >
            <ChevronLeft className="w-5 h-5 text-zinc-800" />
          </button>
          <h1 className="text-neutral-900 text-base font-semibold font-['Poppins'] leading-6">
            Booking details
          </h1>
        </header>

        {/* Booking Summary Card */}
        <section className="p-4 bg-white rounded-xl border border-slate-200 flex flex-col gap-4">
          <div className="flex items-center gap-3.5">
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
            </div>
          </div>

          <hr className="border-gray-200" />

          <div className="flex items-start justify-between gap-3">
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

            <span className="px-3 py-1 rounded-xl bg-emerald-200 border border-green-400 inline-flex items-center gap-1 text-emerald-700 text-[10px] font-medium font-['Poppins'] shrink-0">
              <Check className="size-3" strokeWidth={2.5} />
              <span>Confirmed</span>
            </span>
          </div>
        </section>

        <hr className="border-gray-200" />

        {/* Your Digital Ticket */}
        <section className="flex flex-col gap-3">
          <h2 className="text-black text-base font-medium font-['Poppins']">
            Your digital ticket
          </h2>

          <div className="p-5 bg-white rounded-xl border border-slate-200 flex flex-col items-center gap-5">
            <div className="p-3 rounded-xl bg-white border border-zinc-100">
              <QrCode className="size-36 text-stone-900" strokeWidth={1.5} />
            </div>

            <p className="text-stone-900 text-xs font-normal font-['Poppins']">
              Booking ID: {booking.id}
            </p>

            <hr className="w-full border-gray-200" />

            <div className="w-full grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleShare}
                className="py-2.5 px-3 rounded-lg border border-stone-900 bg-white hover:bg-zinc-50 text-stone-900 text-sm font-medium font-['Poppins'] transition-colors"
              >
                Share
              </button>
              <button
                type="button"
                onClick={handleDownload}
                className="py-2.5 px-3 rounded-lg bg-stone-900 hover:bg-black text-white text-sm font-medium font-['Poppins'] transition-colors"
              >
                Download
              </button>
            </div>
          </div>
        </section>

        <hr className="border-gray-200" />

        {/* Tour Itinerary */}
        <AccordionCard
          title="Tour itinerary"
          isOpen={openSections.itinerary}
          onToggle={() => toggleSection("itinerary")}
        >
          <div className="flex flex-col gap-5">
            {booking.landmarks.map((lm) => (
              <div key={lm.id} className="flex flex-col gap-2.5">
                <div className="flex items-start gap-3">
                  <MapPin className="size-4 text-gray-500 mt-0.5 shrink-0" />
                  <div className="flex flex-col gap-0.5">
                    <span className="text-gray-400 text-xs font-normal font-['Poppins']">
                      {lm.label}
                    </span>
                    <span className="text-neutral-900 text-sm font-medium font-['Poppins']">
                      {lm.name}
                    </span>
                  </div>
                </div>

                <div className="pl-7 flex flex-col gap-2">
                  <p className="flex items-center gap-2 text-neutral-900 text-xs font-medium font-['Poppins']">
                    <Calendar className="size-4 text-gray-500 shrink-0" />
                    <span>{lm.schedule}</span>
                  </p>
                  <p className="flex items-center gap-2 text-neutral-900 text-xs font-medium font-['Poppins']">
                    <Activity className="size-4 text-gray-500 shrink-0" />
                    <span>{lm.activities}</span>
                  </p>
                </div>
              </div>
            ))}

            <div className="flex items-start gap-3 pt-1">
              <Clock className="size-4 text-gray-500 mt-0.5 shrink-0" />
              <div className="flex flex-col gap-0.5">
                <span className="text-gray-400 text-xs font-normal font-['Poppins']">
                  Tour Duration
                </span>
                <span className="text-neutral-900 text-sm font-medium font-['Poppins']">
                  {booking.duration}
                </span>
              </div>
            </div>
          </div>
        </AccordionCard>

        <hr className="border-gray-200" />

        {/* Payment Summary */}
        <AccordionCard
          title="Payment summary"
          isOpen={openSections.payment}
          onToggle={() => toggleSection("payment")}
        >
          <div className="flex flex-col gap-4 text-neutral-900 font-['Poppins']">
            <div className="pb-3 border-b border-gray-200 flex items-center justify-between text-xs">
              <span className="font-medium">
                {booking.packageName} (x{booking.quantity})
              </span>
              <span className="font-semibold">
                ₦{Number(booking.totalPaid).toLocaleString("en-NG")}
              </span>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">Total Paid</span>
              <span className="font-semibold">
                ₦{Number(booking.totalPaid).toLocaleString("en-NG")}
              </span>
            </div>

            <div className="flex flex-col gap-2.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-normal">Payment Method</span>
                <span className="font-medium">{booking.paymentMethod}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-normal">Payment Date</span>
                <span className="font-medium">{booking.paymentDate}</span>
              </div>
            </div>
          </div>
        </AccordionCard>

        <hr className="border-gray-200" />

        {/* Booking Actions */}
        <section className="flex flex-col gap-3">
          <h2 className="text-black text-base font-medium font-['Poppins']">
            Booking actions
          </h2>
          <div className="flex flex-col gap-3">
            <button
              type="button"
              onClick={() =>
                dispatch(
                  newNotification({
                    message: "Support",
                    extraMessage: "To-Go support team will reach out shortly.",
                    type: "info",
                  })
                )
              }
              className="w-full py-2.5 rounded-lg border border-stone-900 bg-white hover:bg-zinc-50 text-stone-900 text-sm font-medium font-['Poppins'] transition-colors"
            >
              Contact support
            </button>
            <button
              type="button"
              onClick={() => setShowCancelModal(true)}
              className="w-full py-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-medium font-['Poppins'] transition-colors"
            >
              Cancel booking
            </button>
          </div>
        </section>
      </main>

      <BottomNavBar items={TOURIST_NAV_ITEMS} />

      <ConfirmModal
        open={showCancelModal}
        onOpenChange={setShowCancelModal}
        title="Cancel booking?"
        description={`Are you sure you want to cancel your booking for "${booking.title}"?`}
        confirmLabel="Cancel booking"
        onConfirm={handleConfirmCancel}
      />
    </div>
  );
}

export default TouristBookingDetails;
