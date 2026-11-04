// /* eslint-disable react/prop-types */
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useSelector, useDispatch } from "react-redux";
// import { useQueryClient } from "@tanstack/react-query";
// import { usePagination } from "@/hooks/useQueryPagination";
// import {
//   cancelNyscSchedule,
//   deleteNyscSchedule,
//   getNyscAdminSchedules,
//   updateNyscSchedule,
// } from "@/services/nysc";
// import { LoadingTableRows } from "../../components";
// import EmptyTableRows from "../../components/EmptyTableRows";
// import { Pagination } from "../../components/Pagination";
// import ConfirmModal from "@/components/ui/confirm-modal";
// import { toggleLoader } from "@/reducers/loaderReducer";
// import { newNotification } from "@/reducers/notificationReducer";
// import { Ban, Eye, EyeOff, Pencil, Trash2 } from "lucide-react";
// import NyscRowActions from "./NyscRowActions";
// import { formatDate, formatMoney, formatNumber, formatPercent } from "../utils";

// const COLUMNS = 13;

// const HEAD =
//   "py-3 px-4 text-left text-[11px] font-medium text-[#B1B1B1] whitespace-nowrap";
// const CELL = "py-3 px-4 text-left whitespace-nowrap text-sm text-[#343434]";
// const SELECT =
//   "bg-[#F3F3F3] outline-none rounded-lg px-2 text-[#343434] font-normal h-9 text-xs";

// const SCHEDULE_STATUS_STYLES = {
//   SCHEDULED: "text-[#28A72E] bg-[#EAF7EB]",
//   DEPARTED: "text-[#695E0F] bg-[#FCF8DE]",
//   CANCELLED: "text-[#D92D20] bg-[#FDECEA]",
//   COMPLETED: "text-[#1D1E1D] bg-[#EAEAEA]",
// };

// /**
//  * Departure management table: filters, pagination and the edit / cancel /
//  * hide / delete actions (gated behind `canManage` for admins).
//  *
//  * Bookings and revenue moved here from the Routes & Departures page so every
//  * figure is per-departure. Clicking a row opens the departure's bookings
//  * detail page (passenger list + PDF export).
//  */
// const NyscSchedulesTable = ({ canManage, onEdit, onCreate, routes = [] }) => {
//   const { token } = useSelector((state) => state.user);
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const queryClient = useQueryClient();

//   const [routeId, setRouteId] = useState("");
//   const [status, setStatus] = useState("");
//   const [upcoming, setUpcoming] = useState("");
//   const [pendingCancel, setPendingCancel] = useState(null);
//   const [pendingDelete, setPendingDelete] = useState(null);

//   const {
//     data,
//     pagination,
//     isLoading,
//     nextPage,
//     previousPage,
//     goToPage,
//     showType,
//     handleShowType,
//   } = usePagination(
//     ["nyscAdminSchedules", token, routeId, status, upcoming],
//     ({ page, page_size }) =>
//       getNyscAdminSchedules(token, {
//         page,
//         page_size,
//         route_id: routeId || undefined,
//         status: status || undefined,
//         upcoming: upcoming || undefined,
//       }),
//     { initialPageSize: 10 }
//   );

//   const schedules = data?.schedules || [];
//   const statuses = data?.statuses || [];

//   // Row click (and the "View bookings" action) open the departure detail page.
//   const openDetail = (schedule) =>
//     navigate(`/admin/nysc-analytics/schedules/${schedule.id}`);

//   const invalidate = () => {
//     queryClient.invalidateQueries({ queryKey: ["nyscAdminSchedules"] });
//     queryClient.invalidateQueries({ queryKey: ["nyscAdminRoutes"] });
//     queryClient.invalidateQueries({ queryKey: ["nyscRoutesReport"] });
//     queryClient.invalidateQueries({ queryKey: ["nyscAnalytics"] });
//     queryClient.invalidateQueries({ queryKey: ["nyscAnalyticsSummary"] });
//   };

//   const toggleActive = async (schedule) => {
//     dispatch(toggleLoader(true));
//     try {
//       await updateNyscSchedule(token, schedule.id, {
//         is_active: !schedule.is_active,
//       });
//       invalidate();
//       dispatch(
//         newNotification({
//           message: schedule.is_active
//             ? "Departure hidden from customers"
//             : "Departure is live again",
//           type: "success",
//         })
//       );
//     } catch (error) {
//       dispatch(newNotification({ message: error.message, type: "error" }));
//     } finally {
//       dispatch(toggleLoader(false));
//     }
//   };

