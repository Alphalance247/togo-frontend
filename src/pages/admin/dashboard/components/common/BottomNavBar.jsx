import { NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";

/**
 * Mobile bottom navigation bar.
 *
 * @param {{ label: string, to: string, icon: import("react").ElementType, end?: boolean }[]} items
 *   `end` makes the item active only on an exact path match (use it for "Home"-style index routes).
 */
const BottomNavBar = ({ items, className }) => {
  return (
    <nav
      aria-label="Primary"
      className={cn(
        "fixed bottom-0 inset-x-0 z-40 mx-auto w-full max-w-[480px] bg-white border-t border-zinc-100",
        "px-4 pt-3 pb-[calc(1.5rem+env(safe-area-inset-bottom))]",
        className
      )}
    >
      <ul className="flex items-center justify-between">
        {items.map(({ label, to, icon: Icon, end }) => (
          <li key={to} className="flex-1">
            <NavLink
              to={to}
              end={end}
              className={({ isActive }) =>
                cn(
                  "flex flex-col items-center gap-1 px-0.5 py-1 leading-4 font-['Poppins'] transition-colors",
                  isActive
                    ? "text-stone-900 font-medium"
                    : "text-zinc-400 font-normal hover:text-zinc-600"
                )
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    aria-hidden="true"
                    className="size-6"
                    strokeWidth={isActive ? 2 : 1.5}
                  />
                  <span className="text-xs xs:text-[0.65rem]">{label}</span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default BottomNavBar;
