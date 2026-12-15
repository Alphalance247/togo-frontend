import { Bell } from "lucide-react";
import { cn } from "@/lib/utils";

export const getGreeting = (date = new Date()) => {
  const hour = date.getHours();
  if (hour < 12) return "Good Morning!";
  if (hour < 17) return "Good Afternoon!";
  return "Good Evening!";
};

const getInitials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

/**
 * Mobile top header: avatar, greeting/title, subtitle and a notification button.
 *
 * @param {string}   [title]          Defaults to a time-based greeting.
 * @param {string}   [subtitle]       e.g. the organisation name.
 * @param {string}   [avatarSrc]      Falls back to initials from `subtitle`.
 * @param {boolean}  [hasUnread]      Shows a dot on the bell.
 * @param {Function} [onNotificationClick]
 */
const MobileTopHeader = ({
  title,
  subtitle,
  avatarSrc,
  hasUnread = false,
  onNotificationClick,
  className,
}) => {
  return (
    <header
      className={cn("flex items-center justify-between gap-3", className)}
    >
      <div className="flex items-center gap-2 min-w-0">
        <div className="size-14 shrink-0 rounded-full overflow-hidden bg-stone-900 flex items-center justify-center">
          {avatarSrc ? (
            <img
              src={avatarSrc}
              alt=""
              className="size-full object-cover"
            />
          ) : (
            <span className="text-gold-500 text-lg font-semibold font-['Poppins']">
              {getInitials(subtitle)}
            </span>
          )}
        </div>
        <div className="flex flex-col min-w-0">
          <h1 className="text-black text-xl font-semibold font-['Poppins'] truncate xs:text-lg">
            {title ?? getGreeting()}
          </h1>
          {subtitle && (
            <p className="text-neutral-500 text-sm font-normal font-['Poppins'] truncate">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={onNotificationClick}
        aria-label={hasUnread ? "Notifications (unread)" : "Notifications"}
        className="relative size-12 shrink-0 rounded-full bg-gray-200/40 border border-zinc-200 flex items-center justify-center text-zinc-800 hover:bg-gray-200/70 transition-colors"
      >
        <Bell aria-hidden="true" className="size-6" strokeWidth={1.75} />
        {hasUnread && (
          <span className="absolute top-3 right-3 size-2 rounded-full bg-red-500 ring-2 ring-white" />
        )}
      </button>
    </header>
  );
};

export default MobileTopHeader;
