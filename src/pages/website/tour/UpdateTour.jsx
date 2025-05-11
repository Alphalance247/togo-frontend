import { useDispatch, useSelector } from "react-redux";
import {
  ArrowLeft,
  Plus,
  Minus,
  ArrowRightIcon,
  CalendarIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useEffect, useState } from "react";
import {
  updateExperiencePrice,
  updateExperienceLocation,
  addExperience,
  removeExperience,
  toggleAllDay,
  toggleDay,
  updateField,
  resetForm,
} from "../../../reducers/tourSlice";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  formatTime,
  getTimePeriod,
  isDateInFuture,
  isEndTimeAfterStartTime,
} from "../utils/dateTimeValidations";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { tourService } from "@/services/tour";
import { newNotification } from "@/reducers/notificationReducer";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { fetchTours } from "@/reducers/tourBookingSlice";
import { toggleLoader } from "@/reducers/loaderReducer";

const daysOfWeek = [
  { key: "S", value: "Sunday" },
  { key: "M", value: "Monday" },
  { key: "T", value: "Tuesday" },
  { key: "W", value: "Wednesday" },
  { key: "T", value: "Thursday" },
  { key: "F", value: "Friday" },
  { key: "S", value: "Saturday" },
];

const ExperienceInput = ({
  index,
  experience,
  onLocationChange,
  onPriceChange,
  onAdd,
  onRemove,
}) => (
  <div className="space-y-4">
    <div className="p-2 bg-gray-100 rounded-lg">
      <Input
        id={`tour_experience-${index}`}
        value={experience.tour_experience}
        onChange={(e) => onLocationChange(index, e.target.value)}
        className="mt-1 border-none shadow-none"
      />
    </div>
    <div className="relative flex items-center justify-between p-4 space-y-4 bg-gray-100 rounded-lg">
      <div className="flex-1 mr-4">
        <Label htmlFor={`price-${index}`} className="text-sm text-gray-500">
          Price
        </Label>
        <Input
          id={`price-${index}`}
          value={experience.price}
          onChange={(e) => onPriceChange(index, e.target.value)}
          className="w-11/12 mt-1 border-none shadow-none"
        />
      </div>
      <Button
        variant="outline"
        size="icon"
        onClick={index === 0 ? onAdd : () => onRemove(index)}
        className="absolute flex-shrink-0 p-5 bg-black border-4 border-white right-4 top-5 group rounded-2xl"
      >
        {index === 0 ? (
          <Plus className="w-4 h-4 text-white group-hover:text-black" />
        ) : (
          <Minus className="w-4 h-4 text-white group-hover:text-black" />
        )}
      </Button>
    </div>
  </div>
);

