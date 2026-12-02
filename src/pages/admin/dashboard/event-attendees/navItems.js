import { Heart, House, Map, Settings } from "lucide-react";

export const EVENT_ATTENDEE_BASE_PATH = "/admin/dashboard/event-attendees";

export const EVENT_ATTENDEE_NAV_ITEMS = [
  { label: "Home", to: EVENT_ATTENDEE_BASE_PATH, icon: House, end: true },
  { label: "Explore", to: `${EVENT_ATTENDEE_BASE_PATH}/explore`, icon: Map },
  { label: "Bookings", to: `${EVENT_ATTENDEE_BASE_PATH}/bookings`, icon: Heart },
  { label: "Settings", to: `${EVENT_ATTENDEE_BASE_PATH}/settings`, icon: Settings },
];
