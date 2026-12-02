import {
  AlertCircle,
  Banknote,
  ChevronRight,
  Headphones,
  LogOut,
  PencilLine,
  UserCog,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import defaultAvatar from "@assets/message-profile-pic-2.png";
import { newNotification } from "@/reducers/notificationReducer";
import { signout } from "@/utils";
import { BottomNavBar } from "./components/common";
import {
  EVENT_ORGANIZER_BASE_PATH,
  EVENT_ORGANIZER_NAV_ITEMS,
} from "./event-organizers/navItems";

const SETTINGS_ITEMS = [
  {
    key: "settlement",
    label: "Account settlement",
    icon: Banknote,
    to: `${EVENT_ORGANIZER_BASE_PATH}/settings/settlement`,
  },
  { key: "support", label: "Support", icon: Headphones },
  { key: "access", label: "Manage access level", icon: UserCog },
  { key: "about", label: "About", icon: AlertCircle },
];

function EventOrganizerSettings() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user);

  const displayName =
    [user?.first_name, user?.last_name].filter(Boolean).join(" ") ||
    "Teju Ifeanyiwa";
  const displayPhone = user?.phone_number || "+234 812 345 6789";

  const handleItemClick = (label) => {
    dispatch(
      newNotification({
        message: label,
        extraMessage: "This settings section is coming soon.",
        type: "info",
      })
    );
  };

  const handleLogout = () => {
    signout(navigate, dispatch, null, "/admin/signin");
  };

  return (
    <div className="min-h-dvh bg-white flex flex-col">
      <main className="w-full max-w-[440px] mx-auto px-4 pt-6 pb-28 flex-1">
        {/* Page Title */}
        <header>
          <h1 className="text-neutral-900 text-xl font-bold font-poppins leading-6">
            Settings
          </h1>
        </header>

        {/* Profile Header */}
        <section
          aria-label="Account profile"
          className="mt-7 flex items-center justify-between gap-4"
        >
          <div className="flex items-center gap-4 min-w-0">
            <div className="w-16 h-16 rounded-full bg-[#CFC4F6] overflow-hidden shrink-0">
              <img
                src={user?.user_picture || defaultAvatar}
                alt={displayName}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col gap-1 min-w-0">
              <h2 className="text-neutral-900 text-base font-semibold font-poppins leading-6 truncate">
                {displayName}
              </h2>
              <p className="text-neutral-400 text-xs font-normal font-poppins leading-4 truncate">
                {displayPhone}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleItemClick("Edit profile")}
            aria-label="Edit profile"
            className="p-2.5 rounded-lg hover:bg-gray-100 transition shrink-0"
          >
            <PencilLine className="w-5 h-5 text-stone-900" />
          </button>
        </section>

        <hr className="my-7 border-neutral-200" />

        {/* Settings Menu */}
        <nav aria-label="Settings options" className="flex flex-col gap-3">
          {SETTINGS_ITEMS.map(({ key, label, icon: Icon, to }) => (
            <button
              key={key}
              type="button"
              onClick={() => (to ? navigate(to) : handleItemClick(label))}
              className="w-full px-2 py-2.5 rounded-lg flex items-center justify-between gap-3 hover:bg-gray-50 active:bg-gray-100 transition text-left"
            >
              <span className="flex items-center gap-4 min-w-0">
                <Icon className="w-4 h-4 text-neutral-700 opacity-60 shrink-0" />
                <span className="text-stone-900 text-sm font-normal font-poppins leading-4 truncate">
                  {label}
                </span>
              </span>
              <ChevronRight className="w-4 h-4 text-neutral-700 opacity-60 shrink-0" />
            </button>
          ))}

          <button
            type="button"
            onClick={handleLogout}
            className="w-full px-2 py-2.5 rounded-lg flex items-center gap-4 hover:bg-red-50/70 transition text-left mt-1"
          >
            <LogOut className="w-4 h-4 text-red-600 shrink-0" />
            <span className="text-stone-900 text-sm font-normal font-poppins leading-4">
              Logout
            </span>
          </button>
        </nav>
      </main>

      <BottomNavBar items={EVENT_ORGANIZER_NAV_ITEMS} />
    </div>
  );
}

export default EventOrganizerSettings;
