import { useState, useEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import NavigateBack from "./NavigateBack";
import makeACall from "../../../assets/makeACall.png";
import sendMessageButton from "../../../assets/sendMessageButton.png";
import { getCurrentTime } from "../../utils";
import { sendMessage } from "../../reducers/messagesReducer";

const MessageDetails = () => {
  const { userId } = useParams();
  const [message, setMessage] = useState("");
  const messages = useSelector((state) => state.messages);
  const dispatch = useDispatch();
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      // Using setTimeout to ensure DOM is fully updated before scrolling
      setTimeout(() => {
        messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }, [messages]);

  const currentUser = messages.find(
    (message) => message.userId === Number(userId)
  );
  const currentUserMessages = currentUser.messages;

  const handleSendMessage = () => {
    if (!message) return;
    dispatch(
      sendMessage({
        id: Number(userId),
        message: {
          message,
          from: "rider",
          to: "user",
          time: getCurrentTime(),
        },
      })
    );
    setMessage("");
  };

  return (
    <div className="max-w-[390px] w-[90%] mx-auto flex flex-col h-[85vh]">
      <div className="flex z-50 w-[90%] max-w-[390px] items-center justify-between pt-6 bg-[white] fixed">
        <NavigateBack
          currentRoute={`${currentUser.userName}`}
          previousRoute={"inbox"}
          // currentRouteWidth="30ch"
        />
        <div className="w-8 h-8 mt-2">
          {/* <Link to={`/rider/inbox/call/${userId}`}> */}
            <img className="w-[50px]" src={makeACall} alt="" />
          {/* </Link> */}
        </div>
      </div>

      <div className="flex flex-col gap-4 overflow-y-auto hide-scrollbar h-[100%] row">
        {currentUserMessages.map((userMessage, index) => (
          <div
            key={index}
            className={`w-full flex flex-col ${
              userMessage.from === "user" ? "items-end" : "items-start"
            }`}
          >
            <div
              className={`w-[151px] rounded-[20px] p-3 gap-[10px] ${
                userMessage.from === "user"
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

export default MessageDetails;
