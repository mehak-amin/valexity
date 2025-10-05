import React from "react";
import { FaInstagram, FaTwitter, FaYoutube, FaPinterest } from "react-icons/fa";
import { MdEmail, MdLocationOn } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import logoFooter from "../assets/logoFooter.svg";

import ArrowButton from "./Arrowbutton";

const Footer = () => {
  return (
    <footer className="bg-primary text-white pt-10 pb-5 px-36 border-t-[1px] border-white/30">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-8">
        {/* Logo & Description */}
        <div className="mr-10">
          <div className="mb-5">
            <img
              src={logoFooter}
              alt="Mashar Logo"
              className="h-[57px] w-auto"
            />
          </div>
          <p className="text-sm leading-relaxed w-60">
            Our partner in purposeful leadership and sustainable growth.
            Accredited coaching, training, and mentoring tailored to your people
            and goals.
          </p>
          {/* Social Icons */}
          <div className="flex gap-4 mt-4">
            <div className="p-2 rounded-full hover:bg-secondary transition-colors">
              <FaInstagram className="cursor-pointer " />
            </div>
            <div className="p-2 rounded-full hover:bg-secondary transition-colors">
              <FaTwitter className="cursor-pointer " />
            </div>
            <div className="p-2 rounded-full hover:bg-secondary transition-colors">
              <FaYoutube className="cursor-pointer " />
            </div>
            <div className="p-2 rounded-full hover:bg-secondary transition-colors">
              <FaPinterest className="cursor-pointer " />
            </div>
          </div>
        </div>

        {/* Empty Column for Space */}
        <div></div>

        {/* Quick Links */}
        <div className="mt-5">
          <h3 className="text-sm  mb-4">Quick Links</h3>
          <ul className="space-y-2 text-xs">
            <li className="hover:text-secondary cursor-pointer">Training</li>
            <li className="hover:text-secondary cursor-pointer">Coaching</li>
            <li className="hover:text-secondary cursor-pointer">
              Our Signature
            </li>
            <li className="hover:text-secondary cursor-pointer">Assessments</li>
            <li className="hover:text-secondary cursor-pointer">
              Knowledge Hub
            </li>
            <li className="hover:text-secondary cursor-pointer">
              Mentor & Supervision
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="mt-5">
          <h3 className="text-sm mb-4">Newsletter</h3>
          <ul className="space-y-2 text-xs">
            <li className="hover:text-secondary cursor-pointer">About Us</li>
            <li className="hover:text-secondary cursor-pointer">Contact Us</li>
            <li className="hover:text-secondary cursor-pointer">FAQ’s</li>
          </ul>
          {/* Subscribe */}
          <div className="mt-4 xl:w-[270px]">
            <label className="block mb-2 text-sm font-medium">
              Subscribe Us
            </label>
            <div className="flex bg-white rounded-[12px] overflow-hidden group">
              <input
                type="email"
                placeholder="Your Email"
                className="w-full px-3 py-1 text-black focus:outline-none placeholder:text-[12px] placeholder:translate-y-[-3px]"
              />

              <div className="tracking-widest">
                <ArrowButton
                  text="Subscribe"
                  textSize="12px"
                  fontWeight="300"
                  className="border border-white !py-2 rounded-[12px] group-hover:!pr-10"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Company Details */}
        <div className="mt-5">
          <h3 className="text-sm mb-4">Company Details</h3>
          <ul className="space-y-2 text-xs">
            <li className="flex items-center gap-2 ">
              <span
                className="p-[3px] rounded-full inline-flex items-center justify-center text-white"
                style={{
                  background:
                    "conic-gradient(from 180deg at 50% 50%, #0038F0 -50.19deg, #FF7C02 36.35deg, #0038F0 309.81deg, #FF7C02 396.35deg)",
                }}
              >
                <FaPhoneAlt size={9} />
              </span>
              +965 - 123-765-09
            </li>

            <li className="flex items-center gap-2 ">
              <span
                className="p-[3px] rounded-full inline-flex items-center justify-center text-white"
                style={{
                  background:
                    "conic-gradient(from 180deg at 50% 50%, #0038F0 -50.19deg, #FF7C02 36.35deg, #0038F0 309.81deg, #FF7C02 396.35deg)",
                }}
              >
                <MdEmail size={9} />
              </span>
              info@mashar.org
            </li>

            <li className="flex items-center gap-2 ">
              <span
                className="p-[2px] rounded-full inline-flex items-center justify-center text-white"
                style={{
                  background:
                    "conic-gradient(from 180deg at 50% 50%, #0038F0 -50.19deg, #FF7C02 36.35deg, #0038F0 309.81deg, #FF7C02 396.35deg)",
                }}
              >
                <MdLocationOn size={9} />
              </span>
              Kuwait City, Kuwait
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t-[3px] border-[#313d9a] mt-16 pt-4 text-center text-sm ">
        © 2025 Mashar All Rights Reserved.{" "}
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
