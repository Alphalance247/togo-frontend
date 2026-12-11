import { Heart, House, Map, Settings } from "lucide-react";

export const TOURIST_BASE_PATH = "/admin/dashboard/tourists";

export const TOURIST_NAV_ITEMS = [
  { label: "Home", to: TOURIST_BASE_PATH, icon: House, end: true },
  { label: "Explore", to: `${TOURIST_BASE_PATH}/explore`, icon: Map },
  { label: "Bookings", to: `${TOURIST_BASE_PATH}/bookings`, icon: Heart },
  { label: "Settings", to: `${TOURIST_BASE_PATH}/settings`, icon: Settings },
];
