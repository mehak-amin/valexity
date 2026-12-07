import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  Shield,
  ShieldCheck,
  Activity,
  Network,
  Laptop,
  Lock,
  ClipboardCheck,
  Users,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Radar,
  PhoneCall,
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
      <linearGradient id="valexityAf52deCurveCyber" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#7e22ce" />
        <stop offset="50%" stopColor="#af52de" />
        <stop offset="100%" stopColor="#d978fc" />
      </linearGradient>
    </defs>
    <path
      d="M0,50 Q125,0 250,50"
      stroke="url(#valexityAf52deCurveCyber)"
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

const cyberCapabilities = [
  {
    id: "threat-detection",
    number: "01",
    tag: "24/7 SOC TELEMETRY",
    title: "Threat Detection & Monitoring",
    icon: Radar,
    desc: "Proactive 24/7 monitoring to detect suspicious activities and potential threats before they impact your systems.",
    highlights: [
      "Continuous 24/7 Anomaly & SIEM Alerts",
      "Real-Time Behavioral Threat Hunting",
      "Rapid Containment Before Impact",
    ],
  },
  {
    id: "network-security",
    number: "02",
    tag: "PERIMETER DEFENSE",
    title: "Network Security",
    icon: Network,
    desc: "Secure your network with advanced firewalls, VPNs, and intrusion detection systems to prevent unauthorized access.",
    highlights: [
      "Next-Gen Managed Firewalls & IDS/IPS",
      "Encrypted Site-to-Site & Remote VPNs",
      "Zero-Trust Network Segmentation",
    ],
  },
  {
    id: "endpoint-protection",
    number: "03",
    tag: "DEVICE & EDR GUARD",
    title: "Endpoint Protection",
    icon: Laptop,
    desc: "Safeguard devices like computers and mobile phones with antivirus, anti-malware, and device management solutions.",
    highlights: [
      "AI-Powered Antivirus & Anti-Malware",
      "Workstation, Server & Mobile MDM",
      "Automated Patching & Policy Enforcement",
    ],
  },
  {
    id: "data-encryption",
    number: "04",
    tag: "CRYPTOGRAPHIC SHIELD",
    title: "Data Encryption",
    icon: Lock,
    desc: "Protect sensitive information by encrypting data at rest and in transit, ensuring only authorized users can access it.",
    highlights: [
      "AES-256 Encryption at Rest & TLS Transit",
      "Role-Based Access & MFA Controls",
      "Encrypted Automated Cloud Backups",
    ],
  },
  {
    id: "risk-compliance",
    number: "05",
    tag: "GOVERNANCE & AUDITS",
    title: "Risk Assessment & Compliance",
    icon: ClipboardCheck,
    desc: "Comprehensive audits to identify vulnerabilities and ensure adherence to regulatory standards like GDPR and HIPAA.",
    highlights: [
      "Full Vulnerability & Posture Audits",
      "GDPR, HIPAA & Industry Readiness",
      "Actionable Remediation Roadmaps",
    ],
  },
  {
    id: "security-training",
    number: "06",
    tag: "HUMAN FIREWALL",
    title: "Employee Security Training",
    icon: Users,
    desc: "Equip your team with the skills to identify phishing, social engineering, and other common cyber threats.",
    highlights: [
      "Simulated Phishing Awareness Campaigns",
      "Social Engineering Defense Playbooks",
      "Ongoing Role-Based Staff Certification",
    ],
  },
];

