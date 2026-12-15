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
const fetchEvents = async (params) => {
  const res = await axiosInstance.get(
    ENDPOINTS.EVENTS_ORGANIZER.LIST_EVENTS,
    params ? { params } : undefined
  );
  if (Array.isArray(res.data)) return res.data;
  if (Array.isArray(res.data?.results)) return res.data.results;
  if (Array.isArray(res.data?.data)) return res.data.data;
  return [];
};

// GET /v1/events/ — list of events (supports optional query params, e.g. { is_active: true | false }).
export const useEvents = (params) => {
  const hasParams = params && Object.keys(params).length > 0;
  return useQuery({
    queryKey: hasParams ? [...EVENTS_QUERY_KEY, params] : EVENTS_QUERY_KEY,
    queryFn: () => fetchEvents(hasParams ? params : undefined),
  });
};

export default useEvents;
