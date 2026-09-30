import React from 'react';
import Head from '@assets/Ellipse2.png';
import Notification from '@assets/notification.png';
import Search from '@assets/search-normal.png';
import { FaBars } from 'react-icons/fa';
import { useSelector } from 'react-redux';

function TopBar({ pageTitle, pageSubtitle, onMenuClick }) {
  const { user } = useSelector((state) => state.user);

  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 poppins">
      <div className="flex items-center gap-3 min-w-0">
        {onMenuClick && (
          <button
            type="button"
            onClick={onMenuClick}
            aria-label="Toggle navigation menu"
            className="p-2 text-gray-700 md:hidden"
          >
            <FaBars size={20} />
          </button>
        )}
        <div className="min-w-0">
          <h1 className="text-[23.04px] font-bold whitespace-nowrap overflow-hidden text-ellipsis max-w-[500px]"> {/* Dynamic Title */}
            {pageTitle}
          </h1>
          <p className="text-sm text-black whitespace-nowrap overflow-hidden text-ellipsis max-w-[500px]"> {/* Dynamic Subtitle */}
            {pageSubtitle}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-y-2 ml-auto">
        <button className="p-2 md:p-6 text-xs text-[#B9B9B9]">Activity</button>
        <div className="relative mr-4 w-full max-w-[400px] md:w-[400px]">
          <input
            type="text"
            placeholder="Enter keyword"
            className="outline-none rounded-lg px-6 text-sm w-full h-[50px] bg-[#E8E9E8]"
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