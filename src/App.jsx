// Libraries
import { Route, Routes, useNavigate } from "react-router-dom";
import Loader from "./components/Loader";
import { useDispatch } from "react-redux";
import { updateUser } from "./reducers/userReducer";
import { useHttpErrorInterceptor } from "./utils";

/* Pages (Routes) */

// Landing Page
import {
  Passengers,
  Events,
  DriveAndEarn,
  Tour,
  EventRegistration,
} from "./pages/website";

//Onboarding/Authentication Screens
import OnBoarding from "./pages/auth/OnBoarding";
import SignIn from "./pages/auth/SignIn";
import PassengerSignup from "./pages/auth/PassengerSignup";
import RiderSignup from "./pages/auth/RiderSignup";
import EventOrganizerSignup from "./pages/auth/EventOrganizerSignup";
import TourGuideSignup from "./pages/auth/TourGuideSignup";
import PassengerV1Signup from "./pages/auth/PassengerV1Signup";
import EventOrganizerVerification from "./pages/auth/EventOrganizerVerification";
import TourGuideVerification from "./pages/auth/TourGuideVerification";
import PassengerV1Verification from "./pages/auth/PassengerV1Verification";
import Login from "./pages/auth/Login";
import ForgotPassword from "./pages/auth/ForgotPassword";
import RequireAuth from "./pages/auth/RequireAuth";
import { USER_TYPES } from "./constants/auth";
import PassengerVerification from "./pages/auth/PassengerVerification";
import ForgetPassword from "./pages/auth/ForgetPassword";
import ChangePassword from "./pages/auth/ChangePassword";
import ProtectedRoute from "./pages/auth/ProtectedRoute";
import RiderVerification from "./pages/auth/RiderVerification";
import VerifyOTP from "./pages/auth/VerifyOTP";

// Passenger Screens
import PassengerHome from "./pages/passenger/Home";
import PassengerOrder from "./pages/passenger/Order";
import PassengerTicket from "./pages/passenger/Ticket";
import PassengerSettings from "./pages/passenger/Settings";
import PassengerInbox from "./pages/passenger/Inbox";
import AvailableRides from "./pages/passenger/AvailableRides";
import SelectedRide from "./pages/passenger/SelectedRide";
import RequestRide from "./pages/passenger/RideRequest";
import PassengerPayment from "./pages/passenger/Payment";
import Promotion from "./pages/passenger/Promotion";
import ProceedToPay from "./pages/passenger/ProceedToPay";
import TripNotification from "./pages/passenger/TripNotification";
import ConfirmPaymentStatus from "./pages/passenger/ConfirmPaymentStatus";
import RideTicket from "./pages/passenger/RideTicket";
import MessageRider from "./pages/passenger/MessageRider";
import PaymentSettings from "./pages/passenger/PaymentSettings";
import PassengerTrips from "./pages/passenger/Trips";
import PassengerSupport from "./pages/passenger/Support";

// Rider Screens
import RiderHome from "./pages/Rider/Home";
import RiderOrder from "./pages/Rider/Orders";
import RiderInbox from "./pages/Rider/Inbox";
import RiderMessageDetails from "./pages/Rider/MessagePassenger";
import RiderMakeACall from "./pages/Rider/MakeACall";
import RiderRoutes from "./pages/Rider/Routes";
import RiderRides from "./pages/Rider/Rides";
import RiderSettings from "./pages/Rider/Settings";
import RiderVehicle from "./pages/Rider/Vehicle";
import RiderSettlement from "./pages/Rider/Settlement";
import RiderRoutesSettings from "./pages/Rider/RoutesSettings";
import RiderBusStops from "./pages/Rider/BusStops";
import RiderTrips from "./pages/Rider/Trips";
import RiderNotification from "./pages/Rider/RiderNotification";
import RiderSupport from "./pages/Rider/Support";
// import RevenueChart from "./pages/dashboard/Revenue";

// Admin Auth page
import AdminSignin from "./pages/admin/auth/AdminSignin";
import AdminForgotPassword from "./pages/admin/auth/AdminForgotPassword";
import AdminResetPassword from "./pages/admin/auth/AdminResetPassword";

