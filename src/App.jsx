// Libraries
import { Route, Routes } from "react-router-dom";
import Loader from "./components/common/Loader";
// Components (Routes)
import LandingPage from './pages/website/LandingPage'
import OnBoarding from "./components/auth/OnBoarding";
import SignIn from "./components/auth/SignIn";
import PassengerSignup from "./components/auth/PassengerSignup";
import RiderSignup from "./components/auth/RiderSignup";
import PassengerVerification from "./components/auth/PassengerVerification";
import RiderVerification from "./components/auth/RiderVerification";
import ForgetPassword from "./components/auth/ForgetPassword";
import ChangePassword from "./components/auth/ChangePassword";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import PassengerHome from "./components/passenger/Home";
import PassengerOrder from "./components/passenger/Order";
import PassengerTicket from "./components/passenger/Ticket";
import PassengerSettings from "./components/passenger/Settings";
import PassengerInbox from "./components/passenger/Inbox";
import RiderHome from "./components/Rider/Home";
import RiderOrder from "./components/Rider/Orders";
import RiderInbox from "./components/Rider/Inbox";
import RiderMessageDetails from "./components/Rider/MessagePassenger";
import RiderMakeACall from "./components/Rider/MakeACall";
import RiderRoutes from "./components/Rider/Routes";
import RiderRides from "./components/Rider/Rides";
import RiderSettings from "./components/Rider/Settings";
import EditProfile from "./components/common/EditProfile";
import RiderVehicle from "./components/Rider/Vehicle";
import RiderSettlement from "./components/Rider/Settlement";
import RiderRoutesSettings from "./components/Rider/RoutesSettings";
import RiderBusStops from "./components/Rider/BusStops";
import RiderTrips from "./components/Rider/Trips";
import Notification from "./components/common/Notification";
import { useDispatch } from "react-redux";
import { updateUser } from "./reducers/userReducer";
import { useHttpErrorInterceptor } from "./utils";
import VerifyOTP from "./components/auth/VerifyOTP";
import AvailableRides from "./components/passenger/AvailableRides";
import SelectedRide from "./components/passenger/SelectedRide";
import NotFound from "./components/common/NotFound";
import PassengerPayment from "./components/passenger/Payment";
import Promotion from "./components/passenger/Promotion";
import ProceedToPay from "./components/passenger/ProceedToPay";
import LargeSizedNotification from "./components/common/LargeSizedNotification";
import RiderNotification from "./components/Rider/RiderNotification";
import TripNotification from "./components/passenger/TripNotification";
import ConfirmPaymentStatus from "./components/passenger/ConfirmPaymentStatus";
import RideTicket from "./components/passenger/RideTicket";
import MessageRider from "./components/passenger/MessageRider";
import PaymentSettings from "./components/passenger/PaymentSettings";
import PassengerTrips from "./components/passenger/Trips";
import PassengerSupport from "./components/passenger/Support";
import RiderSupport from "./components/Rider/Support";
import MessageNotification from "./components/common/MessageNotification";
import Policy from "./components/common/Policy";
// import { useEffect } from "react";

function App() {
  useHttpErrorInterceptor();
  const dispatch = useDispatch();

  if (window.localStorage.getItem("TogoUserData")) {
    const { token, user } = JSON.parse(
      window.localStorage.getItem("TogoUserData")
    );
    dispatch(updateUser({ token, user }));
  }

  return (
    <div className="overflow-x-hidden">
      <Loader />
      <div className="w-full flex justify-center">
        <Notification />
        <LargeSizedNotification />
        <TripNotification />
        <RiderNotification />
        <MessageNotification />
      </div>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/onboarding" element={<OnBoarding />} />
        <Route path="/404" element={<NotFound />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup/passenger" element={<PassengerSignup />} />
        <Route path="/signup/rider" element={<RiderSignup />} />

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
              <SelectedRide />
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
          path="/passenger/payment/:tripId"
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
}

export default App;
