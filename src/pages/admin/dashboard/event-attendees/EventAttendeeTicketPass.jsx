import { useState } from "react";
import dayjs from "dayjs";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  Download,
  Loader2,
  RefreshCw,
  XCircle,
} from "lucide-react";
import { useDispatch } from "react-redux";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useVerifyEventPayment } from "@/hooks/useQuery/event-attendee/useVerifyEventPayment";
import { getApiErrorMessage } from "@/lib/api-error";
import { newNotification } from "@/reducers/notificationReducer";
import { downloadEventTicketPdf } from "./eventTicketPdf";
import { EVENT_ATTENDEE_BASE_PATH } from "./navItems";

const WHATSAPP_RIDE_URL = "https://wa.me/+2348143912540";

const formatDateValue = (raw) => {
  if (!raw) return "—";
  const parsed = dayjs(raw);
  return parsed.isValid() ? parsed.format("DD.MM.YYYY") : String(raw);
};

const formatTimeValue = (booking) => {
  if (booking?.event_time) {
    const parsed = dayjs(`2000-01-01T${booking.event_time}`);
    return parsed.isValid() ? parsed.format("h:mm A") : booking.event_time;
  }
  if (booking?.starts_at) {
    const parsed = dayjs(booking.starts_at);
    if (parsed.isValid()) return parsed.format("h:mm A");
  }
  return booking?.time || "—";
};

const formatCostValue = (raw) => {
  if (raw === undefined || raw === null || raw === "") return "—";
  const numeric = Number(String(raw).replace(/,/g, ""));
  return Number.isFinite(numeric)
    ? `₦${numeric.toLocaleString("en-NG")}`
    : String(raw);
};

