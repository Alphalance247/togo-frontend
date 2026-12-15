import { useMemo, useState } from "react";
import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { BottomNavBar } from "@/pages/admin/dashboard/components/common";
import UpcomingEventRowCard from "@/pages/admin/dashboard/event-attendees/components/UpcomingEventRowCard";
import { TOURIST_BASE_PATH, TOURIST_NAV_ITEMS } from "./navItems";
import { EXPLORE_TOURS, TOUR_EXPLORE_TABS } from "./touristsData";

function TouristExplore() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState("eco");

  const filteredTours = useMemo(
    () => EXPLORE_TOURS.filter((tour) => tour.filterGroup === activeFilter),
    [activeFilter]
  );

  const handleTourSelect = (tour) => {
    navigate(`${TOURIST_BASE_PATH}/tours/${tour.id}`, {
      state: { tour },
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
            Explore
          </h1>
        </header>

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Tour categories"
          className="mt-6 flex items-center gap-2 overflow-x-auto pb-1 hide-scrollbar"
        >
          {TOUR_EXPLORE_TABS.map((tab) => {
            const isSelected = activeFilter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(tab.key)}
                className={cn(
                  "px-3 py-1 rounded-2xl text-sm font-normal font-['Poppins'] whitespace-nowrap inline-flex items-center gap-1.5 shrink-0 transition-colors",
                  isSelected
                    ? "bg-gold-500 text-stone-900 font-medium"
                    : "bg-white text-slate-700 hover:bg-gray-100"
                )}
              >
                <span>{tab.label}</span>
                {tab.count !== undefined && (
                  <span className="px-1.5 bg-gray-100 rounded-[3px] text-slate-700 text-xs font-normal">
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Tour Cards */}
        <section aria-label="Explore tours" className="mt-5 flex flex-col gap-4">
          {filteredTours.length === 0 ? (
            <p className="py-10 text-center text-sm text-neutral-500 font-['Poppins']">
              No tours available in this category yet.
            </p>
          ) : (
            filteredTours.map((tour) => (
              <UpcomingEventRowCard
                key={tour.id}
                event={tour}
                onSelect={handleTourSelect}
              />
            ))
          )}
        </section>
      </main>

      <BottomNavBar items={TOURIST_NAV_ITEMS} />
    </div>
  );
}

export default TouristExplore;
