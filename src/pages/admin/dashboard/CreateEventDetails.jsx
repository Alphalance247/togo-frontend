import { useEffect, useRef, useState } from "react";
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
import { useCreateEvent } from "@/hooks/useQuery/event-organizer/useCreateEvent";
import { getApiErrorMessage } from "@/lib/api-error";
import { cn } from "@/lib/utils";
import { newNotification } from "@/reducers/notificationReducer";
import TimePicker from "./components/TimePicker";
import {
  clearCreateEventDraft,
  getCreateEventDraft,
  saveCreateEventDetails,
} from "./event-organizers/createEventDraft";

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
  { key: "sun", name: "Sunday", label: "S" },
  { key: "mon", name: "Monday", label: "M" },
  { key: "tue", name: "Tuesday", label: "T" },
  { key: "wed", name: "Wednesday", label: "W" },
  { key: "thu", name: "Thursday", label: "T" },
  { key: "fri", name: "Friday", label: "F" },
  { key: "sat", name: "Saturday", label: "S" },
];

const normalizeInitialDays = (days) => {
  if (!Array.isArray(days) || days.length === 0) {
    return ["mon", "tue", "wed", "thu"];
  }
  return days.map((d) => String(d).slice(0, 3).toLowerCase());
};

const normalizeInitialTickets = (tickets) => {
  if (!Array.isArray(tickets) || tickets.length === 0) {
    return [
      { name: "", price: "" },
      { name: "", price: "" },
    ];
  }
  return tickets.map((item) =>
    typeof item === "string"
      ? { name: item, price: "" }
      : { name: item?.name || "", price: item?.price ?? "" }
  );
};

const fieldInputClass =
  "h-14 px-4 py-2.5 rounded-[10px] border-zinc-400 bg-transparent text-base md:text-base text-black placeholder:text-stone-400 shadow-none focus-visible:ring-stone-900";

