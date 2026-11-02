import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useQueryClient } from "@tanstack/react-query";
import { VEHICLE_GROUPS } from "@/vehicleGroups";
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
import { getPartnerRoutes, createPartnerSchedule, updatePartnerSchedule } from "@/services/partner";
import { newNotification } from "@/reducers/notificationReducer";
import { format, isValid, parse } from "date-fns";
import DatePicker from "../../components/DatePicker";
import TimePicker from "../../components/TimePicker";

const INPUT = "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring";

const VEHICLE_TYPES = VEHICLE_GROUPS.flatMap((g) => g.types);
const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const normalizeDays = (value) => {
  if (!Array.isArray(value)) return [];
  return value
    .map((d) => {
      if (typeof d === 'number') return d;
      const str = String(d).trim();
      if (/^\d+$/.test(str)) return Number(str);
      const idx = DAY_NAMES.findIndex((name) => name.toLowerCase() === str.toLowerCase());
      return idx >= 0 ? idx : null;
    })
    .filter((d) => d !== null && !Number.isNaN(d));
};


const toDateInput = (value) => {
  if (!value) return null;
  if (value instanceof Date) return value;
  const parsed = parse(String(value).slice(0, 10), "yyyy-MM-dd", new Date());
  return isValid(parsed) ? parsed : null;
};

const dateToPayload = (value) => (value ? format(value, "yyyy-MM-dd") : "");

const toTimeInput = (value) => {
  if (!value) return "";
  const time = String(value).split(/[T ]/).pop();
  return /^\d{2}:\d{2}/.test(time) ? time.slice(0, 5) : "";
};

const PartnerScheduleFormModal = ({ open, onOpenChange, schedule, defaultRouteId, onSaved }) => {
  const { token } = useSelector((s) => s.user);
  const dispatch = useDispatch();
  const qc = useQueryClient();
  const [routeList, setRouteList] = useState([]);
  const [form, setForm] = useState({
    route: "",
    price: "",
    pickup_location: "",
    days: [],
    departure_time: "",
    capacity: "",
    vehicle_type: "",
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    (async () => {
      try {
        const r = await getPartnerRoutes(token);
        setRouteList(Array.isArray(r) ? r : r?.results || []);
      } catch {}
    })();
    setForm({
      route: schedule?.route ?? defaultRouteId?.toString() ?? "",
      price: schedule?.price ?? "",
      pickup_location: schedule?.pickup_location ?? "",
      days: normalizeDays(schedule?.days),
      departure_time: toTimeInput(schedule?.departure_time),
      capacity: schedule?.capacity ?? "",
      vehicle_type: schedule?.vehicle_type ?? "",
    });
  }, [open, schedule, defaultRouteId, token]);

  const setField = (k) => (e) => setForm((p) => ({ ...p, [k]: e.target.value }));
  const setDateField = (field) => (date) => setForm((p) => ({ ...p, [field]: date ?? null }));
  const setTimeField = (field) => (value) => setForm((p) => ({ ...p, [field]: value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.route) {
      dispatch(newNotification({ message: "Select a route", type: "error" }));
      return;
    }
    if (!form.departure_time) {
      dispatch(newNotification({ message: "Departure time is required", type: "error" }));
      return;
    }
    if (!form.days || form.days.length === 0) {
      dispatch(newNotification({ message: "Select at least one day", type: "error" }));
      return;
    }
    setSaving(true);
    try {
      const payload = {
        route: Number(form.route),
        price: Number(form.price),
        pickup_location: form.pickup_location,
        days: form.days,
        departure_time: form.departure_time,
        capacity: Number(form.capacity),
        vehicle_type: form.vehicle_type,
      };
      if (schedule?.id) {
        await updatePartnerSchedule(token, schedule.id, payload);
        dispatch(newNotification({ message: "Schedule updated", type: "success" }));
      } else {
        await createPartnerSchedule(token, payload);
        dispatch(newNotification({ message: "Schedule created", type: "success" }));
      }
      qc.invalidateQueries({ queryKey: ["partnerSchedules"] });
      onSaved?.();
      onOpenChange(false);
    } catch (err) {
      dispatch(newNotification({ message: err?.message || "Failed to save schedule", type: "error" }));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{schedule ? "Edit Schedule" : "Create Schedule"}</DialogTitle>
          <DialogDescription>Manage departure</DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-sm font-medium">Route</label>
            <select value={form.route} onChange={setField("route")} className={INPUT} required>
              <option value="">Select route</option>
              {routeList.map((r) => (
                <option key={r.id} value={r.id}>{r.origin_state} -&gt; {r.destination_city || r.destination_state}</option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Price</label>
              <input type="number" value={form.price} onChange={setField("price")} className={INPUT} required />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Capacity</label>
              <input type="number" value={form.capacity} onChange={setField("capacity")} className={INPUT} required />
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium">Pickup Location</label>
            <input value={form.pickup_location} onChange={setField("pickup_location")} className={INPUT} />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium">Vehicle Type</label>
            <select value={form.vehicle_type} onChange={setField("vehicle_type")} className={INPUT}>
              <option value="">Select vehicle type</option>
              {VEHICLE_TYPES.map((v) => <option key={v} value={v}>{v}</option>)}
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium">Day(s)</label>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setForm((p) => ({
                  ...p,
                  days: p.days.length === 7 ? [] : [0, 1, 2, 3, 4, 5, 6],
                }))}
                className={`px-3 py-1.5 rounded border text-sm ${form.days.length === 7 ? "bg-gold-300" : "bg-white"}`}
              >
                Everyday
              </button>
              {DAY_NAMES.map((name, idx) => (
                <button
                  key={name}
                  type="button"
                  onClick={() =>
                    setForm((p) => ({
                      ...p,
                      days: p.days.includes(idx)
                        ? p.days.filter((d) => d !== idx)
                        : [...p.days, idx].sort(),
                    }))
                  }
                  className={`px-3 py-1.5 rounded border text-sm ${form.days.includes(idx) ? "bg-gold-300" : "bg-white"}`}
                >
                  {name.slice(0, 3)}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium">Departure Time</label>
            <TimePicker time={form.departure_time} setTime={setTimeField("departure_time")} />
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit" disabled={saving}>{saving ? "Saving..." : schedule ? "Save changes" : "Create Schedule"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default PartnerScheduleFormModal;

