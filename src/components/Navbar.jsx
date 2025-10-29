import React, { useState } from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaSearch,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import logoMashar from "../assets/logo-mashar.svg";
import { NavLink } from "react-router-dom";
import ArrowButton from "./Arrowbutton";
const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <div className="w-full font-poppins">
      {/* Top bar */}
      <div className="bg-primary text-white flex flex-col md:flex-row justify-between items-center px-4 md:px-20 py-2 text-sm">
        <div className="flex flex-col md:flex-row items-center gap-2 md:gap-6">
          <span className="flex items-center gap-2 font-light">
            <FaEnvelope className="text-orange-500" /> Email: abc@gmail.com
          </span>
          <span className="flex items-center gap-2 font-light">
            <FaPhoneAlt className="text-orange-500" /> Call: +965 202052024
          </span>
        </div>

        <div className="flex items-center gap-3 mt-2 md:mt-0">
          <button className="font-medium py-1 text-[14px] hover:underline">
            Login/Register
          </button>

          <div className=" group  tracking-wide ">
            <ArrowButton
              text="Login as Alumni "
              textSize="16px"
              fontWeight="600"
              arrowColor="orange"
              hoverBgClass="group-hover:bg-white"
              className="!bg-white !text-secondary  flex items-center gap-2 !px-[12px] border border-primary !py-1 !rounded-none   group-hover:!pr-7 "
            />{" "}
          </div>
        </div>
      </div>

      {/* Main Navbar nav */}
      <div className="flex justify-between items-center pl-[10px] pr-6 shadow">
        {/* Logo */}
        <img src={logoMashar} alt="Mashar Logo" className="h-14 w-auto" />

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6 font-normal text-[16px]">
          {[
            { to: "/", label: "Home" },
            { to: "/whyMashar", label: "Why Mashar" },
            { to: "/ourSignature", label: "Our Signature" },
            { to: "/explorePrograms", label: "Explore Programs" },
            { to: "/leadership-hub", label: "Leadership Hub ▾" },
            { to: "/lets-talk", label: "Let’s Talk" },
          ].map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  isActive
                    ? "text-secondary border-b-2 border-secondary pb-1"
                    : "hover:text-secondary hover:border-b-2 hover:border-secondary pb-1"
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Right Section */}
        <div className="hidden md:flex items-center gap-4">
          <FaSearch className="text-primary cursor-pointer" />
          <select className="border border-primary rounded-[24px] px-2 py-1 text-sm cursor-pointer">
            <option>English</option>
            <option>Arabic</option>
          </select>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-primary text-2xl"
          onClick={toggleMenu}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="absolute top-full left-0 w-full bg-white shadow-lg flex flex-col items-start px-6 py-4 gap-3 md:hidden z-50">
            {[
              { to: "/", label: "Home" },
              { to: "/whyMashar", label: "Why Mashar" },
              { to: "/ourSignature", label: "Our Signature" },
              { to: "/explorePrograms", label: "Explore Programs" },
              { to: "/leadership-hub", label: "Leadership Hub ▾" },
              { to: "/lets-talk", label: "Let’s Talk" },
            ].map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `block w-full text-base font-medium ${
                    isActive
                      ? "text-secondary"
                      : "text-primary hover:text-secondary"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}

            <div className="mt-4 flex items-center gap-2">
              <FaSearch className="text-primary" />
              <select className="border border-primary rounded-[24px] px-2 py-1 text-sm cursor-pointer">
                <option>English</option>
                <option>Arabic</option>
              </select>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
