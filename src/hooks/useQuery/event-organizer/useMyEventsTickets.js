import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios";
import { ENDPOINTS } from "@/hooks/endpoints";

export const TICKET_STATUS = Object.freeze({
  ACTIVE: "active",
  USED: "used",
});

export const MY_EVENTS_TICKETS_QUERY_KEY = (status = TICKET_STATUS.ACTIVE) => [
  "my-events-tickets",
  status,
];

/**
 * Response: an array of tickets:
 *   [{ id, code, event_id, event_name, event_location, event_starts_at,
 *      event_banner, ticket_option, price, used_at, created_at }]
 */
const fetchMyEventsTickets = async (status = TICKET_STATUS.ACTIVE) => {
  const res = await axiosInstance.get(
    ENDPOINTS.EVENTS_ORGANIZER.MY_EVENTS_TICKETS,
    {
      params: { status },
    }
  );
  if (Array.isArray(res.data)) return res.data;
  if (Array.isArray(res.data?.results)) return res.data.results;
  if (Array.isArray(res.data?.data)) return res.data.data;
  return [];
};

// GET /v1/my-events-tickets/?status=active|used — organiser's event tickets.
export const useMyEventsTickets = (status = TICKET_STATUS.ACTIVE) => {
  return useQuery({
    queryKey: MY_EVENTS_TICKETS_QUERY_KEY(status),
    queryFn: () => fetchMyEventsTickets(status),
  });
};

export default useMyEventsTickets;
