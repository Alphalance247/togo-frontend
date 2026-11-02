import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useQueryClient } from "@tanstack/react-query";
import NaijaStates from "naija-state-local-government";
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
import { createPartnerRoute, updatePartnerRoute } from "@/services/partner";
import { newNotification } from "@/reducers/notificationReducer";

const INPUT = "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring";

const PartnerRouteFormModal = ({ open, onOpenChange, route, onSaved }) => {
  const { token } = useSelector((s) => s.user);
  const dispatch = useDispatch();
  const qc = useQueryClient();
  const [states, setStates] = useState([]);
  const [rideType, setRideType] = useState("INTER_CITY");
  const [originState, setOriginState] = useState("");
  const [destinationState, setDestinationState] = useState("");
  const [dropOff, setDropOff] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setStates(NaijaStates.states() || []);
  }, []);

  useEffect(() => {
    if (!open) return;
    setRideType(route?.ride_type || "INTER_CITY");
    setOriginState(route?.origin_state || "");
    setDestinationState(route?.destination_state || "");
    setDropOff(route?.destination_city || "");
  }, [open, route]);

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ride_type: rideType,
        origin_state: originState,
        destination_city: dropOff,
      };
      if (rideType === "INTER_STATE") {
        payload.destination_state = destinationState;
      } else {
        payload.destination_state = originState;
      }
      if (route?.id) {
        await updatePartnerRoute(token, route.id, payload);
        dispatch(newNotification({ message: "Route updated", type: "success" }));
      } else {
        await createPartnerRoute(token, payload);
        dispatch(newNotification({ message: "Route created", type: "success" }));
      }
      qc.invalidateQueries({ queryKey: ["partnerRoutes"] });
      onSaved?.();
      onOpenChange(false);
    } catch (err) {
      dispatch(newNotification({ message: err?.message || "Failed to save route", type: "error" }));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{route ? "Edit Route" : "Create Route"}</DialogTitle>
          <DialogDescription>Manage transportation route</DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-sm font-medium">Ride Type</label>
            <select value={rideType} onChange={(e) => setRideType(e.target.value)} className={INPUT}>
              <option value="INTER_CITY">Intercity</option>
              <option value="INTER_STATE">Interstate</option>
            </select>
          </div>

          {rideType === "INTER_STATE" ? (
            <>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Pickup State</label>
                <select value={originState} onChange={(e) => setOriginState(e.target.value)} className={INPUT} required>
                  <option value="">Select state</option>
                  {states.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Destination State</label>
                <select value={destinationState} onChange={(e) => setDestinationState(e.target.value)} className={INPUT} required>
                  <option value="">Select state</option>
                  {states.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </>
          ) : (
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Origin State</label>
              <select value={originState} onChange={(e) => setOriginState(e.target.value)} className={INPUT} required>
                <option value="">Select state</option>
                {states.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          )}

          <div className="space-y-1.5">
            <label className="text-sm font-medium">Final Drop-off Bus Stop</label>
            <input value={dropOff} onChange={(e) => setDropOff(e.target.value)} className={INPUT} placeholder="e.g. Ojota Bus Terminal" />
          </div>

          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit" disabled={saving}>{saving ? "Saving..." : route ? "Save changes" : "Create Route"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default PartnerRouteFormModal;