//   const confirmCancel = async () => {
//     const result = await cancelNyscSchedule(
//       token,
//       pendingCancel.id,
//       "Cancelled by operations"
//     );
//     invalidate();
//     dispatch(
//       newNotification({
//         message: `Departure cancelled · ${result.cancelled_bookings} booking(s) released`,
//         type: "success",
//       })
//     );
//   };

//   const confirmDelete = async () => {
//     await deleteNyscSchedule(token, pendingDelete.id);
//     invalidate();
//     dispatch(
//       newNotification({ message: "Departure deleted", type: "success" })
//     );
//   };

//   return (
//     <>
//       <div className="overflow-x-auto rounded-[11px] bg-white">
//         <table className="min-w-full">
//           <thead>
//             <tr className="border-b border-gray-200">
//               <th colSpan={COLUMNS} className="py-3 px-4 text-left">
//                 <div className="flex flex-wrap justify-between items-center gap-3">
//                   <h2 className="text-lg font-semibold">Departures</h2>
//                   <div className="flex flex-wrap items-center gap-3">
//                     <select
//                       value={routeId}
//                       onChange={(e) => setRouteId(e.target.value)}
//                       className={SELECT}
//                     >
//                       <option value="">All routes</option>
//                       {routes.map((route) => (
//                         <option key={route.id} value={route.id}>
//                           {route.display_title}
//                         </option>
//                       ))}
//                     </select>
//                     <select
//                       value={status}
//                       onChange={(e) => setStatus(e.target.value)}
//                       className={SELECT}
//                     >
//                       <option value="">All statuses</option>
//                       {statuses.map((option) => (
//                         <option key={option.value} value={option.value}>
//                           {option.label}
//                         </option>
//                       ))}
//                     </select>
//                     <select
//                       value={upcoming}
//                       onChange={(e) => setUpcoming(e.target.value)}
//                       className={SELECT}
//                     >
//                       <option value="">Any date</option>
//                       <option value="true">Upcoming</option>
//                       <option value="false">Past</option>
//                     </select>
//                     {canManage ? (
//                       <button
//                         type="button"
//                         onClick={onCreate}
//                         className="h-9 px-3 rounded-lg bg-gold-300 text-xs cursor-pointer hover:bg-gold-200"
//                       >
//                         + New departure
//                       </button>
//                     ) : null}
//                   </div>
//                 </div>
//               </th>
//             </tr>
//             <tr className="border-b border-gray-200">
//               <th className={HEAD}>Route</th>
//               <th className={HEAD}>Departure</th>
//               <th className={HEAD}>Arrival</th>
//               <th className={HEAD}>Fare</th>
//               <th className={HEAD}>Pickup Location</th>
//               <th className={HEAD}>Seats</th>
//               <th className={HEAD}>Occupancy</th>
//               <th className={HEAD}>Status</th>
//               <th className={HEAD}>Visibility</th>
//               <th className={HEAD}>Notes</th>
//               <th className={HEAD}>Bookings</th>
//               <th className={HEAD}>Revenue</th>
//               <th className={HEAD}>Actions</th>
//             </tr>
//           </thead>
//           <tbody className="text-sm text-[#343434]">
//             {isLoading ? (
//               <LoadingTableRows row={6} column={COLUMNS} />
//             ) : schedules.length === 0 ? (
//               <tr>
//                 <td colSpan={COLUMNS} className="py-10 text-center text-gray-500">
//                   No departures found
//                 </td>
//               </tr>
//             ) : (
//               <>
//                 {schedules.map((schedule) => (
//                   <tr
//                     key={schedule.id}
//                     onClick={() => openDetail(schedule)}
//                     title="View bookings"
//                     className="border-b border-gray-200 hover:bg-gray-50 cursor-pointer"
//                   >
//                     <td className={CELL}>
//                       <div className="font-medium">
//                         {schedule.route_display_title}
//                       </div>
//                       <div className="text-[10px] text-[#B1B1B1]">
//                         #{schedule.id}
//                       </div>
//                     </td>
//                     <td className={CELL}>
//                       <div>{formatDate(schedule.departure_date)}</div>
//                       <div className="text-[10px] text-[#B1B1B1]">
//                         {schedule.departure_time}
//                       </div>
//                     </td>
//                     <td className={CELL}>
//                       {schedule.arrival_date ? (
//                         <>
//                           <div>{formatDate(schedule.arrival_date)}</div>
//                           <div className="text-[10px] text-[#B1B1B1]">
//                             {schedule.arrival_time || "—"}
//                           </div>
//                         </>
//                       ) : (
//                         <span className="text-[#B1B1B1]">—</span>
//                       )}
//                     </td>
//                     <td className={CELL}>{formatMoney(schedule.price)}</td>
//                     <td className={CELL}>
//                       <div className="max-w-[160px] truncate">
//                         {schedule.pickup_location || "—"}
//                       </div>
//                     </td>
//                     <td className={CELL}>
//                       {formatNumber(schedule.booked_seats)}/
//                       {formatNumber(schedule.capacity)}
//                       <div className="text-[10px] text-[#B1B1B1]">
//                         {formatNumber(schedule.remaining_seats)} left
//                       </div>
//                     </td>
//                     <td className={CELL}>
//                       <div className="h-2 w-[90px] rounded bg-[#F3F3F3]">
//                         <div
//                           className="h-2 rounded bg-[#695E0F]"
//                           style={{
//                             width: `${Math.min(
//                               schedule.occupancy_pct || 0,
//                               100
//                             )}%`,
//                           }}
//                         />
//                       </div>
//                       <div className="text-[10px] text-[#B1B1B1] mt-1">
//                         {formatPercent(schedule.occupancy_pct)}
//                       </div>
//                     </td>
//                     <td className={CELL}>
//                       <span
//                         className={`px-2 py-1 rounded-lg text-[11px] ${
//                           SCHEDULE_STATUS_STYLES[schedule.status] ||
//                           "text-[#343434] bg-[#F3F3F3]"
//                         }`}
//                       >
//                         {schedule.status_label}
//                       </span>
//                     </td>
//                     <td className={CELL}>
//                       {schedule.is_active ? "Visible" : "Hidden"}
//                       {schedule.bookings_enabled ? null : (
//                         <div className="text-[10px] text-[#B98900]">
//                           booking disabled
//                         </div>
//                       )}
//                     </td>
//                     <td className={CELL}>
//                       <div className="max-w-[180px] truncate">
//                         {schedule.notes || "—"}
//                       </div>
//                       {schedule.unavailability_reason ? (
//                         <div className="text-[10px] text-[#B98900] max-w-[180px] truncate">
//                           {schedule.unavailability_reason}
//                         </div>
//                       ) : null}
//                     </td>
//                     <td className={CELL}>
//                       {formatNumber(schedule.bookings_count)}
//                       <div className="text-[10px] text-[#B1B1B1]">booking(s)</div>
//                     </td>
//                     <td className={CELL}>
//                       {formatMoney(schedule.revenue)}
//                       <div className="text-[10px] text-[#B1B1B1]">collected</div>
//                     </td>
//                     <td
//                       className={CELL}
//                       onClick={(event) => event.stopPropagation()}
//                     >
//                       {canManage ? (
//                         <NyscRowActions
//                           title="Departure actions"
//                           actions={[
//                             {
//                               label: "View bookings",
//                               icon: Eye,
//                               onClick: () => openDetail(schedule),
//                             },
//                             {
//                               label: "Edit",
//                               icon: Pencil,
//                               onClick: () => onEdit(schedule),
//                             },
//                             {
//                               label: "Cancel",
//                               icon: Ban,
//                               disabled:
//                                 schedule.status !== "SCHEDULED" ||
//                                 !schedule.is_active,
//                               onClick: () => setPendingCancel(schedule),
//                             },
//                             {
//                               label: schedule.is_active ? "Hide" : "Show",
//                               icon: schedule.is_active ? EyeOff : Eye,
//                               onClick: () => toggleActive(schedule),
//                             },
//                             {
//                               label: "Delete",
//                               icon: Trash2,
//                               danger: true,
//                               onClick: () => setPendingDelete(schedule),
//                             },
//                           ]}
//                         />
//                       ) : (
//                         <span className="text-[#B1B1B1]">—</span>
//                       )}
//                     </td>
//                   </tr>
//                 ))}
//                 <EmptyTableRows
//                   totalItems={schedules.length}
//                   showType={showType}
//                 />
//               </>
//             )}
//           </tbody>
//           <tfoot>
//             <tr>
//               <td colSpan={COLUMNS}>
//                 {pagination?.total > 0 && (
//                   <Pagination
//                     showType={showType}
//                     handleShowType={handleShowType}
//                     total={pagination.total}
//                     per_page={schedules.length}
//                     totalPages={pagination.totalPages}
//                     goToPage={goToPage}
//                     nextPage={nextPage}
//                     previousPage={previousPage}
//                     hasNextPage={pagination.hasNextPage}
//                     hasPreviousPage={pagination.hasPreviousPage}
//                     currentPage={pagination.currentPage}
//                   />
//                 )}
//               </td>
//             </tr>
//           </tfoot>
//         </table>
//       </div>

