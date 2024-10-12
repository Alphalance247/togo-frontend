import React from 'react';
import Head from '@assets/Ellipse2.png';
import Notification from '@assets/notification.png';
import Search from '@assets/search-normal.png';

function TopBar({ pageTitle, pageSubtitle }) {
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
        <div className="p-6 text-xs text-slate-500">Activity</div>
        <div className="relative mr-4">
          <input
            type="text"
            placeholder="Enter keyword"
            className="border border-gray-300 rounded-lg p-2 text-sm w-[400px]"
          />
          <img
            src={Search}
            alt="Search"
            className="absolute w-4 h-4 transform -translate-y-1/2 right-2 top-1/2"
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
