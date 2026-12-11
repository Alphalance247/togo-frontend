import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios";
import { ENDPOINTS } from "@/hooks/endpoints";

export const eventBookingsQueryKey = (eventId) => [
  "events",
  String(eventId),
  "bookings",
];

const fetchEventBookings = async (eventId) => {
  const res = await axiosInstance.get(
    ENDPOINTS.EVENTS_ORGANIZER.EVENT_BOOKINGS(eventId)
  );
  const data = res.data;
  if (Array.isArray(data)) {
    return { count: data.length, next: null, previous: null, results: data };
  }
  return {
    count: data?.count ?? (Array.isArray(data?.results) ? data.results.length : 0),
    next: data?.next ?? null,
    previous: data?.previous ?? null,
    results: Array.isArray(data?.results) ? data.results : [],
  };
};

// GET /v1/organizer/events/{event_id}/bookings/ — event bookings / payment history.
export const useEventBookings = (eventId) => {
  return useQuery({
    queryKey: eventBookingsQueryKey(eventId),
    queryFn: () => fetchEventBookings(eventId),
    enabled: Boolean(eventId),
  });
};

export default useEventBookings;
