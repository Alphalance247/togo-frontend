import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios";
import { ENDPOINTS } from "@/hooks/endpoints";

export const EVENTS_QUERY_KEY = ["events"];

/**
 * Response: an array of events:
 *   [{ id, name, category, email, phone_no, location, venue_address,
 *      estimated_attendees, banner, starts_at, ends_at, duration_minutes,
 *      event_days: ["mon", ...], description,
 *      ticket_options: [{ id, name, price, position }],
 *      starting_price, attendee_count, created_at, updated_at }]
 */
const fetchEvents = async () => {
  const res = await axiosInstance.get(ENDPOINTS.EVENTS_ORGANIZER.LIST_EVENTS);
  if (Array.isArray(res.data)) return res.data;
  if (Array.isArray(res.data?.results)) return res.data.results;
  if (Array.isArray(res.data?.data)) return res.data.data;
  return [];
};

// GET /v1/events — list of events.
export const useEvents = () => {
  return useQuery({
    queryKey: EVENTS_QUERY_KEY,
    queryFn: fetchEvents,
  });
};

export default useEvents;
