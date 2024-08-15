import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { Link } from "react-router-dom";
import { toggleLoader } from "../../reducers/loaderReducer";
import { newNotification } from "../../reducers/notificationReducer";
import { getChatConnectedUsers } from "../../services/chat";
import EmptyPage from "../../components/EmptyPage";


const Messages = () => {
  const messages = useSelector((state) => state.messages);
  const { token } = useSelector((state) => state.user);
  const [connecteUsers, setConnectedUsers] = useState([]);
  const dispatch = useDispatch();

  const initializeRiderChatDataToLocalStorage = (data) => {
    console.log(data)
    // Retrieve existing passenger chats from local storage
    const existingRiderChatData =
      JSON.parse(localStorage.getItem("riderChatData")) || {};

    // Reduce the new data array to add or update the passenger chats
    const updatedRiderChatData = data.reduce((acc, rider) => {
      const riderId = rider.chat_user.id;

      // Check if there are existing messages for this riderId
      const existingRiderData = existingRiderChatData[riderId] || {
        riderInfo: {
          name: `${rider.chat_user.first_name} ${rider.chat_user.last_name}`,
          phoneNo: rider.chat_user.phone_no,
          plateNo: rider.chat_user.vehicle.plate_no,
          vehicleBrand: rider.chat_user.vehicle.vehicle_brand
        },
      };

      // Update or add the rider data without clearing existing messages
      acc[riderId] = {
        ...existingRiderData,
        riderInfo: {
          name: `${rider.chat_user.first_name} ${rider.chat_user.last_name}`,
          phoneNo: rider.chat_user.phone_no,
          plateNo: rider.chat_user.vehicle.plate_no,
          vehicleBrand: rider.chat_user.vehicle.brand
        },
      };

      return acc;
    }, existingRiderChatData);

    // Set the updated passenger chats back to local storage
    localStorage.setItem(
      "riderChatData",
      JSON.stringify(updatedRiderChatData)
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
          initializeRiderChatDataToLocalStorage(data);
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
        connecteUsers?.map((chat) => (
          <Link
            to={`/passenger/inbox/message/${chat.chat_user.id}/?room_id=${chat.id}`}
            key={chat.chat_user.id}
            className="w-full h-[72px] rounded-[10px] p-4 pr-6 flex justify-between bg-[#F3F3F3]"
          >
            <div className="w-[174px] h-10 flex gap-4">
              <img
                className="w-10 h-10 rounded-full object-cover object-center"
                src={chat.chat_user.user_picture}
                alt=""
              />
              <div className="w-[118px] h-[36px] flex flex-col gap-1">
                <p className="poppins w-[203px] h-[60px] leading-4 font-semibold text-[13.11px] text-[#1D1E1D]">
                  {chat.chat_user.first_name} {chat.chat_user.last_name}
                </p>
                <p className="poppins w-full h-4 text-[13.11px] leading-4 text-[#949494]">
                  {chat?.last_message?.slice(0, 10)}
                </p>
              </div>
            </div>

            <div className=" h-10 flex flex-col gap-1 items-end">
              {Number(chat.num_waiting_messages) > 0 && (
                <p className="w-5 h-5 rounded-full py-[2px] px-[7px] bg-[#1D1E1D] text-white poppins text-[9.5px] leading-4">
                  {chat.num_waiting_messages}
                </p>
              )}
              <p className="w-fit h-4 poppins text-[9.26px] leading-4 text-[#121212] ">
                {chat.last_message_time}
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
