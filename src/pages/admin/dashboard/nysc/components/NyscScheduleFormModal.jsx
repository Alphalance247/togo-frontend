/* eslint-disable react/prop-types */
import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useMutation, useQueryClient } from "@tanstack/react-query";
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
import { createNyscSchedule, updateNyscSchedule } from "@/services/nysc";
import { toggleLoader } from "@/reducers/loaderReducer";
import { newNotification } from "@/reducers/notificationReducer";
import { format, isValid, parse } from "date-fns";
import DatePicker from "../../components/DatePicker";
import TimePicker from "../../components/TimePicker";
import DateTimePicker from "../../components/DateTimePicker";

const INPUT =
  "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring";

const STATUSES = [
  { value: "SCHEDULED", label: "Scheduled" },
  { value: "DEPARTED", label: "Departed" },
  { value: "CANCELLED", label: "Cancelled" },
  { value: "COMPLETED", label: "Completed" },
];

/**
 * `HH:MM` out of the API's `"08:00:00"` / `"08:00"` time shape, or its
 * `"YYYY-MM-DDTHH:MM:SS"` datetime shape (`booking_opens_at` /
 * `booking_closes_at`) - slicing a datetime blindly would yield `"2026-"`.
 */
const toTimeInput = (value) => {
  if (!value) return "";
  const time = String(value).split(/[T ]/).pop();
  return /^\d{2}:\d{2}/.test(time) ? time.slice(0, 5) : "";
};

/**
 * `YYYY-MM-DDTHH:MM` for the payload out of a `DatePicker` `Date` + a
 * `TimePicker` `HH:MM` string (or `null` when either half is missing).
 */
const dateTimeToPayload = (date, time) =>
  date && time ? `${format(date, "yyyy-MM-dd")}T${time}` : null;

/** `Date | null` for `DatePicker` out of the `"YYYY-MM-DD"` the API returns. */
const toDateInput = (value) => {
  if (!value) return null;
  if (value instanceof Date) return value;
  const parsed = parse(String(value).slice(0, 10), "yyyy-MM-dd", new Date());
  return isValid(parsed) ? parsed : null;
};

/** `"YYYY-MM-DD"` for the payload out of a `DatePicker` `Date`. */
const dateToPayload = (value) => (value ? format(value, "yyyy-MM-dd") : "");

/**
 * Create / edit a dated NYSC departure. Pass `schedule` to edit, `null` to
 * create. `routes` powers the route selector and `defaultRouteId` preselects
 * a corridor (used by the "Add departure" action on the routes page).
 */
