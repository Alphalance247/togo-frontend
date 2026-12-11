import { cn } from "@/lib/utils";
import AvatarStack from "./AvatarStack";

function UpcomingEventRowCard({ event, onSelect }) {
  const isLive = event.statusTone === "live";
  const isEnded = event.statusTone === "ended";

  return (
    <article
      onClick={() => onSelect?.(event)}
      className="w-full p-3.5 bg-white rounded-xl border border-slate-200 flex items-center gap-4 cursor-pointer hover:border-slate-300 transition"
    >
      <img
        src={event.image}
        alt={event.title}
        className="w-16 h-16 rounded-md object-cover shrink-0 bg-zinc-100"
      />

      <div className="flex-1 min-w-0 flex flex-col gap-2.5">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col gap-1 min-w-0">
            <h3 className="text-black text-sm font-medium font-poppins truncate">
              {event.title}
            </h3>
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="px-2 py-0.5 bg-yellow-400/30 rounded-xl text-stone-900 text-[10px] font-normal font-poppins">
                {event.category}
              </span>
              <span aria-hidden="true" className="text-zinc-400 text-xs">
                •
              </span>
              <span className="text-black text-xs font-normal font-poppins">
                {event.date}
              </span>
            </div>
          </div>

          <span
            className={cn(
              "px-2.5 py-0.5 rounded-xl text-[10px] font-medium font-poppins shrink-0",
              isLive
                ? "bg-emerald-200 border border-green-400 text-emerald-700"
                : isEnded
                  ? "bg-pink-700 text-white"
                  : "bg-amber-600 text-white"
            )}
          >
            {event.status}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <AvatarStack count={5} size="sm" />
            <span className="text-stone-700 text-[9px] font-normal font-poppins truncate">
              {event.goingLabel}
            </span>
          </div>

          <p className="flex items-center gap-1 text-[10px] font-poppins shrink-0">
            <span className="text-gray-600 text-[9px] font-normal">From</span>
            <span className="text-black font-semibold">{event.priceLabel}</span>
          </p>
        </div>
      </div>
    </article>
  );
}

export default UpcomingEventRowCard;
