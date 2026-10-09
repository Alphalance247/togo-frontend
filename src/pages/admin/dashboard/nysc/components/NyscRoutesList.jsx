import React, { useState } from "react";
import { Skeleton } from "@mui/material";
import { Eye, EyeOff, Pencil, Plus, Trash2 } from "lucide-react";
import NyscDepartureRow from "./NyscDepartureRow";
import NyscRowActions from "./NyscRowActions";
import { formatDate, formatMoney, formatNumber } from "../utils";

const HEAD =
  "py-3 px-4 text-left text-[11px] font-medium text-[#B1B1B1] whitespace-nowrap";
const CELL = "py-3 px-4 text-left whitespace-nowrap text-sm text-[#343434]";

const Chevron = ({ open }) => (
  <i
    style={{
      transform: open ? "rotate(180deg)" : "rotate(0deg)",
      transition: "transform 0.2s ease",
    }}
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
    >
      <path
        d="M8 11.2c-.47 0-.93-.18-1.29-.53L2.37 6.32a.8.8 0 0 1 1.13-1.13L8 9.69l4.5-4.5a.8.8 0 1 1 1.13 1.13l-4.34 4.35c-.36.35-.82.53-1.29.53Z"
        fill="#292D32"
      />
    </svg>
  </i>
);

/**
 * Fares live on each departure now, so a corridor is summarised by the range
 * of its fares (falling back to "—" when no departure has a fare yet).
 */
const fareRange = (route) => {
  const min = route.min_fare;
  const max = route.max_fare;
  if (min == null && max == null) return "—";
  if (min != null && max != null && Number(min) !== Number(max)) {
    return `${formatMoney(min)} – ${formatMoney(max)}`;
  }
  return formatMoney(min ?? max);
};

/**
 * Route-by-route NYSC report: fares, schedule counts and (expandable) upcoming
 * departures. `routes` is the backend routes report payload. Seats, occupancy,
 * bookings and revenue live on the Manage Schedules table / departure detail
 * page, so this list stays a compact corridor overview.
 *
 * When `canManage` is true (admins) each row also exposes edit / add
 * departure / toggle / delete actions. Passing `onViewDeparture` makes each
 * upcoming departure open its bookings detail page.
 */
const NyscRoutesList = ({
  routes = [],
  isLoading,
  canManage = false,
  onEdit,
  onAddDeparture,
  onToggle,
  onDelete,
  onViewDeparture,
}) => {
  const [expandedId, setExpandedId] = useState(null);

  if (isLoading) {
    return (
      <div className="bg-white rounded-[11px] p-4 flex flex-col gap-3">
        {[...Array(5)].map((_, index) => (
          <Skeleton key={index} variant="rounded" height={48} />
        ))}
      </div>
    );
  }

  if (routes.length === 0) {
    return (
      <div className="bg-white rounded-[11px] p-10 text-center text-gray-500">
        <p>No NYSC routes configured yet</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-[11px] bg-white">
      <table className="min-w-full">
        <thead>
          <tr className="border-b border-gray-200">
            <th className={HEAD}>Route</th>
            <th className={HEAD}>Fare</th>
            <th className={HEAD}>Schedules</th>
            <th className={HEAD}>Upcoming</th>
            <th className={HEAD}>Departures</th>
            {canManage ? <th className={HEAD}>Manage</th> : null}
          </tr>
        </thead>
        <tbody>
          {routes.map((route) => {
            const open = expandedId === route.id;
            return (
              <React.Fragment key={route.id}>
                <tr className="border-b border-gray-200 hover:bg-gray-50">
                  <td className={CELL}>
                    <div className="font-medium">{route.display_title}</div>
                    <div className="text-[10px] text-[#B1B1B1]">
                      {route.pickup_state} → {route.orientation_state} ·{" "}
                      {route.is_active ? "Active" : "Inactive"}
                    </div>
                  </td>
                  <td className={CELL}>{fareRange(route)}</td>
                  <td className={CELL}>{formatNumber(route.schedules)}</td>
                  <td className={CELL}>
                    {formatNumber(route.upcoming_count)}
                    <div className="text-[10px] text-[#B1B1B1]">
                      {route.upcoming_schedules[0]
                        ? `Next ${formatDate(
                            route.upcoming_schedules[0].departure_date
                          )}`
                        : "None scheduled"}
                    </div>
                  </td>
                  <td className={CELL}>
                    <button
                      type="button"
                      onClick={() => setExpandedId(open ? null : route.id)}
                      className="flex items-center gap-2 text-xs text-[#695E0F] cursor-pointer"
                    >
                      <Chevron open={open} />
                      {open ? "Hide" : "Departures"}
                    </button>
                  </td>
                  {canManage ? (
                    <td className={CELL}>
                      <NyscRowActions
                        title="Route actions"
                        actions={[
                          {
                            label: "Edit",
                            icon: Pencil,
                            onClick: () => onEdit(route),
                          },
                          {
                            label: "Add departure",
                            icon: Plus,
                            onClick: () => onAddDeparture(route),
                          },
                          {
                            label: route.is_active ? "Deactivate" : "Activate",
                            icon: route.is_active ? EyeOff : Eye,
                            onClick: () => onToggle(route),
                          },
                          {
                            label: "Delete",
                            icon: Trash2,
                            danger: true,
                            onClick: () => onDelete(route),
                          },
                        ]}
                      />
                    </td>
                  ) : null}
                </tr>
                {open && (
                  <tr className="border-b border-gray-200 bg-[#FCFBE9]">
                    <td colSpan={canManage ? 6 : 5} className="px-4 py-2">
                      {route.upcoming_schedules.length === 0 ? (
                        <p className="text-xs text-gray-500">
                          No upcoming departures for this route.
                        </p>
                      ) : (
                        <ul>
                          {route.upcoming_schedules.map((departure) => (
                            <li key={departure.id}>
                              <NyscDepartureRow
                                departure={departure}
                                onOpen={onViewDeparture}
                              />
                            </li>
                          ))}
                        </ul>
                      )}
                    </td>
                  </tr>
                )}
              </React.Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default NyscRoutesList;
