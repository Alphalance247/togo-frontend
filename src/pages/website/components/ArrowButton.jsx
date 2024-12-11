import React from "react";
import { Link } from "react-router-dom";
import { ArrowIcon } from "../../../../assets";

const ArrowButton = ({ title }) => {
  return (
    <Link
      to={"/"}
      className="z-10 flex hover:bg-secondary hover:text-white items-center justify-center w-full gap-3 p-3 px-10 mt-6 text-black bg-white border-2 border-black rounded-lg sm:w-[72%] hover:bg-blend-darken"
    >
      <span className="text-xl whitespace-nowrap">{title}</span>
      <img src={ArrowIcon} className="w-10 h-10" alt="chrome icon" />
    </Link>
  );
};

export default ArrowButton;