//       <ConfirmModal
//         open={Boolean(pendingCancel)}
//         onOpenChange={(open) => !open && setPendingCancel(null)}
//         title="Cancel this departure?"
//         description={
//           pendingCancel
//             ? `${pendingCancel.route_display_title} on ${formatDate(
//                 pendingCancel.departure_date
//               )} will stop taking bookings and every open booking on it will be cancelled (seats released).`
//             : ""
//         }
//         confirmLabel="Cancel departure"
//         onConfirm={confirmCancel}
//       />

//       <ConfirmModal
//         open={Boolean(pendingDelete)}
//         onOpenChange={(open) => !open && setPendingDelete(null)}
//         title="Delete this departure?"
//         description={
//           pendingDelete
//             ? "Departures with bookings cannot be deleted - cancel those instead."
//             : ""
//         }
//         confirmLabel="Delete"
//         onConfirm={confirmDelete}
//       />
//     </>
//   );
// };

// export default NyscSchedulesTable;



/* eslint-disable react/prop-types */

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useQueryClient } from "@tanstack/react-query";
import { usePagination } from "@/hooks/useQueryPagination";

import {
  cancelNyscSchedule,
  deleteNyscSchedule,
  getNyscAdminSchedules,
  updateNyscSchedule,
  assignDriverToNYSCSchedule,
} from "@/services/nysc";

