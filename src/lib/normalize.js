/**
 * Clean up an "email or phone number" value before sending it to the API.
 * Emails are case-insensitive, so they are lower-cased; phone numbers are
 * only trimmed.
 */
export const normalizeIdentifier = (value = "") => {
  const trimmed = value.trim();
  return trimmed.includes("@") ? trimmed.toLowerCase() : trimmed;
};
