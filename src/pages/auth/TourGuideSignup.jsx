import OrganizerGuideSignupForm from "./OrganizerGuideSignupForm.jsx";

const TourGuideSignup = () => (
  <OrganizerGuideSignupForm
    role="tour-guide"
    profileLabel="Tour Guide profile"
    submitLabel="Sign Up As Tour Guide"
    verificationPath="/signup/tour-guide/verification"
  />
);

export default TourGuideSignup;
