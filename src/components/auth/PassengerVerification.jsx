/* eslint-disable react/prop-types */
import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { newNotification } from "../../reducers/notificationReducer.js";
import { updateUser } from "../../reducers/userReducer.js";
import { sendOTP, verifyOTP } from "../../services/authentication.js";
import { toggleLoader } from "../../reducers/loaderReducer.js";
import OtpInput from "react-otp-input";

const Verification = () => {
  const [otp, setOtp] = useState("");

  const dispatch = useDispatch();

  const { userId } = useParams();
  const navigate = useNavigate();

  const otpErrors = {
    expired: "The verification code has expired, kindly resend code",
    invalid: "Invalid code!",
  };

  const handleSignup = async () => {
    try {
      dispatch(toggleLoader(true));
      // const otp = verificationCode.join('');

      const formData = new FormData();
      formData.append("otp", otp);
      formData.append("user_id", userId);

      const response = await verifyOTP(formData);

      const userData = response.data;
      const token = response.data?.token;
      const user = response.data?.user;

      if (response.status === 201 && token) {
        dispatch(toggleLoader(false));
        window.localStorage.setItem("TogoUserData", JSON.stringify(userData));
        dispatch(updateUser({ token, user }));
        dispatch(
          newNotification({
            message: "Email verified!",
            extraMessage: "",
            type: "success",
          })
        );
        navigate(`/passenger/home`);
      } else {
        // Request was successful but registration failed for some reason
        // setNotification({ message: 'Registration failed', type: 'error' });
      }
    } catch (error) {
      dispatch(toggleLoader(false));
      if (error.response) {
        console.error("Error response data:", error.response.data);
        if (error.response.data.error === "Incorrect OTP") {
          dispatch(
            newNotification({
              message: otpErrors.invalid,
              extraMessage: "Please try again or send report",
              type: "warning",
            })
          );
        }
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

  const handleResendCode = async () => {
    try {
      dispatch(toggleLoader(true));
      const otp = verificationCode.join("");

      const formData = new FormData();
      formData.append("otp", otp);
      formData.append("user_id", userId);

      const response = await sendOTP(userId);

      if (response.status === 200 && response.data?.user_id) {
        dispatch(toggleLoader(false));
        dispatch(
          newNotification({
            message: "Code sent!",
            extraMessage: "Kindly check your email",
            type: "success",
          })
        );
        navigate(`/signup/passenger/verification/${userId}`);
      } else {
        // Request was successful but registration failed for some reason
        // setNotification({ message: 'Registration failed', type: 'error' });
      }
    } catch (error) {
      dispatch(toggleLoader(false));
      if (error.response) {
        console.error("Error response data:", error.response.data);
        dispatch(
          newNotification({
            message: "Something went wrong!",
            extraMessage: "Please try again or send report",
            type: "error",
          })
        );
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

  const Countdown = ({ initialCount }) => {
    const [count, setCount] = useState(initialCount);

    useEffect(() => {
      const countdownInterval = setInterval(() => {
        setCount((prevCount) => {
          if (prevCount === 0) {
            clearInterval(countdownInterval);
            return 0;
          }
          return prevCount - 1;
        });
      }, 1000);

      return () => {
        clearInterval(countdownInterval);
      };
    }, []);

    return (
      <span className="text-yellow-500 text-[11.11px] font-normal font-['Poppins'] leading-none">
        {count}s
      </span>
    );
  };

  return (
    <>
      <div className="flex justify-center items-center mt-[1.5rem]  mb-[2rem] text-neutral-900 text-xl font-bold font-['Poppins'] leading-normal xs:text-[1.05rem] ">
        Verification
      </div>
      <div className="flex justify-center items-center">
        <div className="max-w-[390px] w-full  mt-4 mb-8 flex-col item-center gap-4 inline-flex ns:max-w-[410px]">
          <div className="ml-[1.6rem] text-stone-900 text-sm font-normal font-['Poppins'] leading-none xs:text-[0.75rem]">
            Enter the verification code sent to your Email Below{" "}
          </div>
          <div className="w-[90%] mx-auto flex-col justify-center items-start gap-2 flex">
            <div className="">
              <OtpInput
                value={otp}
                onChange={setOtp}
                numInputs={6}
                inputStyle={{
                  width: "40px",
                  height: "40px",
                  backgroundColor: "#F3F3F3",
                  borderRadius: "10px",
                  textAlign: "center",
                  fontWeight: "bold",
                  fontSize: "18px",
                  border: "none",
                }}
                containerStyle="mt-[2rem] mb-[2.5rem] h-10 gap-5 flex justify-center items-center"
                renderInput={(props) => <input {...props} />}
              />
            </div>
          </div>
          <div className="text-center mb-[4rem]">
            {" "}
            <span className="text-neutral-900 text-[11.11px] font-normal font-['Poppins'] leading-none">
              code expires in{" "}
            </span>
            <Countdown initialCount={59} />{" "}
          </div>{" "}
          <div className="flex justify-center items-center mb-[2rem]">
            {" "}
            <button
              onClick={handleResendCode}
              className="text-center text-stone-900 text-sm font-bold font-['Poppins'] leading-none"
            >
              Resend Code
            </button>
          </div>
          <div className="w-[90%] mx-auto flex-col justify-center items-start gap-2 flex">
            <button
              onClick={handleSignup}
              className="w-full mx-auto mt-[2rem] px-4 py-3 bg-stone-900 rounded-[10px] text-white text-base font-medium font-['Poppins'] leading-normal"
            >
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Verification;