const NyscScheduleFormModal = ({
  open,
  onOpenChange,
  schedule,
  routes = [],
  defaultRouteId,
  onSaved,
}) => {
  const { token } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const queryClient = useQueryClient();
  const [form, setForm] = useState({
    route: "",
    departure_date: null,
    departure_time: "",
    arrival_date: null,
    arrival_time: "",
    booking_opens_date: null,
    booking_opens_time: "",
    booking_closes_date: null,
    booking_closes_time: "",
    capacity: "",
    price: "",
    pickup_location: "",
    bookings_enabled: true,
    status: "SCHEDULED",
    is_active: true,
    notes: "",
  });

  useEffect(() => {
    if (!open) return;
    setForm({
      // Admin snapshots carry `route_id`; the create form may get a preset id.
      route:
        schedule?.route_id ?? schedule?.route ?? defaultRouteId?.toString() ?? "",
      departure_date: toDateInput(schedule?.departure_date),
      departure_time: toTimeInput(schedule?.departure_time),
      arrival_date: toDateInput(schedule?.arrival_date),
      arrival_time: toTimeInput(schedule?.arrival_time),
      booking_opens_date: toDateInput(schedule?.booking_opens_at),
      booking_opens_time: toTimeInput(schedule?.booking_opens_at),
      booking_closes_date: toDateInput(schedule?.booking_closes_at),
      booking_closes_time: toTimeInput(schedule?.booking_closes_at),
      capacity: schedule?.capacity ?? "",
      price: schedule?.price ?? "",
      pickup_location: schedule?.pickup_location || "",
      bookings_enabled: schedule ? Boolean(schedule.bookings_enabled) : true,
      status: schedule?.status || "SCHEDULED",
      is_active: schedule ? Boolean(schedule.is_active) : true,
      notes: schedule?.notes || "",
    });
  }, [open, schedule, defaultRouteId]);

  const setField = (field) => (event) =>
    setForm((prev) => ({ ...prev, [field]: event.target.value }));

  /** For `DatePicker`: receives a `Date` (or `undefined` on deselect). */
  const setDateField = (field) => (date) =>
    setForm((prev) => ({ ...prev, [field]: date ?? null }));

  /** For `TimePicker` / `DateTimePicker`: receives a `HH:MM` string. */
  const setTimeField = (field) => (value) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const mutation = useMutation({
    mutationFn: (payload) =>
      schedule
        ? updateNyscSchedule(token, schedule.id, payload)
        : createNyscSchedule(token, payload),
    onMutate: () => dispatch(toggleLoader(true)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["nyscAdminSchedules"] });
      queryClient.invalidateQueries({ queryKey: ["nyscAdminRoutes"] });
      queryClient.invalidateQueries({ queryKey: ["nyscRoutesReport"] });
      queryClient.invalidateQueries({ queryKey: ["nyscAnalytics"] });
      queryClient.invalidateQueries({ queryKey: ["nyscAnalyticsSummary"] });
      dispatch(
        newNotification({
          message: schedule ? "Departure updated" : "Departure created",
          type: "success",
        })
      );
      onOpenChange(false);
      onSaved?.();
    },
    onError: (error) =>
      dispatch(newNotification({ message: error.message, type: "error" })),
    onSettled: () => dispatch(toggleLoader(false)),
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.route) {
      dispatch(newNotification({ message: "Select a route", type: "error" }));
      return;
    }
    if (!form.departure_date || !form.departure_time) {
      dispatch(
        newNotification({
          message: "Departure date and time are required",
          type: "error",
        })
      );
      return;
    }
    if (!form.pickup_location.trim()) {
      dispatch(
        newNotification({ message: "Pickup location is required", type: "error" })
      );
      return;
    }
    // Booking opens/closes are optional, but each needs both halves.
    const halfSet = (date, time) => Boolean(date) !== Boolean(time);
    if (
      halfSet(form.booking_opens_date, form.booking_opens_time) ||
      halfSet(form.booking_closes_date, form.booking_closes_time)
    ) {
      dispatch(
        newNotification({
          message:
            "Pick both a date and a time for booking opens/closes, or leave both empty",
          type: "error",
        })
      );
      return;
    }
    mutation.mutate({
      route: Number(form.route),
      departure_date: dateToPayload(form.departure_date),
      departure_time: form.departure_time,
      arrival_date: dateToPayload(form.arrival_date) || null,
      arrival_time: form.arrival_time || null,
      booking_opens_at: dateTimeToPayload(
        form.booking_opens_date,
        form.booking_opens_time
      ),
      booking_closes_at: dateTimeToPayload(
        form.booking_closes_date,
        form.booking_closes_time
      ),
      capacity: Number(form.capacity || 0),
      price: Number(form.price || 0).toFixed(2),
      pickup_location: form.pickup_location.trim(),
      bookings_enabled: form.bookings_enabled,
      status: form.status,
      is_active: form.is_active,
      notes: form.notes,
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85dvh] overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>
            {schedule ? "Edit departure" : "New departure"}
          </DialogTitle>
          <DialogDescription>
            {schedule
              ? "Update timing, fare, capacity or status for this departure."
              : "Schedule a dated departure customers can book seats on."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="schedule-route" className="text-sm font-medium">
              Route
            </label>
            <select
              id="schedule-route"
              value={form.route}
              onChange={setField("route")}
              className={INPUT}
              required
            >
              <option value="">Select route...</option>
              {routes.map((route) => (
                <option key={route.id} value={route.id}>
                  {route.display_title}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-sm font-medium">
                Departure date
              </label>
              <DatePicker
                date={form.departure_date}
                setDate={setDateField("departure_date")}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">
                Departure time
              </label>
              <TimePicker
                time={form.departure_time}
                setTime={setTimeField("departure_time")}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-sm font-medium">
                Arrival date (optional)
              </label>
              <DatePicker
                date={form.arrival_date}
                setDate={setDateField("arrival_date")}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">
                Arrival time (optional)
              </label>
              <TimePicker
                time={form.arrival_time}
                setTime={setTimeField("arrival_time")}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="schedule-price" className="text-sm font-medium">
                Fare per seat (₦)
              </label>
              <input
                id="schedule-price"
                type="number"
                min="0"
                step="0.01"
                value={form.price}
                onChange={setField("price")}
                placeholder="25000.00"
                className={INPUT}
                required
              />
              <p className="text-[11px] text-[#B1B1B1]">
                Snapshotted onto each booking made on this departure.
              </p>
            </div>
            <div className="space-y-1.5">
              <label
                htmlFor="schedule-pickup-location"
                className="text-sm font-medium"
              >
                Pickup location
              </label>
              <input
                id="schedule-pickup-location"
                type="text"
                value={form.pickup_location}
                onChange={setField("pickup_location")}
                placeholder="e.g. Oshodi Interchange, Lagos"
                className={INPUT}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="schedule-capacity"
                className="text-sm font-medium"
              >
                Seat capacity
              </label>
              <input
                id="schedule-capacity"
                type="number"
                min="0"
                value={form.capacity}
                onChange={setField("capacity")}
                placeholder="40"
                className={INPUT}
                required
              />
              {schedule ? (
                <p className="text-[11px] text-[#B1B1B1]">
                  {schedule.booked_seats} seat(s) already booked
                </p>
              ) : null}
            </div>
            <div className="space-y-1.5">
              <label htmlFor="schedule-status" className="text-sm font-medium">
                Status
              </label>
              <select
                id="schedule-status"
                value={form.status}
                onChange={setField("status")}
                className={INPUT}
              >
                  {STATUSES.map((status) => (
                  <option key={status.value} value={status.value}>
                    {status.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-sm font-medium">
                Booking opens (optional)
              </label>
              <DateTimePicker
                date={form.booking_opens_date}
                setDate={setDateField("booking_opens_date")}
                time={form.booking_opens_time}
                setTime={setTimeField("booking_opens_time")}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">
                Booking closes (optional)
              </label>
              <DateTimePicker
                date={form.booking_closes_date}
                setDate={setDateField("booking_closes_date")}
                time={form.booking_closes_time}
                setTime={setTimeField("booking_closes_time")}
              />
            </div>
          </div>

          {/* <div className="space-y-1.5">
            <label htmlFor="schedule-notes" className="text-sm font-medium">
              Notes (optional)
            </label>
            <textarea
              id="schedule-notes"
              value={form.notes}
              onChange={setField("notes")}
              placeholder="Bus plate numbers, pickup point, etc."
              rows={2}
              className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring"
            />
          </div> */}

          <div className="flex flex-wrap gap-5">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={form.is_active}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, is_active: e.target.checked }))
                }
              />
              Active (visible to customers)
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={form.bookings_enabled}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    bookings_enabled: e.target.checked,
                  }))
                }
              />
              Bookings enabled
            </label>
          </div>

          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </DialogClose>
            <Button type="submit" disabled={mutation.isPending}>
              {mutation.isPending
                ? "Saving..."
                : schedule
                  ? "Save changes"
                  : "Create departure"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default NyscScheduleFormModal;