import { getPartnerDrivers } from "@/services/partner";

import { LoadingTableRows } from "../../components";
import EmptyTableRows from "../../components/EmptyTableRows";
import { Pagination } from "../../components/Pagination";

import ConfirmModal from "@/components/ui/confirm-modal";

import { toggleLoader } from "@/reducers/loaderReducer";
import { newNotification } from "@/reducers/notificationReducer";

import {
  Ban,
  Eye,
  EyeOff,
  Pencil,
  Trash2,
  UserPlus,
} from "lucide-react";

import NyscRowActions from "./NyscRowActions";

import {
  formatDate,
  formatMoney,
  formatNumber,
  formatPercent,
} from "../utils";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const COLUMNS = 14;

const HEAD =
  "py-3 px-4 text-left text-[11px] font-medium text-[#B1B1B1] whitespace-nowrap";

const CELL =
  "py-3 px-4 text-left whitespace-nowrap text-sm text-[#343434]";

const SELECT =
  "bg-[#F3F3F3] outline-none rounded-lg px-2 text-[#343434] font-normal h-9 text-xs";

const SCHEDULE_STATUS_STYLES = {
  SCHEDULED: "text-[#28A72E] bg-[#EAF7EB]",
  DEPARTED: "text-[#695E0F] bg-[#FCF8DE]",
  CANCELLED: "text-[#D92D20] bg-[#FDECEA]",
  COMPLETED: "text-[#1D1E1D] bg-[#EAEAEA]",
};

/**
 * Normalize API driver responses into an array.
 */
const normalizeDrivers = (response) => {
  if (Array.isArray(response)) {
    return response;
  }

  if (!response || typeof response !== "object") {
    return [];
  }

  if (Array.isArray(response.drivers)) {
    return response.drivers;
  }

  if (Array.isArray(response.results)) {
    return response.results;
  }

  if (Array.isArray(response.data)) {
    return response.data;
  }

  if (Array.isArray(response.data?.drivers)) {
    return response.data.drivers;
  }

  if (Array.isArray(response.data?.results)) {
    return response.data.results;
  }

  return [];
};

