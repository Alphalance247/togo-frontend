import darklogo from "../../../../assets/dark-logo.svg";
import { NavLink } from "react-router-dom";
import React, { useState } from "react";
import { AiOutlineClose, AiOutlineMenu } from "react-icons/ai";

const Header = () => {
  // State to manage the navbar's visibility
  const [nav, setNav] = useState(false);

  // Toggle function to handle the navbar's display
  const handleNav = () => {
    setNav(!nav);
  };

  // Function to close the mobile menu when a link is clicked
  const closeMenu = () => {
    setNav(false);
  };

  return (
    <header className="flex justify-between md:justify-start items-center space-x-20 my-10">
      <img
        src={darklogo}
        className={nav ? "z-40 invert delay-300" : ""}
        alt="Dark Logo"
      />
      {/* Mobile Navigation Icon */}
      <div
        onClick={handleNav}
        aria-expanded={nav ? "true" : "false"}
        aria-controls="mobile-menu"
        className="block md:hidden cursor-pointer z-40"
      >
        {nav ? (
          <AiOutlineClose size={20} className="text-white" />
        ) : (
          <AiOutlineMenu size={20} />
        )}
      </div>

      <nav className="md:flex w-4/5 justify-between hidden">
        <ul className="flex gap-8 items-center">
          <li>
            <NavLink
              to="/ride"
              className={({ isActive }) =>
                isActive ? "text-gray-900 font-bold" : "hover:text-gray-700"
              }
            >
              Ride
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/drive-and-earn"
              className={({ isActive }) =>
                isActive ? "text-gray-900 font-bold" : "hover:text-gray-700"
              }
            >
              Drive & Earn
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive ? "text-gray-900 font-bold" : "hover:text-gray-700"
              }
            >
              About
            </NavLink>
          </li>
        </ul>
        <div className="flex gap-8 items-center">
          <NavLink
            to="/signin"
            className={({ isActive }) =>
              isActive ? "text-gray-900 font-bold" : "hover:text-gray-700"
            }
          >
            Sign In
          </NavLink>
          <NavLink
            to="/signup/passenger"
            className={({ isActive }) =>
              isActive
                ? "bg-gray-800 text-white font-semibold px-8 py-3 rounded-lg"
                : "bg-gray-900 px-8 py-3 text-white rounded-lg hover:bg-gray-800"
            }
          >
            Sign Up
          </NavLink>
        </div>
      </nav>

      {/* Mobile Navigation Menu */}
      <ul
        id="mobile-menu"
        className={
          nav
            ? "fixed flex flex-col gap-4 items-center text-white pt-32 z-30 md:hidden right-0 top-0 w-full h-full border-r border-r-gray-900 bg-gray-950 ease-in-out duration-500"
            : "ease-in-out w-full duration-500 fixed top-[-100%] bottom-0 right-[-100%] rounded-none"
        }
      >
        {/* Mobile Navigation Items */}
        <li>
          <NavLink
            to="/ride"
            onClick={closeMenu}
            className={({ isActive }) =>
              isActive ? "text-gray-900 font-bold" : "hover:text-gray-700"
            }
          >
            Ride
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/drive-and-earn"
            onClick={closeMenu}
            className={({ isActive }) =>
              isActive ? "text-gray-900 font-bold" : "hover:text-gray-700"
            }
          >
            Drive & Earn
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/about"
            onClick={closeMenu}
            className={({ isActive }) =>
              isActive ? "text-gray-900 font-bold" : "hover:text-gray-700"
            }
          >
            About
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/signin"
            onClick={closeMenu}
            className={({ isActive }) =>
              isActive ? "text-gray-900 font-bold" : "hover:text-gray-700"
            }
          >
            Sign In
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/signup/passenger"
            onClick={closeMenu}
            className={({ isActive }) =>
              isActive
                ? "text-gray-900 font-bold" : "hover:text-gray-700"
            }
          >
            Sign Up
          </NavLink>
        </li>
      </ul>
    </header>
  );
};

export default Header;
