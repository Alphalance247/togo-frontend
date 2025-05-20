import * as React from "react"
import { format, isAfter } from "date-fns"
import { CalendarIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

export default function DatePickerWithRange({
  className,
  value,
  onChange,
  defaultValue = {
    from: new Date(2024, 0, 20),
    to: new Date(),
  },
  maxDate = new Date(), 
}) {
  // Use controlled component if value and onChange are provided
  // Otherwise use internal state with defaultValue
  const [internalDate, setInternalDate] = React.useState(defaultValue)
  
  // Determine if we're using controlled or uncontrolled mode
  const isControlled = value !== undefined && onChange !== undefined
  const date = isControlled ? value : internalDate
  
  // Handle date selection with validation
  const handleSelect = (newDate) => {
    // Apply validation rules
    let validatedDate = { ...newDate }
    
    // Prevent selecting end date beyond today/maxDate
    if (validatedDate.to && isAfter(validatedDate.to, maxDate)) {
      validatedDate.to = maxDate
    }
    
    if (isControlled) {
      onChange(validatedDate)
    } else {
      setInternalDate(validatedDate)
    }
  }

  return (
    <div className={cn("", className)}>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            id="date"
            variant={"outline"}
            className={cn(
              "w-[200px] justify-between text-left font-normal text-[10px]",
              !date && "text-muted-foreground"
            )}
          >
            {date?.from ? (
              date.to ? (
                <>
                  {format(date.from, "LLL dd, y")} -{" "}
                  {format(date.to, "LLL dd, y")}
                </>
              ) : (
                format(date.from, "LLL dd, y")
              )
            ) : (
              <span>Pick a date</span>
            )}
            <CalendarIcon />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            initialFocus
            mode="range"
            defaultMonth={date?.from}
            selected={date}
            onSelect={handleSelect}
            numberOfMonths={2}
            disabled={(date) => isAfter(date, maxDate)}
            toDate={maxDate}
          />
        </PopoverContent>
      </Popover>
    </div>
  )
}