const TimeInput = ({ label, time, onTimeChange, onPeriodChange }) => {
  const [showTimeModal, setShowTimeModal] = useState(false);
  const [localHours, setLocalHours] = useState(parseInt(time.split(":")[0]) % 12 || 12);
  const [localMinutes, setLocalMinutes] = useState(parseInt(time.split(":")[1]));
  const period = getTimePeriod(time);

  const handleModalSubmit = () => {
    // Convert to 24-hour format based on period
    let hours24 = localHours;
    if (period === "PM" && localHours < 12) hours24 += 12;
    if (period === "AM" && localHours === 12) hours24 = 0;
    
    const newTime = `${hours24.toString().padStart(2, "0")}:${localMinutes.toString().padStart(2, "0")}`;
    onTimeChange(newTime);
    setShowTimeModal(false);
  };

  // Generate hours and minutes options
  const hoursOptions = Array.from({ length: 12 }, (_, i) => i + 1);
  const minutesOptions = Array.from({ length: 60 }, (_, i) => i);

  // Format for display
  const displayHours = localHours.toString().padStart(2, "0");
  const displayMinutes = localMinutes.toString().padStart(2, "0");

  return (
    <>
      <div 
        className="flex items-center justify-between px-6 py-3 bg-gray-100 rounded-xl basis-1/2 cursor-pointer"
        onClick={() => setShowTimeModal(true)}
      >
        <div className="text-lg">
          {displayHours}:{displayMinutes}
        </div>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" className="p-0">
              <span className="mr-2">{period}</span>
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-24 p-0">
            <Button
              className="w-full rounded-t-lg rounded-b-none"
              onClick={() => onPeriodChange("AM")}
            >
              AM
            </Button>
            <Button
              className="w-full rounded-t-none rounded-b-lg"
              onClick={() => onPeriodChange("PM")}
            >
              PM
            </Button>
          </PopoverContent>
        </Popover>
      </div>

      {showTimeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="w-[300px] p-6 bg-white rounded-xl">
            <h3 className="mb-4 text-xl font-semibold text-center">Select Time</h3>
            
            <div className="flex items-center justify-center gap-2 mb-6">
              <div className="flex flex-col items-center">
                <label className="mb-2 text-sm text-gray-500">Hour</label>
                <select
                  value={localHours}
                  onChange={(e) => setLocalHours(parseInt(e.target.value))}
                  className="w-20 p-2 text-center border border-gray-200 rounded"
                >
                  {hoursOptions.map(hour => (
                    <option key={`hour-${hour}`} value={hour}>
                      {hour.toString().padStart(2, "0")}
                    </option>
                  ))}
                </select>
              </div>
              
              <span className="text-2xl">:</span>
              
              <div className="flex flex-col items-center">
                <label className="mb-2 text-sm text-gray-500">Minute</label>
                <select
                  value={localMinutes}
                  onChange={(e) => setLocalMinutes(parseInt(e.target.value))}
                  className="w-20 p-2 text-center border border-gray-200 rounded"
                >
                  {minutesOptions.map(minute => (
                    <option key={`minute-${minute}`} value={minute}>
                      {minute.toString().padStart(2, "0")}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="flex flex-col items-center">
                <label className="mb-2 text-sm text-gray-500">Period</label>
                <select
                  value={period}
                  onChange={(e) => onPeriodChange(e.target.value)}
                  className="w-20 p-2 text-center border border-gray-200 rounded"
                >
                  <option value="AM">AM</option>
                  <option value="PM">PM</option>
                </select>
              </div>
            </div>
            
            <div className="flex justify-end gap-2">
              <Button 
                variant="outline"
                onClick={() => setShowTimeModal(false)}
              >
                Cancel
              </Button>
              <Button onClick={handleModalSubmit}>
                Save
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default function UpdateTour() {
  const dispatch = useDispatch();
  const tour = useSelector((state) => state.tour);
  const { token } = useSelector((state) => state.user);
  const { tours, status, error } = useSelector((state) => state.booking);
  const navigate = useNavigate();

  // Add debugging for tours data structure
  useEffect(() => {
    if (tours) {
      console.log('Tours data structure:', tours);
      if (tours.results && tours.results.length > 0) {
        console.log('First tour ID:', tours.results[0].id);
      } else {
        console.log('No tours found in the results array');
      }
    } else {
      console.log('Tours data is not available');
    }
  }, [tours]);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchTours());
    }
  }, [status, dispatch]);

  useEffect(() => {
    if (status === "loading" || status === "idle") {
      dispatch(toggleLoader(true));
    } else if (status === "failed") {
      dispatch(
        newNotification({
          message: "Something went wrong",
          extraMessage: "Please try again, or contact support",
          type: "",
        })
      );
      dispatch(toggleLoader(false));
    } else {
      dispatch(toggleLoader(false));
    }
  }, [status, dispatch]);

  useEffect(() => {
    if (tours && tours?.results?.length > 0) {
      const tourData = tours?.results[0];

      dispatch(resetForm());

      dispatch(
        updateField({
          field: "converging_point",
          value: tourData.converging_point,
        })
      );
      dispatch(
        updateField({
          field: "date",
          value: new Date(tourData.date).toISOString(),
        })
      );
      dispatch(
        updateField({ field: "start_time", value: tourData.start_time })
      );
      dispatch(updateField({ field: "end_time", value: tourData.end_time }));

      // Set all_day value
      if (tourData.all_day !== tour.all_day) {
        dispatch(toggleAllDay(tourData.all_day));
      } 
      if (!tourData.all_day && tourData.pick_day && tourData.pick_day.days) {
       
        console.log(`days: ${tourData.pick_day.days}`)
        
        tourData.pick_day.days.forEach((day) => {
          if (!tour.pick_day.days.includes(day)) {
        console.log(`day: ${day}`)


            dispatch(toggleDay(day));
          }
        });
      }

      // Set experiences
      if (tourData.experiences && tourData.experiences.experiences) {
        // Add each experience
        tourData.experiences.experiences.forEach((exp, index) => {
          if (index === 0) {
            // Update first experience
            dispatch(
              updateExperienceLocation({
                index: 0,
                tour_experience: exp.tour_experience,
              })
            );
            dispatch(
              updateExperiencePrice({
                index: 0,
                price: exp.price,
              })
            );
          } else {
            // Add additional experiences
            dispatch(addExperience());
            dispatch(
              updateExperienceLocation({
                index,
                tour_experience: exp.tour_experience,
              })
            );
            dispatch(
              updateExperiencePrice({
                index,
                price: exp.price,
              })
            );
          }
        });
      }
    }
  }, [tours, dispatch]);

  const [isUpdating, setIsUpdating] = useState(false);

  const handleExperienceLocationChange = (index, value) => {
    dispatch(updateExperienceLocation({ index, tour_experience: value }));
  };

  const handleTimeChange = (field, value, isPeriodChange = false) => {
    let [hours, minutes] = tour[field].split(":").map(Number);
    let newPeriod = getTimePeriod(tour[field]);

    if (isPeriodChange) {
      newPeriod = value;
      if (newPeriod === "PM" && hours < 12) hours += 12;
      if (newPeriod === "AM" && hours >= 12) hours -= 12;
    } else {
      [hours, minutes] = value.split(":").map(Number);
      if (newPeriod === "PM" && hours < 12) hours += 12;
      if (newPeriod === "AM" && hours === 12) hours = 0;
    }

    const newTime = `${hours.toString().padStart(2, "0")}:${minutes
      .toString()
      .padStart(2, "0")}`;
    dispatch(updateField({ field, value: newTime }));

    if (
      field === "end_time" &&
      !isEndTimeAfterStartTime(tour.start_time, newTime)
    ) {
      dispatch(
        newNotification({
          message: "End time must be after start time",
          type: "error",
        })
      );
    }
  };

  const handlePriceChange = (index, value) => {
    const newPrice = parseInt(value, 10);
    if (value === "" || value === "-") {
      dispatch(updateExperiencePrice({ index, price: value }));
    }
    if (!isNaN(newPrice) && newPrice >= 0) {
      dispatch(updateExperiencePrice({ index, price: newPrice }));
    }
  };

  const handleAddExperience = () => {
    dispatch(addExperience());
  };

  const handleRemoveExperience = (index) => {
    dispatch(removeExperience(index));
  };

  const handleDayToggle = (day) => {
    dispatch(toggleDay(day));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    console.log("handleUpdate called, tour data:", tour);

    if (!tour.date || !isDateInFuture(new Date(tour.date))) {
      console.log("Invalid date or date not in future");
      dispatch(
        newNotification({
          message: "Tour date must be in the future",
          type: "error",
        })
      );
      return;
    }

    if (!isEndTimeAfterStartTime(tour.start_time, tour.end_time)) {
      console.log("End time is not after start time");
      dispatch(
        newNotification({
          message: "End time must be after start time",
          type: "error",
        })
      );
      return;
    }

    const requiredFields = [
      "converging_point",
      "start_time",
      "end_time",
      "date",
    ];
    for (const field of requiredFields) {
      if (!tour[field]) {
        console.log(`Missing required field: ${field}`);
        dispatch(
          newNotification({
            message: `${field.replace("_", " ")} is required`,
            type: "error",
          })
        );
        return;
      }
    }

    if (!tour.pick_day || tour.pick_day.days.length === 0) {
      console.log("No days selected");
      dispatch(
        newNotification({
          message: "At least one day must be selected",
          type: "error",
        })
      );
      return;
    }

    setIsUpdating(true);
    console.log("All validations passed, sending update request");

    try {
      const formDataToSend = new FormData();
      formDataToSend.append("tour_guide", 1);

      if (tour.pick_day && tour.pick_day.days.length > 0) {
        formDataToSend.append("pick_day", JSON.stringify(tour.pick_day));
      }

      if (
        tour.experiences.experiences.length > 0 &&
        tour.experiences.experiences[0].tour_experience !== "" &&
        tour.experiences.experiences[0].price !== ""
      ) {
        formDataToSend.append("experiences", JSON.stringify(tour.experiences));
      }

      Object.entries(tour).forEach(([key, value]) => {
        if (key !== "pick_day" && key !== "experiences") {
          if (key === "date" && value) {
            formDataToSend.append(key, format(new Date(value), "yyyy-MM-dd"));
          } else {
            formDataToSend.append(key, value);
          }
        }
      });
      
      // Log the form data being sent
      console.log("FormData entries:");
      for (let [key, value] of formDataToSend.entries()) {
        console.log(`${key}: ${value}`);
      }
      
      // Make sure we have a valid tour ID
      if (!tours || !tours.results || !tours.results[0] || !tours.results[0].id) {
        console.error("No valid tour ID found:", tours);
        dispatch(
          newNotification({
            message: "Cannot update tour: No valid tour ID found",
            type: "error",
          })
        );
        setIsUpdating(false);
        return;
      }
      
      const tourId = tours.results[0].id;
      console.log(`Updating tour with ID: ${tourId}`);

      const response = await tourService.updateTour(
        tourId,
        token,
        formDataToSend
      );
      console.log("Update response:", response);
      
      if (response.status === 200) {
        dispatch(
          newNotification({
            message: "Tour updated successfully!",
            type: "success",
          })
        );
        setIsUpdating(false);
        dispatch(fetchTours());
        navigate("/create-tour");
      }
    } catch (error) {
      console.error("Error updating tour:", error);
      if (error.response && error.response.data) {
        const errorMessages = Object.entries(error.response.data)
          .map(([field, messages]) => `${field}: ${messages.join(", ")}`)
          .join("\n");

        dispatch(
          newNotification({
            message: `Failed to update Tour. Please correct the following errors:\n${errorMessages}`,
            type: "error",
          })
        );
      } else {
        // Handle case when there's no response data
        dispatch(
          newNotification({
            message: `Failed to update Tour: ${error.message || "Unknown error"}`,
            type: "error",
          })
        );
      }
    } finally {
      setIsUpdating(false);
    }
  };
  console.log(`tour: ${JSON.stringify(tour)}`);

  return (
    <div className="max-w-4xl min-h-screen p-4 mx-auto bg-white md:p-6 lg:p-8">
      <header className="flex items-center mb-8">
        <Link
          to="/tour"
          className="flex items-center gap-2 mb-6 text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h1 className="ml-4 text-2xl font-semibold">Tour Set Up</h1>
      </header>

      <section className="space-y-6">
        <div>
          <h2 className="mb-4 text-xl">ExploreFest Route</h2>
          <div className="p-4 bg-gray-100 rounded-lg">
            <Label
              htmlFor="startingPoint"
              className="text-sm font-bold text-gray-500"
            >
              Starting Point
            </Label>
            <Input
              id="startingPoint"
              value={tour.converging_point}
              onChange={(e) => {
                dispatch(
                  updateField({
                    field: "converging_point",
                    value: e.target.value,
                  })
                );
              }}
              className="mt-1 border-none shadow-none outline-none"
            />
          </div>
        </div>

        <div>
          <h2 className="mb-4 text-xl">Tour Experiences</h2>
          <div className="space-y-4">
            {tour.experiences.experiences.map((experience, index) => (
              <ExperienceInput
                key={index}
                index={index}
                experience={experience}
                onLocationChange={handleExperienceLocationChange}
                onPriceChange={handlePriceChange}
                onAdd={handleAddExperience}
                onRemove={handleRemoveExperience}
              />
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <label className="mb-4 text-xl">Tour Date</label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant={"outline"}
                className={cn(
                  "w-full justify-start px-4 py-3 text-left font-normal bg-gray-100 border-none",
                  !tour.date && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="w-4 h-4 mr-2" />
                {tour.date ? (
                  format(new Date(tour.date), "PPP")
                ) : (
                  <span>Pick a date</span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={tour.date ? new Date(tour.date) : undefined}
                onSelect={(date) => {
                  if (!date || !isDateInFuture(new Date(date.toISOString()))) {
                    dispatch(
                      newNotification({
                        message: "Tour date must be in the future",
                        type: "error",
                      })
                    );
                  }
                  dispatch(
                    updateField({
                      field: "date",
                      value: date ? date.toISOString() : "",
                    })
                  );
                }}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="mb-4 text-xl">Schedule</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={tour.all_day}
                onChange={() => dispatch(toggleAllDay(!tour.all_day))}
                className="sr-only peer"
              />
              <div className="peer h-6 w-11 rounded-full bg-gray-200 after:absolute after:left-[2px] after:top-[4px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-black peer-checked:after:translate-x-full peer-checked:after:border-white"></div>
              <span className="ml-3 text-lg font-medium">All-Day</span>
            </label>
          </div>

          {!tour.all_day && (
            <div>
              <h3 className="mb-4 text-xl">Pick a Day</h3>
              <div className="grid grid-cols-7 gap-2">
                {daysOfWeek.map((day) => (
                  <Button
                    key={day.value}
                    type="button"
                    onClick={() => handleDayToggle(day.value)}
                    className={`h-10 w-10 rounded-2xl ${
                      tour.pick_day.days.includes(day.value)
                        ? "bg-black text-white"
                        : "bg-gray-100 text-black"
                    }`}
                  >
                    {day.key}
                  </Button>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-2">
            <label className="mb-4 text-xl">Tour Time</label>
            <div className="flex items-center justify-center gap-4">
              <TimeInput
                label="Start Time"
                time={tour.start_time}
                onTimeChange={(value) => handleTimeChange("start_time", value)}
                onPeriodChange={(period) =>
                  handleTimeChange("start_time", period, true)
                }
              />
              <ArrowRightIcon className="w-6 h-6 text-[#B1B1B1]" />
              <TimeInput
                label="End Time"
                time={tour.end_time}
                onTimeChange={(value) => handleTimeChange("end_time", value)}
                onPeriodChange={(period) =>
                  handleTimeChange("end_time", period, true)
                }
              />
            </div>
          </div>
        </div>

        <Button
          className="w-full py-6 mt-8"
          onClick={handleUpdate}
          disabled={isUpdating}
          type="button"
        >
          {isUpdating ? "Updating..." : "Update Tour"}
        </Button>
        <Button
          variant="outline"
          className="w-full py-6 mt-8 border border-black"
          onClick={() => {
            navigate("/create-tour");
          }}
          type="button"
        >
          Create new Tour
        </Button>
      </section>
    </div>
  );
}
