/* eslint-disable react/prop-types */
import * as React from "react";
import { format } from "date-fns";
import { CalendarClock } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { TimePickerPanel } from "./TimePicker";

/**
 * Popover date + time picker combining `DatePicker` and `TimePicker` into one
 * control: a single trigger opens a calendar with the custom time picker
 * panel (analog clock dial) beneath it.
 *
 * - `date` - `Date | null` (same as `DatePicker`)
 * - `time` - `HH:MM` string ("" when unset, same as `TimePicker`)
 */
const DateTimePicker = ({ date, setDate, time, setTime, isLoading }) => {
  const hasValue = Boolean(date) || Boolean(time);

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="outline"
          disabled={isLoading}
          className={cn(
            "w-full justify-between text-left font-normal text-[10px]",
            !hasValue && "text-muted-foreground"
          )}
        >
          {hasValue ? (
            <span>
              {date ? format(date, "MMM d, yyyy") : ""}
              {date && time ? " " : ""}
              {time}
            </span>
          ) : (
            <span>Pick date &amp; time</span>
          )}
          <CalendarClock />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className="w-auto overflow-auto p-2"
        style={{
          maxHeight:
            "min(70vh, var(--radix-popover-content-available-height, 70vh))",
        }}
      >
        <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
        <TimePickerPanel
          time={time}
          setTime={setTime}
          className="mt-2 w-full border-t border-border pt-2"
        />
      </PopoverContent>
    </Popover>
  );
};

export default DateTimePicker;
