import { useState } from "react";
import dayjs from "dayjs";
import {
  Calendar,
  ChevronLeft,
  Clock,
  MapPin,
  MoreVertical,
} from "lucide-react";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { ConfirmModal } from "@/components/ui/confirm-modal";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { ErrorState } from "@/components/ui/error-state";
import { useDeleteEvent } from "@/hooks/useQuery/event-organizer/useDeleteEvent";
import { useEventDetail } from "@/hooks/useQuery/event-organizer/useEventDetail";
import { getApiErrorMessage } from "@/lib/api-error";
import { newNotification } from "@/reducers/notificationReducer";
import { clearCreateEventDraft } from "./event-organizers/createEventDraft";
import { EVENT_ORGANIZER_BASE_PATH } from "./event-organizers/navItems";
import { ALL_EVENT_TICKETS } from "./event-organizers/ticketsData";

const formatEventTime = (event) => {
  if (event?.starts_at) {
    const start = dayjs(event.starts_at);
    const end = event?.ends_at ? dayjs(event.ends_at) : null;
    if (start.isValid()) {
      if (end && end.isValid()) {
        return `${start.format("h:mm A")} - ${end.format("h:mm A")}`;
      }
      return start.format("h:mm A");
    }
  }
  if (event?.event_time) {
    const parsed = dayjs(`2000-01-01T${event.event_time}`);
    return parsed.isValid() ? parsed.format("h:mm A") : event.event_time;
  }
  return "Time TBA";
};

const formatEventDate = (event) => {
  const raw = event?.starts_at || event?.event_date;
  if (!raw) return "Date TBA";
  const parsed = dayjs(raw);
  return parsed.isValid() ? parsed.format("dddd, MMM D, YYYY") : raw;
};

