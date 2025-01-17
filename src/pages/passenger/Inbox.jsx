import 'swiper/css';
import searchIcon from '../../../assets/rider-search-normal.png';
import Messages from './Messages';
import Calls from './Calls';
import { useState } from 'react';
import NavigateBack from '../../components/NavigateBack';

const Inbox = () => {
  const [messagesActive, setMessagesActive] = useState(true);
  // const handlers = useSwipeable({
  //   onSwiped: (eventData) => console.log("User Swiped!", eventData),
  // });

  const handleMessagesClick = () => {
    setMessagesActive(true);
  };

  const handleCallsClick = () => {
    setMessagesActive(false);
  };

  return (
    <div className="max-w-[640px] w-[90%] mx-auto pt-8 flex flex-col gap-4">
      <div className="flex w-full justify-between items-center">
        <NavigateBack
          currentRoute="Inbox"
          previousRoute={'home'}
          inbox={true}
        //   currentRouteWidth="46px"
        />
        <div className="w-10 h-10 p-[10px] flex gap-[10px] ">
          <img className="w-[50px]" src={searchIcon} alt="" />
        </div>
      </div>

      <div className="w-full flex flex-col gap-6">
        <div className="w-full h-6 flex gap-5 justify-between">
          <p
            onClick={handleMessagesClick}
            className={
              messagesActive
                ? 'poppins w-40 h-6 pb-[6px] border-b-[3px] text-[13.11px] rounded-sm border-[#1D1E1D] leading-4 text-center text-black'
                : 'poppins w-40 h-6 pb-[6px] border-b-[3px] text-[13.11px] rounded-sm leading-4 text-center text-black'
            }
          >
            Messages
          </p>
          <p
            onClick={handleCallsClick}
            className={
              !messagesActive
                ? 'poppins w-40 h-6 pb-[6px] border-b-[3px] text-[13.11px] rounded-sm border-[#1D1E1D] leading-4 text-center text-black'
                : 'poppins w-40 h-6 pb-[6px] border-b-[3px] text-[13.11px] rounded-sm leading-4 text-center text-black'
            }
          >
            Calls
          </p>
        </div>
      </div>

      {messagesActive ? <Messages /> : <Calls />}
    </div>
  );
};

export default Inbox;
