import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { passengerSocket, riderSocket } from "../services/websocket";
import { truncateString } from "../utils";
import messagesIcon from "../../assets/messagesIcon.png";
import { Button } from "@/components/ui/button";

// import { newTripNotification } from "../../reducers/tripNotification.reducer";

const MessageNotification = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [message, setMessage] = useState("");
  const [messageSender, setMessageSender] = useState("");
  const [roomId, setRoomId] = useState("");
  const { user, token } = useSelector((state) => state.user);
  const userType = user?.user_type;
  const navigate = useNavigate();

  const setupWebSocket = () => {
    const socket =
      userType === "rider" ? riderSocket(token) : passengerSocket(token);

    socket.onopen = () => {
      console.log("Connected to message notification WebSocket server");
    };

    socket.onmessage = (event) => {
      console.log("WebSocket Message:", event);
      const parsedMessage = JSON.parse(event.data);
      if (parsedMessage.type === "chat.receiver") {
        const { room_id, message, sender } = parsedMessage;

        // Save the message and status to local storage for easy retrieval
        const messageNotificationInfo = {
          room_id,
          message,
          sender,
        };
        localStorage.setItem(
          "messageNotificationInfo",
          JSON.stringify(messageNotificationInfo)
        );

        setMessage(message);
        setMessageSender(sender);
        setRoomId(room_id);
        setIsVisible(true);
      }
    };

    socket.onerror = (error) => {
      console.error("Message notification WebSocket error:", error);
    };

    socket.onclose = () => {
      console.log("Disconnected from Message notification WebSocket server");
    };

    // Clean up WebSocket connection on component unmount
    return () => {
      if (socket.readyState === 1) socket.close();
    };
  };

  const initializeNotification = () => {
    // if (userType !== "passenger") return;

    const storedmessageNotificationInfo = localStorage.getItem(
      "messageNotificationInfo"
    );
    if (storedmessageNotificationInfo) {
      const { room_id, message, sender } = JSON.parse(
        storedmessageNotificationInfo
      );

      if (room_id && message && sender) {
        setMessage(message);
        setMessageSender(sender);
        setRoomId(room_id);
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

  const handleButtonClick = () => {
    localStorage.removeItem("messageNotificationInfo");
    setIsVisible(false);
    userType === "rider"
      ? navigate(
          `/rider/inbox/message/${messageSender.user_id}/?room_id=${roomId}`
        )
      : navigate(
          `/passenger/inbox/message/${messageSender.user_id}/?room_id=${roomId}`
        );
  };

  return (
    isVisible && ( 

      <div className="w-full z-[200] fixed top-8 max-w-sm animate-in fade-in slide-in-from-top-2 duration-300">
        <div className="flex items-center justify-between gap-3 rounded-lg bg-[#FFF9E8] px-4 py-3 shadow-sm">
          <img src={messagesIcon} alt="" />
          <span className="flex-1 text-sm font-medium text-neutral-800">
            {truncateString(message)}
          </span>
        </div>
        <button
          onClick={handleButtonClick}
          className="w-full h-10 py-3 bg-[#1d1e1d] text-white rounded-[10px] flex items-center justify-center mt-2"
        >
          View Message
        </button>
      </div>
    )
  );
};

export default MessageNotification;
