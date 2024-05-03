import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { newNotification } from "../../reducers/notificationReducer.js";
import { FaRegEyeSlash } from "react-icons/fa";
import { IoEyeOutline } from "react-icons/io5";
import { resetPassword } from "../../services/authentication.js";
import { toggleLoader } from "../../reducers/loaderReducer.js";

const ChangePassword = () => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showConfirmPassword, setConfirmShowPassword] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { userId } = useParams();
  const { token } = useParams();

  const config = {
    headers: { Authorization: `Bearer ${token}` },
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

  const handleResetPassword = async () => {
    try {
      dispatch(toggleLoader(true))
      // Create a form with all the neccessary fields
      const formData = new FormData();
      formData.append("password1", password);
      formData.append("password2", confirmPassword);
      formData.append("user_id", Number(userId));

      const response = await resetPassword(formData, config);

      if (response.status === 200) {
        dispatch(toggleLoader(false));
        dispatch(
          newNotification({
            message: "Password set successfully!",
            extraMessage: "Kindly sign in to continue",
            type: "success",
          })
        );
        navigate(`/signin`);
      } else {
        // Request was successful but registration failed for some reason
        // setNotification({ message: 'Registration failed', type: 'error' });
      }
    } catch (error) {
      dispatch(toggleLoader(false));
      if (error.response) {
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
    }
  };

  return (
    <>
      <div className="text-neutral-900 text-xl font-bold font-['Poppins'] leading-normal flex justify-center items-center mt-[1.5rem] mb-[2rem] ">
        Reset Password
      </div>
      <div className="flex justify-center items-center mb-[1rem]">
        <div className="flex-col justify-start items-start gap-2 flex">
          <label className="text-neutral-900 text-sm font-normal font-['Poppins'] leading-none">
            Password{" "}
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              id="password"
              name="password"
              onChange={handlePasswordChange}
              placeholder="Enter Password"
              className="input-email outline-none w-[340px] p-3 bg-zinc-100 rounded-[10px] justify-start items-center gap-2.5 inline-flex"
            />
            <button
              className="absolute right-2 top-1/2 transform -translate-y-1/2"
              onClick={togglePasswordVisibility}
            >
              {showPassword ? <FaRegEyeSlash /> : <IoEyeOutline />}
            </button>
          </div>
        </div>
      </div>

      <div className="flex justify-center items-center">
        <div className="flex-col justify-start items-start gap-2 flex">
          <label className="text-neutral-900 text-sm font-normal font-['Poppins'] leading-none">
            Confirm Password{" "}
          </label>
          <div className="relative">
            <input
              type={showConfirmPassword ? "text" : "password"}
              value={confirmPassword}
              id="password"
              name="password"
              onChange={handleConfirmPasswordChange}
              placeholder="Enter Password"
              className="input-email outline-none w-[340px] p-3 bg-zinc-100 rounded-[10px] justify-start items-center gap-2.5 inline-flex"
            />
            <button
              className="absolute right-2 top-1/2 transform -translate-y-1/2"
              onClick={toggleShowPasswordVisibility}
            >
              {showConfirmPassword ? <FaRegEyeSlash /> : <IoEyeOutline />}
            </button>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center mt-[4rem]">
        <div className="w-[340px] h-12 px-4 py-3 bg-stone-900 rounded-[10px] inline-flex">
          <button
            onClick={handleResetPassword}
            className="w-full text-white text-base font-medium font-['Poppins'] leading-normal"
          >
            Reset Password
          </button>
        </div>
      </div>
    </>
  );
};

export default ChangePassword;
