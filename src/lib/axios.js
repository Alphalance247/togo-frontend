import axios from "axios";
import { environment } from "@/env/env.local";
import { LOGIN_PATH } from "@/constants/auth";
import { ENDPOINTS, PUBLIC_ENDPOINTS } from "@/hooks/endpoints";
import { clearSession } from "@/lib/auth-session";
import {
  getAccessToken,
  getCookie,
  getRefreshToken,
  setAuthTokens,
} from "@/lib/cookies";

/**
 * The single API client for the v1 backend. Use it inside the hooks in
 * src/hooks/useQuery/ — never call axios directly from a component.
 *
 * - Adds `Authorization: Bearer <access token>` from cookies, except for the
 *   PUBLIC_ENDPOINTS listed in src/hooks/endpoints.js.
 * - On 401, refreshes the access token once and retries the request.
 * - If the refresh fails, clears the session and sends the user to /login.
 */
const axiosInstance = axios.create({
  baseURL: environment.baseUrl,
  timeout: 30000,
  // Don't set a default "Content-Type": axios picks JSON for plain objects
  // and multipart for FormData (file uploads) automatically.
  headers: {
    Accept: "application/json",
  },
});

// Add a request interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    // Public endpoints (sign-up, login, OTP...) never get the token.
    const isPublic = PUBLIC_ENDPOINTS.includes(config.url);
    const token = getAccessToken();
    if (token && !isPublic && !config.headers.Authorization) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Send the CSRF token if the backend has set one
    const csrfToken = getCookie("csrftoken");
    if (csrfToken) {
      config.headers["X-CSRFToken"] = csrfToken;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// A separate, bare client for the refresh call. It must not be the global
// `axios`: the legacy 401 handler in src/utils.js listens on that one.
const refreshClient = axios.create({
  baseURL: environment.baseUrl,
  timeout: 30000,
});

// If several requests get a 401 at once, they all wait for the same refresh.
let refreshPromise = null;

const refreshAccessToken = async () => {
  const refresh = getRefreshToken();
  if (!refresh) throw new Error("No refresh token available");

  const response = await refreshClient.post(ENDPOINTS.AUTH.REFRESH_TOKEN, {
    refresh,
  });

  // Accept both `{ access, refresh }` and `{ tokens: { access, refresh } }`.
  const data = response.data || {};
  const access = data.tokens?.access ?? data.access;
  const newRefresh = data.tokens?.refresh ?? data.refresh;
  if (!access) throw new Error("Refresh response had no access token");

  setAuthTokens({ access, refresh: newRefresh });
  return access;
};

// Full page load on purpose: it also resets Redux and the query cache.
const endSession = () => {
  clearSession();
  window.location.href = LOGIN_PATH;
};

// Add a response interceptor
axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // A 401 on a public request (e.g. wrong password on login) is just
    // passed back. Otherwise, refresh if we have a refresh token — this also
    // covers a closed browser, where the access cookie is gone but the
    // refresh cookie is still valid.
    const isPublic = PUBLIC_ENDPOINTS.includes(originalRequest?.url);

    if (
      error.response?.status === 401 &&
      originalRequest &&
      !isPublic &&
      getRefreshToken() &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;

      try {
        refreshPromise = refreshPromise || refreshAccessToken();
        const access = await refreshPromise;

        // Retry the original request with the new token
        originalRequest.headers.Authorization = `Bearer ${access}`;
        return axiosInstance(originalRequest);
      } catch (refreshError) {
        endSession();
        return Promise.reject(refreshError);
      } finally {
        refreshPromise = null;
      }
    }

    // 403 and every other error goes back to the caller (the hook's onError).
    return Promise.reject(error);
  }
);

export default axiosInstance;
