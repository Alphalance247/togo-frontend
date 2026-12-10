const RideHistoryCard = ({
  driverName,
  plateNumber,
  originLabel = "Pickup",
  origin,
  destination,
  price,
  avatar,
  vehicleImage,
}) => (
  <article className="flex items-start justify-between gap-3 rounded-[20px] bg-zinc-100 p-4">
    <div className="flex items-start gap-3 min-w-0 flex-1">
      <div className="size-12 shrink-0 rounded-full overflow-hidden bg-rose-200 flex items-center justify-center">
        {avatar ? (
          <img
            src={avatar}
            alt={driverName}
            className="size-full object-cover"
          />
        ) : (
          <span className="text-xs font-semibold text-stone-800">
            {driverName?.slice(0, 2).toUpperCase()}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-2 min-w-0 flex-1">
        <div className="flex flex-col items-start gap-1">
          <h3 className="text-stone-900 text-xs font-semibold font-['Poppins'] leading-4 truncate max-w-full">
            {driverName}
          </h3>
          <span className="px-1.5 py-0.5 rounded-[5px] bg-yellow-100 text-stone-900 text-[9px] font-medium font-['Poppins'] leading-3">
            {plateNumber}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-0.5">
          <div className="flex flex-col min-w-0">
            <span className="text-neutral-400 text-[10px] font-normal font-['Poppins'] leading-4">
              {originLabel}
            </span>
            <span className="text-stone-900 text-[11px] font-normal font-['Poppins'] leading-4 truncate">
              {origin}
            </span>
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-neutral-400 text-[10px] font-normal font-['Poppins'] leading-4">
              Destination
            </span>
            <span className="text-stone-900 text-[11px] font-normal font-['Poppins'] leading-4 truncate">
              {destination}
            </span>
          </div>
        </div>
      </div>
    </div>

    <div className="flex flex-col items-end justify-between gap-2 shrink-0">
      <span className="text-neutral-900 text-xs font-semibold font-['Poppins'] leading-4 whitespace-nowrap">
        {price}
      </span>
      {vehicleImage && (
        <img
          src={vehicleImage}
          alt=""
          className="w-14 h-12 object-contain"
        />
      )}
    </div>
  </article>
);

export default RideHistoryCard;
