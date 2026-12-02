import { Calendar, ChevronLeft, Clock, MapPin } from "lucide-react";
import { useDispatch } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { AboutHero } from "@assets";
import { newNotification } from "@/reducers/notificationReducer";
import { ALL_ATTENDEE_EVENTS } from "./attendeesData";
import { EVENT_ATTENDEE_BASE_PATH } from "./navItems";

function EventAttendeeEventDetails() {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const eventItem =
    ALL_ATTENDEE_EVENTS.find((item) => item.id === eventId) || {};

  const title = eventItem.title || "Tech Innovators Conference";
  const locationLabel =
    eventItem.detailLocation || eventItem.location || "Ikeja, Lagos";
  const timeRange = eventItem.timeRange || "10:00 AM- 6:00 PM WAT";
  const fullDate =
    eventItem.fullDate || eventItem.date || "Friday May 5th 2025";
  const bannerImage = eventItem.image || AboutHero;
  const aboutText =
    eventItem.about ||
    "Join us at the Tech Innovators Summit in Lagos, where industry leaders and tech enthusiasts converge to explore the latest advancements in technology. This premier conference will feature keynote speakers, panel discussions, and networking opportunities designed to inspire and empower innovators from around the globe.";

  const handleAction = (label) => {
    dispatch(
      newNotification({
        message: label,
        extraMessage: `${title} — next step coming soon.`,
        type: "info",
      }),
    );
  };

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
            Event Details
          </h1>
        </header>

        {/* Event Banner */}
        <div className="mt-6 w-full h-48 rounded-[5px] overflow-hidden bg-zinc-100">
          <img
            src={bannerImage}
            alt={title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Event Title & Metadata */}
        <section className="mt-6 flex flex-col gap-3">
          <h2 className="text-neutral-900 text-xl font-semibold font-poppins">
            {title}
          </h2>

          <div className="flex flex-col gap-3 text-neutral-500 text-base">
            <p className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-neutral-500 shrink-0" />
              <span>{locationLabel}</span>
            </p>
            <p className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-neutral-500 shrink-0" />
              <span>{timeRange}</span>
            </p>
            <p className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-neutral-500 shrink-0" />
              <span>{fullDate}</span>
            </p>
          </div>
        </section>

        {/* About This Event */}
        <section className="mt-6 flex flex-col gap-2.5">
          <h3 className="text-neutral-900 text-lg font-semibold font-poppins">
            About this event
          </h3>
          <p className="text-zinc-600 text-base font-normal leading-6">
            {aboutText}
          </p>

          <div className="mt-2 text-base leading-6 text-zinc-600">
            <p className="font-bold text-stone-900">Please note:</p>
            <ul className="list-disc pl-5 space-y-1 mt-1">
              <li>1 reservation = 1 person</li>
              <li>
                We have a strict{" "}
                <span className="font-bold text-stone-900">
                  no refund / no exchange
                </span>{" "}
                policy, please consider this before booking
              </li>
            </ul>
          </div>
        </section>

        {/* Bottom Actions */}
        <div className="mt-auto pt-10 flex flex-col gap-3.5">
          <button
            type="button"
            onClick={() =>
              navigate(`${EVENT_ATTENDEE_BASE_PATH}/events/${eventId}/book`)
            }
            className="w-full h-14 px-4 rounded-[30px] bg-black hover:bg-stone-900 text-white text-base font-medium font-poppins transition-colors"
          >
            Get Tickets
          </button>
          <button
            type="button"
            onClick={() =>
              navigate(`${EVENT_ATTENDEE_BASE_PATH}/events/${eventId}/book-ride`)
            }
            className="w-full h-14 px-4 rounded-[30px] border border-neutral-200 bg-white hover:bg-neutral-50 text-neutral-700 text-base font-medium font-poppins transition-colors"
          >
            Book ride for event
          </button>
        </div>
      </main>
    </div>
  );
}

export default EventAttendeeEventDetails;
