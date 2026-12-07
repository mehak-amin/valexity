import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  Shield,
  Server,
  Printer,
  Cloud,
  Cpu,
  Users,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  PhoneCall,
  Mail,
  MapPin,
  Clock,
  Send,
} from "lucide-react";

// Curved Underline in #af52de (matching ValexityHome, Contact, Services, About)
const PurpleCurvedUnderline = ({ className = "" }) => (
  <svg
    className={`absolute left-0 bottom-[-12px] sm:bottom-[-16px] w-full h-[14px] sm:h-[18px] overflow-visible pointer-events-none ${className}`}
    viewBox="0 0 250 60"
    preserveAspectRatio="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <linearGradient id="valexityAf52deCurveIT" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#7e22ce" />
        <stop offset="50%" stopColor="#af52de" />
        <stop offset="100%" stopColor="#d978fc" />
      </linearGradient>
    </defs>
    <path
      d="M0,50 Q125,0 250,50"
      stroke="url(#valexityAf52deCurveIT)"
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

const itOfferings = [
  {
    id: "cyber-security",
    number: "01",
    badge: "Together",
    title: "Cyber Security",
    icon: Shield,
    route: "/cyber-security",
    ctaLabel: "Explore Cyber Security",
    desc: "Proactive threat detection, 24/7 SOC monitoring, firewall defense, and regulatory compliance to safeguard your digital landscape.",
    bullets: [
      "24/7 Threat Monitoring & SIEM",
      "Endpoint EDR & Network Firewalls",
      "GDPR & HIPAA Risk Assessments",
    ],
  },
  {
    id: "managed-it",
    number: "02",
    badge: "24/7 NOC",
    title: "Managed IT Services",
    icon: Server,
    route: "/managed-it-services",
    ctaLabel: "Explore Managed IT",
    desc: "Always-on infrastructure management, automated patching, MFA security, and rapid tiered help desk support built to eliminate downtime.",
    bullets: [
      "24/7 Tiered Help Desk Support",
      "Automated OS & App Patching",
      "Immutable Backup & Recovery",
    ],
  },
  {
    id: "print-services",
    number: "03",
    badge: "Managed Print",
    title: "Print Services",
    icon: Printer,
    route: "/print-services",
    ctaLabel: "Explore Print Services",
    desc: "Streamlined business printing management, automated toner fulfillment, preventative maintenance contracts, and secure pull-print workflows.",
    bullets: [
      "Automated Supplies Replenishment",
      "Fleet Maintenance & Cost Control",
      "Secure Badge & PIN Printing",
    ],
  },
  {
    id: "cloud-services",
    number: "04",
    badge: "Brands",
    title: "Cloud Services",
    icon: Cloud,
    route: "/cloud-services",
    ctaLabel: "Explore Cloud Services",
    desc: "Seamless cloud productivity, scalable compute infrastructure, and secure anywhere-access across Microsoft 365, Google Workspace, Azure, and AWS.",
    bullets: [
      "Microsoft 365 & Google Workspace",
      "Azure & AWS Architecture",
      "Zero-Downtime Cloud Migrations",
    ],
  },
  {
    id: "it-procurement",
    number: "05",
    badge: "Brands",
    title: "IT Procurement",
    icon: Cpu,
    route: "/it-procurement",
    ctaLabel: "Explore IT Procurement",
    desc: "Authorized tier-1 partner sourcing for Dell, HP, Lenovo, and Cisco hardware with pre-configured staging and expedited deployment.",
    bullets: [
      "Tier-1 OEM Partner Pricing",
      "Pre-Imaged & Ready Deployment",
      "Full Asset & Warranty Tracking",
    ],
  },
  {
    id: "co-managed-it",
    number: "06",
    badge: "Together",
    title: "CO-Managed IT Services",
    icon: Users,
    route: "/co-managed-it-services",
    ctaLabel: "Explore Co-Managed IT",
    desc: "Collaborative support alongside your internal IT team to cover tier-3 escalations, enterprise security tooling, and 24/7 after-hours coverage.",
    bullets: [
      "Shared Enterprise RMM & Security Tools",
      "After-Hours & Overflow Help Desk",
      "Tier-3 Engineering Escalations",
    ],
  },
];

export default function ValexityITServices() {
  const [hoveredCardId, setHoveredCardId] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    companyName: "",
    address: "",
    phone: "",
    firstName: "",
    lastName: "",
    email: "",
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const scrollToForm = () => {
    const el = document.getElementById("get-started");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 font-montserrat selection:bg-[#af52de] selection:text-white overflow-x-hidden">
      <Navbar />

      {/* ========================================================= */}
      {/* 1. HERO BANNER (Matching Contact / CyberSecurity / Cloud) */}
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
              src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1600&q=85"
              alt="Valexity Enterprise IT Services"
              className="absolute inset-0 w-full h-full object-cover object-[72%_center]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-950/35 to-black/55 pointer-events-none" />

            {/* SVG Purple Swoop Overlays */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 1000 320"
              preserveAspectRatio="none"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="purpleITBannerSwoop" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#7e22ce" />
                  <stop offset="50%" stopColor="#681b99" />
                  <stop offset="100%" stopColor="#4a0e70" />
                </linearGradient>
                <linearGradient id="purpleITEdgeGlow" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#c084fc" stopOpacity="0.85" />
                  <stop offset="50%" stopColor="#d978fc" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#7e22ce" stopOpacity="0.4" />
                </linearGradient>
              </defs>

              <path
                d="M 0,0 L 320,0 C 370,80 410,160 480,240 C 505,270 525,300 545,320 L 0,320 Z"
                fill="url(#purpleITBannerSwoop)"
              />
              <path
                d="M 320,0 C 370,80 410,160 480,240 C 505,270 525,300 545,320"
                stroke="url(#purpleITEdgeGlow)"
                strokeWidth="3.5"
                fill="none"
              />
              <path
                d="M 850,320 C 920,320 970,290 1000,240 L 1000,320 Z"
                fill="url(#purpleITBannerSwoop)"
              />
              <path
                d="M 850,320 C 920,320 970,290 1000,240"
                stroke="url(#purpleITEdgeGlow)"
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
            <div className="relative z-10 w-full flex flex-col justify-center items-start gap-3 sm:gap-4 p-7 sm:p-10 md:p-12 max-w-2xl">
              <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md px-3.5 sm:px-4 py-1.5 rounded-full border border-white/20 text-[11px] sm:text-xs font-semibold text-white shadow-sm">
                <span className="w-2 h-2 rounded-full bg-[#d978fc] shadow-[0_0_8px_#d978fc] animate-pulse" />
                <span>Domain 01 • Comprehensive IT Solutions</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight font-montserrat text-white uppercase drop-shadow-md leading-tight">
                IT SERVICES
              </h1>

              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-purple-100/90 font-montserrat">
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
                <span className="text-purple-300">&gt;</span>
                <Link to="/services" className="hover:text-white transition-colors">
                  Services
                </Link>
                <span className="text-purple-300">&gt;</span>
                <span className="text-white font-semibold">IT Services</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 2. INTRO HEADER                                           */}
      {/* ========================================================= */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5 }}
        className="pt-8 sm:pt-12 pb-10 px-6 md:px-12 lg:px-20 text-center relative"
      >
        <div className="max-w-7xl mx-auto text-center">
          <PurpleBackgroundRings top="-10px" left="5%" opacity={0.06} />

          <div className="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-[#af52de] mb-3 relative z-10">
            <span>What Are We Providing With Experience</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-montserrat text-slate-900 tracking-tight relative z-10">
            IT{" "}
            <span className="text-[#af52de] relative inline-block">
              SERVICES
              <PurpleCurvedUnderline />
            </span>
          </h2>

          <p className="text-slate-600 font-montserrat text-base sm:text-lg max-w-3xl mx-auto mt-7 leading-relaxed relative z-10">
            Our comprehensive IT solutions{" "}
            <strong className="text-[#af52de] font-bold">
              streamline your business processes
            </strong>{" "}
            and enhance productivity across all operations.
          </p>
        </div>
      </motion.section>

      {/* ========================================================= */}
      {/* 3. 6-CARD SMOOTH HOVER-MORPHING IT SERVICES SUITE         */}
      {/*    (Modern Valexity Theme — Not Copying Old Paired Grid)  */}
      {/* ========================================================= */}
      <section className="py-10 px-6 md:px-12 lg:px-20 sm:py-14 bg-[#faf3fd]/50 border-y border-[#edd5f8]/70 relative overflow-hidden">
        <PurpleBackgroundRings top="8%" left="85%" opacity={0.06} />
        <PurpleBackgroundRings top="62%" left="3%" opacity={0.05} />

        <div className="max-w-6xl mx-auto relative z-10">
          <div
            onMouseLeave={() => setHoveredCardId(null)}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
          >
            {itOfferings.map((item, idx) => {
              const isActive = hoveredCardId
                ? hoveredCardId === item.id
                : idx === 0;
              const IconComp = item.icon;
              const isHashLink = item.route.startsWith("#");

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.45, delay: (idx % 3) * 0.08 }}
                  className="h-full"
                >
                  <div
                    onMouseEnter={() => setHoveredCardId(item.id)}
                    className={`relative h-full rounded-[28px] border-2 transition-[transform,border-color,box-shadow] duration-300 ease-out flex flex-col justify-between overflow-hidden bg-white ${
                      isActive
                        ? "border-[#af52de] shadow-[0_20px_45px_-10px_rgba(175,82,222,0.34)] -translate-y-1.5"
                        : "border-[#edd5f8] shadow-[0_8px_24px_-10px_rgba(175,82,222,0.12)] translate-y-0"
                    }`}
                  >
                    {/* Top Header with Smooth Crossfading Gradient Layer */}
                    <div className="relative p-6 pb-7 overflow-hidden">
                      <div
                        className={`absolute inset-0 bg-gradient-to-br from-[#170425] via-[#2a0942] to-[#4c1d95] transition-opacity duration-300 ease-out pointer-events-none ${
                          isActive ? "opacity-100" : "opacity-0"
                        }`}
                      />
                      <div
                        className={`absolute -top-8 -right-8 w-36 h-36 bg-[#af52de]/30 rounded-full blur-2xl transition-opacity duration-300 pointer-events-none ${
                          isActive ? "opacity-100" : "opacity-0"
                        }`}
                      />

                      <div className="flex items-center justify-between gap-3 relative z-10 mb-4">
                        <div
                          className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 transition-colors duration-300 ${
                            isActive
                              ? "bg-white/15 backdrop-blur-md border border-white/25 text-white"
                              : "bg-[#faf5ff] border border-purple-200/80 text-[#af52de]"
                          }`}
                        >
                          <IconComp className="w-5 h-5 stroke-[2.1]" />
                        </div>
                        <span
                          className={`text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full transition-colors duration-300 ${
                            isActive
                              ? "bg-white/15 text-[#e9d5ff] border border-white/20"
                              : "bg-[#faf3fd] text-[#af52de] border border-[#edd5f8]"
                          }`}
                        >
                          {item.number} • {item.badge}
                        </span>
                      </div>

                      <div className="relative z-10">
                        <h3
                          className={`text-xl font-black font-montserrat tracking-tight leading-snug mb-2 transition-colors duration-300 ${
                            isActive ? "text-white" : "text-slate-900"
                          }`}
                        >
                          {item.title}
                        </h3>
                        <p
                          className={`text-xs sm:text-[13px] font-montserrat leading-relaxed transition-colors duration-300 ${
                            isActive ? "text-purple-100/90" : "text-slate-600"
                          }`}
                        >
                          {item.desc}
                        </p>
                        <div
                          className={`w-9 h-1 rounded-full mt-3 bg-[#af52de] transition-opacity duration-300 ${
                            isActive ? "opacity-100" : "opacity-0"
                          }`}
                        />
                      </div>
                    </div>

                    {/* Bottom Curved White Body */}
                    <div
                      className={`flex flex-col justify-between flex-1 bg-white rounded-t-[28px] p-6 pt-5 -mt-4 relative z-20 transition-shadow duration-300 ${
                        isActive
                          ? "shadow-[0_-10px_25px_-5px_rgba(23,4,37,0.18)]"
                          : "border-t border-[#faf3fd]"
                      }`}
                    >
                      <div className="space-y-2.5 mb-6">
                        {item.bullets.map((bullet, bIdx) => (
                          <div
                            key={bIdx}
                            className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-700 font-montserrat font-medium"
                          >
                            <div className="w-4 h-4 rounded-full bg-[#faf5ff] border border-purple-200 text-[#af52de] flex items-center justify-center shrink-0 mt-0.5">
                              <CheckCircle2 className="w-3 h-3 text-[#af52de]" />
                            </div>
                            <span>{bullet}</span>
                          </div>
                        ))}
                      </div>

                      {isHashLink ? (
                        <button
                          type="button"
                          onClick={scrollToForm}
                          className={`relative overflow-hidden w-full py-3 px-5 rounded-full font-montserrat font-bold text-xs sm:text-[13px] tracking-wide flex items-center justify-center gap-2 group transition-colors duration-300 cursor-pointer ${
                            isActive
                              ? "text-white shadow-md shadow-[#af52de]/30 border border-transparent"
                              : "border border-[#af52de] text-[#af52de] bg-transparent hover:bg-[#af52de] hover:text-white"
                          }`}
                        >
                          <span
                            className={`absolute inset-0 bg-gradient-to-r from-[#9d3ee0] via-[#af52de] to-[#7e22ce] transition-opacity duration-300 pointer-events-none ${
                              isActive ? "opacity-100" : "opacity-0"
                            }`}
                          />
                          <span className="relative z-10">{item.ctaLabel}</span>
                          <ArrowRight className="relative z-10 w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                        </button>
                      ) : (
                        <Link
                          to={item.route}
                          className={`relative overflow-hidden w-full py-3 px-5 rounded-full font-montserrat font-bold text-xs sm:text-[13px] tracking-wide flex items-center justify-center gap-2 group transition-colors duration-300 ${
                            isActive
                              ? "text-white shadow-md shadow-[#af52de]/30 border border-transparent"
                              : "border border-[#af52de] text-[#af52de] bg-transparent hover:bg-[#af52de] hover:text-white"
                          }`}
                        >
                          <span
                            className={`absolute inset-0 bg-gradient-to-r from-[#9d3ee0] via-[#af52de] to-[#7e22ce] transition-opacity duration-300 pointer-events-none ${
                              isActive ? "opacity-100" : "opacity-0"
                            }`}
                          />
                          <span className="relative z-10">{item.ctaLabel}</span>
                          <ArrowRight className="relative z-10 w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                        </Link>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 4. GET STARTED SPLIT CONSULTATION & INTAKE FORM           */}
      {/*    (Modern Split Design matching ValexityContact)         */}
      {/* ========================================================= */}
      <section id="get-started" className="scroll-mt-24 py-16 px-6 md:px-12 lg:px-20 sm:py-20 relative z-10">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            className="bg-white rounded-[32px] shadow-2xl border border-[#edd5f8] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
          >
            {/* LEFT PANEL: Info & Highlights (5 Cols) */}
            <div className="lg:col-span-5 bg-gradient-to-br from-[#af52de] via-[#8529b3] to-[#2a0942] p-8 sm:p-10 md:p-12 text-white flex flex-col justify-between relative overflow-hidden">
              <div className="absolute -right-16 -top-16 w-56 h-56 rounded-full border-[18px] border-white/10 pointer-events-none" />
              <div className="absolute -left-12 -bottom-12 w-48 h-48 rounded-full border-[14px] border-white/5 pointer-events-none" />

              <div className="relative z-10 space-y-6">
                <span className="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-wider text-purple-100 bg-white/15 px-3.5 py-1.5 rounded-full border border-white/20">
                  <Sparkles className="w-3.5 h-3.5 text-[#d978fc]" />
                  <span>Get Started</span>
                </span>

                <h3 className="text-2xl sm:text-3xl font-extrabold font-montserrat leading-tight">
                  Streamline Your IT Operations With Valexity
                </h3>

                <p className="text-purple-100/90 text-xs sm:text-sm leading-relaxed">
                  Complete the quick request form and an IT specialist will reach out to tailor cybersecurity, managed support, cloud, or hardware procurement for your business.
                </p>

                <div className="space-y-3 pt-2 text-xs sm:text-sm">
                  <a
                    href="tel:+13123004207"
                    className="flex items-center gap-3 text-white hover:text-purple-200 transition font-semibold"
                  >
                    <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                      <PhoneCall className="w-4 h-4" />
                    </div>
                    <span>(312) 300-4207</span>
                  </a>
                  <a
                    href="mailto:info@valexity.com"
                    className="flex items-center gap-3 text-white hover:text-purple-200 transition font-semibold"
                  >
                    <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <span>info@valexity.com</span>
                  </a>
                  <div className="flex items-center gap-3 text-purple-100/90 font-medium">
                    <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <span>3855 County Farm Rd, Hanover Park, IL 60133</span>
                  </div>
                </div>
              </div>

              <div className="relative z-10 pt-8 mt-8 border-t border-white/15 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-purple-100">
                  <Clock className="w-4 h-4 text-[#d978fc]" />
                  <span>24/7 Rapid Response</span>
                </div>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-white/15 hover:bg-white/25 px-4 py-2 rounded-full border border-white/25 transition-all group"
                >
                  <span>More Queries</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* RIGHT PANEL: Modern 2-Column Get Started Form (7 Cols) */}
            <div className="lg:col-span-7 p-8 sm:p-10 md:p-12 bg-white">
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#faf3fd] border border-[#edd5f8] text-[#af52de] flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-2xl font-extrabold text-slate-900">
                    Request Received!
                  </h4>
                  <p className="text-sm text-slate-600 max-w-md">
                    Thank you, <strong>{formData.firstName || "there"}</strong>. Our IT engineering team will contact{" "}
                    <strong>{formData.companyName || "your team"}</strong> shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        companyName: "",
                        address: "",
                        phone: "",
                        firstName: "",
                        lastName: "",
                        email: "",
                      });
                    }}
                    className="px-6 py-2.5 rounded-full bg-[#af52de] hover:bg-[#9a35cc] text-white font-bold text-xs shadow-md transition-all cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#af52de]">
                      Get Started
                    </span>
                    <h3 className="text-2xl font-extrabold text-slate-900 mt-1">
                      Request an IT Services Consultation
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Company Name <span className="text-[#af52de]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.companyName}
                        onChange={(e) =>
                          setFormData({ ...formData, companyName: e.target.value })
                        }
                        placeholder="Acme Corporation"
                        className="w-full px-4 py-3 rounded-xl border border-[#edd5f8] bg-[#faf3fd]/30 focus:bg-white focus:border-[#af52de] focus:outline-none focus:ring-2 focus:ring-[#af52de]/20 text-sm transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Address
                      </label>
                      <input
                        type="text"
                        value={formData.address}
                        onChange={(e) =>
                          setFormData({ ...formData, address: e.target.value })
                        }
                        placeholder="Street, City, State"
                        className="w-full px-4 py-3 rounded-xl border border-[#edd5f8] bg-[#faf3fd]/30 focus:bg-white focus:border-[#af52de] focus:outline-none focus:ring-2 focus:ring-[#af52de]/20 text-sm transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        First Name <span className="text-[#af52de]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.firstName}
                        onChange={(e) =>
                          setFormData({ ...formData, firstName: e.target.value })
                        }
                        placeholder="Jane"
                        className="w-full px-4 py-3 rounded-xl border border-[#edd5f8] bg-[#faf3fd]/30 focus:bg-white focus:border-[#af52de] focus:outline-none focus:ring-2 focus:ring-[#af52de]/20 text-sm transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Last Name <span className="text-[#af52de]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.lastName}
                        onChange={(e) =>
                          setFormData({ ...formData, lastName: e.target.value })
                        }
                        placeholder="Doe"
                        className="w-full px-4 py-3 rounded-xl border border-[#edd5f8] bg-[#faf3fd]/30 focus:bg-white focus:border-[#af52de] focus:outline-none focus:ring-2 focus:ring-[#af52de]/20 text-sm transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Phone <span className="text-[#af52de]">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        placeholder="(312) 555-0199"
                        className="w-full px-4 py-3 rounded-xl border border-[#edd5f8] bg-[#faf3fd]/30 focus:bg-white focus:border-[#af52de] focus:outline-none focus:ring-2 focus:ring-[#af52de]/20 text-sm transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Email <span className="text-[#af52de]">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="jane@company.com"
                        className="w-full px-4 py-3 rounded-xl border border-[#edd5f8] bg-[#faf3fd]/30 focus:bg-white focus:border-[#af52de] focus:outline-none focus:ring-2 focus:ring-[#af52de]/20 text-sm transition-all"
                      />
                    </div>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <button
                      type="submit"
                      className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#9d3ee0] via-[#af52de] to-[#7e22ce] hover:from-[#8b2fd6] hover:to-[#6b21a8] text-white font-bold text-sm shadow-lg shadow-[#af52de]/30 transition-all inline-flex items-center gap-2 cursor-pointer"
                    >
                      <span>Submit</span>
                      <Send className="w-4 h-4" />
                    </button>

                    <Link
                      to="/contact"
                      className="px-6 py-3.5 rounded-full border border-[#af52de] text-[#af52de] hover:bg-[#faf3fd] font-bold text-sm transition-all inline-flex items-center gap-2 group"
                    >
                      <span>More Queries</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
