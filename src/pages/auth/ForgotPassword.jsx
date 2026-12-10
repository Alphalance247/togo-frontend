import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { LOGIN_PATH } from "@/constants/auth";
import { usePasswordSetupConfirm } from "@/hooks/useQuery/auth/usePasswordSetupConfirm";
import { usePasswordSetupRequest } from "@/hooks/useQuery/auth/usePasswordSetupRequest";
import { usePasswordSetupVerify } from "@/hooks/useQuery/auth/usePasswordSetupVerify";
import { getApiErrorMessage, getApiFieldErrors } from "@/lib/api-error";
import { newNotification } from "@/reducers/notificationReducer";
import { isValidPassword } from "@/utils";
import OtpVerificationScreen from "./OtpVerificationScreen.jsx";
import PasswordInput from "./PasswordInput.jsx";

const TITLE = "Forget Password";

const titleClass =
  "flex justify-center items-center mt-[1.5rem] mb-[2rem] text-neutral-900 text-xl font-bold font-['Poppins'] leading-normal xs:text-[1.05rem]";
const textClass =
  "w-[90%] mx-auto text-stone-900 text-sm font-normal font-['Poppins'] leading-normal xs:text-[0.75rem]";
const buttonClass =
  "w-full mt-[2rem] px-4 py-3 bg-stone-900 rounded-[10px] text-white text-base font-medium font-['Poppins'] leading-normal disabled:opacity-60 disabled:cursor-not-allowed";
const errorClass =
  "text-red-500 text-sm font-normal font-['Poppins'] leading-none";

/**
 * Forgot password for the v1 accounts, in 3 steps on one page:
 *   1. "request" — enter email / phone, an OTP is sent
 *   2. "verify"  — enter the OTP, get a one-time `setup_token`
 *   3. "reset"   — set the new password with that token
 *
 * The `setup_token` is kept in component state only (never in the URL,
 * history or storage), so it is gone as soon as the user leaves the page.
 */
const ForgotPassword = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [step, setStep] = useState("request");
  const [identifier, setIdentifier] = useState("");
  const [setupToken, setSetupToken] = useState("");

  const requestMutation = usePasswordSetupRequest();
  const verifyMutation = usePasswordSetupVerify();
  const confirmMutation = usePasswordSetupConfirm();

  const notifyError = (message, error) =>
    dispatch(
      newNotification({
        message,
        extraMessage: getApiErrorMessage(error),
        type: "error",
      })
    );

  const notifyCodeSent = () =>
    dispatch(
      newNotification({
        message: "Code sent!",
        extraMessage: "Kindly check your email",
        type: "success",
      })
    );

  // Step 1
  const handleRequest = (value) => {
    requestMutation.mutate(
      { identifier: value },
      {
        onSuccess: () => {
          setIdentifier(value);
          notifyCodeSent();
          setStep("verify");
        },
        onError: (error) => notifyError("Could not send code", error),
      }
    );
  };

  // Step 2
  const handleVerify = (otp) => {
    if (verifyMutation.isPending) return;
    verifyMutation.mutate(
      { identifier, otp },
      {
        onSuccess: (data) => {
          if (!data?.setup_token) {
            notifyError("Verification failed", null);
            return;
          }
          setSetupToken(data.setup_token);
          setStep("reset");
        },
        onError: (error) => notifyError("Verification failed", error),
      }
    );
  };

  // Resolves to `true` when a new code was sent (see OtpVerificationScreen).
  const handleResend = async () => {
    try {
      await requestMutation.mutateAsync({ identifier });
      notifyCodeSent();
      return true;
    } catch (error) {
      notifyError("Could not resend code", error);
      return false;
    }
  };

  // Step 3
  const handleReset = ({ password, password2 }, setErrors) => {
    confirmMutation.mutate(
      { setup_token: setupToken, password, password2 },
      {
        onSuccess: () => {
          setSetupToken("");
          dispatch(
            newNotification({
              message: "Password reset successful!",
              extraMessage: "Kindly log in with your new password.",
              type: "success",
            })
          );
          navigate(LOGIN_PATH, { replace: true });
        },
        onError: (error) => {
          const fieldErrors = getApiFieldErrors(error);
          setErrors({
            password: fieldErrors.password,
            password2: fieldErrors.password2,
          });
          notifyError("Password reset failed", error);
        },
      }
    );
  };

  if (step === "verify") {
    return (
      <OtpVerificationScreen
        title={TITLE}
        description="An OTP has been sent to your registered email."
        submitLabel="Confirm Your OTP Now"
        onVerify={handleVerify}
        onResend={handleResend}
        isVerifying={verifyMutation.isPending}
        isResending={requestMutation.isPending}
      />
    );
  }

  if (step === "reset") {
    return (
      <ResetStep onSubmit={handleReset} isPending={confirmMutation.isPending} />
    );
  }

  return (
    <RequestStep onSubmit={handleRequest} isPending={requestMutation.isPending} />
  );
};

