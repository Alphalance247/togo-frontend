import React from 'react';
import Head from '@assets/Ellipse2.png';
import Notification from '@assets/notification.png';
import Search from '@assets/search-normal.png';
import { useSelector } from 'react-redux';

function TopBar({ pageTitle, pageSubtitle }) {
  const { user } = useSelector((state) => state.user);

  return (
    <div className="flex items-center justify-between poppins">
      <div>
        <h1 className="text-[23.04px] font-bold whitespace-nowrap overflow-hidden text-ellipsis max-w-[500px]"> {/* Dynamic Title */}
          {pageTitle}
        </h1>
        <p className="text-sm text-black whitespace-nowrap overflow-hidden text-ellipsis max-w-[500px]"> {/* Dynamic Subtitle */}
          {pageSubtitle}
        </p>
      </div>

      <div className="flex items-center">
        <button className="p-6 text-xs text-[#B9B9B9]">Activity</button>
        <div className="relative mr-4">
          <input
            type="text"
            placeholder="Enter keyword"
            className="outline-none rounded-lg px-6 text-sm w-[400px] h-[50px] bg-[#E8E9E8]"
          />
          <img
            src={Search}
            alt="Search"
            className="absolute w-5 h-5 right-3 top-1/3"
          />
        </div>
        <div className="flex items-center">
          <img src={Head} alt="Profile" className="w-8 h-8 rounded-full" />
          <div className="ml-2">
            <img src={Notification} alt="Notification" />
          </div>
        </div>
      </div>
    </div>
  );
}
export default TopBar;