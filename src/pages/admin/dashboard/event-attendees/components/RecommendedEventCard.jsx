import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";
import AvatarStack from "./AvatarStack";

function RecommendedEventCard({ event, isFavorite, onToggleFavorite, onSelect }) {
  return (
    <article
      onClick={() => onSelect?.(event)}
      className="w-52 shrink-0 p-2 bg-gray-50 rounded-xl border border-gray-100 shadow-[0px_8px_8px_-4px_rgba(16,24,40,0.03),0px_12px_18px_-4px_rgba(16,24,40,0.06)] flex flex-col gap-2.5 cursor-pointer hover:border-gray-200 transition"
    >
      <div className="relative w-full h-24 rounded-xl overflow-hidden bg-zinc-200">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover"
        />
        <span className="absolute left-2 bottom-2 px-2 py-0.5 bg-black/55 backdrop-blur-xs rounded-xl text-white text-[9px] font-medium font-poppins">
          {event.category}
        </span>

        <div className="absolute right-2 top-2 px-2 py-0.5 bg-white rounded-[10px] flex flex-col items-center leading-tight">
          <span className="text-black text-xs font-semibold font-poppins">
            {event.day}
          </span>
          <span className="text-black text-[9px] font-normal font-poppins uppercase">
            {event.month}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-2 px-0.5 pb-1">
        <h3 className="text-black text-xs font-medium font-poppins truncate">
          {event.title}
        </h3>

        <div className="flex items-end justify-between gap-2">
          <div className="flex flex-col gap-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <AvatarStack count={5} size="sm" />
              <span className="text-stone-700 text-[8px] font-normal font-poppins truncate">
                {event.goingLabel}
              </span>
            </div>
            <p className="flex items-center gap-1 text-[10px] font-poppins">
              <span className="text-gray-600 text-[9px] font-normal">From</span>
              <span className="text-black font-semibold">{event.priceLabel}</span>
            </p>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite?.(event.id);
            }}
            aria-label={isFavorite ? "Remove from saved" : "Save event"}
            aria-pressed={isFavorite}
            className="w-7 h-7 shrink-0 rounded-full bg-gold-500 hover:bg-yellow-400 flex items-center justify-center transition-colors"
          >
            <Heart
              className={cn(
                "w-3.5 h-3.5 text-zinc-900",
                isFavorite && "fill-zinc-900"
              )}
            />
          </button>
        </div>
      </div>
    </article>
  );
}

export default RecommendedEventCard;
