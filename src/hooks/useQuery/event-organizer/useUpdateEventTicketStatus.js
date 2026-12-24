import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios";
import { ENDPOINTS } from "@/hooks/endpoints";
import { eventBookingDetailQueryKey } from "./useEventBookingDetail";

const updateEventTicketStatus = async ({ ticketId, status }) => {
  const res = await axiosInstance.patch(
    ENDPOINTS.EVENTS_ORGANIZER.UPDATE_TICKET_STATUS(ticketId),
    { status }
  );
  return res.data;
};

// PATCH /v1/organiser/event-tickets/{ticket_id}/ — transitions a ticket
// between "active" (default) and "used".
export const useUpdateEventTicketStatus = (bookingId) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateEventTicketStatus,
    onSuccess: (updatedTicket) => {
      if (bookingId && updatedTicket?.id) {
        queryClient.setQueryData(
          eventBookingDetailQueryKey(bookingId),
          (prev) => {
            if (!prev || !Array.isArray(prev.tickets)) return prev;
            return {
              ...prev,
              tickets: prev.tickets.map((t) =>
                t.id === updatedTicket.id ? { ...t, ...updatedTicket } : t
              ),
            };
          }
        );
      }
      if (bookingId) {
        queryClient.invalidateQueries({
          queryKey: eventBookingDetailQueryKey(bookingId),
        });
      }
    },
  });
};

export default useUpdateEventTicketStatus;
