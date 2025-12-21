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
  const isMobile = window.innerWidth < 1024;

  const handleClick = () => {
    if (isMobile) onClose();
  };

  return (
    <>
      {/* OVERLAY – faqat mobile */}
      {isOpen && isMobile && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 z-50 h-screen w-64
          bg-white dark:bg-gray-900 border-r p-4
          transition-transform duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <h1 className="font-bold mb-8 text-gray-800 dark:text-gray-200">
          Admin CRM
        </h1>

        <p className="font-semibold mb-4">Menu</p>

        <nav className="space-y-1">
          {menu.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={handleClick}
              className={({ isActive }) =>
                `flex items-center gap-4 px-4 py-3 rounded-xl
                ${
                  isActive
                    ? "border border-gray-400 font-semibold"
                    : "hover:bg-gray-100 dark:hover:bg-gray-800"
                }`
              }
            >
              <span className="text-lg">{item.icon}</span>
              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>

        <p className="font-semibold mt-6 mb-2">Boshqalar</p>

        <nav className="space-y-1">
          <NavLink
            to="/sozlamalar"
            onClick={handleClick}
            className="menu-link flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <IoSettingsOutline className="text-xl" />
            <span>Sozlamalar</span>
          </NavLink>

          <NavLink
            to="/profile"
            onClick={handleClick}
            className="menu-link flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <CgProfile className="text-xl" />
            <span>Profile</span>
          </NavLink>

          <NavLink
            to="/chiqish"
            onClick={handleClick}
            className="menu-link flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800"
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
