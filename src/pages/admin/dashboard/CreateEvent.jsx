import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { newNotification } from "@/reducers/notificationReducer";
import { cn } from "@/lib/utils";
import { BottomNavBar } from "./components/common";
import { EVENT_ORGANIZER_NAV_ITEMS } from "./event-organizers/navItems";
import {
  clearCreateEventDraft,
  getCreateEventDraft,
  saveCreateEventBasics,
} from "./event-organizers/createEventDraft";

const EVENT_CATEGORIES = [
  { value: "conference", label: "Conference" },
  { value: "concerts", label: "Concerts" },
  { value: "workshop", label: "Workshop" },
  { value: "webinars", label: "Webinars" },
];

const DUMMY_LOCATIONS = [
  "Ikeja, Lagos",
  "Lekki Phase 1, Lagos",
  "Victoria Island, Lagos",
  "Lagos Island, Lagos",
  "Central Business District, Abuja",
  "Wuse II, Abuja",
];

const ATTENDEE_RANGES = [
  { value: "500", label: "Up to 500" },
  { value: "1000", label: "1,000" },
  { value: "2500", label: "2,500" },
  { value: "5000", label: "5,000" },
  { value: "10000", label: "10,000+" },
];

const fieldInputClass =
  "h-14 px-4 py-2.5 rounded-[10px] border-zinc-400 bg-transparent text-base md:text-base text-black placeholder:text-stone-400 shadow-none focus-visible:ring-stone-900";

