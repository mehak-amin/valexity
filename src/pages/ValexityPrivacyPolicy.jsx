import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  Shield,
  Database,
  Cookie,
  FileCheck2,
  Share2,
  Scale,
  Lock,
  Users,
  ExternalLink,
  RefreshCw,
  Mail,
  PhoneCall,
  CheckCircle2,
  ArrowRight,
  Clock,
  Globe,
} from "lucide-react";

// Curved Underline in #af52de (matching ValexityHome, Services, About, Contact)
const PurpleCurvedUnderline = ({ className = "" }) => (
  <svg
    className={`absolute left-0 bottom-[-12px] sm:bottom-[-16px] w-full h-[14px] sm:h-[18px] overflow-visible pointer-events-none ${className}`}
    viewBox="0 0 250 60"
    preserveAspectRatio="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <linearGradient id="valexityAf52deCurvePrivacy" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#7e22ce" />
        <stop offset="50%" stopColor="#af52de" />
        <stop offset="100%" stopColor="#d978fc" />
      </linearGradient>
    </defs>
    <path
      d="M0,50 Q125,0 250,50"
      stroke="url(#valexityAf52deCurvePrivacy)"
      strokeWidth="14"
      fill="transparent"
      strokeLinecap="round"
    />
  </svg>
);

// Decorative concentric background rings with #af52de
const PurpleBackgroundRings = ({ top = "0px", left = "0px", opacity = 0.06 }) => (
  <div
    className="absolute pointer-events-none z-0"
    style={{ top, left }}
    aria-hidden="true"
  >
    <div
      className="absolute rounded-full"
      style={{
        width: "150px",
        height: "150px",
        opacity,
        borderWidth: "12px",
        borderStyle: "solid",
        borderColor: "#af52de",
        boxShadow: "0px 4px 20px 0px rgba(175, 82, 222, 0.4)",
      }}
    />
    <div
      className="absolute rounded-full"
      style={{
        width: "190px",
        height: "140px",
        top: "-15px",
        left: "-35px",
        transform: "rotate(-230deg)",
        opacity,
        borderWidth: "12px",
        borderStyle: "solid",
        borderColor: "#af52de",
        boxShadow: "0px 4px 20px 0px rgba(175, 82, 222, 0.4)",
      }}
    />
  </div>
);

const tocSections = [
  { id: "information-we-collect", number: "01", title: "Information We Collect" },
  { id: "how-we-use", number: "02", title: "How We Use Your Information" },
  { id: "who-we-share-with", number: "03", title: "Who We Share With" },
  { id: "do-not-sell", number: "04", title: "Your U.S. Privacy Rights" },
  { id: "security", number: "05", title: "Security" },
  { id: "childrens-privacy", number: "06", title: "Children's Privacy" },
  { id: "external-links", number: "07", title: "External Links" },
  { id: "changes-to-policy", number: "08", title: "Changes to This Policy" },
  { id: "contact-privacy", number: "09", title: "Contact Us" },
];

const BulletItem = ({ children }) => (
  <li className="flex items-start gap-2.5 text-xs sm:text-[13.5px] text-slate-600 font-montserrat leading-relaxed">
    <div className="w-4 h-4 rounded-full bg-[#faf3fd] border border-[#edd5f8] text-[#af52de] flex items-center justify-center shrink-0 mt-1">
      <CheckCircle2 className="w-3 h-3 text-[#af52de]" />
    </div>
    <span>{children}</span>
  </li>
);

