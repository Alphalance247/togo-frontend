import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { BottomNavBar } from "@/pages/admin/dashboard/components/common";
import UpcomingEventRowCard from "@/pages/admin/dashboard/event-attendees/components/UpcomingEventRowCard";
import { TOURIST_BASE_PATH, TOURIST_NAV_ITEMS } from "./navItems";
import { SAVED_TOURS } from "./touristsData";

function TouristSaved() {
  const navigate = useNavigate();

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
            Saved tours
          </h1>
        </header>

        {/* Saved Tour Cards */}
        <section aria-label="Saved tours" className="mt-6 flex flex-col gap-4">
          {SAVED_TOURS.length === 0 ? (
            <p className="py-12 text-center text-sm text-neutral-500 font-['Poppins']">
              You have no saved tours yet.
            </p>
          ) : (
            SAVED_TOURS.map((tour) => (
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

export default TouristSaved;
