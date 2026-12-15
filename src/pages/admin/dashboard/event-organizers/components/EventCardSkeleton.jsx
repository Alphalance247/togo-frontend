import { Skeleton } from "@/components/ui/skeleton";

/** Loading placeholder with the same shape as an event card. */
export const EventCardSkeleton = () => (
  <div className="relative h-44 w-full rounded-[10px] overflow-hidden bg-zinc-100 p-4 flex flex-col justify-between">
    <div className="flex items-center justify-between">
      <Skeleton className="h-6 w-20 rounded-2xl" />
      <Skeleton className="h-7 w-24 rounded-[30px]" />
    </div>
    <div className="flex flex-col gap-2">
      <Skeleton className="h-5 w-3/5" />
      <Skeleton className="h-4 w-2/5" />
      <Skeleton className="h-4 w-1/3" />
    </div>
  </div>
);

/** A month heading plus a few event card skeletons. */
export const EventListSkeleton = ({ groups = 2, cardsPerGroup = 2 }) => (
  <div
    role="status"
    aria-label="Loading events"
    className="mt-7 flex flex-col gap-7"
  >
    {Array.from({ length: groups }, (_, groupIndex) => (
      <div key={groupIndex} className="flex flex-col gap-4">
        <Skeleton className="h-6 w-28" />
        <div className="flex flex-col gap-5">
          {Array.from({ length: cardsPerGroup }, (_, cardIndex) => (
            <EventCardSkeleton key={cardIndex} />
          ))}
        </div>
      </div>
    ))}
    <span className="sr-only">Loading events...</span>
  </div>
);

export default EventCardSkeleton;