function CreateEventDetails() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const fileInputRef = useRef(null);

  const editEvent = location.state?.editEvent || null;
  const draftKey = editEvent?.id ? String(editEvent.id) : "new";
  const draft = getCreateEventDraft(draftKey);
  const stepOneData = location.state?.eventBasics || draft?.basics || null;
  const savedDetails = location.state?.eventDetails || draft?.details || null;
  const createEventMutation = useCreateEvent();

  const [venueAddress, setVenueAddress] = useState(
    savedDetails?.venueAddress ?? editEvent?.venueAddress ?? ""
  );
  const [description, setDescription] = useState(
    savedDetails?.description ?? editEvent?.description ?? ""
  );
  const [bannerPreview, setBannerPreview] = useState(
    savedDetails?.bannerPreview ?? editEvent?.image ?? null
  );
  const [bannerFile, setBannerFile] = useState(savedDetails?.bannerFile ?? null);
  const [eventDate, setEventDate] = useState(() =>
    savedDetails?.eventDate !== undefined
      ? savedDetails.eventDate
      : editEvent
        ? new Date(2025, 11, 29)
        : undefined
  );
  const [eventTime, setEventTime] = useState(
    savedDetails?.eventTime ?? editEvent?.eventTime ?? ""
  );
  const [ticketOptions, setTicketOptions] = useState(() =>
    Array.isArray(savedDetails?.ticketOptions) &&
    savedDetails.ticketOptions.length > 0
      ? savedDetails.ticketOptions
      : normalizeInitialTickets(editEvent?.ticketOptions)
  );
  const [selectedDays, setSelectedDays] = useState(() =>
    Array.isArray(savedDetails?.selectedDays)
      ? savedDetails.selectedDays
      : normalizeInitialDays(editEvent?.selectedDays)
  );
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [eventLink, setEventLink] = useState("");
  const [createdEventResponse, setCreatedEventResponse] = useState(null);

  useEffect(() => {
    saveCreateEventDetails(draftKey, {
      venueAddress,
      description,
      bannerPreview,
      bannerFile,
      eventDate,
      eventTime,
      ticketOptions,
      selectedDays,
    });
  }, [
    draftKey,
    venueAddress,
    description,
    bannerPreview,
    bannerFile,
    eventDate,
    eventTime,
    ticketOptions,
    selectedDays,
  ]);

  const validTickets = ticketOptions.filter(
    (t) => t.name.trim() !== "" && String(t.price).trim() !== "" && Number(t.price) >= 0
  );
  const hasIncompleteTicketRow = ticketOptions.some(
    (t) =>
      (t.name.trim() !== "" && String(t.price).trim() === "") ||
      (t.name.trim() === "" && String(t.price).trim() !== "")
  );

  const isFormComplete =
    venueAddress.trim() !== "" &&
    description.trim() !== "" &&
    Boolean(eventDate) &&
    eventTime !== "" &&
    validTickets.length > 0 &&
    !hasIncompleteTicketRow &&
    selectedDays.length > 0;

  const handleBannerChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setBannerFile(file);
    setBannerPreview(URL.createObjectURL(file));
  };

  const handleTicketFieldChange = (index, field, value) => {
    setTicketOptions((prev) =>
      prev.map((item, idx) =>
        idx === index ? { ...item, [field]: value } : item
      )
    );
  };

  const handleAddTicketOption = () => {
    setTicketOptions((prev) => [...prev, { name: "", price: "" }]);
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
    if (createEventMutation.isPending) return;

    if (!stepOneData && !editEvent) {
      dispatch(
        newNotification({
          message: "Missing Step 1 details",
          extraMessage: "Please complete the basic event details first.",
          type: "error",
        })
      );
      navigate("/admin/dashboard/event-organizers/create");
      return;
    }

    if (hasIncompleteTicketRow) {
      dispatch(
        newNotification({
          message: "Incomplete Ticket Option",
          extraMessage:
            "Each ticket option must include both a ticket name and a price.",
          type: "error",
        })
      );
      return;
    }

    if (!isFormComplete) {
      dispatch(
        newNotification({
          message: "Form Incomplete",
          extraMessage:
            "Please fill in venue address, description, date, time, at least one ticket option with price, and event days.",
          type: "error",
        })
      );
      return;
    }

    const formattedDate = format(eventDate, "yyyy-MM-dd");

    if (editEvent) {
      clearCreateEventDraft();
      dispatch(
        newNotification({
          message: "Event updated!",
          extraMessage: `${stepOneData?.eventName || editEvent.title} has been updated.`,
          type: "success",
        })
      );
      navigate("/admin/dashboard/event-organizers/events", {
        state: {
          updatedEvent: {
            id: editEvent.id,
            ...stepOneData,
            venueAddress,
            description,
            eventDate: formattedDate,
            eventTime,
            ticketOptions: validTickets,
            selectedDays,
          },
        },
      });
      return;
    }

    createEventMutation.mutate(
      {
        name: stepOneData.eventName,
        category: stepOneData.category,
        email: stepOneData.email,
        phone_no: stepOneData.phoneNumber,
        location: stepOneData.location,
        venue_address: venueAddress,
        estimated_attendees: stepOneData.estimatedAttendees,
        event_date: formattedDate,
        event_time: eventTime,
        event_days: selectedDays,
        description,
        banner: bannerFile,
        ticket_options: validTickets,
      },
      {
        onSuccess: (data) => {
          clearCreateEventDraft();
          const slug = (data?.slug || data?.id || stepOneData.eventName || "togo-event")
            .toString()
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9-]+/g, "-")
            .replace(/^-|-$/g, "");
          const generatedLink =
            data?.share_url ||
            `${window.location.origin}/register-events?event=${slug || "event"}`;

          setCreatedEventResponse(data);
          setEventLink(generatedLink);
          setCopied(false);
          setShowSuccessModal(true);
        },
        onError: (error) => {
          dispatch(
            newNotification({
              message: "Could not create event",
              extraMessage: getApiErrorMessage(error),
              type: "error",
            })
          );
        },
      }
    );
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
          createdEvent: createdEventResponse,
        },
      });
    }
  };

  const isSubmitting = createEventMutation.isPending;

  return (
    <div className="min-h-dvh bg-white flex flex-col">
      <main className="w-full max-w-[440px] mx-auto px-4 pt-5 pb-10 flex-1 flex flex-col">
        {/* Top Back Header */}
        <header className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => {
              const currentDetails = {
                venueAddress,
                description,
                bannerPreview,
                bannerFile,
                eventDate,
                eventTime,
                ticketOptions,
                selectedDays,
              };
              saveCreateEventDetails(draftKey, currentDetails);
              navigate("/admin/dashboard/event-organizers/create", {
                state: {
                  eventBasics: stepOneData,
                  eventDetails: currentDetails,
                  editEvent,
                },
              });
            }}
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
              disabled={isSubmitting}
              value={venueAddress}
              onChange={(e) => setVenueAddress(e.target.value)}
              placeholder="Landmark, Lekki Phase 1, Lagos, Nigeria"
              className={fieldInputClass}
            />
          </div>

          {/* Description */}
          <div className="flex flex-col gap-1.5">
            <Label
              htmlFor="eventDescription"
              className="text-black text-base font-medium font-poppins"
            >
              Description
            </Label>
            <textarea
              id="eventDescription"
              rows={3}
              disabled={isSubmitting}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="A conference for technology founders and investors."
              className="w-full px-4 py-3 rounded-[10px] border border-zinc-400 bg-transparent text-base text-black placeholder:text-stone-400 focus:outline-none focus:ring-1 focus:ring-stone-900 resize-none disabled:opacity-50"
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
              disabled={isSubmitting}
              accept="image/jpeg,image/png,image/webp"
              onChange={handleBannerChange}
              className="sr-only"
            />
            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => fileInputRef.current?.click()}
              className="relative w-full h-48 rounded-[10px] border border-zinc-400 bg-neutral-100/50 overflow-hidden flex flex-col items-center justify-center gap-3 hover:bg-neutral-100 transition disabled:opacity-50"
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

          {/* Event Date & Time */}
          <div className="flex flex-col gap-1.5">
            <span className="text-black text-base font-medium font-poppins">
              Date &amp; Time Duration
            </span>
            <div className="grid grid-cols-2 gap-3">
              <Popover>
                <PopoverTrigger asChild>
                  <button
                    type="button"
                    disabled={isSubmitting}
                    aria-label="Select event date"
                    className={cn(
                      "w-full h-14 px-4 py-2.5 rounded-[10px] border border-zinc-400 bg-transparent flex items-center justify-between text-base font-normal transition focus:outline-none focus:ring-1 focus:ring-stone-900 disabled:opacity-50",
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
                isLoading={isSubmitting}
                placeholder="10:00 AM"
                className="w-full h-14 px-4 py-2.5 rounded-[10px] border-zinc-400 bg-transparent text-base font-normal shadow-none text-black data-[placeholder]:text-stone-400"
              />
            </div>
          </div>

          {/* Ticket Options (Name + Price) */}
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <span className="text-black text-base font-medium font-poppins">
                Ticket options
              </span>
              <button
                type="button"
                disabled={isSubmitting}
                onClick={handleAddTicketOption}
                className="inline-flex items-center gap-1 text-xs font-medium text-stone-900 hover:underline disabled:opacity-50"
              >
                <Plus className="w-3.5 h-3.5" />
                Add option
              </button>
            </div>
            <div className="flex flex-col gap-3">
              {ticketOptions.map((ticket, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Input
                    type="text"
                    disabled={isSubmitting}
                    value={ticket.name}
                    onChange={(e) =>
                      handleTicketFieldChange(index, "name", e.target.value)
                    }
                    placeholder={
                      index === 0 ? "General Admission" : index === 1 ? "VIP" : "Ticket name"
                    }
                    aria-label={`Ticket option ${index + 1} name`}
                    className={cn(fieldInputClass, "flex-1 min-w-0 px-3")}
                  />
                  <Input
                    type="number"
                    min="0"
                    step="0.01"
                    inputMode="decimal"
                    disabled={isSubmitting}
                    value={ticket.price}
                    onChange={(e) =>
                      handleTicketFieldChange(index, "price", e.target.value)
                    }
                    placeholder="Price (₦)"
                    aria-label={`Ticket option ${index + 1} price`}
                    className={cn(fieldInputClass, "w-28 shrink-0 px-3")}
                  />
                  {ticketOptions.length > 1 && index > 0 ? (
                    <button
                      type="button"
                      disabled={isSubmitting}
                      onClick={() => handleRemoveTicketOption(index)}
                      aria-label={`Remove ticket option ${index + 1}`}
                      className="w-8 h-8 shrink-0 rounded-full bg-zinc-100 flex items-center justify-center hover:bg-zinc-200 transition disabled:opacity-50"
                    >
                      <X className="w-4 h-4 text-zinc-800" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={isSubmitting}
                      onClick={handleAddTicketOption}
                      aria-label="Add ticket option"
                      className="w-8 h-8 shrink-0 rounded-full bg-zinc-100 flex items-center justify-center hover:bg-zinc-200 transition disabled:opacity-50"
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
                    disabled={isSubmitting}
                    onClick={() => toggleDay(day.key)}
                    aria-label={day.name}
                    aria-pressed={isSelected}
                    className={cn(
                      "h-12 rounded-[5px] text-base font-medium transition-colors flex items-center justify-center disabled:opacity-50",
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
              disabled={isSubmitting}
              className={cn(
                "w-full h-14 px-4 rounded-[30px] text-white text-lg font-bold transition-colors disabled:opacity-60 disabled:cursor-not-allowed",
                isFormComplete
                  ? "bg-stone-900 hover:bg-stone-800"
                  : "bg-gray-400 hover:bg-gray-500"
              )}
            >
              {isSubmitting ? "Creating Event..." : "Save and Continue"}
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
