import { useState, useEffect } from "react";
import riderPic from "../../../assets/message-profile-pic-3.png";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { w3cwebsocket as W3CWebSocket } from "websocket";
import { passengerSocket, riderSocket } from "../../services/websocket";
import { toggleLoader } from "../../reducers/loaderReducer";
import { truncateString } from "../../utils";

// import { newTripNotification } from "../../reducers/tripNotification.reducer";

const MessageNotification = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [message, setMessage] = useState("");
  const [messageSender, setMessageSender] = useState("");
  const [roomId, setRoomId] = useState('');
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
      const { room_id, message, sender } = JSON.parse(storedmessageNotificationInfo);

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
    userType === 'rider' ? navigate(`/rider/inbox/message/${messageSender.user_id}/?room_id=${4}`) : navigate(`/passenger/inbox/message/${messageSender.user_id}/?room_id=${4}`)
  };

  return (
    isVisible && (
      <div className="w-[90%] max-w-[390px] fixed top-4 poppins h-[151px] rounded-[30px] border border-[#25BC73] py-3 px-[22px] bg-[#eafff5] mx-auto flex flex-col justify-between gap-2 z-[200]">
        <h2 className="text-center font-bold">New Message</h2>
        <div className="flex h-10 py-1 items-center justify-center rounded-md">
          {/* {picture && <img src={picture} className="w-10 h-10 rounded-full object-cover object-center" />} */}
          {/* <p className="text-[14.75px] font-medium text-center">{truncateString('Hello')}</p> */}
          <div
            className={`rounded-[20px] p-3 py-2 gap-[10px] font-medium bg-[#f3f3f3] rounded-br-none`}
          >
            <p className="poppins leading-5 text-[#1d1d1d] text-[13.75px]">
              {truncateString(message)}
            </p>
          </div>
        </div>

        <button onClick={handleButtonClick} className="w-full h-10 py-3 bg-[#1d1e1d] text-white rounded-[10px] flex items-center justify-center mt-2">
          View Message
        </button>
      </div>
    )
  );
};

export default MessageNotification;