// Admin Dashbord page
import Dashboard from "./pages/admin/dashboard/Dashboard";
import EventOrganizerDashboard from "./pages/admin/dashboard/event-organizers/EventOrganizerDashboard";
import EventTourGuideDashboard from "./pages/admin/dashboard/tour-guide/EventTourGuideDashboard";
import TouristDashboard from "./pages/admin/dashboard/tourists/TouristDashboard";
import TouristExplore from "./pages/admin/dashboard/tourists/TouristExplore";
import TouristBookings from "./pages/admin/dashboard/tourists/TouristBookings";
import TouristSaved from "./pages/admin/dashboard/tourists/TouristSaved";
import TouristTourDetails from "./pages/admin/dashboard/tourists/TouristTourDetails";
import TouristPackageBooking from "./pages/admin/dashboard/tourists/TouristPackageBooking";
import TouristCheckout from "./pages/admin/dashboard/tourists/TouristCheckout";
import TouristBookingDetails from "./pages/admin/dashboard/tourists/TouristBookingDetails";
import { TOURIST_NAV_ITEMS } from "./pages/admin/dashboard/tourists/navItems";
import PassengerDashboard from "./pages/admin/dashboard/passenger/PassengerDashboard";
import PassengerV1Settings from "./pages/admin/dashboard/passenger/PassengerSettings";
import PassengerV1EditProfile from "./pages/admin/dashboard/passenger/PassengerEditProfile";
import PassengerV1Trips from "./pages/admin/dashboard/passenger/PassengerTrips";
import PassengerV1Tickets from "./pages/admin/dashboard/passenger/PassengerTickets";
import PassengerSectionPlaceholder from "./pages/admin/dashboard/passenger/PassengerSectionPlaceholder";
import PartnerOverview from "./pages/admin/dashboard/partner/PartnerOverview";
import PartnerBookings from "./pages/admin/dashboard/partner/PartnerBookings";
import PartnerRoutes from "./pages/admin/dashboard/partner/PartnerRoutes";
import PartnerSchedules from "./pages/admin/dashboard/partner/PartnerSchedules";
import PartnerScheduleDetail from "./pages/admin/dashboard/partner/PartnerScheduleDetail";
import PartnerRevenue from "./pages/admin/dashboard/partner/PartnerRevenue";
import Permission from "./pages/admin/dashboard/Permission";
import UserAnalytics from "./pages/admin/dashboard/UserAnalytics";
import PassengerProfile from "./pages/admin/dashboard/PassengerProfile";
import FinancialAnalytics from "./pages/admin/dashboard/FinancialAnalytics";
import DriverAnalytics from "./pages/admin/dashboard/DriverAnalytics";
import OperationMetrics from "./pages/admin/dashboard/OperationMetrics";
import Reports from "./pages/admin/dashboard/Reports";
import PromptCards from "./pages/admin/dashboard/PromptCards";
import SetPrompt from "./pages/admin/dashboard/SetPrompt";
import PromptCardEdit from "./pages/admin/dashboard/PromptCardEdit";
import EmailAds from "./pages/admin/dashboard/EmailAds";
import DriverProfile from "./pages/admin/dashboard/DriverProfile";
import Leaderboard from "./pages/admin/dashboard/Leaderboard";
import AllRidesByDriver from "./pages/admin/dashboard/AllRidesByDriver";
import TotalRides from "./pages/admin/dashboard/TotalRides";
import RideAnalytics from "./pages/admin/dashboard/RideAnalytics";
import PartnerAnalytics from "./pages/admin/dashboard/PartnerAnalytics";
import PartnerApiIntegration from "./pages/admin/dashboard/PartnerApiIntegration";
import PartnerApiEndpoints from "./pages/admin/dashboard/PartnerApiEndpoints";
import NyscOverview from "./pages/admin/dashboard/nysc/NyscOverview";
import NyscBookings from "./pages/admin/dashboard/nysc/NyscBookings";
import NyscRoutes from "./pages/admin/dashboard/nysc/NyscRoutes";
import NyscRevenue from "./pages/admin/dashboard/nysc/NyscRevenue";
import NyscSchedules from "./pages/admin/dashboard/nysc/NyscSchedules";
import NyscScheduleDetail from "./pages/admin/dashboard/nysc/NyscScheduleDetail";
import AdminEvents from "./pages/admin/dashboard/AdminEvents";
import TourByTogo from "./pages/admin/dashboard/TourByTogo";
import EventOrganizers from "./pages/admin/dashboard/EventOrganizers";
import CreateEvent from "./pages/admin/dashboard/CreateEvent";
import CreateEventDetails from "./pages/admin/dashboard/CreateEventDetails";
import ManageEvents from "./pages/admin/dashboard/ManageEvents";
import EventTickets from "./pages/admin/dashboard/EventTickets";
import EventTicketDetails from "./pages/admin/dashboard/EventTicketDetails";
import RideBookingAnalytics from "./pages/admin/dashboard/RideBookingAnalytics";
import PaymentHistory from "./pages/admin/dashboard/PaymentHistory";
import PaymentBookingDetails from "./pages/admin/dashboard/PaymentBookingDetails";
import EventOrganizerSettings from "./pages/admin/dashboard/EventOrganizerSettings";
import EventOrganizerSettlement from "./pages/admin/dashboard/EventOrganizerSettlement";
import EventAttendeesDashboard from "./pages/admin/dashboard/event-attendees/EventAttendeesDashboard";
import EventAttendeesExplore from "./pages/admin/dashboard/event-attendees/EventAttendeesExplore";
import EventAttendeeEventDetails from "./pages/admin/dashboard/event-attendees/EventAttendeeEventDetails";
import EventAttendeeTicketBooking from "./pages/admin/dashboard/event-attendees/EventAttendeeTicketBooking";
import EventAttendeeTicketPass from "./pages/admin/dashboard/event-attendees/EventAttendeeTicketPass";
import EventAttendeeRideOptions from "./pages/admin/dashboard/event-attendees/EventAttendeeRideOptions";
import EventAttendeeBookings from "./pages/admin/dashboard/event-attendees/EventAttendeeBookings";
import EventAttendeeBookingDetails from "./pages/admin/dashboard/event-attendees/EventAttendeeBookingDetails";
import { EVENT_ATTENDEE_NAV_ITEMS } from "./pages/admin/dashboard/event-attendees/navItems";

