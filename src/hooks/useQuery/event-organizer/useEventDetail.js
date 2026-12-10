import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios";
import { ENDPOINTS } from "@/hooks/endpoints";

export const eventDetailQueryKey = (eventId) => ["events", String(eventId)];

const fetchEventDetail = async (eventId) => {
  const res = await axiosInstance.get(
    ENDPOINTS.EVENTS_ORGANIZER.EVENT_DETAIL(eventId)
  );
  return res.data;
};

// GET /v1/event/{event_id}/ — retrieves a single event to prefill edit forms.
export const useEventDetail = (eventId) => {
  return useQuery({
    queryKey: eventDetailQueryKey(eventId),
    queryFn: () => fetchEventDetail(eventId),
    enabled: Boolean(eventId),
  });
};

export default useEventDetail;
