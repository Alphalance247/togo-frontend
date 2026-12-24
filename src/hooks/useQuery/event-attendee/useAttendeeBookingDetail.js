import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios";
import { ENDPOINTS } from "@/hooks/endpoints";

export const attendeeBookingDetailQueryKey = (bookingId) => [
  "event-attendee",
  "bookings",
  String(bookingId),
];

const fetchAttendeeBookingDetail = async (bookingId) => {
  const res = await axiosInstance.get(
    ENDPOINTS.EVENTS_ATTENDEE.BOOKING_DETAIL(bookingId)
  );
  return res.data;
};

// GET /v1/events-bookings/{booking_id}/ — full booking details & issued tickets.
export const useAttendeeBookingDetail = (bookingId) => {
  return useQuery({
    queryKey: attendeeBookingDetailQueryKey(bookingId),
    queryFn: () => fetchAttendeeBookingDetail(bookingId),
    enabled: Boolean(bookingId),
  });
};

export default useAttendeeBookingDetail;
