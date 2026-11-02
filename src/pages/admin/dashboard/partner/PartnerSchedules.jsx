import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";

import { Layout } from "../components";
import {
  getPartnerSchedules,
  deletePartnerSchedule,
  lookupDriverByPhone,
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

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

  const { data: schedules = [] } = useQuery({
    queryKey: ["partnerSchedules", token],
    queryFn: () => getPartnerSchedules(token),
    enabled: Boolean(token),
  });

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);

  // Driver assignment states
  const [assignOpen, setAssignOpen] = useState(false);
  const [assigningSchedule, setAssigningSchedule] = useState(null);
  const [assignPhone, setAssignPhone] = useState("");
  const [assignSearching, setAssignSearching] = useState(false);
  const [assignSubmitting, setAssignSubmitting] = useState(false);
  const [assignResult, setAssignResult] = useState(null);
  const [assignError, setAssignError] = useState(null);

  const schedList = Array.isArray(schedules)
    ? schedules
    : schedules?.results || [];

  // Delete schedule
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
        }),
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
        }),
      );
    }
  };

  // Open driver assignment dialog
  const handleAssignDriver = (schedule) => {
    setAssigningSchedule(schedule);
    setAssignOpen(true);
    setAssignPhone("");
    setAssignSearching(false);
    setAssignSubmitting(false);
    setAssignResult(null);
    setAssignError(null);
  };

  // Look up driver using phone number
  const handleLookupDriver = async () => {
    const phone = assignPhone.trim();

    if (!phone) {
      setAssignError("Please enter a driver phone number");
      return;
    }

    setAssignSearching(true);
    setAssignError(null);
    setAssignResult(null);

    try {
      const result = await lookupDriverByPhone(token, phone);

      if (!result?.driver) {
        throw new Error("No driver found with this phone number");
      }

      setAssignResult(result.driver);
    } catch (err) {
      setAssignError(err.message || "Driver lookup failed");
      setAssignResult(null);
    } finally {
      setAssignSearching(false);
    }
  };

  // Confirm driver assignment
  const handleConfirmAssign = async () => {
    if (!assigningSchedule || !assignResult) return;

    setAssignSubmitting(true);

    try {
      await assignDriverToSchedule(
        token,
        assigningSchedule.id,
        assignResult.phone_no || assignPhone.trim(),
      );

      dispatch(
        newNotification({
          message: "Driver assigned successfully",
          type: "success",
        }),
      );

      qc.invalidateQueries({
        queryKey: ["partnerSchedules"],
      });

      setAssignOpen(false);
      setAssigningSchedule(null);
      setAssignResult(null);
      setAssignPhone("");
    } catch (err) {
      dispatch(
        newNotification({
          message: err.message || "Failed to assign driver",
          type: "error",
        }),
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
                <th className="py-3 px-4 text-left whitespace-nowrap">Route</th>
                <th className="py-3 px-4 text-left whitespace-nowrap">
                  Day(s)
                </th>
                <th className="py-3 px-4 text-left whitespace-nowrap">Price</th>
                <th className="py-3 px-4 text-left whitespace-nowrap">
                  Vehicle
                </th>
                <th className="py-3 px-4 text-left whitespace-nowrap">Seats</th>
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
              {schedList.length === 0 && (
                <tr>
                  <td
                    colSpan={9}
                    className="py-4 px-4 text-center text-gray-500"
                  >
                    No schedules yet.
                  </td>
                </tr>
              )}

              {schedList.map((s) => (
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

                  <td className="py-3 px-4 whitespace-nowrap">{s.route}</td>

                  <td className="py-3 px-4 whitespace-nowrap">
                    {formatScheduleDays(s)}{" "}
                    {String(s.departure_time || "").slice(0, 5)}
                  </td>

                  <td className="py-3 px-4 whitespace-nowrap">{s.price}</td>

                  <td className="py-3 px-4 whitespace-nowrap">
                    {s.vehicle_type || "-"}
                  </td>

                  <td className="py-3 px-4 whitespace-nowrap">
                    {s.booked_seats}/{s.capacity}
                  </td>

                  <td className="py-3 px-4 whitespace-nowrap">{s.status}</td>

                  <td className="py-3 px-4 whitespace-nowrap">
                    {s.driver_id ? (
                      `Driver ${s.driver_id}`
                    ) : (
                      <span className="text-gray-400 text-xs">Unassigned</span>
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
              ))}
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
              setAssignPhone("");
              setAssignResult(null);
              setAssignError(null);
            }
          }}
        >
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Assign Driver</DialogTitle>
              <DialogDescription>
                Look up and assign a driver to this schedule.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="assign-phone">Driver Phone Number</Label>

                <Input
                  id="assign-phone"
                  type="tel"
                  placeholder="+234XXXXXXXXXX"
                  autoFocus
                  value={assignPhone}
                  onChange={(e) => {
                    setAssignPhone(e.target.value);
                    setAssignResult(null);
                    setAssignError(null);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !assignSearching) {
                      handleLookupDriver();
                    }
                  }}
                />
              </div>

              {assignSearching && (
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <span className="animate-pulse">Looking up driver...</span>
                </div>
              )}

              {assignError && (
                <div className="p-2 bg-red-50 border border-red-200 rounded text-red-600 text-sm">
                  {assignError}
                </div>
              )}

              {assignResult && (
                <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-sm font-semibold">Driver Found:</p>

                  <p className="text-sm">
                    <strong>Name:</strong> {assignResult.name}
                  </p>

                  <p className="text-sm">
                    <strong>Vehicle:</strong>{" "}
                    {assignResult.vehicle_type || "N/A"}
                  </p>

                  <p className="text-sm">
                    <strong>Plate:</strong> {assignResult.plate_no || "N/A"}
                  </p>

                  <p className="text-sm">
                    <strong>State:</strong> {assignResult.state || "N/A"}
                  </p>
                </div>
              )}
            </div>

            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>

              <Button
                onClick={handleLookupDriver}
                disabled={assignSearching || !assignPhone.trim()}
              >
                {assignSearching ? "Searching..." : "Search"}
              </Button>

              {assignResult && (
                <Button
                  onClick={handleConfirmAssign}
                  disabled={assignSubmitting || !assigningSchedule}
                  className="bg-gold-300 hover:bg-gold-400 text-[#1D1E1D] font-medium"
                >
                  {assignSubmitting
                    ? "Assigning..."
                    : `Assign ${assignResult.name}`}
                </Button>
              )}
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </Layout>
    </div>
  );
};

export default PartnerSchedules;
