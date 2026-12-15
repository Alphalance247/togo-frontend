import { AxiosError } from "axios";

/**
 * Turn an Axios / Django REST Framework error into one user-facing message.
 */
export const getApiErrorMessage = (
  error,
  fallback = "Something went wrong. Please try again."
) => {
  if (!(error instanceof AxiosError)) return error?.message || fallback;

  const data = error.response?.data;
  if (!data) {
    return error.code === "ECONNABORTED"
      ? "Request timed out. Please check your connection and try again."
      : fallback;
  }

  if (typeof data === "string") return fallback; // e.g. an HTML error page
  if (data.detail) return String(data.detail);
  if (data.message) return String(data.message);
  if (data.error) return String(data.error);

  // DRF field errors look like: { email: ["This field is required."] }
  const [field, value] =
    Object.entries(data).find(([, val]) =>
      Array.isArray(val) ? val.length > 0 : Boolean(val)
    ) || [];
  if (field) {
    const message = Array.isArray(value) ? value[0] : value;
    return `${field.replace(/_/g, " ")}: ${message}`;
  }

  return fallback;
};

/**
 * Get DRF field errors as `{ field: "first message" }`, or `{}` if none.
 */
export const getApiFieldErrors = (error) => {
  const data = error?.response?.data;
  if (!data || typeof data !== "object" || Array.isArray(data)) return {};

  return Object.fromEntries(
    Object.entries(data)
      .filter(([key]) => !["detail", "message", "error"].includes(key))
      .map(([key, val]) => [key, String([].concat(val)[0] ?? "")])
  );
};
