import {
  clearAuthTokens,
  getAccessToken,
  getRefreshToken,
  setAuthTokens,
} from "@/lib/cookies";

/**
 * Saves / restores / clears the logged-in session.
 *
 * - Tokens live in cookies (see src/lib/cookies.js).
 * - The user profile (no tokens) is kept in localStorage so the app knows who
 *   is logged in after a page reload.
 *   TODO: replace the stored profile with a "get my profile" API call.
 */

const USER_KEY = "togo_auth_user";

/** Accepts the login / verify response: `{ access, refresh, user }` or `{ tokens: {...}, user }`. */
export const saveSession = (data) => {
  setAuthTokens({
    access: data?.tokens?.access ?? data?.access,
    refresh: data?.tokens?.refresh ?? data?.refresh,
  });
  if (data?.user) {
    window.localStorage.setItem(USER_KEY, JSON.stringify(data.user));
  }
};

export const getStoredUser = () => {
  try {
    const raw = window.localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

/** True if there is a token we can use (or refresh with). */
export const hasSession = () => Boolean(getAccessToken() || getRefreshToken());

export const clearSession = () => {
  clearAuthTokens();
  window.localStorage.removeItem(USER_KEY);
  window.localStorage.removeItem("TogoUserData");
};
