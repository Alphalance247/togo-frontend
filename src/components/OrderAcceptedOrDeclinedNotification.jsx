import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
// import { w3cwebsocket as W3CWebSocket } from "websocket";
import greenCheck from "../../assets/greenCheckIcon.png";
import NotificationErrorIcon from "../../assets/notification-error-icon.png";
import { passengerSocket } from "../services/websocket";
import { trackEvent } from "../metaPixel";

import { Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const OrderAcceptedOrDeclinedNotification = ({ setIsWaitForRider }) => {
  const [isVisible, setIsVisible] = useState(false);
  const { token } = useSelector((state) => state.user);
  const { user } = useSelector((state) => state.user);
  const userType = user?.user_type;
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [isRideRequest, setIsRideRequest] = useState(false);
  const [tripId, setTripId] = useState("");

  const setupWebSocket = () => {
    const socket = passengerSocket(token);

    socket.onopen = () => {
      console.log("Connected to ride accepted/declined WebSocket server");
    };

    socket.onmessage = (event) => {
      const parsedMessage = JSON.parse(event.data);
      if (parsedMessage.type === "notify.passenger.acceptdecline") {
        const {
          message,
          trip_id,
          data: { acc_dec },
        } = parsedMessage;

        console.log(parsedMessage);

        setMessage(message);
        setTripId(trip_id);
        setStatus(acc_dec);
        setIsVisible(true);
        setIsWaitForRider(false);
        setIsRideRequest(false);
      } else if (parsedMessage.type === "notify_passenger_ride_action") {
        const { message } = parsedMessage;

        console.log(parsedMessage);

        setMessage(message);
        setStatus(
          message.includes("declined")
            ? "declined"
            : message.includes("counter")
            ? "counter offer"
            : "accepted"
        );
        setIsVisible(true);
        setIsWaitForRider(false);
        setIsRideRequest(true);
      }
    };

    socket.onerror = (error) => {
      console.error("WebSocket error:", error);
    };

    socket.onclose = () => {
      console.log("Disconnected from WebSocket server");
    };

    if (socket.readyState === 1)
      return () => {
        socket.close();
      };
  };

  const initializeNotification = () => {
    if (userType !== "passenger") return;

    return setupWebSocket();
  };

  useEffect(() => {
    const cleanup = initializeNotification();

    return () => {
      if (cleanup) cleanup();
    };
  }, [token, userType]);

  const handleLinkClick = () => {
    setIsVisible(false);
    trackEvent("ButtonClick", { buttonName: "Proceed to pay" });
  };

  const getStyle = () => {
    switch (status) {
      case "accepted":
        return "border-[#88FFC5] bg-[#EAFFF5]";
      default:
        return "border-[#FFCDCD] bg-[#FFEFEF]";
    }
  };

  return (
    isVisible && (
      <div className="fixed z-[200] bottom-0 w-full min-h-screen bg-black bg-opacity-10 flex items-end justify-center">
        <Card
          className={`w-full max-w-[640px] h-[400px] relative rounded-none rounded-t-[32px] ${getStyle()} animate-slide-up`}
        >
          <div className="absolute -top-20 right-4">
            <div
              className={` ${
                status === "accepted"
                  ? "bg-green-100 text-green-500"
                  : "bg-red-100 text-red-500"
              } w-16 h-16 rounded-full flex items-center justify-center animate-ping`}
            >
              <Bell className="h-6 w-6" />
            </div>
          </div>

          <CardContent className="pt-16 pb-8 text-center space-y-6 max-w-md mx-auto flex flex-col items-center justify-center h-full">
            <div className="space-y-4">
              <p className="text-[14.75px]">{message}</p>
              {!isRideRequest && status === "accepted" && (
                <p className="text-[14.75px]">
                  You can now <span className="font-bold">Proceed to Pay</span>
                </p>
              )}

              {isRideRequest && status === "accepted" && (
                <p className="text-[14.75px]">
                  You can now <span className="font-bold">Proceed</span>
                </p>
              )}

              {status === "declined" ||
                (isRideRequest &&
                  status !== "accepted" &&
                  status !== "counter" && (
                    <p className="text-[14.75px]">
                      You can book a <span className="font-bold">new ride</span>
                    </p>
                  ))}
            </div>

            {status === "accepted" && status !== "declined" ? (
              <Link
                to={`/passenger/order`}
                className="w-full h-10 py-3 bg-[#1d1e1d] text-white rounded-[10px] flex items-center justify-center"
                onClick={handleLinkClick}
              >
                Proceed
              </Link>
            ) : (
              <Link
                to="/passenger/request-ride"
                className="w-full h-10 py-3 bg-[#1d1e1d] text-white rounded-[10px] flex items-center justify-center"
                onClick={handleLinkClick}
              >
                Request new ride
              </Link>
            )}
          </CardContent>
        </Card>
      </div>
    )
  );
};

export default OrderAcceptedOrDeclinedNotification;