// import PromptCart from "./pages/admin/dashboard/PromptCards";

import EditProfile from "./pages/common/EditProfile";
import Notification from "./components/Notification";
import NotFound from "./pages/common/NotFound";
import OrderAcceptedOrDeclinedNotification from "./components/OrderAcceptedOrDeclinedNotification";
import MessageNotification from "./components/MessageNotification";
import Policy from "./pages/website/components/Policy";
import TourSetup from "./pages/website/tour/TourSetup";
import TourBooking from "./pages/website/tour/TourBooking";
import TourPaymentStatus from "./pages/website/tour/TourPaymentStatus";
import TicketPreview from "./pages/website/tour/TicketPreview";
import TourList from "./pages/website/tour/TourList";
import PassengerWaitForRiderNotification from "./components/PassengerWaitForRiderNotification";
import { useEffect, useState } from "react";
import { newNotification } from "@/reducers/notificationReducer";
import {
  getPassengerRideStatus,
  getPendingPayments,
} from "./services/passenger";
import { toggleLoader } from "./reducers/loaderReducer";
import UpdateTour from "./pages/website/tour/UpdateTour";
import DriverRideRequestPopup from "./pages/Rider/DriverRideRequestPopup";
import DriverCounterOfferPopup from "./pages/Rider/DriverCounterOfferPopup";
import PrivacyPolicy from "./pages/website/privacy-policy";
import PaymentCallback from "./pages/passenger/PaymentCallback";

