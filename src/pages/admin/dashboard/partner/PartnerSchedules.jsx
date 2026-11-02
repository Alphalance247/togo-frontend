
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";

import { Layout } from "../components";

import {
  getPartnerSchedules,
  deletePartnerSchedule,
  getPartnerDrivers,
  assignDriverToSchedule,
} from "@/services/partner";

import PartnerScheduleFormModal from "./components/PartnerScheduleFormModal";
import ConfirmModal from "@/components/ui/confirm-modal";
import NyscRowActions from "../nysc/components/NyscRowActions";

import { Pencil, Trash2, UserPlus } from "lucide-react";
import { newNotification } from "@/reducers/notificationReducer";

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

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// Normalize API driver responses into an array.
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

const normalizeSchedules = (response) => {
  if (Array.isArray(response)) {
    return response;
  }

  if (!response || typeof response !== "object") {
    return [];
  }

  if (Array.isArray(response.results)) {
    return response.results;
  }

  if (Array.isArray(response.schedules)) {
    return response.schedules;
  }

  if (Array.isArray(response.data)) {
    return response.data;
  }

  if (Array.isArray(response.data?.results)) {
    return response.data.results;
  }

  if (Array.isArray(response.data?.schedules)) {
    return response.data.schedules;
  }

  return [];
};

const formatScheduleDays = (s) => {
  const raw =
    s?.days ??
    s?.day ??
    s?.schedule_days ??
    s?.day_of_week ??
    s?.departure_days;

  if (raw == null || raw === "") {
    return "";
  }

  if (Array.isArray(raw)) {
    if (raw.length === 0) return "";

    const names = raw.map((d) => {
      if (typeof d === "number") {
        return DAY_NAMES[d] ?? String(d);
      }

      const str = String(d).trim();

      if (/^\d+$/.test(str)) {
        return DAY_NAMES[Number(str)] ?? str;
      }

      return str;
    });

    const unique = [...new Set(names)];

    if (
      unique.length === 7 ||
      unique.some((d) => /^everyday$/i.test(String(d)))
    ) {
      return "Everyday";
    }

    return unique.join(", ");
  }

  const str = String(raw).trim();

  if (/^everyday$/i.test(str)) {
    return "Everyday";
  }

  if (str.includes(",")) {
    const parts = str
      .split(",")
      .map((p) => p.trim())
      .filter(Boolean);

    if (parts.length > 1) {
      return parts.join(", ");
    }
  }

  return str;
};

