import { useState } from "react";
import {
  ArrowRight,
  Banknote,
  ChevronRight,
  Clock,
  CreditCard,
  Info,
  LogOut,
  PencilLine,
  Star,
  Tag,
} from "lucide-react";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import defaultAvatar from "@assets/Frame 260.png";
import { ConfirmModal } from "@/components/ui/confirm-modal";
import { useAuth } from "@/hooks/useAuth";
import { newNotification } from "@/reducers/notificationReducer";
import { BottomNavBar } from "@/pages/admin/dashboard/components/common";
import { PASSENGER_BASE_PATH, PASSENGER_NAV_ITEMS } from "./navItems";

const SETTINGS_MENU_ITEMS = [
  {
    label: "Payment Method",
    icon: Banknote,
    to: `${PASSENGER_BASE_PATH}/settings/payment`,
  },
  {
    label: "Promotion",
    icon: Tag,
    to: `${PASSENGER_BASE_PATH}/settings/promotion`,
  },
  {
    label: "Trips",
    icon: Clock,
    to: `${PASSENGER_BASE_PATH}/settings/trips`,
  },
  {
    label: "Support",
    icon: CreditCard,
    to: `${PASSENGER_BASE_PATH}/settings/support`,
  },
  {
    label: "About",
    icon: Info,
    to: `${PASSENGER_BASE_PATH}/settings/about`,
  },
];

const PassengerSettings = ({ navItems = PASSENGER_NAV_ITEMS }) => {
  const dispatch = useDispatch();
  const { user, logout } = useAuth();
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const fullName =
    [user?.first_name, user?.last_name].filter(Boolean).join(" ") ||
    "Teju Ifeanyiwa";
  const phoneNumber = user?.phone_no || user?.phone_number || "+234 812 345 6789";
  const avatarSrc = user?.user_picture || defaultAvatar;

  const handleLogout = async () => {
    await logout();
    dispatch(
      newNotification({
        message: "Logged out!",
        extraMessage: "See you soon.",
        type: "success",
      })
    );
  };

  return (
    <div className="min-h-screen bg-white">
      <main className="mx-auto w-full max-w-[480px] px-5 pt-6 pb-36 flex flex-col gap-6">
        <header>
          <h1 className="text-neutral-900 text-xl font-bold font-['Poppins'] leading-6">
            Settings
          </h1>
        </header>

        {/* Rating & Switch Account Banner */}
        <div className="flex items-center justify-between rounded-[14px] bg-[#F2FAEC] px-4 py-3.5">
          <div className="inline-flex items-center gap-1.5">
            <Star
              aria-hidden="true"
              className="size-4 fill-yellow-400 text-yellow-400"
            />
            <span className="text-xs font-medium font-['Poppins'] text-neutral-900">
              4.5
            </span>
          </div>

          <button
            type="button"
            onClick={() => setShowLogoutModal(true)}
            className="inline-flex items-center gap-1.5 text-xs font-medium font-['Poppins'] text-neutral-900 hover:opacity-75 transition-opacity"
          >
            <span>Switch Account</span>
            <ArrowRight aria-hidden="true" className="size-3.5" />
          </button>
        </div>

        {/* Profile Summary Row */}
        <section className="flex items-center justify-between gap-3 pt-1">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="size-16 shrink-0 rounded-full overflow-hidden bg-violet-200 ring-1 ring-black/5">
              <img
                src={avatarSrc}
                alt={fullName}
                className="size-full object-cover"
              />
            </div>
            <div className="flex flex-col gap-1 min-w-0">
              <h2 className="text-neutral-900 text-base font-bold font-['Poppins'] leading-5 truncate">
                {fullName}
              </h2>
              <p className="text-neutral-400 text-xs font-normal font-['Poppins'] leading-4 truncate">
                {phoneNumber}
              </p>
            </div>
          </div>

          <Link
            to={`${PASSENGER_BASE_PATH}/settings/edit-profile`}
            aria-label="Edit profile"
            className="size-10 shrink-0 rounded-full flex items-center justify-center text-stone-800 hover:bg-zinc-100 transition-colors"
          >
            <PencilLine className="size-5" strokeWidth={1.75} />
          </Link>
        </section>

        <hr className="border-zinc-100" />

        {/* Menu List */}
        <nav aria-label="Settings menu" className="flex flex-col">
          {SETTINGS_MENU_ITEMS.map(({ label, icon: Icon, to }) => (
            <Link
              key={label}
              to={to}
              className="flex items-center justify-between py-4 text-neutral-900 hover:bg-zinc-50 rounded-[10px] px-1 -mx-1 transition-colors"
            >
              <span className="inline-flex items-center gap-4">
                <Icon
                  aria-hidden="true"
                  className="size-5 text-zinc-400"
                  strokeWidth={1.6}
                />
                <span className="text-sm font-normal font-['Poppins'] text-neutral-900">
                  {label}
                </span>
              </span>
              <ChevronRight
                aria-hidden="true"
                className="size-4 text-zinc-400"
              />
            </Link>
          ))}

          <button
            type="button"
            onClick={() => setShowLogoutModal(true)}
            className="flex items-center gap-4 py-4 text-left hover:bg-red-50/60 rounded-[10px] px-1 -mx-1 transition-colors"
          >
            <LogOut
              aria-hidden="true"
              className="size-5 text-red-500"
              strokeWidth={1.75}
            />
            <span className="text-sm font-normal font-['Poppins'] text-neutral-900">
              Logout
            </span>
          </button>
        </nav>
      </main>

      <BottomNavBar items={navItems} />

      <ConfirmModal
        open={showLogoutModal}
        onOpenChange={setShowLogoutModal}
        title="Log out?"
        description="Are you sure you want to log out of your account?"
        confirmLabel="Logout"
        loadingLabel="Logging out..."
        onConfirm={handleLogout}
      />
    </div>
  );
};

export default PassengerSettings;
