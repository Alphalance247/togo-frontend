import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
// Import specific icons we need
import * as LucideIcons from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export default function PromptSchedule({
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  hasEndDate,
  setHasEndDate,
  startTime,
  setStartTime,
  endTime,
  setEndTime,
  inactivityHours,
  setInactivityHours,
  timeOption,
  setTimeOption,
  frequency,
  setFrequency,
}) {
  // Ensure startDate and endDate are Date objects
  const safeStartDate =
    startDate instanceof Date ? startDate : new Date(startDate);
  const safeEndDate = endDate instanceof Date ? endDate : new Date(endDate);

  return (
    <div className="w-full max-w-md space-y-8 bg-white mt-10 rounded-lg">
      <h2 className="text-base font-bold !leading-6 text-[#b1b1b1]">
        Schedule
      </h2>

      <div className="space-y-6">
        {/* Date Selection */}
        <div className="space-y-4">
          <RadioGroup
            className="flex flex-col space-y-4"
            value={hasEndDate ? "endDate" : "noEndDate"}
            onValueChange={(value) => setHasEndDate(value === "endDate")}
          >
            <div className="flex flex-wrap items-center gap-y-2 space-x-2">
              <RadioGroupItem
                value="endDate"
                id="endDate"
                className="h-5 w-5 border-yellow-500 text-yellow-500"
              />
              <div className="flex flex-1 items-center space-x-2">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full justify-start text-left font-normal bg-gray-100"
                    >
                      {safeStartDate && !isNaN(safeStartDate)
                        ? safeStartDate.toLocaleDateString("en-GB")
                        : "Select date"}
                      <LucideIcons.Calendar className="ml-auto h-4 w-4 opacity-50" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={safeStartDate}
                      onSelect={(date) => {
                        // Ensure date is a valid Date object
                        setStartDate(date || new Date());
                      }}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>

                <span className="text-gray-500">-</span>

                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full justify-start text-left font-normal bg-gray-100"
                      disabled={!hasEndDate}
                    >
                      {safeEndDate && !isNaN(safeEndDate)
                        ? safeEndDate.toLocaleDateString("en-GB")
                        : "Select date"}
                      <LucideIcons.Calendar className="ml-auto h-4 w-4 opacity-50" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={safeEndDate}
                      onSelect={(date) => {
                        // Ensure date is a valid Date object
                        setEndDate(date || new Date());
                      }}
                      initialFocus
                      disabled={(date) => date < safeStartDate}
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-y-2 space-x-2">
              <RadioGroupItem
                value="noEndDate"
                id="noEndDate"
                className="h-5 w-5 border-gray-200"
              />
              <Label htmlFor="noEndDate" className="font-medium text-gray-700">
                No end date
              </Label>
            </div>
          </RadioGroup>
        </div>

        {/* Time Selection */}
        <div className="space-y-4">
          <p className="text-sm mt-8 font-medium text-gray-700">Time</p>
          <RadioGroup
            className="flex flex-col space-y-4"
            value={timeOption}
            onValueChange={setTimeOption}
          >
            <div className="flex flex-wrap items-center gap-y-2 space-x-2">
              <RadioGroupItem
                value="specific"
                id="specific"
                className="h-5 w-5 border-yellow-500 text-yellow-500"
              />
              <div className="flex flex-wrap items-center gap-y-2 space-x-2">
                <Input
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="w-32 bg-gray-100"
                />
                <span className="text-gray-700">to</span>
                <Input
                  type="time"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className="w-32 bg-gray-100"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-y-2 space-x-2">
              <RadioGroupItem
                value="inactivity"
                id="inactivity"
                className="h-5 w-5 border-gray-200"
              />
              <div className="flex flex-wrap items-center gap-y-2 space-x-2">
                <span className="text-gray-700">After</span>
                <Input
                  type="number"
                  value={inactivityHours}
                  min={0}
                  onChange={(e) =>
                    setInactivityHours(parseInt(e.target.value) || 0)
                  }
                  className="w-16 h-8 bg-gray-100"
                  disabled={timeOption !== "inactivity"}
                />
                <span className="text-gray-700">hours of inactivity</span>
              </div>
            </div>
          </RadioGroup>
        </div>

        {/* Frequency */}
        <div className="space-y-2">
          <p className="text-sm font-medium text-gray-700">Frequency</p>
          <Select value={frequency} onValueChange={setFrequency}>
            <SelectTrigger className="w-full bg-gray-100">
              <SelectValue placeholder="Select frequency" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="rush_hour">Rush hour</SelectItem>
              <SelectItem value="daytime">Daytime</SelectItem>
              <SelectItem value="evening_rush_hour">
                Evening Rush Hour
              </SelectItem>
              <SelectItem value="night_safety">Night Safety</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}