export default function ValexityPrivacyPolicy() {
  const location = useLocation();
  const [activeSection, setActiveSection] = useState("information-we-collect");

  useEffect(() => {
    const hash = location.hash?.replace("#", "");
    if (hash) {
      const timer = setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          setActiveSection(hash);
        }
      }, 120);
      return () => clearTimeout(timer);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [location.hash]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 180;
      for (let i = tocSections.length - 1; i >= 0; i--) {
        const el = document.getElementById(tocSections[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(tocSections[i].id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 font-montserrat selection:bg-[#af52de] selection:text-white overflow-x-hidden">
      <Navbar />

      {/* ========================================================= */}
      {/* 1. HERO BANNER (Matching Contact / Services / About)      */}
      {/* ========================================================= */}
      <section className="pt-8 sm:pt-12 pb-6 px-6 md:px-12 lg:px-20 sm:pb-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="relative rounded-3xl overflow-hidden shadow-2xl min-h-[220px] sm:min-h-[260px] md:min-h-[290px] bg-[#170425] border border-purple-900/30 flex items-center"
          >
            <img
              src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1600&q=80"
              alt="Valexity Privacy Policy & Data Protection"
              className="absolute inset-0 w-full h-full object-cover object-[72%_center]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-950/30 to-black/50 pointer-events-none" />

            {/* SVG Purple Swoop Overlays */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 1000 320"
              preserveAspectRatio="none"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="purplePrivacyBannerSwoop" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#7e22ce" />
                  <stop offset="50%" stopColor="#681b99" />
                  <stop offset="100%" stopColor="#4a0e70" />
                </linearGradient>
                <linearGradient id="purplePrivacyEdgeGlow" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#c084fc" stopOpacity="0.85" />
                  <stop offset="50%" stopColor="#d978fc" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#7e22ce" stopOpacity="0.4" />
                </linearGradient>
              </defs>

              <path
                d="M 0,0 L 320,0 C 370,80 410,160 480,240 C 505,270 525,300 545,320 L 0,320 Z"
                fill="url(#purplePrivacyBannerSwoop)"
              />
              <path
                d="M 320,0 C 370,80 410,160 480,240 C 505,270 525,300 545,320"
                stroke="url(#purplePrivacyEdgeGlow)"
                strokeWidth="3.5"
                fill="none"
              />
              <path
                d="M 850,320 C 920,320 970,290 1000,240 L 1000,320 Z"
                fill="url(#purplePrivacyBannerSwoop)"
              />
              <path
                d="M 850,320 C 920,320 970,290 1000,240"
                stroke="url(#purplePrivacyEdgeGlow)"
                strokeWidth="3"
                fill="none"
              />
            </svg>

            {/* Top-Right Valexity Logo */}
            <div className="absolute top-5 sm:top-7 right-6 sm:right-10 z-20 drop-shadow-lg">
              <img
                src="https://www.valexity.com/assets/valexitylogowhite.png"
                alt="Valexity Technologies"
                className="h-6 sm:h-8 md:h-9 w-auto object-contain opacity-95 hover:opacity-100 transition-opacity"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "https://www.valexity.com/assets/valexitylogo.png";
                  e.currentTarget.className =
                    "h-6 sm:h-8 md:h-9 w-auto object-contain brightness-0 invert opacity-95";
                }}
              />
            </div>

            {/* Banner Content Layer */}
            <div className="relative z-10 w-full flex flex-col justify-center items-start gap-3 sm:gap-4 p-7 sm:p-10 md:p-12 max-w-xl">
              <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md px-3.5 sm:px-4 py-1.5 rounded-full border border-white/20 text-[11px] sm:text-xs font-semibold text-white shadow-sm">
                <span className="w-2 h-2 rounded-full bg-[#d978fc] shadow-[0_0_8px_#d978fc]" />
                <span>Last Updated: July 27, 2025</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight font-montserrat text-white uppercase drop-shadow-md leading-tight">
                PRIVACY POLICY
              </h1>

              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-purple-100/90 font-montserrat">
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
                <span className="text-purple-300">&gt;</span>
                <span className="text-white font-semibold">Privacy Policy</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 2. SECTION HEADING & OVERVIEW PILLS                       */}
      {/* ========================================================= */}
      <section className="pt-8 sm:pt-10 pb-10 px-6 md:px-12 lg:px-20 text-center relative">
        <div className="max-w-7xl mx-auto text-center">
          <PurpleBackgroundRings top="-10px" left="5%" opacity={0.06} />

          <div className="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-[#af52de] mb-3 relative z-10">
            <span>Legal &amp; Compliance</span>
            <span>•</span>
            <span>Transparency First</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-montserrat text-slate-900 tracking-tight relative z-10">
            PRIVACY{" "}
            <span className="text-[#af52de] relative inline-block">
              POLICY
              <PurpleCurvedUnderline />
            </span>
          </h2>

          <p className="text-slate-600 font-montserrat text-sm sm:text-base max-w-3xl mx-auto mt-7 leading-relaxed relative z-10">
            <strong className="text-[#2a0942]">Last Updated: July 27, 2025.</strong>{" "}
            At Valexity, we take your privacy seriously. This policy explains what
            information we collect when you visit our website or reach out to us
            about our IT, telecom, or digital services — and how we use it.
          </p>

          {/* Quick Privacy Commitments Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 mt-8 relative z-10">
            {[
              { icon: Shield, title: "Zero Data Selling", sub: "We do not sell personal info" },
              { icon: Globe, title: "GPC Honored", sub: "Automatic opt-out signal" },
              { icon: Clock, title: "45-Day SLA", sub: "Prompt state privacy response" },
              { icon: Cookie, title: "Consent Control", sub: "Manage cookies anytime" },
            ].map((pill) => {
              const Icon = pill.icon;
              return (
                <div
                  key={pill.title}
                  className="bg-[#faf3fd]/70 rounded-2xl p-4 border border-[#edd5f8] flex flex-col items-center justify-center text-center shadow-2xs"
                >
                  <div className="w-8 h-8 rounded-xl bg-white border border-purple-200/70 text-[#af52de] flex items-center justify-center mb-2 shadow-xs">
                    <Icon className="w-4 h-4" />
                  </div>
                  <p className="text-xs font-extrabold text-slate-900">{pill.title}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">{pill.sub}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 3. STICKY TOC SIDEBAR + MODULAR PRIVACY POLICY CARDS      */}
      {/* ========================================================= */}
      <section className="pb-20 px-6 md:px-12 lg:px-20 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT SIDEBAR: Sticky Navigation + Quick Privacy Request Box */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
              {/* Table of Contents Card */}
              <div className="bg-white rounded-3xl border border-[#edd5f8] p-6 shadow-lg">
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-purple-100">
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-900">
                    Policy Sections
                  </h3>
                  <span className="text-[10px] font-bold text-[#af52de] bg-[#faf3fd] px-2.5 py-0.5 rounded-full border border-[#edd5f8]">
                    9 Topics
                  </span>
                </div>
                <nav className="space-y-1.5">
                  {tocSections.map((sec) => {
                    const isActive = activeSection === sec.id;
                    return (
                      <button
                        key={sec.id}
                        onClick={() => scrollToSection(sec.id)}
                        className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs sm:text-[13px] font-semibold transition-all flex items-center gap-3 cursor-pointer ${
                          isActive
                            ? "bg-[#af52de] text-white shadow-md shadow-[#af52de]/25"
                            : "text-slate-600 hover:bg-[#faf3fd] hover:text-[#af52de]"
                        }`}
                      >
                        <span
                          className={`text-[11px] font-extrabold ${
                            isActive ? "text-purple-100" : "text-[#af52de]"
                          }`}
                        >
                          {sec.number}
                        </span>
                        <span className="truncate">{sec.title}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Dark Purple Quick Privacy Request / Opt-Out Card */}
              <div className="rounded-3xl bg-gradient-to-br from-[#170425] via-[#2a0942] to-[#7e22ce] p-6 text-white shadow-xl border border-[#af52de]/30 relative overflow-hidden">
                <div className="absolute -right-10 -top-10 w-36 h-36 rounded-full border-[12px] border-white/10 pointer-events-none" />
                <div className="relative z-10 space-y-3">
                  <span className="inline-block text-[10px] font-extrabold uppercase tracking-widest text-[#d978fc] bg-white/10 px-3 py-1 rounded-full border border-white/15">
                    Privacy Desk
                  </span>
                  <h4 className="text-lg font-extrabold font-montserrat">
                    Submit a Privacy Request
                  </h4>
                  <p className="text-xs text-purple-100/90 leading-relaxed">
                    Exercise your U.S. privacy rights, request deletion, or opt out of third-party sharing.
                  </p>
                  <div className="space-y-2 pt-2 text-xs">
                    <a
                      href="mailto:privacy@valexity.com"
                      className="flex items-center gap-2 text-white hover:text-[#d978fc] transition font-semibold"
                    >
                      <Mail className="w-4 h-4 text-[#d978fc] shrink-0" />
                      <span>privacy@valexity.com</span>
                    </a>
                    <a
                      href="tel:+13123004207"
                      className="flex items-center gap-2 text-white hover:text-[#d978fc] transition font-semibold"
                    >
                      <PhoneCall className="w-4 h-4 text-[#d978fc] shrink-0" />
                      <span>(312) 300-4207</span>
                    </a>
                  </div>
                  <div className="pt-2">
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#7e22ce] hover:bg-[#faf3fd] font-bold text-xs shadow-md transition-all group"
                    >
                      <span>Open Contact Form</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </div>
            </aside>

            {/* RIGHT MAIN CONTENT: Structured Privacy Policy Cards */}
            <div id="main-content" className="lg:col-span-8 space-y-8">
              {/* ======================================================= */}
              {/* 01. INFORMATION WE COLLECT                              */}
              {/* ======================================================= */}
              <article
                id="information-we-collect"
                className="scroll-mt-24 bg-white rounded-3xl p-6 sm:p-8 border border-[#edd5f8] shadow-sm space-y-6"
              >
                <div className="flex items-center gap-3.5 pb-4 border-b border-purple-100">
                  <div className="w-11 h-11 rounded-2xl bg-[#faf3fd] border border-[#edd5f8] text-[#af52de] flex items-center justify-center shrink-0">
                    <Database className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#af52de]">
                      Section 01
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold font-montserrat text-slate-900">
                      Information We Collect
                    </h2>
                  </div>
                </div>

                {/* Information you give us */}
                <div className="space-y-3">
                  <h3 className="text-base sm:text-lg font-extrabold text-[#2a0942]">
                    Information you give us
                  </h3>
                  <p className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed">
                    When you fill out a contact form, request a quote, or get in touch with us directly, you may share:
                  </p>
                  <ul className="space-y-2.5 pt-1">
                    <BulletItem>Name and email address</BulletItem>
                    <BulletItem>Phone number and company name</BulletItem>
                    <BulletItem>
                      Details about your current internet or telecom setup, such as your ISP name, account number, service address, and a copy of a recent bill (for telecom service inquiries)
                    </BulletItem>
                    <BulletItem>
                      Security questions and answers (where account verification is needed)
                    </BulletItem>
                    <BulletItem>
                      Any other information you choose to include in your message
                    </BulletItem>
                  </ul>
                </div>

                {/* Information collected automatically */}
                <div className="space-y-2.5 pt-2 border-t border-purple-50">
                  <h3 className="text-base sm:text-lg font-extrabold text-[#2a0942]">
                    Information collected automatically
                  </h3>
                  <p className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed">
                    Like most websites, ours automatically collects some technical data when you visit — things like your IP address, browser type, which pages you viewed, and how long you spent on them. On mobile, this also includes device type and operating system. We use this to understand how the site is performing and where we can improve it.
                  </p>
                </div>

                {/* Cookies and third-party tools */}
                <div className="space-y-4 pt-2 border-t border-purple-50">
                  <div className="flex items-center gap-2">
                    <Cookie className="w-4 h-4 text-[#af52de]" />
                    <h3 className="text-base sm:text-lg font-extrabold text-[#2a0942]">
                      Cookies and third-party tools
                    </h3>
                  </div>
                  <p className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed">
                    We use cookies to keep the site running and — with your consent — to power the following third-party services:
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      {
                        name: "Google Analytics 4",
                        badge: "Analytics Consent",
                        desc: "Tracks traffic and usage patterns so we can improve the site. Only active after you accept analytics cookies.",
                        linkText: "Google's Privacy Policy",
                        href: "https://policies.google.com/privacy",
                      },
                      {
                        name: "Pagesense (Zoho)",
                        badge: "Analytics Consent",
                        desc: "Session recordings and heatmaps to help us understand how visitors use the site. Only active after analytics consent.",
                        linkText: "Zoho's Privacy Policy",
                        href: "https://www.zoho.com/privacy.html",
                      },
                      {
                        name: "Apollo.io",
                        badge: "Marketing Consent",
                        desc: "Identifies the company associated with a visitor's IP address for B2B outreach purposes. Under CCPA, this may qualify as “selling” or “sharing” personal information. Only active after you accept marketing cookies.",
                        linkText: "Apollo's Privacy Policy",
                        href: "https://www.apollo.io/privacy-policy",
                      },
                      {
                        name: "Chatbase",
                        badge: "Functional Consent",
                        desc: "Powers the support chat on our site. Only active after you accept functional cookies.",
                        linkText: "Chatbase's Privacy Policy",
                        href: "https://www.chatbase.co/privacy",
                      },
                    ].map((tool) => (
                      <div
                        key={tool.name}
                        className="rounded-2xl bg-[#faf3fd]/60 border border-[#edd5f8] p-4 flex flex-col justify-between gap-3"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <h4 className="text-sm font-extrabold text-slate-900">
                              {tool.name}
                            </h4>
                            <span className="text-[10px] font-bold text-[#af52de] bg-white px-2.5 py-0.5 rounded-full border border-[#edd5f8]">
                              {tool.badge}
                            </span>
                          </div>
                          <p className="text-xs text-slate-600 leading-relaxed">
                            {tool.desc}
                          </p>
                        </div>
                        <a
                          href={tool.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#af52de] hover:text-[#7e22ce] transition-colors"
                        >
                          <span>{tool.linkText}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-2xl bg-[#faf3fd] border border-[#edd5f8] p-4 space-y-2 text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                    <p>
                      You can update or withdraw your cookie consent at any time by clicking{" "}
                      <a
                        href="#do-not-sell"
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToSection("do-not-sell");
                        }}
                        className="font-bold text-[#af52de] underline hover:text-[#7e22ce]"
                      >
                        “Do Not Sell or Share My Personal Info”
                      </a>{" "}
                      in our website footer.
                    </p>
                    <p>
                      Cookies may be session-based (deleted when you close your browser) or persistent (stored until they expire or you delete them). Essential cookies — the ones needed for basic site functionality — are always active and cannot be turned off.
                    </p>
                  </div>
                </div>
              </article>

              {/* ======================================================= */}
              {/* 02. HOW WE USE YOUR INFORMATION                         */}
              {/* ======================================================= */}
              <article
                id="how-we-use"
                className="scroll-mt-24 bg-white rounded-3xl p-6 sm:p-8 border border-[#edd5f8] shadow-sm space-y-6"
              >
                <div className="flex items-center gap-3.5 pb-4 border-b border-purple-100">
                  <div className="w-11 h-11 rounded-2xl bg-[#faf3fd] border border-[#edd5f8] text-[#af52de] flex items-center justify-center shrink-0">
                    <FileCheck2 className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#af52de]">
                      Section 02
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold font-montserrat text-slate-900">
                      How We Use Your Information
                    </h2>
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed">
                    We use the information we collect to:
                  </p>
                  <ul className="space-y-2.5">
                    <BulletItem>Respond to your inquiries and service requests</BulletItem>
                    <BulletItem>
                      Deliver and manage the IT, telecom, and digital services you&apos;ve engaged us for
                    </BulletItem>
                    <BulletItem>
                      Send relevant updates about your account, services, or security matters
                    </BulletItem>
                    <BulletItem>
                      Share information about other Valexity services you might find useful (you can opt out at any time)
                    </BulletItem>
                    <BulletItem>
                      Analyze site performance and improve how we present our services online
                    </BulletItem>
                    <BulletItem>Meet our legal and compliance obligations</BulletItem>
                  </ul>
                </div>

                <div className="space-y-3 pt-3 border-t border-purple-50">
                  <h3 className="text-base sm:text-lg font-extrabold text-[#2a0942]">
                    How long we keep your data
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      {
                        label: "Contact form submissions:",
                        value: "up to 3 years for business relationship management.",
                      },
                      {
                        label: "Google Analytics data:",
                        value: "14 months (Google's default retention).",
                      },
                      {
                        label: "Server logs:",
                        value: "up to 90 days for security and diagnostic purposes.",
                      },
                      {
                        label: "Consent records:",
                        value: "3 years to document compliance.",
                      },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="rounded-2xl bg-[#faf3fd]/55 border border-[#edd5f8] p-4 text-xs sm:text-[13px]"
                      >
                        <strong className="block text-[#2a0942] font-bold mb-1">
                          {item.label}
                        </strong>
                        <span className="text-slate-600">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </article>

              {/* ======================================================= */}
              {/* 03. WHO WE SHARE YOUR INFORMATION WITH                  */}
              {/* ======================================================= */}
              <article
                id="who-we-share-with"
                className="scroll-mt-24 bg-white rounded-3xl p-6 sm:p-8 border border-[#edd5f8] shadow-sm space-y-5"
              >
                <div className="flex items-center gap-3.5 pb-4 border-b border-purple-100">
                  <div className="w-11 h-11 rounded-2xl bg-[#faf3fd] border border-[#edd5f8] text-[#af52de] flex items-center justify-center shrink-0">
                    <Share2 className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#af52de]">
                      Section 03
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold font-montserrat text-slate-900">
                      Who We Share Your Information With
                    </h2>
                  </div>
                </div>

                <p className="text-xs sm:text-[13.5px] text-slate-700 font-semibold leading-relaxed">
                  We do not sell your personal information. We may share it in these circumstances:
                </p>

                <ul className="space-y-2.5">
                  <BulletItem>
                    <strong>Service providers</strong> who help us run the website or deliver our services (such as EmailJS for form submissions and Chatbase for support chat).
                  </BulletItem>
                  <BulletItem>
                    <strong>Analytics and marketing platforms</strong> listed above, only when you have given consent.
                  </BulletItem>
                  <BulletItem>
                    <strong>Legal or regulatory authorities</strong> when required by law, a court order, or to protect the rights and safety of our users or the public.
                  </BulletItem>
                  <BulletItem>
                    <strong>A successor business</strong> in the event of a merger, acquisition, or sale of company assets — we will notify you before any such transfer occurs.
                  </BulletItem>
                </ul>

                <p className="text-xs sm:text-[13px] text-slate-500 bg-slate-50 border border-slate-200/70 rounded-2xl p-4 leading-relaxed">
                  Your information may be processed in locations outside your state or country where our service providers operate. By using our site, you acknowledge this.
                </p>
              </article>

              {/* ======================================================= */}
              {/* 04. YOUR U.S. PRIVACY RIGHTS (#do-not-sell)             */}
              {/* ======================================================= */}
              <article
                id="do-not-sell"
                className="scroll-mt-24 bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#edd5f8] shadow-md space-y-6"
              >
                <div className="flex items-center gap-3.5 pb-4 border-b border-purple-100">
                  <div className="w-11 h-11 rounded-2xl bg-[#af52de] text-white flex items-center justify-center shrink-0 shadow-md shadow-[#af52de]/30">
                    <Scale className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#af52de]">
                      Section 04
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold font-montserrat text-slate-900">
                      Your U.S. Privacy Rights
                    </h2>
                  </div>
                </div>

                {/* California Residents — CCPA / CPRA */}
                <div className="space-y-4">
                  <h3 className="text-base sm:text-lg font-extrabold text-[#2a0942]">
                    California Residents — CCPA / CPRA
                  </h3>
                  <p className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed">
                    If you live in California, you have the following rights under the California Consumer Privacy Act (CCPA) and the California Privacy Rights Act (CPRA):
                  </p>
                  <ul className="space-y-2.5">
                    <BulletItem>
                      <strong>Right to Know</strong> — request details about the personal information we&apos;ve collected, why we collected it, and who we&apos;ve shared it with.
                    </BulletItem>
                    <BulletItem>
                      <strong>Right to Delete</strong> — ask us to delete personal information we hold about you, subject to limited exceptions.
                    </BulletItem>
                    <BulletItem>
                      <strong>Right to Correct</strong> — ask us to fix inaccurate information.
                    </BulletItem>
                    <BulletItem>
                      <strong>Right to Opt Out of Sale or Sharing</strong> — click{" "}
                      <strong>“Do Not Sell or Share My Personal Info”</strong> in our footer, or email{" "}
                      <a
                        href="mailto:privacy@valexity.com"
                        className="text-[#af52de] font-bold underline"
                      >
                        privacy@valexity.com
                      </a>
                      . We also honor the <strong>Global Privacy Control (GPC)</strong> browser signal and will automatically opt you out when detected.
                    </BulletItem>
                    <BulletItem>
                      <strong>Right to Limit Sensitive Data Use</strong> — restrict how we use sensitive personal information to what&apos;s strictly needed to provide the service.
                    </BulletItem>
                    <BulletItem>
                      <strong>Right to Non-Discrimination</strong> — we will never treat you differently for exercising your privacy rights.
                    </BulletItem>
                  </ul>

                  {/* Sub-subsections: Categories & Third Parties */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                    <div className="rounded-2xl bg-[#faf3fd]/60 border border-[#edd5f8] p-5 space-y-2.5">
                      <h4 className="text-sm font-extrabold text-[#2a0942]">
                        Categories of personal information we collect
                      </h4>
                      <ul className="space-y-2">
                        <BulletItem>
                          <strong>Identifiers:</strong> name, email, phone number, IP address, company name.
                        </BulletItem>
                        <BulletItem>
                          <strong>Commercial information:</strong> services you&apos;ve inquired about or purchased.
                        </BulletItem>
                        <BulletItem>
                          <strong>Network activity:</strong> pages visited, time on site, browser type (via analytics).
                        </BulletItem>
                        <BulletItem>
                          <strong>Geolocation:</strong> approximate location inferred from IP address.
                        </BulletItem>
                        <BulletItem>
                          <strong>Inferences:</strong> drawn from the above to understand general preferences.
                        </BulletItem>
                      </ul>
                    </div>

                    <div className="rounded-2xl bg-[#faf3fd]/60 border border-[#edd5f8] p-5 space-y-2.5">
                      <h4 className="text-sm font-extrabold text-[#2a0942]">
                        Third parties we share personal information with
                      </h4>
                      <ul className="space-y-2">
                        <BulletItem>
                          <strong>Analytics:</strong> Google LLC (Google Analytics), Zoho Corporation (Pagesense).
                        </BulletItem>
                        <BulletItem>
                          <strong>Business outreach:</strong> Apollo.io — this constitutes “sharing” under CCPA. Opt out via the footer link or GPC signal.
                        </BulletItem>
                        <BulletItem>
                          <strong>Communication:</strong> EmailJS (contact forms), Chatbase (support chat).
                        </BulletItem>
                      </ul>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 space-y-1.5">
                    <h4 className="text-sm font-extrabold text-slate-900">
                      California Shine the Light — Cal. Civ. Code § 1798.83
                    </h4>
                    <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                      California residents may request a list of personal information we&apos;ve shared with third parties for their own direct marketing purposes, once per calendar year. Email{" "}
                      <a
                        href="mailto:privacy@valexity.com"
                        className="text-[#af52de] font-bold underline"
                      >
                        privacy@valexity.com
                      </a>{" "}
                      with “Shine the Light Request” in the subject line.
                    </p>
                  </div>
                </div>

                {/* Virginia, Colorado, Connecticut, and Texas Residents */}
                <div className="space-y-3 pt-4 border-t border-purple-100">
                  <h3 className="text-base sm:text-lg font-extrabold text-[#2a0942]">
                    Virginia, Colorado, Connecticut, and Texas Residents
                  </h3>
                  <p className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed">
                    Under state privacy laws (VCDPA, CPA, CTDPA, TDPSA), residents of these states have the right to:
                  </p>
                  <ul className="space-y-2">
                    <BulletItem>Access the personal data we hold about them</BulletItem>
                    <BulletItem>Correct inaccurate personal data</BulletItem>
                    <BulletItem>Delete personal data they&apos;ve provided</BulletItem>
                    <BulletItem>
                      Opt out of targeted advertising or the sale of personal data
                    </BulletItem>
                    <BulletItem>Obtain a portable copy of their personal data</BulletItem>
                  </ul>
                  <p className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed pt-1">
                    To submit a request, contact us at{" "}
                    <a
                      href="mailto:privacy@valexity.com"
                      className="text-[#af52de] font-bold underline"
                    >
                      privacy@valexity.com
                    </a>
                    . We&apos;ll respond within 45 days (or the timeframe required by applicable law). If we deny a request, we&apos;ll explain why and how to appeal.
                  </p>
                </div>

                {/* How to submit a privacy request */}
                <div className="rounded-2xl bg-[#faf3fd] border border-[#edd5f8] p-5 space-y-3">
                  <h3 className="text-base font-extrabold text-[#2a0942]">
                    How to submit a privacy request
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-[13.5px]">
                    <li className="flex items-center gap-2 text-slate-700">
                      <Mail className="w-4 h-4 text-[#af52de] shrink-0" />
                      <span>
                        <strong>Email:</strong>{" "}
                        <a
                          href="mailto:privacy@valexity.com"
                          className="text-[#af52de] font-bold underline"
                        >
                          privacy@valexity.com
                        </a>
                      </span>
                    </li>
                    <li className="flex items-center gap-2 text-slate-700">
                      <PhoneCall className="w-4 h-4 text-[#af52de] shrink-0" />
                      <span>
                        <strong>Phone:</strong>{" "}
                        <a
                          href="tel:+13123004207"
                          className="text-[#af52de] font-bold underline"
                        >
                          (312) 300-4207
                        </a>
                      </span>
                    </li>
                    <li className="flex items-center gap-2 text-slate-700">
                      <ExternalLink className="w-4 h-4 text-[#af52de] shrink-0" />
                      <span>
                        <strong>Contact form:</strong>{" "}
                        <Link to="/contact" className="text-[#af52de] font-bold underline">
                          www.valexity.com/contact
                        </Link>
                      </span>
                    </li>
                  </ul>
                  <p className="text-xs text-slate-600 pt-1">
                    We may need to verify your identity before processing your request. We will never penalize you for exercising your privacy rights.
                  </p>
                </div>
              </article>

              {/* ======================================================= */}
              {/* 05 - 08. SECURITY, CHILDREN, EXTERNAL LINKS, CHANGES    */}
              {/* ======================================================= */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <article
                  id="security"
                  className="scroll-mt-24 bg-white rounded-3xl p-6 sm:p-7 border border-[#edd5f8] shadow-sm space-y-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#faf3fd] border border-[#edd5f8] text-[#af52de] flex items-center justify-center shrink-0">
                      <Lock className="w-4 h-4" />
                    </div>
                    <h2 className="text-lg font-extrabold text-slate-900">Security</h2>
                  </div>
                  <p className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed">
                    We take reasonable technical and organizational steps to protect the information you share with us. That said, no transmission over the internet is completely secure, and we cannot guarantee absolute security.
                  </p>
                </article>

                <article
                  id="childrens-privacy"
                  className="scroll-mt-24 bg-white rounded-3xl p-6 sm:p-7 border border-[#edd5f8] shadow-sm space-y-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#faf3fd] border border-[#edd5f8] text-[#af52de] flex items-center justify-center shrink-0">
                      <Users className="w-4 h-4" />
                    </div>
                    <h2 className="text-lg font-extrabold text-slate-900">
                      Children&apos;s Privacy
                    </h2>
                  </div>
                  <p className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed">
                    Our website and services are not directed at children under 13. We do not knowingly collect personal information from anyone under 13. If you believe a child has submitted information to us, please contact us and we will remove it promptly.
                  </p>
                </article>

                <article
                  id="external-links"
                  className="scroll-mt-24 bg-white rounded-3xl p-6 sm:p-7 border border-[#edd5f8] shadow-sm space-y-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#faf3fd] border border-[#edd5f8] text-[#af52de] flex items-center justify-center shrink-0">
                      <ExternalLink className="w-4 h-4" />
                    </div>
                    <h2 className="text-lg font-extrabold text-slate-900">
                      External Links
                    </h2>
                  </div>
                  <p className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed">
                    Our site may link to third-party websites. We are not responsible for their content or privacy practices, and we encourage you to review their privacy policies before sharing any personal information.
                  </p>
                </article>

                <article
                  id="changes-to-policy"
                  className="scroll-mt-24 bg-white rounded-3xl p-6 sm:p-7 border border-[#edd5f8] shadow-sm space-y-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#faf3fd] border border-[#edd5f8] text-[#af52de] flex items-center justify-center shrink-0">
                      <RefreshCw className="w-4 h-4" />
                    </div>
                    <h2 className="text-lg font-extrabold text-slate-900">
                      Changes to This Policy
                    </h2>
                  </div>
                  <p className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed">
                    We may update this policy from time to time. When we do, we&apos;ll update the “Last Updated” date at the top of this page. We recommend checking back periodically if you have ongoing concerns about your privacy.
                  </p>
                </article>
              </div>

              {/* ======================================================= */}
              {/* 09. CONTACT US                                          */}
              {/* ======================================================= */}
              <article
                id="contact-privacy"
                className="scroll-mt-24 rounded-3xl bg-gradient-to-br from-[#170425] via-[#2a0942] to-[#7e22ce] p-7 sm:p-9 text-white shadow-xl border border-[#af52de]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
              >
                <div className="space-y-2.5">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#d978fc]">
                    Section 09 • Contact Us
                  </span>
                  <h2 className="text-2xl font-extrabold font-montserrat">
                    Questions or concerns? Reach us at:
                  </h2>
                  <div className="space-y-1.5 text-xs sm:text-sm text-purple-100">
                    <p>
                      <strong>Email:</strong>{" "}
                      <a
                        href="mailto:privacy@valexity.com"
                        className="text-white underline hover:text-[#d978fc]"
                      >
                        privacy@valexity.com
                      </a>
                    </p>
                    <p>
                      <strong>Phone:</strong>{" "}
                      <a
                        href="tel:+13123004207"
                        className="text-white underline hover:text-[#d978fc]"
                      >
                        (312) 300-4207
                      </a>
                    </p>
                    <p>
                      <strong>Online:</strong>{" "}
                      <Link
                        to="/contact"
                        className="text-white underline hover:text-[#d978fc]"
                      >
                        www.valexity.com/contact
                      </Link>
                    </p>
                  </div>
                </div>

                <div className="shrink-0">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#7e22ce] hover:bg-[#faf3fd] font-bold text-xs sm:text-sm shadow-lg transition-all group"
                  >
                    <span>Contact Privacy Team</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
