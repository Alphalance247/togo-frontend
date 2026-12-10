import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { BottomNavBar } from "@/pages/admin/dashboard/components/common";
import {
  PASSENGER_BASE_PATH,
  PASSENGER_NAV_ITEMS,
} from "@/pages/admin/dashboard/passenger/navItems";

// Tourist mobile dashboard — placeholder until the UI is built.
const TouristDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      <main className="mx-auto w-full max-w-[480px] px-4 pt-6 pb-36 flex flex-col gap-6">
        <header className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate(PASSENGER_BASE_PATH)}
            aria-label="Back to Passenger Home"
            className="size-10 rounded-[10px] border border-zinc-300 bg-white flex items-center justify-center hover:bg-zinc-50 transition"
          >
            <ChevronLeft className="size-5 text-zinc-800" />
          </button>
          <h1 className="text-neutral-900 text-lg font-semibold font-['Poppins']">
            Tourist Dashboard
          </h1>
        </header>

        <div className="flex flex-1 flex-col items-center justify-center rounded-[20px] bg-zinc-50 border border-zinc-100 p-8 text-center mt-6">
          <p className="text-neutral-900 text-base font-medium font-['Poppins']">
            Tourist Dashboard
          </p>
          <p className="mt-1.5 text-neutral-500 text-sm font-['Poppins']">
            Discover and book curated tours here soon.
          </p>
        </div>
      </main>

      <BottomNavBar items={PASSENGER_NAV_ITEMS} />
    </div>
  );
};

export default TouristDashboard;
