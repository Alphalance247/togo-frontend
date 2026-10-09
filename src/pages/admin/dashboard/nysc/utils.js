import moment from "moment";
import { formatNaira } from "@/lib/money-formatter";

/** Full naira amount, e.g. "₦1,250,000". */
export const formatMoney = (value) => `₦${Number(value || 0).toLocaleString()}`;

/** Compact naira amount for chart axes, e.g. "₦1.3k". */
export const formatCompactMoney = (value) => formatNaira(value);

/** Whole number with thousands separators. */
export const formatNumber = (value) => Number(value || 0).toLocaleString();

/** One-decimal percentage, e.g. "37.5%". */
export const formatPercent = (value) => `${Number(value || 0).toFixed(1)}%`;

export const formatDate = (value, fallback = "—") =>
  value ? moment(value).format("DD MMM YYYY") : fallback;

export const formatDateTime = (value, fallback = "—") =>
  value ? moment(value).format("DD MMM YYYY, HH:mm") : fallback;

/** Clock only, e.g. "14:05" (used for the "time paid" column). */
export const formatTime = (value, fallback = "—") =>
  value ? moment(value).format("HH:mm") : fallback;

/**
 * Status badge styles, keyed by the backend's NYSC booking status codes.
 * The badge falls back to a neutral style for unknown values.
 */
const STATUS_STYLES = {
  PENDING_PAYMENT: "text-[#B98900] bg-[#FCF8DE]",
  CONFIRMED: "text-[#28A72E] bg-[#EAF7EB]",
  COMPLETED: "text-[#1D1E1D] bg-[#EAEAEA]",
  CANCELLED: "text-[#D92D20] bg-[#FDECEA]",
  EXPIRED: "text-[#7A7A7A] bg-[#F3F3F3]",
};

export const statusStyle = (status) =>
  STATUS_STYLES[status] || "text-[#343434] bg-[#F3F3F3]";

export const TIMEFRAMES = ["Monthly", "Weekly", "Daily"];
