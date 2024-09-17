import React from 'react';
import Image from '../../../assets/Ellipse 2.png';
import Notification from '../../../assets/notification.png';
import Search from '../../../assets/search-normal.png';

function TopBar() {
  return (
    <div className="poppins p-4 flex justify-between items-center">
      <div>
        <h1 className="text-[23.04] font-bold">User Analytics</h1>
        <p className="text-[13.33px] text-gray-500">Comprehensive Insights into User Behaviour and Engagement Metrics</p>
      </div>
      
      <div className="flex items-center">
        <div className='p-6'>Activity</div>
        <div className="relative mr-4 ">
          <input
            type="text"
            placeholder="Enter keyword"
            className="border border-gray-300 rounded-lg p-2 text-sm w-[400px]" // Added padding-left
          />
          <img
            src={Search}
            alt="Search"
            className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4"
          />
        </div>
        <div className="flex items-center">
          <img src={Image} alt="Profile" className="w-8 h-8 rounded-full" />
          <div className="ml-2"><img src={Notification} alt="Notification" /></div>
        </div>
      </div>
    </div>
  );
}

export default TopBar;
