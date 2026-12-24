import { useState } from "react";
import dayjs from "dayjs";
import {
  Calendar,
  Check,
  CheckCircle2,
  ChevronLeft,
  Clock,
  Copy,
  Loader2,
  MapPin,
  ReceiptText,
  Ticket,
  User,
} from "lucide-react";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { useEventBookingDetail } from "@/hooks/useQuery/event-organizer/useEventBookingDetail";
import { useUpdateEventTicketStatus } from "@/hooks/useQuery/event-organizer/useUpdateEventTicketStatus";
import { getApiErrorMessage } from "@/lib/api-error";
import { cn } from "@/lib/utils";
import { newNotification } from "@/reducers/notificationReducer";

const formatNaira = (raw) => {
  const num = Number(String(raw ?? 0).replace(/,/g, ""));
  if (!Number.isFinite(num)) return String(raw ?? "₦0");
  return `₦${num.toLocaleString("en-NG", { maximumFractionDigits: 2 })}`;
};

const formatStatusLabel = (raw) => {
  const value = String(raw || "Pending").trim();
  if (!value) return "Pending";
  return value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
};

const formatDateTime = (raw) => {
  if (!raw) return "—";
  const parsed = dayjs(raw);
  return parsed.isValid() ? parsed.format("MMM D, YYYY • h:mm A") : String(raw);
};

const formatEventDate = (raw) => {
  if (!raw) return "";
  const parsed = dayjs(raw);
  return parsed.isValid() ? parsed.format("ddd, MMM D, YYYY") : String(raw);
};

const formatEventTime = (raw) => {
  if (!raw) return "";
  const parsed = dayjs(`2000-01-01T${raw}`);
  return parsed.isValid() ? parsed.format("h:mm A") : String(raw);
};

const isTicketUsed = (ticket) => {
  if (ticket?.used_at) return true;
  if (String(ticket?.status || "").toLowerCase() === "used") return true;
  return false;
};

