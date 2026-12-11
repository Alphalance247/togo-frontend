import { useState } from "react";
import {
  Building2,
  Calendar,
  Car,
  ChevronLeft,
  FileText,
  MapPin,
} from "lucide-react";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";
import { newNotification } from "@/reducers/notificationReducer";
import { BottomNavBar } from "@/pages/admin/dashboard/components/common";
import { TOURIST_BASE_PATH, TOURIST_NAV_ITEMS } from "./navItems";
import { ALL_TOURS, DEFAULT_TOUR_DETAIL } from "./touristsData";

const formatNairaDecimal = (value) =>
  `N${Number(value || 0).toLocaleString("en-NG", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

function TouristCheckout() {
  const { tourId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useAuth();

  const matchedTour =
    location.state?.tour ||
    ALL_TOURS.find((item) => String(item.id) === String(tourId)) ||
    null;

  const tour = {
    ...DEFAULT_TOUR_DETAIL,
    ...matchedTour,
    packages: matchedTour?.packages || DEFAULT_TOUR_DETAIL.packages,
  };

  const selectedPackage =
    location.state?.selectedPackage || tour.packages[0];
  const quantity = location.state?.quantity || 2;
  const totalAmount = (selectedPackage?.price || 5000) * quantity;

  const defaultFullName = [user?.first_name, user?.last_name]
    .filter(Boolean)
    .join(" ");

  const [bookingFor, setBookingFor] = useState("myself"); // "myself" | "gift"
  const [fullName, setFullName] = useState(defaultFullName);
  const [email, setEmail] = useState(user?.email || "");
  const [phone, setPhone] = useState(user?.phone_no || user?.phone_number || "");
  const [specialRequests, setSpecialRequests] = useState("");
  const [showPromoInput, setShowPromoInput] = useState(false);
  const [promoCode, setPromoCode] = useState("");

  const handleBookingForSwitch = (mode) => {
    setBookingFor(mode);
    if (mode === "myself") {
      setFullName(defaultFullName);
      setEmail(user?.email || "");
      setPhone(user?.phone_no || user?.phone_number || "");
    } else {
      setFullName("");
      setEmail("");
      setPhone("");
    }
  };

  const handleConfirmAndPay = () => {
    if (!fullName.trim() || !email.trim() || !phone.trim()) {
      dispatch(
        newNotification({
          message: "Incomplete attendee details",
          extraMessage: "Please fill in full name, email address, and phone number.",
          type: "error",
        })
      );
      return;
    }

    const bookingId = `TGM-T/${Math.floor(1000 + Math.random() * 9000)}`;
    dispatch(
      newNotification({
        message: "Booking confirmed!",
        extraMessage: `${tour.title} (${selectedPackage?.name} × ${quantity})`,
        type: "success",
      })
    );

    navigate(
      `${TOURIST_BASE_PATH}/bookings/${encodeURIComponent(bookingId)}`,
      {
        replace: true,
        state: {
          booking: {
            id: bookingId,
            title: tour.title,
            location: tour.location,
            date: tour.date || "Wed, Aug 6, 2025",
            passLabel: `${selectedPackage?.name} (x${quantity})`,
            packageName: selectedPackage?.name,
            quantity,
            totalPaid: totalAmount,
            hasRideService: Boolean(selectedPackage?.rideIncluded),
            hasAccommodation: Boolean(selectedPackage?.accommodationIncluded),
            giftedTo: bookingFor === "gift" ? fullName.trim() : null,
            image: tour.gallery?.[0] || tour.image,
            landmarks: tour.landmarks,
            duration: tour.duration,
            paymentMethod: "Paystack Checkout",
            paymentDate: "Aug 6, 2025",
          },
        },
      }
    );
  };

  return (
    <div className="min-h-dvh bg-white flex flex-col">
      <main className="mx-auto w-full max-w-[480px] px-4 pt-5 pb-64 flex-1 flex flex-col gap-6">
        {/* Top Back Header */}
        <header className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Go back"
            className="w-10 h-10 shrink-0 rounded-[10px] border border-zinc-400 bg-white flex items-center justify-center hover:bg-gray-50 active:scale-95 transition"
          >
            <ChevronLeft className="w-5 h-5 text-zinc-800" />
          </button>
          <h1 className="text-neutral-900 text-base font-semibold font-['Poppins'] leading-6">
            Checkout &amp; Payment
          </h1>
        </header>

        {/* Tour Summary Card */}
        <section className="p-4 bg-white rounded-xl border border-slate-200 flex flex-col gap-4">
          <div className="flex items-center gap-3.5">
            <img
              src={tour.gallery?.[0] || tour.image}
              alt={tour.title}
              className="size-11 rounded-md object-cover shrink-0"
            />
            <div className="flex flex-col gap-1 min-w-0">
              <h2 className="text-black text-sm font-medium font-['Poppins'] leading-snug">
                {tour.title}
              </h2>
              <p className="inline-flex items-center gap-1 text-gray-700 text-[11px] font-normal font-['Poppins']">
                <MapPin className="size-3 text-zinc-800 shrink-0" />
                <span>{tour.location}</span>
              </p>
            </div>
          </div>

          <hr className="border-gray-200" />

          <div className="flex flex-col gap-2 text-stone-900 text-[11px] font-normal font-['Poppins']">
            <p className="inline-flex items-center gap-2">
              <Calendar className="size-3.5 text-stone-800 shrink-0" />
              <span>{tour.date || "Wed, Aug 6, 2025"}</span>
            </p>
            <p className="inline-flex items-center gap-2">
              <FileText className="size-3.5 text-stone-800 shrink-0" />
              <span>
                {selectedPackage?.name} (x{quantity})
              </span>
            </p>
            {selectedPackage?.rideIncluded && (
              <p className="inline-flex items-center gap-2">
                <Car className="size-3.5 text-stone-800 shrink-0" />
                <span>Ride Services Added</span>
              </p>
            )}
            {selectedPackage?.accommodationIncluded && (
              <p className="inline-flex items-center gap-2">
                <Building2 className="size-3.5 text-stone-800 shrink-0" />
                <span>Accommodation Services Added</span>
              </p>
            )}
          </div>

          <hr className="border-gray-200" />

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs font-['Poppins']">
              <span className="text-black">Subtotal</span>
              <span className="font-medium text-black">
                ₦{totalAmount.toLocaleString("en-NG")}
              </span>
            </div>

            {!showPromoInput ? (
              <button
                type="button"
                onClick={() => setShowPromoInput(true)}
                className="self-start text-amber-600 text-xs font-normal font-['Poppins'] hover:underline"
              >
                + Apply Promo Code
              </button>
            ) : (
              <div className="flex items-center gap-2 pt-1">
                <input
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="Enter promo code"
                  className="flex-1 h-9 px-3 rounded-lg bg-zinc-100 text-xs font-['Poppins'] text-neutral-900 outline-none focus:ring-1 focus:ring-stone-900"
                />
                <button
                  type="button"
                  onClick={() =>
                    dispatch(
                      newNotification({
                        message: "Promo code",
                        extraMessage: promoCode.trim()
                          ? `Code "${promoCode.trim()}" will be validated at payment.`
                          : "Enter a promo code first.",
                        type: "info",
                      })
                    )
                  }
                  className="h-9 px-3 rounded-lg bg-stone-900 text-white text-xs font-medium font-['Poppins']"
                >
                  Apply
                </button>
              </div>
            )}
          </div>
        </section>

        <hr className="border-gray-200" />

        {/* Booking For Card */}
        <section className="rounded-2xl border border-gray-300 overflow-hidden bg-white">
          <div className="px-4 py-3 bg-gold-500 flex items-center justify-between gap-2">
            <span className="text-stone-900 text-sm font-medium font-['Poppins']">
              Booking For
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleBookingForSwitch("myself")}
                className={cn(
                  "px-3 py-1 rounded-xl border border-stone-900 text-[10px] font-medium font-['Poppins'] transition-colors",
                  bookingFor === "myself"
                    ? "bg-stone-900 text-gold-500"
                    : "bg-gold-500 text-stone-900"
                )}
              >
                Myself
              </button>
              <button
                type="button"
                onClick={() => handleBookingForSwitch("gift")}
                className={cn(
                  "px-3 py-1 rounded-xl border border-stone-900 text-[10px] font-medium font-['Poppins'] transition-colors",
                  bookingFor === "gift"
                    ? "bg-stone-900 text-gold-500"
                    : "bg-gold-500 text-stone-900"
                )}
              >
                Gift to someone
              </button>
            </div>
          </div>

          <div className="p-4 flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="checkout-full-name"
                className="text-neutral-900 text-sm font-normal font-['Poppins']"
              >
                Full name
              </label>
              <input
                id="checkout-full-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="John Bull"
                className="w-full h-11 px-3.5 bg-zinc-100 rounded-[10px] text-sm font-['Poppins'] text-neutral-900 placeholder:text-neutral-400 outline-none focus:ring-1 focus:ring-stone-900"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="checkout-email"
                className="text-neutral-900 text-sm font-normal font-['Poppins']"
              >
                Email address
              </label>
              <input
                id="checkout-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="johnbull@example.com"
                className="w-full h-11 px-3.5 bg-zinc-100 rounded-[10px] text-sm font-['Poppins'] text-neutral-900 placeholder:text-neutral-400 outline-none focus:ring-1 focus:ring-stone-900"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="checkout-phone"
                className="text-neutral-900 text-sm font-normal font-['Poppins']"
              >
                Phone number
              </label>
              <input
                id="checkout-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+234 812 345 6789"
                className="w-full h-11 px-3.5 bg-zinc-100 rounded-[10px] text-sm font-['Poppins'] text-neutral-900 placeholder:text-neutral-400 outline-none focus:ring-1 focus:ring-stone-900"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="checkout-requests"
                className="text-neutral-900 text-sm font-normal font-['Poppins']"
              >
                Special requests (Optional)
              </label>
              <textarea
                id="checkout-requests"
                rows={3}
                value={specialRequests}
                onChange={(e) => setSpecialRequests(e.target.value)}
                placeholder="Dietary needs, accessibility requirements..."
                className="w-full p-3.5 bg-zinc-100 rounded-[10px] text-xs font-['Poppins'] text-neutral-900 placeholder:text-neutral-400 outline-none focus:ring-1 focus:ring-stone-900 resize-none"
              />
            </div>
          </div>
        </section>
      </main>

      {/* Sticky Bottom Summary & Confirm CTA */}
      <div className="fixed bottom-[76px] inset-x-0 z-30 mx-auto w-full max-w-[480px] bg-white border-t border-gray-100 shadow-[0_-10px_30px_-12px_rgba(16,24,40,0.12)] px-4 py-4 flex flex-col gap-4">
        <div className="flex flex-col gap-2 text-sm font-['Poppins']">
          <div className="flex items-center justify-between text-gray-900">
            <span>
              {selectedPackage?.name} (x{quantity})
            </span>
            <span className="font-medium text-slate-700">
              {formatNairaDecimal(totalAmount)}
            </span>
          </div>
          <div className="flex items-center justify-between text-gray-900">
            <span>Grand Total</span>
            <span className="font-medium text-slate-700">
              {formatNairaDecimal(totalAmount)}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleConfirmAndPay}
          className="w-full py-3 rounded-lg bg-stone-900 hover:bg-black text-white text-sm font-medium font-['Poppins'] tracking-wide transition-colors"
        >
          Confirm &amp; Pay
        </button>
      </div>

      <BottomNavBar items={TOURIST_NAV_ITEMS} />
    </div>
  );
}

export default TouristCheckout;
