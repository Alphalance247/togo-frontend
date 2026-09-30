import React, { useState } from "react";
import Sidebar from "./Sidebar";
import TopBar from "./Topbar";

const Layout = ({ children, pageTitle, pageSubtitle }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex w-full min-h-dvh bg-gray-100">
      {/* Overlay for the off-canvas sidebar (only below md) */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/40 md:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex flex-col flex-1 min-w-0 w-4/5 p-4 md:p-6">
        <TopBar
          pageTitle={pageTitle}
          pageSubtitle={pageSubtitle}
          onMenuClick={() => setSidebarOpen((open) => !open)}
        />
        <div className="mt-4">{children}</div>
      </div>
    </div>
  );
};

export default Layout;