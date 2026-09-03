// Frontend-only grouping of vehicle types into transport categories.
// The backend still receives the individual vehicle_type values.
export const VEHICLE_GROUPS = [
  { name: "Land", types: ["Car", "Bus", "Tricycle", "Motorcycle", "Bicycle"] },
  { name: "Water", types: ["Boat"] },
  { name: "Train", types: ["Train"] },
];

/**
 * Map a list of vehicle types to display labels: any group whose child types
 * are all present collapses to the group name ("Land", "Water", "Train");
 * partial/legacy selections fall back to the individual type names.
 */
export const vehicleTypeGroupLabels = (vehicleTypes = []) => {
  const selected = new Set(vehicleTypes || []);
  const labels = [];
  const covered = new Set();
  VEHICLE_GROUPS.forEach((group) => {
    if (group.types.length && group.types.every((t) => selected.has(t))) {
      labels.push(group.name);
      group.types.forEach((t) => covered.add(t));
    }
  });
  const leftovers = (vehicleTypes || []).filter((t) => !covered.has(t));
  return [...labels, ...leftovers];
};