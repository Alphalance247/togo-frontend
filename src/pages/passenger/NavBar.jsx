/* eslint-disable react/prop-types */
import { Link } from "react-router-dom";
import { HomeIcon, Map, Ticket, Settings } from "lucide-react";
const NavBar = ({ currentRoute }) => {
  return (
    <div className="h-[100px] fixed bottom-0 pt-[12px] w-[90vw] max-w-[640px] sm:px-0 pb-[32px] bg-white border-t">
      <div className="w-full  py-[12px] flex  justify-between items-center bg-white">
        <Link
          className="flex flex-col items-center gap-1"
          to={"/passenger/home"}
        >
          {currentRoute === "home" ? (
            <HomeIcon className="w-[53]" />
          ) : (
            <HomeIcon className="w-[53] text-gray-400" />
          )}

          {currentRoute === "home" ? (
            <span className="text-[10.5px]">Home</span>
          ) : (
            <span className="text-[10.5px] text-gray-400">Home</span>
          )}
        </Link>
        <Link
          className="flex flex-col items-center gap-1"
          to={"/passenger/order"}
        >
          {currentRoute === "order" ? (
            <Map className="w-[53]" />
          ) : (
            <Map className="w-[53] text-gray-400" />
          )}

          {currentRoute === "order" ? (
            <span className="text-[10.5px]">Orders</span>
          ) : (
            <span className="text-[10.5px] text-gray-400">Orders</span>
          )}
        </Link>
        <Link
          className="flex flex-col items-center gap-1"
          to={"/passenger/tickets"}
        >
          {currentRoute === "ticket" ? (
            <Ticket className="w-[53]" />
          ) : (
            <Ticket className="w-[53] text-gray-400" />
          )}

          {currentRoute === "ticket" ? (
            <span className="text-[10.5px]">Tickets</span>
          ) : (
            <span className="text-[10.5px] text-gray-400">Tickets</span>
          )}
        </Link>
        <Link
          className="flex flex-col items-center gap-1"
          to={"/passenger/settings"}
        >
          {currentRoute === "settings" ? (
            <Settings className="w-[53]" />
          ) : (
            <Settings className="w-[53] text-gray-400" />
          )}

          {currentRoute === "settings" ? (
            <span className="text-[10.5px]">Settings</span>
          ) : (
            <span className="text-[10.5px] text-gray-400">Settings</span>
          )}
        </Link>
      </div>
    </div>
  );
};

export default NavBar;
