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
import { Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const TripNotification = ({rideStatusObj}) => {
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

  useEffect(() => {
    if (rideStatusObj.status) {
      setMessage(rideStatusObj.message);
      setTripId(rideStatusObj.tripId);
      setStatus(rideStatusObj.status);
      setIsVisible(true);
    }
  }, [rideStatusObj])

  const handleButtonClick = async () => {
    dispatch(toggleLoader(true));
    try {
      if (status.toLowerCase() === "pickup") {
        const response = await confirmPickup(token, tripId);
        if (response.status === 200) {
          dispatch(toggleLoader(false));
          localStorage.removeItem("tripInfo");
          setIsVisible(false);
          setStatus("");
        }
      } else if (status.toLowerCase() === "completed" || status.toLowerCase() === "on transit") {
        const response = await confirmRideStatus(token, tripId, status);
        if (response.status === 200) {
          dispatch(toggleLoader(false));
          // Clear the local storage tripInfo
          localStorage.removeItem("tripInfo");
          setIsVisible(false);
          setStatus("");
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
      <div className="fixed z-[200] bottom-0 w-full min-h-screen bg-black bg-opacity-10 flex items-end justify-center">
        <Card
          className={`w-full max-w-[640px] h-[400px] relative rounded-none rounded-t-[32px] bg-[#eafff5] border border-[#25BC73] animate-slide-up`}
        >
          <div className="absolute -top-20 right-4">
            <div
              className={`bg-green-100 text-green-500 w-16 h-16 rounded-full flex items-center justify-center`}
            >
              <Bell className="h-6 w-6 animate-ping" />
            </div>
          </div>

          <CardContent className="pt-16 pb-8 text-center space-y-6 max-w-md mx-auto flex flex-col items-center justify-center h-full">
            {picture && (
              <div className="flex justify-center">
                <div className="bg-pink-200 w-24 h-24 rounded-full overflow-hidden">
                  <img
                    src={picture}
                    alt="Driver avatar"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            )}
            <p className="text-[14.75px] font-medium">{message}</p>
            <button
              onClick={handleButtonClick}
              className="w-full h-10 py-3 bg-[#1d1e1d] text-white rounded-[10px] flex items-center justify-center"
            >
              Yes confirmed!
            </button>
          </CardContent>
        </Card>
      </div>
    )
  );
};

export default TripNotification;