const App = () => {
  useHttpErrorInterceptor();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isWaitForRider, setIsWaitForRider] = useState(false);
  const [isWaitForRiderMessage, setIsWaitForRiderMessage] = useState("");
  const [rideStatusObj, setRideStatusObj] = useState({
    tripId: "",
    status: "",
    routeTo: "",
    message: "",
  });

  let token, user;

  if (window.localStorage.getItem("TogoUserData")) {
    ({ token, user } = JSON.parse(window.localStorage.getItem("TogoUserData")));
    dispatch(updateUser({ token, user }));
  }

  // passenger payment status check
  useEffect(() => {
    const checkOrderStatus = async () => {
      if (window.location.pathname.startsWith("/passenger/")) {
        try {
          if (
            window.location.pathname.includes("/passenger/home") ||
            window.location.pathname.includes("/passenger/order")
          )
            dispatch(toggleLoader(true));
          // const response = await getPendingPayments(token);

          const [pendingPaymentsResponse, OrderStatusResponse] =
            await Promise.all([
              getPendingPayments(token),
              getPassengerRideStatus(token),
            ]);

          if (
            pendingPaymentsResponse.status === 200 &&
            pendingPaymentsResponse.data.pending_orders.length > 0 &&
            pendingPaymentsResponse.data.pending_orders[0]?.rider_order_status?.toLowerCase() !==
              "decline"
          ) {
            console.log(
              `pendingPaymentsResponse: ${pendingPaymentsResponse.data}`,
            );
            if (
              pendingPaymentsResponse.data.pending_orders[0]?.rider_order_status?.toLowerCase() ===
              "pending"
            ) {
              setIsWaitForRiderMessage(
                "Please, wait for driver to accept your ride order, then, proceed to pay.",
              );
              setIsWaitForRider(true);
            } else if (
              pendingPaymentsResponse.data.pending_orders[0]?.rider_order_status?.toLowerCase() ===
                "accepted" &&
              pendingPaymentsResponse.data.pending_orders[0]?.passenger_order_status?.toLowerCase() ===
                "pending"
            ) {
              setIsWaitForRider(false);
              if (
                !window.location.pathname.includes("/passenger/payment") &&
                !window.location.pathname.includes("/passenger/proceed_to_pay")
              ) {
                const transactionReference =
                  pendingPaymentsResponse.data.pending_orders[0]?.reference;
                const tripId =
                  pendingPaymentsResponse.data.pending_orders[0]?.trip;
                const orderId =
                  pendingPaymentsResponse.data.pending_orders[0]?.id;

                if (transactionReference)
                  navigate(
                    `/passenger/confirm_payment_status/?trxref=${transactionReference}&reference=${transactionReference}&orderId=${orderId}&tripId=${tripId}`,
                  );
                else navigate(`/passenger/proceed_to_pay/${tripId}`);
              }
            }
          } else if (OrderStatusResponse) {
            // console.log(`orderstatusresponse: ${OrderStatusResponse.data}`);
            const riderOrderStatus =
              OrderStatusResponse.data.order_details?.rider_order_status;
            const passengerOrderStatus =
              OrderStatusResponse.data.order_details?.passenger_order_status;
            const riderRouteTo =
              OrderStatusResponse.data.order_details?.route_to;
            const rideTripId = OrderStatusResponse.data.order_details?.trip;

            if (
              riderOrderStatus.toLowerCase() === "pick up" &&
              (passengerOrderStatus.toLowerCase() === "pending" ||
                passengerOrderStatus.toLowerCase() !== "on transit")
            ) {
              setRideStatusObj({
                status: "pickup",
                message: `The rider has started your ride to ${riderRouteTo}.`,
                tripId: rideTripId,
              });
            } else if (
              riderOrderStatus.toLowerCase() === "on transit" &&
              passengerOrderStatus.toLowerCase() === "on transit"
            ) {
              setRideStatusObj({
                status: "On Transit",
                message: `Ride On Transit to ${riderRouteTo}.`,
                tripId: rideTripId,
              });
            } else if (
              riderOrderStatus.toLowerCase() === "completed" &&
              passengerOrderStatus.toLowerCase() === "on transit"
            ) {
              setRideStatusObj({
                status: "Completed",
                message: `The rider has completed your ride to ${riderRouteTo}.`,
                tripId: rideTripId,
              });
            }
          }
        } catch (error) {
          console.error(`Error: ${error}`);
        } finally {
          dispatch(toggleLoader(false));
        }
      }
    };

    checkOrderStatus();
  }, [navigate, token]);

  return (
    <div className="overflow-x-hidden">
      <Loader />
      <div className="flex justify-center w-full">
        <Notification />
        <OrderAcceptedOrDeclinedNotification
          setIsWaitForRider={setIsWaitForRider}
        />
        <TripNotification rideStatusObj={rideStatusObj} />
        <PassengerWaitForRiderNotification
          isWaitForRider={isWaitForRider}
          isWaitForRiderMessage={isWaitForRiderMessage}
        />
        <RiderNotification />
        <MessageNotification />
        {/* <DriverRideRequestPopup /> */}
        {/* <DriverCounterOfferPopup /> */}
      </div>
      <Routes>
        <Route path="/" element={<Passengers />} />
        <Route path="/togo-events" element={<Events />} />
        <Route path="/tour" element={<Tour />} />
        <Route path="/create-tour" element={<TourSetup />} />
        <Route path="/update-tour/:id" element={<UpdateTour />} />
        <Route path="/register-tour/:id" element={<TourBooking />} />
        <Route path="/tour-list" element={<TourList />} />
        <Route
          path="/tour/confirm_payment_status"
          element={<TourPaymentStatus />}
        />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/tour/tour_ticket/:trxref" element={<TicketPreview />} />
        <Route path="/drive-and-earn" element={<DriveAndEarn />} />
        <Route path="/onboarding" element={<OnBoarding />} />
        <Route path="/register-events" element={<EventRegistration />} />
        <Route path="/404" element={<NotFound />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup/passenger" element={<PassengerSignup />} />
        <Route path="/signup/rider" element={<RiderSignup />} />
        <Route
          path="/signup/event-organizer"
          element={<EventOrganizerSignup />}
        />
        <Route path="/signup/tour-guide" element={<TourGuideSignup />} />
        <Route path="/signup/v1/passenger" element={<PassengerV1Signup />} />
        {/* v1 login for Event Organisers, Tour Guides & Passengers (separate from /signin) */}
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route
          path="/signup/event-organizer/verification"
          element={<EventOrganizerVerification />}
        />
        <Route
          path="/signup/tour-guide/verification"
          element={<TourGuideVerification />}
        />
        <Route
          path="/signup/v1/passenger/verification"
          element={<PassengerV1Verification />}
        />

        <Route path="/admin/signin" element={<AdminSignin />} />
        <Route
          path="/admin/forgot-password"
          element={<AdminForgotPassword />}
        />
        <Route path="/admin/reset-password" element={<AdminResetPassword />} />

        {/* NEW PAYMENT CALLBACK URL */}

        <Route path="/payment/callback" element={<PaymentCallback />} />

        {/* NEW PAYMENT CALLBACK URL */}

        {/* Public shareable event page — anyone with the link can preview; booking requires Explorer login */}
        <Route path="/events/:eventId" element={<EventAttendeeEventDetails />} />
        <Route path="/event/:eventId" element={<EventAttendeeEventDetails />} />

        {/* Event attendee mobile dashboard — protected for Passengers */}
        <Route
          path="/admin/dashboard/event-attendees"
          element={<RequireAuth allowedUserTypes={[USER_TYPES.PASSENGER]} />}
        >
          <Route index element={<EventAttendeesDashboard />} />
          <Route path="explore" element={<EventAttendeesExplore />} />
          <Route path="bookings" element={<EventAttendeeBookings />} />
          <Route
            path="bookings/:bookingId"
            element={<EventAttendeeBookingDetails />}
          />
          <Route
            path="events/:eventId"
            element={<EventAttendeeEventDetails />}
          />
          <Route
            path="events/:eventId/book"
            element={<EventAttendeeTicketBooking />}
          />
          <Route
            path="events/:eventId/ticket"
            element={<EventAttendeeTicketPass />}
          />
          <Route
            path="events/:eventId/book-ride"
            element={<EventAttendeeRideOptions />}
          />
          <Route
            path="settings"
            element={
              <PassengerV1Settings navItems={EVENT_ATTENDEE_NAV_ITEMS} />
            }
          />
        </Route>

        {/* Tourist mobile dashboard — protected for Passengers */}
        <Route
          path="/admin/dashboard/tourists"
          element={<RequireAuth allowedUserTypes={[USER_TYPES.PASSENGER]} />}
        >
          <Route index element={<TouristDashboard />} />
          <Route path="explore" element={<TouristExplore />} />
          <Route path="bookings" element={<TouristBookings />} />
          <Route
            path="bookings/:bookingId"
            element={<TouristBookingDetails />}
          />
          <Route path="saved" element={<TouristSaved />} />
          <Route path="tours/:tourId" element={<TouristTourDetails />} />
          <Route
            path="tours/:tourId/book"
            element={<TouristPackageBooking />}
          />
          <Route path="tours/:tourId/checkout" element={<TouristCheckout />} />
          <Route
            path="settings"
            element={<PassengerV1Settings navItems={TOURIST_NAV_ITEMS} />}
          />
        </Route>

        {/* Event organiser mobile dashboard */}
        <Route
          path="/admin/dashboard/event-organizers"
          element={
            <RequireAuth allowedUserTypes={[USER_TYPES.EVENT_ORGANIZER]}>
              <EventOrganizerDashboard />
            </RequireAuth>
          }
        />
        {/* Tour guide mobile dashboard */}
        <Route
          path="/admin/dashboard/tour-guide"
          element={
            <RequireAuth allowedUserTypes={[USER_TYPES.TOUR_GUIDE]}>
              <EventTourGuideDashboard />
            </RequireAuth>
          }
        />
        {/* Passenger mobile dashboard & nested routes */}
        <Route
          path="/admin/dashboard/passenger"
          element={<RequireAuth allowedUserTypes={[USER_TYPES.PASSENGER]} />}
        >
          <Route index element={<PassengerDashboard />} />
          <Route
            path="order"
            element={
              <PassengerSectionPlaceholder
                title="Order a Ride"
                description="Ride booking flow coming soon."
              />
            }
          />
          <Route path="tickets" element={<PassengerV1Tickets />} />
          <Route
            path="payment-callback"
            element={<EventAttendeeTicketPass />}
          />
          <Route path="settings" element={<PassengerV1Settings />} />
          <Route
            path="settings/edit-profile"
            element={<PassengerV1EditProfile />}
          />
          <Route path="settings/trips" element={<PassengerV1Trips />} />
          <Route
            path="settings/payment"
            element={
              <PassengerSectionPlaceholder
                title="Payment Method"
                description="Manage your saved payment methods here soon."
              />
            }
          />
          <Route
            path="settings/promotion"
            element={
              <PassengerSectionPlaceholder
                title="Promotion"
                description="View and apply promo codes here soon."
              />
            }
          />
          <Route
            path="settings/support"
            element={
              <PassengerSectionPlaceholder
                title="Support"
                description="Contact To-Go support here soon."
              />
            }
          />
          <Route
            path="settings/about"
            element={
              <PassengerSectionPlaceholder
                title="About"
                description="Learn more about To-Go Mobility."
              />
            }
          />
          <Route path="rides" element={<PassengerV1Trips />} />
          <Route
            path="tours"
            element={
              <PassengerSectionPlaceholder
                title="Tours"
                description="Discover and book tours here soon."
              />
            }
          />
        </Route>
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute roles={["admin", "partner"]}>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/dashboard/rides"
          element={
            // <ProtectedRoute roles={["admin", "partner"]}>
            <TotalRides />
            // </ProtectedRoute>
          }
        />
        {/* Event organiser pages — only logged-in event organisers */}
        <Route
          element={
            <RequireAuth allowedUserTypes={[USER_TYPES.EVENT_ORGANIZER]} />
          }
        >
          {/* NOTE: never reached — the EventOrganizerDashboard route above
              uses the same path and React Router picks the first one. */}
          <Route
            path="/admin/dashboard/event-organizers"
            element={<EventOrganizers />}
          />
          <Route
            path="/admin/dashboard/event-organizers/create"
            element={<CreateEvent />}
          />
          <Route
            path="/admin/dashboard/event-organizers/create/details"
            element={<CreateEventDetails />}
          />
          <Route
            path="/admin/dashboard/event-organizers/events"
            element={<ManageEvents />}
          />
          <Route
            path="/admin/dashboard/event-organizers/events/:eventId"
            element={<EventTicketDetails />}
          />
          <Route
            path="/admin/dashboard/event-organizers/events/:eventId/edit"
            element={<CreateEvent />}
          />
          <Route
            path="/admin/dashboard/event-organizers/events/:eventId/edit/details"
            element={<CreateEventDetails />}
          />
          <Route
            path="/admin/dashboard/event-organizers/tickets"
            element={<EventTickets />}
          />
          <Route
            path="/admin/dashboard/event-organizers/tickets/:ticketId"
            element={<EventTicketDetails />}
          />
          <Route
            path="/admin/dashboard/event-organizers/tickets/:ticketId/analytics"
            element={<RideBookingAnalytics />}
          />
          <Route
            path="/admin/dashboard/event-organizers/tickets/:ticketId/payment-history"
            element={<PaymentHistory />}
          />
          <Route
            path="/admin/dashboard/event-organizers/tickets/:ticketId/payment-history/:bookingId"
            element={<PaymentBookingDetails />}
          />
          <Route
            path="/admin/dashboard/event-organizers/settings"
            element={<EventOrganizerSettings />}
          />
          <Route
            path="/admin/dashboard/event-organizers/settings/edit-profile"
            element={
              <PassengerV1EditProfile backPath="/admin/dashboard/event-organizers/settings" />
            }
          />
          <Route
            path="/admin/dashboard/event-organizers/settings/settlement"
            element={<EventOrganizerSettlement />}
          />
        </Route>
        <Route
          path="/admin/ride-analytics"
          element={
            <ProtectedRoute roles={["admin", "partner"]}>
              <RideAnalytics />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/events"
          element={
            <ProtectedRoute roles={["admin", "partner"]}>
              <AdminEvents />
            </ProtectedRoute>
          }
        />

        {/* <Route
          path="/admin/permissions"
          element={
            <ProtectedRoute role="admin">
              <Permission />
            </ProtectedRoute>
          }
        /> */}

        <Route
          path="/admin/user-analytics"
          element={
            <ProtectedRoute roles={["admin", "partner"]} governmentPartnerOnly>
              <UserAnalytics />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/user-analytics/:userId"
          element={
            <ProtectedRoute roles={["admin", "partner"]} governmentPartnerOnly>
              <PassengerProfile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/financial-analytics"
          element={
            <ProtectedRoute roles={["admin", "partner"]}>
              <FinancialAnalytics />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/driver-analytics"
          element={
            <ProtectedRoute roles={["admin", "partner"]}>
              <DriverAnalytics />
            </ProtectedRoute>
          }
        />
        {/* <Route
          path="/admin/driver-analytics/leaderboard"
          element={
            <ProtectedRoute role="admin">
              <Leaderboard />
            </ProtectedRoute>
          }
        /> */}

        <Route
          path="/admin/driver-analytics/:driverId"
          element={
            <ProtectedRoute roles={["admin", "partner"]}>
              <DriverProfile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/driver-analytics/:driverId/all-rides"
          element={
            <ProtectedRoute roles={["admin", "partner"]}>
              <AllRidesByDriver />
            </ProtectedRoute>
          }
        />

        {/* <Route
          path="/admin/operation-metrics"
          element={
            <ProtectedRoute role="admin">
              <OperationMetrics />
            </ProtectedRoute>
          }
        /> */}

        {/* <Route
          path="/admin/reports"
          element={
            <ProtectedRoute role="admin">
              <Reports />
            </ProtectedRoute>
          }
        /> */}

        <Route
          path="/admin/prompt-cards"
          element={
            <ProtectedRoute role="admin">
              <PromptCards />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/prompt-cards/set-prompt"
          element={
            <ProtectedRoute role="admin">
              <SetPrompt />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/prompt-cards/:id"
          element={
            <ProtectedRoute role="admin">
              <PromptCardEdit />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/tour-by-togo"
          element={
            <ProtectedRoute roles={["admin", "partner"]}>
              <TourByTogo />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/Partner-analytics"
          element={
            <ProtectedRoute role="admin">
              <PartnerAnalytics />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/api-integration"
          element={
            <ProtectedRoute role="partner">
              <PartnerApiIntegration />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/api-integration/endpoints"
          element={
            <ProtectedRoute role="partner">
              <PartnerApiEndpoints />
            </ProtectedRoute>
          }
        />

        {/* NYSC Analytics */}
        <Route
          path="/admin/nysc-analytics"
          element={
            <ProtectedRoute roles={["admin", "partner"]}>
              <NyscOverview />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/partner-routes"
          element={
            <ProtectedRoute roles={["admin", "partner"]}>
              <PartnerOverview />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/partner-routes/bookings"
          element={
            <ProtectedRoute roles={["admin", "partner"]}>
              <PartnerBookings />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/partner-routes/routes"
          element={
            <ProtectedRoute roles={["admin", "partner"]}>
              <PartnerRoutes />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/partner-routes/schedules"
          element={
            <ProtectedRoute roles={["admin", "partner"]}>
              <PartnerSchedules />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/partner-routes/schedules/:scheduleId"
          element={
            <ProtectedRoute roles={["admin", "partner"]}>
              <PartnerScheduleDetail />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/partner-routes/revenue"
          element={
            <ProtectedRoute roles={["admin", "partner"]}>
              <PartnerRevenue />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/nysc-analytics/bookings"
          element={
            <ProtectedRoute roles={["admin", "partner"]}>
              <NyscBookings />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/nysc-analytics/routes"
          element={
            <ProtectedRoute roles={["admin"]}>
              <NyscRoutes />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/nysc-analytics/schedules"
          element={
            <ProtectedRoute roles={["admin", "partner"]}>
              <NyscSchedules />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/nysc-analytics/schedules/:scheduleId"
          element={
            <ProtectedRoute roles={["admin", "partner"]}>
              <NyscScheduleDetail />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/nysc-analytics/revenue"
          element={
            <ProtectedRoute roles={["admin", "partner"]}>
              <NyscRevenue />
            </ProtectedRoute>
          }
        />
        {/* <Route
          path="/admin/email-ads"
          element={
            <ProtectedRoute role="admin">
              <EmailAds />
            </ProtectedRoute>
          }
        /> */}

        <Route
          path="/signup/passenger/verification/:userId"
          element={<PassengerVerification />}
        />

        <Route
          path="/signup/rider/verification/:userId"
          element={<RiderVerification />}
        />
        <Route path="/forgetpassword" element={<ForgetPassword />} />
        <Route
          path="/forgetpassword/verifyOtp/:userId"
          element={<VerifyOTP />}
        />
        <Route
          path="/reset_password/:userId/:token"
          element={<ChangePassword />}
        />

        <Route
          path="/passenger/home"
          element={
            <ProtectedRoute role="passenger">
              <PassengerHome />
            </ProtectedRoute>
          }
        />
        <Route
          path="/passenger/order"
          element={
            <ProtectedRoute role="passenger">
              <PassengerOrder />
            </ProtectedRoute>
          }
        />
        <Route
          path="/passenger/tickets"
          element={
            <ProtectedRoute role="passenger">
              <PassengerTicket />
            </ProtectedRoute>
          }
        />
        <Route
          path="/passenger/settings"
          element={
            <ProtectedRoute role="passenger">
              <PassengerSettings />
            </ProtectedRoute>
          }
        />
        <Route
          path="/passenger/inbox"
          element={
            <ProtectedRoute role={"passenger"}>
              <PassengerInbox />
            </ProtectedRoute>
          }
        />
        <Route
          path="/passenger/available_rides"
          element={
            <ProtectedRoute role="passenger">
              <AvailableRides />
            </ProtectedRoute>
          }
        />
        <Route
          path="/passenger/available_rides/:userId"
          element={
            <ProtectedRoute role="passenger">
              <SelectedRide
                setIsWaitForRider={setIsWaitForRider}
                setIsWaitForRiderMessage={setIsWaitForRiderMessage}
              />
            </ProtectedRoute>
          }
        />
        <Route
          path="/passenger/proceed_to_pay/:tripId"
          element={
            <ProtectedRoute role="passenger">
              <ProceedToPay />
            </ProtectedRoute>
          }
        />
        <Route
          path="/passenger/request-ride"
          element={
            <ProtectedRoute role="passenger">
              <RequestRide
                setIsWaitForRider={setIsWaitForRider}
                setIsWaitForRiderMessage={setIsWaitForRiderMessage}
              />
            </ProtectedRoute>
          }
        />
        <Route
          path="/passenger/inbox/message/:id"
          element={
            <ProtectedRoute role="passenger">
              <MessageRider />
            </ProtectedRoute>
          }
        />
        <Route
          path="/passenger/inbox/message/*"
          element={
            <ProtectedRoute role="passenger">
              <MessageRider />
            </ProtectedRoute>
          }
        />
        <Route
          path="/passenger/settings/trips"
          element={
            <ProtectedRoute role="passenger">
              <PassengerTrips />
            </ProtectedRoute>
          }
        />
        <Route
          path="/passenger/settings/support"
          element={
            <ProtectedRoute role="passenger">
              <PassengerSupport />
            </ProtectedRoute>
          }
        />
        <Route
          path="/passenger/payment"
          element={
            <ProtectedRoute role="passenger">
              <PassengerPayment />
            </ProtectedRoute>
          }
        />
        <Route
          path="/passenger/settings/payment"
          element={
            <ProtectedRoute role="passenger">
              <PaymentSettings />
            </ProtectedRoute>
          }
        />
        <Route
          path="/passenger/settings/profile"
          element={
            <ProtectedRoute role="passenger">
              <EditProfile role={true} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/passenger/settings/promotion"
          element={
            <ProtectedRoute role="passenger">
              <Promotion />
            </ProtectedRoute>
          }
        />
        <Route
          path="/passenger/confirm_payment_status"
          element={
            <ProtectedRoute role="passenger">
              <ConfirmPaymentStatus />
            </ProtectedRoute>
          }
        />
        <Route
          path="/passenger/ride_ticket/:ref"
          element={
            <ProtectedRoute role="passenger">
              <RideTicket />
            </ProtectedRoute>
          }
        />

        <Route
          path="/rider/home"
          element={
            <ProtectedRoute role={"rider"}>
              <RiderHome />
            </ProtectedRoute>
          }
        />
        <Route
          path="/rider/orders"
          element={
            <ProtectedRoute role={"rider"}>
              <RiderOrder />
            </ProtectedRoute>
          }
        />
        <Route
          path="/rider/rides"
          element={
            <ProtectedRoute role={"rider"}>
              <RiderRides />
            </ProtectedRoute>
          }
        />
        <Route
          path="/rider/settings"
          element={
            <ProtectedRoute role={"rider"}>
              <RiderSettings />
            </ProtectedRoute>
          }
        />
        <Route
          path="/rider/settings/profile"
          element={
            <ProtectedRoute role={"rider"}>
              <EditProfile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/rider/settings/vehicle"
          element={
            <ProtectedRoute role={"rider"}>
              <RiderVehicle />
            </ProtectedRoute>
          }
        />
        <Route
          path="/rider/settings/settlement"
          element={
            <ProtectedRoute role={"rider"}>
              <RiderSettlement />
            </ProtectedRoute>
          }
        />
        <Route
          path="/rider/settings/routes"
          element={
            <ProtectedRoute role={"rider"}>
              <RiderRoutesSettings />
            </ProtectedRoute>
          }
        />
        <Route
          path="/rider/settings/bus-stops"
          element={
            <ProtectedRoute role={"rider"}>
              <RiderBusStops />
            </ProtectedRoute>
          }
        />
        <Route
          path="/rider/settings/support"
          element={
            <ProtectedRoute role={"rider"}>
              <RiderSupport />
            </ProtectedRoute>
          }
        />
        <Route
          path="/rider/settings/trips"
          element={
            <ProtectedRoute role={"rider"}>
              <RiderTrips />
            </ProtectedRoute>
          }
        />
        <Route
          path="/rider/inbox"
          element={
            <ProtectedRoute role={"rider"}>
              <RiderInbox />
            </ProtectedRoute>
          }
        />
        <Route
          path="/rider/inbox/message/:passengerId"
          element={
            <ProtectedRoute role={"rider"}>
              <RiderMessageDetails />
            </ProtectedRoute>
          }
        />
        <Route
          path="/rider/inbox/call/:userId"
          element={
            <ProtectedRoute role={"rider"}>
              <RiderMakeACall />
            </ProtectedRoute>
          }
        />
        <Route
          path="/rider/routes"
          element={
            <ProtectedRoute role={"rider"}>
              <RiderRoutes previousRoute={"home"} />
            </ProtectedRoute>
          }
        />

        <Route path="/privacy-policy" element={<Policy />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
};

export default App;
