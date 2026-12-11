import { Link } from "react-router-dom";

/**
 * Event banner card. Uses `image` as the background when provided,
 * otherwise a dark gradient placeholder. Wraps in a Link when `to` is passed.
 */
const UpcomingEventCard = ({
  title,
  category,
  date,
  time,
  location,
  image,
  to,
}) => {
  const card = (
    <article
      className="relative h-44 w-full overflow-hidden rounded-[10px] bg-gradient-to-br from-stone-800 via-stone-900 to-black bg-cover bg-center transition-transform active:scale-[0.99]"
      style={image ? { backgroundImage: `url(${image})` } : undefined}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/10" />

      <div className="relative flex h-full flex-col justify-between p-4">
        <span className="self-start px-3 py-1 rounded-2xl bg-yellow-400/50 text-white text-sm font-medium font-['Poppins']">
          {category}
        </span>

        <div className="flex flex-col gap-2">
          <h3 className="text-white text-xl font-semibold font-['Poppins'] leading-tight line-clamp-1">
            {title}
          </h3>
          <div className="flex flex-col gap-1 text-zinc-300 text-sm font-normal font-['Poppins']">
            <p>
              {date} <span aria-hidden="true">•</span> {time || "TBS"}
            </p>
            <p>{location}</p>
          </div>
        </div>
      </div>
    </article>
  );

  return to ? (
    <Link to={to} className="block focus:outline-none focus:ring-2 focus:ring-stone-900 rounded-[10px]">
      {card}
    </Link>
  ) : (
    card
  );
};

export default UpcomingEventCard;
