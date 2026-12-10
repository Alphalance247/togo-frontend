import OrganizerGuideSignupForm from "./OrganizerGuideSignupForm.jsx";

const PassengerV1Signup = () => (
  <OrganizerGuideSignupForm
    role="passenger"
    profileLabel="Passenger profile"
    submitLabel="Sign Up As Passenger"
    verificationPath="/signup/v1/passenger/verification"
  />
);

export default PassengerV1Signup;
