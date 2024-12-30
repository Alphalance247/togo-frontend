import React, { useState } from "react";
import { ArrowRightIcon, UploadCloud, CalendarIcon } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../../hooks/redux";
import {
  updateField,
  resetForm,
  selectEventForm,
  goBackToFirstStep,
} from "../../../reducers/eventSlice";
import { eventService } from "@/services/events";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { newNotification } from "../../../reducers/notificationReducer";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import {
  isEndTimeAfterStartTime,
  isDateInFuture,
} from "../utils/dateTimeValidations";

export default function StepTwo() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const formData = useAppSelector(selectEventForm);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [eventBanner, setEventBanner] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const daysOfWeek = [
    { key: "S", value: "Sunday" },
    { key: "M", value: "Monday" },
    { key: "T", value: "Tuesday" },
    { key: "W", value: "Wednesday" },
    { key: "T", value: "Thursday" },
    { key: "F", value: "Friday" },
    { key: "S", value: "Saturday" },
  ];

  const handleDayToggle = (day) => {
    const currentDays = formData.pick_a_day;
    const newDays = currentDays.includes(day)
      ? currentDays.filter((d) => d !== day)
      : [...currentDays, day];

    dispatch(updateField({ field: "pick_a_day", value: newDays }));
  };

  // Handle the schedule checkbox
  const handleScheduleChange = (e) => {
    const { checked } = e.target;
    if (checked) {
      // If checked, select all days of the week
      dispatch(
        updateField({
          field: "pick_a_day",
          value: daysOfWeek.map((day) => day.value),
        })
      );
      dispatch(
        updateField({
          field: "schedule",
          value: e.target.checked,
        })
      );
    } else {
      // If unchecked, clear all selected days
      dispatch(updateField({ field: "pick_a_day", value: [] }));
      dispatch(
        updateField({
          field: "schedule",
          value: e.target.checked,
        })
      );
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    console.log({ file });
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result);
      };
      reader.readAsDataURL(file);
      setEventBanner(file);
    }
  };

  const handleTimeChange = (field, value, isPeriodChange = false) => {
    let [hours, minutes] = formData[field].split(":").map(Number);
    let newPeriod = getTimePeriod(formData[field]);

    if (isPeriodChange) {
      // Handle period change (AM/PM toggle)
      newPeriod = value;
      if (newPeriod === "PM" && hours < 12) hours += 12;
      if (newPeriod === "AM" && hours >= 12) hours -= 12;
    } else {
      // Handle time input change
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
      !isEndTimeAfterStartTime(formData.start_time, newTime)
    ) {
      dispatch(
        newNotification({
          message: "End time must be after start time",
          type: "error",
        })
      );
    }
  };

  const getTimePeriod = (time) => {
    const hour = parseInt(time.split(":")[0]);
    return hour >= 12 ? "PM" : "AM";
  };

  const formatTime = (time) => {
    const [hours, minutes] = time.split(":").map(Number);
    let formattedHours = hours % 12;
    formattedHours = formattedHours === 0 ? 12 : formattedHours;
    return `${formattedHours.toString().padStart(2, "0")}:${minutes
      .toString()
      .padStart(2, "0")}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.date_of_event ||
      !isDateInFuture(new Date(formData.date_of_event))
    ) {
      dispatch(
        newNotification({
          message: "Event date must be in the future",
          type: "error",
        })
      );
      return;
    }

    if (!isEndTimeAfterStartTime(formData.start_time, formData.end_time)) {
      dispatch(
        newNotification({
          message: "End time must be after start time",
          type: "error",
        })
      );
      return;
    }

    setIsLoading(true);
    try {
      const formDataToSend = new FormData();

      if (eventBanner) {
        formDataToSend.append("upload_event_banner", eventBanner);
      }

      Object.entries(formData).forEach(([key, value]) => {
        if (key !== "currentScreen" && key !== "firstStepCompleted") {
          if (key === "date_of_event" && value) {
            formDataToSend.append(key, format(new Date(value), "yyyy-MM-dd"));
          } else {
            formDataToSend.append(key, value);
          }
        }
      });

      console.log({ formData });
      const response = await eventService.registerEvent(formDataToSend);
      if (response.status === 201) {
        dispatch(
          newNotification({
            message: "Event registered successfully!",
            type: "success",
          })
        );
        setIsLoading(false);
        dispatch(resetForm());

        navigate("/explore");
      }
      
      setIsLoading(false);
    } catch (error) {
      if (error.response && error.response.data) {
        const errorMessages = Object.entries(error.response.data)
          .map(([field, messages]) => `${field}: ${messages.join(", ")}`)
          .join("\n");

        dispatch(
          newNotification({
            message: `Failed to register event. Please correct the following errors:\n${errorMessages}`,
            type: "error",
          })
        );
      }
      setIsLoading(false);
    }
  };

  const handleGoBack = () => {
    dispatch(goBackToFirstStep());
  };

  return (
    <div className="container min-h-screen px-4 py-8 mx-auto bg-white">
      <h1 className="mb-8 text-2xl font-bold">
        Complete To Book Ride For Event
      </h1>

      <form className="space-y-6" onSubmit={handleSubmit}>
        <div className="space-y-2">
          <label className="text-sm font-medium">Event Venue Address</label>
          <input
            type="text"
            value={formData.event_venue_address}
            onChange={(e) =>
              dispatch(
                updateField({
                  field: "event_venue_address",
                  value: e.target.value,
                })
              )
            }
            className="w-full px-4 py-3 bg-gray-100 rounded-lg"
            placeholder="Gwagalada"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Date Of Event</label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant={"outline"}
                className={cn(
                  "w-full justify-start px-4 py-3 text-left font-normal bg-gray-100",
                  !formData.date_of_event && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="w-4 h-4 mr-2" />
                {formData.date_of_event ? (
                  format(new Date(formData.date_of_event), "PPP")
                ) : (
                  <span>Pick a date</span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={
                  formData.date_of_event
                    ? new Date(formData.date_of_event)
                    : undefined
                }
                onSelect={(date) => {
                  if (!date || !isDateInFuture(new Date(date.toISOString()))) {
                    dispatch(
                      newNotification({
                        message: "Event date must be in the future",
                        type: "error",
                      })
                    );
                  }
                  dispatch(
                    updateField({
                      field: "date_of_event",
                      value: date ? date.toISOString() : "",
                    })
                  );
                }}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Upload Event Banner</label>
          <div className="flex flex-col items-center justify-center h-64 bg-gray-100 rounded-lg cursor-pointer">
            <input
              type="file"
              onChange={handleImageUpload}
              className="hidden"
              id="banner-upload"
              accept="image/*"
            />
            <label
              htmlFor="banner-upload"
              className="flex flex-col items-center justify-center w-full h-full"
            >
              {previewUrl ? (
                <img
                  src={previewUrl}
                  alt="Event Banner Preview"
                  className="object-contain w-full h-full rounded-lg"
                />
              ) : (
                <div className="flex flex-col items-center">
                  <UploadCloud className="w-12 h-12 mb-2 text-gray-500" />
                  <span className="text-sm text-gray-500">
                    Click to upload event banner
                  </span>
                </div>
              )}
            </label>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">Schedule</span>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={formData.schedule}
              onChange={(e) => handleScheduleChange(e)}
              className="sr-only peer"
            />
            <div className="peer h-6 w-11 rounded-full bg-gray-200 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-black peer-checked:after:translate-x-full peer-checked:after:border-white"></div>
            <span className="ml-3 text-sm font-medium">All-Day</span>
          </label>
        </div>

        {!formData.schedule && (
          <div className="space-y-2">
            <label className="text-sm font-medium">Pick a Day</label>
            <div className="flex justify-between">
              {daysOfWeek.map((day) => (
                <button
                  key={day.value}
                  type="button"
                  onClick={() => handleDayToggle(day.value)}
                  className={`h-10 w-10 rounded-2xl ${
                    formData.pick_a_day.includes(day.value)
                      ? "bg-black text-white"
                      : "bg-gray-100 text-black"
                  }`}
                >
                  {day.key}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-2">
          <label className="text-sm font-medium">
            Set Start & End Time For Event
          </label>
          <div className="flex items-center justify-center gap-4">
            <div className="flex items-center justify-between px-6 py-3 bg-gray-100 rounded-xl basis-1/2">
              <input
                type="time"
                value={formatTime(formData.start_time)}
                onChange={(e) => handleTimeChange("start_time", e.target.value)}
                className="bg-transparent w-[4.5rem] outline-none text-lg appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-inner-spin-button]:hidden [&::-webkit-clear-button]:hidden [&::-webkit-datetime-edit-ampm-field]:hidden"
              />
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="ghost" className="p-0">
                    <span className="mr-2">
                      {getTimePeriod(formData.start_time)}
                    </span>
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-24 p-0">
                  <Button
                    className="w-full rounded-t-lg rounded-b-none"
                    onClick={() => handleTimeChange("start_time", "AM", true)}
                  >
                    AM
                  </Button>
                  <Button
                    className="w-full rounded-t-none rounded-b-lg"
                    onClick={() => handleTimeChange("start_time", "PM", true)}
                  >
                    PM
                  </Button>
                </PopoverContent>
              </Popover>
            </div>

            <ArrowRightIcon className="w-6 h-6 text-[#B1B1B1]" />

            <div className="flex items-center justify-between px-6 py-3 bg-gray-100 rounded-xl basis-1/2">
              <input
                type="time"
                value={formatTime(formData.end_time)}
                onChange={(e) => handleTimeChange("end_time", e.target.value)}
                className="bg-transparent w-[4.5rem] outline-none text-lg appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-inner-spin-button]:hidden [&::-webkit-clear-button]:hidden [&::-webkit-datetime-edit-ampm-field]:hidden"
              />
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="ghost" className="p-0">
                    <span className="mr-2">
                      {getTimePeriod(formData.end_time)}
                    </span>
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-24 p-0">
                  <Button
                    className="w-full rounded-t-lg rounded-b-none"
                    onClick={() => handleTimeChange("end_time", "AM", true)}
                  >
                    AM
                  </Button>
                  <Button
                    className="w-full rounded-t-none rounded-b-lg"
                    onClick={() => handleTimeChange("end_time", "PM", true)}
                  >
                    PM
                  </Button>
                </PopoverContent>
              </Popover>
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          <button
            type="button"
            onClick={handleGoBack}
            className="w-full py-4 text-black transition-colors bg-white border border-black rounded-lg hover:bg-gray-100"
          >
            Go Back
          </button>
          <button
            disabled={isLoading}
            type="submit"
            className="flex flex-col items-center justify-center w-full py-4 text-center text-white transition-colors bg-black rounded-lg hover:bg-black/90"
          >
            {isLoading ? (
              <svg
                className="w-5 h-5 mr-3 -ml-1 text-white animate-spin"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
            ) : (
              "Book For Your Event"
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
