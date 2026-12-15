import { Link } from "react-router-dom";

// Header, account-type switch and 2-step progress (Sign up → OTP) shared by
// the Event Organiser, Tour Guide, and Passenger sign-up flows.
const OPTIONS = [
  {
    key: "event-organizer",
    label: "Event Organiser",
    to: "/signup/event-organizer",
  },
  { key: "tour-guide", label: "Tour Guide", to: "/signup/tour-guide" },
  { key: "passenger", label: "Explorer", to: "/signup/v1/passenger" },
];

const OrganizerGuideToggle = ({ active, step = 1 }) => {
  return (
    <div className="flex flex-col justify-center items-center mt-[1.5rem] mb-[1.5rem] w-full">
      <div className="text-neutral-900 text-xl font-bold font-['Poppins'] leading-normal xs:text-[1.05rem]">
        Create an Account
      </div>
      <div className="mt-2 w-[90%] max-w-[360px] h-9 p-0.5 flex items-center bg-zinc-100 rounded-[40px]">
        {OPTIONS.map((option) => {
          const isActive = option.key === active;
          return (
            <Link
              key={option.key}
              to={option.to}
              className={`${
                isActive
                  ? "bg-stone-900 text-zinc-100"
                  : "bg-zinc-100 text-stone-900"
              } flex-1 h-full px-2 flex justify-center items-center rounded-[20px] text-[0.75rem] whitespace-nowrap font-normal font-['Poppins'] xs:text-[0.65rem] transition-colors`}
            >
              {option.label}
            </Link>
          );
        })}
      </div>

      {active === "passenger" && (
        <p className="mt-2.5 px-4 text-center text-neutral-500 text-xs font-normal font-['Poppins'] max-w-[360px]">
          Book rides, attend events, and explore tours — all with one account.
        </p>
      )}

      <div className="flex items-center w-[90%] max-w-[640px] mt-4">
        <div className="w-1.5 h-1.5 bg-stone-900 rounded-full" />
        <div className="flex-1 h-0.5 bg-stone-900" />
        <div className="w-1.5 h-1.5 bg-stone-900 rounded-full" />
        <div
          className={`flex-1 h-0.5 ${step >= 2 ? "bg-stone-900" : "bg-zinc-300"}`}
        />
        <div
          className={`w-1.5 h-1.5 rounded-full ${step >= 2 ? "bg-stone-900" : "bg-zinc-300"}`}
        />
      </div>
    </div>
  );
};

export default OrganizerGuideToggle;
