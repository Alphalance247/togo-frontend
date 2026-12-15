import { useMemo, useState } from "react";
import {
  CalendarDays,
  ChevronRight,
  Heart,
  History,
  Star,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import {
  BottomNavBar,
  SearchLocationHeader,
} from "@/pages/admin/dashboard/components/common";
import FeaturedEventBanner from "@/pages/admin/dashboard/event-attendees/components/FeaturedEventBanner";
import RecommendedEventCard from "@/pages/admin/dashboard/event-attendees/components/RecommendedEventCard";
import UpcomingEventRowCard from "@/pages/admin/dashboard/event-attendees/components/UpcomingEventRowCard";
import { TOURIST_BASE_PATH, TOURIST_NAV_ITEMS } from "./navItems";
import {
  FEATURED_TOURS,
  RECOMMENDED_TOURS,
  UPCOMING_TOURS,
} from "./touristsData";

const LOCATIONS = ["Lagos", "Abuja", "Port Harcourt"];

const TouristDashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [locationIndex, setLocationIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [favoriteIds, setFavoriteIds] = useState([]);

  const selectedLocation = LOCATIONS[locationIndex];

  const handleCycleLocation = () => {
    setLocationIndex((prev) => (prev + 1) % LOCATIONS.length);
  };

  const handleToggleFavorite = (tourId) => {
    setFavoriteIds((prev) =>
      prev.includes(tourId)
        ? prev.filter((id) => id !== tourId)
        : [...prev, tourId]
    );
  };

  const handleTourSelect = (tour) => {
    navigate(`${TOURIST_BASE_PATH}/tours/${tour.id}`, {
      state: { tour },
    });
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredRecommended = useMemo(() => {
    if (!normalizedQuery) return RECOMMENDED_TOURS;
    return RECOMMENDED_TOURS.filter(
      (item) =>
        item.title.toLowerCase().includes(normalizedQuery) ||
        item.category.toLowerCase().includes(normalizedQuery) ||
        item.location.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredUpcoming = useMemo(() => {
    if (!normalizedQuery) return UPCOMING_TOURS;
    return UPCOMING_TOURS.filter(
      (item) =>
        item.title.toLowerCase().includes(normalizedQuery) ||
        item.category.toLowerCase().includes(normalizedQuery) ||
        item.location.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const quickShortcuts = [
    {
      label: "Saved Tours",
      icon: Heart,
      iconClass: "text-stone-900",
      onClick: () => navigate(`${TOURIST_BASE_PATH}/saved`),
    },
    {
      label: "My Bookings",
      icon: CalendarDays,
      iconClass: "text-stone-900",
      onClick: () => navigate(`${TOURIST_BASE_PATH}/bookings`),
    },
    {
      label: "Top Rated",
      icon: Star,
      iconClass: "text-yellow-400 fill-yellow-400",
      onClick: () => navigate(`${TOURIST_BASE_PATH}/explore`),
    },
    {
      label: "Latest",
      icon: History,
      iconClass: "text-stone-900",
      onClick: () => navigate(`${TOURIST_BASE_PATH}/explore`),
    },
  ];

  return (
    <div className="min-h-dvh bg-white flex flex-col">
      <main className="mx-auto w-full max-w-[480px] px-4 pt-5 pb-32 flex-1 flex flex-col gap-5">
        <SearchLocationHeader
          avatarSrc={user?.user_picture}
          selectedLocation={selectedLocation}
          onLocationClick={handleCycleLocation}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          searchPlaceholder="Search tours, landmarks..."
          onFilterClick={() => navigate(`${TOURIST_BASE_PATH}/explore`)}
        />

        <FeaturedEventBanner
          slides={FEATURED_TOURS}
          activeIndex={featuredIndex}
          onSelectSlide={setFeaturedIndex}
          onExplore={handleTourSelect}
        />

        {/* Quick Shortcut Tiles */}
        <section
          aria-label="Tour shortcuts"
          className="grid grid-cols-4 gap-3"
        >
          {quickShortcuts.map(({ label, icon: Icon, iconClass, onClick }) => (
            <button
              key={label}
              type="button"
              onClick={onClick}
              className="flex flex-col items-center justify-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-1.5 py-3.5 hover:bg-gray-100 active:scale-[0.98] transition"
            >
              <Icon
                aria-hidden="true"
                className={`size-5 ${iconClass}`}
                strokeWidth={1.75}
              />
              <span className="text-black text-[10px] font-medium font-['Poppins'] leading-tight text-center">
                {label}
              </span>
            </button>
          ))}
        </section>

        {/* Recommended for you */}
        <section
          aria-labelledby="tourist-recommended-heading"
          className="flex flex-col gap-3"
        >
          <h2
            id="tourist-recommended-heading"
            className="text-black text-base font-medium font-['Poppins']"
          >
            Recommended for you
          </h2>

          {filteredRecommended.length === 0 ? (
            <p className="py-4 text-sm text-neutral-500 font-['Poppins']">
              No recommended tours match &ldquo;{searchQuery}&rdquo;.
            </p>
          ) : (
            <div className="flex items-stretch gap-4 overflow-x-auto pb-2 hide-scrollbar">
              {filteredRecommended.map((tour) => (
                <RecommendedEventCard
                  key={tour.id}
                  event={tour}
                  isFavorite={favoriteIds.includes(tour.id)}
                  onToggleFavorite={handleToggleFavorite}
                  onSelect={handleTourSelect}
                />
              ))}
            </div>
          )}
        </section>

        {/* Upcoming tours */}
        <section
          aria-labelledby="tourist-upcoming-heading"
          className="flex flex-col gap-4"
        >
          <div className="flex items-center justify-between">
            <h2
              id="tourist-upcoming-heading"
              className="text-black text-base font-medium font-['Poppins']"
            >
              Upcoming tours
            </h2>
            <button
              type="button"
              onClick={() => navigate(`${TOURIST_BASE_PATH}/explore`)}
              className="inline-flex items-center gap-1 text-black text-sm font-normal font-['Poppins'] hover:opacity-75 transition-opacity"
            >
              <span>See all</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {filteredUpcoming.length === 0 ? (
            <p className="py-6 text-center text-sm text-neutral-500 font-['Poppins']">
              No upcoming tours match &ldquo;{searchQuery}&rdquo;.
            </p>
          ) : (
            <div className="flex flex-col gap-4">
              {filteredUpcoming.map((tour) => (
                <UpcomingEventRowCard
                  key={tour.id}
                  event={tour}
                  onSelect={handleTourSelect}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <BottomNavBar items={TOURIST_NAV_ITEMS} />
    </div>
  );
};

export default TouristDashboard;
