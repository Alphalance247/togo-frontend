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

const DIAL_SIZE = 256;
const CENTER = DIAL_SIZE / 2;
/** Radius of the dial numbers; radius of the small minute dots. */
const R_NUMBER = 100;
const R_TICK = 78;
const BRAND = "#1d1e1d";

const MINUTE_TICKS = Array.from({ length: 60 }, (_, i) => i);
const HOUR_NUMBERS = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

/** `HH:MM` -> 12-hour parts (`12:00` defaults when unset or malformed). */
const toParts = (time) => {
  if (!time) return { hour: "12", minute: "00", period: "AM" };
  const [h, m] = String(time).split(":").map(Number);
  // Never surface "undefined"/NaN in the readout - a missing or invalid
  // minute falls back to "00" (and a missing hour to 12).
  const hour = Number.isFinite(h) ? h : 12;
  const minute = Number.isFinite(m) ? m : 0;
  return {
    hour: String(hour % 12 || 12).padStart(2, "0"),
    minute: String(minute).padStart(2, "0"),
    // Invalid input behaves like unset: 12:00 AM.
    period: Number.isFinite(h) && h >= 12 ? "PM" : "AM",
  };
};

/** 12-hour parts -> the `HH:MM` string the form and payload use. */
const fromParts = ({ hour, minute, period }) => {
  const hValue = Number(hour);
  const mValue = Number(minute);
  const h = (Number.isFinite(hValue) ? hValue : 12) % 12 + (period === "PM" ? 12 : 0);
  const m = Number.isFinite(mValue) ? mValue : 0;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
};

/** Point on the dial at `angleDeg` (0 = 3 o'clock, -90 = 12 o'clock). */
const pointAt = (angleDeg, r) => {
  const rad = (angleDeg * Math.PI) / 180;
  return { x: CENTER + r * Math.cos(rad), y: CENTER + r * Math.sin(rad) };
};

const hourAngle = (h) => (Number(h) % 12) * 30 - 90;
const minuteAngle = (m) => Number(m) * 6 - 90;

/**
 * Material-style analog time picker panel: a digital readout (hour, minute,
 * AM/PM) above a tappable / draggable clock dial - pick the hour ring, then
 * the minute ring. Controlled by an `HH:MM` string (`""` when unset).
 * Exported separately so `DateTimePicker` can render it inline inside its own
 * popover.
 */