/**
 * Departure management table:
 * - Filters
 * - Pagination
 * - Edit
 * - Cancel
 * - Hide / Show
 * - Delete
 * - Assign Driver
 *
 * Clicking a row opens the departure's bookings detail page.
 */
const NyscSchedulesTable = ({
  canManage,
  onEdit,
  onCreate,
  routes = [],
}) => {
  const { token } = useSelector((state) => state.user);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // Filters
  const [routeId, setRouteId] = useState("");
  const [status, setStatus] = useState("");
  const [upcoming, setUpcoming] = useState("");

  // Confirmation modal states
  const [pendingCancel, setPendingCancel] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);

  // Driver assignment states
  const [drivers, setDrivers] = useState([]);
  const [driversLoading, setDriversLoading] = useState(false);
  const [driversError, setDriversError] = useState(null);

  const [assignOpen, setAssignOpen] = useState(false);
  const [assigningSchedule, setAssigningSchedule] = useState(null);
  const [selectedDriver, setSelectedDriver] = useState("");
  const [assignSubmitting, setAssignSubmitting] = useState(false);

  // Fetch paginated schedules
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
    ["nyscAdminSchedules", token, routeId, status, upcoming],
    ({ page, page_size }) =>
      getNyscAdminSchedules(token, {
        page,
        page_size,
        route_id: routeId || undefined,
        status: status || undefined,
        upcoming: upcoming || undefined,
      }),
    { initialPageSize: 10 },
  );

  const schedules = data?.schedules || [];
  const statuses = data?.statuses || [];

  // Open departure detail page
  const openDetail = (schedule) => {
    navigate(`/admin/nysc-analytics/schedules/${schedule.id}`);
  };

  // Invalidate related queries
  const invalidate = () => {
    queryClient.invalidateQueries({
      queryKey: ["nyscAdminSchedules"],
    });

    queryClient.invalidateQueries({
      queryKey: ["nyscAdminRoutes"],
    });

    queryClient.invalidateQueries({
      queryKey: ["nyscRoutesReport"],
    });

    queryClient.invalidateQueries({
      queryKey: ["nyscAnalytics"],
    });

    queryClient.invalidateQueries({
      queryKey: ["nyscAnalyticsSummary"],
    });
  };

  // ==========================================
  // DRIVER ASSIGNMENT
  // ==========================================

  // Fetch drivers scoped to the partner
  const fetchDrivers = async () => {
    setDriversLoading(true);
    setDriversError(null);
    setDrivers([]);

    try {
      const response = await getPartnerDrivers(token);

      const driverList = normalizeDrivers(response);

      setDrivers(
        driverList.filter(
          (driver) =>
            driver &&
            driver.id != null &&
            driver.phone_no,
        ),
      );
    } catch (err) {
      const message =
        err.message || "Failed to load drivers";

      setDriversError(message);

      dispatch(
        newNotification({
          message,
          type: "error",
        }),
      );
    } finally {
      setDriversLoading(false);
    }
  };

  // Open driver assignment dialog
  const handleAssignDriver = (schedule) => {
    setAssigningSchedule(schedule);
    setSelectedDriver("");
    setDrivers([]);
    setDriversError(null);
    setAssignOpen(true);

    fetchDrivers();
  };

  // Get selected driver
  const selectedDriverObject = drivers.find(
    (driver) =>
      String(driver.id) === String(selectedDriver),
  );

  // Confirm driver assignment
  const handleConfirmAssign = async () => {
    if (!assigningSchedule || !selectedDriverObject) {
      return;
    }

    setAssignSubmitting(true);

    try {
      await assignDriverToNYSCSchedule(
        token,
        assigningSchedule.id,
        selectedDriverObject.phone_no,
      );

      dispatch(
        newNotification({
          message: "Driver assigned successfully",
          type: "success",
        }),
      );

      // Refresh departures and analytics
      invalidate();

      // Close dialog and reset states
      setAssignOpen(false);
      setAssigningSchedule(null);
      setSelectedDriver("");
      setDrivers([]);
      setDriversError(null);
    } catch (err) {
      dispatch(
        newNotification({
          message:
            err.message || "Failed to assign driver",
          type: "error",
        }),
      );
    } finally {
      setAssignSubmitting(false);
    }
  };

  // Handle assignment dialog visibility
  const handleAssignDialogChange = (open) => {
    if (!open && assignSubmitting) {
      return;
    }

    setAssignOpen(open);

    if (!open) {
      setAssigningSchedule(null);
      setSelectedDriver("");
      setDrivers([]);
      setDriversError(null);
    }
  };

  // ==========================================
  // SCHEDULE ACTIONS
  // ==========================================

  // Toggle departure visibility
  const toggleActive = async (schedule) => {
    dispatch(toggleLoader(true));

    try {
      await updateNyscSchedule(token, schedule.id, {
        is_active: !schedule.is_active,
      });

      invalidate();

      dispatch(
        newNotification({
          message: schedule.is_active
            ? "Departure hidden from customers"
            : "Departure is live again",
          type: "success",
        }),
      );
    } catch (error) {
      dispatch(
        newNotification({
          message: error.message,
          type: "error",
        }),
      );
    } finally {
      dispatch(toggleLoader(false));
    }
  };

  // Cancel departure
  const confirmCancel = async () => {
    if (!pendingCancel) return;

    try {
      const result = await cancelNyscSchedule(
        token,
        pendingCancel.id,
        "Cancelled by operations",
      );

      invalidate();

      dispatch(
        newNotification({
          message: `Departure cancelled · ${
            result.cancelled_bookings
          } booking(s) released`,
          type: "success",
        }),
      );

      setPendingCancel(null);
    } catch (error) {
      dispatch(
        newNotification({
          message:
            error.message || "Failed to cancel departure",
          type: "error",
        }),
      );
    }
  };

  // Delete departure
  const confirmDelete = async () => {
    if (!pendingDelete) return;

    try {
      await deleteNyscSchedule(token, pendingDelete.id);

      invalidate();

      dispatch(
        newNotification({
          message: "Departure deleted",
          type: "success",
        }),
      );

      setPendingDelete(null);
    } catch (error) {
      dispatch(
        newNotification({
          message:
            error.message || "Failed to delete departure",
          type: "error",
        }),
      );
    }
  };

  return (
    <>
      <div className="overflow-x-auto rounded-[11px] bg-white">
        <table className="min-w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th colSpan={COLUMNS} className="py-3 px-4 text-left">
                <div className="flex flex-wrap justify-between items-center gap-3">
                  <h2 className="text-lg font-semibold">Departures</h2>
                  <div className="flex flex-wrap items-center gap-3">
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
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                      className={SELECT}
                    >
                      <option value="">All statuses</option>
                      {statuses.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    <select
                      value={upcoming}
                      onChange={(e) => setUpcoming(e.target.value)}
                      className={SELECT}
                    >
                      <option value="">Any date</option>
                      <option value="true">Upcoming</option>
                      <option value="false">Past</option>
                    </select>
                    {canManage ? (
                      <button
                        type="button"
                        onClick={onCreate}
                        className="h-9 px-3 rounded-lg bg-gold-300 text-xs cursor-pointer hover:bg-gold-200"
                      >
                        + New departure
                      </button>
                    ) : null}
                  </div>
                </div>
              </th>
            </tr>
            <tr className="border-b border-gray-200">
              <th className={HEAD}>Route</th>
              <th className={HEAD}>Departure</th>
              <th className={HEAD}>Arrival</th>
              <th className={HEAD}>Fare</th>
              <th className={HEAD}>Pickup Location</th>
              <th className={HEAD}>Seats</th>
              <th className={HEAD}>Occupancy</th>
              <th className={HEAD}>Status</th>
              <th className={HEAD}>Visibility</th>
              <th className={HEAD}>Notes</th>
              <th className={HEAD}>Bookings</th>
              <th className={HEAD}>Revenue</th>
              <th className={HEAD}>Driver</th>
              <th className={HEAD}>Actions</th>
            </tr>
          </thead>
          <tbody className="text-sm text-[#343434]">
            {isLoading ? (
              <LoadingTableRows row={6} column={COLUMNS} />
            ) : schedules.length === 0 ? (
              <tr>
                <td colSpan={COLUMNS} className="py-10 text-center text-gray-500">
                  No departures found
                </td>
              </tr>
            ) : (
              <>
                {schedules.map((schedule) => (
                  <tr
                    key={schedule.id}
                    onClick={() => openDetail(schedule)}
                    title="View bookings"
                    className="border-b border-gray-200 hover:bg-gray-50 cursor-pointer"
                  >
                    <td className={CELL}>
                      <div className="font-medium">
                        {schedule.route_display_title}
                      </div>
                      <div className="text-[10px] text-[#B1B1B1]">
                        #{schedule.id}
                      </div>
                    </td>
                    <td className={CELL}>
                      <div>{formatDate(schedule.departure_date)}</div>
                      <div className="text-[10px] text-[#B1B1B1]">
                        {schedule.departure_time}
                      </div>
                    </td>
                    <td className={CELL}>
                      {schedule.arrival_date ? (
                        <>
                          <div>{formatDate(schedule.arrival_date)}</div>
                          <div className="text-[10px] text-[#B1B1B1]">
                            {schedule.arrival_time || "—"}
                          </div>
                        </>
                      ) : (
                        <span className="text-[#B1B1B1]">—</span>
                      )}
                    </td>
                    <td className={CELL}>{formatMoney(schedule.price)}</td>
                    <td className={CELL}>
                      <div className="max-w-[160px] truncate">
                        {schedule.pickup_location || "—"}
                      </div>
                    </td>

                    <td className={CELL}>
                      {formatNumber(schedule.booked_seats)}/
                      {formatNumber(schedule.capacity)}

                      <div className="text-[10px] text-[#B1B1B1]">
                        {formatNumber(schedule.remaining_seats)} left
                      </div>
                    </td>

                    <td className={CELL}>
                      <div className="h-2 w-[90px] rounded bg-[#F3F3F3]">
                        <div
                          className="h-2 rounded bg-[#695E0F]"
                          style={{
                            width: `${Math.min(
                              schedule.occupancy_pct || 0,
                              100,
                            )}%`,
                          }}
                        />
                      </div>
                      <div className="text-[10px] text-[#B1B1B1] mt-1">
                        {formatPercent(schedule.occupancy_pct)}
                      </div>
                    </td>
                    <td className={CELL}>
                      <span
                        className={`px-2 py-1 rounded-lg text-[11px] ${
                          SCHEDULE_STATUS_STYLES[schedule.status] ||
                          "text-[#343434] bg-[#F3F3F3]"
                        }`}
                      >
                        {schedule.status_label}
                      </span>
                    </td>
                    <td className={CELL}>
                      {schedule.is_active ? "Visible" : "Hidden"}

                      {!schedule.bookings_enabled && (
                        <div className="text-[10px] text-[#B98900]">
                          booking disabled
                        </div>
                      )}
                    </td>
                    <td className={CELL}>
                      <div className="max-w-[180px] truncate">
                        {schedule.notes || "—"}
                      </div>
                      {schedule.unavailability_reason ? (
                        <div className="text-[10px] text-[#B98900] max-w-[180px] truncate">
                          {schedule.unavailability_reason}
                        </div>
                      ) : null}
                    </td>
                    <td className={CELL}>
                      {formatNumber(schedule.bookings_count)}
                      <div className="text-[10px] text-[#B1B1B1]">booking(s)</div>
                    </td>
                    <td className={CELL}>
                      {formatMoney(schedule.revenue)}
                      <div className="text-[10px] text-[#B1B1B1]">collected</div>
                    </td>

                    {/* Assigned Driver */}
                    <td className={CELL}>
                      {schedule.driver_name ? (
                        <span className="font-medium">
                          {schedule.driver_name}
                        </span>
                      ) : (
                        <span className="text-xs text-gray-400">
                          Unassigned
                        </span>
                      )}
                    </td>

                    {/* Actions */}
                    <td
                      className={CELL}
                      onClick={(event) => event.stopPropagation()}
                    >
                      {canManage ? (
                        <NyscRowActions
                          title="Departure actions"
                          actions={[
                            {
                              label: "View bookings",
                              icon: Eye,
                              onClick: () => openDetail(schedule),
                            },
                            {
                              label: "Edit",
                              icon: Pencil,
                              onClick: () => onEdit(schedule),
                            },
                            {
                              label: "Assign Driver",
                              icon: UserPlus,
                              onClick: () =>
                                handleAssignDriver(schedule),
                            },
                            {
                              label: "Cancel",
                              icon: Ban,
                              disabled:
                                schedule.status !== "SCHEDULED" ||
                                !schedule.is_active,
                              onClick: () => setPendingCancel(schedule),
                            },
                            {
                              label: schedule.is_active ? "Hide" : "Show",
                              icon: schedule.is_active ? EyeOff : Eye,
                              onClick: () => toggleActive(schedule),
                            },
                            {
                              label: "Delete",
                              icon: Trash2,
                              danger: true,
                              onClick: () => setPendingDelete(schedule),
                            },
                          ]}
                        />
                      ) : (
                        <span className="text-[#B1B1B1]">—</span>
                      )}
                    </td>
                  </tr>
                ))}
                <EmptyTableRows
                  totalItems={schedules.length}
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
                    per_page={schedules.length}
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

      {/* Cancel Confirmation */}
      <ConfirmModal
        open={Boolean(pendingCancel)}
        onOpenChange={(open) =>
          !open && setPendingCancel(null)
        }
        title="Cancel this departure?"
        description={
          pendingCancel
            ? `${pendingCancel.route_display_title} on ${formatDate(
                pendingCancel.departure_date,
              )} will stop taking bookings and every open booking on it will be cancelled (seats released).`
            : ""
        }
        confirmLabel="Cancel departure"
        onConfirm={confirmCancel}
      />

      {/* Delete Confirmation */}
      <ConfirmModal
        open={Boolean(pendingDelete)}
        onOpenChange={(open) =>
          !open && setPendingDelete(null)
        }
        title="Delete this departure?"
        description={
          pendingDelete
            ? "Departures with bookings cannot be deleted - cancel those instead."
            : ""
        }
        confirmLabel="Delete"
        onConfirm={confirmDelete}
      />

      {/* Assign Driver Dialog */}
      <Dialog
        open={assignOpen}
        onOpenChange={handleAssignDialogChange}
      >
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>
              Assign Driver
            </DialogTitle>

            <DialogDescription>
              {assigningSchedule
                ? `Select a driver to assign to departure ${
                    assigningSchedule.route_display_title ||
                    `#${assigningSchedule.id}`
                  }.`
                : "Select a driver to assign to this departure."}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="assign-driver">
                Driver
              </Label>

              <Select
                value={selectedDriver}
                onValueChange={setSelectedDriver}
                disabled={
                  driversLoading ||
                  drivers.length === 0
                }
              >
                <SelectTrigger id="assign-driver">
                  <SelectValue
                    placeholder={
                      driversLoading
                        ? "Loading drivers..."
                        : "Select a driver"
                    }
                  />
                </SelectTrigger>

                <SelectContent>
                  {drivers.map((driver) => (
                    <SelectItem
                      key={driver.id}
                      value={String(driver.id)}
                    >
                      {driver.first_name} {driver.last_name}
                      {driver.phone_no
                        ? ` (${driver.phone_no})`
                        : ""}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Loading */}
            {driversLoading && (
              <p className="text-sm text-gray-500">
                Loading available drivers...
              </p>
            )}

            {/* Error */}
            {driversError && (
              <div className="p-2 bg-red-50 border border-red-200 rounded text-red-600 text-sm">
                {driversError}

                <button
                  type="button"
                  onClick={fetchDrivers}
                  className="ml-2 underline font-medium"
                  disabled={driversLoading}
                >
                  Retry
                </button>
              </div>
            )}

            {/* Empty drivers */}
            {!driversLoading &&
              !driversError &&
              drivers.length === 0 && (
                <div className="p-2 bg-amber-50 border border-amber-200 rounded text-amber-600 text-sm">
                  No drivers available for this partner.
                </div>
              )}
          </div>

          <DialogFooter>
            <DialogClose asChild>
              <Button
                variant="outline"
                disabled={assignSubmitting}
              >
                Cancel
              </Button>
            </DialogClose>

            <Button
              onClick={handleConfirmAssign}
              disabled={
                assignSubmitting ||
                driversLoading ||
                !assigningSchedule ||
                !selectedDriverObject
              }
              className="bg-gold-300 hover:bg-gold-400 text-[#1D1E1D] font-medium"
            >
              {assignSubmitting
                ? "Assigning..."
                : selectedDriverObject
                  ? `Assign ${selectedDriverObject.first_name} ${selectedDriverObject.last_name}`
                  : "Assign Driver"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default NyscSchedulesTable;
