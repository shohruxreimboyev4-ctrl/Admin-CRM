import React from "react";
import { NavLink } from "react-router-dom";
import {
  FaChalkboardTeacher,
  FaUserGraduate,
  FaMoneyBill,
} from "react-icons/fa";
import { AiOutlineHome } from "react-icons/ai";
import { BsPeople } from "react-icons/bs";
import { IoBookOutline, IoSettingsOutline } from "react-icons/io5";
import { CgProfile } from "react-icons/cg";
import { RxExit } from "react-icons/rx";

const menu = [
  { name: "Asosiy", path: "/asosiy", icon: <AiOutlineHome /> },
  { name: "Menagerlar", path: "/menagerlar", icon: <BsPeople /> },
  { name: "Adminlar", path: "/adminlar", icon: <BsPeople /> },
  { name: "Ustozlar", path: "/ustozlar", icon: <FaChalkboardTeacher /> },
  { name: "Studentlar", path: "/studentlar", icon: <FaUserGraduate /> },
  { name: "Guruhlar", path: "/guruhlar", icon: <BsPeople /> },
  { name: "Kurslar", path: "/kurslar", icon: <IoBookOutline /> },
  { name: "Payment", path: "/payment", icon: <FaMoneyBill /> },
];

const Header = ({ isOpen, onClose }) => {
  // Mobile da bosilganda yopish
  const handleClick = () => {
    if (window.innerWidth < 1024) {
      onClose();
    }
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed z-50 w-64 h-screen bg-white dark:bg-gray-900 border-r p-4 transition-all duration-300 ease-in-out ${
          isOpen ? "left-0" : "-left-64 lg:left-0"
        }`}
        style={{ top: 0 }}
      >
        <h1 className="font-bold mb-8 text-gray-800 dark:text-gray-200">
          Admin CRM
        </h1>

        <p className="font-semibold mb-4 text-gray-800 dark:text-gray-200">
          Menu
        </p>
        <nav className="space-y-1">
          {menu.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={handleClick}
              className={({ isActive }) =>
                `flex items-center gap-4 px-4 py-3 rounded-xl text-gray-700 dark:text-gray-300 ${
                  isActive
                    ? "border border-gray-400 font-semibold"
                    : "hover:bg-gray-50 dark:hover:bg-gray-800"
                }`
              }
            >
              <span className="text-lg">{item.icon}</span>
              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>

        <p className="font-semibold mt-6 mb-2 text-gray-800 dark:text-gray-200">
          Boshqalar
        </p>
        <nav className="space-y-1">
          <NavLink
            to="/sozlamalar"
            onClick={handleClick}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl border text-gray-700 dark:text-gray-300 ${
                isActive
                  ? "border-gray-400 font-medium"
                  : "border-transparent hover:bg-gray-50 dark:hover:bg-gray-800"
              }`
            }
          >
            <IoSettingsOutline className="text-xl" />
            <span>Sozlamalar</span>
          </NavLink>

          <NavLink
            to="/profile"
            onClick={handleClick}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl border text-gray-700 dark:text-gray-300 ${
                isActive
                  ? "border-gray-400 font-medium"
                  : "border-transparent hover:bg-gray-50 dark:hover:bg-gray-800"
              }`
            }
          >
            <CgProfile className="text-xl" />
            <span>Profile</span>
          </NavLink>

          <NavLink
            to="/chiqish"
            onClick={handleClick}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl border text-gray-700 dark:text-gray-300 ${
                isActive
                  ? "border-gray-400 font-medium"
                  : "border-transparent hover:bg-gray-50 dark:hover:bg-gray-800"
              }`
            }
          >
            <RxExit className="text-xl" />
            <span>Chiqish</span>
          </NavLink>
        </nav>
      </aside>
    </>
  );
};

export default Header;
