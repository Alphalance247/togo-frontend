import { useState } from "react";
import { FaRegEyeSlash } from "react-icons/fa";
import { IoEyeOutline } from "react-icons/io5";
import { FaArrowRightLong } from "react-icons/fa6";
import { Link, useNavigate } from "react-router-dom";
import Upload from "../../../assets/gallery-import.png";
import arrowDown from "../../../assets/rider-arrow-down.png";
import { isValidEmail, isValidPassword } from "../../utils.js";
import StatePicker from "../common/StatePicker.jsx";
import LGAPicker from "../common/LGAPicker.jsx";
import OrganizerGuideToggle from "./OrganizerGuideToggle.jsx";

const inputClass =
  "input-email w-full p-3 bg-zinc-100 rounded-[10px] justify-start items-center gap-2.5 inline-flex outline-none";
const labelClass =
  "text-neutral-900 text-sm font-normal font-['Poppins'] leading-none";
const fieldClass =
  "w-[90%] mx-auto flex-col justify-center items-start gap-2 flex";
const pickerInputClass =
  "w-full cursor-pointer h-10 p-3 bg-zinc-100 rounded-[10px] outline-none placeholder:text-sm";

// Local Nigerian number, e.g. "813 987 6543" or "0813 987 6543".
const isValidLocalPhone = (value) => /^0?\d{10}$/.test(value.replace(/[\s-]/g, ""));

const ErrorText = ({ message }) =>
  message ? (
    <div className="text-red-500 text-sm font-normal font-['Poppins'] leading-none">
      {message}
    </div>
  ) : null;

const NigeriaFlag = () => (
  <span className="flex h-3 w-[18px] overflow-hidden rounded-[2px]" aria-hidden="true">
    <span className="flex-1 bg-green-700" />
    <span className="flex-1 bg-white" />
    <span className="flex-1 bg-green-700" />
  </span>
);

const PasswordInput = ({ label, value, onChange, error }) => {
  const [visible, setVisible] = useState(false);
  return (
    <div className={fieldClass}>
      <label className={labelClass}>{label}</label>
      <div className="relative w-full">
        <input
          type={visible ? "text" : "password"}
          value={value}
          onChange={({ target }) => onChange(target.value)}
          placeholder="Enter Password"
          className={inputClass}
        />
        <button
          type="button"
          aria-label={visible ? "Hide password" : "Show password"}
          className="absolute top-1/2 right-3 transform -translate-y-1/2"
          onClick={() => setVisible((prev) => !prev)}
        >
          {visible ? <IoEyeOutline /> : <FaRegEyeSlash />}
        </button>
      </div>
      <ErrorText message={error} />
    </div>
  );
};

/**
 * Single-step sign-up form used by Event Organisers and Tour Guides.
 * No backend call yet: on successful validation it moves straight to the
 * role-specific OTP verification page.
 */
