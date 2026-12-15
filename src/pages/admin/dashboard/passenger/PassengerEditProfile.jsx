import { useRef, useState } from "react";
import { ChevronDown, ChevronLeft, Eye, EyeOff, Plus } from "lucide-react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import defaultAvatar from "@assets/Frame 260.png";
import { useAuth } from "@/hooks/useAuth";
import LGAPicker from "@/pages/common/LGAPicker.jsx";
import StatePicker from "@/pages/common/StatePicker.jsx";
import { newNotification } from "@/reducers/notificationReducer";
import { PASSENGER_BASE_PATH } from "./navItems";

const NigeriaFlag = () => (
  <span
    className="flex h-3 w-[18px] overflow-hidden rounded-[2px]"
    aria-hidden="true"
  >
    <span className="flex-1 bg-green-700" />
    <span className="flex-1 bg-white" />
    <span className="flex-1 bg-green-700" />
  </span>
);

const inputClass =
  "w-full h-12 px-4 bg-zinc-100 rounded-[10px] text-sm font-normal font-['Poppins'] text-neutral-900 placeholder:text-neutral-500 outline-none focus:ring-1 focus:ring-stone-900";

const labelClass =
  "text-neutral-400 text-xs font-normal font-['Poppins'] leading-4";

const PassengerEditProfile = ({
  backPath = `${PASSENGER_BASE_PATH}/settings`,
}) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const fileInputRef = useRef(null);
  const { user } = useAuth();

  const initialFullName =
    [user?.first_name, user?.last_name].filter(Boolean).join(" ") ||
    "Teju Ifeanyiwa";

  const [avatarPreview, setAvatarPreview] = useState(
    user?.user_picture || defaultAvatar
  );
  const [firstName, setFirstName] = useState(user?.first_name || "John Champion");
  const [lastName, setLastName] = useState(user?.last_name || "John Champion");
  const [email, setEmail] = useState(user?.email || "example@mail.com");
  const [phoneNum, setPhoneNum] = useState(
    (user?.phone_no || user?.phone_number || "813 987 6543").replace(
      /^\+234\s*/,
      ""
    )
  );
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [selectedState, setSelectedState] = useState(user?.state || "");
  const [selectedLGA, setSelectedLGA] = useState(user?.lga || "");
  const [showStatesModal, setShowStatesModal] = useState(false);
  const [showLGAModal, setShowLGAModal] = useState(false);

  const handleAvatarChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setAvatarPreview(URL.createObjectURL(file));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    dispatch(
      newNotification({
        message: "Profile updated",
        extraMessage: "Your profile changes have been saved.",
        type: "success",
      })
    );
    navigate(backPath);
  };

  return (
    <div className="min-h-screen bg-white">
      <main className="mx-auto w-full max-w-[480px] px-5 pt-6 pb-12 flex flex-col gap-6">
        {/* Back Header */}
        <header className="flex items-center gap-3.5">
          <button
            type="button"
            onClick={() => navigate(backPath)}
            aria-label="Back to Settings"
            className="size-10 rounded-[10px] border border-zinc-300 bg-white flex items-center justify-center hover:bg-zinc-50 active:scale-95 transition"
          >
            <ChevronLeft className="size-5 text-zinc-800" />
          </button>
          <h1 className="text-neutral-900 text-base font-semibold font-['Poppins']">
            Edit Profile
          </h1>
        </header>

        {/* Avatar & Name */}
        <section className="flex flex-col items-center gap-3 pt-1">
          <div className="relative">
            <div className="size-20 rounded-full overflow-hidden bg-violet-200 ring-1 ring-black/5">
              <img
                src={avatarPreview}
                alt={initialFullName}
                className="size-full object-cover"
              />
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleAvatarChange}
              className="sr-only"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              aria-label="Change profile photo"
              className="absolute bottom-0 right-0 size-7 rounded-full bg-stone-900 text-white flex items-center justify-center ring-2 ring-white hover:bg-stone-800 transition"
            >
              <Plus className="size-3.5" strokeWidth={2.5} />
            </button>
          </div>
          <p className="text-neutral-900 text-base font-semibold font-['Poppins']">
            {initialFullName}
          </p>
        </section>

        <hr className="border-zinc-100" />

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="passenger-first-name" className={labelClass}>
              First Name
            </label>
            <input
              id="passenger-first-name"
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="John Champion"
              className={inputClass}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="passenger-last-name" className={labelClass}>
              Last Name
            </label>
            <input
              id="passenger-last-name"
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="John Champion"
              className={inputClass}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="passenger-email" className={labelClass}>
              Email
            </label>
            <input
              id="passenger-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@mail.com"
              className={inputClass}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="passenger-phone" className={labelClass}>
              Phone Number
            </label>
            <div className="w-full h-12 flex items-stretch bg-zinc-100 rounded-[10px] overflow-hidden focus-within:ring-1 focus-within:ring-stone-900">
              <div className="flex items-center px-3 bg-zinc-200/80">
                <NigeriaFlag />
              </div>
              <span className="flex items-center pl-3 text-neutral-400 text-sm font-['Poppins']">
                +234
              </span>
              <input
                id="passenger-phone"
                type="tel"
                inputMode="numeric"
                value={phoneNum}
                onChange={(e) => setPhoneNum(e.target.value)}
                placeholder="813 987 6543"
                className="flex-1 min-w-0 px-3 bg-transparent text-sm font-['Poppins'] text-neutral-900 placeholder:text-neutral-400 outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="passenger-password" className={labelClass}>
              Password
            </label>
            <div className="relative">
              <input
                id="passenger-password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter Password"
                className={`${inputClass} pr-11`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-800"
              >
                {showPassword ? (
                  <Eye className="size-4" />
                ) : (
                  <EyeOff className="size-4" />
                )}
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="text-neutral-900 text-xs font-medium font-['Poppins'] leading-4">
              Location
            </span>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setShowStatesModal(true)}
                className="h-12 px-3.5 bg-zinc-100 rounded-[10px] flex items-center justify-between text-sm font-['Poppins'] text-left"
              >
                <span
                  className={
                    selectedState ? "text-neutral-900 truncate" : "text-neutral-400 truncate"
                  }
                >
                  {selectedState || "Select state"}
                </span>
                <ChevronDown className="size-4 text-zinc-500 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => selectedState && setShowLGAModal(true)}
                disabled={!selectedState}
                className="h-12 px-3.5 bg-zinc-100 rounded-[10px] flex items-center justify-between text-sm font-['Poppins'] text-left disabled:opacity-60"
              >
                <span
                  className={
                    selectedLGA ? "text-neutral-900 truncate" : "text-neutral-400 truncate"
                  }
                >
                  {selectedLGA || "Select LGA"}
                </span>
                <ChevronDown className="size-4 text-zinc-500 shrink-0" />
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full h-12 mt-3 rounded-[10px] bg-stone-900 hover:bg-stone-800 text-white text-sm font-medium font-['Poppins'] transition-colors"
          >
            Update Profile
          </button>
        </form>
      </main>

      {showStatesModal && (
        <StatePicker
          updateShowStatesModal={setShowStatesModal}
          selectedState={selectedState}
          setSelectedState={setSelectedState}
          setSelectedLGA={setSelectedLGA}
        />
      )}
      {showLGAModal && (
        <LGAPicker
          updateShowLGAModal={setShowLGAModal}
          selectedState={selectedState}
          selectedLGA={selectedLGA}
          setSelectedLGA={setSelectedLGA}
        />
      )}
    </div>
  );
};

export default PassengerEditProfile;
