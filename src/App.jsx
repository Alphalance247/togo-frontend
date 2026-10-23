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
import RegulatorAnalytics from "./pages/admin/dashboard/RegulatorAnalytics";
import RegulatorApiIntegration from "./pages/admin/dashboard/RegulatorApiIntegration";
import NyscOverview from "./pages/admin/dashboard/nysc/NyscOverview";
import NyscBookings from "./pages/admin/dashboard/nysc/NyscBookings";
import NyscRoutes from "./pages/admin/dashboard/nysc/NyscRoutes";
import NyscRevenue from "./pages/admin/dashboard/nysc/NyscRevenue";
import NyscSchedules from "./pages/admin/dashboard/nysc/NyscSchedules";
import NyscScheduleDetail from "./pages/admin/dashboard/nysc/NyscScheduleDetail";
import AdminEvents from "./pages/admin/dashboard/AdminEvents";
import TourByTogo from "./pages/admin/dashboard/TourByTogo";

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
      if (
        window.location.pathname.includes("/passenger") &&
        !window.location.pathname.includes("/signup/passenger")
      ) {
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

        <Route path="/admin/signin" element={<AdminSignin />} />
        <Route
          path="/admin/forgot-password"
          element={<AdminForgotPassword />}
        />
        <Route path="/admin/reset-password" element={<AdminResetPassword />} />

        {/* NEW PAYMENT CALLBACK URL */}

        <Route path="/payment/callback" element={<PaymentCallback />} />

        {/* NEW PAYMENT CALLBACK URL */}

        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute roles={["admin", "regulator"]}>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/dashboard/rides"
          element={
            <ProtectedRoute roles={["admin", "regulator"]}>
              <TotalRides />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/ride-analytics"
          element={
            <ProtectedRoute roles={["admin", "regulator"]}>
              <RideAnalytics />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/events"
          element={
            <ProtectedRoute roles={["admin", "regulator"]}>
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
            <ProtectedRoute roles={["admin", "regulator"]}>
              <UserAnalytics />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/user-analytics/:userId"
          element={
            <ProtectedRoute roles={["admin", "regulator"]}>
              <PassengerProfile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/financial-analytics"
          element={
            <ProtectedRoute roles={["admin", "regulator"]}>
              <FinancialAnalytics />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/driver-analytics"
          element={
            <ProtectedRoute roles={["admin", "regulator"]}>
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
            <ProtectedRoute roles={["admin", "regulator"]}>
              <DriverProfile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/driver-analytics/:driverId/all-rides"
          element={
            <ProtectedRoute roles={["admin", "regulator"]}>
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
            <ProtectedRoute roles={["admin", "regulator"]}>
              <TourByTogo />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/regulator-analytics"
          element={
            <ProtectedRoute role="admin">
              <RegulatorAnalytics />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/api-integration"
          element={
            <ProtectedRoute role="regulator">
              <RegulatorApiIntegration />
            </ProtectedRoute>
          }
        />

        {/* NYSC Analytics */}
        <Route
          path="/admin/nysc-analytics"
          element={
            <ProtectedRoute roles={["admin"]}>
              <NyscOverview />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/nysc-analytics/bookings"
          element={
            <ProtectedRoute roles={["admin"]}>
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
            <ProtectedRoute roles={["admin"]}>
              <NyscSchedules />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/nysc-analytics/schedules/:scheduleId"
          element={
            <ProtectedRoute roles={["admin"]}>
              <NyscScheduleDetail />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/nysc-analytics/revenue"
          element={
            <ProtectedRoute roles={["admin"]}>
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
