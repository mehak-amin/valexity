// import { FaPhoneAlt, FaEnvelope, FaSearch } from "react-icons/fa";
// import logoMashar from "../assets/logoMashar.svg";
// import { NavLink } from "react-router-dom";
// import ArrowButton from "./Arrowbutton";
// const Navbar = () => {
//   return (
//     <div className="w-full">
//       {/* Top bar */}
// <div className="bg-primary text-white flex justify-between items-center px-[84px] font-poppins font-normal text-base">
//   <div className="flex items-center gap-6 py-1 text-[14px] ">
//     <span className="flex items-center gap-2 font-light ">
//       <FaEnvelope className="text-orange-500" /> Email: abc@gmail.com
//     </span>
//     <span className="flex items-center gap-2 font-light">
//       <FaPhoneAlt className="text-orange-500" /> Call: +965 202052024
//     </span>
//   </div>
//   <div className="flex items-center gap-6 ">
//     <button className="font-medium py-1 text-[14px]">
//       {" "}
//       Login/Register{" "}
//     </button>

//     <div className=" group  tracking-wide ">
//       <ArrowButton
//         text="Login as Alumni "
//         textSize="16px"
//         fontWeight="600"
//         arrowColor="orange"
//         hoverBgClass="group-hover:bg-white"
//         className="!bg-white !text-secondary  flex items-center gap-2 !px-[12px] border border-primary !py-1 !rounded-none   group-hover:!pr-7 "
//       />{" "}
//     </div>
//   </div>
// </div>

//       {/* Main Navbar nav */}
//       <div className="flex justify-between items-center pl-[10px] pr-6 shadow">
//         {/* Logo */}
//         <div className="flex items-center gap-2 py-2">
//           <img src={logoMashar} alt="Mashar Logo" className="h-20 w-auto" />
//         </div>

//         {/* Menu Links */}
//         <ul className="hidden md:flex gap-6 font-normal text-[17px] font-poppins leading-[42px] py-4">
//           <li>
//             <NavLink
//               to="/"
//               className={({ isActive }) =>
//                 isActive
//                   ? "text-secondary border-b border-secondary pb-3 "
//                   : "hover:text-secondary hover:border-b hover:border-secondary pb-3"
//               }
//             >
//               Home
//             </NavLink>
//           </li>
//           <li>
//             <NavLink
//               to="/whyMashar"
//               className={({ isActive }) =>
//                 isActive
//                   ? "text-secondary border-b border-secondary pb-3"
//                   : "hover:text-secondary hover:border-b hover:border-secondary pb-3"
//               }
//             >
//               Why Mashar
//             </NavLink>
//           </li>
//           <li>
//             <NavLink
//               to="/ourSignature"
//               className={({ isActive }) =>
//                 isActive
//                   ? "text-secondary border-b border-secondary pb-3 "
//                   : "hover:text-secondary hover:border-b hover:border-secondary pb-3"
//               }
//             >
//               Our Signature
//             </NavLink>
//           </li>
//           <li>
//             <NavLink
//               to="/explorePrograms"
//               className={({ isActive }) =>
//                 isActive
//                   ? "text-secondary  border-b border-secondary pb-3 "
//                   : "hover:text-secondary hover:border-b hover:border-secondary pb-3"
//               }
//             >
//               Explore Programs
//             </NavLink>
//           </li>
//           <li>
//             <NavLink
//               to="/leadership-hub"
//               className={({ isActive }) =>
//                 isActive
//                   ? "text-secondary border-b border-secondary pb-3"
//                   : "hover:text-secondary hover:border-b hover:border-secondary pb-3"
//               }
//             >
//               Leadership Hub ▾
//             </NavLink>
//           </li>

//           <li>
//             <NavLink
//               to="/lets-talk"
//               className={({ isActive }) =>
//                 isActive
//                   ? "text-secondary  border-b border-secondary pb-3 "
//                   : "hover:text-secondary hover:border-b hover:border-secondary pb-3"
//               }
//             >
//               Let’s Talk
//             </NavLink>
//           </li>
//         </ul>

