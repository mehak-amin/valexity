import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, PhoneCall, Mail, ExternalLink } from "lucide-react";
import CookiePreferencesModal from "./CookiePreferencesModal";

export default function Footer() {
  const [cookieModalOpen, setCookieModalOpen] = useState(false);

  useEffect(() => {
    const handleOpenCookieModal = () => setCookieModalOpen(true);
    window.addEventListener("open-cookie-preferences", handleOpenCookieModal);
    return () => {
      window.removeEventListener("open-cookie-preferences", handleOpenCookieModal);
    };
  }, []);

  return (
    <>
      <footer className="bg-[#170425] text-slate-300 pt-16 pb-12 px-6 md:px-12 lg:px-20 border-t border-[#af52de]/20 font-montserrat">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#af52de]/15">
        {/* Col 1 & 2: Company Description & Contacts */}
        <div className="lg:col-span-2 space-y-4">
          <Link
            to="/"
            aria-label="Valexity — go to homepage"
            className="inline-block group"
          >
            <img
              src="https://www.valexity.com/assets/valexitylogowhite.png"
              alt="Valexity Technologies"
              className="h-10 sm:h-11 w-auto object-contain transition-opacity duration-300 opacity-90 group-hover:opacity-100"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = "https://www.valexity.com/assets/valexitylogo.png";
                e.currentTarget.className =
                  "h-10 sm:h-11 w-auto object-contain brightness-0 invert opacity-90";
              }}
            />
          </Link>

          <p className="text-xs sm:text-sm text-purple-200/80 font-montserrat max-w-sm leading-relaxed">
            Valexity Technologies is an IT Managed Services company that offers solutions and support to businesses.
          </p>

          <div className="space-y-2 pt-2 text-xs text-purple-200/90 font-montserrat">
            <a
              href="https://maps.app.goo.gl/qAKEUZfhkqXEAcmB9"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2.5 hover:text-white transition"
            >
              <MapPin className="w-4 h-4 text-[#af52de] shrink-0 mt-0.5" />
              <span>
                Valexity Technologies
                <br />
                3855 County Farm Road
                <br />
                Hanover Park, IL 60133
              </span>
            </a>

            <a
              href="tel:+13123004207"
              className="flex items-center gap-2.5 hover:text-white transition pt-1"
            >
              <PhoneCall className="w-4 h-4 text-[#af52de] shrink-0" />
              <span>(312) 300-4207</span>
            </a>

            <a
              href="mailto:info@valexity.com"
              className="flex items-center gap-2.5 hover:text-white transition"
            >
              <Mail className="w-4 h-4 text-[#af52de] shrink-0" />
              <span>info@valexity.com</span>
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3 pt-3">
            <a
              href="https://www.linkedin.com/company/valexitytechnologies"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-slate-200 hover:bg-[#af52de] hover:border-[#af52de] hover:text-white transition-all"
              aria-label="Valexity on LinkedIn"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </a>
            <a
              href="https://www.facebook.com/ValexityTechnologies/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-slate-200 hover:bg-[#af52de] hover:border-[#af52de] hover:text-white transition-all"
              aria-label="Valexity on Facebook"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/valexity_technologies/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-slate-200 hover:bg-[#af52de] hover:border-[#af52de] hover:text-white transition-all"
              aria-label="Valexity on Instagram"
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
          </div>
        </div>

        {/* Col 3: Services */}
        <div>
          <h4 className="text-white font-bold font-montserrat text-sm mb-4 uppercase tracking-wider">
            Services
          </h4>
          <ul className="space-y-2.5 text-xs text-purple-200/80">
            <li>
              <Link to="/it-services" className="hover:text-white transition">
                IT Services
              </Link>
            </li>
            <li>
              <Link to="/cyber-security" className="hover:text-white transition">
                Cyber Security
              </Link>
            </li>
            <li>
              <Link to="/managed-it-services" className="hover:text-white transition">
                Managed IT Services
              </Link>
            </li>
            <li>
              <Link to="/cloud-services" className="hover:text-white transition">
                Cloud Services
              </Link>
            </li>
            <li>
              <Link to="/print-services" className="hover:text-white transition">
                Print Services
              </Link>
            </li>
            <li>
              <Link to="/it-procurement" className="hover:text-white transition">
                IT Procurement
              </Link>
            </li>
            <li>
              <Link to="/digital-services" className="hover:text-white transition">
                Digital Services
              </Link>
            </li>
            <li>
              <Link to="/telecom-services" className="hover:text-white transition">
                Telecom Services
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 4: Quick Links */}
        <div>
          <h4 className="text-white font-bold font-montserrat text-sm mb-4 uppercase tracking-wider">
            Quick Links
          </h4>
          <ul className="space-y-2.5 text-xs text-purple-200/80">
            <li>
              <a
                href="https://valexity.itclientportal.com/ClientPortal/Login.aspx"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition flex items-center gap-1 text-[#d978fc] font-semibold"
              >
                <span>Client Portal</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </li>
            <li>
              <a
                href="https://shop.valexity.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition"
              >
                Shop
              </a>
            </li>
            <li>
              <a
                href="https://valexitytech.flexpmts.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition"
              >
                Pay Bill
              </a>
            </li>
            <li>
              <Link to="/blogs" className="hover:text-white transition">
                Blogs
              </Link>
            </li>
            <li>
              <a
                href="/sitemap.xml"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition"
              >
                Sitemap
              </a>
            </li>
            <li>
              <Link to="/referral" className="hover:text-white transition">
                Referral
              </Link>
            </li>
            <li>
              <Link to="/locations" className="hover:text-white transition">
                Locations
              </Link>
            </li>
            <li>
              <Link to="/careers" className="hover:text-white transition">
                Careers
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 5: Legal & Privacy */}
        <div>
          <h4 className="text-white font-bold font-montserrat text-sm mb-4 uppercase tracking-wider">
            Legal
          </h4>
          <ul className="space-y-2.5 text-xs text-purple-200/80">
            <li>
              <Link to="/privacy-policy" className="hover:text-white transition">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms-and-conditions" className="hover:text-white transition">
                Terms &amp; Conditions
              </Link>
            </li>
            <li>
              <Link to="/master-service-agreement" className="hover:text-white transition">
                MSA
              </Link>
            </li>
            <li>
              <Link to="/sms-privacy-policy" className="hover:text-white transition">
                SMS Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/sms-terms-and-conditions" className="hover:text-white transition">
                SMS T&amp;C
              </Link>
            </li>
            <li>
              <Link to="/accessibility" className="hover:text-white transition">
                Accessibility
              </Link>
            </li>
            <li className="pt-2">
              <button
                type="button"
                onClick={() => setCookieModalOpen(true)}
                className="text-[11px] text-purple-300 hover:text-white underline text-left inline-block cursor-pointer"
              >
                Do Not Sell or Share My Personal Info
              </button>
            </li>
          </ul>
        </div>
      </div>

      {/* Rights Section */}
      <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-purple-300/60 gap-4 font-montserrat">
        <p>© {new Date().getFullYear()} Valexity Technologies. All Rights Reserved.</p>
        <p className="flex items-center gap-3">
          <span>Illinois</span>•<span>Minnesota</span>•<span>Florida</span>•
          <span>California</span>•<span>Indiana</span>•<span>Texas</span>
        </p>
      </div>
      </footer>

      <CookiePreferencesModal
        isOpen={cookieModalOpen}
        onClose={() => setCookieModalOpen(false)}
      />
    </>
  );
}
