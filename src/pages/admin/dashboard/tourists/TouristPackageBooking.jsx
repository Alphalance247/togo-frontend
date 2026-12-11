import { useState } from "react";
import { Check, ChevronLeft, Minus, Plus, X } from "lucide-react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { cn } from "@/lib/utils";
import { BottomNavBar } from "@/pages/admin/dashboard/components/common";
import { TOURIST_BASE_PATH, TOURIST_NAV_ITEMS } from "./navItems";
import { ALL_TOURS, DEFAULT_TOUR_DETAIL } from "./touristsData";

const formatNairaDecimal = (value) =>
  `N${Number(value || 0).toLocaleString("en-NG", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

function TouristPackageBooking() {
  const { tourId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const matchedTour =
    location.state?.tour ||
    ALL_TOURS.find((item) => String(item.id) === String(tourId)) ||
    null;

  const tour = {
    ...DEFAULT_TOUR_DETAIL,
    ...matchedTour,
    packages: matchedTour?.packages || DEFAULT_TOUR_DETAIL.packages,
    description: matchedTour?.description || DEFAULT_TOUR_DETAIL.description,
  };

  const initialPackageId =
    location.state?.selectedPackage?.id || tour.packages[0]?.id;

  const [selectedPackageId, setSelectedPackageId] = useState(initialPackageId);
  const [quantity, setQuantity] = useState(1);
  const [isDescExpanded, setIsDescExpanded] = useState(false);

  const selectedPackage =
    tour.packages.find((pkg) => pkg.id === selectedPackageId) ||
    tour.packages[0];
  const otherPackages = tour.packages.filter(
    (pkg) => pkg.id !== selectedPackage?.id
  );

  const maxQty = Math.min(selectedPackage?.availableCount || 10, 10);
  const totalAmount = (selectedPackage?.price || 0) * quantity;

  const handleProceedToCheckout = () => {
    navigate(`${TOURIST_BASE_PATH}/tours/${tourId}/checkout`, {
      state: {
        tour,
        selectedPackage,
        quantity,
      },
    });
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
            Package booking
          </h1>
        </header>

        {/* Selected Package */}
        {selectedPackage && (
          <section className="flex flex-col gap-3">
            <h2 className="text-black text-base font-medium font-['Poppins']">
              Selected package
            </h2>

            <div className="p-4 bg-gray-50 rounded-xl border border-gold-500 shadow-xs flex flex-col gap-4">
              <div className="pb-4 border-b border-gray-200 flex items-start justify-between gap-3">
                <div className="flex flex-col gap-1.5">
                  <span className="text-black text-xs font-normal font-['Poppins']">
                    {selectedPackage.name}
                  </span>
                  <span className="text-black text-sm font-semibold font-['Poppins']">
                    ₦{selectedPackage.price.toLocaleString("en-NG")}
                  </span>
                  <span className="text-emerald-600 text-xs font-normal font-['Poppins']">
                    {selectedPackage.availableCount} tickets available
                  </span>
                </div>

                <div className="flex flex-col items-end gap-2">
                  <span
                    className={cn(
                      "px-2.5 py-1 rounded-2xl inline-flex items-center gap-1 text-[10px] font-medium font-['Poppins']",
                      selectedPackage.rideIncluded
                        ? "bg-yellow-400/50 text-stone-900"
                        : "bg-pink-700/20 text-red-800"
                    )}
                  >
                    {selectedPackage.rideIncluded ? (
                      <Check className="size-3" strokeWidth={2.5} />
                    ) : (
                      <X className="size-3" strokeWidth={2.5} />
                    )}
                    <span>
                      {selectedPackage.rideIncluded ? "Ride included" : "No ride"}
                    </span>
                  </span>

                  <span
                    className={cn(
                      "px-2.5 py-1 rounded-2xl inline-flex items-center gap-1 text-[10px] font-medium font-['Poppins']",
                      selectedPackage.accommodationIncluded
                        ? "bg-yellow-400/50 text-stone-900"
                        : "bg-pink-700/20 text-red-800"
                    )}
                  >
                    {selectedPackage.accommodationIncluded ? (
                      <Check className="size-3" strokeWidth={2.5} />
                    ) : (
                      <X className="size-3" strokeWidth={2.5} />
                    )}
                    <span>
                      {selectedPackage.accommodationIncluded
                        ? "Accommodation"
                        : "No accommodation"}
                    </span>
                  </span>
                </div>
              </div>

              {/* Description */}
              <div className="pb-4 border-b border-gray-200 flex flex-col gap-1.5">
                <h3 className="text-black text-sm font-medium font-['Poppins']">
                  Description
                </h3>
                <p
                  className={cn(
                    "text-neutral-900 text-xs font-normal font-['Poppins'] leading-5",
                    !isDescExpanded && "line-clamp-3"
                  )}
                >
                  {tour.description}
                </p>
                <button
                  type="button"
                  onClick={() => setIsDescExpanded((prev) => !prev)}
                  className="self-start text-blue-500 text-xs font-medium font-['Poppins'] hover:underline"
                >
                  {isDescExpanded ? "Show less" : "Read more"}
                </button>
              </div>

              {/* Quantity Stepper + Selected Pill */}
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    disabled={quantity <= 1}
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="size-9 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center text-gray-900 disabled:opacity-40 transition"
                  >
                    <Minus className="size-4" />
                  </button>
                  <span className="min-w-6 text-center text-gray-900 text-2xl font-normal font-['Poppins']">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    disabled={quantity >= maxQty}
                    onClick={() => setQuantity((q) => Math.min(maxQty, q + 1))}
                    className="size-9 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center text-gray-900 disabled:opacity-40 transition"
                  >
                    <Plus className="size-4" />
                  </button>
                </div>

                <span className="flex-1 py-2.5 px-4 rounded-lg bg-stone-900 text-white text-sm font-medium font-['Poppins'] text-center">
                  Selected
                </span>
              </div>
            </div>
          </section>
        )}

        <hr className="border-gray-200" />

        {/* Other Available Packages */}
        {otherPackages.length > 0 && (
          <section className="flex flex-col gap-3">
            <h2 className="text-black text-base font-medium font-['Poppins']">
              Other available packages
            </h2>

            <div className="flex flex-col gap-4">
              {otherPackages.map((pkg) => (
                <div
                  key={pkg.id}
                  className="p-4 bg-gray-50 rounded-xl border border-gray-300 flex flex-col gap-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-col gap-1.5">
                      <span className="text-black text-xs font-normal font-['Poppins']">
                        {pkg.name}
                      </span>
                      <span className="text-black text-sm font-semibold font-['Poppins']">
                        ₦{pkg.price.toLocaleString("en-NG")}
                      </span>
                      <span className="text-emerald-600 text-xs font-normal font-['Poppins']">
                        {pkg.availableCount} tickets available
                      </span>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                      <span
                        className={cn(
                          "px-2.5 py-1 rounded-2xl inline-flex items-center gap-1 text-[10px] font-medium font-['Poppins']",
                          pkg.rideIncluded
                            ? "bg-yellow-400/50 text-stone-900"
                            : "bg-pink-700/20 text-red-800"
                        )}
                      >
                        {pkg.rideIncluded ? (
                          <Check className="size-3" strokeWidth={2.5} />
                        ) : (
                          <X className="size-3" strokeWidth={2.5} />
                        )}
                        <span>
                          {pkg.rideIncluded ? "Ride included" : "No ride"}
                        </span>
                      </span>

                      <span
                        className={cn(
                          "px-2.5 py-1 rounded-2xl inline-flex items-center gap-1 text-[10px] font-medium font-['Poppins']",
                          pkg.accommodationIncluded
                            ? "bg-yellow-400/50 text-stone-900"
                            : "bg-pink-700/20 text-red-800"
                        )}
                      >
                        {pkg.accommodationIncluded ? (
                          <Check className="size-3" strokeWidth={2.5} />
                        ) : (
                          <X className="size-3" strokeWidth={2.5} />
                        )}
                        <span>
                          {pkg.accommodationIncluded
                            ? "Accommodation"
                            : "No accommodation"}
                        </span>
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedPackageId(pkg.id);
                      setQuantity(1);
                    }}
                    className="w-full py-2 rounded-[10px] border border-stone-900 bg-white hover:bg-zinc-100 text-stone-900 text-xs font-medium font-['Poppins'] transition-colors"
                  >
                    Select package
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Sticky Bottom Summary & Proceed CTA */}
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
          onClick={handleProceedToCheckout}
          className="w-full py-3 rounded-lg bg-stone-900 hover:bg-black text-white text-sm font-medium font-['Poppins'] tracking-wide transition-colors"
        >
          Proceed to checkout
        </button>
      </div>

      <BottomNavBar items={TOURIST_NAV_ITEMS} />
    </div>
  );
}

export default TouristPackageBooking;
