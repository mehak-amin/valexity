import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  PhoneCall,
  Mail,
  ExternalLink,
  ChevronDown,
  MapPin,
  Briefcase,
  Menu,
  X,
} from "lucide-react";

// Modern Arrow Button with Valexity #af52de Primary Theme
export const ValexityArrowButton = ({
  text,
  textSize = "13px",
  className = "",
  onClick,
}) => {
  return (
    <button
      onClick={onClick}
      className={`group relative px-6 py-3.5 rounded-xl text-white font-semibold flex items-center gap-2.5 
        bg-[#af52de] hover:bg-[#9a35cc] shadow-md shadow-[#af52de]/30 transition-all duration-300 group-hover:pr-10 ${className}`}
      style={{ fontSize: textSize }}
    >
      <span className="font-montserrat font-bold tracking-wide">{text}</span>
      <span className="inline-block">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 10 14"
          className="h-3 w-auto block overflow-visible"
          aria-hidden="true"
        >
          <rect
            x="0"
            y="6"
            height="2"
            fill="white"
            className="w-[12px] group-hover:w-[24px] transition-all duration-300 ease-out"
          />
          <g className="transform transition-transform duration-300 ease-out group-hover:translate-x-[12px]">
            <g transform="translate(12,0)">
              <path
                d="M0 7 L -6 1 M0 7 L -6 13"
                stroke="white"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </g>
          </g>
        </svg>
      </span>
    </button>
  );
};

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const location = useLocation();

  const isContact =
    location.pathname === "/contact" || location.pathname === "/valexity-contact";
  const isServices =
    location.pathname === "/services" ||
    location.pathname === "/it-services" ||
    location.pathname === "/cyber-security" ||
    location.pathname === "/managed-it-services" ||
    location.pathname === "/managed-services" ||
    location.pathname === "/cloud-services" ||
    location.pathname === "/print-services" ||
    location.pathname === "/it-procurement" ||
    location.pathname === "/co-managed-it-services" ||
    location.pathname === "/co-managed-services" ||
    location.pathname === "/digital-services" ||
    location.pathname === "/website-design-services" ||
    location.pathname === "/website-design" ||
    location.pathname === "/api-integration-services" ||
    location.pathname === "/api-integration" ||
    location.pathname === "/website-development-services" ||
    location.pathname === "/website-development" ||
    location.pathname === "/telecom-services" ||
    location.pathname === "/voip-services" ||
    location.pathname === "/voip" ||
    location.pathname === "/broadband-services" ||
    location.pathname === "/broadband" ||
    location.pathname === "/cellular-services" ||
    location.pathname === "/cellular";
  const isAbout =
    location.pathname === "/about" ||
    location.pathname === "/about-us" ||
    location.pathname === "/locations" ||
    location.pathname === "/location" ||
    location.pathname === "/careers" ||
    location.pathname === "/career";
  const isBlogs =
    location.pathname === "/blogs" ||
    location.pathname.startsWith("/blogs/");
  const isHome = location.pathname === "/";

  return (
    <>
      {/* ========================================================= */}
      {/* TOP UTILITY HEADER (Deep Plum Midnight matching #af52de) */}
      {/* ========================================================= */}
      <div className="bg-[#170425] text-white text-xs py-2 px-6 md:px-12 lg:px-20 border-b border-[#af52de]/20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
          {/* Direct Contacts */}
          <div className="flex items-center gap-6 font-montserrat">
            <a
              href="tel:+13123004207"
              className="flex items-center gap-2 hover:text-[#af52de] transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#af52de]" />
              <span>(312) 300-4207</span>
            </a>
            <a
              href="mailto:info@valexity.com"
              className="flex items-center gap-2 hover:text-[#af52de] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#af52de]" />
              <span>info@valexity.com</span>
            </a>
            <span className="hidden lg:inline text-purple-200/50">
              Hanover Park, IL 60133
            </span>
          </div>

          {/* Quick Client Actions */}
          <div className="flex items-center gap-4 font-montserrat">
            <a
              href="https://valexity.itclientportal.com/ClientPortal/Login.aspx"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-[#af52de] transition-colors font-medium"
            >
              <ExternalLink className="w-3 h-3 text-[#af52de]" />
              <span>Client Portal</span>
            </a>
            <span className="text-[#af52de]/40">|</span>
            <a
              href="https://shop.valexity.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-[#af52de] transition-colors font-medium"
            >
              <span>Shop</span>
            </a>
            <span className="text-[#af52de]/40">|</span>
            <a
              href="https://valexitytech.flexpmts.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[#af52de] hover:text-white transition-colors font-semibold"
            >
              <span>Pay Bill</span>
            </a>
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* MAIN NAVIGATION BAR */}
      {/* ========================================================= */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-[#edd5f8]">
        <div className="px-6 md:px-12 lg:px-20 py-3.5">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            {/* Valexity Official Logo */}
            <Link
              to="/"
              aria-label="Valexity — go to homepage"
              className="flex items-center gap-3 group"
            >
              <img
                src="https://www.valexity.com/assets/valexitylogo.png"
                alt="Valexity Technologies"
                className="h-9 sm:h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "/assets/valexitylogo.png";
                }}
              />
            </Link>

            {/* Desktop Nav Links */}
            <nav className="hidden lg:flex items-center gap-7 xl:gap-9 font-semibold text-[16px] font-montserrat tracking-tight">
              <Link
                to="/"
                className={`transition ${isHome
                  ? "text-[#af52de] font-bold"
                  : "text-slate-700 hover:text-[#af52de]"
                  }`}
              >
                Home
              </Link>

              {/* Services Dropdown */}
              <div className="relative group">
                <Link
                  to="/services"
                  className={`flex items-center gap-1.5 transition py-2 ${isServices
                    ? "text-[#af52de] font-bold"
                    : "text-slate-700 hover:text-[#af52de]"
                    }`}
                >
                  Services
                  <ChevronDown className="w-4 h-4 text-[#af52de] group-hover:rotate-180 transition-transform" />
                </Link>

                <div className="absolute top-full left-0 w-72 bg-white rounded-2xl shadow-xl border border-[#edd5f8] p-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0">
                  <Link
                    to="/it-services"
                    className="block p-2.5 rounded-xl hover:bg-[#faf3fd] transition"
                  >
                    <p className="font-semibold text-[#af52de] text-sm">IT Services</p>
                    <p className="text-xs text-slate-500">
                      Security, Cloud, Managed & Print
                    </p>
                  </Link>
                  <Link
                    to="/digital-services"
                    className="block p-2.5 rounded-xl hover:bg-[#faf3fd] transition"
                  >
                    <p className="font-semibold text-[#af52de] text-sm">
                      Digital Services
                    </p>
                    <p className="text-xs text-slate-500">Website Design, APIs & Dev</p>
                  </Link>
                  <Link
                    to="/telecom-services"
                    className="block p-2.5 rounded-xl hover:bg-[#faf3fd] transition"
                  >
                    <p className="font-semibold text-[#af52de] text-sm">
                      Telecom Services
                    </p>
                    <p className="text-xs text-slate-500">VOIP, Broadband & Cellular 5G</p>
                  </Link>
                </div>
              </div>

              {/* About Dropdown */}
              <div className="relative group">
                <Link
                  to="/about"
                  className={`flex items-center gap-1.5 transition py-2 ${isAbout
                    ? "text-[#af52de] font-bold"
                    : "text-slate-700 hover:text-[#af52de]"
                    }`}
                >
                  About
                  <ChevronDown className="w-4 h-4 text-[#af52de] group-hover:rotate-180 transition-transform" />
                </Link>

                <div className="absolute top-full left-0 w-64 bg-white rounded-2xl shadow-xl border border-[#edd5f8] p-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0">
                  <Link
                    to="/locations"
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#faf3fd] transition"
                  >

                    <div>
                      <p className="font-semibold text-[#af52de] text-sm">Locations</p>
                      <p className="text-xs text-slate-500">
                        Chicago HQ &amp; Service Areas
                      </p>
                    </div>
                  </Link>
                  <Link
                    to="/careers"
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#faf3fd] transition"
                  >

                    <div>
                      <p className="font-semibold text-[#af52de] text-sm">Careers</p>
                      <p className="text-xs text-slate-500">
                        Join the Valexity Team
                      </p>
                    </div>
                  </Link>
                </div>
              </div>
              <Link
                to="/blogs"
                className={`transition ${isBlogs
                  ? "text-[#af52de] font-bold"
                  : "text-slate-700 hover:text-[#af52de]"
                  }`}
              >
                Blogs
              </Link>
              <Link
                to="/contact"
                className={`transition ${isContact
                  ? "text-[#af52de] font-bold"
                  : "text-slate-700 hover:text-[#af52de]"
                  }`}
              >
                Contact
              </Link>
            </nav>

            {/* Action CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <Link to="/contact">
                <ValexityArrowButton text="GET IN TOUCH" textSize="14px" />
              </Link>
            </div>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-700 hover:text-[#af52de]"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-[#af52de]" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-[#edd5f8] px-6 py-5 space-y-3 shadow-lg font-montserrat text-base font-semibold">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`block py-1 ${isHome ? "font-bold text-[#af52de]" : "text-slate-700"
                }`}
            >
              Home
            </Link>

            {/* Mobile Services Dropdown (matches desktop nav) */}
            <div>
              <div className="flex items-center justify-between">
                <Link
                  to="/services"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-1 ${isServices ? "font-bold text-[#af52de]" : "text-slate-700"
                    }`}
                >
                  Services
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  aria-label="Toggle Services submenu"
                  aria-expanded={mobileServicesOpen}
                  className="p-2 -mr-2 text-[#af52de] hover:bg-[#faf3fd] rounded-lg transition cursor-pointer"
                >
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${mobileServicesOpen ? "rotate-180" : ""
                      }`}
                  />
                </button>
              </div>
              {mobileServicesOpen && (
                <div className="mt-1.5 pl-4 space-y-2 border-l-2 border-[#edd5f8]">
                  <Link
                    to="/it-services"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-1 hover:text-[#af52de] transition"
                  >
                    <p className="font-semibold text-[#af52de] text-sm">IT Services</p>
                    <p className="text-xs font-normal text-slate-500">
                      Security, Cloud, Managed &amp; Print
                    </p>
                  </Link>
                  <Link
                    to="/digital-services"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-1 hover:text-[#af52de] transition"
                  >
                    <p className="font-semibold text-[#af52de] text-sm">Digital Services</p>
                    <p className="text-xs font-normal text-slate-500">
                      Website Design, APIs &amp; Dev
                    </p>
                  </Link>
                  <Link
                    to="/telecom-services"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-1 hover:text-[#af52de] transition"
                  >
                    <p className="font-semibold text-[#af52de] text-sm">Telecom Services</p>
                    <p className="text-xs font-normal text-slate-500">
                      VOIP, Broadband &amp; Cellular 5G
                    </p>
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile About Dropdown (matches desktop nav) */}
            <div>
              <div className="flex items-center justify-between">
                <Link
                  to="/about"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-1 ${isAbout ? "font-bold text-[#af52de]" : "text-slate-700"
                    }`}
                >
                  About
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileAboutOpen((prev) => !prev)}
                  aria-label="Toggle About submenu"
                  aria-expanded={mobileAboutOpen}
                  className="p-2 -mr-2 text-[#af52de] hover:bg-[#faf3fd] rounded-lg transition cursor-pointer"
                >
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${mobileAboutOpen ? "rotate-180" : ""
                      }`}
                  />
                </button>
              </div>
              {mobileAboutOpen && (
                <div className="mt-1.5 pl-4 space-y-2 border-l-2 border-[#edd5f8]">
                  <Link
                    to="/locations"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-start gap-2.5 py-1 hover:text-[#af52de] transition"
                  >
                    <div>
                      <p className="font-semibold text-[#af52de] text-sm">Locations</p>
                      <p className="text-xs font-normal text-slate-500">
                        Chicago HQ &amp; Service Areas
                      </p>
                    </div>
                  </Link>
                  <Link
                    to="/careers"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-start gap-2.5 py-1 hover:text-[#af52de] transition"
                  >
                    <div>
                      <p className="font-semibold text-[#af52de] text-sm">Careers</p>
                      <p className="text-xs font-normal text-slate-500">
                        Join the Valexity Team
                      </p>
                    </div>
                  </Link>
                </div>
              )}
            </div>

            <Link
              to="/blogs"
              onClick={() => setMobileMenuOpen(false)}
              className={`block py-1 ${isBlogs ? "font-bold text-[#af52de]" : "text-slate-700"
                }`}
            >
              Blogs
            </Link>
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className={`block py-1 ${isContact ? "font-bold text-[#af52de]" : "text-slate-700"
                }`}
            >
              Contact
            </Link>
            <div className="pt-2">
              <a href="tel:+13123004207">
                <ValexityArrowButton
                  text="CALL (312) 300-4207"
                  textSize="13px"
                  className="w-full justify-center"
                />
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
