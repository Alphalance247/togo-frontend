import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios";
import { ENDPOINTS } from "@/hooks/endpoints";
import { eventDetailQueryKey } from "@/hooks/useQuery/event-organizer/useEventDetail";
import { EVENTS_QUERY_KEY } from "@/hooks/useQuery/event-organizer/useEvents";

/**
 * POST /v1/events/{event_id}/bookings/ — books one or more tickets for an event.
 * Payload: { ticket_option_id, quantity }
 */
const bookEventTicket = async ({ eventId, ticketOptionId, quantity }) => {
  const res = await axiosInstance.post(
    ENDPOINTS.EVENTS_ATTENDEE.BOOK_EVENT(eventId),
    {
      ticket_option_id: ticketOptionId,
      quantity: Number(quantity),
    }
  );
  return res.data;
};

export const useBookEventTicket = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: bookEventTicket,
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: EVENTS_QUERY_KEY });
      if (variables?.eventId) {
        queryClient.invalidateQueries({
          queryKey: eventDetailQueryKey(variables.eventId),
        });
      }
    },
  });
};

export default useBookEventTicket;
