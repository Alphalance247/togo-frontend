import { useState, useEffect } from "react";
import riderPic from "../../../assets/message-profile-pic-3.png";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { w3cwebsocket as W3CWebSocket } from "websocket";
import { riderSocket } from "../../services/websocket";

// import { newTripNotification } from "../../reducers/tripNotification.reducer";

const riderNotification = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [message, setMessage] = useState("");
  const [tripId, setTripId] = useState("");
  const [picture, setPicture] = useState("");
  const [notificationType, setNotificationType] = useState("");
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
      if (parsedMessage.type === "notify.rider.payment") {
        setNotificationType("payment");
        const {
          message,
          trip_id,
          data: { user_picture },
        } = parsedMessage;

        // Save the message and status to local storage for easy retrieval
        const paymentInfo = {
          paymentMessage: message,
          tripId: trip_id,
          picture: user_picture,
        };
        localStorage.setItem("paymentInfo", JSON.stringify(paymentInfo));

        setMessage(message);
        setTripId(trip_id);
        setPicture(paymentInfo.picture);
        setIsVisible(true);
      }
      if (parsedMessage.type === "notify.rider.order") {
        console.log('order made')
        setNotificationType("order");
        const {
          message,
          data: { user_picture },
        } = parsedMessage;

        // Save the message and status to local storage for easy retrieval
        const orderInfo = {
          orderMessage: message,
          picture: user_picture,
        };
        localStorage.setItem("orderInfo", JSON.stringify(orderInfo));

        setMessage(message);
        setPicture(orderInfo.picture);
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
    console.log('userType: ', userType)
    if (userType !== "rider") return;

    const storedPaymentInfo = localStorage.getItem("paymentInfo");
    const orderInfo = localStorage.getItem("orderInfo");
    if (storedPaymentInfo) {
      const { paymentMessage, tripId } = JSON.parse(storedPaymentInfo);

      if (paymentMessage && tripId) {
        setMessage(paymentMessage);
        setTripId(tripId);
        setIsVisible(true);
        setNotificationType("payment");
        return;
      }

    
    }

    if (orderInfo) {
      const { orderMessage, picture } = JSON.parse(orderInfo);
      setMessage(orderMessage);
      setPicture(picture);
      setIsVisible(true);
      setNotificationType("order");
      return;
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
    localStorage.removeItem("paymentInfo");
    localStorage.removeItem("orderInfo");
    setIsVisible(false);
  };

  return (
    isVisible && (
      <div className="w-[90%] max-w-[390px] fixed top-4 poppins h-[151px] rounded-[30px] border border-[#25BC73] py-6 px-[22px] bg-[#eafff5] mx-auto flex flex-col justify-between z-[200]">
        <div className="flex gap-4 h-10 items-center">
          {picture && (
            <img src={picture} className="w-10 h-10 rounded-full object-cover object-center" />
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
      </div>
    )
  );
};

export default riderNotification;
