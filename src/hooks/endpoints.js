/**
 * All API endpoint paths in one place, grouped by feature.
 * Paths are relative to `environment.baseUrl` (see src/env/env.local.js).
 *
 * For paths with an ID, use a function:
 *   DETAIL: (id) => `/v1/events/${id}/`
 */

export const ENDPOINTS = Object.freeze({
  AUTH: {
    REGISTER: "/v1/auth/register/",
    VERIFY_REGISTRATION: "/v1/auth/verify-registration/",
    LOGIN: "/v1/auth/sign-in/",
    LOGOUT: "/v1/auth/logout/",
    RESEND_REGISTRATION_OTP: "/v1/auth/resend-registration-otp/",
    // Forgot password: request OTP -> verify OTP -> set new password
    PASSWORD_SETUP_REQUEST: "/v1/auth/password-setup/request/",
    PASSWORD_SETUP_VERIFY: "/v1/auth/password-setup/verify/",
    PASSWORD_SETUP_CONFIRM: "/v1/auth/password-setup/confirm/",
    REFRESH_TOKEN: "/v1/auth/refresh/",
  },

  EVENTS_ORGANIZER: {
    CREATE_EVENT: "/v1/organiser/events/", // POST
    LIST_EVENTS: "/v1/organiser/events/", // GET
    EVENT_DETAIL: (eventId) => `/v1/organiser/events/${eventId}/`, // GET
    UPDATE_EVENT: (eventId) => `/v1/organiser/events/${eventId}/`, // PATCH
    EVENT_BOOKINGS: (eventId) => `/v1/organiser/events/${eventId}/bookings/`, // GET
    BOOKING_DETAIL: (bookingId) => `/v1/event-bookings/${bookingId}/`, // GET
    UPDATE_TICKET_STATUS: (ticketId) =>
      `/v1/organiser/event-tickets/${ticketId}/`, // PATCH
    DELETE_EVENT: (eventId) => `/v1/organiser/events/${eventId}/`, // DELETE
    MY_EVENTS_TICKETS: "/v1/my-event-tickets/", // GET (?status=active|used)
  },

  EVENTS_ATTENDEE: {
    LIST_EVENTS: "/v1/events/", // GET (public / passenger / attendee events)
    EVENT_DETAIL: (eventId) => `/v1/events/${eventId}/`, // GET (public / attendee event detail)
    BOOK_EVENT: (eventId) => `/v1/events/${eventId}/bookings/`, // POST
    LIST_BOOKINGS: "/v1/event-attendee/bookings/", // GET
    BOOKING_DETAIL: (bookingId) => `/v1/event-bookings/${bookingId}/`, // GET
    PAYMENT_CALLBACK: "/v1/payments/callback/", // GET (?reference=...&trxref=...)
  },

  BANK_ACCOUNT: {
    LIST_BANKS: "/v1/banks/", // GET
    GET_ACCOUNT: "/v1/bank-account/", // GET
    SAVE_ACCOUNT: "/v1/bank-account/", // POST
    VERIFY_ACCOUNT: "/v1/bank-account/verify/", // POST
  },
});

/**
 * Endpoints that must NEVER receive the user's access token
 * (sign-up, login, OTP, password reset...). Add new public endpoints here.
 */
export const PUBLIC_ENDPOINTS = Object.freeze([
  ENDPOINTS.AUTH.REGISTER,
  ENDPOINTS.AUTH.VERIFY_REGISTRATION,
  ENDPOINTS.AUTH.LOGIN,
  ENDPOINTS.AUTH.RESEND_REGISTRATION_OTP,
  ENDPOINTS.AUTH.PASSWORD_SETUP_REQUEST,
  ENDPOINTS.AUTH.PASSWORD_SETUP_VERIFY,
  ENDPOINTS.AUTH.PASSWORD_SETUP_CONFIRM,
  ENDPOINTS.AUTH.REFRESH_TOKEN,
]);

export default ENDPOINTS;
