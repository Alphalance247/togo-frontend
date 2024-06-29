import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { Link } from "react-router-dom";
import { toggleLoader } from "../../reducers/loaderReducer";
import { newNotification } from "../../reducers/notificationReducer";
import { getChatConnectedUsers } from "../../services/chat";
import EmptyPage from "../common/EmptyPage";

const Messages = () => {
  const messages = useSelector((state) => state.messages);
  const { token } = useSelector((state) => state.user);
  const [connecteUsers, setConnectedUsers] = useState([]);
  const dispatch = useDispatch();

  const initializePassengerChatsToLocalStorage = (data) => {
    console.log(data)
    // Retrieve existing passenger chats from local storage
    const existingPassengerChats =
      JSON.parse(localStorage.getItem("passengerChats")) || {};

    // Reduce the new data array to add or update the passenger chats
    const updatedPassengerChats = data.reduce((acc, passenger) => {
      const passengerId = passenger.chat_user.id;

      // Check if there are existing messages for this passengerId
      const existingPassengerData = existingPassengerChats[passengerId] || {
        passengerInfo: {
          name: `${passenger.chat_user.first_name} ${passenger.chat_user.last_name}`,
          phoneNo: passenger.chat_user.phone_no,
        },
        messages: [],
      };

      // Update or add the passenger data without clearing existing messages
      acc[passengerId] = {
        ...existingPassengerData,
        passengerInfo: {
          name: `${passenger.chat_user.first_name} ${passenger.chat_user.last_name}`,
          phoneNo: passenger.chat_user.phone_no,
        },
        // Keep the existing messages
        messages: existingPassengerData.messages,
      };

      return acc;
    }, existingPassengerChats);

    // Set the updated passenger chats back to local storage
    localStorage.setItem(
      "passengerChats",
      JSON.stringify(updatedPassengerChats)
    );
  };

  useEffect(() => {
    dispatch(toggleLoader(true));
    const getConnectedUsers = async () => {
      try {
        const response = await getChatConnectedUsers(token);
        if (response.status === 200) {
          dispatch(toggleLoader(false));
          const data = response.data;
          // console.log(data);
          setConnectedUsers(data);
          initializePassengerChatsToLocalStorage(data);
        }
      } catch (error) {
        console.log(error);
        dispatch(toggleLoader(false));
        dispatch(
          newNotification({
            message: "Something went wrong!",
            extraMessage: "Please try again or send report",
            type: "error",
          })
        );
      }
    };

    getConnectedUsers();
  }, []);

  return (
    <div className="w-full min-h-[77vh] flex flex-col gap-3">
      {connecteUsers.length > 0 ? (
        connecteUsers?.map((message) => (
          <Link
            to={`/passenger/inbox/message/${message.chat_user.id}`}
            key={message.chat_user.id}
            className="w-full h-[72px] rounded-[10px] p-4 pr-6 flex justify-between bg-[#F3F3F3]"
          >
            <div className="w-[174px] h-10 flex gap-4">
              <img
                className="w-10 h-10 rounded-full object-cover object-center"
                src={message.chat_user.user_picture}
                alt=""
              />
              <div className="w-[118px] h-[36px] flex flex-col gap-1">
                <p className="poppins w-[203px] h-[60px] leading-4 font-semibold text-[13.11px] text-[#1D1E1D]">
                  {message.chat_user.first_name} {message.chat_user.last_name}
                </p>
                <p className="poppins w-full h-4 text-[13.11px] leading-4 text-[#949494]">
                  {message?.last_message?.slice(0, 10)}
                </p>
              </div>
            </div>

            <div className=" h-10 flex flex-col gap-1 items-end">
              {Number(message.num_waiting_messages) > 0 && (
                <p className="w-5 h-5 rounded-full py-[2px] px-[7px] bg-[#1D1E1D] text-white poppins text-[9.5px] leading-4">
                  {message.num_waiting_messages}
                </p>
              )}
              <p className="w-fit h-4 poppins text-[9.26px] leading-4 text-[#121212] ">
                {message.last_message_time}
              </p>
            </div>
          </Link>
        ))
      ) : (
        <EmptyPage text={"There are currently no message"} />
      )}
    </div>
  );
};

export default Messages;
