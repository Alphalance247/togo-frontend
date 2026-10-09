/* eslint-disable react/prop-types */
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Download } from "lucide-react";
import { Layout, LoadingTableRows } from "../components";
import EmptyTableRows from "../components/EmptyTableRows";
import { Pagination } from "../components/Pagination";
import ConfirmModal from "@/components/ui/confirm-modal";
import { usePagination } from "@/hooks/useQueryPagination";
import {
  cancelNyscBooking,
  getNyscBookings,
  getNyscSchedule,
} from "@/services/nysc";
import { toggleLoader } from "@/reducers/loaderReducer";
import { newNotification } from "@/reducers/notificationReducer";
import exportScheduleBookingsPdf from "./scheduleBookingsPdf";
import {
  formatDate,
  formatDateTime,
  formatMoney,
  formatNumber,
  formatPercent,
  formatTime,
  statusStyle,
} from "./utils";

const COLUMNS = 12;

const HEAD =
  "py-3 px-4 text-left text-[11px] font-medium text-[#B1B1B1] whitespace-nowrap";
const CELL = "py-2 px-4 text-left whitespace-nowrap";
const SELECT =
  "bg-[#F3F3F3] outline-none rounded-lg px-2 text-[#343434] font-normal h-9 text-xs";

/** One headline number for the departure (mirrors NyscStatCards). */
const StatCard = ({
  label,
  value,
  hint,
  valueClass = "text-[#343434]",
}) => (
  <div className="bg-white rounded-[10px] p-4 font-poppins min-w-[160px] flex-1">
    <p className="text-[10px] text-[#B1B1B1]">{label}</p>
    <p className={`text-2xl font-semibold mt-1 ${valueClass}`}>{value}</p>
    {hint ? <p className="text-[10px] text-[#B1B1B1] mt-1">{hint}</p> : null}
  </div>
);

/**
 * One departure's bookings: passenger contact details, the fare / service
 * charge split, what was paid and when - with a PDF export for offline use.
 *
 * Reached by clicking a departure on the Manage Schedules table (or an
 * upcoming departure on Routes & Departures).
 */
