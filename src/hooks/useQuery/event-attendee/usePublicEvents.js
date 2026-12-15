import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios";
import { ENDPOINTS } from "@/hooks/endpoints";

export const PUBLIC_EVENTS_QUERY_KEY = ["events", "public"];

const fetchPublicEvents = async (params) => {
  const res = await axiosInstance.get(
    ENDPOINTS.EVENTS_ATTENDEE.LIST_EVENTS,
    params ? { params } : undefined
  );
  if (Array.isArray(res.data)) return res.data;
  if (Array.isArray(res.data?.results)) return res.data.results;
  if (Array.isArray(res.data?.data)) return res.data.data;
  return [];
};

// GET /v1/events/ — public / passenger / attendee list of events.
export const usePublicEvents = (params) => {
  const hasParams = params && Object.keys(params).length > 0;
  return useQuery({
    queryKey: hasParams
      ? [...PUBLIC_EVENTS_QUERY_KEY, params]
      : PUBLIC_EVENTS_QUERY_KEY,
    queryFn: () => fetchPublicEvents(hasParams ? params : undefined),
  });
};

export default usePublicEvents;
