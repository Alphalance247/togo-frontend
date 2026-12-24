import { useState } from "react";
import dayjs from "dayjs";
import {
  Check,
  ChevronLeft,
  Copy,
  CreditCard,
  Download,
  Loader2,
  Ticket,
} from "lucide-react";
import { useDispatch } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { useAttendeeBookingDetail } from "@/hooks/useQuery/event-attendee/useAttendeeBookingDetail";
import { getApiErrorMessage } from "@/lib/api-error";
import { cn } from "@/lib/utils";
import { newNotification } from "@/reducers/notificationReducer";
import { downloadEventTicketPdf } from "./eventTicketPdf";
import { EVENT_ATTENDEE_BASE_PATH } from "./navItems";

const WHATSAPP_RIDE_URL = "https://wa.me/+2348143912540";

const formatNaira = (raw) => {
  if (raw === undefined || raw === null || raw === "") return "—";
  const num = Number(String(raw).replace(/,/g, ""));
  if (!Number.isFinite(num)) return String(raw);
  return `₦${num.toLocaleString("en-NG", { maximumFractionDigits: 2 })}`;
};

const formatDateValue = (raw) => {
  if (!raw) return "—";
  const parsed = dayjs(raw);
  return parsed.isValid() ? parsed.format("DD.MM.YYYY") : String(raw);
};

const formatTimeValue = (raw) => {
  if (!raw) return "—";
  const parsed = dayjs(`2000-01-01T${raw}`);
  return parsed.isValid() ? parsed.format("h:mm A") : String(raw);
};

const formatDateTime = (raw) => {
  if (!raw) return "—";
  const parsed = dayjs(raw);
  return parsed.isValid() ? parsed.format("MMM D, YYYY • h:mm A") : String(raw);
};

const formatStatusLabel = (raw) => {
  const value = String(raw || "Pending").trim();
  if (!value) return "Pending";
  return value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
};

const getStatusBadgeClasses = (status) => {
  const normalized = String(status || "").toLowerCase();
  if (["paid", "success", "successful", "completed", "confirmed"].includes(normalized)) {
    return "bg-emerald-100/80 text-emerald-700";
  }
  if (["failed", "cancelled", "canceled", "declined"].includes(normalized)) {
    return "bg-red-100/80 text-red-600";
  }
  return "bg-amber-100/80 text-amber-700";
};

