/**
 * Small cookie helpers + auth token storage.
 *
 * Tokens are stored in cookies with `SameSite=Strict` (blocks cross-site
 * sending) and `Secure` on HTTPS (never sent over plain HTTP).
 *
 * NOTE: cookies set from JavaScript cannot be `HttpOnly`, so they are still
 * readable by any script on the page. The long-term, most secure setup is for
 * the backend to set the tokens itself as `HttpOnly` cookies.
 */

const ACCESS_TOKEN_KEY = "togo_access";
const REFRESH_TOKEN_KEY = "togo_refresh";
const REFRESH_TOKEN_MAX_AGE = 60 * 60 * 24 * 7; // 7 days, in seconds

export const setCookie = (name, value, { maxAge } = {}) => {
  const parts = [
    `${name}=${encodeURIComponent(value)}`,
    "path=/",
    "SameSite=Strict",
  ];
  if (maxAge) parts.push(`max-age=${maxAge}`);
  if (window.location.protocol === "https:") parts.push("Secure");

  document.cookie = parts.join("; ");
};

export const getCookie = (name) => {
  const row = document.cookie
    .split("; ")
    .find((item) => item.startsWith(`${name}=`));

  return row ? decodeURIComponent(row.slice(name.length + 1)) : "";
};

export const removeCookie = (name) => {
  const parts = [`${name}=`, "path=/", "max-age=0", "SameSite=Strict"];
  if (window.location.protocol === "https:") parts.push("Secure");
  document.cookie = parts.join("; ");
};

// ---- Auth tokens ----------------------------------------------------------

export const getAccessToken = () => getCookie(ACCESS_TOKEN_KEY);

export const getRefreshToken = () => getCookie(REFRESH_TOKEN_KEY);

/** Call this after a successful login / token refresh. */
export const setAuthTokens = ({ access, refresh }) => {
  // Access token is a session cookie: it is cleared when the browser closes.
  if (access) setCookie(ACCESS_TOKEN_KEY, access);
  if (refresh) {
    setCookie(REFRESH_TOKEN_KEY, refresh, { maxAge: REFRESH_TOKEN_MAX_AGE });
  }
};

/** Call this on logout or when the session can no longer be refreshed. */
export const clearAuthTokens = () => {
  removeCookie(ACCESS_TOKEN_KEY);
  removeCookie(REFRESH_TOKEN_KEY);
};