const PartnerSchedules = () => {
  const { token } = useSelector((s) => s.user);

  const dispatch = useDispatch();
  const qc = useQueryClient();

  // Fetch partner schedules.
  const {
    data: schedulesResponse,
    isLoading: schedulesLoading,
    isError: schedulesError,
  } = useQuery({
    queryKey: ["partnerSchedules", token],
    queryFn: () => getPartnerSchedules(token),
    enabled: Boolean(token),
  });

  const schedList = normalizeSchedules(schedulesResponse);

  // Schedule modal states.
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);

  // Driver assignment states.
  const [assignOpen, setAssignOpen] = useState(false);
  const [assigningSchedule, setAssigningSchedule] = useState(null);
  const [selectedDriver, setSelectedDriver] = useState("");

  const [drivers, setDrivers] = useState([]);
  const [driversLoading, setDriversLoading] = useState(false);
  const [driversError, setDriversError] = useState(null);

  const [assignSubmitting, setAssignSubmitting] = useState(false);

  // Delete schedule.
  const remove = (schedule) => {
    setPendingDelete(schedule);
  };

  const confirmDelete = async () => {
    if (!pendingDelete) return;

    try {
      await deletePartnerSchedule(token, pendingDelete.id);

      dispatch(
        newNotification({
          message: "Schedule deleted successfully",
          type: "success",
        })
      );

      qc.invalidateQueries({
        queryKey: ["partnerSchedules"],
      });

      setPendingDelete(null);
    } catch (err) {
      dispatch(
        newNotification({
          message: err.message || "Failed to delete schedule",
          type: "error",
        })
      );
    }
  };

  // Fetch drivers scoped to the partner.
  const fetchDrivers = async () => {
    setDriversLoading(true);
    setDriversError(null);
    setDrivers([]);

    try {
      const response = await getPartnerDrivers(token);

      // Always convert the API response into an array.
      const driverList = normalizeDrivers(response);

      console.log("Partner drivers API response:", response);
      console.log("Normalized driver list:", driverList);

      setDrivers(
        driverList.filter(
          (driver) =>
            driver &&
            driver.id != null &&
            driver.phone_no
        )
      );
    } catch (err) {
      setDriversError(err.message || "Failed to load drivers");

      dispatch(
        newNotification({
          message: err.message || "Failed to load drivers",
          type: "error",
        })
      );
    } finally {
      setDriversLoading(false);
    }
  };

  // Open driver assignment dialog.
  const handleAssignDriver = (schedule) => {
    setAssigningSchedule(schedule);
    setSelectedDriver("");
    setDrivers([]);
    setDriversError(null);
    setAssignOpen(true);

    fetchDrivers();
  };

  // Get selected driver from the available drivers.
  const selectedDriverObject = drivers.find(
    (driver) => String(driver.id) === String(selectedDriver)
  );

  // Confirm driver assignment.
  const handleConfirmAssign = async () => {
    if (!assigningSchedule || !selectedDriverObject) {
      return;
    }

    setAssignSubmitting(true);

    try {
      await assignDriverToSchedule(
        token,
        assigningSchedule.id,
        selectedDriverObject.phone_no
      );

      dispatch(
        newNotification({
          message: "Driver assigned successfully",
          type: "success",
        })
      );

      qc.invalidateQueries({
        queryKey: ["partnerSchedules"],
      });

      setAssignOpen(false);
      setAssigningSchedule(null);
      setSelectedDriver("");
      setDrivers([]);
    } catch (err) {
      dispatch(
        newNotification({
          message: err.message || "Failed to assign driver",
          type: "error",
        })
      );
    } finally {
      setAssignSubmitting(false);
    }
  };

  return (
    <div className="p-4">
      <Layout
        pageTitle="Manage Schedules"
        pageSubtitle="Create and manage departures"
      >
        {/* Create Schedule */}
        <div className="mb-4 flex justify-end">
          <button
            onClick={() => {
              setEditing(null);
              setModalOpen(true);
            }}
            className="bg-gold-300 px-4 py-2 rounded"
          >
            Create Schedule
          </button>
        </div>

        {/* Schedules Table */}
        <div className="overflow-x-auto rounded-[11px] bg-white">
          <table className="min-w-full">
            <thead>
              <tr className="w-full text-gray-600 text-sm leading-normal border-b">
                <th className="py-3 px-4 text-left whitespace-nowrap">
                  Booking Code
                </th>

                <th className="py-3 px-4 text-left whitespace-nowrap">
                  Route
                </th>

                <th className="py-3 px-4 text-left whitespace-nowrap">
                  Day(s)
                </th>

                <th className="py-3 px-4 text-left whitespace-nowrap">
                  Price
                </th>

                <th className="py-3 px-4 text-left whitespace-nowrap">
                  Vehicle
                </th>

                <th className="py-3 px-4 text-left whitespace-nowrap">
                  Seats
                </th>

                <th className="py-3 px-4 text-left whitespace-nowrap">
                  Status
                </th>

                <th className="py-3 px-4 text-left whitespace-nowrap">
                  Driver
                </th>

                <th className="py-3 px-4 text-left whitespace-nowrap">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="text-gray-600 text-sm font-light">
              {schedulesLoading ? (
                <tr>
                  <td
                    colSpan={9}
                    className="py-6 text-center text-gray-500"
                  >
                    Loading schedules...
                  </td>
                </tr>
              ) : schedulesError ? (
                <tr>
                  <td
                    colSpan={9}
                    className="py-6 text-center text-red-500"
                  >
                    Failed to load schedules.
                  </td>
                </tr>
              ) : schedList.length === 0 ? (
                <tr>
                  <td
                    colSpan={9}
                    className="py-6 text-center text-gray-500"
                  >
                    No schedules yet.
                  </td>
                </tr>
              ) : (
                schedList.map((s) => (
                  <tr
                    key={s.id}
                    className="border-b border-gray-200 hover:bg-gray-100"
                  >
                    <td className="py-3 px-4 whitespace-nowrap">
                      <Link
                        to={`/admin/partner-routes/schedules/${s.id}`}
                        className="text-blue-600 hover:underline"
                      >
                        {s.booking_code}
                      </Link>
                    </td>

                    <td className="py-3 px-4 whitespace-nowrap">
                      {s.route}
                    </td>

                    <td className="py-3 px-4 whitespace-nowrap">
                      {formatScheduleDays(s)}{" "}
                      {String(s.departure_time || "").slice(0, 5)}
                    </td>

                    <td className="py-3 px-4 whitespace-nowrap">
                      {s.price}
                    </td>

                    <td className="py-3 px-4 whitespace-nowrap">
                      {s.vehicle_type || "-"}
                    </td>

                    <td className="py-3 px-4 whitespace-nowrap">
                      {s.booked_seats}/{s.capacity}
                    </td>

                    <td className="py-3 px-4 whitespace-nowrap">
                      {s.status}
                    </td>

                    <td className="py-3 px-4 whitespace-nowrap">
                      {s.driver_name ? (
                        s.driver_name
                      ) : (
                        <span className="text-gray-400 text-xs">
                          Unassigned
                        </span>
                      )}
                    </td>

                    <td
                      className="py-3 px-4 whitespace-nowrap"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <NyscRowActions
                        title="Schedule actions"
                        actions={[
                          {
                            label: "Edit",
                            icon: Pencil,
                            onClick: () => {
                              setEditing(s);
                              setModalOpen(true);
                            },
                          },
                          {
                            label: "Assign Driver",
                            icon: UserPlus,
                            onClick: () => handleAssignDriver(s),
                          },
                          {
                            label: "Delete",
                            icon: Trash2,
                            danger: true,
                            onClick: () => remove(s),
                          },
                        ]}
                      />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Schedule Form Modal */}
        <PartnerScheduleFormModal
          open={modalOpen}
          onOpenChange={setModalOpen}
          schedule={editing}
          onSaved={() =>
            qc.invalidateQueries({
              queryKey: ["partnerSchedules"],
            })
          }
        />

        {/* Delete Confirmation */}
        <ConfirmModal
          open={Boolean(pendingDelete)}
          onOpenChange={(open) => !open && setPendingDelete(null)}
          title="Delete this schedule?"
          description={
            pendingDelete
              ? `Delete schedule ${
                  pendingDelete.booking_code || pendingDelete.id
                }?`
              : ""
          }
          confirmLabel="Delete"
          onConfirm={confirmDelete}
        />

        {/* Assign Driver Dialog */}
        <Dialog
          open={assignOpen}
          onOpenChange={(open) => {
            setAssignOpen(open);

            if (!open) {
              setAssigningSchedule(null);
              setSelectedDriver("");
              setDrivers([]);
              setDriversError(null);
            }
          }}
        >
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Assign Driver</DialogTitle>

              <DialogDescription>
                {assigningSchedule
                  ? `Select a driver to assign to schedule ${
                      assigningSchedule.booking_code || assigningSchedule.id
                    }.`
                  : "Select a driver to assign to this schedule."}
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
                  disabled={driversLoading || drivers.length === 0}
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

              {driversLoading && (
                <p className="text-sm text-gray-500">
                  Loading available drivers...
                </p>
              )}

              {driversError && (
                <div className="p-2 bg-red-50 border border-red-200 rounded text-red-600 text-sm">
                  {driversError}
                  <button
                    type="button"
                    onClick={fetchDrivers}
                    className="ml-2 underline font-medium"
                  >
                    Retry
                  </button>
                </div>
              )}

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
      </Layout>
    </div>
  );
};

export default PartnerSchedules;
