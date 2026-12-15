import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios";
import { ENDPOINTS } from "@/hooks/endpoints";
import { EVENTS_QUERY_KEY } from "./useEvents";
import { eventDetailQueryKey } from "./useEventDetail";

const normalizeEventTime = (time) => {
  const value = String(time || "").trim();
  if (!value) return "";
  if (/^\d{2}:\d{2}:\d{2}$/.test(value)) return value;
  if (/^\d{2}:\d{2}$/.test(value)) return `${value}:00`;
  return value;
};

const formatTicketPrice = (rawPrice) => {
  const cleaned = String(rawPrice ?? "")
    .replace(/,/g, "")
    .trim();
  const num = Number(cleaned);
  return Number.isFinite(num) ? num.toFixed(2) : cleaned;
};

/**
 * PATCH /v1/event/{event_id}/ — updates an existing event.
 * Uses multipart/form-data when a new banner File is provided, JSON otherwise.
 */
const updateEvent = async ({
  eventId,
  name,
  category,
  email,
  phone_no,
  location,
  venue_address,
  estimated_attendees,
  event_date,
  event_time,
  event_days = [],
  description,
  banner,
  ticket_options = [],
}) => {
  const normalizedTickets = ticket_options
    .filter((t) => t?.name?.trim())
    .map((t) => ({
      name: t.name.trim(),
      price: formatTicketPrice(t.price),
    }));

  const normalizedDays = event_days.map((d) => String(d).toLowerCase());
  const normalizedTime = normalizeEventTime(event_time);
  const normalizedPhone = String(phone_no || "").replace(/\s+/g, "");
  const url = ENDPOINTS.EVENTS_ORGANIZER.UPDATE_EVENT(eventId);

  if (banner instanceof File) {
    const formData = new FormData();
    formData.append("name", name.trim());
    formData.append("category", category);
    formData.append("email", email.trim().toLowerCase());
    formData.append("phone_no", normalizedPhone);
    formData.append("location", location.trim());
    formData.append("venue_address", venue_address.trim());
    formData.append("estimated_attendees", String(Number(estimated_attendees)));
    formData.append("event_date", event_date);
    formData.append("event_time", normalizedTime);
    normalizedDays.forEach((day) => {
      formData.append("event_days", day);
    });
    formData.append("description", description.trim());
    formData.append("banner", banner);
    normalizedTickets.forEach((ticket, index) => {
      formData.append(`ticket_options[${index}]name`, ticket.name);
      formData.append(`ticket_options[${index}]price`, ticket.price);
    });

    const res = await axiosInstance.patch(url, formData);
    return res.data;
  }

  const res = await axiosInstance.patch(url, {
    name: name.trim(),
    category,
    email: email.trim().toLowerCase(),
    phone_no: normalizedPhone,
    location: location.trim(),
    venue_address: venue_address.trim(),
    estimated_attendees: Number(estimated_attendees),
    event_date,
    event_time: normalizedTime,
    event_days: normalizedDays,
    description: description.trim(),
    ticket_options: normalizedTickets,
  });
  return res.data;
};

export const useUpdateEvent = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateEvent,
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

export default useUpdateEvent;
