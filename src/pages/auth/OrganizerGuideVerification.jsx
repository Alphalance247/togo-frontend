import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { getHomePath } from "@/constants/auth";
import { useResendRegistrationOtp } from "@/hooks/useQuery/auth/useResendRegistrationOtp";
import { useVerifyRegistration } from "@/hooks/useQuery/auth/useVerifyRegistration";
import { getApiErrorMessage } from "@/lib/api-error";
import { toggleLoader } from "@/reducers/loaderReducer";
import { newNotification } from "@/reducers/notificationReducer";
import OtpVerificationScreen from "./OtpVerificationScreen.jsx";

/**
 * OTP verification step shared by Event Organisers and Tour Guides.
 * Expects `{ email }` in the router state (set by OrganizerGuideSignupForm).
 */
const OrganizerGuideVerification = ({ signupPath, fallbackHomePath }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { state } = useLocation();
  const email = state?.email;

  const verifyMutation = useVerifyRegistration();
  const resendMutation = useResendRegistrationOtp();

  // Make sure the global loader never stays on if the user leaves mid-request.
  useEffect(() => () => dispatch(toggleLoader(false)), [dispatch]);

  // Opened directly / after a refresh: we don't know which email to verify.
  if (!email) return <Navigate to={signupPath} replace />;

  const handleVerify = (otp) => {
    if (verifyMutation.isPending) return;

    dispatch(toggleLoader(true));
    verifyMutation.mutate(
      { email, otp },
      {
        onSuccess: (data) => {
          dispatch(
            newNotification({
              message: "Verification successful!",
              extraMessage: "Welcome to To-Go.",
              type: "success",
            })
          );
          navigate(
            state?.from?.pathname || getHomePath(data?.user, fallbackHomePath),
            {
              replace: true,
            }
          );
        },
        onError: (error) => {
          dispatch(
            newNotification({
              message: "Verification failed",
              extraMessage: getApiErrorMessage(error),
              type: "error",
            })
          );
        },
        onSettled: () => dispatch(toggleLoader(false)),
      }
    );
  };

  // Resolves to `true` when a new code was sent, so the screen can restart
  // its countdown (see OtpVerificationScreen).
  const handleResend = async () => {
    try {
      await resendMutation.mutateAsync({ email });
      dispatch(
        newNotification({
          message: "Code sent!",
          extraMessage: "Kindly check your email",
          type: "success",
        })
      );
      return true;
    } catch (error) {
      dispatch(
        newNotification({
          message: "Could not resend code",
          extraMessage: getApiErrorMessage(error),
          type: "error",
        })
      );
      return false;
    }
  };

  return (
    <OtpVerificationScreen
      email={email}
      onVerify={handleVerify}
      onResend={handleResend}
      isVerifying={verifyMutation.isPending}
      isResending={resendMutation.isPending}
    />
  );
};

export default OrganizerGuideVerification;
