import { cn } from "@/lib/utils";

/**
 * Placeholder block shown while content loads. Size and shape it with
 * classes, e.g. <Skeleton className="h-4 w-32" />.
 * Build page-specific skeletons (cards, rows...) out of these.
 */
const Skeleton = ({ className, ...props }) => (
  <div
    aria-hidden="true"
    className={cn(
      "animate-pulse motion-reduce:animate-none rounded-md bg-zinc-200",
      className
    )}
    {...props}
  />
);

export { Skeleton };
export default Skeleton;
