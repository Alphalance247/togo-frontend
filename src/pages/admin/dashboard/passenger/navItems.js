import { House, Map, Settings, Ticket } from "lucide-react";

export const PASSENGER_BASE_PATH = "/admin/dashboard/passenger";

export const PASSENGER_NAV_ITEMS = [
  { label: "Home", to: PASSENGER_BASE_PATH, icon: House, end: true },
  { label: "Order", to: `${PASSENGER_BASE_PATH}/order`, icon: Map },
  { label: "Ticket", to: `${PASSENGER_BASE_PATH}/tickets`, icon: Ticket },
  { label: "Settings", to: `${PASSENGER_BASE_PATH}/settings`, icon: Settings },
];
