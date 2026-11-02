import React, { useEffect, useState } from "react";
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
  FaBus,
  FaChevronDown,
  FaSignOutAlt,
} from "react-icons/fa";
import { MdSecurity, MdOutlineMarkEmailUnread, MdEvent } from "react-icons/md";

// import { TbBrandGoogleAnalytics } from "react-icons/tb";
import { BsCardText } from "react-icons/bs";

import { logo } from "@assets";
import { signout, canViewPassengerAnalytics } from "@/utils";

function Sidebar({ isOpen = false, onClose = () => {} }) {
  const location = useLocation(); // Get the current location
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user);
  const isAdmin = Boolean(user?.is_staff || user?.is_superuser);
  const isPartner = user?.user_type === "partner";
  const partnerTypes = user?.partner_types || [];
  const isGovernmentPartner = isPartner && canViewPassengerAnalytics(user);
  const isTransportationPartner =
    isPartner &&
    (partnerTypes.includes("transportation") ||
      !partnerTypes.includes("government"));

  const handleLogout = () => {
    signout(navigate, dispatch, null, "/admin/signin");
  };

  const menuItems = [
    { name: "Dashboard", icon: <FaTachometerAlt />, path: "/admin/dashboard" },
    // { name: "Permissions", icon: <MdSecurity />, path: "/admin/permissions" },
    ...(isGovernmentPartner || isAdmin
      ? [
          {
            name: "Passenger Analytics",
            icon: <FaUsers />,
            path: "/admin/user-analytics",
          },
        ]
      : []),
      
    ...((isGovernmentPartner || isTransportationPartner || isAdmin)
      ? [
          {
            name: "Driver Analytics",
            icon: <FaChartLine />,
            path: "/admin/driver-analytics",
          },
        ]
      : []),
    ...(isAdmin
      ? [
          {
            name: "Partner Analytics",
            icon: <FaUserShield />,
            path: "/admin/Partner-analytics",
          },
        ]
      : []),
    ...((isGovernmentPartner || isTransportationPartner || isAdmin)
      ? [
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
        ]
      : []),
    ...(isAdmin 
      ? [
        {
          name: "NYSC Analytics",
          icon: <FaBus />,
          path: "/admin/nysc-analytics",
          children: [
            { name: "Overview", path: "/admin/nysc-analytics" },
            { name: "Bookings", path: "/admin/nysc-analytics/bookings" },
            { name: "Routes & Departures", path: "/admin/nysc-analytics/routes" },
            { name: "Manage Schedules", path: "/admin/nysc-analytics/schedules" },
            { name: "Revenue", path: "/admin/nysc-analytics/revenue" },
          ],
        }
      ]
    :[]),
    
    ...(isTransportationPartner && !isAdmin
      ? [
        {
          name: "NYSC",
          icon: <FaBus />,
          path: "/admin/nysc-analytics",
          children: [
            { name: "Overview", path: "/admin/nysc-analytics" },
            { name: "Bookings", path: "/admin/nysc-analytics/bookings" },
            { name: "Manage Schedules", path: "/admin/nysc-analytics/schedules" },
            { name: "Revenue", path: "/admin/nysc-analytics/revenue" },
          ],
        }
      ]
      :[]),


    ...(isTransportationPartner || isAdmin
      ? [
          {
            name: "Partner Routes",
            icon: <FaRoute />,
            path: "/admin/partner-routes",
            children: [
              { name: "Overview", path: "/admin/partner-routes" },
              { name: "Bookings", path: "/admin/partner-routes/bookings" },
              { name: "Routes & Departures", path: "/admin/partner-routes/routes" },
              { name: "Manage Schedules", path: "/admin/partner-routes/schedules" },
              { name: "Revenue", path: "/admin/partner-routes/revenue" },
            ],
          },
        ]
      : []),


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
    ...( isAdmin
      ? [
          {
            name: "Events Analytics",
            icon: <MdEvent />,
            path: "/admin/events",
          },
        ]
      : []),
    
    // { name: "Prompt Cards", icon: <BsCardText />, path: "/admin/prompt-cards" },
    ...( isAdmin
      ? [
          {
            name: "Tour by togo",
            icon: <FaMapMarkedAlt />,
            path: "/admin/tour-by-togo",
          },
        ]
      : []),
    
    ...(isPartner
      ? [
          {
            name: "API Integration",
            icon: <FaRoute />,
            path: "/admin/api-integration",
            children: [
              { name: "Try it Yourself", path: "/admin/api-integration" },
              { name: "Endpoints", path: "/admin/api-integration/endpoints" },
            ],
          },
        ]
      : []),
    
    // {
    //   name: "Email Ads",
    //   icon: <MdOutlineMarkEmailUnread />,
    //   path: "/admin/email-ads",
    // },
  ];

  // Dropdowns: seeded from the current route and re-opened whenever a child
  // route is visited, so a deep link always reveals the active section.
  const [openMenus, setOpenMenus] = useState(() =>
    menuItems.reduce((acc, item) => {
      if (item.children?.length) {
        acc[item.name] = item.children.some((child) =>
          location.pathname.startsWith(child.path)
        );
      }
      return acc;
    }, {})
  );

  useEffect(() => {
    setOpenMenus((prev) => {
      const next = { ...prev };
      menuItems.forEach((item) => {
        if (
          item.children?.length &&
          item.children.some((child) => location.pathname.startsWith(child.path))
        ) {
          next[item.name] = true;
        }
      });
      return next;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  const toggleMenu = (name) =>
    setOpenMenus((prev) => ({ ...prev, [name]: !prev[name] }));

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
        <nav className="overflow-y-auto">
          <ul className="space-y-4">
            {menuItems.map((item, index) => {
              const hasChildren = Boolean(item.children?.length);
              const isActive = hasChildren
                ? item.children.some((child) =>
                    location.pathname.startsWith(child.path)
                  )
                : location.pathname.startsWith(item.path);
              const isOpen = Boolean(openMenus[item.name]);

              if (!hasChildren) {
                return (
                  <li
                    key={index}
                    className={`flex items-center p-3 text-sm font-medium text-gray-700 transition-colors rounded-lg cursor-pointer 
                      ${isActive ? "bg-gold-300" : "hover:bg-gold-200"} 
                      focus:bg-gold-300 focus:outline-none focus:ring-2 focus:ring-black`}
                  >
                    <Link
                      to={item.path}
                      className="flex items-center w-full"
                      onClick={onClose}
                    >
                      <span className="mr-3 text-lg">{item.icon}</span>
                      <span>{item.name}</span>
                    </Link>
                  </li>
                );
              }

              return (
                <li key={index}>
                  <button
                    type="button"
                    onClick={() => toggleMenu(item.name)}
                    aria-expanded={isOpen}
                    className={`flex items-center justify-between w-full p-3 text-sm font-medium text-gray-700 transition-colors rounded-lg cursor-pointer 
                      ${isActive ? "bg-gold-300" : "hover:bg-gold-200"} 
                      focus:bg-gold-300 focus:outline-none focus:ring-2 focus:ring-black`}
                  >
                    <span className="flex items-center">
                      <span className="mr-3 text-lg">{item.icon}</span>
                      <span>{item.name}</span>
                    </span>
                    <span
                      className="text-xs transition-transform duration-200"
                      style={{
                        transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                      }}
                    >
                      <FaChevronDown />
                    </span>
                  </button>

                  {isOpen && (
                    <ul className="mt-2 ml-4 space-y-1 border-l border-gray-200 pl-3">
                      {item.children.map((child) => (
                        <li key={child.path}>
                          <Link
                            to={child.path}
                            onClick={onClose}
                            className={`block px-3 py-2 text-sm rounded-lg transition-colors ${
                              location.pathname === child.path
                                ? "bg-gold-300 text-gray-900 font-medium"
                                : "text-gray-600 hover:bg-gold-200"
                            }`}
                          >
                            {child.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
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

