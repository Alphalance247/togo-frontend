import { useEffect, useState } from "react";
import OtpInput from "react-otp-input";

const OTP_LENGTH = 6;
const CODE_LIFETIME_SECONDS = 59;

/**
 * Presentational OTP screen (matches the "Verification" design).
 * Handles the countdown and client-side error states; the parent page
 * decides what verifying / resending actually does.
 */
const OtpVerificationScreen = ({
  email,
  onVerify,
  onResend,
  isVerifying = false,
  isResending = false,
  title = "Verification",
  description = "Enter the verification code sent to your Email Below",
  submitLabel = "Verify Your OTP Please!",
}) => {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [secondsLeft, setSecondsLeft] = useState(CODE_LIFETIME_SECONDS);

  useEffect(() => {
    if (secondsLeft <= 0) return undefined;
    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft]);

  const handleChange = (value) => {
    setOtp(value);
    if (error) setError("");
  };

  const handleVerify = () => {
    if (isVerifying) return;
    if (otp.length === 0) {
      setError("Please enter the verification code");
      return;
    }
    if (otp.length < OTP_LENGTH || !/^\d+$/.test(otp)) {
      setError(`Enter the complete ${OTP_LENGTH}-digit code`);
      return;
    }
    if (secondsLeft === 0) {
      setError("The verification code has expired, kindly resend code");
      return;
    }
    setError("");
    onVerify(otp);
  };

  // `onResend` should return a promise resolving to `true` once a new code
  // was sent. The countdown only restarts then, so a failed resend can be
  // retried straight away.
  const handleResend = async () => {
    if (secondsLeft > 0 || isResending) return;
    const sent = await onResend();
    if (!sent) return;
    setOtp("");
    setError("");
    setSecondsLeft(CODE_LIFETIME_SECONDS);
  };

  return (
    <>
      <div className="flex justify-center items-center mt-[1.5rem] mb-[2rem] text-neutral-900 text-xl font-bold font-['Poppins'] leading-normal xs:text-[1.05rem]">
        {title}
      </div>
      <div className="flex justify-center items-center">
        <div className="max-w-[390px] w-full mt-4 mb-8 flex-col gap-4 inline-flex ns:max-w-[410px]">
          <div className="w-[90%] mx-auto text-stone-900 text-sm font-normal font-['Poppins'] leading-normal xs:text-[0.75rem]">
            {description}
            {email && <span className="block font-medium">{email}</span>}
          </div>

          <div className="w-[90%] mx-auto flex flex-col items-center">
            <OtpInput
              value={otp}
              onChange={handleChange}
              numInputs={OTP_LENGTH}
              inputType="tel"
              shouldAutoFocus
              inputStyle={{
                width: "40px",
                height: "40px",
                backgroundColor: "#F3F3F3",
                borderRadius: "10px",
                textAlign: "center",
                fontWeight: "bold",
                fontSize: "18px",
                border: error ? "1px solid #ef4444" : "none",
              }}
              containerStyle="mt-[2rem] h-10 gap-4 flex justify-center items-center"
              renderInput={(props) => <input {...props} />}
            />
            <div className="min-h-[1.25rem] mt-3 text-center text-red-500 text-sm font-normal font-['Poppins'] leading-none">
              {error}
            </div>
          </div>

          <div className="text-center mb-[3rem]">
            {secondsLeft > 0 ? (
              <>
                <span className="text-neutral-900 text-[11.11px] font-normal font-['Poppins'] leading-none">
                  code expires in{" "}
                </span>
                <span className="text-yellow-500 text-[11.11px] font-normal font-['Poppins'] leading-none">
                  {secondsLeft}s
                </span>
              </>
            ) : (
              <span className="text-red-500 text-[11.11px] font-normal font-['Poppins'] leading-none">
                code expired
              </span>
            )}
          </div>

          <div className="flex justify-center items-center mb-[1rem]">
            <button
              type="button"
              onClick={handleResend}
              disabled={secondsLeft > 0 || isResending}
              className="text-center text-stone-900 text-sm font-bold font-['Poppins'] leading-none disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {isResending ? "Sending..." : "Resend Code"}
            </button>
          </div>

          <div className="w-[90%] mx-auto">
            <button
              type="button"
              onClick={handleVerify}
              disabled={isVerifying}
              className="w-full mt-[1rem] px-4 py-3 bg-stone-900 rounded-[10px] text-white text-base font-medium font-['Poppins'] leading-normal disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isVerifying ? "Verifying..." : submitLabel}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default OtpVerificationScreen;
