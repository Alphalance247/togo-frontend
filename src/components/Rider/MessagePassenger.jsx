import { useState, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams, useLocation } from "react-router-dom";
import {
  sendMessage,
  receiveMessage,
  setMessages,
} from "../../reducers/chatReducer";
import makeACall from "../../../assets/makeACall.png";
import sendMessageButton from "../../../assets/sendMessageButton.png";
import { getCurrentTime } from "../../utils";
import NavigateBack from "./NavigateBack";
import { chatSocket } from "../../services/websocket";
import { getRoomChats } from "../../services/chat";

const MessagePassenger = () => {
  const { token } = useSelector((state) => state.user);
  const { user } = useSelector((state) => state.user);
  const { passengerId } = useParams();
  const userType = user?.user_type;
  const [message, setMessage] = useState("");
  const [socket, setSocket] = useState(null);
  const [localMessages, setLocalMessages] = useState([]);
  const dispatch = useDispatch();
  const messagesEndRef = useRef(null);
  const socketRef = useRef(null);
  const [passengerName, setPassengerName] = useState("");
  const [passengerPhoneNo, setPassengerPhoneNo] = useState("");

  function useQuery() {
    return new URLSearchParams(useLocation().search);
  }
  const query = useQuery();
  const roomId = query.get("room_id");

  const loadPassengerDataFromLocalStorage = () => {
    const storedData = JSON.parse(localStorage.getItem("passengerChats")) || {};
    const passengerData = storedData[passengerId] || {
      passengerInfo: { name: "" },
      messages: [],
    };
    setPassengerName(passengerData.passengerInfo.name);
    setPassengerPhoneNo(passengerData.passengerInfo.phoneNo);
    // setLocalMessages(passengerData.messages);
    // dispatch(setMessages({ messages: passengerData.messages }));
  };

  const LoadMessagesFromDB = async () => {
    try {
      const response = await getRoomChats(token, roomId);
      console.log(response.data);
      if (response.status === 200) {
        dispatch(setMessages({ messages: response.data }));
        setLocalMessages(response.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  // const saveMessagesToLocalStorage = (messages) => {
  //   const storedData = JSON.parse(localStorage.getItem("passengerChats")) || {};
  //   const passengerInfo = storedData[passengerId]?.passengerInfo || {
  //     name: "",
  //   };
  //   storedData[passengerId] = {
  //     passengerInfo,
  //     messages,
  //   };
  //   localStorage.setItem("passengerChats", JSON.stringify(storedData));
  // };

  const setupWebSocket = () => {
    if (
      !socketRef.current ||
      socketRef.current.readyState === WebSocket.CLOSED
    ) {
      const socket = chatSocket(token, passengerId);
      socketRef.current = socket;

      socket.onopen = () => {
        console.log("Connected to chat WebSocket server");
      };

      socket.onmessage = (event) => {
        const parsedMessage = JSON.parse(event.data);
        console.log(parsedMessage);
        if (parsedMessage.type === "chat_message") {
          // const { id, message, sender, time } = parsedMessage;
          // const newMessage = {
          //   id,
          //   message,
          //   from: sender.user_type,
          //   to: "rider",
          //   time,
          // };
          dispatch(receiveMessage({ message: parsedMessage }));
          setLocalMessages((prevMessages) => {
            const updatedMessages = [...prevMessages];
            if (!updatedMessages.some((msg) => msg.id === parsedMessage.id)) {
              updatedMessages.push(parsedMessage);
              // saveMessagesToLocalStorage(updatedMessages);
            }
            return updatedMessages;
          });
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
    loadPassengerDataFromLocalStorage();
    LoadMessagesFromDB();
    const cleanup = setupWebSocket();

    return () => {
      if (cleanup) cleanup();
    };
  }, [token, passengerId]);

  useEffect(() => {
    if (messagesEndRef.current) {
      setTimeout(() => {
        messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  }, [localMessages]);

  const handleSendMessage = () => {
    if (!message) return;
    if (socket && socket.readyState === WebSocket.OPEN) {
      const messageData = {
        type: "chat_message",
        message,
        sender: {
          user_type: "rider",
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
    <div className="max-w-[390px] w-[90%] mx-auto flex flex-col h-[85vh]">
      <div className="flex z-50 w-[90%] max-w-[390px] items-center justify-between pt-6 bg-[white] fixed">
        <NavigateBack currentRoute={passengerName} previousRoute={"inbox"} />
        <div className="w-8 h-8 mt-2">
          <a href={`tel:${passengerPhoneNo}`}>
            <img className="w-[50px]" src={makeACall} alt="" />
          </a>
        </div>
      </div>

      <div className="flex flex-col gap-4 overflow-y-auto hide-scrollbar h-[100%] row">
        {localMessages?.map((userMessage, index) => (
          <div
            key={index}
            className={`w-full flex flex-col ${
              userMessage?.sender?.user_type !== 'rider' ? "items-end" : "items-start"
            }`}
          >
            <div
              className={`w-[151px] rounded-[20px] p-3 gap-[10px] ${
                userMessage?.sender?.user_type !== 'rider'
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

      <div className="w-[90%] max-w-[390px] flex justify-between fixed bottom-7">
        <input
          type="text"
          value={message}
          onChange={({ target }) => setMessage(target.value)}
          className="w-[80%] h-11 rounded-[30px] py-3 px-4 bg-[#f3f3f3] outline-none"
          placeholder="Message"
        />
        <button className="" onClick={handleSendMessage}>
          <img src={sendMessageButton} alt="" />
        </button>
      </div>
    </div>
  );
};

export default MessagePassenger;
