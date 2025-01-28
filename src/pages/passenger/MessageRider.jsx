// MessageDetails.jsx
import { useState, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useLocation, useParams } from "react-router-dom";
import {
  sendMessage,
  receiveMessage,
  setMessages,
} from "../../reducers/chatReducer";
import arrowLeft from "../../../assets/rider-arrow-left.png";
import makeACall from "../../../assets/makeACall.png";
import sendMessageButton from "../../../assets/sendMessageButton.png";
import { getCurrentTime } from "../../utils";
import { chatSocket } from "../../services/websocket";
import { getRoomChats } from "../../services/chat";

const MessageDetails = () => {
  const { token } = useSelector((state) => state.user);
  const { user } = useSelector((state) => state.user);
  const userType = user?.user_type;
  const [message, setMessage] = useState("");
  const [socket, setSocket] = useState(null);
  const messages = useSelector((state) => state.chat.messages);
  const dispatch = useDispatch();
  const messagesEndRef = useRef(null);
  const socketRef = useRef(null);

  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);

  const payRef = queryParams.get("pay_ref");
  const queryRiderId = queryParams.get("rider_id");
  const roomId = queryParams.get("room_id");
  const { id } = useParams();
  const riderId = queryRiderId || id;
  console.log("riderId", riderId);

  const [riderInfo, setRiderInfo] = useState({});

  const loadRiderInfoFromLocalStorage = () => {
    // Retrieve existing rider data from local storage
    const riderChatData = JSON.parse(localStorage.getItem("riderChatData")) || {};
    if (riderChatData[riderId]) {
      setRiderInfo(riderChatData[riderId].riderInfo || {});
    }
  };

  const LoadMessagesFromDB = async () => {
    try {
      const response = await getRoomChats(token, roomId);
      console.log(response.data);
      if (response.status === 200) {
        dispatch(setMessages({ messages: response.data }));
        // setLocalMessages(response.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  // const saveRiderChatMessagesToLocalStorage = (newMessage) => {
  //   // Retrieve existing rider chat data from local storage
  //   const riderChatData = JSON.parse(localStorage.getItem("riderChat")) || {};

  //   // Retrieve existing messages for the specified riderId, or initialize as an empty array
  //   const existingMessages = riderChatData[riderId]?.messages || [];

  //   // Check if the new message id already exists in the existing messages
  //   const isMessageIdExists = existingMessages.some(
  //     (msg) => msg.id === newMessage.id
  //   );

  //   // If the message id already exists, do not add it to the existing messages
  //   if (isMessageIdExists) {
  //     return;
  //   }
  //   // Merge the new message with existing messages for the rider
  //   const updatedMessages = [...existingMessages, newMessage];

  //   // Update rider chat data with the updated messages for the specified riderId
  //   riderChatData[riderId] = {
  //     ...riderChatData[riderId],
  //     messages: updatedMessages,
  //   };

  //   // Set the updated rider chat data back to local storage
  //   localStorage.setItem("riderChat", JSON.stringify(riderChatData));
  // };

  const setupWebSocket = () => {
    if (
      !socketRef.current ||
      socketRef.current.readyState === WebSocket.CLOSED
    ) {
      const socket = chatSocket(token, riderId);
      socketRef.current = socket;

      socket.onopen = () => {
        console.log("Connected to chat WebSocket server");
      };

      socket.onmessage = (event) => {
        const parsedMessage = JSON.parse(event.data);
        if (parsedMessage.type === "chat_message") {
          // const { id, message, sender, time } = parsedMessage;
          // const newMessage = {
          //   id,
          //   message,
          //   from: sender.user_type,
          //   to: "passenger",
          //   time,
          // };
          dispatch(receiveMessage({ message: parsedMessage }));
          // saveRiderChatMessagesToLocalStorage(newMessage);
        }
      };

      socket.onerror = (error) => {
        console.error("Chat WebSocket error:", error);
      };

      socket.onclose = () => {
        console.log("Disconnected from chat WebSocket server");
      };

      setSocket(socket);
    }

    return () => {
      if (
        socketRef.current &&
        socketRef.current.readyState === WebSocket.OPEN
      ) {
        socketRef.current.close();
      }
    };
  };

  useEffect(() => {
    loadRiderInfoFromLocalStorage();
    LoadMessagesFromDB();
    const cleanup = setupWebSocket();

    return () => {
      if (cleanup) cleanup();
    };
  }, [token, riderId]);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  const handleSendMessage = () => {
    if (!message) return;
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
    if (socket && socket.readyState === WebSocket.OPEN) {
      const messageData = {
        type: "chat_message",
        message,
        sender: {
          user_type: "passenger",
          email: user.email,
          user_id: user.id,
        },
        time: getCurrentTime(),
      };
      socket.send(JSON.stringify(messageData));
      setMessage("");
    }
  };

  return (
    <div className="max-w-[640px] w-[90%] mx-auto flex flex-col h-[85vh]">
      <div className="flex z-50 w-[90%] max-w-[640px] items-center py-6 mb-4 bg-[white] fixed">
        <div
          className={`w-full message-header flex items-center justify-between`}
        >
          <Link
            to={payRef ? `/passenger/ride_ticket/${payRef}` : "/passenger/inbox"}
            className="w-10 h-10 rounded-[10px] border p-2 flex gap-[10px] mt-4 bg-white "
          >
            <img src={arrowLeft} alt="" />
          </Link>
          <div
            className={`poppins h-6 flex flex-col gap-1 font-semibold leading-6 text-lg text-[#121212]`}
          >
            <p>{riderInfo?.name}</p>
            <div className="flex gap-2 items-center self-center">
              <p className="w-fit h-6 rounded-md p-1 flex items-center justify-center gap-2 bg-[#F8F1BA] text-[11.11px] text-[#1D1E1D] font-medium">
                {riderInfo?.plateNo}
              </p>
              <p className="text-[11.11px] font-normal">
                {riderInfo?.vehicleBrand}
              </p>
            </div>
          </div>
          <div className="w-8 h-8 mt-4">
            <a href={`tel:${riderInfo.phoneNo}`}>
              <img className="" src={makeACall} alt="" />
            </a>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4 overflow-y-auto hide-scrollbar h-[100%] row">
        {messages?.map((userMessage, index) => (
          <div
            key={index}
            className={`w-full flex flex-col ${
              userMessage?.sender?.user_type !== "passenger"
                ? "items-end"
                : "items-start"
            }`}
          >
            <div
              className={`w-[151px] rounded-[20px] p-3 gap-[10px] ${
                userMessage?.sender?.user_type !== "passenger"
                  ? "bg-[#f3f3f3] rounded-br-none"
                  : "bg-[#F8F1BA] rounded-bl-none"
              }`}
            >
              <p className="poppins text-[11.11px] leading-4 text-[#1d1d1d]">
                {userMessage.message}
              </p>
            </div>
            <p className="poppins text-[#949494] leading-4 text-[10.26px]">
              {userMessage.time}
            </p>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="w-[90%] max-w-[640px] flex justify-between fixed bottom-7">
        <input
          type="text"
          value={message}
          onChange={({ target }) => setMessage(target.value)}
          className="w-[80%] h-11 rounded-[30px] py-3 px-4 bg-[#f3f3f3] outline-none"
          placeholder="Message"
        />
        <button className="self-end" onClick={handleSendMessage}>
          <img src={sendMessageButton} alt="" />
        </button>
      </div>
    </div>
  );
};

export default MessageDetails;