function PaymentBookingDetails() {
  const { bookingId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [copiedKey, setCopiedKey] = useState(null);
  const [pendingTicketId, setPendingTicketId] = useState(null);

  const fallbackRecord = location.state?.record || null;

  const {
    data: booking,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useEventBookingDetail(bookingId);

  const updateTicketMutation = useUpdateEventTicketStatus(bookingId);

  const tickets = Array.isArray(booking?.tickets) ? booking.tickets : [];
  const primaryTicket = tickets[0] || {};

  const attendeeName =
    [booking?.attendee?.first_name, booking?.attendee?.last_name]
      .filter(Boolean)
      .join(" ") ||
    fallbackRecord?.name ||
    "";
  const attendeeEmail =
    booking?.attendee?.email || fallbackRecord?.email || "";
  const attendeePhone =
    booking?.attendee?.phone_no || fallbackRecord?.phone || "";

  const paymentStatusLabel = formatStatusLabel(
    booking?.payment_status || booking?.status || fallbackRecord?.status
  );
  const isPaid = [
    "paid",
    "success",
    "successful",
    "completed",
    "confirmed",
  ].includes(paymentStatusLabel.toLowerCase());

  const usedCount = tickets.filter(isTicketUsed).length;

  const handleCopy = async (value, key, label) => {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(String(value));
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1800);
      dispatch(
        newNotification({
          message: `${label} copied`,
          extraMessage: String(value),
          type: "success",
        })
      );
    } catch {
      dispatch(
        newNotification({
          message: `Unable to copy ${label.toLowerCase()}`,
          type: "error",
        })
      );
    }
  };

  const handleToggleTicketStatus = (ticket) => {
    if (!ticket?.id || updateTicketMutation.isPending) return;

    const currentlyUsed = isTicketUsed(ticket);
    const nextStatus = currentlyUsed ? "active" : "used";

    setPendingTicketId(ticket.id);
    updateTicketMutation.mutate(
      { ticketId: ticket.id, status: nextStatus },
      {
        onSuccess: () => {
          dispatch(
            newNotification({
              message:
                nextStatus === "used"
                  ? "Ticket marked as used"
                  : "Ticket set back to active",
              extraMessage: ticket.code ? `Code: ${ticket.code}` : undefined,
              type: "success",
            })
          );
        },
        onError: (err) => {
          dispatch(
            newNotification({
              message: "Could not update ticket status",
              extraMessage: getApiErrorMessage(err),
              type: "error",
            })
          );
        },
        onSettled: () => {
          setPendingTicketId(null);
        },
      }
    );
  };

  return (
    <div className="min-h-dvh bg-white flex flex-col">
      <main className="w-full max-w-[440px] mx-auto px-4 pt-5 pb-12 flex-1">
        {/* Top Header */}
        <header className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => navigate(-1)}
              aria-label="Go back"
              className="w-10 h-10 shrink-0 rounded-[10px] border border-zinc-400 bg-white flex items-center justify-center hover:bg-gray-50 active:scale-95 transition"
            >
              <ChevronLeft className="w-5 h-5 text-zinc-800" />
            </button>
            <h1 className="text-black text-xl font-semibold font-poppins truncate">
              Payment Details
            </h1>
          </div>

          {!isLoading && !isError && booking && (
            <span
              className={cn(
                "px-3 py-1.5 rounded-[10px] text-xs font-semibold font-poppins shrink-0",
                isPaid
                  ? "bg-emerald-100/70 text-emerald-700"
                  : "bg-amber-100/80 text-amber-700"
              )}
            >
              {paymentStatusLabel}
            </span>
          )}
        </header>

        {/* Loading State */}
        {isLoading ? (
          <div className="mt-7 flex flex-col gap-4 animate-pulse" aria-busy="true">
            <div className="h-32 w-full rounded-[14px] bg-zinc-100 border border-zinc-200" />
            <div className="h-48 w-full rounded-[14px] bg-zinc-100 border border-zinc-200" />
            <div className="h-40 w-full rounded-[14px] bg-zinc-100 border border-zinc-200" />
          </div>
        ) : isError ? (
          <div className="mt-7">
            <ErrorState
              title="Couldn't load payment details"
              description={getApiErrorMessage(error)}
              onRetry={refetch}
              isRetrying={isFetching}
            />
          </div>
        ) : !booking ? (
          <EmptyState
            icon={ReceiptText}
            title="Booking not found"
            description="We couldn't find details for this payment record."
          />
        ) : (
          <div className="mt-6 flex flex-col gap-5">
            {/* Hero Summary Card */}
            <section className="rounded-[14px] bg-stone-900 text-white p-5 flex flex-col gap-4">
              <div className="flex items-start gap-3.5">
                {primaryTicket.event_banner ? (
                  <img
                    src={primaryTicket.event_banner}
                    alt={booking.event_name || "Event"}
                    className="w-14 h-14 rounded-[10px] object-cover shrink-0 bg-stone-800"
                  />
                ) : (
                  <div className="w-14 h-14 rounded-[10px] bg-stone-800 flex items-center justify-center shrink-0">
                    <Ticket className="w-6 h-6 text-gold-500" />
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <p className="text-xs text-zinc-400 font-poppins">Event</p>
                  <h2 className="text-base font-semibold font-poppins leading-snug truncate">
                    {booking.event_name || primaryTicket.event_name || "Event Booking"}
                  </h2>
                  <p className="text-xs text-gold-500 font-medium font-poppins mt-0.5">
                    {booking.ticket_option_name || primaryTicket.ticket_option || "Ticket"}
                    {booking.quantity ? ` × ${booking.quantity}` : ""}
                  </p>
                </div>
              </div>

              {(primaryTicket.event_location ||
                primaryTicket.event_date ||
                primaryTicket.event_time) && (
                <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-zinc-300 font-poppins pt-3 border-t border-stone-800">
                  {primaryTicket.event_location && (
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-gold-500 shrink-0" />
                      <span className="truncate">{primaryTicket.event_location}</span>
                    </span>
                  )}
                  {primaryTicket.event_date && (
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-gold-500 shrink-0" />
                      <span>{formatEventDate(primaryTicket.event_date)}</span>
                    </span>
                  )}
                  {primaryTicket.event_time && (
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-gold-500 shrink-0" />
                      <span>{formatEventTime(primaryTicket.event_time)}</span>
                    </span>
                  )}
                </div>
              )}

              <div className="flex items-end justify-between pt-3 border-t border-stone-800">
                <div>
                  <p className="text-[11px] uppercase tracking-wide text-zinc-400 font-poppins">
                    Total Paid
                  </p>
                  <p className="text-2xl font-bold font-poppins text-white">
                    {formatNaira(booking.total_amount)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[11px] text-zinc-400 font-poppins">Booked</p>
                  <p className="text-xs font-medium text-zinc-200 font-poppins">
                    {formatDateTime(booking.created_at)}
                  </p>
                </div>
              </div>
            </section>

            {/* Attendee Details (when available) */}
            {(attendeeName || attendeeEmail || attendeePhone) && (
              <section className="rounded-[12px] bg-gray-50 border border-gray-200 p-4 flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-stone-900 text-gold-500 flex items-center justify-center shrink-0">
                  <User className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1 flex flex-col gap-0.5">
                  <p className="text-xs text-neutral-500 font-poppins">Attendee</p>
                  {attendeeName && (
                    <p className="text-sm font-semibold text-zinc-900 font-poppins truncate">
                      {attendeeName}
                    </p>
                  )}
                  {attendeeEmail && (
                    <p className="text-xs text-neutral-600 font-poppins truncate">
                      {attendeeEmail}
                    </p>
                  )}
                  {attendeePhone && (
                    <p className="text-xs text-neutral-500 font-poppins">
                      {attendeePhone}
                    </p>
                  )}
                </div>
              </section>
            )}

            {/* Payment Breakdown */}
            <section className="rounded-[12px] bg-gray-50 border border-gray-200 p-4 flex flex-col gap-3">
              <h3 className="text-sm font-semibold text-zinc-900 font-poppins">
                Payment Breakdown
              </h3>

              <div className="flex flex-col gap-2.5 text-sm font-poppins">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-neutral-500">Unit Price</span>
                  <span className="font-medium text-zinc-800">
                    {formatNaira(booking.unit_price)}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-neutral-500">Quantity</span>
                  <span className="font-medium text-zinc-800">
                    {booking.quantity ?? tickets.length}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-neutral-500">Ticket Subtotal</span>
                  <span className="font-medium text-zinc-800">
                    {formatNaira(booking.ticket_subtotal)}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-neutral-500">Service Fee</span>
                  <span className="font-medium text-zinc-800">
                    {formatNaira(booking.service_fee)}
                  </span>
                </div>

                <hr className="border-gray-200 my-0.5" />

                <div className="flex items-center justify-between gap-3">
                  <span className="font-semibold text-zinc-900">Total Amount</span>
                  <span className="font-bold text-zinc-900">
                    {formatNaira(booking.total_amount)}
                  </span>
                </div>

                {booking.payment_reference && (
                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-gray-200">
                    <span className="text-xs text-neutral-500 shrink-0">
                      Reference
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(
                          booking.payment_reference,
                          "ref",
                          "Payment reference"
                        )
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-800 hover:text-black min-w-0"
                    >
                      <span className="truncate">{booking.payment_reference}</span>
                      {copiedKey === "ref" ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                      )}
                    </button>
                  </div>
                )}

                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs text-neutral-500">Booking Status</span>
                  <span className="text-xs font-semibold text-zinc-800">
                    {formatStatusLabel(booking.status)}
                  </span>
                </div>
              </div>
            </section>

            {/* Issued Tickets + Active/Used Toggle */}
            <section className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-semibold text-zinc-900 font-poppins">
                  Tickets ({tickets.length})
                </h3>
                {tickets.length > 0 && (
                  <span className="text-xs font-medium font-poppins px-2.5 py-1 rounded-full bg-zinc-100 text-zinc-700">
                    {usedCount} of {tickets.length} used
                  </span>
                )}
              </div>

              {tickets.length === 0 ? (
                <div className="rounded-[12px] border border-dashed border-gray-300 bg-gray-50 p-5 text-center">
                  <p className="text-sm text-neutral-500 font-poppins">
                    No tickets have been issued for this booking yet.
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {tickets.map((ticket, index) => {
                    const used = isTicketUsed(ticket);
                    const isUpdatingThis = pendingTicketId === ticket.id;

                    return (
                      <article
                        key={ticket.id || ticket.code || index}
                        className={cn(
                          "rounded-[12px] border p-4 transition-colors flex flex-col gap-3.5",
                          used
                            ? "bg-zinc-50 border-zinc-300"
                            : "bg-white border-emerald-200 shadow-sm"
                        )}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-semibold text-neutral-500 font-poppins">
                                Ticket #{index + 1}
                              </span>
                              <span
                                className={cn(
                                  "px-2.5 py-0.5 rounded-full text-[11px] font-semibold font-poppins",
                                  used
                                    ? "bg-zinc-200 text-zinc-700"
                                    : "bg-emerald-100 text-emerald-700"
                                )}
                              >
                                {used ? "Used" : "Active"}
                              </span>
                            </div>

                            <p className="text-sm font-semibold text-zinc-900 font-poppins mt-1">
                              {ticket.ticket_option ||
                                booking.ticket_option_name ||
                                "Standard Ticket"}
                            </p>
                          </div>

                          <span className="text-sm font-bold text-zinc-900 font-poppins shrink-0">
                            {formatNaira(ticket.price ?? booking.unit_price)}
                          </span>
                        </div>

                        {/* Ticket Code */}
                        {ticket.code && (
                          <div className="flex items-center justify-between gap-2 rounded-lg bg-zinc-100/80 px-3 py-2">
                            <span className="text-[11px] text-neutral-500 font-poppins shrink-0">
                              Code
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                handleCopy(
                                  ticket.code,
                                  `code-${ticket.id}`,
                                  "Ticket code"
                                )
                              }
                              className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-zinc-800 hover:text-black min-w-0"
                            >
                              <span className="truncate">{ticket.code}</span>
                              {copiedKey === `code-${ticket.id}` ? (
                                <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                              ) : (
                                <Copy className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                              )}
                            </button>
                          </div>
                        )}

                        {/* Used Toggle Row */}
                        <div className="flex items-center justify-between gap-3 pt-2 border-t border-zinc-200">
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-zinc-900 font-poppins inline-flex items-center gap-1.5">
                              <CheckCircle2
                                className={cn(
                                  "w-3.5 h-3.5 shrink-0",
                                  used ? "text-zinc-600" : "text-emerald-600"
                                )}
                              />
                              <span>
                                {used ? "Marked as Used" : "Mark as Used"}
                              </span>
                            </p>
                            <p className="text-[11px] text-neutral-500 font-poppins mt-0.5">
                              {used && ticket.used_at
                                ? `Checked in ${formatDateTime(ticket.used_at)}`
                                : "Toggle on when attendee checks in"}
                            </p>
                          </div>

                          <button
                            type="button"
                            role="switch"
                            aria-checked={used}
                            aria-label={
                              used
                                ? `Revert ticket ${index + 1} to active`
                                : `Mark ticket ${index + 1} as used`
                            }
                            disabled={updateTicketMutation.isPending}
                            onClick={() => handleToggleTicketStatus(ticket)}
                            className={cn(
                              "relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-stone-900 focus:ring-offset-2 disabled:opacity-60",
                              used ? "bg-stone-900" : "bg-zinc-300"
                            )}
                          >
                            <span
                              className={cn(
                                "inline-flex h-5 w-5 items-center justify-center rounded-full bg-white shadow transition-transform",
                                used ? "translate-x-6" : "translate-x-1"
                              )}
                            >
                              {isUpdatingThis && (
                                <Loader2 className="w-3 h-3 text-stone-900 animate-spin" />
                              )}
                            </span>
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          </div>
        )}
      </main>
    </div>
  );
}

export default PaymentBookingDetails;