const NyscScheduleDetail = () => {
  const { scheduleId } = useParams();
  const { token, user } = useSelector((state) => state.user);
  // Staff/superusers are the platform admins (mirrors Sidebar.jsx).
  const canManage = Boolean(user?.is_staff || user?.is_superuser);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [status, setStatus] = useState("");
  const [pendingCancel, setPendingCancel] = useState(null);
  const [exporting, setExporting] = useState(false);

  const { data: schedule, isLoading: isScheduleLoading } = useQuery({
    queryKey: ["nyscSchedule", token, scheduleId],
    queryFn: () => getNyscSchedule(token, scheduleId),
  });

  const {
    data,
    pagination,
    isLoading,
    nextPage,
    previousPage,
    goToPage,
    showType,
    handleShowType,
  } = usePagination(
    ["nyscScheduleBookings", token, scheduleId, status],
    ({ page, page_size }) =>
      getNyscBookings(token, {
        page,
        page_size,
        schedule_id: scheduleId,
        status: status || undefined,
      }),
    { initialPageSize: 10 }
  );

  const bookings = data?.bookings || [];
  const statuses = data?.statuses || [];
  // The status dropdown drives the table; the PDF honours the same filter
  // ("All statuses" exports every booking, "Confirmed" only confirmed, ...).
  const activeStatusLabel = status
    ? statuses.find((option) => option.value === status)?.label || status
    : "All statuses";

  const invalidate = () => {
    [
      "nyscScheduleBookings",
      "nyscSchedule",
      "nyscAdminSchedules",
      "nyscRoutesReport",
      "nyscBookings",
      "nyscAnalytics",
      "nyscAnalyticsSummary",
    ].forEach((key) => queryClient.invalidateQueries({ queryKey: [key] }));
  };

  const confirmCancel = async () => {
    dispatch(toggleLoader(true));
    try {
      await cancelNyscBooking(
        token,
        pendingCancel.booking_id,
        "Cancelled from dashboard"
      );
      invalidate();
      dispatch(
        newNotification({
          message: `${pendingCancel.booking_id} cancelled · seats released`,
          type: "success",
        })
      );
      setPendingCancel(null);
    } catch (error) {
      dispatch(
        newNotification({
          message: error.message || "Failed to cancel the booking",
          type: "error",
        })
      );
    } finally {
      dispatch(toggleLoader(false));
    }
  };

  const handleExportPdf = async () => {
    if (!schedule || exporting) return;
    setExporting(true);
    dispatch(toggleLoader(true));
    try {
      const count = await exportScheduleBookingsPdf({
        token,
        schedule,
        status,
        statusLabel: activeStatusLabel,
      });
      dispatch(
        newNotification({
          message: `PDF downloaded · ${count} ${activeStatusLabel.toLowerCase()} booking(s) exported`,
          type: "success",
        })
      );
    } catch (error) {
      dispatch(
        newNotification({
          message: error.message || "Failed to export the PDF",
          type: "error",
        })
      );
    } finally {
      setExporting(false);
      dispatch(toggleLoader(false));
    }
  };

  const subtitle = schedule
    ? `${schedule.route_display_title || "Departure"} · ${formatDate(
        schedule.departure_date
      )} ${schedule.departure_time || ""}`
    : isScheduleLoading
      ? "Loading departure..."
      : "Departure not found";

  return (
    <div className="w-full poppins">
      <Layout pageTitle="Departure Bookings" pageSubtitle={subtitle}>
        <div className="mt-1 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate("/admin/nysc-analytics/schedules")}
            className="h-9 px-4 rounded-lg border border-gray-200 bg-white text-xs font-medium cursor-pointer hover:bg-gray-50 flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to departures
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-stretch gap-3">
          <StatCard
            label="Total Bookings"
            value={schedule ? formatNumber(schedule.bookings_count) : "—"}
            hint={`${formatNumber(pagination?.total ?? 0)} matching the filters`}
          />
          <StatCard
            label="Seats Booked"
            value={
              schedule
                ? `${formatNumber(schedule.booked_seats)}/${formatNumber(
                    schedule.capacity
                  )}`
                : "—"
            }
            hint={`${formatNumber(schedule?.remaining_seats ?? 0)} seat(s) left`}
          />
          <StatCard
            label="Occupancy"
            value={schedule ? formatPercent(schedule.occupancy_pct) : "—"}
            valueClass="text-[#695E0F]"
          />
          <StatCard
            label="Departure Fare"
            value={formatMoney(schedule?.price)}
            hint="Price per seat · charged exactly as shown"
          />
          <StatCard
            label="Revenue Collected"
            value={formatMoney(schedule?.revenue)}
            hint="Departure fares, paid bookings"
            valueClass="text-[#28A72E]"
          />
        </div>

        <div className="mt-4 overflow-x-auto rounded-[11px] bg-white">
          <table className="min-w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th colSpan={COLUMNS} className="py-3 px-4 text-left">
                  <div className="flex flex-wrap justify-between items-center gap-3">
                    <h2 className="text-lg font-semibold">
                      Bookings on this departure
                    </h2>
                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        value={status}
                        onChange={(event) => setStatus(event.target.value)}
                        className={SELECT}
                      >
                        <option value="">All statuses</option>
                        {statuses.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={handleExportPdf}
                        disabled={exporting || !schedule || pagination?.total === 0}
                        title={`Download the ${activeStatusLabel.toLowerCase()} bookings table as a PDF`}
                        className="h-9 px-4 rounded-lg bg-gold-300 text-xs font-medium text-[#1D1E1D] flex items-center gap-2 cursor-pointer hover:bg-gold-200 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Download className="h-3.5 w-3.5" />
                        {exporting
                          ? "Preparing PDF…"
                          : `Download PDF (${activeStatusLabel})`}
                      </button>
                    </div>
                  </div>
                </th>
              </tr>
              <tr className="border-b border-gray-200 text-gray-600 text-sm">
                <th className={HEAD}>Booking ID</th>
                <th className={HEAD}>Passenger</th>
                <th className={HEAD}>Phone</th>
                <th className={HEAD}>Email</th>
                <th className={HEAD}>Seats</th>
                <th className={HEAD}>Fare</th>
                <th className={HEAD}>Amount Paid</th>
                <th className={HEAD}>Date Paid</th>
                <th className={HEAD}>Time Paid</th>
                <th className={HEAD}>Payment Ref</th>
                <th className={HEAD}>Booked At</th>
                <th className={HEAD}>Actions</th>
              </tr>
            </thead>
            <tbody className="text-sm text-[#343434]">
              {isLoading ? (
                <LoadingTableRows row={6} column={COLUMNS} />
              ) : bookings.length === 0 ? (
                <tr>
                  <td
                    colSpan={COLUMNS}
                    className="py-10 text-center text-gray-500"
                  >
                    No bookings on this departure yet
                  </td>
                </tr>
              ) : (
                <>
                  {bookings.map((booking) => (
                    <tr
                      key={booking.booking_id}
                      className="border-b border-gray-200 hover:bg-gray-50"
                    >
                      <td className={`${CELL} font-medium`}>
                        {booking.booking_id}
                        <div className="mt-1">
                          <span
                            className={`px-2 py-1 rounded-lg text-[11px] ${statusStyle(
                              booking.status
                            )}`}
                          >
                            {booking.status_label}
                          </span>
                        </div>
                      </td>
                      <td className={CELL}>
                        <div>{booking.passenger_name}</div>
                        <div className="text-[10px] text-[#B1B1B1]">
                          #{booking.passenger_id}
                        </div>
                      </td>
                      <td className={CELL}>
                        {booking.passenger_phone || "—"}
                      </td>
                      <td className={CELL}>
                        {booking.passenger_email || "—"}
                      </td>
                      <td className={CELL}>{formatNumber(booking.seats)}</td>
                      <td className={CELL}>{formatMoney(booking.fare_total)}</td>
                      <td className={CELL}>
                        {booking.amount_paid
                          ? formatMoney(booking.amount_paid)
                          : "—"}
                      </td>
                      <td className={CELL}>{formatDate(booking.paid_at)}</td>
                      <td className={CELL}>{formatTime(booking.paid_at)}</td>
                      <td className={`${CELL} text-[11px]`}>
                        {booking.payment_reference || "—"}
                      </td>
                      <td className={CELL}>
                        {formatDateTime(booking.created_at)}
                      </td>
                      <td className={CELL}>
                        {canManage && booking.is_seat_holding ? (
                          <button
                            type="button"
                            onClick={() => setPendingCancel(booking)}
                            className="text-xs text-[#D92D20] cursor-pointer hover:underline"
                          >
                            Cancel
                          </button>
                        ) : (
                          <span className="text-[#B1B1B1]">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                  <EmptyTableRows
                    totalItems={bookings.length}
                    showType={showType}
                  />
                </>
              )}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan={COLUMNS}>
                  {pagination?.total > 0 && (
                    <Pagination
                      showType={showType}
                      handleShowType={handleShowType}
                      total={pagination.total}
                      per_page={bookings.length}
                      totalPages={pagination.totalPages}
                      goToPage={goToPage}
                      nextPage={nextPage}
                      previousPage={previousPage}
                      hasNextPage={pagination.hasNextPage}
                      hasPreviousPage={pagination.hasPreviousPage}
                      currentPage={pagination.currentPage}
                    />
                  )}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        <ConfirmModal
          open={Boolean(pendingCancel)}
          onOpenChange={(open) => !open && setPendingCancel(null)}
          title="Cancel this booking?"
          description={
            pendingCancel
              ? `${pendingCancel.booking_id} (${pendingCancel.passenger_name}) will be cancelled and its ${pendingCancel.seats} seat(s) released back to the departure.`
              : ""
          }
          confirmLabel="Cancel booking"
          onConfirm={confirmCancel}
        />
      </Layout>
    </div>
  );
};

export default NyscScheduleDetail;
