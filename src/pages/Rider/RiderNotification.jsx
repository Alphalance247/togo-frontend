import { useState, useEffect, useRef } from "react";
import riderPic from "../../../assets/message-profile-pic-3.png";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { riderSocket } from "../../services/websocket";
import DriverRideRequestPopup from "./DriverRideRequestPopup";

// import { newTripNotification } from "../../reducers/tripNotification.reducer";

const riderNotification = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [message, setMessage] = useState("");
  const [tripId, setTripId] = useState("");
  const [picture, setPicture] = useState("");
  const [notificationType, setNotificationType] = useState("");
  const [showRideRequest, setShowRideRequest] = useState(false);
  const [rideRequestData, setRideRequestData] = useState({
    rideRequestId: "",
    passengerName: "",
    price: "",
    pickupLocation: "",
    destination: "",
    timestamp: "",
  });
  // Queue to store pending ride requests
  const [pendingRideRequests, setPendingRideRequests] = useState([]);
  const { user, token } = useSelector((state) => state.user);
  const userType = user?.user_type;

  const setupWebSocket = () => {
    const socket = riderSocket(token);

    socket.onopen = () => {
      console.log("Connected to rider WebSocket server");
    };

    socket.onmessage = (event) => {
      console.log("WebSocket Message:", event);
      const parsedMessage = JSON.parse(event.data);
      console.log(parsedMessage.type === "notify.rider.payment");

      if (parsedMessage.type === "notify.rider.payment") {
        setNotificationType("payment");
        const {
          message,
          trip_id,
          data: { user_picture },
        } = parsedMessage;

        const paymentInfo = {
          paymentMessage: message,
          tripId: trip_id,
          picture: user_picture,
        };

        setMessage(message);
        setTripId(trip_id);
        setPicture(paymentInfo?.picture);
        setIsVisible(true);
      }

      if (parsedMessage.type === "notify.rider.order") {
        console.log("order made");
        setNotificationType("order");
        const {
          message,
          data: { user_picture },
        } = parsedMessage;

        const orderInfo = {
          orderMessage: message,
          picture: user_picture,
        };

        setMessage(message);
        setPicture(orderInfo.picture);
        setIsVisible(true);
      }

      if (parsedMessage.type === "notify_rider_new_ride_request") {
        console.log("new ride request received");
        const {
          ride_request_id,
          passenger_name,
          price,
          pickup_location,
          destination,
          timestamp,
        } = parsedMessage.data;


        // If a popup is already showing, queue this request
        if (showRideRequest) {
          setPendingRideRequests(prev => [...prev, {
            rideRequestId: ride_request_id,
            passengerName: passenger_name,
            price: price,
            pickupLocation: pickup_location,
            destination: destination,
            timestamp: timestamp,
            message: `New ride request from ${passenger_name}`
          }]);
          return;
        }

        // Set the notification message and show it as a notification first
        setNotificationType("ride_request");
        setMessage( `New ride request from ${passenger_name}`);
        setPicture(null);
        
        setRideRequestData({
          rideRequestId: ride_request_id,
          passengerName: passenger_name,
          price: price,
          pickupLocation: pickup_location,
          destination: destination,
          timestamp: timestamp,
        });
        
        setIsVisible(true);
      }
    };

    socket.onerror = (error) => {
      console.error("Rider WebSocket error:", error);
    };

    socket.onclose = () => {
      console.log("Disconnected from Rider WebSocket server");
    };

    // Clean up WebSocket connection on component unmount
    return () => {
      if (socket.readyState === 1) socket.close();
    };
  };

  const initializeNotification = () => {
    if (userType !== "rider") return;

    return setupWebSocket();
  };

  useEffect(() => {
    const cleanup = initializeNotification();

    // Cleanup function
    return () => {
      if (cleanup) cleanup();
    };
  }, [token, userType]);

  // Handle ride request popup closing
  const handleRideRequestClose = () => {
    setShowRideRequest(false);
    
    // Check if there are any pending requests to show
    if (pendingRideRequests.length > 0) {
      const nextRequest = pendingRideRequests[0];
      
      // Set the next request data
      setRideRequestData(nextRequest);
      setNotificationType("ride_request");
      setMessage(nextRequest.message);
      setIsVisible(true);
      
      setPendingRideRequests(prev => prev.slice(1));
    }
  };

  const handleLinkClick = () => {
    setIsVisible(false);
  };

  const handleViewRideRequest = () => {
    setIsVisible(false);
    setShowRideRequest(true);
  };

  return (
    <>
      {isVisible && (
        <div className="w-[90%] max-w-[390px] fixed top-4 poppins h-[151px] rounded-[30px] border border-[#25BC73] py-6 px-[22px] bg-[#eafff5] mx-auto flex flex-col justify-between z-[200]">
          <div className="flex gap-4 h-10 items-center">
            {picture && (
              <img
                src={picture}
                className="w-10 h-10 rounded-full object-cover object-center"
              />
            )}
            <p className="text-[14.75px]">{message}</p>
          </div>

          {notificationType === "payment" && (
            <Link
              to={"/rider/rides"}
              onClick={handleLinkClick}
              className="w-full h-10 py-3 bg-[#1d1e1d] text-white rounded-[10px] flex items-center justify-center"
            >
              Pickup
            </Link>
          )}
          {notificationType === "order" && (
            <Link
              to={"/rider/orders"}
              onClick={handleLinkClick}
              className="w-full h-10 py-3 bg-[#1d1e1d] text-white rounded-[10px] flex items-center justify-center"
            >
              View Order
            </Link>
          )}
          {notificationType === "ride_request" && (
            <button
              onClick={handleViewRideRequest}
              className="w-full h-10 py-3 bg-[#1d1e1d] text-white rounded-[10px] flex items-center justify-center"
            >
              View Request
            </button>
          )}
        </div>
      )}

      {showRideRequest && (
        <DriverRideRequestPopup
          rideRequestId={rideRequestData.rideRequestId}
          passengerName={rideRequestData.passengerName}
          price={rideRequestData.price}
          pickupLocation={rideRequestData.pickupLocation}
          destination={rideRequestData.destination}
          timestamp={rideRequestData.timestamp}
          onClose={handleRideRequestClose}
        />
      )}
    </>
  );
};

export default riderNotification;