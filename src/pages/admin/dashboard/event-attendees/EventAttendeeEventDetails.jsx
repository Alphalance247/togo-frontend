import { Calendar, ChevronLeft, Clock, MapPin } from "lucide-react";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { ErrorState } from "@/components/ui/error-state";
import { getHomePath, LOGIN_PATH, USER_TYPES } from "@/constants/auth";
import { useAuth } from "@/hooks/useAuth";
import { usePublicEventDetail } from "@/hooks/useQuery/event-attendee/usePublicEventDetail";
import { getApiErrorMessage } from "@/lib/api-error";
import { newNotification } from "@/reducers/notificationReducer";
import { mapApiEventToAttendeeCard } from "./eventMapper";
import { EVENT_ATTENDEE_BASE_PATH } from "./navItems";

const WHATSAPP_RIDE_URL = "https://wa.me/+2348143912540";

function EventAttendeeEventDetails() {
  const { eventId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user, isAuthenticated } = useAuth();

  const {
    data: fetchedEvent,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = usePublicEventDetail(eventId);

  const fallbackEvent = location.state?.event || null;
  const sourceEvent = fetchedEvent || fallbackEvent;
  const details = sourceEvent ? mapApiEventToAttendeeCard(sourceEvent) : null;

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate(isAuthenticated ? getHomePath(user, "/") : "/");
    }
  };

  const handleProtectedAction = (subPath) => {
    const targetPath = `${EVENT_ATTENDEE_BASE_PATH}/events/${eventId}/${subPath}`;

    if (!isAuthenticated) {
      navigate(LOGIN_PATH, {
        state: { from: { pathname: targetPath } },
      });
      return;
    }

    if (user?.user_type !== USER_TYPES.PASSENGER) {
      dispatch(
        newNotification({
          message: "Explorer account required",
          extraMessage:
            "Please sign in with an Explorer account to book tickets or rides for this event.",
          type: "warning",
        })
      );
      return;
    }

    navigate(targetPath, {
      state: { event: fetchedEvent || sourceEvent },
    });
  };

  return (
    <div className="min-h-dvh bg-white flex flex-col">
      <main className="mx-auto w-full max-w-[480px] px-4 pt-5 pb-10 flex-1 flex flex-col">
        {/* Top Back Header */}
        <header className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleBack}
            aria-label="Go back"
            className="w-10 h-10 shrink-0 rounded-[10px] border border-zinc-400 bg-white flex items-center justify-center hover:bg-gray-50 active:scale-95 transition"
          >
            <ChevronLeft className="w-5 h-5 text-zinc-800" />
          </button>
          <h1 className="text-neutral-900 text-base font-semibold font-poppins leading-6">
            Event Details
          </h1>
        </header>

        {isLoading && !details ? (
          <div className="mt-6 flex flex-col gap-5 animate-pulse" aria-busy="true">
            <div className="w-full h-48 rounded-[5px] bg-zinc-200" />
            <div className="h-6 w-2/3 rounded bg-zinc-200" />
            <div className="flex flex-col gap-3">
              <div className="h-4 w-3/4 rounded bg-zinc-200" />
              <div className="h-4 w-1/2 rounded bg-zinc-200" />
              <div className="h-4 w-2/3 rounded bg-zinc-200" />
            </div>
            <div className="h-28 w-full rounded bg-zinc-200" />
          </div>
        ) : isError && !details ? (
          <div className="mt-6">
            <ErrorState
              title="Couldn't load event details"
              description={getApiErrorMessage(error)}
              onRetry={refetch}
              isRetrying={isFetching}
            />
          </div>
        ) : (
          <>
            {/* Event Banner */}
            <div className="mt-6 w-full h-48 rounded-[5px] overflow-hidden bg-zinc-100">
              <img
                src={details?.image}
                alt={details?.title || "Event"}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Event Title & Metadata */}
            <section className="mt-6 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-neutral-900 text-xl font-semibold font-poppins">
                  {details?.title}
                </h2>
                {details?.category && (
                  <span className="capitalize shrink-0 px-3 py-1 rounded-2xl bg-yellow-100 text-stone-900 text-xs font-medium font-poppins">
                    {details.category}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-3 text-neutral-500 text-base">
                <p className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-neutral-500 shrink-0" />
                  <span>{details?.detailLocation}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-neutral-500 shrink-0" />
                  <span>{details?.timeRange}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-neutral-500 shrink-0" />
                  <span>{details?.fullDate}</span>
                </p>
              </div>
            </section>

            {/* About This Event */}
            <section className="mt-6 flex flex-col gap-2.5">
              <h3 className="text-neutral-900 text-lg font-semibold font-poppins">
                About this event
              </h3>
              <p className="text-zinc-600 text-base font-normal leading-6 whitespace-pre-line">
                {details?.about}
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
                onClick={() => handleProtectedAction("book")}
                className="w-full h-14 px-4 rounded-[30px] bg-black hover:bg-stone-900 text-white text-base font-medium font-poppins transition-colors"
              >
                Get Tickets
              </button>
              <button
                type="button"
                onClick={() =>
                  window.open(WHATSAPP_RIDE_URL, "_blank", "noopener,noreferrer")
                }
                className="w-full h-14 px-4 rounded-[30px] border border-neutral-200 bg-white hover:bg-neutral-50 text-neutral-700 text-base font-medium font-poppins transition-colors"
              >
                Book ride for event
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default EventAttendeeEventDetails;
