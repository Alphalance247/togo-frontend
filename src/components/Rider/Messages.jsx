import { useSelector } from 'react-redux'

import { Link } from "react-router-dom";

const Messages = () => {
  const messages = useSelector((state) => state.messages)

  return (

    <div className="w-full min-h-[77vh] flex flex-col gap-3">
      {messages.map((message) => (
        <Link
        to={`/rider/inbox/message/${message.userId}`}
          key={message.userId}
          className="w-full h-[72px] rounded-[10px] p-4 flex gap-[76px] bg-[#F3F3F3]"
        >
          <div className="w-[174px] h-10 flex gap-4">
            <img src={message.userPicture} alt="" />
            <div className="w-[118px] h-[36px] flex flex-col gap-1">
              <p className="poppins w-[203px] h-[60px] leading-4 font-semibold text-[13.11px] text-[#1D1E1D]">
                {message.userName}
              </p>
              <p className="poppins w-full h-4 text-[13.11px] leading-4 text-[#949494]">
                {message.latestMessage}
              </p>
            </div>
          </div>

          <div className="w-[58px] h-10 flex flex-col gap-1 items-end">
            {message.unreadMessage > 0 && (
              <p className="w-5 h-5 rounded-full py-[2px] px-[7px] bg-[#1D1E1D] text-white poppins text-[9.5px] leading-4">
                {message.unreadMessage}
              </p>
            )}
            <p className="w-[37px] h-4 poppins text-[9.26px] leading-4 text-[#121212] ">
              {message.time}
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default Messages;
