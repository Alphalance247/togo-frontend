import React from 'react';
import { FaTachometerAlt, FaUsers, FaChartLine, FaDollarSign, FaCogs, FaFileAlt } from 'react-icons/fa';
import { MdSecurity } from 'react-icons/md';
import { logo } from '@assets';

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
    <aside className="w-64 min-h-screen p-5 bg-gray-100">
      {/* Sidebar Header with Logo */}
      <div className="h-full p-4 bg-white rounded-lg shadow-lg">
        <div className="flex justify-center mb-6">
          <img src={logo} alt="Company Logo" className="w-32" />
        </div>

        {/* Navigation Menu */}
        <nav>
          <ul className="space-y-4">
            {menuItems.map((item, index) => (
              <li
                key={index}
                className="flex items-center p-3 text-sm font-medium text-gray-700 transition-colors rounded-lg cursor-pointer hover:bg-gray-200 focus:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-black"
              >
                <span className="mr-3 text-lg">{item.icon}</span>
                <span>{item.name}</span>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </aside>
  );
}

export default Sidebar;
