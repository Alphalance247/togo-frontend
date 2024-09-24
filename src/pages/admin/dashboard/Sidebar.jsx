import React from 'react';
import { FaTachometerAlt, FaUsers, FaChartLine, FaDollarSign, FaCogs, FaFileAlt } from 'react-icons/fa';
import { MdSecurity } from 'react-icons/md';
import Layer from '../../../../assets/layer.png'

function Sidebar() {
  const menuItems = [
    { name: "Dashboard", icon: <FaTachometerAlt /> },
    { name: "Permissions", icon: <MdSecurity /> },
    { name: "User Analytics", icon: <FaUsers /> },
    { name: "Financial Analytics", icon: <FaDollarSign /> },
    { name: "Driver Analytics", icon: <FaChartLine /> },
    { name: "Operation Metrics", icon: <FaCogs /> },
    { name: "Reports", icon: <FaFileAlt /> },
    { name: "Prompt Cards", icon: <FaFileAlt /> },
  ];

  return (
    <div className="w-70 h-[900px] bg-gray-100 p-5 poppins">
      <div className='bg-white p-2  h-full '>
      <div className='pb-3'><img src={Layer} alt="" /></div>
      <ul>
        {menuItems.map((item, index) => (
          <li key={index} className="text-[13.33px] flex items-center text-gray-700 py-5 px-3 rounded-lg hover:bg-gray-200 cursor-pointer">
            <span className="mr-3">{item.icon}</span>
            <span>{item.name}</span>
          </li>
        ))}
      </ul>
      </div>
    </div>
  );
}

export default Sidebar;
