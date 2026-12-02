import { useRef, useState } from "react";
import { format } from "date-fns";
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ImagePlus,
  Link2,
  Plus,
  X,
} from "lucide-react";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { Calendar } from "@/components/ui/calendar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { newNotification } from "@/reducers/notificationReducer";
import TimePicker from "./components/TimePicker";

const GreenTicketIcon = () => (
  <svg
    viewBox="0 0 48 44"
    fill="none"
    aria-hidden="true"
    className="w-12 h-11 text-[#28C745]"
  >
    <path
      d="M17.5 8.5 23.2 3.4a2.5 2.5 0 0 1 3.35 0l5.45 5.1"
      stroke="currentColor"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M8 10a5 5 0 0 0-5 5v4.5a3.5 3.5 0 1 1 0 7V31a5 5 0 0 0 5 5h32a5 5 0 0 0 5-5v-4.5a3.5 3.5 0 1 1 0-7V15a5 5 0 0 0-5-5H8Zm14.5 6a1.75 1.75 0 0 1 1.75 1.75v2.5a1.75 1.75 0 1 1-3.5 0v-2.5A1.75 1.75 0 0 1 22.5 16Zm0 9a1.75 1.75 0 0 1 1.75 1.75v2.5a1.75 1.75 0 1 1-3.5 0v-2.5A1.75 1.75 0 0 1 22.5 25Z"
      fill="currentColor"
    />
  </svg>
);

const DAYS_OF_WEEK = [
  { key: "Sunday", label: "S" },
  { key: "Monday", label: "M" },
  { key: "Tuesday", label: "T" },
  { key: "Wednesday", label: "W" },
  { key: "Thursday", label: "T" },
  { key: "Friday", label: "F" },
  { key: "Saturday", label: "S" },
];

const fieldInputClass =
  "h-14 px-4 py-2.5 rounded-[10px] border-zinc-400 bg-transparent text-base md:text-base text-black placeholder:text-stone-400 shadow-none focus-visible:ring-stone-900";

