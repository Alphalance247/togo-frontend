import OrganizerGuideVerification from "./OrganizerGuideVerification.jsx";

const TourGuideVerification = () => (
  <OrganizerGuideVerification
    signupPath="/signup/tour-guide"
    fallbackHomePath="/admin/dashboard/tour-guide"
  />
);

export default TourGuideVerification;