const OrganizerGuideSignupForm = ({
  role,
  profileLabel,
  submitLabel,
  verificationPath,
}) => {
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNum, setPhoneNum] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [selectedLGA, setSelectedLGA] = useState("");
  const [showStatesModal, setShowStatesModal] = useState(false);
  const [showLGAModal, setShowLGAModal] = useState(false);
  const [profilePic, setProfilePic] = useState(null);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = {};
    if (!firstName.trim()) validationErrors.firstName = "First name is required";
    if (!lastName.trim()) validationErrors.lastName = "Last name is required";
    if (!email) {
      validationErrors.email = "Email is required";
    } else if (!isValidEmail(email)) {
      validationErrors.email = "Invalid email format";
    }
    if (!phoneNum) {
      validationErrors.phoneNum = "Phone number is required";
    } else if (!isValidLocalPhone(phoneNum)) {
      validationErrors.phoneNum = "Invalid phone number";
    }
    if (!selectedState || !selectedLGA) {
      validationErrors.location = "State and LGA are required";
    }
    if (!profilePic) validationErrors.profilePic = "Please add a profile picture";
    if (!password) {
      validationErrors.password = "Password is required";
    } else if (!isValidPassword(password)) {
      validationErrors.password =
        "Password must contain a capital letter, a small letter, a digit, and a special character";
    }
    if (!confirmPassword) {
      validationErrors.confirmPassword = "Confirm Password is required";
    } else if (confirmPassword !== password) {
      validationErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(validationErrors);
    if (Object.keys(validationErrors).length !== 0) return;

    // TODO: call the sign-up endpoint for this role once the backend is ready.
    navigate(verificationPath, { state: { email } });
  };

  return (
    <div className="box-border">
      <OrganizerGuideToggle active={role} step={1} />

      <div className="flex justify-center items-center">
        <form
          noValidate
          onSubmit={handleSubmit}
          className="max-w-[640px] w-full mb-8 flex-col item-center gap-4 inline-flex"
        >
          <div className={fieldClass}>
            <label className={labelClass}>First Name</label>
            <input
              value={firstName}
              onChange={({ target }) => setFirstName(target.value)}
              className={inputClass}
              placeholder="John Champion"
            />
            <ErrorText message={errors.firstName} />
          </div>

          <div className={fieldClass}>
            <label className={labelClass}>Last Name</label>
            <input
              value={lastName}
              onChange={({ target }) => setLastName(target.value)}
              className={inputClass}
              placeholder="John Champion"
            />
            <ErrorText message={errors.lastName} />
          </div>

          <div className={fieldClass}>
            <label className={labelClass}>Email</label>
            <input
              value={email}
              type="email"
              onChange={({ target }) => setEmail(target.value)}
              className={inputClass}
              placeholder="example@mail.com"
            />
            <ErrorText message={errors.email} />
          </div>

          <div className={fieldClass}>
            <label className={labelClass}>Phone Number</label>
            <div className="w-full flex items-stretch bg-zinc-100 rounded-[10px] overflow-hidden">
              <div className="flex items-center px-3 bg-zinc-200">
                <NigeriaFlag />
              </div>
              <span className="flex items-center pl-3 text-zinc-400 text-base">+234</span>
              <input
                type="tel"
                inputMode="numeric"
                value={phoneNum}
                onChange={({ target }) => setPhoneNum(target.value)}
                className="flex-1 min-w-0 p-3 bg-zinc-100 outline-none"
                placeholder="813 987 6543"
              />
            </div>
            <ErrorText message={errors.phoneNum} />
          </div>

          <div className={fieldClass}>
            <label className={labelClass}>Location</label>
            <div className="flex justify-between items-center gap-[1.2rem] w-full">
              <div
                onClick={() => setShowStatesModal(true)}
                className="inputwrapper relative"
              >
                <input
                  type="text"
                  className={pickerInputClass}
                  value={selectedState}
                  placeholder="Select state"
                  readOnly
                />
                <img
                  className="absolute right-2 top-1/3 h-4 w-4"
                  src={arrowDown}
                  alt=""
                />
              </div>
              <FaArrowRightLong className="w-6 h-6 text-zinc-300 shrink-0" />
              <div
                onClick={() => selectedState && setShowLGAModal(true)}
                className="inputwrapper relative"
              >
                <input
                  type="text"
                  className={pickerInputClass}
                  value={selectedLGA}
                  placeholder="Select LGA"
                  readOnly
                />
                <img
                  className="absolute right-2 top-1/3 h-4 w-4"
                  src={arrowDown}
                  alt=""
                />
              </div>
            </div>
            <ErrorText message={errors.location} />
          </div>

          <div className={fieldClass}>
            <label className={labelClass}>{profileLabel}</label>
            <input
              type="file"
              id={`${role}-profile-pic`}
              className="hidden"
              accept="image/*"
              onChange={(e) => setProfilePic(e.target.files[0] ?? null)}
            />
            <label
              htmlFor={`${role}-profile-pic`}
              className="w-full h-24 p-3 bg-zinc-100 rounded-[10px] justify-center items-center inline-flex cursor-pointer"
            >
              <img src={Upload} alt={`Upload ${profileLabel}`} />
            </label>
            {profilePic && (
              <div className={labelClass}>File Name: {profilePic.name}</div>
            )}
            <ErrorText message={errors.profilePic} />
          </div>

          <PasswordInput
            label="Password"
            value={password}
            onChange={setPassword}
            error={errors.password}
          />
          <PasswordInput
            label="Confirm Password"
            value={confirmPassword}
            onChange={setConfirmPassword}
            error={errors.confirmPassword}
          />

          <div className={fieldClass}>
            <button
              type="submit"
              className="w-full mt-[1rem] px-4 py-3 bg-stone-900 rounded-[10px] text-white text-base font-medium font-['Poppins'] leading-normal"
            >
              {submitLabel}
            </button>
          </div>
        </form>
      </div>

      <div className="flex items-center justify-center my-3 -mt-4">
        <p className="typo">
          Have an account?{" "}
          <Link to="/signin" className="text-black font-bold underline">
            Sign in
          </Link>
        </p>
      </div>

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

export default OrganizerGuideSignupForm;
