import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios";
import { ENDPOINTS } from "@/hooks/endpoints";

export const ATTENDEE_BOOKINGS_QUERY_KEY = ["event-attendee", "bookings"];

const fetchAttendeeBookings = async () => {
  const res = await axiosInstance.get(ENDPOINTS.EVENTS_ATTENDEE.LIST_BOOKINGS);
  const data = res.data;
  if (Array.isArray(data)) {
    return { count: data.length, next: null, previous: null, results: data };
  }
  return {
    count:
      data?.count ?? (Array.isArray(data?.results) ? data.results.length : 0),
    next: data?.next ?? null,
    previous: data?.previous ?? null,
    results: Array.isArray(data?.results) ? data.results : [],
  };
};

// GET /v1/events-attendee/bookings/ — list of bookings made by the current attendee.
export const useAttendeeBookings = () => {
  return useQuery({
    queryKey: ATTENDEE_BOOKINGS_QUERY_KEY,
    queryFn: fetchAttendeeBookings,
  });
};

export default useAttendeeBookings;
