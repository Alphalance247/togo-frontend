import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom"; // Import Link and useLocation
import { useSelector, useDispatch } from "react-redux";
import {
  FaTachometerAlt,
  FaUsers,
  FaChartLine,
  FaDollarSign,
  // FaCogs,
  FaFileAlt,
  FaMapMarkedAlt,
  FaRoute,
  FaUserShield,
  FaSignOutAlt,
} from "react-icons/fa";
import { MdSecurity, MdOutlineMarkEmailUnread, MdEvent } from "react-icons/md";

// import { TbBrandGoogleAnalytics } from "react-icons/tb";
import { BsCardText } from "react-icons/bs";

import { logo } from "@assets";
import { signout } from "@/utils";

function Sidebar({ isOpen = false, onClose = () => {} }) {
  const location = useLocation(); // Get the current location
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user);
  const isAdmin = Boolean(user?.is_staff || user?.is_superuser);

  const handleLogout = () => {
    signout(navigate, dispatch, null, "/admin/signin");
  };

  const menuItems = [
    { name: "Dashboard", icon: <FaTachometerAlt />, path: "/admin/dashboard" },
    // { name: "Permissions", icon: <MdSecurity />, path: "/admin/permissions" },
    {
      name: "Passenger Analytics",
      icon: <FaUsers />,
      path: "/admin/user-analytics",
    },
    {
      name: "Driver Analytics",
      icon: <FaChartLine />,
      path: "/admin/driver-analytics",
    },
    ...(isAdmin
      ? [
          {
            name: "Regulator Analytics",
            icon: <FaUserShield />,
            path: "/admin/regulator-analytics",
          },
        ]
      : []),
    {
      name: "Financial Analytics",
      icon: <FaDollarSign />,
      path: "/admin/financial-analytics",
    },
    {
      name: "Ride Analytics",
      icon: <FaRoute />,
      path: "/admin/ride-analytics",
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
    // { name: "Prompt Cards", icon: <BsCardText />, path: "/admin/prompt-cards" },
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
    <aside
      className={`fixed inset-y-0 left-0 z-40 w-[260px] max-w-[85vw] p-5 pr-0 bg-gray-100 min-h-dvh transition-transform duration-300 ease-in-out md:static md:z-auto md:translate-x-0 md:w-1/5 md:max-w-none md:min-w-64 ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      {/* Sidebar Header with Logo */}
      <div className="h-full px-4 pt-10 pb-6 bg-white rounded-lg shadow-lg flex flex-col">
        <div className="mb-6">
          <img src={logo} alt="Company Logo" className="max-w-full h-auto" />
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
                <Link to={item.path} className="flex items-center w-full" onClick={onClose}>
                  <span className="mr-3 text-lg">{item.icon}</span>
                  <span>{item.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Logout */}
        <div className="mt-auto pt-8">
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 p-3 text-sm font-medium text-red-600 rounded-lg cursor-pointer hover:bg-red-50 transition-colors"
          >
            <FaSignOutAlt className="text-lg" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
