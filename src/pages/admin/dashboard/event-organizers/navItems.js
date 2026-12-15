import { CalendarDays, House, Settings, Ticket, Wallet } from "lucide-react";

export const EVENT_ORGANIZER_BASE_PATH = "/admin/dashboard/event-organizers";

// Only "Home" has a page so far; the other tabs are placeholders for upcoming screens.
export const EVENT_ORGANIZER_NAV_ITEMS = [
  { label: "Home", to: EVENT_ORGANIZER_BASE_PATH, icon: House, end: true },
  { label: "Events", to: `${EVENT_ORGANIZER_BASE_PATH}/events`, icon: CalendarDays },
  { label: "Ticket", to: `${EVENT_ORGANIZER_BASE_PATH}/tickets`, icon: Ticket },
  { label: "Wallet", to: `${EVENT_ORGANIZER_BASE_PATH}/settings/settlement`, icon: Wallet },
  { label: "Settings", to: `${EVENT_ORGANIZER_BASE_PATH}/settings`, icon: Settings },
];