//         {/* Right Section */}
//         <div className="flex items-center gap-4 py-4">
//           <FaSearch className="text-primary" />
//           <select className="border border-primary rounded-[24px] px-2 py-1 text-sm">
//             <option>English</option>
//             <option>Arabic</option>
//           </select>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Navbar;
import { useState } from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaSearch,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import logoMashar from "../assets/logoMashar.svg";
import { NavLink } from "react-router-dom";
import ArrowButton from "./Arrowbutton";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="w-full">
      {/* Top bar */}
      <div className="bg-primary text-white flex justify-between items-center px-[84px] font-poppins font-normal text-base md:flex-row flex-col">
        <div className="flex items-center gap-6 py-1 text-[14px] ">
          <span className="flex items-center gap-2 font-light ">
            <FaEnvelope className="text-orange-500" /> Email: abc@gmail.com
          </span>
          <span className="flex items-center gap-2 font-light">
            <FaPhoneAlt className="text-orange-500" /> Call: +965 202052024
          </span>
        </div>
        <div className="flex items-center gap-6 ">
          <button className="font-medium py-1 text-[14px]">
            {" "}
            Login/Register{" "}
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
      {/* Main Navbar */}
      <div className="flex justify-between items-center pl-[10px] pr-6  relative">
        {/* Logo */}
        <div className="flex items-center gap-2 py-2">
          <img src={logoMashar} alt="Mashar Logo" className="h-20 w-auto" />
        </div>

        {/* Hamburger Icon for Mobile */}
        <button
          className="text-primary text-2xl md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6 font-normal text-[17px] font-poppins leading-[42px] py-4">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? "text-secondary border-b border-secondary pb-3"
                  : "hover:text-secondary hover:border-b hover:border-secondary pb-3"
              }
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/whyMashar"
              className={({ isActive }) =>
                isActive
                  ? "text-secondary border-b border-secondary pb-3"
                  : "hover:text-secondary hover:border-b hover:border-secondary pb-3"
              }
            >
              Why Mashar
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/ourSignature"
              className={({ isActive }) =>
                isActive
                  ? "text-secondary border-b border-secondary pb-3"
                  : "hover:text-secondary hover:border-b hover:border-secondary pb-3"
              }
            >
              Our Signature
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/explorePrograms"
              className={({ isActive }) =>
                isActive
                  ? "text-secondary border-b border-secondary pb-3"
                  : "hover:text-secondary hover:border-b hover-border-secondary pb-3"
              }
            >
              Explore Programs
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/leadership-hub"
              className={({ isActive }) =>
                isActive
                  ? "text-secondary border-b border-secondary pb-3"
                  : "hover:text-secondary hover-border-b hover-border-secondary pb-3"
              }
            >
              Leadership Hub ▾
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/lets-talk"
              className={({ isActive }) =>
                isActive
                  ? "text-secondary border-b border-secondary pb-3"
                  : "hover:text-secondary hover-border-b hover-border-secondary pb-3"
              }
            >
              Let’s Talk
            </NavLink>
          </li>
        </ul>

        {/* Right Section (Desktop) */}
        <div className="hidden md:flex items-center gap-4 py-4">
          <FaSearch className="text-primary" />
          <select className="border border-primary rounded-[24px] px-2 py-1 text-sm">
            <option>English</option>
            <option>Arabic</option>
          </select>
        </div>

        {/* Mobile Menu */}
        <div
          className={`absolute top-full left-0 w-full bg-white shadow-md flex flex-col items-start gap-4 p-6 font-poppins text-[16px] font-medium text-primary transition-all duration-300 md:hidden ${
            menuOpen
              ? "opacity-100 visible translate-y-0"
              : "opacity-0 invisible -translate-y-4"
          }`}
        >
          <NavLink
            to="/"
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) =>
              isActive
                ? "text-secondary border-b border-secondary"
                : "hover:text-secondary"
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/whyMashar"
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) =>
              isActive
                ? "text-secondary border-b border-secondary"
                : "hover:text-secondary"
            }
          >
            Why Mashar
          </NavLink>
          <NavLink
            to="/ourSignature"
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) =>
              isActive
                ? "text-secondary border-b border-secondary"
                : "hover:text-secondary"
            }
          >
            Our Signature
          </NavLink>
          <NavLink
            to="/explorePrograms"
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) =>
              isActive
                ? "text-secondary border-b border-secondary"
                : "hover:text-secondary"
            }
          >
            Explore Programs
          </NavLink>
          <NavLink
            to="/leadership-hub"
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) =>
              isActive
                ? "text-secondary border-b border-secondary"
                : "hover:text-secondary"
            }
          >
            Leadership Hub ▾
          </NavLink>
          <NavLink
            to="/lets-talk"
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) =>
              isActive
                ? "text-secondary border-b border-secondary"
                : "hover:text-secondary"
            }
          >
            Let’s Talk
          </NavLink>

          <div className="flex items-center gap-4 mt-3 border-t pt-3 w-full justify-between">
            <FaSearch className="text-primary" />
            <select className="border border-primary rounded-[24px] px-2 py-1 text-sm">
              <option>English</option>
              <option>Arabic</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
