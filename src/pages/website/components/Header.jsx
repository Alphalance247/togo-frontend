import darklogo from "../../../../assets/dark-logo.svg";
import { Link, NavLink } from "react-router-dom";
import React, { useState } from "react";
import { AiOutlineClose, AiOutlineMenu } from "react-icons/ai";
import useDisclosure from "../../../hooks/useDisclosure";
import { motion } from "framer-motion";

const Header = () => {
  const { isOpen, toggle, onClose } = useDisclosure();

  const links = [
    { to: "/", label: "Passengers" },
    { to: "/drive-and-earn", label: "Drive & Earn" },
    { to: "/togo-events", label: "To-Go - Event" },
    { to: "/tour", label: "Tour By To-Go" },
  ];

  return (
    <header className="flex items-center justify-between my-10 space-x-20 md:justify-start xmd:mb-14">
      <img src={darklogo} fetchPriority="high" className="z-40" alt="Dark Logo" />
      {/* Mobile Navigation Icon */}
      <div
        onClick={toggle}
        role="button"
        aria-label="Mobile Navigation Icon"
        aria-expanded={isOpen ? "true" : "false"}
        aria-controls="mobile-menu"
        className="z-40 block cursor-pointer md:hidden"
      >
        {isOpen ? <AiOutlineClose size={20} /> : <AiOutlineMenu size={20} />}
      </div>
      <nav className="justify-between hidden w-4/5 md:flex">
        <ul className="flex items-center gap-8 md:gap-4 lg:gap-8 xmd:gap-10">
          {links.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                className={
                  location.pathname === link.to
                    ? "text-gold-500 font-medium"
                    : "hover:text-gray-700 md:text-[15px] xmd:text-xl"
                }
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-8 md:gap-6 lg:gap-8">
          {/* TODO: Restore native sign-in/sign-up routes later */}
          {/* <NavLink
            to="/signin"
            className={
              location.pathname === "signin"
                ? "text-gold-500 font-medium "
                : "hover:text-gray-700 xmd:text-[19.2px]"
            }
          >
            Sign In
          </NavLink> */}
          <a
            href="https://wa.me/message/RYV4SUA2AFILN1"
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="text-gold-500  font-medium hover:text-gray-700 xmd:text-[19.2px]"
          >
            Sign In
          </a>
          {/* <NavLink
            to="/signup/passenger"
            className={
              location.pathname === "/signup/passenger"
                ? "bg-gray-800 text-white font-semibold px-8 py-3 rounded-lg "
                : "bg-gray-900 px-8 py-3 text-white rounded-lg hover:bg-gray-800 xmd:text-[19.2px]"
            }
          >
            Sign Up
          </NavLink> */}
          <a
            href="https://wa.me/message/RYV4SUA2AFILN1"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-900 px-8 py-3 text-white rounded-lg hover:bg-gray-800 xmd:text-[19.2px]"
          >
            Sign Up
          </a>
        </div>
      </nav>
      {/* Mobile Navigation Menu */}
      <motion.ul
        id="mobile-menu"
        role="list"
        initial={{ x: "100%" }}
        animate={{ x: isOpen ? 0 : "100%" }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="fixed top-0 right-0 z-30 flex flex-col w-full gap-4 px-8 pt-32 bg-white border-r md:hidden border-r-gray-900 min-h-svh"
      >
        {/* Mobile Navigation Items */}
        {links.map((link) => (
          <li key={link.to}>
            <NavLink
              to={link.to}
              onClick={onClose}
              className={`text-lg text-start ${
                location.pathname === link.to
                  ? "text-gray-900 font-bold text-lg"
                  : "hover:text-gray-700"
              }`}
            >
              {link.label}
            </NavLink>
          </li>
        ))}
        <li className="w-full mt-auto">
          {/* TODO: Restore native sign-in/sign-up routes later */}
          {/* <NavLink
            to="/signin"
            onClick={onClose}
            className={
              location.pathname === "signin"
                ? "text-gold-500 font-medium"
                : "hover:text-gray-700 w-full block text-center mx-auto max-w-lg"
            }
          >
            Sign In
          </NavLink> */}
          <a
            href="https://wa.me/message/RYV4SUA2AFILN1"
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="hover:text-gray-700 w-full block text-center mx-auto max-w-lg"
          >
            Sign In
          </a>
        </li>
        <li className="w-full mb-20">
          {/* <NavLink
            onClick={onClose}
            to="/signup/passenger"
            className={
              location.pathname === "/signup/passenger"
                ? "bg-gray-800 text-white font-semibold px-8 py-3 rounded-lg"
                : "bg-gray-900 px-8 py-3 text-white rounded-lg hover:bg-gray-800 w-full block text-center mx-auto max-w-lg"
            }
          >
            Sign Up
          </NavLink> */}
          <a
            href="https://wa.me/message/RYV4SUA2AFILN1"
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="bg-gray-900 px-8 py-3 text-white rounded-lg hover:bg-gray-800 w-full block text-center mx-auto max-w-lg"
          >
            Sign Up
          </a>
        </li>
      </motion.ul>
    </header>
  );
};

export default Header;