function EventTicketDetails() {
  const { eventId, ticketId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const isEventRoute = Boolean(eventId);
  const apiTicket = location.state?.ticket || null;
  const resolvedEventId = eventId || apiTicket?.event_id || null;

  const {
    data: eventDetail,
    isLoading: isLoadingEvent,
    isError: isEventError,
    error: eventError,
    refetch: refetchEvent,
    isFetching: isFetchingEvent,
  } = useEventDetail(resolvedEventId);

  const deleteEventMutation = useDeleteEvent();
  const [showOptionsModal, setShowOptionsModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const fallbackTicket =
    ALL_EVENT_TICKETS.find((item) => item.id === ticketId) ||
    ALL_EVENT_TICKETS[1];

  const ticketStartsAt = apiTicket?.event_starts_at
    ? dayjs(apiTicket.event_starts_at)
    : null;

  const details = eventDetail
    ? {
        id: eventDetail.id,
        shortTitle: eventDetail.name || "Event Details",
        title: eventDetail.name || "Untitled Event",
        category: eventDetail.category || "",
        banner: eventDetail.banner || null,
        location:
          [eventDetail.venue_address, eventDetail.location]
            .filter(Boolean)
            .join(", ") || "Location TBA",
        timeRange: formatEventTime(eventDetail),
        fullDate: formatEventDate(eventDetail),
        about:
          eventDetail.description || "No description provided for this event.",
        ticketOptions: Array.isArray(eventDetail.ticket_options)
          ? eventDetail.ticket_options
          : [],
      }
    : apiTicket
      ? {
          id: apiTicket.id,
          shortTitle: apiTicket.event_name || "Event Ticket",
          title: apiTicket.event_name || "Untitled Event",
          category: "",
          banner: apiTicket.event_banner || null,
          location: apiTicket.event_location || "Location TBA",
          timeRange:
            ticketStartsAt && ticketStartsAt.isValid()
              ? ticketStartsAt.format("h:mm A")
              : "Time TBA",
          fullDate:
            ticketStartsAt && ticketStartsAt.isValid()
              ? ticketStartsAt.format("dddd MMM D YYYY")
              : "Date TBA",
          about:
            [
              apiTicket.ticket_option &&
                `Ticket Option: ${apiTicket.ticket_option}`,
              apiTicket.price &&
                `Price: ₦${Number(apiTicket.price).toLocaleString("en-NG")}`,
              apiTicket.code && `Ticket Code: ${apiTicket.code}`,
              apiTicket.used_at &&
                dayjs(apiTicket.used_at).isValid() &&
                `Used on: ${dayjs(apiTicket.used_at).format("MMM D, YYYY h:mm A")}`,
            ]
              .filter(Boolean)
              .join(" • ") || "Event ticket details.",
          ticketOptions: [],
        }
      : {
          ...fallbackTicket,
          banner: null,
          category: "",
          ticketOptions: [],
        };

  const backPath = isEventRoute
    ? `${EVENT_ORGANIZER_BASE_PATH}/events`
    : `${EVENT_ORGANIZER_BASE_PATH}/tickets`;

  const handleCopyEventLink = async () => {
    if (!resolvedEventId) return;
    setShowOptionsModal(false);
    const link = `${window.location.origin}/events/${resolvedEventId}`;
    try {
      await navigator.clipboard.writeText(link);
      dispatch(
        newNotification({
          message: "Event link copied!",
          extraMessage: "Share it with attendees to view and book tickets.",
          type: "success",
        }),
      );
    } catch {
      dispatch(
        newNotification({
          message: "Unable to copy automatically",
          extraMessage: link,
          type: "warning",
        }),
      );
    }
  };

  const handleEditEvent = () => {
    if (!resolvedEventId) return;
    setShowOptionsModal(false);
    clearCreateEventDraft();
    navigate(`${EVENT_ORGANIZER_BASE_PATH}/events/${resolvedEventId}/edit`, {
      state: { editEvent: eventDetail || location.state?.event || null },
    });
  };

  const handleRequestDelete = () => {
    setShowOptionsModal(false);
    setShowDeleteConfirm(true);
  };

  const handleConfirmDelete = async () => {
    if (!resolvedEventId) return;
    try {
      await deleteEventMutation.mutateAsync(resolvedEventId);
      dispatch(
        newNotification({
          message: "Event deleted",
          extraMessage: `${details.title} has been permanently removed.`,
          type: "success",
        }),
      );
      setShowDeleteConfirm(false);
      navigate(`${EVENT_ORGANIZER_BASE_PATH}/events`, { replace: true });
    } catch (err) {
      const message = getApiErrorMessage(err, "Could not delete event.");
      dispatch(
        newNotification({
          message: "Delete failed",
          extraMessage: message,
          type: "error",
        }),
      );
      throw new Error(message);
    }
  };

  return (
    <div className="min-h-dvh bg-white flex flex-col">
      <main className="w-full max-w-[440px] mx-auto px-4 pt-5 pb-10 flex-1 flex flex-col">
        {/* Top Back Header */}
        <header className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => navigate(backPath)}
              aria-label={
                isEventRoute ? "Back to Manage Events" : "Back to Event Tickets"
              }
              className="w-10 h-10 shrink-0 rounded-[10px] border border-zinc-400 bg-white flex items-center justify-center hover:bg-gray-50 active:scale-95 transition"
            >
              <ChevronLeft className="w-5 h-5 text-zinc-800" />
            </button>
            <h1 className="text-black text-xl font-semibold font-poppins truncate">
              {isLoadingEvent && isEventRoute
                ? "Event Details"
                : details.shortTitle}
            </h1>
          </div>

          {resolvedEventId && (
            <button
              type="button"
              aria-label="Event options"
              onClick={() => setShowOptionsModal(true)}
              className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-gray-100 transition"
            >
              <MoreVertical className="w-5 h-5 text-black" />
            </button>
          )}
        </header>

        {isEventRoute && isLoadingEvent ? (
          <div
            className="mt-8 flex flex-col gap-5 animate-pulse"
            aria-busy="true"
          >
            <div className="h-44 w-full rounded-[10px] bg-zinc-200" />
            <div className="h-6 w-2/3 rounded bg-zinc-200" />
            <div className="flex flex-col gap-3">
              <div className="h-4 w-3/4 rounded bg-zinc-200" />
              <div className="h-4 w-1/2 rounded bg-zinc-200" />
              <div className="h-4 w-2/3 rounded bg-zinc-200" />
            </div>
            <div className="h-24 w-full rounded bg-zinc-200" />
          </div>
        ) : isEventRoute && isEventError ? (
          <div className="mt-8">
            <ErrorState
              title="Couldn't load event details"
              description={getApiErrorMessage(eventError)}
              onRetry={refetchEvent}
              isRetrying={isFetchingEvent}
            />
          </div>
        ) : (
          <>
            {/* Event Banner */}
            {details.banner && (
              <div className="mt-6 h-44 w-full rounded-[10px] overflow-hidden bg-zinc-100">
                <img
                  src={details.banner}
                  alt={details.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Event Title & Meta */}
            <section className="mt-6 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-neutral-900 text-xl font-semibold font-poppins">
                  {details.title}
                </h2>
                {details.category && (
                  <span className="capitalize shrink-0 px-3 py-1 rounded-2xl bg-yellow-100 text-stone-900 text-xs font-medium font-poppins">
                    {details.category}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-3 text-neutral-500 text-base">
                <p className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-neutral-500 shrink-0" />
                  <span>{details.detailLocation || details.location}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-neutral-500 shrink-0" />
                  <span>{details.timeRange}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-neutral-500 shrink-0" />
                  <span>{details.fullDate}</span>
                </p>
              </div>
            </section>

            {/* About this event */}
            <section className="mt-8 flex flex-col gap-3">
              <h3 className="text-neutral-900 text-lg font-medium font-poppins">
                About this event
              </h3>
              <p className="text-zinc-600 text-sm font-normal font-poppins leading-6 whitespace-pre-line">
                {details.about}
              </p>
            </section>

            {/* Ticket Options (when returned by GET /v1/event/{event_id}/) */}
            {details.ticketOptions.length > 0 && (
              <section className="mt-7 flex flex-col gap-3">
                <h3 className="text-neutral-900 text-lg font-medium font-poppins">
                  Ticket Options
                </h3>
                <div className="flex flex-col gap-2.5">
                  {details.ticketOptions.map((option, idx) => (
                    <div
                      key={option.id || `${option.name}-${idx}`}
                      className="flex items-center justify-between rounded-[10px] border border-zinc-200 bg-zinc-50 px-4 py-3"
                    >
                      <span className="text-sm font-medium font-poppins text-stone-900">
                        {option.name}
                      </span>
                      <span className="text-sm font-semibold font-poppins text-stone-900">
                        ₦{Number(option.price || 0).toLocaleString("en-NG")}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Bottom Actions */}
            <div className="mt-auto pt-10 flex flex-col gap-3.5">
              <button
                type="button"
                onClick={() =>
                  navigate(
                    `${EVENT_ORGANIZER_BASE_PATH}/tickets/${resolvedEventId || details.id}/payment-history`,
                  )
                }
                className="w-full h-14 px-4 rounded-[30px] bg-black hover:bg-stone-900 text-white text-lg font-bold transition-colors"
              >
                View Payment History
              </button>
              <button
                type="button"
                onClick={() =>
                  dispatch(
                    newNotification({
                      message: "Ride Bookings Analytics",
                      extraMessage: "Coming soon.",
                      type: "info",
                    }),
                  )
                }
                className="w-full h-14 px-4 rounded-[30px] border border-neutral-200 bg-white hover:bg-neutral-50 text-neutral-700 text-lg font-bold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <span>Ride Bookings Analytics</span>
                <span className="px-2 py-0.5 rounded-full bg-zinc-100 text-zinc-500 text-xs font-medium">
                  Coming soon
                </span>
              </button>
            </div>
          </>
        )}
      </main>

      {/* Edit / Delete Event Action Modal (triggered from 3-dot menu) */}
      <Dialog open={showOptionsModal} onOpenChange={setShowOptionsModal}>
        <DialogContent className="w-[calc(100%-2.5rem)] max-w-[340px] rounded-[28px] bg-white p-6 border-0 shadow-xl [&>button]:hidden">
          <DialogTitle className="sr-only">
            {details.title || "Event options"}
          </DialogTitle>
          <DialogDescription className="sr-only">
            Choose to edit or delete this event.
          </DialogDescription>

          <div className="flex flex-col gap-3.5">
            <button
              type="button"
              onClick={handleCopyEventLink}
              className="w-full px-5 py-4 rounded-2xl bg-zinc-100 hover:bg-zinc-200/80 text-left text-stone-900 text-base font-medium font-poppins transition-colors"
            >
              Copy Event Link
            </button>

            <button
              type="button"
              onClick={handleEditEvent}
              className="w-full px-5 py-4 rounded-2xl bg-zinc-100 hover:bg-zinc-200/80 text-left text-stone-900 text-base font-medium font-poppins transition-colors"
            >
              Edit Event
            </button>

            <button
              type="button"
              onClick={handleRequestDelete}
              className="w-full px-5 py-4 rounded-2xl bg-zinc-100 hover:bg-red-50 text-left text-red-500 text-base font-medium font-poppins transition-colors"
            >
              Delete Event
            </button>
          </div>
        </DialogContent>
      </Dialog>

      <ConfirmModal
        open={showDeleteConfirm}
        onOpenChange={setShowDeleteConfirm}
        title="Delete event?"
        description={`Are you sure you want to delete "${details.title}"? This action cannot be undone.`}
        confirmLabel="Delete Event"
        loadingLabel="Deleting..."
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}

export default EventTicketDetails;
