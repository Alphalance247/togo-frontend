import dayjs from "dayjs";
import { AboutHero } from "@assets";

const CATEGORY_ALIASES = {
  concert: "concerts",
  concerts: "concerts",
  conference: "conference",
  conferences: "conference",
  workshop: "workshop",
  workshops: "workshop",
  webinar: "webinars",
  webinars: "webinars",
};

export const normalizeCategoryKey = (category) => {
  const key = String(category || "").trim().toLowerCase();
  return CATEGORY_ALIASES[key] || key || "other";
};

const formatCategoryLabel = (category) => {
  const text = String(category || "").trim();
  if (!text) return "Event";
  return text.charAt(0).toUpperCase() + text.slice(1);
};

const resolveStartingPrice = (event) => {
  if (event?.starting_price != null && event.starting_price !== "") {
    return Number(String(event.starting_price).replace(/,/g, ""));
  }
  if (Array.isArray(event?.ticket_options) && event.ticket_options.length > 0) {
    const prices = event.ticket_options
      .map((t) => Number(String(t?.price ?? "").replace(/,/g, "")))
      .filter((n) => Number.isFinite(n));
    if (prices.length > 0) return Math.min(...prices);
  }
  return null;
};

const formatPriceLabel = (price) => {
  if (price === null || !Number.isFinite(price)) return "TBA";
  if (price === 0) return "Free";
  return `₦${price.toLocaleString("en-NG")}`;
};

const formatTimeRange = (event, startsAt, endsAt) => {
  if (startsAt) {
    if (endsAt) {
      return `${startsAt.format("h:mm A")} - ${endsAt.format("h:mm A")}`;
    }
    return startsAt.format("h:mm A");
  }
  if (event?.event_time) {
    const parsed = dayjs(`2000-01-01T${event.event_time}`);
    return parsed.isValid() ? parsed.format("h:mm A") : event.event_time;
  }
  return "Time TBA";
};

export const mapApiEventToAttendeeCard = (event) => {
  const rawStart = event?.starts_at || event?.event_date;
  const startsAt = rawStart && dayjs(rawStart).isValid() ? dayjs(rawStart) : null;
  const endsAt =
    event?.ends_at && dayjs(event.ends_at).isValid() ? dayjs(event.ends_at) : null;

  const now = dayjs();
  const isEnded = endsAt
    ? endsAt.isBefore(now)
    : startsAt
      ? startsAt.isBefore(now.startOf("day"))
      : false;

  let status = "Upcoming";
  let statusTone = "upcoming";
  if (isEnded) {
    status = "Ended";
    statusTone = "upcoming";
  } else if (startsAt) {
    const diffDays = startsAt.startOf("day").diff(now.startOf("day"), "day");
    if (diffDays <= 0) {
      status = "Live";
      statusTone = "live";
    } else {
      status = `in ${diffDays}d`;
      statusTone = "upcoming";
    }
  }

  const count = event?.attendee_count ?? event?.estimated_attendees ?? 0;
  const startingPrice = resolveStartingPrice(event);

  return {
    id: event.id,
    title: event.name || "Untitled Event",
    category: formatCategoryLabel(event.category),
    filterGroup: isEnded ? "ended" : normalizeCategoryKey(event.category),
    categoryKey: normalizeCategoryKey(event.category),
    isEnded,
    startsAtMs: startsAt ? startsAt.valueOf() : Number.MAX_SAFE_INTEGER,
    day: startsAt ? startsAt.format("DD") : "--",
    month: startsAt ? startsAt.format("MMM").toUpperCase() : "TBA",
    date: startsAt ? startsAt.format("MMM D, YYYY") : "Date TBA",
    fullDate: startsAt ? startsAt.format("dddd, MMM D, YYYY") : "Date TBA",
    timeRange: formatTimeRange(event, startsAt, endsAt),
    status,
    statusTone,
    goingCount: `+ ${count}`,
    goingLabel: `+ ${count} Going`,
    priceLabel: formatPriceLabel(startingPrice),
    location: event.location || event.venue_address || "Location TBA",
    detailLocation:
      [event.venue_address, event.location].filter(Boolean).join(", ") ||
      "Location TBA",
    image: event.banner || AboutHero,
    about: event.description || "No description provided for this event.",
    ticketOptions: Array.isArray(event.ticket_options)
      ? event.ticket_options
      : [],
    raw: event,
  };
};
