import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { usePagination } from "@/hooks/useQueryPagination";
import {
  cancelNyscBooking,
  getNyscBookings,
  getNyscRoutesReport,
} from "@/services/nysc";
import { LoadingTableRows } from "../../components";
import EmptyTableRows from "../../components/EmptyTableRows";
import { Pagination } from "../../components/Pagination";
import ConfirmModal from "@/components/ui/confirm-modal";
import { toggleLoader } from "@/reducers/loaderReducer";
import { newNotification } from "@/reducers/notificationReducer";
import {
  formatDate,
  formatNumber,
  formatMoney,
  formatDateTime,
  statusStyle,
} from "../utils";

const COLUMNS = 10;

const HEAD =
  "py-3 px-4 text-left text-[11px] font-medium text-[#B1B1B1] whitespace-nowrap";
const CELL = "py-2 px-4 text-left whitespace-nowrap";
const SELECT =
  "bg-[#F3F3F3] outline-none rounded-lg px-2 text-[#343434] font-normal h-9 text-xs";

/** Paginated NYSC bookings table with status/route/order filters. */
const NyscBookingsTable = () => {
  const { token, user } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const queryClient = useQueryClient();
  // Staff/superusers are the platform admins (mirrors Sidebar.jsx).
  const canManage = Boolean(user?.is_staff || user?.is_superuser);
  const [status, setStatus] = useState("");
  const [routeId, setRouteId] = useState("");
  const [order, setOrder] = useState("recent");
  const [query, setQuery] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [pendingCancel, setPendingCancel] = useState(null);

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
    ["nyscBookings", token, status, routeId, order, query],
    ({ page, page_size }) =>
      getNyscBookings(token, {
        page,
        page_size,
        status: status || undefined,
        route_id: routeId || undefined,
        order,
        search: query || undefined,
      }),
    { initialPageSize: 10 }
  );

  // Route filter options come from the routes report (a small payload).
  const { data: routesData } = useQuery({
    queryKey: ["nyscRoutesReport", token],
    queryFn: () => getNyscRoutesReport(token),
  });

  const bookings = data?.bookings || [];
  const routes = routesData?.routes || [];

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    setQuery(searchInput.trim());
  };

  const confirmCancel = async () => {
    dispatch(toggleLoader(true));
    try {
      await cancelNyscBooking(
        token,
        pendingCancel.booking_id,
        "Cancelled from dashboard"
      );
      queryClient.invalidateQueries({ queryKey: ["nyscBookings"] });
      queryClient.invalidateQueries({ queryKey: ["nyscAdminSchedules"] });
      queryClient.invalidateQueries({ queryKey: ["nyscRoutesReport"] });
      queryClient.invalidateQueries({ queryKey: ["nyscAnalytics"] });
      queryClient.invalidateQueries({ queryKey: ["nyscAnalyticsSummary"] });
      dispatch(
        newNotification({
          message: `${pendingCancel.booking_id} cancelled · seats released`,
          type: "success",
        })
      );
    } catch (error) {
      dispatch(newNotification({ message: error.message, type: "error" }));
    } finally {
      dispatch(toggleLoader(false));
    }
  };

  return (
    <div className="overflow-x-auto rounded-[11px] bg-white">
      <table className="min-w-full">
        <thead>
          <tr>
            <th colSpan={COLUMNS} className="py-3 px-4 text-left">
              <div className="flex flex-wrap justify-between items-center gap-3">
                <h2 className="text-lg font-semibold">NYSC Bookings</h2>
                <div className="flex flex-wrap items-center gap-3">
                  <form
                    onSubmit={handleSearchSubmit}
                    className="flex items-center gap-2"
                  >
                    <input
                      type="text"
                      value={searchInput}
                      onChange={(e) => setSearchInput(e.target.value)}
                      placeholder="Search booking ID, name, email"
                      className="bg-[#F3F3F3] outline-none rounded-lg px-3 h-9 text-xs w-[220px]"
                    />
                    <button
                      type="submit"
                      className="h-9 px-3 rounded-lg bg-gold-300 text-xs cursor-pointer hover:bg-gold-200"
                    >
                      Search
                    </button>
                  </form>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className={SELECT}
                  >
                    <option value="">All statuses</option>
                    {(data?.statuses || []).map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <select
                    value={routeId}
                    onChange={(e) => setRouteId(e.target.value)}
                    className={SELECT}
                  >
                    <option value="">All routes</option>
                    {routes.map((route) => (
                      <option key={route.id} value={route.id}>
                        {route.display_title}
                      </option>
                    ))}
                  </select>
                  <select
                    value={order}
                    onChange={(e) => setOrder(e.target.value)}
                    className={SELECT}
                  >
                    {(data?.orderings || []).map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </th>
          </tr>
          <tr className="border-b border-gray-200 text-gray-600 text-sm">
            <th className={HEAD}>Booking ID</th>
            <th className={HEAD}>Passenger</th>
            <th className={HEAD}>Route</th>
            <th className={HEAD}>Departure</th>
            <th className={HEAD}>Seats</th>
            <th className={HEAD}>Amount</th>
            <th className={HEAD}>Status</th>
            <th className={HEAD}>Payment Ref</th>
            <th className={HEAD}>Booked On</th>
            <th className={HEAD}>Actions</th>
          </tr>
        </thead>
        <tbody className="text-sm text-[#343434]">
          {isLoading ? (
            <LoadingTableRows row={8} column={COLUMNS} />
          ) : bookings.length === 0 ? (
            <tr>
              <td colSpan={COLUMNS} className="py-10 text-center text-gray-500">
                No data available
              </td>
            </tr>
          ) : (
            <>
              {bookings.map((booking) => (
                <tr
                  key={booking.booking_id}
                  className="border-b border-gray-200 hover:bg-gray-50"
                >
                  <td className={`${CELL} font-medium`}>{booking.booking_id}</td>
                  <td className={CELL}>
                    <div>{booking.passenger_name}</div>
                    <div className="text-[10px] text-[#B1B1B1]">
                      {booking.passenger_email}
                    </div>
                    {booking.passenger_phone ? (
                      <div className="text-[10px] text-[#B1B1B1]">
                        {booking.passenger_phone}
                      </div>
                    ) : null}
                  </td>
                  <td className={CELL}>
                    <div>{booking.route_name}</div>
                    <div className="text-[10px] text-[#B1B1B1]">
                      {booking.pickup_state} → {booking.orientation_state}
                    </div>
                  </td>
                  <td className={CELL}>
                    <div>{formatDate(booking.departure_date)}</div>
                    <div className="text-[10px] text-[#B1B1B1]">
                      {booking.departure_time}
                    </div>
                  </td>
                  <td className={CELL}>{formatNumber(booking.seats)}</td>
                  <td className={CELL}>{formatMoney(booking.total_price)}</td>
                  <td className={CELL}>
                    <span
                      className={`px-2 py-1 rounded-lg text-[11px] ${statusStyle(
                        booking.status
                      )}`}
                    >
                      {booking.status_label}
                    </span>
                  </td>
                  <td className={`${CELL} text-[11px]`}>
                    {booking.payment_reference || "—"}
                  </td>
                  <td className={CELL}>{formatDateTime(booking.created_at)}</td>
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
              <EmptyTableRows totalItems={bookings.length} showType={showType} />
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
    </div>
  );
};

export default NyscBookingsTable;
