import { useState } from "react";
import { format } from "date-fns";
import {
  ArrowUpDown,
  Calendar as CalendarIcon,
  ChevronDown,
  ChevronLeft,
  Clock,
  MapPin,
  Star,
} from "lucide-react";
import { useDispatch } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import driverAvatar from "@assets/Ellipse2.png";
import successImage from "@assets/success.png";
import carIllustration from "@assets/usercar.png";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { newNotification } from "@/reducers/notificationReducer";
import TimePicker from "../components/TimePicker";
import { ALL_ATTENDEE_EVENTS } from "./attendeesData";
import AvatarStack from "./components/AvatarStack";
import { EVENT_ATTENDEE_BASE_PATH } from "./navItems";

const RIDE_PREFERENCES = ["Sedan", "SUV", "Minivan", "Bus", "Luxury"];

const fieldInputClass =
  "h-14 px-4 py-2.5 rounded-[10px] border-zinc-400 bg-transparent text-base md:text-base text-black placeholder:text-stone-400 shadow-none focus-visible:ring-stone-900";

function EventAttendeeRideOptions() {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const eventItem =
    ALL_ATTENDEE_EVENTS.find((item) => item.id === eventId) || {};

  const title = eventItem.title || "Tech Innovators Conference";
  const timeRange = eventItem.timeRange || "10:00 AM- 6:00 PM WAT";
  const fullDate = eventItem.fullDate || eventItem.date || "Friday May 5th 2025";

  const [tripType, setTripType] = useState("one-way");
  const [rideDate, setRideDate] = useState(undefined);
  const [oneWayTime, setOneWayTime] = useState("");
  const [departureTime, setDepartureTime] = useState("");
  const [returnTime, setReturnTime] = useState("");
  const [pickUp, setPickUp] = useState("");
  const [destination, setDestination] = useState(
    eventItem.detailLocation || eventItem.location || ""
  );
  const [ridePreference, setRidePreference] = useState("Sedan");
  // null | "ready" | "payment"
  const [sheetStep, setSheetStep] = useState(null);
  const [swappedRoute, setSwappedRoute] = useState(false);

  const handleConfirmRide = (event) => {
    event.preventDefault();

    const missingOneWay =
      tripType === "one-way" && (!rideDate || !oneWayTime || !pickUp.trim() || !destination.trim());
    const missingRoundTrip =
      tripType === "round-trip" &&
      (!rideDate || !departureTime || !returnTime || !destination.trim());

    if (missingOneWay || missingRoundTrip) {
      dispatch(
        newNotification({
          message: "Incomplete ride details",
          extraMessage: "Please fill in date, time, and location details.",
          type: "error",
        })
      );
      return;
    }

    setSheetStep("ready");
  };

  const handleProceedToPay = () => {
    setSheetStep(null);
    dispatch(
      newNotification({
        message: "Ride payment initiated!",
        extraMessage: `${tripType === "one-way" ? "One Way" : "Round trip"} (${ridePreference}) confirmed for ${title}.`,
        type: "success",
      })
    );
    navigate(EVENT_ATTENDEE_BASE_PATH);
  };

  const displayPickUp = swappedRoute
    ? destination || "Minna"
    : pickUp || "Gwagalada";
  const displayDestination = swappedRoute
    ? pickUp || "Gwagalada"
    : destination || "Minna";

  return (
    <div className="min-h-dvh bg-white flex flex-col">
      <main className="mx-auto w-full max-w-[480px] px-4 pt-5 pb-10 flex-1 flex flex-col">
        {/* Top Back Header */}
        <header className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Go back"
            className="w-10 h-10 shrink-0 rounded-[10px] border border-zinc-400 bg-white flex items-center justify-center hover:bg-gray-50 active:scale-95 transition"
          >
            <ChevronLeft className="w-5 h-5 text-zinc-800" />
          </button>
          <h1 className="text-neutral-900 text-base font-semibold font-poppins leading-6">
            Ride Options
          </h1>
        </header>

        {/* One Way / Round trip Segmented Control */}
        <div
          role="tablist"
          aria-label="Trip type"
          className="mt-6 w-full h-12 p-1 bg-stone-50 rounded-[30px] grid grid-cols-2 items-center"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tripType === "one-way"}
            onClick={() => setTripType("one-way")}
            className={cn(
              "h-full rounded-[30px] text-base font-medium transition-colors",
              tripType === "one-way"
                ? "bg-slate-950 text-white"
                : "text-neutral-500 hover:text-black"
            )}
          >
            One Way
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tripType === "round-trip"}
            onClick={() => setTripType("round-trip")}
            className={cn(
              "h-full rounded-[30px] text-base font-medium transition-colors",
              tripType === "round-trip"
                ? "bg-slate-950 text-white"
                : "text-black hover:text-stone-700"
            )}
          >
            Round trip
          </button>
        </div>

        {/* Event Summary */}
        <section className="mt-7 flex flex-col gap-2">
          <h2 className="text-neutral-900 text-lg font-semibold font-poppins">
            {title}
          </h2>
          <div className="flex flex-col gap-2 text-neutral-500 text-base">
            <p className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-neutral-500 shrink-0" />
              <span>{timeRange}</span>
            </p>
            <p className="flex items-center gap-2">
              <CalendarIcon className="w-4 h-4 text-neutral-500 shrink-0" />
              <span>{fullDate}</span>
            </p>
          </div>
        </section>

        {/* Ride Form */}
        <form onSubmit={handleConfirmRide} noValidate className="mt-7 flex flex-col gap-5 flex-1">
          {tripType === "one-way" ? (
            <>
              {/* Date & Time Duration */}
              <div className="flex flex-col gap-1.5">
                <span className="text-black text-base font-medium">
                  Date &amp; Time Duration
                </span>
                <div className="grid grid-cols-2 gap-3">
                  <Popover>
                    <PopoverTrigger asChild>
                      <button
                        type="button"
                        aria-label="Select ride date"
                        className={cn(
                          "w-full h-14 px-4 py-2.5 rounded-[10px] border border-zinc-400 bg-transparent flex items-center justify-between text-base font-normal transition focus:outline-none focus:ring-1 focus:ring-stone-900",
                          rideDate ? "text-black" : "text-stone-400"
                        )}
                      >
                        <span className="truncate">
                          {rideDate ? format(rideDate, "dd.MM.yyyy") : "20.10.2025"}
                        </span>
                        <ChevronDown className="w-4 h-4 text-neutral-600 shrink-0" />
                      </button>
                    </PopoverTrigger>
                    <PopoverContent align="start" className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={rideDate}
                        onSelect={setRideDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>

                  <TimePicker
                    time={oneWayTime}
                    setTime={setOneWayTime}
                    placeholder="12:00 PM"
                    className="w-full h-14 px-4 py-2.5 rounded-[10px] border-zinc-400 bg-transparent text-base font-normal shadow-none text-black data-[placeholder]:text-stone-400"
                  />
                </div>
              </div>

              {/* Pick Up */}
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="ridePickUp" className="text-black text-base font-medium">
                  Pick Up
                </Label>
                <div className="relative">
                  <Input
                    id="ridePickUp"
                    type="text"
                    value={pickUp}
                    onChange={(e) => setPickUp(e.target.value)}
                    placeholder="Enter pickup location"
                    className={cn(fieldInputClass, "pr-12")}
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 bg-slate-50 rounded-[5px] pointer-events-none">
                    <MapPin className="w-4 h-4 text-zinc-900" />
                  </span>
                </div>
              </div>

              {/* Destination */}
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="rideDestination" className="text-black text-base font-medium">
                  Destination
                </Label>
                <div className="relative">
                  <Input
                    id="rideDestination"
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="Enter destination"
                    className={cn(fieldInputClass, "pr-12")}
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 bg-slate-50 rounded-[5px] pointer-events-none">
                    <MapPin className="w-4 h-4 text-zinc-900" />
                  </span>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Date */}
              <div className="flex flex-col gap-1.5">
                <span className="text-black text-base font-medium">Date</span>
                <Popover>
                  <PopoverTrigger asChild>
                    <button
                      type="button"
                      aria-label="Select round trip date"
                      className={cn(
                        "w-full h-14 px-4 py-2.5 rounded-[10px] border border-zinc-400 bg-transparent flex items-center justify-between text-base font-normal transition focus:outline-none focus:ring-1 focus:ring-stone-900",
                        rideDate ? "text-black" : "text-stone-400"
                      )}
                    >
                      <span className="truncate">
                        {rideDate ? format(rideDate, "PPP") : "Friday 5th 2025"}
                      </span>
                      <ChevronDown className="w-4 h-4 text-neutral-600 shrink-0" />
                    </button>
                  </PopoverTrigger>
                  <PopoverContent align="start" className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={rideDate}
                      onSelect={setRideDate}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              {/* Departure Time */}
              <div className="flex flex-col gap-1.5">
                <span className="text-black text-base font-medium">
                  Departure Time
                </span>
                <TimePicker
                  time={departureTime}
                  setTime={setDepartureTime}
                  placeholder="10:00 AM"
                  className="w-full h-14 px-4 py-2.5 rounded-[10px] border-zinc-400 bg-transparent text-base font-normal shadow-none text-black data-[placeholder]:text-stone-400"
                />
              </div>

              {/* Return Time */}
              <div className="flex flex-col gap-1.5">
                <span className="text-black text-base font-medium">
                  Return Time
                </span>
                <TimePicker
                  time={returnTime}
                  setTime={setReturnTime}
                  placeholder="5:30 PM"
                  className="w-full h-14 px-4 py-2.5 rounded-[10px] border-zinc-400 bg-transparent text-base font-normal shadow-none text-black data-[placeholder]:text-stone-400"
                />
              </div>

              {/* Destination */}
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="roundTripDestination" className="text-black text-base font-medium">
                  Destination
                </Label>
                <Input
                  id="roundTripDestination"
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="Enter destination"
                  className={fieldInputClass}
                />
              </div>
            </>
          )}

          {/* Ride Preference */}
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="ridePreference" className="text-black text-base font-medium">
              Ride Preference
            </Label>
            <Select value={ridePreference} onValueChange={setRidePreference}>
              <SelectTrigger
                id="ridePreference"
                className={cn(fieldInputClass, "data-[placeholder]:text-stone-400")}
              >
                <SelectValue placeholder="Sedan" />
              </SelectTrigger>
              <SelectContent>
                {RIDE_PREFERENCES.map((vehicle) => (
                  <SelectItem key={vehicle} value={vehicle}>
                    {vehicle}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="mt-auto pt-6">
            <button
              type="submit"
              className="w-full h-14 px-4 rounded-[30px] bg-black hover:bg-stone-900 text-white text-lg font-bold transition-colors"
            >
              Confirm Ride
            </button>
          </div>
        </form>
      </main>

      {/* Step 1: You're Ready To-Go Bottom Sheet */}
      <Dialog
        open={sheetStep === "ready"}
        onOpenChange={(open) => {
          if (!open) setSheetStep(null);
        }}
      >
        <DialogContent className="top-auto bottom-0 left-1/2 -translate-x-1/2 translate-y-0 w-full max-w-[440px] rounded-t-[30px] rounded-b-none bg-white px-6 pt-5 pb-8 border-0 shadow-2xl [&>button]:hidden">
          <DialogTitle className="sr-only">You are Ready To-Go</DialogTitle>
          <DialogDescription className="sr-only">
            Continue to view your matched ride details.
          </DialogDescription>

          <div className="mx-auto w-11 h-1 bg-gray-200 rounded-lg mb-8" />

          <div className="flex flex-col items-center text-center gap-10">
            <div className="flex flex-col items-center gap-6">
              <img
                src={successImage}
                alt="Ride ready"
                className="w-40 h-40 object-contain"
              />
              <div className="flex flex-col items-center gap-1.5">
                <h3 className="text-stone-900 text-base font-bold font-poppins leading-6">
                  You&apos;re Ready To-Go
                </h3>
                <p className="text-stone-900 text-sm font-normal font-poppins">
                  Continue to view ride
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSheetStep("payment")}
              className="w-full py-3 bg-stone-900 hover:bg-black rounded-[10px] text-white text-base font-medium font-poppins transition-colors"
            >
              View Ride
            </button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Step 2: Driver Acceptance & Ride Payment Bottom Sheet */}
      <Dialog
        open={sheetStep === "payment"}
        onOpenChange={(open) => {
          if (!open) setSheetStep(null);
        }}
      >
        <DialogContent className="top-auto bottom-0 left-1/2 -translate-x-1/2 translate-y-0 w-full max-w-[440px] rounded-t-[30px] rounded-b-none bg-neutral-900 p-0 border-0 shadow-2xl overflow-hidden [&>button]:hidden">
          <DialogTitle className="sr-only">Ride Summary and Payment</DialogTitle>
          <DialogDescription className="sr-only">
            Review matched driver, route, and proceed to pay.
          </DialogDescription>

          {/* Dark Driver Banner */}
          <div className="relative px-6 pt-4 pb-12 bg-neutral-900">
            <div className="mx-auto w-11 h-1 bg-gray-200/20 rounded-lg mb-6" />

            <div className="flex items-center gap-3">
              <img
                src={driverAvatar}
                alt="Daniel Rasheed"
                className="w-10 h-10 rounded-full object-cover bg-pink-200"
              />
              <div className="flex flex-col gap-0.5">
                <span className="text-white text-sm font-semibold font-poppins">
                  Daniel Rasheed
                </span>
                <span className="inline-flex items-center gap-1 text-white text-xs font-normal font-poppins">
                  <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                  <span>4.5</span>
                </span>
              </div>
            </div>

            <img
              src={carIllustration}
              alt="Toyota Corolla"
              className="w-40 h-28 object-contain absolute right-4 -bottom-6 z-20 pointer-events-none"
            />
          </div>

          {/* White Payment Sheet */}
          <div className="relative z-10 bg-white rounded-t-[30px] px-6 pt-6 pb-8 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <p className="text-neutral-900 font-poppins">
                <span className="text-xl font-bold">N 5,500 </span>
                <span className="text-xs font-normal">+N100 charges</span>
              </p>
              <div className="flex items-center gap-2.5">
                <span className="text-stone-900 text-sm font-normal font-poppins">
                  Toyota Corolla
                </span>
                <span className="px-2 py-0.5 bg-yellow-100 rounded-[5px] text-stone-900 text-xs font-semibold font-poppins">
                  ABJ123CD
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <AvatarStack count={3} size="md" />
              <span className="text-stone-900 text-xs font-normal font-poppins">
                You and 3 other passengers
              </span>
            </div>

            {/* Route Card */}
            <div className="relative px-4 py-3.5 bg-zinc-100 rounded-[20px] flex items-center justify-between gap-3">
              <div className="flex flex-col gap-3 min-w-0 flex-1">
                <p className="flex items-center gap-2.5 text-stone-900 text-sm font-normal font-poppins truncate">
                  <span className="w-2.5 h-2.5 rounded-full border-[3px] border-neutral-900 shrink-0" />
                  <span className="truncate">{displayPickUp}</span>
                </p>
                <p className="flex items-center gap-2.5 text-stone-900 text-sm font-normal font-poppins truncate">
                  <span className="w-2.5 h-2.5 rounded-full border-[3px] border-neutral-900 shrink-0" />
                  <span className="truncate">{displayDestination}</span>
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSwappedRoute((prev) => !prev)}
                aria-label="Swap pickup and destination"
                className="p-2.5 bg-stone-900 hover:bg-black rounded-[10px] text-white shrink-0 transition-colors"
              >
                <ArrowUpDown className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleProceedToPay}
              className="w-full py-3 bg-stone-900 hover:bg-black rounded-[10px] text-white text-base font-medium font-poppins transition-colors"
            >
              Proceed to Pay
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default EventAttendeeRideOptions;
