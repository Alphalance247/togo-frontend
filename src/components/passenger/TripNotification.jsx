import { useState, useEffect } from "react";
import riderPic from "../../../assets/message-profile-pic-3.png";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { w3cwebsocket as W3CWebSocket } from "websocket";
import { passengerSocket } from "../../services/websocket";
import { toggleLoader } from "../../reducers/loaderReducer";
import { confirmPickup, confirmRideStatus } from "../../services/passenger";
import { newNotification } from "../../reducers/notificationReducer";

// import { newTripNotification } from "../../reducers/tripNotification.reducer";

const TripNotification = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [message, setMessage] = useState("");
  const [tripId, setTripId] = useState("");
  const [picture, setPicture] = useState("");
  const [status, setStatus] = useState("");
  const { user, token } = useSelector((state) => state.user);
  const userType = user?.user_type;
  const dispatch = useDispatch();

  const setupWebSocket = () => {
    const socket = passengerSocket(token);

    socket.onopen = () => {
      console.log("Connected to trip WebSocket server");
    };

    socket.onmessage = (event) => {
      console.log("WebSocket Message: ", event);
      const parsedMessage = JSON.parse(event.data);
      if (parsedMessage.type === "notify.passenger.pickup") {
        const {
          message,
          trip_id,
          data: { picture },
        } = parsedMessage;

        // Save the message and status to local storage for easy retrieval
        const tripInfo = {
          tripMessage: message,
          tripId: trip_id,
          status: "pickup",
          picture,
        };
        localStorage.setItem("tripInfo", JSON.stringify(tripInfo));

        setMessage(message);
        setTripId(trip_id);
        setPicture(picture);
        setStatus("pickup");
        setIsVisible(true);
      } else if (parsedMessage.type === "notify.passenger.on_transit") {
        const {
          message,
          trip_id,
          data: { picture },
        } = parsedMessage;

        // Save the message and status to local storage for easy retrieval
        const tripInfo = {
          tripMessage: message,
          tripId: trip_id,
          status: "On Transit",
          picture,
        };
        localStorage.setItem("tripInfo", JSON.stringify(tripInfo));

        setMessage(message);
        setTripId(trip_id);
        setPicture(picture);
        setStatus("On Transit");
        setIsVisible(true);
      } else if (parsedMessage.type === "notify.passenger.completed") {
        const {
          message,
          trip_id,
          data: { picture },
        } = parsedMessage;

        // Save the message and status to local storage for easy retrieval
        const tripInfo = {
          tripMessage: message,
          tripId: trip_id,
          status: "Completed",
          picture,
        };
        localStorage.setItem("tripInfo", JSON.stringify(tripInfo));

        setMessage(message);
        setTripId(trip_id);
        setPicture(picture);
        setStatus("Completed");
        setIsVisible(true);
      }
    };

    socket.onerror = (error) => {
      console.error("Trip WebSocket error:", error);
    };

    socket.onclose = () => {
      console.log("Disconnected from trip WebSocket server");
    };

    // Clean up WebSocket connection on component unmount
    return () => {
      if (socket.readyState === 1) socket.close();
    };
  };

  const initializeNotification = () => {
    if (userType !== "passenger") return;

    const storedtripInfo = localStorage.getItem("tripInfo");
    if (storedtripInfo) {
      const { tripMessage, tripId, status } = JSON.parse(storedtripInfo);

      if (tripMessage && tripId) {
        setMessage(tripMessage);
        setTripId(tripId);
        setStatus(status);
        setIsVisible(true);
        return;
      }
    }

    return setupWebSocket();
  };

  useEffect(() => {
    const cleanup = initializeNotification();

    // Cleanup function
    return () => {
      if (cleanup) cleanup();
    };
  }, [token, userType]);

  const handleButtonClick = async () => {
    dispatch(toggleLoader(true));
    try {
      if (status === "pickup") {
        const response = await confirmPickup(token, tripId);
        if (response.status === 200) {
          dispatch(toggleLoader(false));
          localStorage.removeItem("tripInfo");
          setIsVisible(false);
          setStatus('')
        }
      } else if (status === 'Completed' || status === 'On Transit') {
        const response = await confirmRideStatus(token, tripId, status);
        if (response.status === 200) {
          dispatch(toggleLoader(false));
          // Clear the local storage tripInfo
          localStorage.removeItem("tripInfo");
          setIsVisible(false);
          setStatus('')
        }
      }
    } catch (error) {
      dispatch(toggleLoader(false));
      dispatch(
        newNotification({
          message: "Something went wrong!",
          extraMessage: "Please try again or send report",
          type: "error",
        })
      );
    }
  };

  return (
    isVisible && (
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

        <button
          onClick={handleButtonClick}
          className="w-full h-10 py-3 bg-[#1d1e1d] text-white rounded-[10px] flex items-center justify-center"
        >
          Yes confirmed!
        </button>
      </div>
    )
  );
};

export default TripNotification;
