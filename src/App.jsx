// Libraries
import { Route, Routes } from 'react-router-dom';
import Loader from './components/common/Loader';
// Components (Routes)
import OnBoarding from './components/auth/OnBoarding';
import SignIn from './components/auth/SignIn';
import PassengerSignup from './components/auth/Passenger';
import RiderSignup from './components/auth/Rider';
import PassengerVerification from './components/auth/PassengerVerification';
import RiderVerification from './components/auth/RiderVerification';
import ForgetPassword from './components/auth/ForgetPassword';
import ChangePassword from './components/auth/ChangePassword';
import ProtectedRoute from './components/auth/ProtectedRoute';
import PassengerHome from './components/passenger/Home';
import PassengerOrder from './components/passenger/Order';
import PassengerTicket from './components/passenger/Ticket';
import PassengerSettings from './components/passenger/Settings';
import RiderHome from './components/Rider/Home';
import RiderOrder from './components/Rider/Orders';
import RiderInbox from './components/Rider/Inbox';
import RiderMessageDetails from './components/Rider/MessagePassenger';
import RiderMakeACall from './components/Rider/MakeACall';
import RiderRoutes from './components/Rider/Routes';
import RiderRides from './components/Rider/Rides';
import RiderSettings from './components/Rider/Settings';
import EditProfile from './components/common/EditProfile';
import RiderVehicle from './components/Rider/Vehicle';
import RiderSettlement from './components/Rider/Settlement';
import RiderRoutesSettings from './components/Rider/RoutesSettings';
import RiderBusStops from './components/Rider/BusStops';
import RiderTrips from './components/Rider/Trips';
import Notification from './components/common/Notification';
import { useDispatch } from 'react-redux';
import { updateUser } from './reducers/userReducer';
import { useHttpErrorInterceptor } from './utils';
import VerifyOTP from './components/auth/VerifyOTP';
import AvailableRides from './components/passenger/AvailableRides';
import SelectedRide from './components/passenger/SelectedRide';
import NotFound from './components/common/NotFound';
import PassengerPayment from './components/passenger/Payment';
import Promotion from './components/passenger/Promotion';
import ProceedToPay from './components/passenger/ProceedToPay';
import LargeSizedNotification from './components/common/LargeSizedNotification';
import PaymentNotification from './components/Rider/PaymentNotification';
import TripNotification from './components/passenger/TripNotification';
import ConfirmPaymentStatus from './components/passenger/ConfirmPaymentStatus';
import RideTicket from './components/passenger/RideTicket';
import MessageRider from './components/passenger/MessageRider';
import PaymentSettings from './components/passenger/PaymentSettings';
import PassengerTrips from './components/passenger/Trips';
import Support from './components/passenger/Support';
// import { useEffect } from "react";

function App() {
  useHttpErrorInterceptor();
  const dispatch = useDispatch();


  if (window.localStorage.getItem('TogoUserData')) {
    const { token, user } = JSON.parse(
      window.localStorage.getItem('TogoUserData')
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
        <PaymentNotification />
      </div>
      <Routes>
        <Route path="/" element={<OnBoarding />} />
        <Route path="/404" element={<NotFound />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup/passenger" element={<PassengerSignup />} />
        <Route path="/signup/rider" element={<RiderSignup />} />
        <Route
          path="/signup/passenger/verification/:userId"
          element={<PassengerVerification />}
        />
        <Route
          path="/passenger/payment/:tripId"
          element={<PassengerPayment />}
        />
        <Route
          path="/passenger/settings/payment"
          element={<PaymentSettings />}
        />
         <Route
          path="/passenger/settings/profile"
          element={
              <EditProfile role={true} />
          }
        />
         <Route
          path="/passenger/settings/promotion"
          element={
              <Promotion />
          }
        />

         <Route
          path="/passenger/confirm_payment_status"
          element={
              <ConfirmPaymentStatus />
          }
        />

         <Route
          path="/passenger/ride_ticket/:ref"
          element={
              <RideTicket />
          }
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
        <Route path="/passenger/home" element={<PassengerHome />} />
        <Route path="/passenger/order" element={<PassengerOrder />} />
        <Route path="/passenger/tickets" element={<PassengerTicket />} />
        <Route path="/passenger/settings" element={<PassengerSettings />} />
        <Route path="/passenger/available_rides" element={<AvailableRides />} />
        <Route
          path="/passenger/available_rides/:userId"
          element={<SelectedRide />}
        />
        <Route
          path="/passenger/proceed_to_pay/:tripId"
          element={<ProceedToPay />}
        />

        <Route
          path="/passenger/message_rider"
          element={<MessageRider />}
        />

        <Route
          path="/passenger/settings/trips"
          element={<PassengerTrips />}
        />

        <Route
          path="/passenger/settings/support"
          element={<Support />}
        />
       

        <Route
          path="/rider/home"
          element={
            <ProtectedRoute role={'rider'}>
              <RiderHome />
            </ProtectedRoute>
          }
        />
        <Route
          path="/rider/orders"
          element={
            <ProtectedRoute role={'rider'}>
              <RiderOrder />
            </ProtectedRoute>
          }
        />
        <Route
          path="/rider/rides"
          element={
            <ProtectedRoute role={'rider'}>
              <RiderRides />
            </ProtectedRoute>
          }
        />
        <Route
          path="/rider/settings"
          element={
            <ProtectedRoute role={'rider'}>
              <RiderSettings />
            </ProtectedRoute>
          }
        />
        <Route
          path="/rider/settings/profile"
          element={
            <ProtectedRoute role={'rider'}>
              <EditProfile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/rider/settings/vehicle"
          element={
            <ProtectedRoute role={'rider'}>
              <RiderVehicle />
            </ProtectedRoute>
          }
        />
        <Route
          path="/rider/settings/settlement"
          element={
            <ProtectedRoute role={'rider'}>
              <RiderSettlement />
            </ProtectedRoute>
          }
        />
        <Route
          path="/rider/settings/routes"
          element={
            <ProtectedRoute role={'rider'}>
              <RiderRoutesSettings />
            </ProtectedRoute>
          }
        />
        <Route
          path="/rider/settings/bus-stops"
          element={
            <ProtectedRoute role={'rider'}>
              <RiderBusStops />
            </ProtectedRoute>
          }
        />
        <Route
          path="/rider/settings/trips"
          element={
            <ProtectedRoute role={'rider'}>
              <RiderTrips />
            </ProtectedRoute>
          }
        />
        <Route
          path="/rider/inbox"
          element={
            <ProtectedRoute role={'rider'}>
              <RiderInbox />
            </ProtectedRoute>
          }
        />
        <Route
          path="/rider/inbox/message/:passengerId"
          element={
            <ProtectedRoute role={'rider'}>
              <RiderMessageDetails />
            </ProtectedRoute>
          }
        />
        <Route
          path="/rider/inbox/call/:userId"
          element={
            <ProtectedRoute role={'rider'}>
              <RiderMakeACall />
            </ProtectedRoute>
          }
        />
        <Route
          path="/rider/routes"
          element={
            // <ProtectedRoute role={'rider'}>
            <RiderRoutes previousRoute={'home'} />
            // </ProtectedRoute>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