export const TimePickerPanel = ({ time, setTime, className }) => {
  const { hour, minute, period } = toParts(time);
  // Which ring the dial is editing; switches to minutes after an hour pick.
  const [mode, setMode] = React.useState("hour");
  const [dragging, setDragging] = React.useState(false);
  const pendingMinuteMode = React.useRef(false);
  const dialRef = React.useRef(null);

  /** Angle -> selection, following the pointer across the dial. */
  const selectFromPointer = (event) => {
    const dial = dialRef.current;
    if (!dial) return;
    const rect = dial.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    if (Math.hypot(dx, dy) < 12) return; // dead zone around the center pin
    const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
    if (mode === "hour") {
      const h = ((Math.round((angle + 90) / 30) % 12) + 12) % 12;
      setTime(fromParts({ hour: String(h || 12), minute, period }));
      // Switch rings only on release, so an hour drag can't spill into
      // picking a minute at the same angle.
      pendingMinuteMode.current = true;
    } else {
      const m = ((Math.round((angle + 90) / 6) % 60) + 60) % 60;
      setTime(fromParts({ hour, minute: String(m).padStart(2, "0"), period }));
    }
  };

  const tip = pointAt(
    mode === "hour" ? hourAngle(hour) : minuteAngle(minute),
    R_NUMBER
  );

  return (
    <div className={cn("w-[288px] space-y-3", className)}>
      {/* Digital readout - tapping a box switches the dial ring. */}
      <div className="flex items-center justify-center gap-1">
        <button
          type="button"
          onClick={() => setMode("hour")}
          className={cn(
            "rounded-md px-2 py-1 text-2xl font-medium tabular-nums transition-colors",
            mode === "hour"
              ? "bg-[#1d1e1d] text-white"
              : "text-muted-foreground hover:bg-accent"
          )}
        >
          {hour}
        </button>
        <span className="text-2xl font-medium text-muted-foreground">:</span>
        <button
          type="button"
          onClick={() => setMode("minute")}
          className={cn(
            "rounded-md px-2 py-1 text-2xl font-medium tabular-nums transition-colors",
            mode === "minute"
              ? "bg-[#1d1e1d] text-white"
              : "text-muted-foreground hover:bg-accent"
          )}
        >
          {minute}
        </button>
        <div className="ml-2 flex overflow-hidden rounded-md border border-border">
          {["AM", "PM"].map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setTime(fromParts({ hour, minute, period: p }))}
              className={cn(
                "px-2.5 py-1.5 text-xs font-medium transition-colors",
                period === p
                  ? "bg-[#1d1e1d] text-white"
                  : "text-foreground hover:bg-accent"
              )}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-center">
        <div
          ref={dialRef}
          role="slider"
          aria-label={mode === "hour" ? "Select hour" : "Select minute"}
          aria-valuemin={mode === "hour" ? 1 : 0}
          aria-valuemax={mode === "hour" ? 12 : 59}
          aria-valuenow={mode === "hour" ? Number(hour) : Number(minute)}
          aria-valuetext={`${hour}:${minute} ${period}`}
          onPointerDown={(event) => {
            event.preventDefault();
            setDragging(true);
            event.currentTarget.setPointerCapture(event.pointerId);
            selectFromPointer(event);
          }}
          onPointerMove={(event) => {
            if (dragging) selectFromPointer(event);
          }}
          onPointerUp={(event) => {
            setDragging(false);
            event.currentTarget.releasePointerCapture(event.pointerId);
            if (pendingMinuteMode.current) {
              pendingMinuteMode.current = false;
              setMode("minute");
            }
          }}
          onPointerCancel={() => {
            setDragging(false);
            pendingMinuteMode.current = false;
          }}
          className="relative h-64 w-64 cursor-pointer touch-none select-none rounded-full bg-muted"
        >
          <svg
            className="absolute inset-0"
            viewBox={`0 0 ${DIAL_SIZE} ${DIAL_SIZE}`}
          >
            <line
              x1={CENTER}
              y1={CENTER}
              x2={tip.x}
              y2={tip.y}
              stroke={BRAND}
              strokeWidth={2}
            />
            <circle cx={tip.x} cy={tip.y} r={18} fill={BRAND} />
            <circle cx={CENTER} cy={CENTER} r={4} fill={BRAND} />
          </svg>

          {mode === "minute" &&
            MINUTE_TICKS.map((m) => {
              const p = pointAt(minuteAngle(m), R_TICK);
              return (
                <span
                  key={m}
                  className="absolute h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-muted-foreground/60"
                  style={{ left: p.x, top: p.y }}
                />
              );
            })}

          {(mode === "hour"
            ? HOUR_NUMBERS
            : MINUTE_TICKS.filter((m) => m % 5 === 0)
          ).map((value) => {
            const p = pointAt(
              mode === "hour" ? hourAngle(value) : minuteAngle(value),
              R_NUMBER
            );
            const active =
              mode === "hour"
                ? Number(hour) === value
                : Number(minute) === value;
            return (
              <span
                key={value}
                className={cn(
                  "pointer-events-none absolute z-10 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-sm font-medium tabular-nums",
                  active ? "text-white" : "text-foreground"
                )}
                style={{ left: p.x, top: p.y }}
              >
                {mode === "minute" ? String(value).padStart(2, "0") : value}
              </span>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-border pt-2">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="h-7 px-2 text-xs"
          disabled={!time}
          onClick={() => {
            setTime("");
            setMode("hour");
          }}
        >
          Clear
        </Button>
        <span className="text-[10px] text-muted-foreground">
          Saved as 24-hour time
        </span>
      </div>
    </div>
  );
};

/**
 * Custom popover time picker matching `DatePicker`'s look. `time` is an
 * `HH:MM` string (`""` when unset).
 */
const TimePicker = ({
  time,
  setTime,
  isLoading,
  className,
  placeholder = "Pick a time",
}) => {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="outline"
          disabled={isLoading}
          className={cn(
            "w-[154px] justify-between text-left font-normal text-[10px]",
            !time && "text-muted-foreground",
            className
          )}
        >
          {time || <span>{placeholder}</span>}
          <Clock />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className="w-auto overflow-auto p-3"
        style={{
          maxHeight:
            "min(70vh, var(--radix-popover-content-available-height, 70vh))",
        }}
      >
        <TimePickerPanel time={time} setTime={setTime} />
      </PopoverContent>
    </Popover>
  );
};

export default TimePicker;