function CreateEvent() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const editEvent = location.state?.editEvent || null;
  const draftKey = editEvent?.id ? String(editEvent.id) : "new";
  const draft = getCreateEventDraft(draftKey);
  const savedBasics = location.state?.eventBasics || draft?.basics || null;
  const savedDetails = location.state?.eventDetails || draft?.details || null;

  const [formData, setFormData] = useState({
    eventName: savedBasics?.eventName ?? editEvent?.title ?? "",
    category: savedBasics?.category ?? editEvent?.category?.toLowerCase() ?? "",
    email: savedBasics?.email ?? editEvent?.email ?? "",
    phoneNumber: savedBasics?.phoneNumber ?? editEvent?.phoneNumber ?? "",
    location:
      savedBasics?.location ??
      editEvent?.location ??
      editEvent?.fullLocation ??
      "",
    estimatedAttendees:
      savedBasics?.estimatedAttendees ?? editEvent?.estimatedAttendees ?? "",
  });

  useEffect(() => {
    saveCreateEventBasics(draftKey, formData);
  }, [draftKey, formData]);

  const isFormComplete =
    formData.eventName.trim() !== "" &&
    formData.category !== "" &&
    formData.email.trim() !== "" &&
    formData.phoneNumber.trim() !== "" &&
    formData.location !== "" &&
    formData.estimatedAttendees !== "";

  const handleFieldChange = (field) => (event) => {
    setFormData((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!isFormComplete) {
      dispatch(
        newNotification({
          message: "Form Incomplete",
          extraMessage: "Please complete all event details before continuing.",
          type: "error",
        }),
      );
      return;
    }

    // All inputs are submitted together in a single POST /v1/organiser/events/ call at Step 2.
    saveCreateEventBasics(draftKey, formData);
    navigate("/admin/dashboard/event-organizers/create/details", {
      state: { eventBasics: formData, eventDetails: savedDetails, editEvent },
    });
  };

  return (
    <div className="min-h-dvh bg-white flex flex-col">
      <main className="w-full max-w-[440px] mx-auto px-4 pt-5 pb-28 flex-1 flex flex-col">
        {/* Top Back Header */}
        <header className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => {
              clearCreateEventDraft();
              navigate(
                editEvent
                  ? "/admin/dashboard/event-organizers/events"
                  : "/admin/dashboard/event-organizers",
              );
            }}
            aria-label="Back"
            className="w-10 h-10 rounded-[10px] border border-zinc-400 bg-white flex items-center justify-center hover:bg-gray-50 active:scale-95 transition"
          >
            <ChevronLeft className="w-5 h-5 text-zinc-800" />
          </button>
          <h1 className="text-black text-xl font-semibold font-poppins">
            {editEvent ? "Edit Event" : "Create Event"}
          </h1>
        </header>

        {/* Create Event Form — Step 1 */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-7 flex flex-col gap-5 flex-1"
        >
          <div className="flex flex-col gap-1.5">
            <Label
              htmlFor="eventName"
              className="text-black text-base font-medium font-poppins"
            >
              Event Name
            </Label>
            <Input
              id="eventName"
              type="text"
              value={formData.eventName}
              onChange={handleFieldChange("eventName")}
              placeholder="Tech Innovators Conference"
              className={fieldInputClass}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label
              htmlFor="eventCategory"
              className="text-black text-base font-medium font-poppins"
            >
              Category
            </Label>
            <Select
              value={formData.category}
              onValueChange={(value) =>
                setFormData((prev) => ({ ...prev, category: value }))
              }
            >
              <SelectTrigger
                id="eventCategory"
                className={cn(
                  fieldInputClass,
                  "data-[placeholder]:text-stone-400",
                )}
              >
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {EVENT_CATEGORIES.map((cat) => (
                  <SelectItem key={cat.value} value={cat.value}>
                    {cat.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label
              htmlFor="organizerEmail"
              className="text-black text-base font-medium font-poppins"
            >
              Email
            </Label>
            <Input
              id="organizerEmail"
              type="email"
              value={formData.email}
              onChange={handleFieldChange("email")}
              placeholder="organiser@example.com"
              className={fieldInputClass}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label
              htmlFor="phoneNumber"
              className="text-black text-base font-medium font-poppins"
            >
              Phone Number
            </Label>
            <Input
              id="phoneNumber"
              type="tel"
              value={formData.phoneNumber}
              onChange={handleFieldChange("phoneNumber")}
              placeholder="+2349067767098"
              className={fieldInputClass}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label
              htmlFor="eventLocation"
              className="text-black text-base font-medium font-poppins"
            >
              Location
            </Label>
            <Select
              value={formData.location}
              onValueChange={(value) =>
                setFormData((prev) => ({ ...prev, location: value }))
              }
            >
              <SelectTrigger
                id="eventLocation"
                className={cn(
                  fieldInputClass,
                  "data-[placeholder]:text-stone-400",
                )}
              >
                <SelectValue placeholder="Ikeja, Lagos" />
              </SelectTrigger>
              <SelectContent>
                {DUMMY_LOCATIONS.map((loc) => (
                  <SelectItem key={loc} value={loc}>
                    {loc}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label
              htmlFor="estimatedAttendees"
              className="text-black text-base font-medium font-poppins"
            >
              Estimated Attendees
            </Label>
            <Select
              value={formData.estimatedAttendees}
              onValueChange={(value) =>
                setFormData((prev) => ({ ...prev, estimatedAttendees: value }))
              }
            >
              <SelectTrigger
                id="estimatedAttendees"
                className={cn(
                  fieldInputClass,
                  "data-[placeholder]:text-stone-400",
                )}
              >
                <SelectValue placeholder="2,500" />
              </SelectTrigger>
              <SelectContent>
                {ATTENDEE_RANGES.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="pt-6">
            <button
              type="submit"
              className={cn(
                "w-full h-14 px-4 rounded-[30px] text-white text-lg font-bold transition-colors",
                isFormComplete
                  ? "bg-stone-900 hover:bg-stone-800"
                  : "bg-gray-400 hover:bg-gray-500",
              )}
            >
              Save and Continue
            </button>
          </div>
        </form>
      </main>

      <BottomNavBar items={EVENT_ORGANIZER_NAV_ITEMS} />
    </div>
  );
}

export default CreateEvent;