// Step 1 — enter email or phone number
const RequestStep = ({ onSubmit, isPending }) => {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isPending) return;
    if (!value.trim()) {
      setError("Email or phone number is required");
      return;
    }
    setError("");
    onSubmit(value);
  };

  return (
    <div className="box-border">
      <div className={titleClass}>{TITLE}</div>

      <div className="flex justify-center items-center">
        <form
          noValidate
          onSubmit={handleSubmit}
          className="max-w-[640px] w-full mt-4 mb-8 flex-col gap-4 inline-flex"
        >
          <div className={textClass}>
            An OTP will be sent to your registered email
          </div>

          <div className="w-[90%] mx-auto flex-col justify-center items-start gap-2 flex">
            <label
              htmlFor="forgot-identifier"
              className="text-neutral-900 text-sm font-normal font-['Poppins'] leading-none"
            >
              Email or Phone Number
            </label>
            <input
              id="forgot-identifier"
              type="text"
              autoComplete="username"
              value={value}
              onChange={({ target }) => setValue(target.value)}
              className="input-email w-full p-3 bg-zinc-100 rounded-[10px] justify-start items-center gap-2.5 inline-flex outline-none"
              placeholder="example@mail.com"
            />
            {error && <div className={errorClass}>{error}</div>}
          </div>

          <div className="w-[90%] mx-auto">
            <button type="submit" disabled={isPending} className={buttonClass}>
              {isPending ? "Sending..." : "Send OTP"}
            </button>
          </div>
        </form>
      </div>

      <div className="flex items-center justify-center my-3">
        <p className="typo">
          Remember your password?{" "}
          <Link to={LOGIN_PATH} className="text-black font-bold">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

// Step 3 — set the new password
const ResetStep = ({ onSubmit, isPending }) => {
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isPending) return;

    const validationErrors = {};
    if (!password) {
      validationErrors.password = "Password is required";
    } else if (!isValidPassword(password)) {
      validationErrors.password =
        "Password must contain a capital letter, a small letter, a digit, and a special character";
    }
    if (!password2) {
      validationErrors.password2 = "Confirm Password is required";
    } else if (password2 !== password) {
      validationErrors.password2 = "Passwords do not match";
    }

    setErrors(validationErrors);
    if (Object.keys(validationErrors).length !== 0) return;

    onSubmit({ password, password2 }, setErrors);
  };

  return (
    <div className="box-border">
      <div className={titleClass}>{TITLE}</div>

      <div className="flex justify-center items-center">
        <form
          noValidate
          onSubmit={handleSubmit}
          className="max-w-[640px] w-full mt-4 mb-8 flex-col gap-4 inline-flex"
        >
          <div className={textClass}>Reset your password</div>

          <PasswordInput
            id="reset-password"
            label="New Password"
            value={password}
            onChange={setPassword}
            error={errors.password}
          />
          <PasswordInput
            id="reset-password2"
            label="Confirm New Password"
            value={password2}
            onChange={setPassword2}
            error={errors.password2}
          />

          <div className="w-[90%] mx-auto">
            <button type="submit" disabled={isPending} className={buttonClass}>
              {isPending ? "Resetting..." : "Reset Password"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;
