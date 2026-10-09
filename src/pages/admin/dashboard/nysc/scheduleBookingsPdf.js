import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import moment from "moment";
import { getNyscBookings } from "@/services/nysc";

/**
 * Offline export of a departure's bookings table.
 *
 * The PDF carries the same columns as the detail page (passenger name, phone,
 * email, seats, fare, amount paid, date/time paid, payment reference, status,
 * booked at) plus the schedule header and totals, so it can be printed or
 * filed without the dashboard.
 */

// The backend caps a page at 200 rows; walk the pages to export *every*
// booking on the departure (50 pages x 200 rows = 10,000 bookings max).
const PAGE_SIZE = 200;
const MAX_PAGES = 50;

const HEADERS = [
  "Booking ID",
  "Passenger",
  "Phone",
  "Email",
  "Seats",
  "Fare",
  "Amount Paid",
  "Date Paid",
  "Time Paid",
  "Payment Ref",
  "Status",
  "Booked At",
];

/** jsPDF ships WinAnsi core fonts: no ₦ / arrows, so normalise the glyphs. */
const text = (value) =>
  String(value ?? "")
    .replace(/₦/g, "NGN ")
    .replace(/→/g, "->")
    .replace(/[^\u0020-\u007E\u00A0-\u00FF]/g, "");

const money = (value) => {
  const amount = Number(value || 0);
  return `NGN ${amount.toLocaleString("en-NG", { maximumFractionDigits: 2 })}`;
};

const date = (value) => (value ? moment(value).format("DD MMM YYYY") : "-");
const time = (value) => (value ? moment(value).format("HH:mm") : "-");
const dateTime = (value) =>
  value ? moment(value).format("DD MMM YYYY, HH:mm") : "-";

/** Every booking on the departure *for the chosen status filter*, not just
 * the rows on the current page. An empty status exports every booking. */
const fetchAllBookings = async (token, scheduleId, { status } = {}) => {
  const rows = [];
  let page = 1;
  let totalPages = 1;
  do {
    const response = await getNyscBookings(token, {
      page,
      page_size: PAGE_SIZE,
      schedule_id: scheduleId,
      status: status || undefined,
      order: "oldest",
    });
    rows.push(...(response?.data?.bookings || []));
    totalPages = response?.pagination?.total_pages || 1;
    page += 1;
  } while (page <= totalPages && page <= MAX_PAGES);
  return rows;
};

const toRow = (booking) => [
  booking.booking_id,
  booking.passenger_name,
  booking.passenger_phone || "-",
  booking.passenger_email || "-",
  String(booking.seats ?? 0),
  money(booking.fare_total),
  booking.amount_paid ? money(booking.amount_paid) : "-",
  date(booking.paid_at),
  time(booking.paid_at),
  booking.payment_reference || "-",
  booking.status_label || booking.status || "-",
  dateTime(booking.created_at),
];

const fileNameFor = (schedule, statusLabel) => {
  const slug = text(schedule.route_display_title || schedule.route_name || "nysc")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  const filter =
    text(statusLabel || "All")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "all";
  return `nysc-bookings-${slug || "departure"}-${
    schedule.departure_date || "export"
  }-${filter}.pdf`;
};

/**
 * Build (and download) the bookings PDF for one departure.
 *
 * @param {{token: string, schedule: object, status?: string, statusLabel?: string}} params - the admin token, the
 *   schedule snapshot (the endpoint fetches the bookings itself) and the
 *   status filter to honour ("All statuses" exports every booking).
 * @returns {Promise<number>} the number of bookings written to the PDF.
 */
export const exportScheduleBookingsPdf = async ({
  token,
  schedule,
  status,
  statusLabel,
}) => {
  const bookings = await fetchAllBookings(token, schedule.id, { status });

  const doc = new jsPDF({
    orientation: "landscape",
    unit: "mm",
    format: "a4",
  });

  const totals = bookings.reduce(
    (acc, booking) => {
      acc.seats += Number(booking.seats || 0);
      acc.fare += Number(booking.fare_total || 0);
      acc.paid += Number(booking.amount_paid || 0);
      return acc;
    },
    { seats: 0, fare: 0, paid: 0 }
  );

  doc.setTextColor(30);
  doc.setFontSize(14);
  doc.text("To Go - NYSC Departure Bookings", 14, 14);

  doc.setFontSize(9);
  doc.setTextColor(80);
  doc.text(
    text(
      `Route: ${
        schedule.route_display_title || schedule.route_name || "-"
      }   Departure: ${date(schedule.departure_date)} ${
        schedule.departure_time || ""
      }   Pickup: ${schedule.pickup_location || "-"}`
    ),
    14,
    22
  );
  doc.text(
    text(
      `Fare per seat: ${money(schedule.price)}   Capacity: ${
        schedule.capacity ?? "-"
      }   Booked seats: ${schedule.booked_seats ?? "-"}   Bookings: ${
        bookings.length
      }   Revenue collected: ${money(schedule.revenue)}`
    ),
    14,
    28
  );
  doc.text(
    text(
      `Generated: ${moment().format("DD MMM YYYY, HH:mm")}   Showing: ${
        statusLabel || "All statuses"
      }`
    ),
    14,
    34
  );

  autoTable(doc, {
    head: [HEADERS],
    body: bookings.map(toRow),
    foot: [
      [
        "",
        "Total",
        "",
        "",
        String(totals.seats),
        money(totals.fare),
        money(totals.paid),
        "",
        "",
        "",
        "",
      ],
    ],
    startY: 40,
    theme: "grid",
    margin: { top: 40, right: 14, bottom: 16, left: 14 },
    styles: {
      font: "helvetica",
      fontSize: 7,
      cellPadding: 2,
      overflow: "linebreak",
      textColor: [40, 40, 40],
      lineColor: [220, 220, 220],
      lineWidth: 0.1,
    },
    headStyles: {
      fillColor: [105, 94, 15],
      textColor: 255,
      fontStyle: "bold",
    },
    footStyles: {
      fillColor: [240, 240, 240],
      textColor: 40,
      fontStyle: "bold",
    },
    alternateRowStyles: { fillColor: [249, 249, 249] },
    // Widths stay on "auto" so autotable can fit the 12 columns to the
    // landscape page; only the alignment is pinned per column.
    columnStyles: {
      4: { halign: "right" },
      5: { halign: "right" },
      6: { halign: "right" },
      8: { halign: "center" },
    },
  });

  // Page numbers once every page exists.
  const totalPages = doc.getNumberOfPages();
  for (let page = 1; page <= totalPages; page += 1) {
    doc.setPage(page);
    doc.setFontSize(8);
    doc.setTextColor(150);
    doc.text(
      `Page ${page} of ${totalPages}`,
      doc.internal.pageSize.getWidth() - 14,
      doc.internal.pageSize.getHeight() - 8,
      { align: "right" }
    );
  }

  doc.save(fileNameFor(schedule, statusLabel));
  return bookings.length;
};

export default exportScheduleBookingsPdf;
