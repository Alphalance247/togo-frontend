import { useMemo, useState } from "react";
import dayjs from "dayjs";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ReceiptText,
  Search,
  X,
} from "lucide-react";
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
    phone: booking?.attendee?.phone_no || "",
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

  const [searchQuery, setSearchQuery] = useState("");
  const resolvedEventId = eventId || ticketId;
  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useEventBookings(resolvedEventId);

  const records = useMemo(
    () => (data?.results || []).map(toPaymentRecord),
    [data]
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredRecords = useMemo(() => {
    if (!normalizedQuery) return records;
    return records.filter(
      (item) =>
        item.name.toLowerCase().includes(normalizedQuery) ||
        item.email.toLowerCase().includes(normalizedQuery) ||
        item.reference.toLowerCase().includes(normalizedQuery)
    );
  }, [records, normalizedQuery]);

  const handleExportCsv = () => {
    if (filteredRecords.length === 0) return;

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
    const rows = filteredRecords.map((item) => [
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
            disabled={filteredRecords.length === 0}
            onClick={handleExportCsv}
            className="h-8 px-3.5 rounded-[10px] bg-stone-900 hover:bg-black text-white text-xs font-normal font-poppins inline-flex items-center gap-1.5 shrink-0 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
        </header>

        {/* Search Bar */}
        {!isLoading && !isError && records.length > 0 && (
          <div className="mt-5 relative">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by attendee name..."
              aria-label="Search payment history by attendee name"
              className="w-full h-11 pl-10 pr-10 rounded-[10px] bg-gray-50 border border-gray-300 text-sm text-zinc-900 placeholder:text-neutral-400 font-poppins focus:outline-none focus:border-stone-900 focus:bg-white transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-neutral-400 hover:text-zinc-800 hover:bg-zinc-200/70 transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}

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
        ) : filteredRecords.length === 0 ? (
          <EmptyState
            icon={Search}
            title="No matching tickets"
            description={`No attendee found matching "${searchQuery.trim()}".`}
            action={
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="px-4 py-2 rounded-[10px] bg-stone-900 text-white text-xs font-medium font-poppins hover:bg-black transition-colors"
              >
                Clear search
              </button>
            }
          />
        ) : (
          <section
            aria-label="Commission payment history"
            className="mt-5 flex flex-col gap-4"
          >
            {filteredRecords.map((record) => (
              <button
                key={record.id}
                type="button"
                onClick={() =>
                  navigate(
                    `/admin/dashboard/event-organizers/tickets/${resolvedEventId}/payment-history/${record.id}`,
                    { state: { record } }
                  )
                }
                className="w-full text-left px-4 py-5 bg-gray-50 hover:bg-gray-100/90 active:scale-[0.99] rounded-[10px] border border-gray-300 flex flex-col gap-3 transition"
              >
                <div className="flex items-start justify-between gap-3 w-full">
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

                <div className="flex items-center justify-between gap-2 w-full">
                  <p className="text-black text-lg font-semibold">
                    {record.amount}
                  </p>
                  <div className="inline-flex items-center gap-1.5 text-xs text-neutral-400">
                    {record.date && <span>{record.date}</span>}
                    <ChevronRight className="w-4 h-4 text-neutral-400 shrink-0" />
                  </div>
                </div>
              </button>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}

export default PaymentHistory;
