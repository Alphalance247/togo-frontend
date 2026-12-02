import { useMemo, useState } from "react";
import { ChevronRight } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { newNotification } from "@/reducers/notificationReducer";
import {
  BottomNavBar,
  SearchLocationHeader,
} from "@/pages/admin/dashboard/components/common";
import {
  FEATURED_ATTENDEE_EVENTS,
  RECOMMENDED_ATTENDEE_EVENTS,
  UPCOMING_ATTENDEE_EVENTS,
} from "./attendeesData";
import FeaturedEventBanner from "./components/FeaturedEventBanner";
import RecommendedEventCard from "./components/RecommendedEventCard";
import UpcomingEventRowCard from "./components/UpcomingEventRowCard";
import {
  EVENT_ATTENDEE_BASE_PATH,
  EVENT_ATTENDEE_NAV_ITEMS,
} from "./navItems";

const LOCATIONS = ["Lagos", "Abuja", "Port Harcourt"];

function EventAttendeesDashboard() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user);

  const [locationIndex, setLocationIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [favoriteIds, setFavoriteIds] = useState([]);

  const selectedLocation = LOCATIONS[locationIndex];

  const handleCycleLocation = () => {
    setLocationIndex((prev) => (prev + 1) % LOCATIONS.length);
  };

  const handleToggleFavorite = (eventId) => {
    setFavoriteIds((prev) =>
      prev.includes(eventId)
        ? prev.filter((id) => id !== eventId)
        : [...prev, eventId]
    );
  };

  const handleEventSelect = (event) => {
    navigate(`${EVENT_ATTENDEE_BASE_PATH}/events/${event.id}`);
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredRecommended = useMemo(() => {
    if (!normalizedQuery) return RECOMMENDED_ATTENDEE_EVENTS;
    return RECOMMENDED_ATTENDEE_EVENTS.filter(
      (item) =>
        item.title.toLowerCase().includes(normalizedQuery) ||
        item.category.toLowerCase().includes(normalizedQuery) ||
        item.location.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredUpcoming = useMemo(() => {
    if (!normalizedQuery) return UPCOMING_ATTENDEE_EVENTS;
    return UPCOMING_ATTENDEE_EVENTS.filter(
      (item) =>
        item.title.toLowerCase().includes(normalizedQuery) ||
        item.category.toLowerCase().includes(normalizedQuery) ||
        item.location.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  return (
    <div className="min-h-dvh bg-white flex flex-col">
      <main className="mx-auto w-full max-w-[480px] px-4 pt-5 pb-32 flex-1 flex flex-col gap-5">
        <SearchLocationHeader
          avatarSrc={user?.user_picture}
          selectedLocation={selectedLocation}
          onLocationClick={handleCycleLocation}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onFilterClick={() =>
            dispatch(
              newNotification({
                message: "Filters",
                extraMessage: "Event filters coming soon.",
                type: "info",
              })
            )
          }
        />

        <FeaturedEventBanner
          slides={FEATURED_ATTENDEE_EVENTS}
          activeIndex={featuredIndex}
          onSelectSlide={setFeaturedIndex}
          onExplore={handleEventSelect}
        />

        {/* Recommended for you */}
        <section aria-labelledby="recommended-heading" className="flex flex-col gap-3">
          <h2
            id="recommended-heading"
            className="text-black text-base font-medium font-poppins"
          >
            Recommended for you
          </h2>

          {filteredRecommended.length === 0 ? (
            <p className="py-4 text-sm text-neutral-500 font-poppins">
              No recommended events match &ldquo;{searchQuery}&rdquo;.
            </p>
          ) : (
            <div className="flex items-stretch gap-4 overflow-x-auto pb-2 hide-scrollbar">
              {filteredRecommended.map((event) => (
                <RecommendedEventCard
                  key={event.id}
                  event={event}
                  isFavorite={favoriteIds.includes(event.id)}
                  onToggleFavorite={handleToggleFavorite}
                  onSelect={handleEventSelect}
                />
              ))}
            </div>
          )}
        </section>

        {/* Upcoming events */}
        <section aria-labelledby="attendee-upcoming-heading" className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2
              id="attendee-upcoming-heading"
              className="text-black text-base font-medium font-poppins"
            >
              Upcoming events
            </h2>
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="inline-flex items-center gap-1 text-black text-sm font-normal font-poppins hover:opacity-75 transition-opacity"
            >
              <span>See all</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {filteredUpcoming.length === 0 ? (
            <p className="py-6 text-center text-sm text-neutral-500 font-poppins">
              No upcoming events match &ldquo;{searchQuery}&rdquo;.
            </p>
          ) : (
            <div className="flex flex-col gap-4">
              {filteredUpcoming.map((event) => (
                <UpcomingEventRowCard
                  key={event.id}
                  event={event}
                  onSelect={handleEventSelect}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <BottomNavBar items={EVENT_ATTENDEE_NAV_ITEMS} />
    </div>
  );
}

export default EventAttendeesDashboard;