function EventAttendeeBookingDetails() {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [isDownloading, setIsDownloading] = useState(false);
  const [copiedKey, setCopiedKey] = useState(null);

  const {
    data: booking,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useAttendeeBookingDetail(bookingId);

  const tickets = Array.isArray(booking?.tickets) ? booking.tickets : [];
  const primaryTicket = tickets[0] || {};

  const title =
    booking?.event_name || primaryTicket.event_name || "Event Ticket";
  const subtitle =
    booking?.ticket_option_name || primaryTicket.ticket_option || "";
  const banner = primaryTicket.event_banner || null;
  const venue = primaryTicket.event_location || "—";
  const date = formatDateValue(primaryTicket.event_date || booking?.created_at);
  const time = formatTimeValue(primaryTicket.event_time);
  const orderNumber = booking?.payment_reference || booking?.id || "—";
  const quantity = booking?.quantity ?? (tickets.length || 1);
  const cost = formatNaira(booking?.total_amount ?? primaryTicket.price);
  const ticketCode = primaryTicket.code || "";
  const statusLabel = formatStatusLabel(
    booking?.status || booking?.payment_status
  );
  const isPendingPayment =
    ["pending", "unpaid", "initiated"].includes(
      String(booking?.status || booking?.payment_status || "").toLowerCase()
    ) && Boolean(booking?.authorization_url);

  const handleCopy = async (value, key, label) => {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(String(value));
      setCopiedKey(key);
      setTimeout(
        () => setCopiedKey((prev) => (prev === key ? null : prev)),
        1800
      );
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

  const handleDownloadTicket = async () => {
    if (isDownloading || !booking) return;
    setIsDownloading(true);
    try {
      await downloadEventTicketPdf({
        category: "Event",
        title,
        subtitle,
        banner,
        venue,
        date,
        time,
        orderNumber,
        quantity,
        cost,
        ticketCode,
        issuedTickets: tickets,
        status: booking.status || "CONFIRMED",
      });
      dispatch(
        newNotification({
          message: "Ticket downloaded!",
          extraMessage: "Your PDF ticket pass has been saved.",
          type: "success",
        })
      );
    } catch {
      dispatch(
        newNotification({
          message: "Download failed",
          extraMessage: "Could not generate the ticket PDF. Please try again.",
          type: "error",
        })
      );
    } finally {
      setIsDownloading(false);
    }
  };

  const handleCompletePayment = () => {
    if (booking?.authorization_url) {
      window.location.assign(booking.authorization_url);
    }
  };

  const handleBookRide = () => {
    window.open(WHATSAPP_RIDE_URL, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-dvh bg-white flex flex-col">
      <main className="mx-auto w-full max-w-[480px] px-4 pt-5 pb-12 flex-1 flex flex-col">
        {/* Top Back Header */}
        <header className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => navigate(`${EVENT_ATTENDEE_BASE_PATH}/bookings`)}
              aria-label="Back to My Bookings"
              className="w-10 h-10 shrink-0 rounded-[10px] border border-zinc-400 bg-white flex items-center justify-center hover:bg-gray-50 active:scale-95 transition"
            >
              <ChevronLeft className="w-5 h-5 text-zinc-800" />
            </button>
            <h1 className="text-neutral-900 text-base font-semibold font-poppins leading-6 truncate">
              Booking Details
            </h1>
          </div>

          {!isLoading && !isError && booking && (
            <span
              className={cn(
                "px-3 py-1 rounded-[10px] text-xs font-semibold font-poppins shrink-0",
                getStatusBadgeClasses(statusLabel)
              )}
            >
              {statusLabel}
            </span>
          )}
        </header>

        {isLoading ? (
          <div className="mt-6 flex flex-col gap-4 animate-pulse" aria-busy="true">
            <div className="h-80 w-full rounded-[16px] bg-zinc-100" />
            <div className="h-40 w-full rounded-[12px] bg-zinc-100" />
          </div>
        ) : isError ? (
          <div className="mt-6">
            <ErrorState
              title="Couldn't load booking details"
              description={getApiErrorMessage(error)}
              onRetry={refetch}
              isRetrying={isFetching}
            />
          </div>
        ) : !booking ? (
          <EmptyState
            icon={Ticket}
            title="Booking not found"
            description="We couldn't find details for this ticket booking."
          />
        ) : (
          <div className="mt-5 flex flex-col gap-6">
            {/* Ticket Pass Card */}
            <section
              aria-label="Booked ticket summary"
              className="relative bg-zinc-100 rounded-t-[16px] px-6 pt-6 pb-10 overflow-hidden"
            >
              {/* Top badge + Download */}
              <div className="flex items-center justify-between gap-3">
                <span className="capitalize px-3 py-1 bg-gold-500 rounded-[10px] text-stone-900 text-sm font-semibold font-poppins">
                  Event
                </span>

                <button
                  type="button"
                  disabled={isDownloading}
                  onClick={handleDownloadTicket}
                  aria-label="Download ticket PDF"
                  className="inline-flex items-center gap-1.5 text-black text-base font-normal hover:opacity-75 transition-opacity disabled:opacity-60"
                >
                  {isDownloading ? (
                    <Loader2 className="w-4 h-4 text-zinc-800 animate-spin" />
                  ) : (
                    <Download className="w-4 h-4 text-zinc-800" />
                  )}
                  <span>{isDownloading ? "Downloading..." : "Download"}</span>
                </button>
              </div>

              {/* Optional Event Banner */}
              {banner && (
                <div className="mt-5 h-36 w-full rounded-[10px] overflow-hidden bg-zinc-200">
                  <img
                    src={banner}
                    alt={title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              {/* Title & Subtitle */}
              <div className="mt-5 flex flex-col gap-1">
                <h2 className="text-neutral-900 text-base font-semibold font-poppins">
                  {title}
                </h2>
                {subtitle && (
                  <p className="text-zinc-500 text-sm font-normal font-poppins">
                    {subtitle}
                  </p>
                )}
              </div>

              <hr className="my-5 border-zinc-400" />

              {/* Venue & Metadata Grid */}
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-1">
                  <span className="text-neutral-600 text-sm font-normal font-poppins">
                    Venue
                  </span>
                  <span className="text-neutral-700 text-sm font-semibold font-poppins">
                    {venue}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                  <div className="flex flex-col gap-1">
                    <span className="text-neutral-600 text-sm font-normal font-poppins">
                      Date
                    </span>
                    <span className="text-neutral-700 text-sm font-semibold font-poppins">
                      {date}
                    </span>
                  </div>

                  <div className="flex flex-col gap-1">
                    <span className="text-neutral-600 text-sm font-normal font-poppins">
                      Time
                    </span>
                    <span className="text-neutral-700 text-sm font-semibold font-poppins">
                      {time}
                    </span>
                  </div>

                  <div className="flex flex-col gap-1 min-w-0">
                    <span className="text-neutral-600 text-sm font-normal font-poppins">
                      Order number
                    </span>
                    <span className="text-neutral-700 text-sm font-semibold font-poppins truncate">
                      {orderNumber}
                    </span>
                  </div>

                  <div className="flex flex-col gap-1">
                    <span className="text-neutral-600 text-sm font-normal font-poppins">
                      Quantity
                    </span>
                    <span className="text-neutral-700 text-sm font-semibold font-poppins">
                      {quantity} {Number(quantity) === 1 ? "ticket" : "tickets"}
                    </span>
                  </div>

                  <div className="flex flex-col gap-1">
                    <span className="text-neutral-600 text-sm font-normal font-poppins">
                      Total Paid
                    </span>
                    <span className="text-neutral-700 text-sm font-semibold font-poppins">
                      {cost}
                    </span>
                  </div>

                  {ticketCode && tickets.length === 1 && (
                    <div className="flex flex-col gap-1 min-w-0">
                      <span className="text-neutral-600 text-sm font-normal font-poppins">
                        Ticket status
                      </span>
                      <span
                        className={cn(
                          "inline-flex w-fit px-2 py-0.5 rounded-full text-xs font-semibold font-poppins",
                          primaryTicket.used_at
                            ? "bg-zinc-200 text-zinc-700"
                            : "bg-emerald-100 text-emerald-700"
                        )}
                      >
                        {primaryTicket.used_at ? "Used" : "Active"}
                      </span>
                    </div>
                  )}
                </div>

                {/* Issued Tickets List */}
                {tickets.length > 0 && (
                  <div className="flex flex-col gap-2 pt-3 border-t border-zinc-200">
                    <span className="text-neutral-600 text-xs font-medium font-poppins">
                      Issued {tickets.length === 1 ? "Ticket" : `Tickets (${tickets.length})`}
                    </span>
                    <div className="flex flex-col gap-2">
                      {tickets.map((t, idx) => {
                        const isUsed = Boolean(t.used_at);
                        return (
                          <div
                            key={t.id || t.code || idx}
                            className="bg-white rounded-lg px-3 py-2.5 border border-zinc-200 flex flex-col gap-1.5"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  handleCopy(
                                    t.code,
                                    `code-${t.id || idx}`,
                                    "Ticket code"
                                  )
                                }
                                className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-stone-900 hover:text-black min-w-0"
                              >
                                <span className="truncate">
                                  {t.code || `Ticket ${idx + 1}`}
                                </span>
                                {copiedKey === `code-${t.id || idx}` ? (
                                  <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                                ) : (
                                  <Copy className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                                )}
                              </button>

                              <span
                                className={cn(
                                  "px-2 py-0.5 rounded-full text-[11px] font-semibold font-poppins shrink-0",
                                  isUsed
                                    ? "bg-zinc-200 text-zinc-700"
                                    : "bg-emerald-100 text-emerald-700"
                                )}
                              >
                                {isUsed ? "Used" : "Active"}
                              </span>
                            </div>

                            <div className="flex items-center justify-between text-[11px] text-neutral-500 font-poppins">
                              <span>{t.ticket_option || subtitle}</span>
                              <span>
                                {isUsed
                                  ? `Used ${formatDateTime(t.used_at)}`
                                  : formatNaira(t.price ?? booking.unit_price)}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Perforated Tear Line with Side Cutouts */}
              <div className="relative my-7 flex items-center">
                <span
                  aria-hidden="true"
                  className="w-7 h-7 rounded-full bg-white -ml-9 shrink-0"
                />
                <div className="flex-1 border-t-2 border-dashed border-neutral-300" />
                <span
                  aria-hidden="true"
                  className="w-7 h-7 rounded-full bg-white -mr-9 shrink-0"
                />
              </div>

              {/* Primary CTA */}
              {isPendingPayment ? (
                <button
                  type="button"
                  onClick={handleCompletePayment}
                  className="w-full h-14 px-4 rounded-[30px] bg-black hover:bg-stone-900 text-white text-base font-bold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <CreditCard className="w-5 h-5" />
                  <span>Complete Payment</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleBookRide}
                  className="w-full h-14 px-4 rounded-[30px] bg-black hover:bg-stone-900 text-white text-lg font-bold transition-colors"
                >
                  Book Ride for Event
                </button>
              )}

              {/* Scalloped Ticket Bottom Edge */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-3 flex justify-between px-1"
              >
                {Array.from({ length: 12 }).map((_, idx) => (
                  <span
                    key={idx}
                    className="w-6 h-6 rounded-full bg-white shrink-0"
                  />
                ))}
              </div>
            </section>

            {/* Payment Summary Breakdown */}
            <section className="rounded-[12px] bg-gray-50 border border-gray-200 p-4 flex flex-col gap-2.5 text-sm font-poppins">
              <h3 className="text-sm font-semibold text-zinc-900 mb-0.5">
                Payment Summary
              </h3>

              <div className="flex items-center justify-between gap-3">
                <span className="text-neutral-500">Unit Price</span>
                <span className="font-medium text-zinc-800">
                  {formatNaira(booking.unit_price)}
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

              <div className="flex items-center justify-between gap-3 pt-2 border-t border-gray-200 text-xs">
                <span className="text-neutral-500">Booked On</span>
                <span className="font-medium text-zinc-700">
                  {formatDateTime(booking.created_at)}
                </span>
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}

export default EventAttendeeBookingDetails;
