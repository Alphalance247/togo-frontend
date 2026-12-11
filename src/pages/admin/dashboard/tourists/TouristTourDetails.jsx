import { useState } from "react";
import {
  Activity,
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronUp,
  Clock,
  Heart,
  MapPin,
  X,
} from "lucide-react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { cn } from "@/lib/utils";
import { BottomNavBar } from "@/pages/admin/dashboard/components/common";
import AvatarStack from "@/pages/admin/dashboard/event-attendees/components/AvatarStack";
import { TOURIST_BASE_PATH, TOURIST_NAV_ITEMS } from "./navItems";
import { ALL_TOURS, DEFAULT_TOUR_DETAIL } from "./touristsData";

const AccordionSection = ({ title, isOpen, onToggle, children }) => (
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

function TouristTourDetails() {
  const { tourId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const matchedTour =
    location.state?.tour ||
    ALL_TOURS.find((item) => String(item.id) === String(tourId)) ||
    null;

  const tour = {
    ...DEFAULT_TOUR_DETAIL,
    title: matchedTour?.title || DEFAULT_TOUR_DETAIL.title,
    category: matchedTour?.category || DEFAULT_TOUR_DETAIL.category,
    location: matchedTour?.location || DEFAULT_TOUR_DETAIL.location,
    goingLabel: matchedTour?.goingLabel || DEFAULT_TOUR_DETAIL.goingLabel,
    gallery: matchedTour?.image
      ? [
          matchedTour.image,
          ...DEFAULT_TOUR_DETAIL.gallery.filter((img) => img !== matchedTour.image),
        ].slice(0, 3)
      : DEFAULT_TOUR_DETAIL.gallery,
  };

  const [activeSlide, setActiveSlide] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);
  const [openSections, setOpenSections] = useState({
    landmarks: true,
    packages: true,
    gallery: true,
  });
  const [selectedPackageId, setSelectedPackageId] = useState(null);

  const toggleSection = (key) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const selectedPackage = tour.packages.find(
    (pkg) => pkg.id === selectedPackageId
  );

  const handleBookNow = () => {
    if (!selectedPackage) return;
    navigate(`${TOURIST_BASE_PATH}/tours/${tourId}/book`, {
      state: { tour, selectedPackage },
    });
  };

  return (
    <div className="min-h-dvh bg-white flex flex-col">
      <main className="mx-auto w-full max-w-[480px] pb-32 flex-1 flex flex-col">
        {/* Hero Image Carousel */}
        <div className="relative h-56 w-full bg-stone-900 overflow-hidden">
          <img
            src={tour.gallery[activeSlide] || tour.gallery[0]}
            alt={tour.title}
            className="w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/45"
          />

          {/* Floating Back + Favorite Controls */}
          <div className="absolute inset-x-4 top-5 flex items-center justify-between">
            <button
              type="button"
              onClick={() => navigate(-1)}
              aria-label="Go back"
              className="size-10 rounded-[10px] border border-zinc-300 bg-white flex items-center justify-center hover:bg-gray-50 active:scale-95 transition"
            >
              <ChevronLeft className="size-5 text-zinc-800" />
            </button>

            <button
              type="button"
              onClick={() => setIsFavorite((prev) => !prev)}
              aria-label={isFavorite ? "Remove from saved tours" : "Save tour"}
              aria-pressed={isFavorite}
              className="size-9 rounded-full bg-gold-500 flex items-center justify-center hover:brightness-95 active:scale-95 transition"
            >
              <Heart
                className={cn(
                  "size-4 text-zinc-900",
                  isFavorite && "fill-zinc-900"
                )}
              />
            </button>
          </div>

          {/* Carousel Dots */}
          <div className="absolute bottom-3.5 inset-x-0 flex items-center justify-center gap-2.5">
            {tour.gallery.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`View image ${idx + 1}`}
                onClick={() => setActiveSlide(idx)}
                className={cn(
                  "size-2 rounded-full transition-colors",
                  activeSlide === idx ? "bg-gold-500" : "bg-white/80"
                )}
              />
            ))}
          </div>
        </div>

        {/* Body Content */}
        <div className="px-4 pt-5 flex flex-col gap-5">
          {/* Title, Category, Location & Attendees */}
          <section className="flex flex-col gap-2">
            <h1 className="text-black text-base font-semibold font-['Poppins'] leading-snug">
              {tour.title}
            </h1>

            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2 py-0.5 bg-yellow-400/30 rounded-xl text-stone-900 text-[10px] font-normal font-['Poppins']">
                {tour.category}
              </span>
              <span aria-hidden="true" className="text-zinc-400 text-xs">
                •
              </span>
              <span className="text-black text-xs font-normal font-['Poppins']">
                {tour.location}
              </span>
            </div>

            <div className="flex items-center gap-1.5 pt-0.5">
              <AvatarStack count={4} size="md" />
              <span className="text-stone-900 text-[10px] font-normal font-['Poppins']">
                {tour.goingLabel}
              </span>
            </div>
          </section>

          {/* Description */}
          <section className="flex flex-col gap-1.5">
            <h2 className="text-black text-sm font-medium font-['Poppins']">
              Description
            </h2>
            <p
              className={cn(
                "text-neutral-900 text-xs font-normal font-['Poppins'] leading-5",
                !isDescriptionExpanded && "line-clamp-3"
              )}
            >
              {tour.description}
            </p>
            <button
              type="button"
              onClick={() => setIsDescriptionExpanded((prev) => !prev)}
              className="self-start text-blue-500 text-xs font-medium font-['Poppins'] hover:underline"
            >
              {isDescriptionExpanded ? "Show less" : "Read more"}
            </button>
          </section>

          {/* Landmarks & Itinerary */}
          <AccordionSection
            title="Landmarks & Itinerary"
            isOpen={openSections.landmarks}
            onToggle={() => toggleSection("landmarks")}
          >
            <div className="flex flex-col gap-5">
              {tour.landmarks.map((lm) => (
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
                    {tour.duration}
                  </span>
                </div>
              </div>
            </div>
          </AccordionSection>

          {/* Available Packages */}
          <AccordionSection
            title="Available Packages"
            isOpen={openSections.packages}
            onToggle={() => toggleSection("packages")}
          >
            <div className="flex flex-col gap-4">
              {tour.packages.map((pkg) => {
                const isSelected = selectedPackageId === pkg.id;
                return (
                  <div
                    key={pkg.id}
                    className={cn(
                      "p-4 rounded-xl bg-gray-50 border flex flex-col gap-4 transition-colors",
                      isSelected ? "border-gold-500" : "border-gray-300"
                    )}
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
                      onClick={() =>
                        setSelectedPackageId((prev) =>
                          prev === pkg.id ? null : pkg.id
                        )
                      }
                      className={cn(
                        "w-full py-2 rounded-[10px] text-xs font-medium font-['Poppins'] transition-colors",
                        isSelected
                          ? "bg-stone-900 text-white"
                          : "border border-stone-900 bg-white text-stone-900 hover:bg-zinc-100"
                      )}
                    >
                      {isSelected ? "Select package" : "Select package"}
                    </button>
                  </div>
                );
              })}
            </div>
          </AccordionSection>

          {/* Gallery */}
          <AccordionSection
            title="Gallery"
            isOpen={openSections.gallery}
            onToggle={() => toggleSection("gallery")}
          >
            <div className="grid grid-cols-3 gap-3">
              {tour.gallery.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  className={cn(
                    "h-20 rounded-md overflow-hidden border transition",
                    activeSlide === idx
                      ? "border-gold-500 ring-2 ring-gold-500/40"
                      : "border-gold-500/60"
                  )}
                >
                  <img
                    src={img}
                    alt={`${tour.title} photo ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </AccordionSection>

          {/* Book Now CTA */}
          <button
            type="button"
            disabled={!selectedPackage}
            onClick={handleBookNow}
            className={cn(
              "w-full h-12 rounded-[10px] text-base font-medium font-['Poppins'] transition-colors",
              selectedPackage
                ? "bg-stone-900 hover:bg-black text-white"
                : "bg-neutral-200 text-zinc-400 cursor-not-allowed"
            )}
          >
            Book now
          </button>
        </div>
      </main>

      <BottomNavBar items={TOURIST_NAV_ITEMS} />
    </div>
  );
}

export default TouristTourDetails;
