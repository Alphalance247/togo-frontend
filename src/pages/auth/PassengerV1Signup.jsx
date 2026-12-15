import OrganizerGuideSignupForm from "./OrganizerGuideSignupForm.jsx";

const PassengerV1Signup = () => (
  <OrganizerGuideSignupForm
    role="passenger"
    profileLabel="Profile Picture"
    submitLabel="Create Account"
    verificationPath="/signup/v1/passenger/verification"
  />
);

export default PassengerV1Signup;
