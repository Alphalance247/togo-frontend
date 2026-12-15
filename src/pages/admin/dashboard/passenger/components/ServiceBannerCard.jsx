import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const RideIllustration = () => (
  <svg
    viewBox="0 0 120 76"
    fill="none"
    aria-hidden="true"
    className="w-28 h-[72px] shrink-0"
  >
    <rect x="38" y="6" width="44" height="58" rx="8" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="1.5" />
    <path d="M46 22c6 6 12-4 18 4s10 4 12 12" stroke="#F59E0B" strokeWidth="2" strokeDasharray="3 3" strokeLinecap="round" />
    <circle cx="48" cy="22" r="4" fill="#FDE68A" stroke="#F59E0B" strokeWidth="1.5" />
    <circle cx="72" cy="36" r="4" fill="#FDE68A" stroke="#F59E0B" strokeWidth="1.5" />
    <rect x="34" y="46" width="52" height="18" rx="6" fill="#F97316" />
    <path d="M42 46l6-10h24l6 10H42Z" fill="#FDBA74" />
    <circle cx="44" cy="64" r="5" fill="#1F2937" />
    <circle cx="76" cy="64" r="5" fill="#1F2937" />
    <circle cx="24" cy="34" r="5" fill="#374151" />
    <path d="M18 58l4-16h6l4 16" stroke="#2563EB" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="96" cy="32" r="5" fill="#374151" />
    <path d="M90 58l4-16h6l4 16" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const EventsIllustration = () => (
  <svg
    viewBox="0 0 120 76"
    fill="none"
    aria-hidden="true"
    className="w-28 h-[72px] shrink-0"
  >
    <rect x="12" y="10" width="96" height="56" rx="10" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="1.2" />
    <circle cx="24" cy="22" r="6" fill="#FACC15" />
    <circle cx="34" cy="18" r="5" fill="#EC4899" />
    <circle cx="96" cy="22" r="6" fill="#A855F7" />
    <rect x="20" y="50" width="80" height="8" rx="3" fill="#D946EF" opacity="0.25" />
    <circle cx="44" cy="32" r="5" fill="#1F2937" />
    <path d="M38 56l6-16 6 16" stroke="#22C55E" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="62" cy="29" r="5" fill="#1F2937" />
    <path d="M56 56l6-18 6 18" stroke="#EAB308" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="80" cy="32" r="5" fill="#1F2937" />
    <path d="M74 56l6-16 6 16" stroke="#EC4899" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const TourIllustration = () => (
  <svg
    viewBox="0 0 120 76"
    fill="none"
    aria-hidden="true"
    className="w-28 h-[72px] shrink-0"
  >
    <circle cx="30" cy="24" r="5" fill="#1F2937" />
    <path d="M24 56l6-22 6 22" stroke="#1E3A8A" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="52" cy="22" r="5" fill="#1F2937" />
    <path d="M46 56l6-24 6 24" stroke="#0EA5E9" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="72" cy="24" r="5" fill="#1F2937" />
    <path d="M66 56l6-22 6 22" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="78" y="38" width="14" height="22" rx="3" fill="#38BDF8" />
    <path d="M82 38v-6h6v6" stroke="#0284C7" strokeWidth="2" />
    <circle cx="98" cy="26" r="5" fill="#1F2937" />
    <path d="M92 56l6-20 6 20" stroke="#F97316" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ILLUSTRATIONS = {
  ride: RideIllustration,
  events: EventsIllustration,
  tour: TourIllustration,
};

const VARIANTS = {
  amber: {
    bg: "bg-[#FFF8EA] hover:bg-[#FEF2DA]",
    arrow: "text-[#F5B73B]",
  },
  green: {
    bg: "bg-[#F2FAEC] hover:bg-[#E7F5DC]",
    arrow: "text-[#8CC46A]",
  },
};

const ServiceBannerCard = ({
  title,
  to,
  onClick,
  comingSoon = false,
  variant = "amber",
  illustration = "ride",
}) => {
  const styles = VARIANTS[variant] || VARIANTS.amber;
  const Illustration = ILLUSTRATIONS[illustration] || RideIllustration;

  const content = (
    <>
      <div className="flex flex-col justify-between gap-4 min-w-0 text-left">
        <div className="flex flex-col items-start gap-1.5">
          <h2 className="text-neutral-900 text-sm font-medium font-['Poppins'] leading-5">
            {title}
          </h2>
          {comingSoon && (
            <span className="px-2 py-0.5 rounded-full bg-white/80 text-neutral-600 text-[10px] font-medium font-['Poppins']">
              Coming soon
            </span>
          )}
        </div>
        <ArrowRight
          aria-hidden="true"
          className={cn("size-5", styles.arrow)}
          strokeWidth={1.75}
        />
      </div>

      <Illustration />
    </>
  );

  const sharedClass = cn(
    "w-full flex items-center justify-between gap-3 rounded-[16px] px-5 py-4 transition-colors",
    styles.bg
  );

  if (onClick || comingSoon) {
    return (
      <button type="button" onClick={onClick} className={sharedClass}>
        {content}
      </button>
    );
  }

  return (
    <Link to={to} className={sharedClass}>
      {content}
    </Link>
  );
};

export default ServiceBannerCard;
