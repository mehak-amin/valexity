import React from "react";
import { FaInstagram, FaTwitter, FaYoutube, FaPinterest } from "react-icons/fa";
import { MdEmail, MdLocationOn } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import logoFooter from "../assets/logoFooter.svg";

const Footer = () => {
  return (
    <footer className="bg-primary text-white pt-10 pb-6 px-6 sm:px-10 md:px-16 lg:px-24 xl:px-36 border-t border-white/30">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10">
        {/* Logo & Description */}
        <div className="lg:col-span-2">
          <div className="mb-5">
            <img
              src={logoFooter}
              alt="Mashar Logo"
              className="h-[50px] sm:h-[57px] w-auto"
            />
          </div>
          <p className="text-sm leading-relaxed max-w-xs">
            Our partner in purposeful leadership and sustainable growth.
            Accredited coaching, training, and mentoring tailored to your people
            and goals.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 mt-4">
            {[FaInstagram, FaTwitter, FaYoutube, FaPinterest].map(
              (Icon, index) => (
                <div
                  key={index}
                  className="p-2 rounded-full bg-white/10 hover:bg-secondary transition-colors duration-300"
                >
                  <Icon className="cursor-pointer text-lg" />
                </div>
              )
            )}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-base font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            {[
              "Training",
              "Coaching",
              "Our Signature",
              "Assessments",
              "Knowledge Hub",
              "Mentor & Supervision",
            ].map((item) => (
              <li
                key={item}
                className="hover:underline cursor-pointer transition-all duration-200"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-base font-semibold mb-4">Newsletter</h3>
          <ul className="space-y-2 text-sm mb-4">
            {["About Us", "Contact Us", "FAQ’s"].map((item) => (
              <li
                key={item}
                className="hover:underline cursor-pointer transition-all duration-200"
              >
                {item}
              </li>
            ))}
          </ul>

          {/* Subscribe */}
          <div className="mt-2 max-w-xs">
            <label className="block mb-2 text-sm font-medium">Subscribe</label>
            <div className="flex bg-white rounded-xl overflow-hidden">
              <input
                type="email"
                placeholder="Your Email"
                className="w-full px-3 py-2 text-black focus:outline-none text-sm"
              />
              <button className="bg-primary border-l border-white text-xs px-4 py-2 text-white hover:bg-secondary transition-all duration-300">
                Subscribe →
              </button>
            </div>
          </div>
        </div>

        {/* Company Details */}
        <div>
          <h3 className="text-base font-semibold mb-4">Company Details</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <FaPhoneAlt /> +965 - 123-765-09
            </li>
            <li className="flex items-center gap-2">
              <MdEmail /> info@mashar.org
            </li>
            <li className="flex items-center gap-2">
              <MdLocationOn /> Kuwait City, Kuwait
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-[#313d9a] mt-10 pt-4 text-center text-xs sm:text-sm">
        © 2025 Mashar. All Rights Reserved.{" "}
        <a href="#" className="hover:underline">
          Privacy Policy
        </a>{" "}
        |{" "}
        <a href="#" className="hover:underline">
          Terms & Conditions
        </a>
      </div>
    </footer>
  );
};

export default Footer;
