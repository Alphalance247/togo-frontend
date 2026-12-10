import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { PASSENGER_TRIPS_ITEMS } from "./passengerData";

const STATUS_STYLES = {
  Active: "bg-yellow-100 text-amber-700",
  Completed: "bg-emerald-100 text-emerald-700",
  Cancelled: "bg-red-100 text-red-600",
};

const PassengerTrips = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      <main className="mx-auto w-full max-w-[480px] px-5 pt-6 pb-12 flex flex-col gap-6">
        {/* Back Header */}
        <header className="flex items-center gap-3.5">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Back"
            className="size-10 rounded-[10px] border border-zinc-300 bg-white flex items-center justify-center hover:bg-zinc-50 active:scale-95 transition"
          >
            <ChevronLeft className="size-5 text-zinc-800" />
          </button>
          <h1 className="text-neutral-900 text-base font-semibold font-['Poppins']">
            Trips
          </h1>
        </header>

        {/* Trips List */}
        {PASSENGER_TRIPS_ITEMS.length === 0 ? (
          <p className="py-12 text-center text-neutral-500 text-sm font-['Poppins']">
            You have no trips yet.
          </p>
        ) : (
          <section aria-label="Trips list" className="flex flex-col gap-3.5">
            {PASSENGER_TRIPS_ITEMS.map((trip) => {
              const isActive = trip.status === "Active";
              return (
                <article
                  key={trip.id}
                  className={cn(
                    "flex items-center justify-between gap-3 rounded-[14px] bg-zinc-100/90 px-4 py-3.5",
                    isActive && "border border-stone-900"
                  )}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="size-11 shrink-0 rounded-full overflow-hidden bg-rose-200">
                      <img
                        src={trip.avatar}
                        alt={trip.driverName}
                        className="size-full object-cover"
                      />
                    </div>
                    <div className="flex flex-col gap-0.5 min-w-0">
                      <h2 className="text-stone-900 text-xs font-semibold font-['Poppins'] leading-4 truncate">
                        {trip.driverName}
                      </h2>
                      <p className="text-neutral-400 text-xs font-normal font-['Poppins'] leading-4 truncate">
                        {trip.route}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-1.5 shrink-0">
                    <span
                      className={cn(
                        "px-2.5 py-0.5 rounded-[6px] text-[10px] font-medium font-['Poppins'] leading-4",
                        STATUS_STYLES[trip.status] || "bg-zinc-200 text-zinc-700"
                      )}
                    >
                      {trip.status}
                    </span>
                    <span className="text-neutral-900 text-xs font-bold font-['Poppins'] leading-4 whitespace-nowrap">
                      {trip.price}
                    </span>
                  </div>
                </article>
              );
            })}
          </section>
        )}
      </main>
    </div>
  );
};

export default PassengerTrips;
