import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { FiSidebar } from "react-icons/fi";
import { FaRegMoon } from "react-icons/fa";
import { IoHomeOutline, IoSunnyOutline } from "react-icons/io5";
import { LuCircleUser } from "react-icons/lu";
import { GoPeople } from "react-icons/go";

export const TopBar = ({ toggleSidebar }) => {
  const { pathname } = useLocation();
  const [isDark, setIsDark] = useState(() => {
    try {
      const savedTheme = localStorage.getItem("theme");
      return savedTheme === "dark";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {  
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  const current =
    nameMap[pathname] ||
    (pathname === "/" ? "Asosiy" : pathname.split("/").pop());

  const showSecond = pathname !== "/asosiy" && pathname !== "/";

  return (
    <header className="w-full sticky top-0 z-50 bg-white dark:bg-gray-900 border-b">
      <div className="px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={toggleSidebar}
            className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <FiSidebar className="text-2xl text-gray-700 dark:text-gray-300" />
          </button>

          <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
            <span className="font-medium">Asosiy</span>
            {showSecond && (
              <>
                <span className="text-gray-400 dark:text-gray-500">/</span>
                <span className="font-semibold">{current}</span>
              </>
            )}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsDark((prev) => !prev)}
            className="p-2 rounded-lg border border-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            {isDark ? (
              <IoSunnyOutline className="text-xl text-yellow-400" />
            ) : (
              <FaRegMoon className="text-xl text-gray-700" />
            )}
          </button>

          <div className="flex items-center gap-3 px-3 py-1.5">
            <div className="text-right">
              <div className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                Olimbek Olimov
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                <GoPeople className="inline mr-1" />
                Manager
              </div>
            </div>

            <div className="flex items-center justify-center">
              <LuCircleUser className="text-4xl text-gray-600 dark:text-gray-300" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

const nameMap = {
  "/asosiy": "Asosiy",
  "/menagerlar": "Menagerlar",
  "/adminlar": "Adminlar",
  "/ustozlar": "Ustozlar",
  "/studentlar": "Studentlar",
  "/guruhlar": "Guruhlar",
  "/kurslar": "Kurslar",
  "/payment": "Payment",
  "/profile": "Profile",
  "/sozlamalar": "Sozlamalar",
  "/chiqish": "Chiqish",
};

// Asosiy sahifa komponenti
export default function Asosiy() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200">
        Dashboard
      </h1>
    </div>

  );
}