function EventAttendeeTicketPass() {
  const { eventId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [isDownloading, setIsDownloading] = useState(false);

  const reference = searchParams.get("reference") || "";
  const trxref = searchParams.get("trxref") || "";
  const hasRequiredParams = Boolean(reference && trxref);

  const {
    data: verification,
    isLoading: isVerifying,
    isError: isVerifyError,
    error: verifyError,
    refetch: refetchVerification,
    isFetching: isRefetchingVerification,
  } = useVerifyEventPayment({ reference, trxref });

  const verifiedBooking = verification?.booking || {};
  const issuedTickets = verification?.tickets || [];
  const primaryTicket = issuedTickets[0] || {};
  const resolvedEventId =
    verifiedBooking.event || primaryTicket.event_id || eventId || "";

  const paymentState = !hasRequiredParams
    ? "missing_params"
    : isVerifying
      ? "loading"
      : isVerifyError
        ? "failed"
        : verification?.state || "failed";

  const category =
    verifiedBooking.category || verifiedBooking.event_category || "Event";
  const title =
    verifiedBooking.event_name ||
    primaryTicket.event_name ||
    verifiedBooking.title ||
    "Event Ticket";
  const subtitle =
    verifiedBooking.ticket_option_name || primaryTicket.ticket_option || "";
  const banner = primaryTicket.event_banner || verifiedBooking.banner || null;
  const venue =
    primaryTicket.event_location ||
    verifiedBooking.venue ||
    verifiedBooking.venue_address ||
    verifiedBooking.event_location ||
    verifiedBooking.location ||
    "—";
  const date = formatDateValue(
    primaryTicket.event_date ||
      verifiedBooking.event_date ||
      verifiedBooking.starts_at ||
      verifiedBooking.date ||
      verifiedBooking.created_at
  );
  const time = formatTimeValue({
    ...verifiedBooking,
    event_time: primaryTicket.event_time || verifiedBooking.event_time,
  });
  const orderNumber =
    verifiedBooking.payment_reference ||
    reference ||
    verifiedBooking.id ||
    "—";
  const quantity = verifiedBooking.quantity ?? (issuedTickets.length || 1);
  const cost = formatCostValue(
    verifiedBooking.total_amount ??
      verifiedBooking.amount ??
      primaryTicket.price
  );
  const ticketCode = primaryTicket.code || primaryTicket.ticket_number || "";

  const handleDownloadTicket = async () => {
    if (isDownloading) return;
    setIsDownloading(true);
    try {
      await downloadEventTicketPdf({
        category,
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
        issuedTickets,
        status: verifiedBooking.status || "CONFIRMED",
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

  const handleBookRide = () => {
    window.open(WHATSAPP_RIDE_URL, "_blank", "noopener,noreferrer");
  };

  const handleRetryPayment = () => {
    if (!resolvedEventId) {
      navigate(EVENT_ATTENDEE_BASE_PATH);
      return;
    }
    navigate(`${EVENT_ATTENDEE_BASE_PATH}/events/${resolvedEventId}/book`, {
      replace: true,
    });
  };

  return (
    <div className="min-h-dvh bg-white flex flex-col">
      <main className="mx-auto w-full max-w-[480px] px-4 pt-5 pb-10 flex-1 flex flex-col">
        {/* Top Back Header */}
        <header className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate(EVENT_ATTENDEE_BASE_PATH)}
            aria-label="Back to Events"
            className="w-10 h-10 shrink-0 rounded-[10px] border border-zinc-400 bg-white flex items-center justify-center hover:bg-gray-50 active:scale-95 transition"
          >
            <ChevronLeft className="w-5 h-5 text-zinc-800" />
          </button>
          <h1 className="text-neutral-900 text-base font-semibold font-poppins leading-6">
            Ticket Booking
          </h1>
        </header>

        {/* Missing Callback Params State */}
        {paymentState === "missing_params" && (
          <section
            aria-live="polite"
            className="mt-10 rounded-[16px] border border-amber-200 bg-amber-50/50 p-6 flex flex-col items-center text-center gap-5"
          >
            <div className="size-16 rounded-full bg-amber-100 flex items-center justify-center">
              <AlertTriangle
                className="size-8 text-amber-600"
                strokeWidth={1.75}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <h2 className="text-neutral-900 text-xl font-bold font-poppins">
                Missing Payment Parameters
              </h2>
              <p className="text-neutral-600 text-sm font-poppins leading-relaxed">
                We couldn&apos;t verify your payment because the required
                payment reference parameters (<code>reference</code> and{" "}
                <code>trxref</code>) are missing from the URL.
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate(EVENT_ATTENDEE_BASE_PATH, { replace: true })}
              className="w-full py-3.5 px-4 rounded-[30px] bg-black hover:bg-stone-900 text-white text-base font-semibold font-poppins transition-colors"
            >
              Back to Events
            </button>
          </section>
        )}

        {/* Loading / Pending Verification State */}
        {(paymentState === "loading" || paymentState === "pending") && (
          <section
            aria-live="polite"
            className="mt-16 flex flex-col items-center text-center gap-4 px-4"
          >
            <div className="size-16 rounded-full bg-yellow-100 flex items-center justify-center">
              <Loader2 className="size-8 text-stone-900 animate-spin" />
            </div>
            <div className="flex flex-col gap-1.5">
              <h2 className="text-neutral-900 text-xl font-semibold font-poppins">
                {paymentState === "pending"
                  ? "Verifying Payment..."
                  : "Processing Payment..."}
              </h2>
              <p className="text-neutral-500 text-sm font-poppins">
                Please hold on while we confirm your payment.
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-zinc-100 text-zinc-600 text-xs font-poppins">
              Ref: {reference}
            </span>
          </section>
        )}

        {/* Payment Failed State */}
        {paymentState === "failed" && (
          <section
            aria-live="polite"
            className="mt-10 rounded-[16px] border border-red-200 bg-red-50/40 p-6 flex flex-col items-center text-center gap-5"
          >
            <div className="size-16 rounded-full bg-red-100 flex items-center justify-center">
              <XCircle className="size-9 text-red-600" strokeWidth={1.75} />
            </div>

            <div className="flex flex-col gap-1.5">
              <h2 className="text-neutral-900 text-xl font-bold font-poppins">
                Payment Failed
              </h2>
              <p className="text-neutral-600 text-sm font-poppins leading-relaxed">
                {verification?.message ||
                  (isVerifyError
                    ? getApiErrorMessage(
                        verifyError,
                        "We could not verify your payment."
                      )
                    : "Your payment could not be completed. No ticket has been issued yet.")}
              </p>
            </div>

            <div className="w-full rounded-xl bg-white border border-red-100 px-4 py-3 text-xs font-poppins text-neutral-600 flex items-center justify-between gap-2">
              <span>Reference</span>
              <span className="font-semibold text-neutral-900 truncate">
                {reference}
              </span>
            </div>

            <div className="w-full flex flex-col gap-3 pt-2">
              <button
                type="button"
                onClick={handleRetryPayment}
                className="w-full py-3.5 px-4 rounded-[30px] bg-black hover:bg-stone-900 text-white text-base font-semibold font-poppins transition-colors"
              >
                Retry Payment
              </button>

              <button
                type="button"
                disabled={isRefetchingVerification}
                onClick={() => refetchVerification()}
                className="w-full py-3 px-4 rounded-[30px] border border-zinc-300 bg-white hover:bg-zinc-50 text-stone-900 text-sm font-medium font-poppins inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-60"
              >
                <RefreshCw
                  className={`size-4 ${isRefetchingVerification ? "animate-spin" : ""}`}
                />
                <span>
                  {isRefetchingVerification
                    ? "Checking status..."
                    : "Check payment status again"}
                </span>
              </button>

              <button
                type="button"
                onClick={() => navigate(EVENT_ATTENDEE_BASE_PATH)}
                className="text-neutral-500 text-sm font-poppins hover:text-neutral-800 py-1"
              >
                Back to Events
              </button>
            </div>
          </section>
        )}

        {/* Payment Successful State + Ticket Pass */}
        {paymentState === "success" && (
          <>
            {/* Payment Success Banner */}
            <div className="mt-6 rounded-[14px] border border-emerald-200 bg-emerald-50 px-4 py-3.5 flex items-start gap-3">
              <CheckCircle2
                className="size-6 text-emerald-600 shrink-0 mt-0.5"
                strokeWidth={2}
              />
              <div className="flex flex-col gap-0.5 min-w-0">
                <p className="text-emerald-900 text-sm font-semibold font-poppins">
                  Payment Successful!
                </p>
                <p className="text-emerald-700 text-xs font-normal font-poppins leading-relaxed">
                  {verification?.message ||
                    "Your booking has been confirmed. Present this ticket pass at the venue."}
                </p>
              </div>
            </div>

            {/* Ticket Pass Card */}
            <section
              aria-label="Booked ticket summary"
              className="mt-5 relative bg-zinc-100 rounded-t-[16px] px-6 pt-6 pb-10 overflow-hidden"
            >
              {/* Top badge + Download */}
              <div className="flex items-center justify-between gap-3">
                <span className="capitalize px-3 py-1 bg-gold-500 rounded-[10px] text-stone-900 text-sm font-semibold font-poppins">
                  {category}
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
                    venue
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
                      {quantity} {quantity === 1 ? "ticket" : "tickets"}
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

                  {ticketCode && issuedTickets.length === 1 && (
                    <div className="flex flex-col gap-1 min-w-0">
                      <span className="text-neutral-600 text-sm font-normal font-poppins">
                        Ticket code
                      </span>
                      <span className="text-neutral-700 text-xs font-semibold font-poppins truncate">
                        {ticketCode}
                      </span>
                    </div>
                  )}
                </div>

                {issuedTickets.length > 1 && (
                  <div className="flex flex-col gap-2 pt-2 border-t border-zinc-200">
                    <span className="text-neutral-600 text-xs font-medium font-poppins">
                      Issued Tickets ({issuedTickets.length})
                    </span>
                    <div className="flex flex-col gap-1.5">
                      {issuedTickets.map((t, idx) => (
                        <div
                          key={t.id || t.code || idx}
                          className="flex items-center justify-between text-xs font-poppins bg-white rounded-lg px-3 py-2 border border-zinc-200 gap-2"
                        >
                          <span className="font-semibold text-stone-900 truncate">
                            {t.code || t.ticket_number || `Ticket ${idx + 1}`}
                          </span>
                          <span className="text-neutral-500 shrink-0">
                            {t.ticket_option || subtitle}
                          </span>
                        </div>
                      ))}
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

              {/* Book Ride CTA */}
              <button
                type="button"
                onClick={handleBookRide}
                className="w-full h-14 px-4 rounded-[30px] bg-black hover:bg-stone-900 text-white text-lg font-bold transition-colors"
              >
                Book Ride for Event
              </button>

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

            <button
              type="button"
              onClick={() => navigate(EVENT_ATTENDEE_BASE_PATH)}
              className="mt-6 w-full py-2.5 text-center text-sm font-medium font-poppins text-neutral-500 hover:text-neutral-900 transition-colors"
            >
              Back to Events
            </button>
          </>
        )}
      </main>
    </div>
  );
}

export default EventAttendeeTicketPass;
