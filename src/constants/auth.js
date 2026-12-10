/**
 * Auth constants shared by the v1 auth flow (login, sign-up, route guards).
 */

// Values of `user.user_type` returned by the backend.
// event_organiser (British spelling) and tour_guide are confirmed with the backend.
// TODO: confirm passenger and rider when those flows move to v1.
export const USER_TYPES = Object.freeze({
  PASSENGER: "passenger",
  RIDER: "rider",
  EVENT_ORGANIZER: "event_organiser",
  TOUR_GUIDE: "tour_guide",
});

export const LOGIN_PATH = "/login";
export const FORGOT_PASSWORD_PATH = "/forgot-password";

// Where each user type lands after login / verification.
export const HOME_BY_USER_TYPE = Object.freeze({
  [USER_TYPES.EVENT_ORGANIZER]: "/admin/dashboard/event-organizers",
  [USER_TYPES.TOUR_GUIDE]: "/admin/dashboard/tour-guide",
  [USER_TYPES.PASSENGER]: "/admin/dashboard/passenger",
});

/** Home page for a user, or `fallback` if their type has no home yet. */
export const getHomePath = (user, fallback = "/") =>
  HOME_BY_USER_TYPE[user?.user_type] || fallback;
