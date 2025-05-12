import React from "react";
import { Link, useLocation } from "react-router-dom"; // Import Link and useLocation
import {
  FaTachometerAlt,
  FaUsers,
  FaChartLine,
  FaDollarSign,
  // FaCogs,
  FaFileAlt,
  FaMapMarkedAlt,
} from "react-icons/fa";
import { MdSecurity, MdOutlineMarkEmailUnread, MdEvent } from "react-icons/md";

// import { TbBrandGoogleAnalytics } from "react-icons/tb";
import { BsCardText } from "react-icons/bs";

import { logo } from "@assets";

function Sidebar() {
  const location = useLocation(); // Get the current location
  const menuItems = [
    { name: "Dashboard", icon: <FaTachometerAlt />, path: "/admin/dashboard" },
    // { name: "Permissions", icon: <MdSecurity />, path: "/admin/permissions" },
    {
      name: "User Analytics",
      icon: <FaUsers />,
      path: "/admin/user-analytics",
    },
    {
      name: "Financial Analytics",
      icon: <FaDollarSign />,
      path: "/admin/financial-analytics",
    },
    {
      name: "Driver Analytics",
      icon: <FaChartLine />,
      path: "/admin/driver-analytics",
    },

    // {
    //   name: "Operation Metrics",
    //   icon: <FaCogs />,
    //   path: "/admin/operation-metrics",
    // },
    // {
    //   name: "Reports",
    //   icon: <TbBrandGoogleAnalytics />,
    //   path: "/admin/reports",
    // },
    {
      name: "Events Analytics",
      icon: <MdEvent />,
      path: "/admin/events",
    },
    { name: "Prompt Cards", icon: <BsCardText />, path: "/admin/prompt-cards" },
    {
      name: "Tour by togo",
      icon: <FaMapMarkedAlt />,
      path: "/admin/tour-by-togo",
    },
    // {
    //   name: "Email Ads",
    //   icon: <MdOutlineMarkEmailUnread />,
    //   path: "/admin/email-ads",
    // },
  ];

  return (
    <aside className="w-1/5 p-5 pr-0 bg-gray-100 min-h-dvh min-w-64">
      {/* Sidebar Header with Logo */}
      <div className="h-full px-4 pt-10 pb-32 bg-white rounded-lg shadow-lg">
        <div className="mb-6">
          <img src={logo} alt="Company Logo" />
        </div>

        {/* Navigation Menu */}
        <nav>
          <ul className="space-y-4">
            {menuItems.map((item, index) => (
              <li
                key={index}
                className={`flex items-center p-3 text-sm font-medium text-gray-700 transition-colors rounded-lg cursor-pointer 
                  ${
                    location.pathname.startsWith(item.path)
                      ? "bg-gold-300"
                      : "hover:bg-gold-200"
                  } 
                  focus:bg-gold-300 focus:outline-none focus:ring-2 focus:ring-black`}
              >
                <Link to={item.path} className="flex items-center w-full">
                  <span className="mr-3 text-lg">{item.icon}</span>
                  <span>{item.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </aside>
  );
}

export default Sidebar;
