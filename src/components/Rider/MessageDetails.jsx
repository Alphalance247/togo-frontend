import { useState, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { sendMessage, receiveMessage } from "../../reducers/chatReducer";
import arrowLeft from "../../../assets/rider-arrow-left.png";
import makeACall from "../../../assets/makeACall.png";
import sendMessageButton from "../../../assets/sendMessageButton.png";
import { getCurrentTime } from "../../utils";
import NavigateBack from "./NavigateBack";
import { chatSocket } from "../../services/websocket";

const MessagePassenger = () => {
  const { token } = useSelector((state) => state.user);
  const { user } = useSelector((state) => state.user);
  const { passengerId } = useParams();
  const userType = user?.user_type;
  const [message, setMessage] = useState("");
  const [socket, setSocket] = useState(null);
  const messages = useSelector((state) => state.chat.messages);
  const dispatch = useDispatch();
  const messagesEndRef = useRef(null);


  const setupWebSocket = () => {
    const socket = chatSocket(token, passengerId);

    socket.onopen = () => {
      console.log("Connected to chat WebSocket server");
    };



    socket.onmessage = (event) => {
      const parsedMessage = JSON.parse(event.data);
      if (parsedMessage.type === "chat_message") {
        const { message, sender, time } = parsedMessage;
        console.log('message: ', parsedMessage)
        dispatch(
          receiveMessage({
            message: {
              message,
              from: sender.user_type,
              to: "rider",
              time,
            },
          })
        );
      }
    };

    socket.onerror = (error) => {
      console.error("Chat WebSocket error:", error);
    };

    socket.onclose = () => {
      console.log("Disconnected from chat WebSocket server");
    };

    setSocket(socket);

    if (socket.readyState === 1)
      return () => {
        socket.close();
      };
  };

  useEffect(() => {
    const cleanup = setupWebSocket();

    return () => {
      if (cleanup) cleanup();
    };
  }, [token]);

  useEffect(() => {
    if (messagesEndRef.current) {
      setTimeout(() => {
        messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  }, [messages]);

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
        <NavigateBack currentRoute={`Muhiz Abiola`} previousRoute={"inbox"} />
        <div className="w-8 h-8 mt-2">
          <img className="w-[50px]" src={makeACall} alt="" />
        </div>
      </div>

      <div className="flex flex-col gap-4 overflow-y-auto hide-scrollbar h-[100%] row">
        {messages?.map((userMessage, index) => (
          <div
            key={index}
            className={`w-full flex flex-col ${
              userMessage.from !== userType ? "items-end" : "items-start"
            }`}
          >
            <div
              className={`w-[151px] rounded-[20px] p-3 gap-[10px] ${
                userMessage.from !== userType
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

// // MessagePassenger.jsx
// import { useState, useEffect, useRef } from "react";
// import { useParams, Link } from "react-router-dom";
// import { useSelector, useDispatch } from "react-redux";
// import NavigateBack from "./NavigateBack";
// import makeACall from "../../../assets/makeACall.png";
// import sendMessageButton from "../../../assets/sendMessageButton.png";
// import { getCurrentTime } from "../../utils";
// import { sendMessage, receiveMessage } from '../../reducers/chatReducer';
// import { chatSocket } from "../../services/websocket";

// const MessagePassenger = () => {
//   const { token } = useSelector((state) => state.user);
//   const { user } = useSelector((state) => state.user);
//   const { userId } = useParams();
//   const [message, setMessage] = useState("");
//   const messages = useSelector((state) => state.chat.messages);
//   const dispatch = useDispatch();
//   const messagesEndRef = useRef(null);
//   const [socket, setSocket] = useState(null);

//   const currentUser = messages.find((message) => message.userId === Number(userId));
//   const currentUserMessages = currentUser?.messages || [];

//   const setupWebSocket = () => {
//     const socket = chatSocket(token, userId);

//     socket.onopen = () => {
//       console.log("Connected to chat WebSocket server");
//     };

//     socket.onmessage = (event) => {
//       const parsedMessage = JSON.parse(event.data);
//       if (parsedMessage.type === "chat_message") {
//         const { message, sender, time } = parsedMessage;

//         dispatch(
//           receiveMessage({
//             message: {
//               message,
//               from: sender.user_type,
//               to: "rider",
//               time,
//             },
//           })
//         );
//       }
//     };

//     socket.onerror = (error) => {
//       console.error("WebSocket error:", error);
//     };

//     socket.onclose = () => {
//       console.log("Disconnected from WebSocket server");
//     };

//     setSocket(socket);

//     return () => {
//       socket.close();
//     };
//   };

//   useEffect(() => {
//     const cleanup = setupWebSocket();

//     return () => {
//       if (cleanup) cleanup();
//     };
//   }, [userId]);

//   useEffect(() => {
//     if (messagesEndRef.current) {
//       setTimeout(() => {
//         messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
//       }, 100);
//     }
//   }, [messages]);

//   const handleSendMessage = () => {
//     if (!message) return;
//     if (socket && socket.readyState === WebSocket.OPEN) {
//       const messageData = {
//         type: "chat_message",
//         message,
//         sender: {
//           user_type: "rider",
//           email: user.email,
//           user_id: user.id,
//         },
//         time: getCurrentTime(),
//       };
//       socket.send(JSON.stringify(messageData));
//       dispatch(
//         sendMessage({
//           message: {
//             message,
//             from: "passenger",
//             to: "user",
//             time: getCurrentTime(),
//           },
//         })
//       );
//       setMessage("");
//     }
//   };

//   return (
//     <div className="max-w-[390px] w-[90%] mx-auto flex flex-col h-[85vh]">
//       <div className="flex z-50 w-[90%] max-w-[390px] items-center justify-between pt-6 bg-[white] fixed">
//         <NavigateBack
//           currentRoute={`${currentUser?.userName || "Chat"}`}
//           previousRoute={"inbox"}
//         />
//         <div className="w-8 h-8 mt-2">
//           <img className="w-[50px]" src={makeACall} alt="" />
//         </div>
//       </div>

//       <div className="flex flex-col gap-4 overflow-y-auto hide-scrollbar h-[100%] row">
//         {currentUserMessages.map((userMessage, index) => (
//           <div
//             key={index}
//             className={`w-full flex flex-col ${
//               userMessage.from === "passenger" ? "items-end" : "items-start"
//             }`}
//           >
//             <div
//               className={`w-[151px] rounded-[20px] p-3 gap-[10px] ${
//                 userMessage.from === "passenger"
//                   ? "bg-[#f3f3f3] rounded-br-none"
//                   : "bg-[#F8F1BA] rounded-bl-none"
//               }`}
//             >
//               <p className="poppins text-[11.11px] leading-4 text-[#1d1d1d]">
//                 {userMessage.message}
//               </p>
//             </div>
//             <p className="poppins text-[#949494] leading-4 text-[10.26px]">
//               {userMessage.time}
//             </p>
//           </div>
//         ))}
//         <div ref={messagesEndRef} />
//       </div>

//       <div className="w-[90%] max-w-[390px] flex justify-between fixed bottom-7">
//         <input
//           type="text"
//           value={message}
//           onChange={({ target }) => setMessage(target.value)}
//           className="w-[80%] h-11 rounded-[30px] py-3 px-4 bg-[#f3f3f3] outline-none"
//           placeholder="Message"
//         />
//         <button className="" onClick={handleSendMessage}>
//           <img src={sendMessageButton} alt="" />
//         </button>
//       </div>
//     </div>
//   );
// };

// export default MessagePassenger;
