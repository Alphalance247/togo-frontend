import { useState, useEffect } from "react";
import riderPic from "../../../assets/message-profile-pic-3.png";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { w3cwebsocket as W3CWebSocket } from "websocket";

// import { newTripNotification } from "../../reducers/tripNotification.reducer";

const PaymentNotification = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [message, setMessage] = useState("");
  const [tripId, setTripId] = useState("");
  const [picture, setPicture] = useState("");
  const { user, token } = useSelector((state) => state.user);
  const userType = user?.user_type;

  const setupWebSocket = () => {
    const socket = new W3CWebSocket(
      `wss://togo-backend-2e254d713f2f.herokuapp.com/ws/notify-rider/?token=${token}`
    );

    socket.onopen = () => {
      console.log("Connected to payment WebSocket server");
    };

    socket.onmessage = (event) => {
      console.log("WebSocket Message:", event);
      const parsedMessage = JSON.parse(event.data);
      if (parsedMessage.type === "notify.rider.payment") {
        const {
          message,
          trip_id,
          data: { picture },
        } = parsedMessage;

        // Save the message and status to local storage for easy retrieval
        const paymentInfo = {
          paymentMessage: message,
          tripId: trip_id,
          picture,
        };
        localStorage.setItem("paymentInfo", JSON.stringify(paymentInfo));

        setMessage(message);
        setTripId(trip_id);
        setPicture(picture);
        setIsVisible(true);
      }
    };

    socket.onerror = (error) => {
      console.error("Payment WebSocket error:", error);
    };

    socket.onclose = () => {
      console.log("Disconnected from Payment WebSocket server");
    };

    // Clean up WebSocket connection on component unmount
    return () => {
      if (socket.readyState === 1) socket.close();
    };
  };

  const initializeNotification = () => {
    if (userType !== "rider") return;

    const storedPaymentInfo = localStorage.getItem("paymentInfo");
    if (storedPaymentInfo) {
      const { paymentMessage, tripId } = JSON.parse(storedPaymentInfo);

      if (paymentMessage && tripId) {
        setMessage(paymentMessage);
        setTripId(tripId);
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

  const handleLinkClick = () => {
    // Clear the local storage paymentInfo
    localStorage.removeItem("paymentInfo");
    setIsVisible(false);
  };

  return (
    isVisible && (
      <div className="w-[90%] max-w-[390px] fixed top-4 poppins h-[151px] rounded-[30px] border border-[#25BC73] py-6 px-[22px] bg-[#eafff5] mx-auto flex flex-col justify-between z-[200]">
        <div className="flex gap-4 h-10 items-center">
          {picture && <img src={picture} className="w-10 h-10" />}
          <p className="text-[14.75px]">{message}</p>
        </div>

        <Link to={'/rider/rides'} onClick={handleLinkClick} className="w-full h-10 py-3 bg-[#1d1e1d] text-white rounded-[10px] flex items-center justify-center">
          Pickup
        </Link>
      </div>
    )
  );
};

export default PaymentNotification;
