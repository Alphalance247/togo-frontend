import { useState, useCallback } from "react";
import { FaRegEyeSlash } from "react-icons/fa";
import { IoEyeOutline } from "react-icons/io5";
import Upload from "../../../assets/gallery-import.png";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { newNotification } from "../../reducers/notificationReducer.js";
import {
  passengerSignup,
  validateReferralCode,
} from "../../services/authentication.js";
import { toggleLoader } from "../../reducers/loaderReducer.js";
import { trackEvent } from "../../metaPixel.js";
import arrowDown from "../../../assets/rider-arrow-down.png";
import { FaArrowRightLong } from "react-icons/fa6";
import StatePicker from "../common/StatePicker.jsx";
import LGAPicker from "../common/LGAPicker.jsx";


const Passenger = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [selectedState, setSelectedState] = useState('')
  const [showStatesModal, setShowStatesModal] = useState(false);

  const [selectedLGA, setSelectedLGA] = useState('')
  const [showLGAModal, setShowLGAModal] = useState(false);

  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phoneNum, setPhoneNum] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showConfirmPassword, setConfirmShowPassword] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [referralCode, setReferralCode] = useState("");
  const [success, setSuccess] = useState({ referralCode: "" });
  const [errors, setErrors] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNum: "",
    selectedFile: "",
    password: "",
    confirmPassword: "",
    referralCode: "",
  });


  const updateShowStatesModal = (value) => {
    setShowStatesModal(value);
  };

  const updateShowLGAModal = (value) => {
    setShowLGAModal(value);
  };
  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };
  const isValidPhoneNumber = (phoneNumber) => {
    const phoneRegex = /^\+?\d{1,3}([\s-]?\d+)+$/;
    return phoneRegex.test(phoneNumber);
  };
  const isValidPassword = (password) => {
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*\W)[A-Za-z\d\W]{8,}$/;
    return passwordRegex.test(password);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();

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
    if (!selectedFile) {
      validationErrors.selectedFile = "Please add a profile picture";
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
      formData.append("user_picture", selectedFile);
      if (referralCode) formData.append("referral_code", referralCode);

      const response = await passengerSignup(formData);
      const userId = response.data?.user_id;

      if (response.status === 201) {
        dispatch(toggleLoader(false));
        // Registration successful
        setEmail("");
        setFirstName("");
        setLastName("");
        setPhoneNum("");
        setPassword("");
        setConfirmPassword("");
        setSelectedFile(null);
        dispatch(
          newNotification({
            message: "Registration Success!",
            extraMessage: "",
            type: "success",
          })
        );
        navigate(`/signup/passenger/verification/${userId}`);
        trackEvent("ButtonClick", { buttonName: "Passenger Signup" });
        // setNotification({ message: 'Registration successful', type: 'success' });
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
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setSelectedFile(file);
  };

  const handleChooseFile = () => {
    document.getElementById("fileInput").click();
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
      <div>
        <div className="flex flex-col justify-center items-center mt-[1.5rem] mb-[1.5rem]">
          <div className="text-neutral-900 text-xl font-bold font-['Poppins'] leading-normal xs:text-[1.05rem] ">
            Create an Account{" "}
          </div>
          <div className="w-40 h-8 flex justify-between bg-zinc-100 rounded-[40px] xs:w-[7rem]">
            <div className="bg-zinc-100 w-[50%] flex justify-center items-center rounded-[20px]">
              <Link
                to="/signup/rider"
                className="text-stone-900 text-[0.8rem] font-normal font-['Poppins']  xs:text-[0.7rem]"
              >
                Driver
              </Link>
            </div>
            <div className="bg-stone-900 w-[50%] flex justify-center items-center rounded-[20px] ">
              <Link
                to="/signup/passenger"
                className="text-zinc-100 text-[0.8rem] font-normal font-['Poppins]  xs:text-[0.7rem]"
              >
                Passenger
              </Link>
            </div>
          </div>
        </div>

        <div className="flex justify-center items-center">
          <form
            onSubmit={handleFormSubmit}
            className="max-w-[640px] w-full  mt-4 mb-8 flex-col item-center gap-4 inline-flex"
            encType="multipart/form-data"
          >
            <div className="w-[90%] mx-auto flex-col justify-center items-start gap-2 flex">
              <label className="text-neutral-900 text-sm font-normal font-['Poppins'] leading-none">
                First Name
              </label>
              <input
                value={firstName}
                onChange={({ target }) => {
                  setFirstName(target.value);
                }}
                className="input-email w-[100%] p-3 bg-zinc-100 rounded-[10px] justify-start items-center gap-2.5 inline-flex outline-none"
                placeholder="John Champion"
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
                className="input-email w-[100%] p-3 bg-zinc-100 rounded-[10px] justify-start items-center gap-2.5 inline-flex outline-none"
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
                onChange={({ target }) => {
                  setEmail(target.value);
                }}
                type="email"
                className="input-email w-[100%] p-3 bg-zinc-100 rounded-[10px] justify-start items-center gap-2.5 inline-flex outline-none"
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
                value={phoneNum}
                onChange={({ target }) => {
                  setPhoneNum(target.value);
                }}
                type="number"
                pattern="\+234\s\d{3}\s\d{4}\s\d{4}"
                className="input-email no-spinner w-[100%] p-3 bg-zinc-100 rounded-[10px] justify-start items-center gap-2.5 inline-flex outline-none"
                placeholder="+234 813 987 6543"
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
                  id="fileInput"
                  className="hidden w-full"
                  accept="image/*"
                  onChange={handleFileChange}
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
              {selectedFile && (
                <div className="text-neutral-900 text-sm font-normal font-['Poppins'] leading-none">
                  File Name: {selectedFile.name}
                </div>
              )}
              {errors.selectedFile && (
                <div className="text-red-500 text-sm font-normal font-['Poppins'] leading-none">
                  {errors.selectedFile}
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
                  className="absolute right-2 top-1/2 transform -translate-y-1/2"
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
                  className="absolute right-2 top-1/2 transform -translate-y-1/2"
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

            <div className="w-[90%] mx-auto flex-col justify-center items-start gap-2 flex">
              <button
                type="Submit"
                className="w-full mx-auto mt-[2rem] px-4 py-3 bg-stone-900 rounded-[10px] text-white text-base font-medium font-['Poppins'] leading-normal"
              >
                Sign up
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
    </>
  );
};

export default Passenger;
