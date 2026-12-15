import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios";
import { ENDPOINTS } from "@/hooks/endpoints";

export const eventDetailQueryKey = (eventId) => [
  "events",
  "organiser",
  String(eventId),
];

const fetchEventDetail = async (eventId) => {
  const res = await axiosInstance.get(
    ENDPOINTS.EVENTS_ORGANIZER.EVENT_DETAIL(eventId)
  );
  return res.data;
};

// GET /v1/organiser/events/{event_id}/ — retrieves a single organiser event.
export const useEventDetail = (eventId) => {
  return useQuery({
    queryKey: eventDetailQueryKey(eventId),
    queryFn: () => fetchEventDetail(eventId),
    enabled: Boolean(eventId),
  });
};

export default useEventDetail;
