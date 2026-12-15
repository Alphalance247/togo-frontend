import { AlertTriangle, RotateCw } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Shown when loading data failed. Pass `onRetry` (e.g. a query's `refetch`)
 * to show a "Try again" button.
 *
 *   <ErrorState
 *     description={getApiErrorMessage(error)}
 *     onRetry={refetch}
 *     isRetrying={isFetching}
 *   />
 */
const ErrorState = ({
  title = "Something went wrong",
  description = "We couldn't load this right now. Please try again.",
  onRetry,
  isRetrying = false,
  className,
}) => (
  <div
    role="alert"
    className={cn(
      "py-16 px-6 flex flex-col items-center justify-center text-center gap-4",
      className
    )}
  >
    <div className="w-14 h-14 rounded-full bg-red-50 flex items-center justify-center">
      <AlertTriangle className="w-6 h-6 text-red-500" aria-hidden="true" />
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
    {onRetry && (
      <button
        type="button"
        onClick={() => onRetry()}
        disabled={isRetrying}
        className="h-11 px-6 rounded-[30px] bg-stone-900 hover:bg-stone-800 text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        <RotateCw
          className={cn("w-4 h-4", isRetrying && "animate-spin")}
          aria-hidden="true"
        />
        {isRetrying ? "Retrying..." : "Try again"}
      </button>
    )}
  </div>
);

export { ErrorState };
export default ErrorState;
