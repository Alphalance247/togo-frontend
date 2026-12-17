import { useEffect, useMemo, useState } from "react";
import dayjs from "dayjs";
import { ChevronLeft, Ticket } from "lucide-react";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { ErrorState } from "@/components/ui/error-state";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useBookEventTicket } from "@/hooks/useQuery/event-attendee/useBookEventTicket";
import { usePublicEventDetail } from "@/hooks/useQuery/event-attendee/usePublicEventDetail";
import { getApiErrorMessage } from "@/lib/api-error";
import { cn } from "@/lib/utils";
import { newNotification } from "@/reducers/notificationReducer";
import { mapApiEventToAttendeeCard } from "./eventMapper";
import { EVENT_ATTENDEE_BASE_PATH } from "./navItems";

const SERVICE_FEE_RATE = 0.05;

const parsePrice = (raw) => {
  const num = Number(String(raw ?? 0).replace(/,/g, ""));
  return Number.isFinite(num) ? num : 0;
};

const formatNairaPlain = (value) =>
  `N ${Number(value || 0).toLocaleString("en-NG")}`;

function EventAttendeeTicketBooking() {
  const { eventId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const {
    data: fetchedEvent,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = usePublicEventDetail(eventId);
  const bookTicketMutation = useBookEventTicket();

  const sourceEvent = fetchedEvent || location.state?.event || null;
  const details = useMemo(
    () => (sourceEvent ? mapApiEventToAttendeeCard(sourceEvent) : null),
    [sourceEvent]
  );

  const ticketTiers = useMemo(() => {
    const options = details?.ticketOptions || [];
    return options.map((opt, idx) => ({
      id: opt.id ?? `tier-${idx}`,
      name: opt.name || `Ticket ${idx + 1}`,
      price: parsePrice(opt.price),
    }));
  }, [details]);

  const [quantity, setQuantity] = useState("1");
  const [selectedTierId, setSelectedTierId] = useState(null);

  useEffect(() => {
    if (ticketTiers.length === 0) return;
    setSelectedTierId((prev) =>
      ticketTiers.some((t) => t.id === prev) ? prev : ticketTiers[0].id
    );
  }, [ticketTiers]);

  const selectedTier =
    ticketTiers.find((tier) => tier.id === selectedTierId) || ticketTiers[0] || null;
  const qtyNumber = Number(quantity) || 1;
  const unitPrice = selectedTier?.price ?? 0;
  const ticketsSubtotal = unitPrice * qtyNumber;
  const serviceFee = selectedTier
    ? Math.round(ticketsSubtotal * SERVICE_FEE_RATE * 100) / 100
    : 0;
  const grandTotal = ticketsSubtotal + serviceFee;

  const handleOrderTicket = () => {
    if (!selectedTier || bookTicketMutation.isPending) return;

    bookTicketMutation.mutate(
      {
        eventId,
        ticketOptionId: selectedTier.id,
        quantity: qtyNumber,
      },
      {
        onSuccess: (data) => {
          const apiBooking = data?.booking || data;
          const apiPayment = data?.payment || {};
          const paymentReference =
            apiPayment.reference || apiBooking?.payment_reference || "";
          const authorizationUrl =
            apiPayment.authorization_url ||
            data?.authorization_url ||
            data?.payment_url ||
            data?.checkout_url ||
            data?.data?.authorization_url;

          const rawStart = sourceEvent?.starts_at || sourceEvent?.event_date;
          const startsAt =
            rawStart && dayjs(rawStart).isValid() ? dayjs(rawStart) : null;
          const daysCount = Array.isArray(sourceEvent?.event_days)
            ? sourceEvent.event_days.length
            : 0;

          const bookingSnapshot = {
            eventId,
            bookingId: apiBooking?.id || "",
            title: apiBooking?.event_name || details?.title,
            subtitle: apiBooking?.ticket_option_name || selectedTier.name,
            category: details?.category,
            tierName: apiBooking?.ticket_option_name || selectedTier.name,
            quantity: apiBooking?.quantity ?? qtyNumber,
            unitPrice: parsePrice(apiBooking?.unit_price ?? selectedTier.price),
            ticketSubtotal: parsePrice(
              apiBooking?.ticket_subtotal ?? ticketsSubtotal
            ),
            serviceFee: parsePrice(apiBooking?.service_fee ?? serviceFee),
            cost: parsePrice(
              apiBooking?.total_amount ?? apiBooking?.amount ?? grandTotal
            ),
            status: apiBooking?.status || "PENDING",
            orderNumber: paymentReference || apiBooking?.id || "—",
            paymentReference,
            venue: details?.detailLocation,
            date: startsAt ? startsAt.format("DD.MM.YYYY") : details?.date,
            time: details?.timeRange,
            eventLength:
              daysCount > 0
                ? `${daysCount} ${daysCount === 1 ? "day" : "days"}`
                : "1 day",
            raw: data,
          };

          try {
            window.sessionStorage.setItem(
              "togo_pending_event_booking",
              JSON.stringify(bookingSnapshot)
            );
          } catch {
            // Ignore storage quota errors.
          }

          if (authorizationUrl) {
            window.location.assign(authorizationUrl);
            return;
          }

          dispatch(
            newNotification({
              message: "Ticket booked!",
              extraMessage: `${qtyNumber} × ${selectedTier.name} reserved.`,
              type: "success",
            })
          );

          navigate(`${EVENT_ATTENDEE_BASE_PATH}/events/${eventId}/ticket`, {
            state: { booking: bookingSnapshot },
          });
        },
        onError: (err) => {
          dispatch(
            newNotification({
              message: "Could not book ticket",
              extraMessage: getApiErrorMessage(err),
              type: "error",
            })
          );
        },
      }
    );
  };

  const isSubmitting = bookTicketMutation.isPending;

  return (
    <div className="min-h-dvh bg-white flex flex-col">
      <main className="mx-auto w-full max-w-[480px] px-4 pt-5 pb-10 flex-1 flex flex-col">
        {/* Top Back Header */}
        <header className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Go back"
            className="w-10 h-10 shrink-0 rounded-[10px] border border-zinc-400 bg-white flex items-center justify-center hover:bg-gray-50 active:scale-95 transition"
          >
            <ChevronLeft className="w-5 h-5 text-zinc-800" />
          </button>
          <h1 className="text-neutral-900 text-base font-semibold font-poppins leading-6">
            Ticket Booking
          </h1>
        </header>

        {isLoading && !details ? (
          <div className="mt-6 flex flex-col gap-5 animate-pulse" aria-busy="true">
            <div className="w-full h-48 rounded-[5px] bg-zinc-200" />
            <div className="h-6 w-2/3 rounded bg-zinc-200" />
            <div className="h-44 w-full rounded-[10px] bg-zinc-100" />
            <div className="h-32 w-full rounded-[10px] bg-zinc-100" />
          </div>
        ) : isError && !details ? (
          <div className="mt-6">
            <ErrorState
              title="Couldn't load ticket options"
              description={getApiErrorMessage(error)}
              onRetry={refetch}
              isRetrying={isFetching}
            />
          </div>
        ) : (
          <>
            {/* Banner + Title + Quantity */}
            <section className="mt-6 flex flex-col gap-4">
              <div className="w-full h-48 rounded-[5px] overflow-hidden bg-zinc-100">
                <img
                  src={details?.image}
                  alt={details?.title || "Event"}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-1.5 min-w-0">
                  <h2 className="text-neutral-900 text-xl font-medium font-poppins leading-snug">
                    {details?.title}
                  </h2>
                  <p className="text-gold-500 text-lg font-bold">
                    N{unitPrice.toLocaleString("en-NG")}
                  </p>
                </div>

                <Select
                  value={quantity}
                  onValueChange={setQuantity}
                  disabled={isSubmitting || ticketTiers.length === 0}
                >
                  <SelectTrigger
                    aria-label="Ticket quantity"
                    className="w-24 h-11 rounded-[10px] border-stone-300 text-neutral-600 text-base font-medium shadow-none focus:ring-stone-900 shrink-0"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {["1", "2", "3", "4", "5"].map((num) => (
                      <SelectItem key={num} value={num}>
                        {num}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </section>

            {/* Tickets Options */}
            <section
              aria-labelledby="ticket-options-heading"
              className="mt-7 flex flex-col gap-3"
            >
              <h3
                id="ticket-options-heading"
                className="text-black text-base font-medium"
              >
                Tickets Options
              </h3>

              {ticketTiers.length === 0 ? (
                <p className="p-4 rounded-[10px] border border-gray-200 bg-gray-50 text-sm text-neutral-500 font-poppins">
                  No ticket options are available for this event yet.
                </p>
              ) : (
                <div
                  role="radiogroup"
                  aria-label="Ticket tiers"
                  className="p-4 bg-gray-50 rounded-[10px] border border-gray-200 flex flex-col gap-3.5"
                >
                  {ticketTiers.map((tier) => {
                    const isSelected = selectedTier?.id === tier.id;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        role="radio"
                        disabled={isSubmitting}
                        aria-checked={isSelected}
                        onClick={() => setSelectedTierId(tier.id)}
                        className="w-full p-2 rounded-lg flex items-center justify-between gap-3 hover:bg-gray-100/80 transition text-left disabled:opacity-60"
                      >
                        <span className="flex items-center gap-3 min-w-0">
                          <span className="w-11 h-11 rounded-full bg-neutral-100 shadow-inner flex items-center justify-center shrink-0">
                            <Ticket className="w-4 h-4 text-zinc-800" />
                          </span>
                          <span className="flex flex-col gap-0.5 min-w-0">
                            <span className="text-zinc-700 text-base font-medium truncate">
                              {tier.name}
                            </span>
                            <span className="text-neutral-400 text-xs font-medium">
                              N{tier.price.toLocaleString("en-NG")}
                            </span>
                          </span>
                        </span>

                        <span
                          className={cn(
                            "w-6 h-6 rounded-full shrink-0 flex items-center justify-center transition-colors",
                            isSelected
                              ? "bg-gold-500"
                              : "border border-zinc-300 bg-white"
                          )}
                        >
                          {isSelected && (
                            <span className="w-2.5 h-2.5 rounded-full bg-white" />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Order Summary */}
            <section
              aria-labelledby="order-summary-heading"
              className="mt-7 flex flex-col gap-3"
            >
              <h3
                id="order-summary-heading"
                className="text-black text-base font-medium"
              >
                Order Summary
              </h3>

              <div className="p-4 bg-gray-50 rounded-[10px] border border-gray-200 flex flex-col gap-4 text-sm text-zinc-500">
                <div className="flex items-center justify-between gap-4">
                  <span className="truncate">
                    {qtyNumber} x {details?.title}
                  </span>
                  <span className="font-semibold shrink-0">
                    {formatNairaPlain(ticketsSubtotal)}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <span>Fees (5%)</span>
                  <span className="font-semibold shrink-0">
                    {formatNairaPlain(serviceFee)}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <span>Sub total</span>
                  <span className="font-semibold shrink-0">
                    {formatNairaPlain(grandTotal)}
                  </span>
                </div>
              </div>
            </section>

            {/* Order Ticket CTA */}
            <div className="mt-auto pt-8">
              <button
                type="button"
                disabled={isSubmitting || !selectedTier}
                onClick={handleOrderTicket}
                className="w-full h-14 px-4 rounded-[30px] bg-black hover:bg-stone-900 text-white text-lg font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Ordering ticket..." : "Order ticket"}
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default EventAttendeeTicketBooking;
