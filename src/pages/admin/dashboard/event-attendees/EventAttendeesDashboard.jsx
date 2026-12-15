import { useMemo, useState } from "react";
import { CalendarDays, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { useAuth } from "@/hooks/useAuth";
import { usePublicEvents } from "@/hooks/useQuery/event-attendee/usePublicEvents";
import { getApiErrorMessage } from "@/lib/api-error";
import {
  BottomNavBar,
  SearchLocationHeader,
} from "@/pages/admin/dashboard/components/common";
import FeaturedEventBanner from "./components/FeaturedEventBanner";
import RecommendedEventCard from "./components/RecommendedEventCard";
import UpcomingEventRowCard from "./components/UpcomingEventRowCard";
import { mapApiEventToAttendeeCard } from "./eventMapper";
import {
  EVENT_ATTENDEE_BASE_PATH,
  EVENT_ATTENDEE_NAV_ITEMS,
} from "./navItems";

const LOCATIONS = ["All Locations", "Lagos", "Abuja", "Port Harcourt"];

function EventAttendeesDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const {
    data: rawEvents = [],
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = usePublicEvents();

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
    navigate(`${EVENT_ATTENDEE_BASE_PATH}/events/${event.id}`, {
      state: { event: event.raw || event },
    });
  };

  const allEvents = useMemo(
    () => rawEvents.map(mapApiEventToAttendeeCard),
    [rawEvents]
  );

  const activeEvents = useMemo(() => {
    const nonEnded = allEvents.filter((item) => !item.isEnded);
    const list = nonEnded.length > 0 ? nonEnded : allEvents;
    return [...list].sort((a, b) => a.startsAtMs - b.startsAtMs);
  }, [allEvents]);

  const featuredSlides = useMemo(
    () => activeEvents.slice(0, 3),
    [activeEvents]
  );

  const safeFeaturedIndex =
    featuredSlides.length > 0 ? featuredIndex % featuredSlides.length : 0;

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const normalizedLocation =
    selectedLocation === "All Locations" ? "" : selectedLocation.toLowerCase();

  const matchesFilters = (item) => {
    if (
      normalizedLocation &&
      !item.location.toLowerCase().includes(normalizedLocation) &&
      !item.detailLocation.toLowerCase().includes(normalizedLocation)
    ) {
      return false;
    }
    if (!normalizedQuery) return true;
    return (
      item.title.toLowerCase().includes(normalizedQuery) ||
      item.category.toLowerCase().includes(normalizedQuery) ||
      item.location.toLowerCase().includes(normalizedQuery)
    );
  };

  const filteredRecommended = useMemo(
    () => activeEvents.filter(matchesFilters),
    [activeEvents, normalizedQuery, normalizedLocation]
  );

  const filteredUpcoming = useMemo(
    () => activeEvents.filter(matchesFilters),
    [activeEvents, normalizedQuery, normalizedLocation]
  );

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
            navigate(`${EVENT_ATTENDEE_BASE_PATH}/explore`)
          }
        />

        {isLoading ? (
          <div className="flex flex-col gap-5 animate-pulse" aria-busy="true">
            <div className="h-44 w-full rounded-[16px] bg-zinc-200" />
            <div className="h-5 w-40 rounded bg-zinc-200" />
            <div className="flex gap-4 overflow-hidden">
              <div className="h-52 w-56 shrink-0 rounded-[14px] bg-zinc-200" />
              <div className="h-52 w-56 shrink-0 rounded-[14px] bg-zinc-200" />
            </div>
            <div className="h-5 w-36 rounded bg-zinc-200" />
            {[0, 1, 2].map((idx) => (
              <div key={idx} className="h-24 w-full rounded-xl bg-zinc-100" />
            ))}
          </div>
        ) : isError ? (
          <ErrorState
            title="Couldn't load events"
            description={getApiErrorMessage(error)}
            onRetry={refetch}
            isRetrying={isFetching}
          />
        ) : allEvents.length === 0 ? (
          <EmptyState
            icon={CalendarDays}
            title="No events available yet"
            description="Check back soon for upcoming concerts, conferences, and workshops."
          />
        ) : (
          <>
            {featuredSlides.length > 0 && (
              <FeaturedEventBanner
                slides={featuredSlides}
                activeIndex={safeFeaturedIndex}
                onSelectSlide={setFeaturedIndex}
                onExplore={handleEventSelect}
              />
            )}

            {/* Recommended for you */}
            <section
              aria-labelledby="recommended-heading"
              className="flex flex-col gap-3"
            >
              <h2
                id="recommended-heading"
                className="text-black text-base font-medium font-poppins"
              >
                Recommended for you
              </h2>

              {filteredRecommended.length === 0 ? (
                <p className="py-4 text-sm text-neutral-500 font-poppins">
                  No recommended events match your filter.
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
            <section
              aria-labelledby="attendee-upcoming-heading"
              className="flex flex-col gap-4"
            >
              <div className="flex items-center justify-between">
                <h2
                  id="attendee-upcoming-heading"
                  className="text-black text-base font-medium font-poppins"
                >
                  Upcoming events
                </h2>
                <button
                  type="button"
                  onClick={() => navigate(`${EVENT_ATTENDEE_BASE_PATH}/explore`)}
                  className="inline-flex items-center gap-1 text-black text-sm font-normal font-poppins hover:opacity-75 transition-opacity"
                >
                  <span>See all</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {filteredUpcoming.length === 0 ? (
                <p className="py-6 text-center text-sm text-neutral-500 font-poppins">
                  No upcoming events match your filter.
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
          </>
        )}
      </main>

      <BottomNavBar items={EVENT_ATTENDEE_NAV_ITEMS} />
    </div>
  );
}

export default EventAttendeesDashboard;
