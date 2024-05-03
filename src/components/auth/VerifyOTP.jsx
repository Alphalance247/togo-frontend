/* eslint-disable react/prop-types */
import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { newNotification } from "../../reducers/notificationReducer";
import { verifyOTP } from "../../services/authentication";
import { toggleLoader } from "../../reducers/loaderReducer";

const VerifyOTP = () => {
  const [verificationCode, setVerificationCode] = useState([
    "",
    "",
    "",
    "",
    "",
    "",
  ]);
  const inputRefs = useRef([]);

  const handleInputChange = (e, index) => {
    const value = e.target.value;
    if (isValidPositiveNumber(value)) {
      setVerificationCode((prevVerificationCode) => {
        const newVerificationCode = [...prevVerificationCode];
        newVerificationCode[index] = value;
        return newVerificationCode;
      });
      if (value.length === 1 && index < inputRefs.current.length - 1) {
        inputRefs.current[index + 1].focus();
      }
    }
  };

  const handlePaste = (e) => {
    const pastedData = e.clipboardData.getData("Text");
    const pastedValues = pastedData
      .split("")
      .filter((char) => !isNaN(char) && char !== " ")
      .slice(0, 6);
    if (pastedValues.length > 0) {
      setVerificationCode(pastedValues);
      if (inputRefs.current.length > 0) {
        inputRefs.current[inputRefs.current.length - 1].focus();
      }
    }
  };

  const isValidPositiveNumber = (value) => {
    return !isNaN(value) && parseInt(value) >= 0;
  };

  const dispatch = useDispatch();

  const { userId } = useParams();
  const navigate = useNavigate();

  const otpErrors = {
    expired: "The verification code has expired, kindly resend code",
    invalid: "Invalid code!",
  };

  const handleOtpVerification = async () => {
    try {
      dispatch(toggleLoader(true));
      const otp = verificationCode.join("");

      const formData = new FormData();
      formData.append("otp", otp);
      formData.append("user_id", userId);

      const response = await verifyOTP(formData)
      const token = response.data?.token;

      if (response.status === 201 && token) {
        dispatch(toggleLoader(false));
        dispatch(
          newNotification({
            message: "Email verified successfully!",
            extraMessage: "Please set your password to continue",
            type: "success",
          })
        );
        navigate(`/reset_password/${userId}/${token}`);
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
        } else {
          dispatch(
            newNotification({
              message: "Something went wrong!",
              extraMessage: "Please try again or send report",
              type: "error",
            })
          );
          console.error("Error response data:", error.response.data);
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
       
      <div className="flex justify-center items-center mt-[1.5rem]  mb-[2rem] text-neutral-900 text-xl font-bold font-['Poppins'] leading-normal">
        Verification
      </div>
      <div className=" flex justify-center text-neutral-900 text-sm font-normal font-['Poppins'] leading-normal mx-auto mb-4">
        Enter the verification code sent to your Email Below{" "}
      </div>
      <div className="mt-[2rem] mb-[2.5rem] h-10 gap-5 flex justify-center items-center">
        {verificationCode.map((code, index) => (
          <input
            key={index}
            type="number"
            value={code}
            onChange={(e) => handleInputChange(e, index)}
            onPaste={handlePaste}
            className="w-10 h-10 relative bg-zinc-100 rounded-[10px] text-center font-bold no-spinner text-lg"
            min="0"
            ref={(ref) => inputRefs.current.push(ref)}
          />
        ))}
      </div>
      <div className="text-center mb-[4rem]">
        {" "}
        <span className="text-neutral-900 text-[11.11px] font-normal font-['Poppins'] leading-none">
          code expires in{" "}
        </span>
        <Countdown initialCount={59} />{" "}
      </div>{" "}
      {/* <div className="flex justify-center items-center mb-[2rem]">
        {" "}
        <button
          onClick={handleResendCode}
          className="text-center text-stone-900 text-sm font-bold font-['Poppins'] leading-none"
        >
          Resend Code
        </button>
      </div> */}
      <div className="flex items-center justify-center ">
        <button
          onClick={handleOtpVerification}
          className="w-[340px] h-12 flex justify-center py-3 bg-stone-900 rounded-[10px] "
        >
          <div className="text-white text-base w-[139px] font-medium font-['Poppins'] ">
            Verify Code
          </div>
        </button>
      </div>
    </>
  );
};

export default VerifyOTP;
