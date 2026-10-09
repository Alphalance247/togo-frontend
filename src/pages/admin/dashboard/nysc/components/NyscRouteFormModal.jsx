/* eslint-disable react/prop-types */
import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useMutation, useQueryClient } from "@tanstack/react-query";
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
import { createNyscRoute, updateNyscRoute } from "@/services/nysc";
import { toggleLoader } from "@/reducers/loaderReducer";
import { newNotification } from "@/reducers/notificationReducer";

const INPUT =
  "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring";

/**
 * Create / edit an NYSC route. Pass `route` to edit, `null` to create.
 * On success it invalidates every NYSC query so the analytics, report and
 * management tables all refresh together.
 */
const NyscRouteFormModal = ({ open, onOpenChange, route, onSaved }) => {
  const { token } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const queryClient = useQueryClient();
  const [states, setStates] = useState([]);
  const [form, setForm] = useState({
    pickup_state: "",
    orientation_state: "",
    orientation_camp_name: "",
    is_active: true,
  });

  useEffect(() => {
    setStates(NaijaStates.states() || []);
  }, []);

  useEffect(() => {
    if (!open) return;
    setForm({
      pickup_state: route?.pickup_state || "",
      orientation_state: route?.orientation_state || "",
      orientation_camp_name: route?.orientation_camp_name || "",
      is_active: route ? Boolean(route.is_active) : true,
    });
  }, [open, route]);

  const setField = (field) => (event) =>
    setForm((prev) => ({ ...prev, [field]: event.target.value }));

  const mutation = useMutation({
    mutationFn: (payload) =>
      route
        ? updateNyscRoute(token, route.id, payload)
        : createNyscRoute(token, payload),
    onMutate: () => dispatch(toggleLoader(true)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["nyscAdminRoutes"] });
      queryClient.invalidateQueries({ queryKey: ["nyscRoutesReport"] });
      queryClient.invalidateQueries({ queryKey: ["nyscAnalytics"] });
      queryClient.invalidateQueries({ queryKey: ["nyscAnalyticsSummary"] });
      dispatch(
        newNotification({
          message: route ? "Route updated" : "Route created",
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
    if (!form.orientation_camp_name.trim()) {
      dispatch(
        newNotification({
          message: "Orientation camp name is required",
          type: "error",
        })
      );
      return;
    }
    if (form.pickup_state === form.orientation_state) {
      dispatch(
        newNotification({
          message: "Orientation state must differ from the pickup state",
          type: "error",
        })
      );
      return;
    }
    mutation.mutate({
      ...form,
      orientation_camp_name: form.orientation_camp_name.trim(),
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>{route ? "Edit route" : "New NYSC route"}</DialogTitle>
          <DialogDescription>
            {route
              ? "Update the corridor, camp name or availability."
              : "Define a pickup → orientation corridor customers can book."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="route-pickup" className="text-sm font-medium">
                Pickup state
              </label>
              <select
                id="route-pickup"
                value={form.pickup_state}
                onChange={setField("pickup_state")}
                className={INPUT}
                required
              >
                <option value="">Select state...</option>
                {states.map((state) => (
                  <option key={state} value={state}>
                    {state}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <label
                htmlFor="route-orientation"
                className="text-sm font-medium"
              >
                Orientation state
              </label>
              <select
                id="route-orientation"
                value={form.orientation_state}
                onChange={setField("orientation_state")}
                className={INPUT}
                required
              >
                <option value="">Select state...</option>
                {states.map((state) => (
                  <option key={state} value={state}>
                    {state}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="route-camp-name" className="text-sm font-medium">
              Orientation camp name
            </label>
            <input
              id="route-camp-name"
              type="text"
              value={form.orientation_camp_name}
              onChange={setField("orientation_camp_name")}
              placeholder="e.g. Ogun NYSC Orientation Camp, Sagamu"
              className={INPUT}
              required
            />
            <p className="text-[11px] text-[#B1B1B1]">
              Shown to customers as pickup state → camp name. Fares and pickup
              points are set per departure.
            </p>
          </div>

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

          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </DialogClose>
            <Button type="submit" disabled={mutation.isPending}>
              {mutation.isPending
                ? "Saving..."
                : route
                  ? "Save changes"
                  : "Create route"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default NyscRouteFormModal;