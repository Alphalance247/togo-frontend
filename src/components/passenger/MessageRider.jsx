import { useState, useEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import NavigateBack from "../common/NavigateBack";
import arrowLeft from "../../../assets/rider-arrow-left.png";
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
        messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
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
      <div className="flex z-50 w-[90%] max-w-[390px] items-center py-6 mb-4 bg-[white] fixed">
        <div
          className={`w-full message-header flex items-center justify-between`}
        >
          <Link
            to={`/passenger/ride_ticket/{trip.id}`}
            className="w-10 h-10 rounded-[10px] border p-2 flex gap-[10px] mt-4 bg-white "
          >
            <img src={arrowLeft} alt="" />
          </Link>
          <div
            className={`poppins h-6 flex flex-col gap-1 font-semibold leading-6 text-lg text-[#121212]`}
          >
            <p>Daniel Rasheed</p>
            <div className="flex gap-2 items-center">
              <p className="w-[62px] h-6 rounded-md p-1 flex items-center justify-center gap-2 bg-[#F8F1BA] text-[11.11px] text-[#1D1E1D] font-medium">
                ABG123HJ
              </p>
              <p className="text-[11.11px] font-normal">Toyota Corolla</p>
            </div>
          </div>
          <div className="w-8 h-8 mt-4">
            <Link to={`/passenger/inbox/call/${userId}`}>
              <img className="" src={makeACall} alt="" />
            </Link>
          </div>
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
