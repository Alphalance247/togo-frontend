import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios";
import { ENDPOINTS } from "@/hooks/endpoints";

export const eventBookingDetailQueryKey = (bookingId) => [
  "event-bookings",
  String(bookingId),
];

const fetchEventBookingDetail = async (bookingId) => {
  const res = await axiosInstance.get(
    ENDPOINTS.EVENTS_ORGANIZER.BOOKING_DETAIL(bookingId)
  );
  return res.data;
};

// GET /v1/event-bookings/{booking_id}/ — single booking & its issued tickets.
export const useEventBookingDetail = (bookingId) => {
  return useQuery({
    queryKey: eventBookingDetailQueryKey(bookingId),
    queryFn: () => fetchEventBookingDetail(bookingId),
    enabled: Boolean(bookingId),
  });
};

export default useEventBookingDetail;
