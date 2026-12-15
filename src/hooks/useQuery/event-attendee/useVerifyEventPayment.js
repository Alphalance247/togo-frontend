import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios";
import { ENDPOINTS } from "@/hooks/endpoints";

/**
 * Backend response shape for GET /v1/payments/callback/?reference=...&trxref=...:
 *
 * Success:
 * {
 *   "state": "success",
 *   "payment_status": "SUCCESS",
 *   "booking": { "id": "booking-uuid", "event": "event-uuid", "status": "CONFIRMED" },
 *   "tickets": [{ "id": 1, "ticket_number": "TKT-123456", "attendee_name": "Abdussalam Dapson" }]
 * }
 *
 * Failed:
 * { "state": "failed", "payment_status": "FAILED" }
 */
const SUCCESS_STATES = new Set([
  "success",
  "successful",
  "paid",
  "confirmed",
  "completed",
]);
const PENDING_STATES = new Set(["pending", "processing", "initiated"]);

const normalizeState = (data) => {
  const raw = String(
    data?.state ??
      data?.payment_status ??
      data?.status ??
      data?.booking?.status ??
      ""
  )
    .trim()
    .toLowerCase();

  if (SUCCESS_STATES.has(raw)) return "success";
  if (PENDING_STATES.has(raw)) return "pending";
  if (raw) return "failed";
  // Fallback if backend returned 200 OK with a booking object and no explicit state
  if (data?.booking?.id || data?.id) return "success";
  return "failed";
};

const verifyEventPayment = async ({ reference, trxref }) => {
  const res = await axiosInstance.get(
    ENDPOINTS.EVENTS_ATTENDEE.PAYMENT_CALLBACK,
    {
      params: {
        ...(reference ? { reference } : {}),
        ...(trxref ? { trxref } : {}),
      },
    }
  );
  const data = res.data || {};
  return {
    state: normalizeState(data),
    paymentStatus: data?.payment_status || "",
    message: data?.message || data?.detail || "",
    reference:
      data?.reference ||
      data?.payment_reference ||
      data?.booking?.payment_reference ||
      reference ||
      trxref ||
      "",
    booking: data?.booking || data?.data?.booking || null,
    tickets: Array.isArray(data?.tickets) ? data.tickets : [],
    raw: data,
  };
};

// GET /v1/payments/callback/?reference=...&trxref=...
export const useVerifyEventPayment = ({ reference, trxref }) => {
  const hasRequiredParams = Boolean(reference && trxref);

  return useQuery({
    queryKey: ["event-payment-callback", reference || "", trxref || ""],
    queryFn: () => verifyEventPayment({ reference, trxref }),
    enabled: hasRequiredParams,
    retry: 1,
    refetchOnWindowFocus: false,
    // Keep polling briefly while the backend reports "pending".
    refetchInterval: (query) =>
      query.state.data?.state === "pending" ? 3000 : false,
  });
};

export default useVerifyEventPayment;
