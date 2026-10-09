import React from "react";
import { EllipsisVertical } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const TRIGGER =
  "flex h-8 w-8 items-center justify-center rounded-lg text-[#695E0F] cursor-pointer hover:bg-[#FCF8DE] outline-none";

const ITEM =
  "text-xs text-[#343434] focus:text-[#343434] data-[disabled]:text-[#B1B1B1]";

const DANGER_ITEM = "text-[#D92D20] focus:text-[#D92D20]";

/**
 * Row action menu shared by the NYSC tables. Instead of an inline list of
 * action links each row renders a single ⋮ icon that opens a dropdown with
 * the same actions.
 *
 * `actions` entries: `{ label, icon, onClick, disabled?, danger? }`.
 */
const NyscRowActions = ({ actions = [], title = "Actions" }) => (
  <DropdownMenu>
    <DropdownMenuTrigger asChild>
      <button
        type="button"
        title={title}
        aria-label={title}
        className={TRIGGER}
      >
        <EllipsisVertical className="h-4 w-4" />
      </button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end" className="min-w-[170px]">
      {actions.map((action, index) => {
        const Icon = action.icon;
        return (
          <DropdownMenuItem
            key={`${action.label}-${index}`}
            disabled={action.disabled}
            onClick={action.onClick}
            className={`${ITEM} ${action.danger ? DANGER_ITEM : ""}`}
          >
            {Icon ? <Icon className="h-4 w-4" /> : null}
            {action.label}
          </DropdownMenuItem>
        );
      })}
    </DropdownMenuContent>
  </DropdownMenu>
);

export default NyscRowActions;