export default function ValexityCyberSecurity() {
  const [activeLayerIdx, setActiveLayerIdx] = useState(0);
  const [hoveredCardId, setHoveredCardId] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const activeLayer = cyberCapabilities[activeLayerIdx];
  const ActiveIcon = activeLayer.icon;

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
              src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1600&q=85"
              alt="Valexity Cyber Security Operations"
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
                <linearGradient id="purpleCyberBannerSwoop" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#7e22ce" />
                  <stop offset="50%" stopColor="#681b99" />
                  <stop offset="100%" stopColor="#4a0e70" />
                </linearGradient>
                <linearGradient id="purpleCyberEdgeGlow" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#c084fc" stopOpacity="0.85" />
                  <stop offset="50%" stopColor="#d978fc" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#7e22ce" stopOpacity="0.4" />
                </linearGradient>
              </defs>

              <path
                d="M 0,0 L 320,0 C 370,80 410,160 480,240 C 505,270 525,300 545,320 L 0,320 Z"
                fill="url(#purpleCyberBannerSwoop)"
              />
              <path
                d="M 320,0 C 370,80 410,160 480,240 C 505,270 525,300 545,320"
                stroke="url(#purpleCyberEdgeGlow)"
                strokeWidth="3.5"
                fill="none"
              />
              <path
                d="M 850,320 C 920,320 970,290 1000,240 L 1000,320 Z"
                fill="url(#purpleCyberBannerSwoop)"
              />
              <path
                d="M 850,320 C 920,320 970,290 1000,240"
                stroke="url(#purpleCyberEdgeGlow)"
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
                <span>24/7 Proactive Threat Defense</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight font-montserrat text-white uppercase drop-shadow-md leading-tight">
                CYBER SECURITY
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
                <span className="text-white font-semibold">Cyber Security</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 2. INTRO HEADER & SECURITY METRICS                        */}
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
            <span>IT Services • Domain 01</span>
            <span>•</span>
            <span>Zero-Trust Defense</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-montserrat text-slate-900 tracking-tight relative z-10">
            CYBER{" "}
            <span className="text-[#af52de] relative inline-block">
              SECURITY
              <PurpleCurvedUnderline />
            </span>
          </h2>

          <p className="text-slate-600 font-montserrat text-base sm:text-lg max-w-3xl mx-auto mt-7 leading-relaxed relative z-10">
            We provide tailored{" "}
            <strong className="text-[#af52de] font-bold">
              cybersecurity solutions
            </strong>{" "}
            with expert guidance to keep your business safe in an evolving digital
            landscape.
          </p>

          {/* 4 Security Pill Highlights */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 mt-9 relative z-10">
            {[
              { icon: Radar, title: "24/7 Monitoring", sub: "Continuous threat detection" },
              { icon: ShieldCheck, title: "Zero-Trust EDR", sub: "Next-gen endpoint guard" },
              { icon: Lock, title: "AES-256 Encrypted", sub: "Data at rest & in transit" },
              { icon: ClipboardCheck, title: "GDPR & HIPAA", sub: "Compliance readiness" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-[#faf3fd]/70 rounded-2xl p-4 border border-[#edd5f8] flex flex-col items-center justify-center text-center shadow-2xs hover:border-[#af52de]/60 transition-colors"
                >
                  <div className="w-8 h-8 rounded-xl bg-white border border-purple-200/70 text-[#af52de] flex items-center justify-center mb-2 shadow-xs">
                    <Icon className="w-4 h-4" />
                  </div>
                  <p className="text-xs font-extrabold text-slate-900">{item.title}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">{item.sub}</p>
                </div>
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* ========================================================= */}
      {/* 3. INTERACTIVE CYBER DEFENSE COMMAND DECK                 */}
      {/*    (Split Card Showcase matching Contact/About Architecture) */}
      {/* ========================================================= */}
      <section className="pb-16 px-6 md:px-12 lg:px-20 relative z-10">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            className="bg-white rounded-[32px] shadow-2xl border border-[#edd5f8] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
          >
            {/* LEFT PANEL: Live Active Defense Spotlight (5 Cols) */}
            <div className="lg:col-span-5 bg-gradient-to-br from-[#170425] via-[#2a0942] to-[#7e22ce] p-8 sm:p-10 text-white flex flex-col justify-between relative overflow-hidden">
              {/* Animated Breathing Radar Rings */}
              <motion.div
                animate={{ scale: [1, 1.12, 1], opacity: [0.18, 0.32, 0.18] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -right-14 -top-14 w-56 h-56 rounded-full border-[16px] border-white/10 pointer-events-none"
              />
              <motion.div
                animate={{ scale: [1, 1.15, 1], opacity: [0.12, 0.25, 0.12] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-14 -bottom-14 w-48 h-48 rounded-full border-[14px] border-white/10 pointer-events-none"
              />

              <div className="relative z-10 space-y-6">
                {/* Active Layer Indicator */}
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20 text-[10.5px] font-extrabold uppercase tracking-wider text-purple-100">
                    <Sparkles className="w-3.5 h-3.5 text-[#d978fc]" />
                    <span>Layer {activeLayer.number} • {activeLayer.tag}</span>
                  </span>
                </div>

                {/* Pulsing Radar Shield Badge */}
                <div className="relative w-16 h-16 flex items-center justify-center">
                  <motion.div
                    animate={{ scale: [1, 1.35, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut" }}
                    className="absolute inset-0 rounded-2xl bg-[#d978fc]/35"
                  />
                  <div className="relative w-14 h-14 rounded-2xl bg-[#af52de] text-white flex items-center justify-center shadow-lg shadow-[#af52de]/40 border border-white/25">
                    <ActiveIcon className="w-7 h-7" />
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="text-2xl sm:text-3xl font-extrabold font-montserrat leading-tight">
                    {activeLayer.title}
                  </h3>
                  <p className="text-purple-100/95 text-sm sm:text-[15px] font-montserrat leading-relaxed">
                    {activeLayer.desc}
                  </p>
                </div>

                {/* Deliverables */}
                <div className="space-y-2.5 pt-2">
                  {activeLayer.highlights.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2.5 text-xs sm:text-sm text-purple-100 font-medium"
                    >
                      <div className="w-5 h-5 rounded-full bg-white/15 flex items-center justify-center shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#d978fc]" />
                      </div>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative z-10 pt-8 mt-8 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#7e22ce] hover:bg-[#faf3fd] font-bold text-xs sm:text-sm shadow-lg transition-all duration-200 group"
                >
                  <span>Book Now</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <span className="text-xs font-semibold text-purple-200/80">
                  24/7 MSSP Coverage
                </span>
              </div>
            </div>

            {/* RIGHT PANEL: 6 Interactive Security Layers Selector (7 Cols) */}
            <div className="lg:col-span-7 p-6 sm:p-10 bg-white flex flex-col justify-center">
              <div className="mb-6">
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#af52de]">
                  Interactive Defense Stack
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold font-montserrat text-slate-900 mt-1">
                  Explore All 6 Layers of Protection
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Select any layer below to inspect coverage details and compliance controls.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {cyberCapabilities.map((cap, idx) => {
                  const isSelected = activeLayerIdx === idx;
                  const CapIcon = cap.icon;

                  return (
                    <button
                      key={cap.id}
                      type="button"
                      onClick={() => setActiveLayerIdx(idx)}
                      onMouseEnter={() => setActiveLayerIdx(idx)}
                      className={`text-left rounded-2xl p-4 border-2 transition-all duration-200 relative overflow-hidden cursor-pointer flex items-start gap-3.5 ${
                        isSelected
                          ? "bg-[#faf3fd] border-[#af52de] shadow-md shadow-[#af52de]/15 -translate-y-0.5"
                          : "bg-white border-[#edd5f8] hover:border-[#af52de]/60 hover:bg-[#faf3fd]/40"
                      }`}
                    >
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                          isSelected
                            ? "bg-[#af52de] text-white shadow-sm shadow-[#af52de]/40"
                            : "bg-[#faf5ff] text-[#af52de] border border-purple-200/70"
                        }`}
                      >
                        <CapIcon className="w-5 h-5" />
                      </div>

                      <div className="min-w-0">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#af52de] block">
                          {cap.number} • {cap.tag}
                        </span>
                        <h4 className="text-sm font-extrabold text-slate-900 leading-snug mt-0.5">
                          {cap.title}
                        </h4>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 4. 6-CARD HOVER-MORPHING CURVED CAPABILITY GRID           */}
      {/*    (Matches IsometricServicePillars Curved Card System)   */}
      {/* ========================================================= */}
      <section className="py-16 px-6 md:px-12 lg:px-20 sm:py-20 bg-[#faf3fd]/50 border-y border-[#edd5f8]/70 relative overflow-hidden">
        <PurpleBackgroundRings top="8%" left="85%" opacity={0.06} />
        <PurpleBackgroundRings top="62%" left="3%" opacity={0.05} />

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs uppercase font-bold tracking-widest text-[#af52de]">
              Complete Security Matrix
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-montserrat text-slate-900 mt-2">
              Comprehensive Protection Across{" "}
              <span className="text-[#af52de] relative inline-block">
                Every Layer
                <PurpleCurvedUnderline />
              </span>
            </h2>
          </div>

          <div
            onMouseLeave={() => setHoveredCardId(null)}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
          >
            {cyberCapabilities.map((cap, idx) => {
              const isActive = hoveredCardId
                ? hoveredCardId === cap.id
                : idx === 0;
              const IconComp = cap.icon;

              return (
                <motion.div
                  key={cap.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.45, delay: (idx % 3) * 0.08 }}
                  className="h-full"
                >
                  <div
                    onMouseEnter={() => setHoveredCardId(cap.id)}
                    className={`relative h-full rounded-[28px] border-2 transition-[transform,border-color,box-shadow] duration-300 ease-out flex flex-col justify-between overflow-hidden bg-white ${
                      isActive
                        ? "border-[#af52de] shadow-[0_20px_45px_-10px_rgba(175,82,222,0.34)] -translate-y-1.5"
                        : "border-[#edd5f8] shadow-[0_8px_24px_-10px_rgba(175,82,222,0.12)] translate-y-0"
                    }`}
                  >
                    {/* Top Header with Smooth Crossfading Purple Gradient Layer */}
                    <div className="relative p-6 pb-7 overflow-hidden">
                      {/* Smooth Gradient Background Layer (Crossfades cleanly instead of snapping) */}
                      <div
                        className={`absolute inset-0 bg-gradient-to-br from-[#170425] via-[#2a0942] to-[#4c1d95] transition-opacity duration-300 ease-out pointer-events-none ${
                          isActive ? "opacity-100" : "opacity-0"
                        }`}
                      />
                      {/* Ambient Glow Blob */}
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
                          {cap.number} • {cap.tag}
                        </span>
                      </div>

                      <div className="relative z-10">
                        <h3
                          className={`text-xl font-black font-montserrat tracking-tight leading-snug mb-2 transition-colors duration-300 ${
                            isActive ? "text-white" : "text-slate-900"
                          }`}
                        >
                          {cap.title}
                        </h3>
                        <p
                          className={`text-xs sm:text-[13px] font-montserrat leading-relaxed transition-colors duration-300 ${
                            isActive ? "text-purple-100/90" : "text-slate-600"
                          }`}
                        >
                          {cap.desc}
                        </p>
                        <div
                          className={`w-9 h-1 rounded-full mt-3 bg-[#af52de] transition-opacity duration-300 ${
                            isActive ? "opacity-100" : "opacity-0"
                          }`}
                        />
                      </div>
                    </div>

                    {/* Bottom Curved White Body (Fixed Geometry = Zero Height Jump) */}
                    <div
                      className={`flex flex-col justify-between flex-1 bg-white rounded-t-[28px] p-6 pt-5 -mt-4 relative z-20 transition-shadow duration-300 ${
                        isActive
                          ? "shadow-[0_-10px_25px_-5px_rgba(23,4,37,0.18)]"
                          : "border-t border-[#faf3fd]"
                      }`}
                    >
                      <div className="space-y-2.5 mb-6">
                        {cap.highlights.map((bullet, bIdx) => (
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

                      <Link
                        to="/contact"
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
                        <span className="relative z-10">Book Now</span>
                        <ArrowRight className="relative z-10 w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 5. BOTTOM BOOK NOW SECURITY CTA BANNER                    */}
      {/* ========================================================= */}
      <section className="py-16 px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#170425] via-[#2a0942] to-[#7e22ce] p-8 sm:p-12 text-white shadow-2xl border border-[#af52de]/30 flex flex-col md:flex-row items-center justify-between gap-8"
          >
            <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#af52de]/25 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-16 w-64 h-64 rounded-full bg-[#d978fc]/15 blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-2xl text-center md:text-left space-y-3">
              <span className="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-[#d978fc] bg-white/10 px-3.5 py-1 rounded-full border border-white/15">
                <Shield className="w-3.5 h-3.5" />
                <span>Protect Your Business 24/7</span>
              </span>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-montserrat leading-tight">
                Ready to strengthen your cybersecurity posture?
              </h3>
              <p className="text-purple-100/85 text-sm sm:text-base font-montserrat">
                Book a tailored vulnerability assessment and deploy proactive threat defense backed by Valexity&apos;s security specialists.
              </p>
            </div>

            <div className="relative z-10 flex flex-wrap items-center justify-center gap-4 shrink-0">
              <Link
                to="/contact"
                className="px-7 py-3.5 rounded-full bg-[#af52de] hover:bg-[#9a35cc] text-white font-bold text-sm shadow-lg shadow-[#af52de]/40 transition-all flex items-center gap-2 group"
              >
                <span>Book Now</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href="tel:+13123004207"
                className="px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold text-sm backdrop-blur-md transition-all inline-flex items-center gap-2"
              >
                <PhoneCall className="w-4 h-4 text-[#d978fc]" />
                <span>(312) 300-4207</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
