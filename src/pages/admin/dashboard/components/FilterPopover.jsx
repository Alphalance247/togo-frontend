import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Filter, CalendarIcon } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
// import {
//   Drawer,
//   DrawerClose,
//   DrawerContent,
//   DrawerFooter,
//   DrawerHeader,
//   DrawerTitle,
//   DrawerTrigger,
// } from "@/components/ui/drawer";
import { format } from "date-fns";
import { useState } from "react";

export default function FilterPopover({ filters, onFilterChange }) {
  // Use local state to track filter changes before applying
  const [localFilters, setLocalFilters] = useState(filters);
  const [openDatePicker, setOpenDatePicker] = useState("");

  // Handle change for any filter option
  const handleFilterChange = (filterId, value) => {
    setLocalFilters(
      localFilters.map((filter) =>
        filter.id === filterId ? { ...filter, selected: value } : filter
      )
    );
    // Close date picker popover after selection
    if (openDatePicker === filterId) {
      setOpenDatePicker("");
    }
  };

  // Apply all filters at once
  const applyFilters = () => {
    onFilterChange(localFilters);
  };

  // Reset all filters
  const resetFilters = () => {
    const resetFilters = localFilters.map((filter) => ({
      ...filter,
      selected:
        filter.type === "date" ? null : filter.type === "select" ? "" : "",
    }));
    setLocalFilters(resetFilters);
    onFilterChange(resetFilters);
  };

  // Format date for display
  const formatDate = (date) => {
    return date ? format(date, "PPP") : "";
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Filter className="text-[#B1B1B1] w-7 h-7 cursor-pointer" />
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <div className="space-y-4">
          <h3 className="font-medium">Filter Options</h3>

          {localFilters.map((filter) => (
            <div
              key={filter.id}
              className="grid grid-cols-4 items-center gap-2 w-full "
            >
              <Label htmlFor={filter.id} className="font-normal">
                {filter.label}
              </Label>
              
              {filter.type === "text" && (
                <div className="col-span-3">
                  <Input
                    id={filter.id}
                    className="h-8"
                    value={filter.selected || ""}
                    onChange={(e) =>
                      handleFilterChange(filter.id, e.target.value)
                    }
                    placeholder={filter.placeholder || ""}
                  />
                </div>
              )}
              {filter.type === "select" && (
                <div className="col-span-3">
                  <Select
                    value={filter.selected || ""}
                    onValueChange={(value) =>
                      handleFilterChange(filter.id, value)
                    }
                  >
                    <SelectTrigger className="h-8">
                      <SelectValue
                        placeholder={filter.placeholder || "Select option"}
                      />
                    </SelectTrigger>
                    <SelectContent>
                      {filter.options.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}
             
              {filter.type === "date" && (
                <div className="col-span-3">
                  <Popover
                    open={openDatePicker === filter.id}
                    onOpenChange={(open) => {
                      if (open) setOpenDatePicker(filter.id);
                      else setOpenDatePicker("");
                    }}
                  >
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full h-8 justify-start text-left font-normal"
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {filter.selected
                          ? formatDate(filter.selected)
                          : filter.placeholder || "Pick a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={filter.selected}
                        onSelect={(date) => handleFilterChange(filter.id, date)}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              )}
            </div>
          ))}

          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" size="sm" onClick={resetFilters}>
              Reset
            </Button>
            <Button size="sm" onClick={applyFilters}>
              Apply Filters
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
