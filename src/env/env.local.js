/**
 * Public environment config for the API client.
 * Only public values belong here — never put secrets or API keys in this file.
 *
 * Override the base URL with VITE_V1_API_BASE_URL in your .env if needed.
 */

const DEV_API_BASE_URL = "https://togo-development.togomobility.com/api";
const PROD_API_BASE_URL = "https://togo-production.togomobility.com/api";

// Only the live production hostnames point to the production backend.
// Localhost, https://togo-frontend-silk.vercel.app, and any preview URLs
// automatically use the development backend.
const PROD_HOSTNAMES = new Set([
  "www.togomobility.com",
  "togomobility.com",
]);

const hostname =
  typeof window !== "undefined" ? window.location.hostname.toLowerCase() : "";

const isProdHost = PROD_HOSTNAMES.has(hostname);
const isDev = Boolean(import.meta.env.DEV) || !isProdHost;

export const environment = Object.freeze({
  isDev,
  baseUrl: (
    import.meta.env.VITE_V1_API_BASE_URL ||
    (isDev ? DEV_API_BASE_URL : PROD_API_BASE_URL)
  ).replace(/\/+$/, ""),
});

export default environment;
