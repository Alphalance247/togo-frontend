import { cn } from "@/lib/utils";
import AvatarStack from "./AvatarStack";

function FeaturedEventBanner({
  slides,
  activeIndex = 0,
  onSelectSlide,
  onExplore,
}) {
  const current = slides[activeIndex] || slides[0];
  if (!current) return null;

  return (
    <section aria-label="Featured event" className="w-full">
      <div className="relative w-full h-40 rounded-[20px] overflow-hidden bg-stone-900 p-4 flex flex-col justify-between">
        <img
          src={current.image}
          alt={current.title}
          className="absolute inset-0 w-full h-full object-cover opacity-70"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/25"
        />

        {/* Top row: Avatars + Date badge */}
        <div className="relative z-10 flex items-start justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <AvatarStack count={4} size="md" />
            <span className="text-white text-[10px] font-normal font-poppins leading-4">
              {current.goingCount}
            </span>
          </div>

          <div className="px-2.5 py-1 bg-white rounded-[10px] flex flex-col items-center justify-center leading-tight shrink-0">
            <span className="text-black text-sm font-semibold font-poppins">
              {current.day}
            </span>
            <span className="text-black text-[10px] font-normal font-poppins uppercase">
              {current.month}
            </span>
          </div>
        </div>

        {/* Bottom row: Title + Explore CTA + Dots */}
        <div className="relative z-10 flex flex-col gap-2.5">
          <h2 className="text-white text-base font-semibold font-poppins leading-snug">
            {current.title}
          </h2>

          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => onExplore?.(current)}
              className="px-3.5 py-1 bg-gold-500 hover:bg-yellow-400 rounded-2xl shadow-xs text-stone-900 text-xs font-medium font-poppins transition-colors"
            >
              Explore
            </button>

            <div className="flex items-center gap-2" role="tablist" aria-label="Featured slides">
              {slides.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`View ${slide.title}`}
                    onClick={() => onSelectSlide?.(idx)}
                    className={cn(
                      "w-2 h-2 rounded-full transition-colors",
                      isActive ? "bg-gold-500" : "bg-white/90 hover:bg-white"
                    )}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeaturedEventBanner;
