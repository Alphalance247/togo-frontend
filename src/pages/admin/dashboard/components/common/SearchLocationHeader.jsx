import { ChevronDown, MapPin, Search, SlidersHorizontal } from "lucide-react";
import defaultAvatar from "@assets/message-profile-pic-2.png";
import { cn } from "@/lib/utils";

/**
 * Reusable mobile-first search + location header for attendee/tourist portals.
 */
function SearchLocationHeader({
  avatarSrc,
  avatarAlt = "Profile",
  locationLabel = "My location",
  selectedLocation = "Lagos",
  onLocationClick,
  searchQuery = "",
  onSearchChange,
  searchPlaceholder = "Search events, locations...",
  onFilterClick,
  className,
}) {
  return (
    <section
      aria-label="Search and location"
      className={cn(
        "w-full p-4 bg-gray-100 rounded-[20px] flex flex-col gap-5",
        className
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="w-10 h-10 rounded-full bg-[#CFC4F6] overflow-hidden shrink-0">
          <img
            src={avatarSrc || defaultAvatar}
            alt={avatarAlt}
            className="w-full h-full object-cover"
          />
        </div>

        <button
          type="button"
          onClick={onLocationClick}
          className="flex flex-col items-end text-right hover:opacity-80 transition-opacity"
        >
          <span className="inline-flex items-center gap-1 text-gray-900 text-[10px] font-normal font-poppins">
            <MapPin className="w-3 h-3 text-zinc-900" />
            <span>{locationLabel}</span>
            <ChevronDown className="w-3 h-3 text-zinc-800" />
          </span>
          <span className="text-gray-900 text-xs font-medium font-poppins">
            {selectedLocation}
          </span>
        </button>
      </div>

      <div className="w-full pl-3.5 pr-2 py-1.5 bg-white rounded-3xl shadow-[0px_8px_8px_-4px_rgba(16,24,40,0.03),0px_20px_24px_-4px_rgba(16,24,40,0.08)] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <Search className="w-4 h-4 text-zinc-800 shrink-0" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange?.(e.target.value)}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
            className="w-full bg-transparent text-xs text-stone-900 placeholder:text-stone-500 font-poppins outline-none"
          />
        </div>

        <button
          type="button"
          onClick={onFilterClick}
          className="px-2.5 py-1.5 bg-gray-200 hover:bg-gray-300/80 rounded-2xl inline-flex items-center gap-1 text-stone-900 text-xs font-normal font-poppins shrink-0 transition-colors"
        >
          <SlidersHorizontal className="w-3.5 h-3.5 text-black" />
          <span>Filters</span>
        </button>
      </div>
    </section>
  );
}

export default SearchLocationHeader;
