import React from "react";
import Sidebar from "./Sidebar";
import TopBar from "./Topbar";

const Layout = ({ children, pageTitle, pageSubtitle }) => {
  return (
    <div className="flex w-full bg-gray-100">
      <Sidebar />
      <div className="flex flex-col flex-1 w-4/5 p-6">
        <TopBar pageTitle={pageTitle} pageSubtitle={pageSubtitle} />
        <div className="mt-4">{children}</div>
      </div>
    </div>
  );
};

export default Layout;
