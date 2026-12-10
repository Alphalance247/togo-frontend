import OrganizerGuideVerification from "./OrganizerGuideVerification.jsx";

const EventOrganizerVerification = () => (
  <OrganizerGuideVerification
    signupPath="/signup/event-organizer"
    fallbackHomePath="/admin/dashboard/event-organizers"
  />
);

export default EventOrganizerVerification;
