import { useState } from "react";
import { ChevronLeft, Ticket } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { AboutHero } from "@assets";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { ALL_ATTENDEE_EVENTS } from "./attendeesData";
import { EVENT_ATTENDEE_BASE_PATH } from "./navItems";

const TICKET_TIERS = [
  { id: "regular", name: "Regular Tickets", price: 12500 },
  { id: "vip", name: "VIP Tickets", price: 25000 },
  { id: "vvip", name: "VVIP Tickets", price: 50000 },
];

const SERVICE_FEE = 500;

const formatNairaPlain = (value) =>
  `N ${Number(value || 0).toLocaleString("en-NG")}`;

function EventAttendeeTicketBooking() {
  const { eventId } = useParams();
  const navigate = useNavigate();

  const eventItem =
    ALL_ATTENDEE_EVENTS.find((item) => item.id === eventId) || {};

  const title = eventItem.title || "Tech Innovators Conference";
  const bannerImage = eventItem.image || AboutHero;

  const [quantity, setQuantity] = useState("1");
  const [selectedTierId, setSelectedTierId] = useState("regular");

  const selectedTier =
    TICKET_TIERS.find((tier) => tier.id === selectedTierId) || TICKET_TIERS[0];
  const qtyNumber = Number(quantity) || 1;
  const ticketsSubtotal = selectedTier.price * qtyNumber;
  const grandTotal = ticketsSubtotal + SERVICE_FEE;

  const handleOrderTicket = () => {
    navigate(`${EVENT_ATTENDEE_BASE_PATH}/events/${eventId}/ticket`, {
      state: {
        booking: {
          title,
          category: eventItem.category || "Conference",
          tierName: selectedTier.name,
          quantity: qtyNumber,
          cost: grandTotal - SERVICE_FEE,
          orderNumber: "207",
          venue: "Land Mark Event Hub, Lagos, Nigeria.",
          date: "23.10.2025",
          time: "10:00 AM",
          eventLength: "3 days",
        },
      },
    });
  };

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

        {/* Banner + Title + Quantity */}
        <section className="mt-6 flex flex-col gap-4">
          <div className="w-full h-48 rounded-[5px] overflow-hidden bg-zinc-100">
            <img
              src={bannerImage}
              alt={title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-1.5 min-w-0">
              <h2 className="text-neutral-900 text-xl font-medium font-poppins leading-snug">
                {title}
              </h2>
              <p className="text-gold-500 text-lg font-bold">
                N{selectedTier.price.toLocaleString("en-NG")}
              </p>
            </div>

            <Select value={quantity} onValueChange={setQuantity}>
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
        <section aria-labelledby="ticket-options-heading" className="mt-7 flex flex-col gap-3">
          <h3
            id="ticket-options-heading"
            className="text-black text-base font-medium"
          >
            Tickets Options
          </h3>

          <div
            role="radiogroup"
            aria-label="Ticket tiers"
            className="p-4 bg-gray-50 rounded-[10px] border border-gray-200 flex flex-col gap-3.5"
          >
            {TICKET_TIERS.map((tier) => {
              const isSelected = selectedTierId === tier.id;
              return (
                <button
                  key={tier.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => setSelectedTierId(tier.id)}
                  className="w-full p-2 rounded-lg flex items-center justify-between gap-3 hover:bg-gray-100/80 transition text-left"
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
        </section>

        {/* Order Summary */}
        <section aria-labelledby="order-summary-heading" className="mt-7 flex flex-col gap-3">
          <h3
            id="order-summary-heading"
            className="text-black text-base font-medium"
          >
            Order Summary
          </h3>

          <div className="p-4 bg-gray-50 rounded-[10px] border border-gray-200 flex flex-col gap-4 text-sm text-zinc-500">
            <div className="flex items-center justify-between gap-4">
              <span className="truncate">
                {qtyNumber} x {title}
              </span>
              <span className="font-semibold shrink-0">
                {formatNairaPlain(ticketsSubtotal)}
              </span>
            </div>

            <div className="flex items-center justify-between gap-4">
              <span>Fees</span>
              <span className="font-semibold shrink-0">
                {formatNairaPlain(SERVICE_FEE)}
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
            onClick={handleOrderTicket}
            className="w-full h-14 px-4 rounded-[30px] bg-black hover:bg-stone-900 text-white text-lg font-bold transition-colors"
          >
            Order ticket
          </button>
        </div>
      </main>
    </div>
  );
}

export default EventAttendeeTicketBooking;
