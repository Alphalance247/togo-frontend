/* eslint-disable react/prop-types */
import { VEHICLE_GROUPS } from "@/vehicleGroups";

/**
 * Grouped vehicle-type selector: the admin picks whole groups (Land / Water /
 * Train) instead of individual vehicle types. `selected` still holds the
 * individual vehicle_type values; `onToggleGroup(group)` toggles all of the
 * group's children at once.
 */
const VehicleGroupSelect = ({
  label = "Allowed vehicle types",
  selected = [],
  onToggleGroup,
}) => {
  const selectedGroups = VEHICLE_GROUPS.filter(
    (group) => group.types.length > 0 && group.types.every((t) => selected.includes(t))
  );

  return (
    <div className="space-y-1.5">
      <span className="text-sm font-medium">{label}</span>
      <div className="space-y-2.5 rounded-md border border-input p-3">
        {VEHICLE_GROUPS.map((group) => {
          const allChecked =
            group.types.length > 0 && group.types.every((t) => selected.includes(t));
          return (
            <label
              key={group.name}
              className="flex cursor-pointer items-start gap-2.5"
            >
              <input
                type="checkbox"
                className="mt-0.5 h-4 w-4"
                checked={allChecked}
                onChange={() => onToggleGroup(group)}
              />
              <span>
                <span className="text-sm font-medium">{group.name}</span>
                <span className="block text-xs text-gray-500">
                  {group.types.join(", ")}
                </span>
              </span>
            </label>
          );
        })}
      </div>
      <p className="text-xs text-gray-400">
        {selectedGroups.length
          ? `Scope: ${selectedGroups.map((g) => g.name).join(", ")}`
          : "No vehicle group selected (unrestricted vehicles)"}
      </p>
    </div>
  );
};

export default VehicleGroupSelect;