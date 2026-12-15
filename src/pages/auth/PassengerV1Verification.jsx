import OrganizerGuideVerification from "./OrganizerGuideVerification.jsx";

const PassengerV1Verification = () => (
  <OrganizerGuideVerification
    signupPath="/signup/v1/passenger"
    fallbackHomePath="/admin/dashboard/passenger"
  />
);

export default PassengerV1Verification;
