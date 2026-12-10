import { Inbox } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Shown when a list has loaded but has nothing in it.
 *
 *   <EmptyState
 *     title="No events yet"
 *     description="Create your first event to get started."
 *     action={<button ...>Create event</button>}
 *   />
 */
const EmptyState = ({
  icon: Icon = Inbox,
  title = "Nothing here yet",
  description,
  action,
  className,
}) => (
  <div
    className={cn(
      "py-16 px-6 flex flex-col items-center justify-center text-center gap-4",
      className
    )}
  >
    <div className="w-14 h-14 rounded-full bg-zinc-100 flex items-center justify-center">
      <Icon className="w-6 h-6 text-zinc-500" aria-hidden="true" />
    </div>
    <div className="flex flex-col gap-1.5 max-w-[280px]">
      <h3 className="text-stone-900 text-base font-semibold font-poppins">
        {title}
      </h3>
      {description && (
        <p className="text-neutral-500 text-sm font-poppins leading-5">
          {description}
        </p>
      )}
    </div>
    {action}
  </div>
);

export { EmptyState };
export default EmptyState;
