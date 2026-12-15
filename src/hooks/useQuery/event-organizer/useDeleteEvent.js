import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios";
import { ENDPOINTS } from "@/hooks/endpoints";
import { EVENTS_QUERY_KEY } from "./useEvents";
import { eventDetailQueryKey } from "./useEventDetail";

const deleteEvent = async (eventId) => {
  const res = await axiosInstance.delete(
    ENDPOINTS.EVENTS_ORGANIZER.DELETE_EVENT(eventId),
  );
  return res.data;
};

// DELETE /v1/event/{event_id}/ — permanently deletes an organiser's event.
export const useDeleteEvent = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteEvent,
    onSuccess: (_data, eventId) => {
      queryClient.invalidateQueries({ queryKey: EVENTS_QUERY_KEY });
      if (eventId) {
        queryClient.removeQueries({ queryKey: eventDetailQueryKey(eventId) });
      }
    },
  });
};

export default useDeleteEvent;