function CreateEventDetails() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const fileInputRef = useRef(null);

  const stepOneData = location.state?.eventBasics || {};
  const editEvent = location.state?.editEvent || null;

  const [venueAddress, setVenueAddress] = useState(
    editEvent?.venueAddress || ""
  );
  const [bannerPreview, setBannerPreview] = useState(editEvent?.image || null);
  const [bannerFile, setBannerFile] = useState(null);
  const [eventDate, setEventDate] = useState(() =>
    editEvent ? new Date(2025, 11, 29) : undefined
  );
  const [eventTime, setEventTime] = useState(editEvent?.eventTime || "");
  const [ticketOptions, setTicketOptions] = useState(
    editEvent?.ticketOptions?.length ? editEvent.ticketOptions : ["", ""]
  );
  const [selectedDays, setSelectedDays] = useState(
    editEvent?.selectedDays?.length
      ? editEvent.selectedDays
      : ["Monday", "Tuesday", "Wednesday", "Thursday"]
  );
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [eventLink, setEventLink] = useState("");

  const isFormComplete =
    venueAddress.trim() !== "" &&
    Boolean(eventDate) &&
    eventTime !== "" &&
    ticketOptions.some((t) => t.trim() !== "") &&
    selectedDays.length > 0;

  const handleBannerChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setBannerFile(file);
    setBannerPreview(URL.createObjectURL(file));
  };

  const handleTicketChange = (index, value) => {
    setTicketOptions((prev) =>
      prev.map((item, idx) => (idx === index ? value : item))
    );
  };

  const handleAddTicketOption = () => {
    setTicketOptions((prev) => [...prev, ""]);
  };

  const handleRemoveTicketOption = (index) => {
    if (ticketOptions.length <= 1) return;
    setTicketOptions((prev) => prev.filter((_, idx) => idx !== index));
  };

  const toggleDay = (dayKey) => {
    setSelectedDays((prev) =>
      prev.includes(dayKey)
        ? prev.filter((day) => day !== dayKey)
        : [...prev, dayKey]
    );
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!isFormComplete) {
      dispatch(
        newNotification({
          message: "Form Incomplete",
          extraMessage:
            "Please fill in venue address, date, time, ticket option, and event days.",
          type: "error",
        })
      );
      return;
    }

    if (editEvent) {
      dispatch(
        newNotification({
          message: "Event updated!",
          extraMessage: `${stepOneData.eventName || editEvent.title} has been updated.`,
          type: "success",
        })
      );
      navigate("/admin/dashboard/event-organizers/events", {
        state: {
          updatedEvent: {
            id: editEvent.id,
            ...stepOneData,
            venueAddress,
            eventDate: eventDate ? format(eventDate, "yyyy-MM-dd") : null,
            eventTime,
            ticketOptions: ticketOptions.filter((t) => t.trim() !== ""),
            selectedDays,
          },
        },
      });
      return;
    }

    const slug = (stepOneData.eventName || "togo-event")
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    const generatedLink = `${window.location.origin}/register-events?event=${slug || "event"}`;

    setEventLink(generatedLink);
    setCopied(false);
    setShowSuccessModal(true);
  };

  const handleCopyEventLink = async () => {
    try {
      await navigator.clipboard.writeText(eventLink);
      setCopied(true);
      dispatch(
        newNotification({
          message: "Event link copied!",
          extraMessage: "Share it with your attendees.",
          type: "success",
        })
      );
    } catch {
      dispatch(
        newNotification({
          message: "Unable to copy automatically",
          extraMessage: eventLink,
          type: "warning",
        })
      );
    }
  };

  const handleModalOpenChange = (open) => {
    setShowSuccessModal(open);
    if (!open) {
      navigate("/admin/dashboard/event-organizers", {
        state: {
          createdEvent: {
            ...stepOneData,
            venueAddress,
            bannerFileName: bannerFile?.name || null,
            eventDate: eventDate ? format(eventDate, "yyyy-MM-dd") : null,
            eventTime,
            ticketOptions: ticketOptions.filter((t) => t.trim() !== ""),
            selectedDays,
            eventLink,
          },
        },
      });
    }
  };

  return (
    <div className="min-h-dvh bg-white flex flex-col">
      <main className="w-full max-w-[440px] mx-auto px-4 pt-5 pb-10 flex-1 flex flex-col">
        {/* Top Back Header */}
        <header className="flex items-center gap-4">
          <button
            type="button"
            onClick={() =>
              navigate("/admin/dashboard/event-organizers/create", {
                state: editEvent ? { editEvent } : undefined,
              })
            }
            aria-label="Back to previous step"
            className="w-10 h-10 rounded-[10px] border border-zinc-400 bg-white flex items-center justify-center hover:bg-gray-50 active:scale-95 transition"
          >
            <ChevronLeft className="w-5 h-5 text-zinc-800" />
          </button>
          <h1 className="text-black text-xl font-semibold font-poppins">
            {editEvent ? "Edit Event" : "Create Event"}
          </h1>
        </header>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-7 flex flex-col gap-5 flex-1"
        >
          {/* Venue Address */}
          <div className="flex flex-col gap-1.5">
            <Label
              htmlFor="venueAddress"
              className="text-black text-base font-medium font-poppins"
            >
              Venue Address
            </Label>
            <Input
              id="venueAddress"
              type="text"
              value={venueAddress}
              onChange={(e) => setVenueAddress(e.target.value)}
              placeholder="Enter venue address"
              className={fieldInputClass}
            />
          </div>

          {/* Event Banner */}
          <div className="flex flex-col gap-1.5">
            <Label
              htmlFor="eventBannerInput"
              className="text-black text-base font-medium font-poppins"
            >
              Event Banner
            </Label>
            <input
              ref={fileInputRef}
              id="eventBannerInput"
              type="file"
              accept="image/*"
              onChange={handleBannerChange}
              className="sr-only"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="relative w-full h-48 rounded-[10px] border border-zinc-400 bg-neutral-100/50 overflow-hidden flex flex-col items-center justify-center gap-3 hover:bg-neutral-100 transition"
            >
              {bannerPreview ? (
                <>
                  <img
                    src={bannerPreview}
                    alt="Event banner preview"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-2.5 right-2.5 px-3 py-1 rounded-full bg-black/75 text-white text-xs font-medium">
                    Change image
                  </span>
                </>
              ) : (
                <>
                  <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
                    <ImagePlus className="w-4 h-4 text-zinc-800" />
                  </div>
                  <div className="flex flex-col items-center gap-1 px-4">
                    <span className="text-black text-base font-bold">
                      Add event banner
                    </span>
                    <span className="text-stone-400 text-sm font-medium text-center">
                      Upload image (1920 X 1080)
                    </span>
                  </div>
                </>
              )}
            </button>
          </div>

          {/* Date & Time Duration */}
          <div className="flex flex-col gap-1.5">
            <span className="text-black text-base font-medium font-poppins">
              Date &amp; Time Duration
            </span>
            <div className="grid grid-cols-2 gap-3">
              <Popover>
                <PopoverTrigger asChild>
                  <button
                    type="button"
                    aria-label="Select event date"
                    className={cn(
                      "w-full h-14 px-4 py-2.5 rounded-[10px] border border-zinc-400 bg-transparent flex items-center justify-between text-base font-normal transition focus:outline-none focus:ring-1 focus:ring-stone-900",
                      eventDate ? "text-black" : "text-stone-400"
                    )}
                  >
                    <span className="truncate">
                      {eventDate ? format(eventDate, "dd.MM.yyyy") : "20.10.2025"}
                    </span>
                    <ChevronDown className="w-4 h-4 text-neutral-600 shrink-0" />
                  </button>
                </PopoverTrigger>
                <PopoverContent align="start" className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={eventDate}
                    onSelect={setEventDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>

              <TimePicker
                time={eventTime}
                setTime={setEventTime}
                placeholder="12:00 PM"
                className="w-full h-14 px-4 py-2.5 rounded-[10px] border-zinc-400 bg-transparent text-base font-normal shadow-none text-black data-[placeholder]:text-stone-400"
              />
            </div>
          </div>

          {/* Ticket Options */}
          <div className="flex flex-col gap-2.5">
            <span className="text-black text-base font-medium font-poppins">
              Ticket options
            </span>
            <div className="flex flex-col gap-3">
              {ticketOptions.map((ticket, index) => (
                <div key={index} className="flex items-center gap-3">
                  <Input
                    type="text"
                    value={ticket}
                    onChange={(e) => handleTicketChange(index, e.target.value)}
                    placeholder="Enter ticket name"
                    aria-label={`Ticket option ${index + 1}`}
                    className={cn(fieldInputClass, "flex-1")}
                  />
                  {index > 1 ? (
                    <button
                      type="button"
                      onClick={() => handleRemoveTicketOption(index)}
                      aria-label={`Remove ticket option ${index + 1}`}
                      className="w-8 h-8 shrink-0 rounded-full bg-zinc-100 flex items-center justify-center hover:bg-zinc-200 transition"
                    >
                      <X className="w-4 h-4 text-zinc-800" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleAddTicketOption}
                      aria-label="Add ticket option"
                      className="w-8 h-8 shrink-0 rounded-full bg-zinc-100 flex items-center justify-center hover:bg-zinc-200 transition"
                    >
                      <Plus className="w-4 h-4 text-zinc-800" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Event Days */}
          <div className="flex flex-col gap-2.5">
            <span className="text-black text-base font-medium font-poppins">
              Event Days
            </span>
            <div className="grid grid-cols-7 gap-2">
              {DAYS_OF_WEEK.map((day) => {
                const isSelected = selectedDays.includes(day.key);
                return (
                  <button
                    key={day.key}
                    type="button"
                    onClick={() => toggleDay(day.key)}
                    aria-label={day.key}
                    aria-pressed={isSelected}
                    className={cn(
                      "h-12 rounded-[5px] text-base font-medium transition-colors flex items-center justify-center",
                      isSelected
                        ? "bg-black text-white"
                        : "bg-zinc-100 text-zinc-800 hover:bg-zinc-200"
                    )}
                  >
                    {day.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-4 mt-auto">
            <button
              type="submit"
              className={cn(
                "w-full h-14 px-4 rounded-[30px] text-white text-lg font-bold transition-colors",
                isFormComplete
                  ? "bg-stone-900 hover:bg-stone-800"
                  : "bg-gray-400 hover:bg-gray-500"
              )}
            >
              Save and Continue
            </button>
          </div>
        </form>
      </main>

      <Dialog open={showSuccessModal} onOpenChange={handleModalOpenChange}>
        <DialogContent className="w-[calc(100%-2rem)] max-w-[380px] rounded-[10px] bg-white p-8 border-0 shadow-xl">
          <div className="flex flex-col items-center text-center gap-7">
            <div className="flex flex-col items-center gap-5">
              <GreenTicketIcon />
              <div className="flex flex-col items-center gap-2">
                <DialogTitle className="text-black text-xl font-bold leading-snug">
                  Event Created
                </DialogTitle>
                <DialogDescription className="text-zinc-500 text-base font-normal leading-6">
                  Congrats! Your event is created. Check your confirmation email
                  and share it using this link.
                </DialogDescription>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopyEventLink}
              className="w-full h-14 px-5 rounded-[30px] bg-black hover:bg-stone-900 text-white text-lg font-bold inline-flex items-center justify-center gap-2.5 transition-colors"
            >
              {copied ? (
                <Check className="w-5 h-5" />
              ) : (
                <Link2 className="w-5 h-5" />
              )}
              <span>{copied ? "Link copied!" : "Copy event link"}</span>
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default CreateEventDetails;
