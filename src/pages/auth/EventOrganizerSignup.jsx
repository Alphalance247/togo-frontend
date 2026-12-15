import OrganizerGuideSignupForm from "./OrganizerGuideSignupForm.jsx";

const EventOrganizerSignup = () => (
  <OrganizerGuideSignupForm
    role="event-organizer"
    profileLabel="Event Organiser profile"
    submitLabel="Sign Up As Organiser"
    verificationPath="/signup/event-organizer/verification"
  />
);

export default EventOrganizerSignup;
