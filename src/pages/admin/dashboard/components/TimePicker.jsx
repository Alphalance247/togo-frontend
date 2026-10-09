/* eslint-disable react/prop-types */
import * as React from "react";
import { Clock } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

/**
 * Popover time picker matching `DatePicker`'s look. `time` is a `HH:MM`
 * string ("" when unset) - the same shape `<input type="time">` uses.
 */
const TimePicker = ({ time, setTime, isLoading }) => {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant={"outline"}
          disabled={isLoading}
          className={cn(
            "w-[154px] justify-between text-left font-normal text-[10px]",
            !time && "text-muted-foreground"
          )}
        >
          {time ? time : <span>Pick a time</span>}
          <Clock />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-2">
        <input
          type="time"
          step={60}
          value={time}
          onChange={(e) => setTime(e.target.value)}
          aria-label="Time"
          className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring"
        />
      </PopoverContent>
    </Popover>
  );
};

export default TimePicker;