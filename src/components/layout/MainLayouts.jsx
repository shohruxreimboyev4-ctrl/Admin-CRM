import { Outlet } from "react-router-dom";
import Header from "../Header";
import { TopBar } from "../../pages/Asosiy";
import { useState } from "react";

const MainLayouts = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const toggleSidebar = () => setSidebarOpen((prev) => !prev);

  return (
    <div className="min-h-screen flex overflow-hidden">
      <Header isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* CONTENT */}
      <div
        className={`
          flex-1 flex flex-col transition-all duration-300
          ${sidebarOpen ? "lg:ml-64" : "lg:ml-0"}
        `}
      >
        <TopBar toggleSidebar={toggleSidebar} />

        <main className="flex-1 p-3 sm:p-6 overflow-auto bg-gray-50 dark:bg-gray-950">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayouts;
