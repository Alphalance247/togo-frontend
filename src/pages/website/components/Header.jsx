import darklogo from "../../../../assets/dark-logo.svg";
import { Link } from "react-router-dom";
import React, { useState } from "react";
import { AiOutlineClose, AiOutlineMenu } from "react-icons/ai";

const Header = () => {
  // State to manage the navbar's visibility
  const [nav, setNav] = useState(false);

  // Toggle function to handle the navbar's display
  const handleNav = () => {
    setNav(!nav);
  };

  return (
    <header className="flex justify-between md:justify-start items-center space-x-20 my-10">
      <img
        src={darklogo}
        className={nav ? "z-40 invert delay-300" : ""}
        alt="Dark Logo"
      />
      {/* Mobile Navigation Icon */}
      <div onClick={handleNav} className="block md:hidden cursor-pointer z-40">
        {nav ? (
          <AiOutlineClose size={20} className="text-white" />
        ) : (
          <AiOutlineMenu size={20} />
        )}
      </div>

      <nav className="md:flex w-4/5 justify-between hidden">
        <ul className="flex gap-8 items-center">
          <li>
            <Link to="/ride" className="hover:text-gray-700">
              Ride
            </Link>
          </li>
          <li>
            <Link to="/drive-and-earn" className="hover:text-gray-700">
              Drive & Earn
            </Link>
          </li>
          <li>
            <Link to="/about" className="hover:text-gray-700">
              About
            </Link>
          </li>
        </ul>
        <div className="flex gap-8 items-center">
          <Link to="/signin" className="hover:text-gray-700">
            Sign In
          </Link>
          <Link
            to="/signup/passenger"
            className="bg-gray-900 px-8 py-3 text-white rounded-lg z-10 hover:bg-gray-800 hover:text-gray-950 hover:font-semibold custom-button relative"
          >
            Sign Up
          </Link>
        </div>
      </nav>

      {/* Mobile Navigation Menu */}
      <ul
        className={
          nav
            ? "fixed flex flex-col gap-4 items-center text-white pt-32 z-30 md:hidden right-0 top-0 w-full h-full border-r border-r-gray-900 bg-gray-950 ease-in-out duration-500"
            : "ease-in-out w-full duration-500 fixed top-[-100%] bottom-0 right-[-100%] rounded-none"
        }
      >
        {/* Mobile Navigation Items */}
        <li>
          <Link to="/ride" className="hover:text-gray-700">
            Ride
          </Link>
        </li>
        <li>
          <Link to="/drive-and-earn" className="hover:text-gray-700">
            Drive & Earn
          </Link>
        </li>
        <li>
          <Link to="/about" className="hover:text-gray-700">
            About
          </Link>
        </li>
        <li>
          <Link to="/signin" className="hover:text-gray-700">
            Sign In
          </Link>
        </li>
        <li>
          <Link to="/signup/passenger" className="hover:text-gray-700">
            Sign Up
          </Link>
        </li>
      </ul>
    </header>
  );
};

export default Header;
