import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios";
import { ENDPOINTS } from "@/hooks/endpoints";

export const publicEventDetailQueryKey = (eventId) => [
  "events",
  "public",
  String(eventId),
];

const fetchPublicEventDetail = async (eventId) => {
  const res = await axiosInstance.get(
    ENDPOINTS.EVENTS_ATTENDEE.EVENT_DETAIL(eventId)
  );
  return res.data;
};

// GET /v1/events/{event_id}/ — public / attendee single event detail.
export const usePublicEventDetail = (eventId) => {
  return useQuery({
    queryKey: publicEventDetailQueryKey(eventId),
    queryFn: () => fetchPublicEventDetail(eventId),
    enabled: Boolean(eventId),
  });
};

export default usePublicEventDetail;
