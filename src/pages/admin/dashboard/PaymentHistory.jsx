import dayjs from "dayjs";
import { ChevronLeft, Download, ReceiptText } from "lucide-react";
import { useDispatch } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { useEventBookings } from "@/hooks/useQuery/event-organizer/useEventBookings";
import { getApiErrorMessage } from "@/lib/api-error";
import { cn } from "@/lib/utils";
import { newNotification } from "@/reducers/notificationReducer";

const formatStatus = (raw) => {
  const value = String(raw || "Pending").trim();
  if (!value) return "Pending";
  return value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
};

const formatAmount = (amount, currency) => {
  const num = Number(String(amount ?? 0).replace(/,/g, ""));
  const formatted = Number.isFinite(num)
    ? num.toLocaleString("en-NG")
    : String(amount ?? "0");
  if (!currency || String(currency).toUpperCase() === "NGN") {
    return `₦${formatted}`;
  }
  return `${String(currency).toUpperCase()} ${formatted}`;
};

const toPaymentRecord = (booking) => {
  const attendeeName = [
    booking?.attendee?.first_name,
    booking?.attendee?.last_name,
  ]
    .filter(Boolean)
    .join(" ");
  const email = booking?.attendee?.email || "";
  const status = formatStatus(booking?.payment_status || booking?.booking_status);
  const bookedDateRaw = booking?.paid_at || booking?.date_booked;
  const bookedDate =
    bookedDateRaw && dayjs(bookedDateRaw).isValid()
      ? dayjs(bookedDateRaw).format("MMM D, YYYY • h:mm A")
      : "";

  return {
    id: booking.id,
    name: attendeeName || email || "Attendee",
    email,
    ticketOption: booking?.ticket_option?.name || "",
    quantity: booking?.quantity ?? 0,
    amount: formatAmount(booking?.amount, booking?.currency),
    status,
    isPaid: ["paid", "success", "successful", "completed"].includes(
      status.toLowerCase()
    ),
    reference: booking?.payment_reference || "",
    date: bookedDate,
  };
};

function PaymentHistory() {
  const { eventId, ticketId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const resolvedEventId = eventId || ticketId;
  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useEventBookings(resolvedEventId);

  const records = (data?.results || []).map(toPaymentRecord);

  const handleExportCsv = () => {
    if (records.length === 0) return;

    const escapeCsv = (val) => `"${String(val ?? "").replace(/"/g, '""')}"`;
    const header = [
      "Name",
      "Email",
      "Ticket Option",
      "Quantity",
      "Amount",
      "Status",
      "Reference",
      "Date",
    ];
    const rows = records.map((item) => [
      escapeCsv(item.name),
      escapeCsv(item.email),
      escapeCsv(item.ticketOption),
      escapeCsv(item.quantity),
      escapeCsv(item.amount),
      escapeCsv(item.status),
      escapeCsv(item.reference),
      escapeCsv(item.date),
    ]);
    const csvContent = [header.join(","), ...rows.map((r) => r.join(","))].join(
      "\n"
    );

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "payment-history.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    dispatch(
      newNotification({
        message: "CSV exported",
        extraMessage: "payment-history.csv downloaded.",
        type: "success",
      })
    );
  };

  return (
    <div className="min-h-dvh bg-white flex flex-col">
      <main className="w-full max-w-[440px] mx-auto px-4 pt-5 pb-10 flex-1">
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
              Payment History
            </h1>
          </div>

          <button
            type="button"
            disabled={records.length === 0}
            onClick={handleExportCsv}
            className="h-8 px-3.5 rounded-[10px] bg-stone-900 hover:bg-black text-white text-xs font-normal font-poppins inline-flex items-center gap-1.5 shrink-0 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
        </header>

        {/* Payment Records List */}
        {isLoading ? (
          <div className="mt-7 flex flex-col gap-4 animate-pulse" aria-busy="true">
            {[0, 1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="h-28 w-full rounded-[10px] bg-zinc-100 border border-zinc-200"
              />
            ))}
          </div>
        ) : isError ? (
          <div className="mt-7">
            <ErrorState
              title="Couldn't load payment history"
              description={getApiErrorMessage(error)}
              onRetry={refetch}
              isRetrying={isFetching}
            />
          </div>
        ) : records.length === 0 ? (
          <EmptyState
            icon={ReceiptText}
            title="No payment history yet"
            description="Bookings and payments for this event will show up here."
          />
        ) : (
          <section
            aria-label="Commission payment history"
            className="mt-7 flex flex-col gap-4"
          >
            {records.map((record) => (
              <article
                key={record.id}
                className="px-4 py-5 bg-gray-50 rounded-[10px] border border-gray-300 flex flex-col gap-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-col gap-1 min-w-0">
                    <h2 className="text-zinc-900 text-base font-medium truncate">
                      {record.name}
                    </h2>
                    {record.email && (
                      <p className="text-neutral-600 text-sm font-normal truncate">
                        {record.email}
                      </p>
                    )}
                    {record.ticketOption && (
                      <p className="text-neutral-500 text-xs font-normal truncate">
                        {record.ticketOption}
                        {record.quantity > 0 ? ` × ${record.quantity}` : ""}
                      </p>
                    )}
                  </div>

                  <span
                    className={cn(
                      "px-4 py-2 rounded-[10px] text-sm font-medium shrink-0",
                      record.isPaid
                        ? "bg-emerald-100/60 text-green-600"
                        : "bg-zinc-100 text-neutral-500"
                    )}
                  >
                    {record.status}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <p className="text-black text-lg font-semibold">
                    {record.amount}
                  </p>
                  {record.date && (
                    <span className="text-xs text-neutral-400">
                      {record.date}
                    </span>
                  )}
                </div>
              </article>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}

export default PaymentHistory;
