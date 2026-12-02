import { useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import { newNotification } from "../../reducers/notificationReducer.js";
import OtpVerificationScreen from "./OtpVerificationScreen.jsx";

const EventOrganizerVerification = () => {
  const dispatch = useDispatch();
  const { state } = useLocation();

  // TODO: call the event organiser OTP verify endpoint, then route to the organiser dashboard.
  const handleVerify = () => {
    dispatch(
      newNotification({
        message: "Code accepted!",
        extraMessage: "Event organiser verification is not live yet.",
        type: "success",
      })
    );
  };

  // TODO: call the event organiser resend-OTP endpoint.
  const handleResend = () => {
    dispatch(
      newNotification({
        message: "Code sent!",
        extraMessage: "Kindly check your email",
        type: "success",
      })
    );
  };

  return (
    <OtpVerificationScreen
      email={state?.email}
      onVerify={handleVerify}
      onResend={handleResend}
    />
  );
};

export default EventOrganizerVerification;
