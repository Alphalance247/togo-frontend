import { useState } from "react";
import { FaRegEyeSlash } from "react-icons/fa";
import { IoEyeOutline } from "react-icons/io5";
import { FaArrowRightLong } from "react-icons/fa6";
import { IoIosArrowBack } from "react-icons/io";
import Upload from "../../../assets/gallery-import.png";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { newNotification } from "../../reducers/notificationReducer.js";
import {
  isValidEmail,
  isValidPassword,
  isValidPhoneNumber,
  isValidSeatCapactity,
} from "../../utils.js";
import {
  riderSignup,
  validateReferralCode,
} from "../../services/authentication.js";
import TimePicker from "../../components/TimePicker.jsx";
import arrowDown from "../../../assets/rider-arrow-down.png";
import { toggleLoader } from "../../reducers/loaderReducer.js";
import { trackEvent } from "../../metaPixel.js";
import StatePicker from "../common/StatePicker.jsx";
import LGAPicker from "../common/LGAPicker.jsx";

const Rider = () => {
  const navigate = useNavigate();

  const [selectedState, setSelectedState] = useState('')
  const [showStatesModal, setShowStatesModal] = useState(false);

  const [selectedLGA, setSelectedLGA] = useState('')
  const [showLGAModal, setShowLGAModal] = useState(false);

  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phoneNum, setPhoneNum] = useState("");
  const [profilePic, setProfilePic] = useState(null);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [routeFrom, setRouteFrom] = useState("");
  const [routeTo, setRouteTo] = useState("");
  const [busStop, setBusStop] = useState("");
  const [vehiclePicture, setVehiclePicture] = useState(null);
  const [driverLicense, setDriverLicense] = useState(null);
  const [vehicleType, setVehicleType] = useState("");
  const [vehicleBrand, setVehicleBrand] = useState("");
  const [vehiclePlate, setVehiclePlate] = useState("");
  const [seatCapacity, setSeatCapacity] = useState("");
  // const [startTime, setStartTime] = useState("");
  // const [endTime, setEndTime] = useState("");
  const [showConfirmPassword, setConfirmShowPassword] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isClickedDays, setIsClickedDays] = useState({
    0: false,
    1: false,
    2: false,
    3: false,
    4: false,
    5: false,
    6: false,
    allDaysToggled: false,
  });
  const [schedule, setSchedule] = useState([]);
  // const [clickedDays, setClickedDays] = useState([]);

  const [showModal, setShowModal] = useState(false);
  const [startTime, setStartTime] = useState("09:00 AM");
  const [endTime, setEndTime] = useState("04:00 PM");

  const updateShowModal = (value) => {
    setShowModal(value);
  };

  const updateShowStatesModal = (value) => {
    setShowStatesModal(value);
  };

  const updateShowLGAModal = (value) => {
    setShowLGAModal(value);
  };

  const [pickerValue, setPickerValue] = useState({
    hour: "09",
    minute: "00",
    format: "AM",
  });

  const [clickedTimeValue, setClickedTimeValue] = useState("");
  const [referralCode, setReferralCode] = useState("");
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState({ referralCode: "" });
  const dispatch = useDispatch();

  const handleSaveTime = () => {
    updateShowModal(false);
    const timeString = `${pickerValue.hour}:${pickerValue.minute} ${pickerValue.format}`;
    if (clickedTimeValue === "startTime") setStartTime(timeString);
    if (clickedTimeValue === "endTime") setEndTime(timeString);
  };

  const handlePickTime = (timeString, clickedTimeString) => {
    // console.log(timeString)
    // const [time, format] = timeString.split(" ");
    // const [hour, minute] = time.split(":");

    // // Convert hour to padded format if it's less than 10
    // const paddedHour = hour.padStart(2, "0");
    // const paddedMinute = minute.padStart(2, "0");

    // // Store them in an object
    // const timeObject = {
    //   hour: paddedHour,
    //   minute: paddedMinute,
    //   format: format,
    // };

    // Set the time object to the picker value
    // setPickerValue(timeObject);
    setClickedTimeValue(clickedTimeString);
    setShowModal(true);
  };

  const handleAllDaysClick = () => {
    const isToggled = !isClickedDays.allDaysToggled;
    const scheduleArray = [];

    for (const key in isClickedDays) {
      if (isClickedDays[key]) {
        if (key !== "allDaysToggled") scheduleArray.push(parseInt(key));
      }
    }
    setIsClickedDays({
      ...isClickedDays,
      allDaysToggled: isToggled,
    });
    if (isToggled) {
      setSchedule([0, 1, 2, 3, 4, 5, 6]);
    } else {
      scheduleArray.sort((a, b) => a - b);
      setSchedule(scheduleArray);
    }
  };

  const handleProfilePicChange = (event) => {
    const file = event.target.files[0];
    setProfilePic(file);
  };

  const handleVehiclePictureChange = (event) => {
    const file = event.target.files[0];
    setVehiclePicture(file);
  };

  const handleDriverLicenseChange = (event) => {
    const file = event.target.files[0];
    setDriverLicense(file);
  };

  const handleChooseFile = () => {
    document.getElementById("fileInput").click();
  };

  const handleChooseFile2 = () => {
    document.getElementById("fileInput2").click();
  };

  const handleChooseProfilePic = () => {
    document.getElementById("fileInput3").click();
  };

  const handleIsClickedDays = (id) => {
    if (isClickedDays.allDaysToggled) {
      return;
    }
    const updatedClickedDays = {
      ...isClickedDays,
      [id]: !isClickedDays[id],
      allDaysToggled: false,
    };
    setIsClickedDays(updatedClickedDays);

    const scheduleArray = [];

    for (const key in updatedClickedDays) {
      if (updatedClickedDays[key]) {
        if (key !== "allDaysToggled") scheduleArray.push(parseInt(key));
      }
    }

    scheduleArray.sort((a, b) => a - b);
    setSchedule(scheduleArray);
  };

  const [step, setStep] = useState(1);

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
  };

  const handleConfirmPasswordChange = (e) => {
    setConfirmPassword(e.target.value);
  };

  const togglePasswordVisibility = (e) => {
    e.preventDefault();
    setShowPassword((prevShowPassword) => !prevShowPassword);
  };

  const toggleShowPasswordVisibility = (e) => {
    e.preventDefault();
    setConfirmShowPassword((prevShowPassword) => !prevShowPassword);
  };

  const validateFirstPageFields = async () => {
    const validationErrors = {};
    if (!firstName) {
      validationErrors.firstName = "First name is required";
    }
    if (!lastName) {
      validationErrors.lastName = "Last name is required";
    }
    if (!email) {
      validationErrors.email = "Email is required";
    } else if (!isValidEmail(email)) {
      validationErrors.email = "Invalid email format";
    }
    if (!phoneNum) {
      validationErrors.phoneNum = "Phone number is required";
    } else if (!isValidPhoneNumber(phoneNum)) {
      validationErrors.phoneNum = "Invalid phone number";
    }
    if (!selectedState || !selectedLGA) {
      validationErrors.location = "State and LGA are required";
    } 
    if (!profilePic) {
      validationErrors.profilePic = "Please add a profile picture";
    }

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

    if (Object.keys(validationErrors).length !== 0) {
      return;
    }

    setErrors({});
    setStep(2);
  };

  const validateSecondPageFields = () => {
    const validationErrors = {};

    if (!routeFrom) {
      validationErrors.routeFrom = "Route from is required";
    }
    if (!routeTo) {
      validationErrors.routeTo = "Route to is required";
    }
    if (!busStop) {
      validationErrors.busStop = "Bus stop is required";
    }
    if (!vehiclePicture) {
      validationErrors.vehiclePicture = "Please add a vehicle picture";
    }
    if (!driverLicense) {
      validationErrors.driverLicense = "Please add a driver license picture";
    }

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length !== 0) {
      return;
    }

    setErrors({});
    setStep(3);
  };

  const handleSignup = async () => {
    try {
      dispatch(toggleLoader(true));
      // Create a form with all the neccessary fields
      const formData = new FormData();
      formData.append("email", email);
      formData.append("password", password);
      formData.append("first_name", firstName);
      formData.append("last_name", lastName);
      formData.append("phone_no", phoneNum);
      formData.append("state", selectedState);
      formData.append("lga", selectedLGA);
      formData.append("user_picture", profilePic);
      formData.append("type", vehicleType);
      formData.append("brand", vehicleBrand);
      formData.append("seat_cap", seatCapacity);
      formData.append("route_from", routeFrom);
      formData.append("car_pic", vehiclePicture);
      formData.append("licence", driverLicense);
      formData.append("route_to", routeTo);
      formData.append("bus_stop", busStop);
      formData.append("plate_no", vehiclePlate);
      if (referralCode) formData.append("referral_code", referralCode);
      formData.append(
        "schedule",
        JSON.stringify({
          days: schedule,
          start_time: startTime,
          end_time: endTime,
        })
      );

      const response = await riderSignup(formData);

      const userId = response.data?.user_id;

      if (response.status === 201) {
        dispatch(toggleLoader(false));
        dispatch(
          newNotification({
            message: "Registration Success!",
            extraMessage: "",
            type: "success",
          })
        );
        navigate(`/signup/rider/verification/${userId}`);
        trackEvent("ButtonClick", { buttonName: "Rider Signup" });
      } else {
        // Request was successful but registration failed for some reason
        // setNotification({ message: 'Registration failed', type: 'error' });
      }
    } catch (error) {
      dispatch(toggleLoader(false));
      if (error.response) {
        console.log(error.response);
        if (error.response.data?.phone_no)
          dispatch(
            newNotification({
              message: "Phone number already exists.",
              extraMessage: "Please try again or send report",
              type: "error",
            })
          );
        else if (error.response.data?.email)
          dispatch(
            newNotification({
              message: "Email already exists.",
              extraMessage: "Please try again or send report",
              type: "error",
            })
          );
        else
          dispatch(
            newNotification({
              message: "Something went wrong!",
              extraMessage: "Please try again or send report",
              type: "error",
            })
          );
        console.error("Error response data:", error.response.data);
      } else if (error.request) {
        if (error.message === "Network Error") {
          dispatch(
            newNotification({
              message: "Network error!",
              extraMessage: "Please Check your internet connection",
              type: "warning",
            })
          );
          console.error(
            "Network Error: Please check your internet connection."
          );
        } else {
          console.error("Request made but no response received:", error);
          dispatch(
            newNotification({
              message: "Something went wrong!",
              extraMessage: "Please try again or send report",
              type: "error",
            })
          );
        }
      } else {
        // Something happened in setting up the request that triggered an Error
        console.error("Error setting up the request:", error.message);
        dispatch(
          newNotification({
            message: "Something went wrong!",
            extraMessage: "Please try again or send report",
            type: "error",
          })
        );
      }
      // setNotification({ message: 'Something went wrong', type: 'error' });
    }
  };

  const validateLastPageFields = () => {
    const validationErrors = {};

    if (!vehicleType) {
      validationErrors.vehicleType = "Vehicle type is required";
    }
    if (!vehicleBrand) {
      validationErrors.vehicleBrand = "Vehicle brand is required";
    }
    if (!vehiclePlate) {
      validationErrors.vehiclePlate = "Vehicle plate number is required";
    }
    if (!seatCapacity) {
      validationErrors.seatCapacity = "Seat capacity is required";
    } else if (!isValidSeatCapactity(seatCapacity)) {
      validationErrors.seatCapacity = "Enter A valid number";
    }
    if (schedule.length === 0) {
      validationErrors.schedule = "Schedule is required";
    }
    if (!startTime) {
      validationErrors.startTime = "start time is required";
    }
    if (!endTime) {
      validationErrors.endTime = "End time is required";
    }

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length !== 0) {
      return;
    }

    setErrors({});
    handleSignup();
  };

  const firstPageButtonMargin = (errorLength) => {
    const initialStyle = "flex items-center justify-center ";
    if (errorLength === 6 || errorLength === 7) {
      return initialStyle + "mt-[0.5rem] mb-3";
    } else if (errorLength === 5) {
      return initialStyle + "mt-[0.5rem] mb-3";
    } else if (errorLength === 4) {
      return initialStyle + "mt-[0.5rem] mb-3";
    } else if (errorLength === 3 || errorLength === 2) {
      return initialStyle + "mt-[0.5rem] mb-3";
    } else if (errorLength === 1) {
      return initialStyle + "mt-[0.5rem] mb-3";
    } else if (errorLength === 0) {
      return initialStyle + "mt-[0.5rem]";
    }
  };

  const hanldeValidateReferralCode = async (target) => {
    setReferralCode(target.value);
    if (referralCode) {
      try {
        const response = await validateReferralCode({
          referral_code: target.value,
        });
        if (response.status === 200) {
          console.log(response.data);
          setSuccess((prevSuccess) => {
            return { ...prevSuccess, referralCode: "Valid referral code!" };
          });
          setErrors((previousErrors) => {
            return { ...previousErrors, referralCode: "" };
          });
        }
      } catch (error) {
        console.error("error: ", error);
        if (error.response) {
          setErrors((previousErrors) => {
            return {
              ...previousErrors,
              referralCode: error.response.data.error,
            };
          });

          setSuccess((prevSuccess) => {
            return { ...prevSuccess, referralCode: "" };
          });
        }
      }
    }
  };

  return (
    <>
      {step === 1 && (
        <div className="box-border">
          <div className="flex flex-col justify-center items-center mt-[1.5rem] mb-[1.5rem] ">
            <div className="text-neutral-900 text-xl font-bold font-['Poppins'] leading-normal xs:text-[1.05rem]">
              Create an Account{" "}
            </div>
            <div className="w-40 h-8 flex justify-between bg-zinc-100 rounded-[40px]  xs:w-[7rem]">
              <div className="bg-stone-900 w-[50%] flex justify-center items-center rounded-[20px]">
                <Link
                  to="/signup/rider"
                  className=" text-zinc-100 text-[0.8rem] font-normal font-['Poppins'] xs:text-[0.7rem]"
                >
                  Rider
                </Link>
              </div>
              <div className="bg-zinc-100 w-[50%] flex justify-center items-center rounded-[20px] ">
                <Link
                  to="/signup/passenger"
                  className=" text-stone-900 text-[0.8rem] font-normal font-['Poppins] xs:text-[0.7rem]"
                >
                  Passenger
                </Link>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center w-[90%] mx-auto mb-[1rem]">
            <div className="w-1.5 h-1.5 bg-stone-900 rounded-full" />
            <div className="w-[6.6rem] h-0.5 bg-stone-900" />
            <div className="w-1.5 h-1.5 bg-stone-900 rounded-full" />
            <div className="w-[6.6rem] h-0.5 bg-zinc-300" />
            <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full" />
            <div className="w-[6.6rem] h-0.5 bg-zinc-300" />
            <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full" />
          </div>

          <div className="flex justify-center items-center">
            <form className="max-w-[640px] w-full  mt-4 mb-8 flex-col item-center gap-4 inline-flex">
              <div className="w-[90%] mx-auto flex-col justify-center items-start gap-2 flex">
                <label className="text-neutral-900 text-sm font-normal font-['Poppins'] leading-none">
                  First Name
                </label>
                <input
                  className="input-email outline-none w-[100%]  p-3 bg-zinc-100 rounded-[10px] justify-start items-center gap-2.5 inline-flex"
                  placeholder="John Champion"
                  value={firstName}
                  onChange={({ target }) => {
                    setFirstName(target.value);
                  }}
                />
                {errors.firstName && (
                  <div className="text-red-500 text-sm font-normal font-['Poppins'] leading-none">
                    {errors.firstName}
                  </div>
                )}
              </div>

              <div className="w-[90%] mx-auto flex-col justify-center items-start gap-2 flex">
                <label className="text-neutral-900 text-sm font-normal font-['Poppins'] leading-none">
                  Last Name
                </label>
                <input
                  value={lastName}
                  onChange={({ target }) => {
                    setLastName(target.value);
                  }}
                  className="input-email w-full outline-none p-3 bg-zinc-100 rounded-[10px] justify-start items-center gap-2.5 inline-flex"
                  placeholder="John Champion"
                />
                {errors.lastName && (
                  <div className="text-red-500 text-sm font-normal font-['Poppins'] leading-none">
                    {errors.lastName}
                  </div>
                )}
              </div>
              <div className="w-[90%] mx-auto flex-col justify-center items-start gap-2 flex">
                <label className="text-neutral-900 text-sm font-normal font-['Poppins'] leading-none">
                  Email
                </label>
                <input
                  value={email}
                  type="email"
                  onChange={({ target }) => {
                    setEmail(target.value);
                  }}
                  className="input-email w-full outline-none p-3 bg-zinc-100 rounded-[10px] justify-start items-center gap-2.5 inline-flex"
                  placeholder="example@mail.com"
                />
                {errors.email && (
                  <div className="text-red-500 text-sm font-normal font-['Poppins'] leading-none">
                    {errors.email}
                  </div>
                )}
              </div>
              <div className="w-[90%] mx-auto flex-col justify-center items-start gap-2 flex">
                <label className="text-neutral-900 text-sm font-normal font-['Poppins'] leading-none">
                  Phone Number
                </label>

                <input
                  type="text"
                  value={phoneNum}
                  onChange={({ target }) => {
                    setPhoneNum(target.value);
                  }}
                  className="input-email no-spinner w-[100%] p-3 bg-zinc-100 rounded-[10px] justify-start items-center gap-2.5 inline-flex outline-none"
                  placeholder="+234 813 987 6543"
                  pattern="\+234\s\d{3}\s\d{4}\s\d{4}"
                />
                {errors.phoneNum && (
                  <div className="text-red-500 text-sm font-normal font-['Poppins'] leading-none">
                    {errors.phoneNum}
                  </div>
                )}
              </div>

              <div  className="w-[90%] mx-auto flex-col justify-center items-start gap-2 flex">
                <label className="text-neutral-900 text-sm font-normal font-['Poppins'] leading-none">
                  Location
                </label>
                <div className="flex justify-between items-center gap-[1.2rem] w-full">
                  <div
                   onClick={() => setShowStatesModal(true)}
                    className="inputwrapper relative"
                  >
                    <input
                      id="demoTextBox"
                      type="text"
                      className="w-[100%] cursor-pointer h-10 p-3 bg-zinc-100 rounded-[10px] justify-start items-center gap-2.5 inline-flex outline-none placeholder:text-sm"
                      value={selectedState}
                      placeholder="Select state"
                      readOnly={true}
                    />
                    <img
                      className="absolute right-2 top-1/3 h-4 w-4 text-zinc-300"
                      src={arrowDown}
                      alt=""
                    />
                  </div>
                  <FaArrowRightLong className="w-6 h-6 text-zinc-300" />
                  <div
                    onClick={() => selectedState && setShowLGAModal(true)}
                    className="inputwrapper relative"
                  >
                    <input
                      // id="demoTextBox"
                      type="text"
                      className="w-[100%] cursor-pointer h-10 p-3 bg-zinc-100 rounded-[10px] justify-start items-center gap-2.5 inline-flex outline-none placeholder:text-sm"
                      value={selectedLGA}
                      placeholder="Select LGA"
                      readOnly={true}
                    />

                    <img
                      // onClick={() => updateShowModal(true)}
                      className="absolute right-2 top-1/3 h-4 w-4 text-zinc-300"
                      src={arrowDown}
                      alt=""
                    />
                  </div>
                </div>
                {errors.location && (
                <div className="text-red-500 text-sm font-normal font-['Poppins'] leading-none">
                  {errors.location}
                </div>
              )}
              </div>

              <div className="w-[90%] mx-auto flex-col justify-center items-start gap-2 flex">
                <label className="text-neutral-900 text-sm font-normal font-['Poppins'] leading-none">
                  Profile Picture
                </label>
                <div className="relative w-full">
                  <input
                    type="file"
                    id="fileInput3"
                    className="hidden w-full"
                    accept="image/*"
                    onChange={handleProfilePicChange}
                  />
                  <label
                    htmlFor="upload"
                    className="w-full h-24 p-3 bg-zinc-100 rounded-[10px] justify-center items-center inline-flex"
                  >
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        handleChooseProfilePic();
                      }}
                    >
                      <img src={Upload} alt="" />
                    </button>
                  </label>
                </div>
                {profilePic && (
                  <div className="text-neutral-900 text-sm font-normal font-['Poppins'] leading-none">
                    File Name: {profilePic.name}
                  </div>
                )}
                {errors.profilePic && (
                  <div className="text-red-500 text-sm font-normal font-['Poppins'] leading-none">
                    {errors.profilePic}
                  </div>
                )}
              </div>

              <div className="w-[90%] mx-auto flex-col justify-center items-start gap-2 flex">
                <label className="text-neutral-900 text-sm font-normal font-['Poppins'] leading-none">
                  Password{" "}
                </label>
                <div className="relative w-[100%] ">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    id="password"
                    name="password"
                    onChange={handlePasswordChange}
                    placeholder="Enter Password"
                    className="input-email w-full p-3 bg-zinc-100 rounded-[10px] justify-start items-center gap-2.5 inline-flex outline-none"
                  />
                  <button
                    className="absolute top-1/2 right-3  transform -translate-y-1/2"
                    onClick={togglePasswordVisibility}
                  >
                    {showPassword ? <FaRegEyeSlash /> : <IoEyeOutline />}
                  </button>
                </div>
                {errors.password && (
                  <div className="text-red-500 text-sm font-normal font-['Poppins'] leading-none">
                    {errors.password}
                  </div>
                )}
              </div>
              <div className="w-[90%] mx-auto flex-col justify-center items-start gap-2 flex">
                <label className="text-neutral-900 text-sm font-normal font-['Poppins'] leading-none">
                  Confirm Password{" "}
                </label>
                <div className="relative w-full">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    id="confirm-password"
                    name="confirm-password"
                    onChange={handleConfirmPasswordChange}
                    placeholder="Enter Password"
                    className="input-email w-full p-3 bg-zinc-100 rounded-[10px] justify-start items-center gap-2.5 inline-flex outline-none"
                  />

                  <button
                    className="absolute top-1/2 right-3 transform -translate-y-1/2"
                    onClick={toggleShowPasswordVisibility}
                  >
                    {showConfirmPassword ? <FaRegEyeSlash /> : <IoEyeOutline />}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <div className="text-red-500 text-sm font-normal font-['Poppins'] leading-none">
                    {errors.confirmPassword}
                  </div>
                )}
              </div>
              <div
                className={firstPageButtonMargin(Object.keys(errors).length)}
              >
                <div
                  onClick={(e) => {
                    e.preventDefault();
                    validateFirstPageFields();
                  }}
                  className="w-[90%] mx-auto justify-start items-center gap-2 flex *"
                >
                  <button className="w-full mx-auto mt-[1.5rem] px-4 py-3 bg-stone-900 rounded-[10px] text-white text-base font-medium font-['Poppins'] leading-normal">
                    Continue
                  </button>
                </div>
              </div>
            </form>
          </div>
          <div className="flex items-center justify-center my-3 -mt-4">
            <p className="typo">
              Have an account?{" "}
              <Link to="/signin" className=" text-black font-bold underline">
                Sign in
              </Link>
            </p>
          </div>
          {showStatesModal && (
            <StatePicker
              updateShowStatesModal={updateShowStatesModal}
              selectedState={selectedState}
              setSelectedState={setSelectedState}
              setSelectedLGA={setSelectedLGA}
            />
          )}
          {showLGAModal && (
            <LGAPicker
              updateShowLGAModal={updateShowLGAModal}
              selectedState={selectedState}
              selectedLGA={selectedLGA}
              setSelectedLGA={setSelectedLGA}
            />
          )}
        </div>
      )}

      {step === 2 && (
        <>
          <div className="flex flex-col justify-center items-center mt-[1.5rem] mb-[1.5rem]">
            <div className="text-neutral-900 text-xl font-bold font-['Poppins'] leading-normal xs:text-[1.05rem] ">
              Create an Account{" "}
            </div>
            <div className="w-40 h-8 flex justify-between bg-zinc-100 rounded-[40px]  xs:w-[7rem]">
              <div className="bg-stone-900 w-[50%] flex justify-center items-center rounded-[20px]">
                <Link
                  to="/signup/rider"
                  className=" text-zinc-100 text-[0.8rem] font-normal font-['Poppins'] xs:text-[0.7rem]"
                >
                  Rider
                </Link>
              </div>
              <div className="bg-zinc-100 w-[50%] flex justify-center items-center rounded-[20px] ">
                <Link
                  to="/signup/passenger"
                  className=" text-stone-900 text-[0.8rem] font-normal font-['Poppins] xs:text-[0.7rem]"
                >
                  Passenger
                </Link>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center w-[90%] mx-auto mb-[1rem]">
            <div className="w-1.5 h-1.5 bg-stone-900 rounded-full" />
            <div className="w-[6.6rem] h-0.5 bg-stone-900" />
            <div className="w-1.5 h-1.5 bg-stone-900 rounded-full" />
            <div className="w-[6.6rem] h-0.5 bg-stone-900" />
            <div className="w-1.5 h-1.5 bg-stone-900 rounded-full" />
            <div className="w-[6.6rem] h-0.5 bg-zinc-300" />
            <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full" />
          </div>
          <div className="flex justify-center items-center">
            <form className="max-w-[640px] w-full mt-4 mb-8 flex-col item-center gap-4 inline-flex">
              <div className="w-[90%] mx-auto flex-col justify-center items-start gap-2 flex">
                <label className="text-neutral-900 text-sm font-normal font-['Poppins'] leading-none">
                  Route
                </label>
                <input
                  className="input-email w-full h-[4.5rem] px-6 py-4 bg-zinc-100 rounded-[10px] flex-col justify-start items-start gap-2 inline-flex mb-[0.3rem] outline-none"
                  type="text"
                  value={routeFrom}
                  onChange={({ target }) => {
                    setRouteFrom(target.value);
                  }}
                  placeholder="From Gwagalada"
                />
                {errors.routeFrom && (
                  <div className="text-red-500 text-sm font-normal font-['Poppins'] leading-none">
                    {errors.routeFrom}
                  </div>
                )}
                <input
                  className=" input-email w-full h-[72px] px-6 py-4 bg-zinc-100 rounded-[10px] flex-col justify-start items-start gap-2 inline-flex outline-none"
                  type="text"
                  value={routeTo}
                  onChange={({ target }) => {
                    setRouteTo(target.value);
                  }}
                  placeholder="To Minna"
                />
                {errors.routeTo && (
                  <div className="text-red-500 text-sm font-normal font-['Poppins'] leading-none">
                    {errors.routeTo}
                  </div>
                )}
              </div>
              <div className="w-[90%] mx-auto flex-col justify-center items-start gap-2 flex">
                <label className="text-neutral-900 text-sm font-normal font-['Poppins'] leading-none">
                  Bus Stop
                </label>
                <input
                  className="w-full h-10 p-3 bg-zinc-100 rounded-[10px] justify-start items-center gap-2.5 inline-flex outline-none"
                  type="text"
                  value={busStop}
                  onChange={({ target }) => {
                    setBusStop(target.value);
                  }}
                  placeholder="Input your final destination"
                />
                {errors.busStop && (
                  <div className="text-red-500 text-sm font-normal font-['Poppins'] leading-none">
                    {errors.busStop}
                  </div>
                )}
              </div>

              <div className="w-[90%] mx-auto flex-col justify-center items-start gap-2 flex">
                <label className="text-neutral-900 text-sm font-normal font-['Poppins'] leading-none">
                  Vechicle picture
                </label>
                <div className="relative w-full">
                  <input
                    type="file"
                    id="fileInput"
                    className="hidden w-full"
                    accept="image/*"
                    onChange={handleVehiclePictureChange}
                  />

                  <label
                    htmlFor="upload"
                    className="w-full h-24 p-3 bg-zinc-100 rounded-[10px] justify-center items-center inline-flex"
                  >
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        handleChooseFile();
                      }}
                    >
                      <img src={Upload} alt="" />
                    </button>
                  </label>
                </div>
                {vehiclePicture && (
                  <div className="text-neutral-900 text-sm font-normal font-['Poppins'] leading-none">
                    File Name: {vehiclePicture.name}
                  </div>
                )}
                {errors.vehiclePicture && (
                  <div className="text-red-500 text-sm font-normal font-['Poppins'] leading-none">
                    {errors.vehiclePicture}
                  </div>
                )}
              </div>
              <div className="w-[90%] mx-auto flex-col justify-center items-start gap-2 flex">
                <label className="text-neutral-900 text-sm font-normal font-['Poppins'] leading-none">
                  Driver{"'"}s license
                </label>
                <div className="relative w-full">
                  <input
                    type="file"
                    id="fileInput2"
                    className="hidden w-full"
                    accept="image/*"
                    onChange={handleDriverLicenseChange}
                  />
                  <label
                    htmlFor="upload"
                    className="w-full h-24 p-3 bg-zinc-100 rounded-[10px] justify-center items-center inline-flex"
                  >
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        handleChooseFile2();
                      }}
                    >
                      <img src={Upload} alt="" />
                    </button>
                  </label>
                </div>
                {driverLicense && (
                  <div className="text-neutral-900 text-sm font-normal font-['Poppins'] leading-none">
                    File Name: {driverLicense.name}
                  </div>
                )}
                {errors.driverLicense && (
                  <div className="text-red-500 text-sm font-normal font-['Poppins'] leading-none">
                    {errors.driverLicense}
                  </div>
                )}
              </div>

              {/* <div
                onClick={(e) => {
                  e.preventDefault();
                  validateSecondPageFields();
                }}
                className="w-[90%] mx-auto flex-col justify-center items-start gap-2 flex"
              >
                <button className="w-full mx-auto mt-[2rem] px-4 py-3 bg-stone-900 rounded-[10px] text-white text-base font-medium font-['Poppins'] leading-normal">
                  Continue
                </button>
              </div> */}

              <div className="w-[90%] justify-between items-center gap-2 flex mt-[1.5rem] mx-auto">
                <div
                  onClick={() => setStep(step - 1)}
                  className="flex cursor-pointer gap-2 items-center poppins text-stone-900 font-bold"
                >
                  <IoIosArrowBack size={30} />
                  <p>Back</p>
                </div>

                <button
                  onClick={(e) => {
                    e.preventDefault();
                    validateSecondPageFields();
                  }}
                  className="w-[60%] px-4 py-3 bg-stone-900 rounded-[10px] text-white text-base font-medium font-['Poppins'] leading-normal"
                >
                  Continue
                </button>
              </div>
            </form>
          </div>
          <div className="flex items-center justify-center my-3 -mt-4">
            <p className="typo">
              Have an account?{" "}
              <Link to="/signin" className=" text-black font-bold underline">
                Sign in
              </Link>
            </p>
          </div>
        </>
      )}

      {step === 3 && (
        <>
          <div className="flex flex-col justify-center items-center mt-[1.5rem] mb-[1.5rem]">
            <div className="text-neutral-900 text-xl font-bold font-['Poppins'] leading-normal xs:text-[1.05rem] ">
              Create an Account{" "}
            </div>
            <div className="w-40 h-8 flex justify-between bg-zinc-100 rounded-[40px] xs:w-[7rem]">
              <div className="bg-stone-900 w-[50%] flex justify-center items-center rounded-[20px]">
                <Link
                  to="/signup/rider"
                  className=" text-zinc-100 text-[0.8rem] font-normal font-['Poppins'] xs:text-[0.7rem]"
                >
                  Rider
                </Link>
              </div>
              <div className="bg-zinc-100 w-[50%] flex justify-center items-center rounded-[20px] ">
                <Link
                  to="/signup/passenger"
                  className=" text-stone-900 text-[0.8rem] font-normal font-['Poppins] xs:text-[0.7rem]"
                >
                  Passenger
                </Link>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center w-[90%] mx-auto mb-[1rem]">
            <div className="w-1.5 h-1.5 bg-stone-900 rounded-full" />
            <div className="w-[6.6rem] h-0.5 bg-stone-900" />
            <div className="w-1.5 h-1.5 bg-stone-900 rounded-full" />
            <div className="w-[6.6rem] h-0.5 bg-stone-900" />
            <div className="w-1.5 h-1.5 bg-stone-900 rounded-full" />
            <div className="w-[6.6rem] h-0.5 bg-stone-900" />
            <div className="w-1.5 h-1.5 bg-stone-900 rounded-full" />
          </div>

          <div className="flex justify-center items-center">
            <form className="max-w-[640px] w-full  mt-4 mb-8 flex-col item-center gap-4 inline-flex">
              <div className="w-[90%] mx-auto flex-col justify-center items-start gap-2 flex">
                <label className="text-neutral-900 text-sm font-normal font-['Poppins'] leading-none">
                  Vehicle type
                </label>
                <select
                  className="custom-select w-full h-[3rem] p-3 bg-zinc-100 rounded-[10px] justify-start items-center gap-2.5 inline-flex"
                  value={vehicleType}
                  onChange={({ target }) => {
                    setVehicleType(target.value);
                  }}
                >
                  <option disabled value="">
                    Select vehicle type
                  </option>
                  <option value="Car">Car</option>
                  <option value="Bus">Bus</option>
                  <option value="Tricycle">Tricycle</option>
                  <option value="Motorcycle">Motorcycle</option>
                </select>
                {errors.vehicleType && (
                  <div className="text-red-500 text-sm font-normal font-['Poppins'] leading-none">
                    {errors.vehicleType}
                  </div>
                )}
              </div>
              <div className="w-[90%] mx-auto flex-col justify-center items-start gap-2 flex">
                <label className="text-neutral-900 text-sm font-normal font-['Poppins'] leading-none">
                  Vehicle Brand
                </label>
                <input
                  className="w-full h-10 p-3 bg-zinc-100 rounded-[10px] justify-start items-center gap-2.5 inline-flex outline-none"
                  type="text"
                  value={vehicleBrand}
                  onChange={({ target }) => {
                    setVehicleBrand(target.value);
                  }}
                  placeholder="Camry"
                />
                {errors.vehicleBrand && (
                  <div className="text-red-500 text-sm font-normal font-['Poppins'] leading-none">
                    {errors.vehicleBrand}
                  </div>
                )}
              </div>
              <div className="w-[90%] mx-auto flex-col justify-center items-start gap-2 flex">
                <label className="text-neutral-900 text-sm font-normal font-['Poppins'] leading-none">
                  Car Plate Number
                </label>
                <input
                  className="w-full h-10 p-3 bg-zinc-100 rounded-[10px] justify-start items-center gap-2.5 inline-flex outline-none"
                  type="text"
                  value={vehiclePlate}
                  onChange={({ target }) => {
                    setVehiclePlate(target.value);
                  }}
                  placeholder="AA 123 AB"
                />
                {errors.vehiclePlate && (
                  <div className="text-red-500 text-sm font-normal font-['Poppins'] leading-none">
                    {errors.vehiclePlate}
                  </div>
                )}
              </div>
              <div className="w-[90%] mx-auto flex-col justify-center items-start gap-2 flex">
                <label className="text-neutral-900 text-sm font-normal font-['Poppins'] leading-none">
                  Seat Capacity
                </label>
                <input
                  className="w-full no-spinner h-10 p-3 bg-zinc-100 rounded-[10px] justify-start items-center gap-2.5 inline-flex outline-none"
                  type="number"
                  value={seatCapacity}
                  onChange={({ target }) => {
                    setSeatCapacity(target.value);
                  }}
                  placeholder="Input seat capacity"
                />
                {errors.seatCapacity && (
                  <div className="text-red-500 text-sm font-normal font-['Poppins'] leading-none">
                    {errors.seatCapacity}
                  </div>
                )}
              </div>
              <div className="w-[90%] mx-auto  justify-start items-center gap-2 flex">
                <div className="w-[30%] mr-auto text-neutral-900 text-sm font-normal font-['Poppins'] leading-none border-r border-solid border-gray-500">
                  Schedule
                </div>
                <div className="w-[30%] flex justify-between items-center ">
                  <div className="text-neutral-900 text-sm font-normal font-['Poppins'] leading-none">
                    All-Day
                  </div>
                  <div>
                    <label className="switch">
                      <input type="checkbox" />
                      <span
                        onClick={handleAllDaysClick}
                        className="slider round"
                      ></span>
                    </label>
                  </div>
                </div>
              </div>
              <div className="w-[90%] mx-auto flex-col justify-center items-start gap-2 flex">
                <label className="text-neutral-900 text-sm font-normal font-['Poppins'] leading-none">
                  Pick a Day
                </label>
                <div className="flex w-full items-center justify-between">
                  <div
                    onClick={() => handleIsClickedDays(0)}
                    className={`w-10 h-10 px-4 py-3 ${
                      isClickedDays[0] || isClickedDays.allDaysToggled
                        ? "bg-stone-900 text-white"
                        : "bg-zinc-100"
                    } rounded-[10px] flex-col justify-center items-center gap-2.5 inline-flex`}
                  >
                    <p className=" text-sm font-normal font-['Poppins'] leading-none">
                      M
                    </p>
                  </div>
                  <div
                    onClick={() => handleIsClickedDays(1)}
                    className={`w-10 h-10 px-4 py-3 ${
                      isClickedDays[1] || isClickedDays.allDaysToggled
                        ? "bg-stone-900 text-white"
                        : "bg-zinc-100"
                    } rounded-[10px] flex-col justify-center items-center gap-2.5 inline-flex`}
                  >
                    <p className=" text-sm font-normal font-['Poppins'] leading-none">
                      T
                    </p>
                  </div>
                  <div
                    onClick={() => handleIsClickedDays(2)}
                    className={`w-10 h-10 px-4 py-3 ${
                      isClickedDays[2] || isClickedDays.allDaysToggled
                        ? "bg-stone-900 text-white"
                        : "bg-zinc-100"
                    } rounded-[10px] flex-col justify-center items-center gap-2.5 inline-flex`}
                  >
                    <p className=" text-sm font-normal font-['Poppins'] leading-none">
                      W
                    </p>
                  </div>
                  <div
                    onClick={() => handleIsClickedDays(3)}
                    className={`w-10 h-10 px-4 py-3 ${
                      isClickedDays[3] || isClickedDays.allDaysToggled
                        ? "bg-stone-900 text-white"
                        : "bg-zinc-100"
                    } rounded-[10px] flex-col justify-center items-center gap-2.5 inline-flex`}
                  >
                    <p className=" text-sm font-normal font-['Poppins'] leading-none">
                      T
                    </p>
                  </div>
                  <div
                    onClick={() => handleIsClickedDays(4)}
                    className={`w-10 h-10 px-4 py-3 ${
                      isClickedDays[4] || isClickedDays.allDaysToggled
                        ? "bg-stone-900 text-white"
                        : "bg-zinc-100"
                    } rounded-[10px] flex-col justify-center items-center gap-2.5 inline-flex`}
                  >
                    <p className=" text-sm font-normal font-['Poppins'] leading-none">
                      F
                    </p>
                  </div>
                  <div
                    onClick={() => handleIsClickedDays(5)}
                    className={`w-10 h-10 px-4 py-3 ${
                      isClickedDays[5] || isClickedDays.allDaysToggled
                        ? "bg-stone-900 text-white"
                        : "bg-zinc-100"
                    } rounded-[10px] flex-col justify-center items-center gap-2.5 inline-flex`}
                  >
                    <p className=" text-sm font-normal font-['Poppins'] leading-none">
                      S
                    </p>
                  </div>
                  <div
                    onClick={() => handleIsClickedDays(6)}
                    className={`w-10 h-10 px-4 py-3 ${
                      isClickedDays[6] || isClickedDays.allDaysToggled
                        ? "bg-stone-900 text-white"
                        : "bg-zinc-100"
                    } rounded-[10px] flex-col justify-center items-center gap-2.5 inline-flex`}
                  >
                    <p className=" text-sm font-normal font-['Poppins'] leading-none">
                      S
                    </p>
                  </div>
                </div>
                {errors.schedule && (
                  <div className="text-red-500 text-sm font-normal font-['Poppins'] leading-none">
                    {errors.schedule}
                  </div>
                )}
              </div>
              <div className="w-[90%] mx-auto flex-col justify-center items-start gap-2 flex">
                <label className="text-neutral-900 text-sm font-normal font-['Poppins'] leading-none">
                  Work Time
                </label>
                <div className="flex justify-between items-center gap-[1.2rem] w-full">
                  <div
                    onClick={() => {
                      handlePickTime(startTime, "startTime");
                    }}
                    className="inputwrapper relative"
                  >
                    <input
                      id="demoTextBox"
                      type="text"
                      className="w-[100%] cursor-pointer h-10 p-3 bg-zinc-100 rounded-[10px] justify-start items-center gap-2.5 inline-flex outline-none placeholder:text-sm"
                      value={startTime}
                      readOnly={true}
                    />
                    <img
                      className="absolute right-2 top-1/3 h-4 w-4 text-zinc-300"
                      src={arrowDown}
                      alt=""
                    />
                  </div>
                  <FaArrowRightLong className="w-6 h-6 text-zinc-300" />
                  <div
                    onClick={() => {
                      handlePickTime(endTime, "endTime");
                    }}
                    className="inputwrapper relative"
                  >
                    <input
                      // id="demoTextBox"
                      type="text"
                      className="w-[100%] cursor-pointer h-10 p-3 bg-zinc-100 rounded-[10px] justify-start items-center gap-2.5 inline-flex outline-none placeholder:text-sm"
                      value={endTime}
                      // onChange={(e) => setEndTime(e.target.value)}
                      readOnly={true}
                    />

                    <img
                      // onClick={() => updateShowModal(true)}
                      className="absolute right-2 top-1/3 h-4 w-4 text-zinc-300"
                      src={arrowDown}
                      alt=""
                    />
                  </div>
                </div>
              </div>
              <div className="w-[90%] mx-auto flex-col justify-center items-start gap-2 flex">
                <label className="text-neutral-900 text-sm font-normal font-['Poppins'] leading-none">
                  Referral Code (optional)
                </label>
                <input
                  value={referralCode}
                  onChange={({ target }) => {
                    hanldeValidateReferralCode(target);
                  }}
                  className="input-email w-[100%] p-3 bg-zinc-100 rounded-[10px] justify-start items-center gap-2.5 inline-flex outline-none"
                  placeholder="Enter Code"
                />
                {errors.referralCode && (
                  <div className="text-red-500 text-sm font-normal font-['Poppins'] leading-none">
                    {errors.referralCode}
                  </div>
                )}
                {success.referralCode && (
                  <div className="text-green-500 text-sm font-normal font-['Poppins'] leading-none">
                    {success.referralCode}
                  </div>
                )}
              </div>
              {/* <div
                // to="/signup/verification"
                onClick={(e) => {
                  e.preventDefault();
                  validateLastPageFields();
                }}
                className="w-[90%] mx-auto flex-col justify-center items-start gap-2 flex"
              >
                <button className="w-full mx-auto mt-[2rem] px-4 py-3 bg-stone-900 rounded-[10px] text-white text-base font-medium font-['Poppins'] leading-normal">
                  Sign Up
                </button>
              </div> */}
              <div className="w-[90%] justify-between items-center gap-2 flex mt-[1.5rem] mx-auto">
                <div
                  onClick={() => setStep(step - 1)}
                  className="flex cursor-pointer gap-2 items-center poppins text-stone-900 font-bold"
                >
                  <IoIosArrowBack size={30} />
                  <p>Back</p>
                </div>

                <button
                  onClick={(e) => {
                    e.preventDefault();
                    validateLastPageFields();
                  }}
                  className="w-[60%] px-4 py-3 bg-stone-900 rounded-[10px] text-white text-base font-medium font-['Poppins'] leading-normal"
                >
                  Signup
                </button>
              </div>
            </form>
            {showModal && (
              <TimePicker
                updateShowModal={updateShowModal}
                pickerValue={pickerValue}
                setPickerValue={setPickerValue}
                handleSaveTime={handleSaveTime}
              />
            )}
          </div>
          <div className="flex items-center justify-center my-3 -mt-4">
            <p className="typo">
              Have an account?{" "}
              <Link to="/signin" className=" text-black font-bold underline">
                Sign in
              </Link>
            </p>
          </div>
        </>
      )}
    </>
  );
};
export default Rider;
