import React from "react";
import Header from "./Header";

const MainLayout = ({ children }) => {
  return (
    <div className="w-11/12 mx-auto text-gray-950 font-poppins">
      <Header />
      {children}
    </div>
  );
};

export default MainLayout;
