import React from "react";
import { Link } from "react-router-dom";
import { MapPin, PhoneCall, Mail, ExternalLink } from "lucide-react";

export default function Footer() {
  return (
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
              className="w-9 h-9 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center hover:bg-[#af52de] hover:text-white transition-colors"
              aria-label="Valexity on LinkedIn"
            >
              In
            </a>
            <a
              href="https://www.facebook.com/ValexityTechnologies/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center hover:bg-[#af52de] hover:text-white transition-colors"
              aria-label="Valexity on Facebook"
            >
              Fb
            </a>
            <a
              href="https://www.instagram.com/valexity_technologies/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center hover:bg-[#af52de] hover:text-white transition-colors"
              aria-label="Valexity on Instagram"
            >
              Ig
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
              <a href="/#it-services" className="hover:text-white transition">
                IT Services
              </a>
            </li>
            <li>
              <a href="/#it-services" className="hover:text-white transition">
                Cyber Security
              </a>
            </li>
            <li>
              <a href="/#it-services" className="hover:text-white transition">
                Managed IT Services
              </a>
            </li>
            <li>
              <a href="/#it-services" className="hover:text-white transition">
                Cloud Services
              </a>
            </li>
            <li>
              <a href="/#it-services" className="hover:text-white transition">
                Print Services
              </a>
            </li>
            <li>
              <a href="/#it-services" className="hover:text-white transition">
                IT Procurement
              </a>
            </li>
            <li>
              <a href="/#digital-services" className="hover:text-white transition">
                Digital Services
              </a>
            </li>
            <li>
              <a href="/#telecom-services" className="hover:text-white transition">
                Telecom Services
              </a>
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
              <a href="/blogs" className="hover:text-white transition">
                Blogs
              </a>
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
              <a href="/referral" className="hover:text-white transition">
                Referral
              </a>
            </li>
            <li>
              <a href="/locations" className="hover:text-white transition">
                Locations
              </a>
            </li>
            <li>
              <a href="/careers" className="hover:text-white transition">
                Careers
              </a>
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
              <a href="/privacy-policy" className="hover:text-white transition">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="/terms-and-conditions" className="hover:text-white transition">
                Terms & Conditions
              </a>
            </li>
            <li>
              <a href="/master-service-agreement" className="hover:text-white transition">
                MSA
              </a>
            </li>
            <li>
              <a href="/sms-privacy-policy" className="hover:text-white transition">
                SMS Privacy Policy
              </a>
            </li>
            <li>
              <a href="/sms-terms-and-conditions" className="hover:text-white transition">
                SMS T&C
              </a>
            </li>
            <li>
              <a href="/accessibility" className="hover:text-white transition">
                Accessibility
              </a>
            </li>
            <li className="pt-2">
              <button
                onClick={() => alert("Preferences updated.")}
                className="text-[11px] text-purple-300 hover:text-white underline text-left cursor-pointer"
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
  );
}
