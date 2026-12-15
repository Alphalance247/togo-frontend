import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios";
import { ENDPOINTS } from "@/hooks/endpoints";
import { EVENTS_QUERY_KEY } from "./useEvents";

/**
 * Ensures `HH:MM` from TimePicker becomes `HH:MM:SS` (e.g. "10:00" -> "10:00:00").
 */
const normalizeEventTime = (time) => {
  const value = String(time || "").trim();
  if (!value) return "";
  if (/^\d{2}:\d{2}:\d{2}$/.test(value)) return value;
  if (/^\d{2}:\d{2}$/.test(value)) return `${value}:00`;
  return value;
};

/**
 * Formats ticket price to a 2-decimal string (e.g. 25000 -> "25000.00").
 */
const formatTicketPrice = (rawPrice) => {
  const cleaned = String(rawPrice ?? "")
    .replace(/,/g, "")
    .trim();
  const num = Number(cleaned);
  return Number.isFinite(num) ? num.toFixed(2) : cleaned;
};

/**
 * Verifies the server actually created an event rather than silently
 * following a 301 redirect to a GET list (which returns 200 with an array).
 */
const assertEventCreated = (res) => {
  const isOkStatus = res?.status === 201 || res?.status === 200;
  const data = res?.data;
  const isEventObject =
    data !== null &&
    typeof data === "object" &&
    !Array.isArray(data) &&
    Boolean(data.id || data.data?.id || data.name);

  if (!isOkStatus || !isEventObject) {
    throw new Error(
      "Event creation could not be confirmed by the server. Please try again.",
    );
  }

  return data;
};

/**
 * Payload:
 *   {
 *     name, category, email, phone_no, location, venue_address,
 *     estimated_attendees (number), event_date ("YYYY-MM-DD"),
 *     event_time ("HH:MM:SS"), event_days (["mon", "tue", ...]),
 *     description, banner (File, optional),
 *     ticket_options: [{ name, price ("25000.00") }]
 *   }
 */
const createEvent = async ({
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

    const res = await axiosInstance.post(
      ENDPOINTS.EVENTS_ORGANIZER.CREATE_EVENT,
      formData,
    );
    return assertEventCreated(res);
  }

  const res = await axiosInstance.post(
    ENDPOINTS.EVENTS_ORGANIZER.CREATE_EVENT,
    {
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
    },
  );
  return assertEventCreated(res);
};

// POST /v1/organizer/events — creates a new event for the logged-in organiser.
export const useCreateEvent = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createEvent,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: EVENTS_QUERY_KEY });
    },
  });
};

export default useCreateEvent;
