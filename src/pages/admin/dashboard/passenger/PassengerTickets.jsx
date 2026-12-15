import { Car } from "lucide-react";
import { BottomNavBar } from "@/pages/admin/dashboard/components/common";
import { PASSENGER_NAV_ITEMS } from "./navItems";
import { PASSENGER_TICKETS_ITEMS } from "./passengerData";

const PassengerTickets = () => {
  return (
    <div className="min-h-screen bg-white">
      <main className="mx-auto w-full max-w-[480px] px-5 pt-6 pb-36 flex flex-col gap-5">
        <header>
          <h1 className="text-neutral-900 text-xl font-bold font-['Poppins'] leading-6">
            Tickets
          </h1>
        </header>

        {PASSENGER_TICKETS_ITEMS.length === 0 ? (
          <p className="py-12 text-center text-neutral-500 text-sm font-['Poppins']">
            You have no tickets yet.
          </p>
        ) : (
          <section aria-label="Ride tickets" className="flex flex-col gap-4">
            {PASSENGER_TICKETS_ITEMS.map((ticket) => (
              <article
                key={ticket.id}
                className="w-full rounded-[12px] bg-zinc-100/90 p-4 flex flex-col gap-3.5"
              >
                {/* Vehicle & Price */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="text-stone-900 text-sm font-bold font-['Poppins'] leading-4">
                      {ticket.vehicleType}
                    </span>
                    <span className="px-2 py-0.5 rounded-[5px] bg-yellow-100 text-stone-900 text-[10px] font-semibold font-['Poppins'] leading-4">
                      {ticket.plateNumber}
                    </span>
                  </div>
                  <span className="text-neutral-900 text-sm font-bold font-['Poppins'] leading-4 whitespace-nowrap">
                    {ticket.price}
                  </span>
                </div>

                {/* Departure -> Car Icon -> Arrival Timeline */}
                <div className="flex items-center gap-3">
                  <span className="text-stone-900 text-xs font-normal font-['Poppins'] leading-4 whitespace-nowrap">
                    {ticket.departureTime}
                  </span>

                  <div className="relative flex-1 flex items-center">
                    <span className="size-1.5 rounded-full bg-neutral-400 shrink-0" />
                    <div className="flex-1 border-t border-dashed border-neutral-400" />
                    <span className="mx-1 size-6 rounded-full bg-yellow-400 flex items-center justify-center shrink-0">
                      <Car
                        aria-hidden="true"
                        className="size-3.5 text-zinc-900"
                        strokeWidth={2}
                      />
                    </span>
                    <div className="flex-1 border-t border-dashed border-neutral-400" />
                    <span className="size-1.5 rounded-full bg-neutral-400 shrink-0" />
                  </div>

                  <span className="text-stone-900 text-xs font-normal font-['Poppins'] leading-4 whitespace-nowrap text-right">
                    {ticket.arrivalTime}
                  </span>
                </div>

                {/* Origin, Duration & Destination */}
                <div className="grid grid-cols-3 items-center gap-2">
                  <span className="text-stone-900 text-sm font-normal font-['Poppins'] leading-4 truncate">
                    {ticket.origin}
                  </span>
                  <span className="text-neutral-400 text-[10px] font-normal font-['Poppins'] leading-4 text-center">
                    {ticket.duration}
                  </span>
                  <span className="text-stone-900 text-sm font-normal font-['Poppins'] leading-4 text-right truncate">
                    {ticket.destination}
                  </span>
                </div>
              </article>
            ))}
          </section>
        )}
      </main>

      <BottomNavBar items={PASSENGER_NAV_ITEMS} />
    </div>
  );
};

export default PassengerTickets;
