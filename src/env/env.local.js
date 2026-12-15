/**
 * Public environment config for the API client.
 * Only public values belong here — never put secrets or API keys in this file.
 *
 * Override the base URL with VITE_V1_API_BASE_URL in your .env if needed.
 */

const DEV_API_BASE_URL = "https://togo-development.togomobility.com/api";
const PROD_API_BASE_URL = "https://togo-development.togomobility.com/api";

const isDev = Boolean(import.meta.env.DEV);

export const environment = Object.freeze({
  isDev,
  baseUrl: (
    import.meta.env.VITE_V1_API_BASE_URL ||
    (isDev ? DEV_API_BASE_URL : PROD_API_BASE_URL)
  ).replace(/\/+$/, ""),
});

export default environment;
