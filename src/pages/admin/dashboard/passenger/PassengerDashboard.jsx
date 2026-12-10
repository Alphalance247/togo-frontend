import { Link } from "react-router-dom";
import defaultAvatar from "@assets/Frame 260.png";
import { useAuth } from "@/hooks/useAuth";
import { BottomNavBar } from "@/pages/admin/dashboard/components/common";
import RideHistoryCard from "./components/RideHistoryCard";
import ServiceBannerCard from "./components/ServiceBannerCard";
import { PASSENGER_BASE_PATH, PASSENGER_NAV_ITEMS } from "./navItems";
import { RIDE_HISTORY_ITEMS } from "./passengerData";

const SERVICE_CARDS = [
  {
    id: "ride",
    title: "Order for Ride",
    to: `${PASSENGER_BASE_PATH}/order`,
    variant: "amber",
    illustration: "ride",
  },
  {
    id: "events",
    title: "Order for Events",
    to: "/admin/dashboard/event-attendees",
    variant: "green",
    illustration: "events",
  },
  {
    id: "tour",
    title: "Get ready for tour",
    to: "/admin/dashboard/tourists",
    variant: "amber",
    illustration: "tour",
  },
];

const PassengerDashboard = () => {
  const { user } = useAuth();
  const displayName = user?.first_name || "Teju";
  const avatarSrc = user?.user_picture || defaultAvatar;

  return (
    <div className="min-h-screen bg-white">
      <main className="mx-auto w-full max-w-[480px] px-5 pt-6 pb-36 flex flex-col gap-6">
        {/* Top Greeting Header */}
        <header className="flex items-center justify-between gap-3">
          <div className="flex flex-col gap-1 min-w-0">
            <h1 className="text-neutral-900 text-xl font-bold font-['Poppins'] leading-6 truncate">
              Hello {displayName}
            </h1>
            <p className="text-black text-xs font-normal font-['Poppins'] leading-4">
              Welcome aboard
            </p>
          </div>

          <Link
            to={`${PASSENGER_BASE_PATH}/settings`}
            aria-label="Passenger profile and settings"
            className="size-11 shrink-0 rounded-full overflow-hidden bg-violet-100 ring-1 ring-black/5"
          >
            <img
              src={avatarSrc}
              alt={displayName}
              className="size-full object-cover"
            />
          </Link>
        </header>

        {/* Service Action Banners */}
        <section aria-label="Services" className="flex flex-col gap-4">
          {SERVICE_CARDS.map((card) => (
            <ServiceBannerCard
              key={card.id}
              title={card.title}
              to={card.to}
              variant={card.variant}
              illustration={card.illustration}
            />
          ))}
        </section>

        {/* Ride History */}
        <section aria-label="Ride History" className="flex flex-col gap-3 pt-1">
          <div className="flex items-center justify-between">
            <h2 className="text-black text-base font-semibold font-['Poppins'] leading-5">
              Ride History
            </h2>
            <Link
              to={`${PASSENGER_BASE_PATH}/rides`}
              className="text-neutral-500 text-sm font-normal font-['Poppins'] underline hover:text-neutral-700"
            >
              See all
            </Link>
          </div>

          {RIDE_HISTORY_ITEMS.length === 0 ? (
            <p className="py-10 text-center text-neutral-500 text-sm font-['Poppins']">
              You have no rides yet.
            </p>
          ) : (
            <div className="flex flex-col gap-3">
              {RIDE_HISTORY_ITEMS.map((ride) => (
                <RideHistoryCard key={ride.id} {...ride} />
              ))}
            </div>
          )}
        </section>
      </main>

      <BottomNavBar items={PASSENGER_NAV_ITEMS} />
    </div>
  );
};

export default PassengerDashboard;
