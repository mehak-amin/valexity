import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  Plug,
  Code2,
  ShieldCheck,
  Wrench,
  FlaskConical,
  FileCode2,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  PhoneCall,
} from "lucide-react";

// Curved Underline in #af52de
const PurpleCurvedUnderline = ({ className = "" }) => (
  <svg
    className={`absolute left-0 bottom-[-12px] sm:bottom-[-16px] w-full h-[14px] sm:h-[18px] overflow-visible pointer-events-none ${className}`}
    viewBox="0 0 250 60"
    preserveAspectRatio="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <linearGradient id="valexityAf52deCurveApi" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#7e22ce" />
        <stop offset="50%" stopColor="#af52de" />
        <stop offset="100%" stopColor="#d978fc" />
      </linearGradient>
    </defs>
    <path
      d="M0,50 Q125,0 250,50"
      stroke="url(#valexityAf52deCurveApi)"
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

const apiCapabilities = [
  {
    id: "third-party-api",
    number: "01",
    tag: "EXTERNAL CONNECTORS",
    title: "Third-Party API Integration",
    icon: Plug,
    desc: "We integrate your system with a variety of third-party APIs to extend the functionality of your platform. Whether it's payment gateways, social media platforms, CRMs, or analytics tools, we ensure smooth and secure integration. This allows you to leverage the capabilities of external services without disrupting your existing infrastructure.",
    highlights: [
      "Payment Gateways, CRMs & Social Platforms",
      "Real-Time Analytics & ERP Connectors",
      "Zero-Disruption Infrastructure Sync",
    ],
  },
  {
    id: "custom-api-dev",
    number: "02",
    tag: "TAILORED ARCHITECTURE",
    title: "Custom API Development",
    icon: Code2,
    desc: "When off-the-shelf solutions don't meet your needs, we create custom APIs tailored to your specific requirements. Whether it’s a REST, SOAP, or GraphQL API, our team ensures it integrates seamlessly with your existing systems, optimizing workflows and functionality.",
    highlights: [
      "Custom REST, SOAP & GraphQL APIs",
      "Seamless Internal System Orchestration",
      "Workflow Optimization & Scalability",
    ],
  },
  {
    id: "api-security",
    number: "03",
    tag: "ZERO-TRUST PROTECTION",
    title: "API Security & Authentication",
    icon: ShieldCheck,
    desc: "API security is critical to safeguarding your data. We implement best practices like OAuth, JWT, and encryption to ensure that only authorized users and systems can access your data. Our solutions protect against vulnerabilities and ensure compliance with data protection regulations.",
    highlights: [
      "OAuth 2.0, JWT & Token Validation",
      "End-to-End Payload & TLS Encryption",
      "Rate Limiting & Compliance Safeguards",
    ],
  },
  {
    id: "api-maintenance",
    number: "04",
    tag: "CONTINUOUS RELIABILITY",
    title: "API Maintenance & Support",
    icon: Wrench,
    desc: "APIs require ongoing attention to ensure they stay functional and secure. We provide continuous monitoring, bug fixes, and updates to maintain the health of your integrations. Our team ensures optimal performance and quick resolution of any issues that arise.",
    highlights: [
      "24/7 Integration Health Monitoring",
      "Version Upgrades & Schema Compatibility",
      "Rapid Issue Triage & Bug Resolution",
    ],
  },
  {
    id: "api-testing",
    number: "05",
    tag: "QA & LOAD ASSURANCE",
    title: "API Testing Services",
    icon: FlaskConical,
    desc: "Before deploying any API, we conduct thorough testing to ensure it meets performance and security standards. Our testing covers unit testing, integration testing, and load testing to guarantee that your API performs reliably under all conditions.",
    highlights: [
      "Automated Unit & Integration Suites",
      "Stress, Concurrency & Load Testing",
      "Security Vulnerability Verification",
    ],
  },
  {
    id: "api-documentation",
    number: "06",
    tag: "DEVELOPER EXPERIENCE",
    title: "API Documentation",
    icon: FileCode2,
    desc: "Clear and user-friendly documentation is essential for smooth integration. We provide detailed API documentation, including Swagger or OpenAPI specs, along with guides and tutorials to ensure developers can quickly integrate and use the API with ease.",
    highlights: [
      "Interactive Swagger & OpenAPI Specs",
      "Authentication & Payload Reference",
      "Quickstart Guides & Developer Tutorials",
    ],
  },
];

export default function ValexityApiIntegration() {
  const [activeLayerIdx, setActiveLayerIdx] = useState(0);
  const [hoveredCardId, setHoveredCardId] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const activeLayer = apiCapabilities[activeLayerIdx];
  const ActiveIcon = activeLayer.icon;

  return (
    <div className="min-h-screen bg-white text-slate-800 font-montserrat selection:bg-[#af52de] selection:text-white overflow-x-hidden">
      <Navbar />

      {/* ========================================================= */}
      {/* 1. HERO BANNER                                            */}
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
              src="https://www.valexity.com/assets/digitalservices/apiservices/banner.webp"
              alt="Valexity API Integration Services"
              className="absolute inset-0 w-full h-full object-cover object-[72%_center]"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src =
                  "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1600&q=85";
              }}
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
                <linearGradient id="purpleApiBannerSwoop" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#7e22ce" />
                  <stop offset="50%" stopColor="#681b99" />
                  <stop offset="100%" stopColor="#4a0e70" />
                </linearGradient>
                <linearGradient id="purpleApiEdgeGlow" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#c084fc" stopOpacity="0.85" />
                  <stop offset="50%" stopColor="#d978fc" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#7e22ce" stopOpacity="0.4" />
                </linearGradient>
              </defs>

              <path
                d="M 0,0 L 320,0 C 370,80 410,160 480,240 C 505,270 525,300 545,320 L 0,320 Z"
                fill="url(#purpleApiBannerSwoop)"
              />
              <path
                d="M 320,0 C 370,80 410,160 480,240 C 505,270 525,300 545,320"
                stroke="url(#purpleApiEdgeGlow)"
                strokeWidth="3.5"
                fill="none"
              />
              <path
                d="M 850,320 C 920,320 970,290 1000,240 L 1000,320 Z"
                fill="url(#purpleApiBannerSwoop)"
              />
              <path
                d="M 850,320 C 920,320 970,290 1000,240"
                stroke="url(#purpleApiEdgeGlow)"
                strokeWidth="3"
                fill="none"
              />
            </svg>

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

            <div className="relative z-10 w-full flex flex-col justify-center items-start gap-3 sm:gap-4 p-7 sm:p-10 md:p-12 max-w-2xl">
              <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md px-3.5 sm:px-4 py-1.5 rounded-full border border-white/20 text-[11px] sm:text-xs font-semibold text-white shadow-sm">
                <span className="w-2 h-2 rounded-full bg-[#d978fc] shadow-[0_0_8px_#d978fc] animate-pulse" />
                <span>Connected Systems • REST, GraphQL &amp; Webhooks</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight font-montserrat text-white uppercase drop-shadow-md leading-tight">
                API INTEGRATION
              </h1>

              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-purple-100/90 font-montserrat">
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
                <span className="text-purple-300">&gt;</span>
                <Link to="/digital-services" className="hover:text-white transition-colors">
                  Digital Services
                </Link>
                <span className="text-purple-300">&gt;</span>
                <span className="text-white font-semibold">API Integration</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 2. INTRO HEADER & CONNECTIVITY HIGHLIGHTS                 */}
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
            <span>Digital Services • Seamless Connectivity</span>
            <span>•</span>
            <span>Robust &amp; Secure Bridges</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-montserrat text-slate-900 tracking-tight relative z-10">
            API{" "}
            <span className="text-[#af52de] relative inline-block">
              INTEGRATION
              <PurpleCurvedUnderline />
            </span>
          </h2>

          <p className="text-slate-600 font-montserrat text-base sm:text-lg max-w-3xl mx-auto mt-7 leading-relaxed relative z-10">
            In today&apos;s digital landscape, seamless connectivity between
            applications is crucial. Our{" "}
            <strong className="text-[#af52de] font-bold">
              API integration services
            </strong>{" "}
            help you bridge the gap between different systems, ensuring smooth
            communication and enhanced functionality—whether integrating third-party
            tools or connecting internal platforms with robust, scalable, and secure
            API solutions.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 mt-9 relative z-10">
            {[
              { icon: Plug, title: "Third-Party Sync", sub: "CRMs, gateways & SaaS" },
              { icon: Code2, title: "Custom APIs", sub: "REST, SOAP & GraphQL" },
              { icon: ShieldCheck, title: "OAuth & JWT", sub: "Encrypted access control" },
              { icon: FileCode2, title: "OpenAPI Docs", sub: "Swagger specs & testing" },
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
      {/* 3. INTERACTIVE API ARCHITECTURE COMMAND DECK              */}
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
            {/* LEFT PANEL: Active API Pillar Spotlight (5 Cols) */}
            <div className="lg:col-span-5 bg-gradient-to-br from-[#170425] via-[#2a0942] to-[#7e22ce] p-8 sm:p-10 text-white flex flex-col justify-between relative overflow-hidden">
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
                <span className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20 text-[10.5px] font-extrabold uppercase tracking-wider text-purple-100">
                  <Sparkles className="w-3.5 h-3.5 text-[#d978fc]" />
                  <span>Service {activeLayer.number} • {activeLayer.tag}</span>
                </span>

                <div className="w-14 h-14 rounded-2xl bg-[#af52de] text-white flex items-center justify-center shadow-lg shadow-[#af52de]/40 border border-white/25">
                  <ActiveIcon className="w-7 h-7" />
                </div>

                <div className="space-y-3">
                  <h3 className="text-2xl sm:text-3xl font-extrabold font-montserrat leading-tight">
                    {activeLayer.title}
                  </h3>
                  <p className="text-purple-100/95 text-xs sm:text-[14px] font-montserrat leading-relaxed">
                    {activeLayer.desc}
                  </p>
                </div>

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
                <Link
                  to="/website-development-services"
                  className="text-xs font-semibold text-purple-200 hover:text-white underline transition-colors"
                >
                  View Website Development →
                </Link>
              </div>
            </div>

            {/* RIGHT PANEL: 6 API Integration Pillars Selector (7 Cols) */}
            <div className="lg:col-span-7 p-6 sm:p-10 bg-white flex flex-col justify-center">
              <div className="mb-6">
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#af52de]">
                  Connected Digital Ecosystem
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold font-montserrat text-slate-900 mt-1">
                  Explore Our 6 API Integration Services
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Select any integration capability below to inspect security, testing, and documentation standards.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {apiCapabilities.map((cap, idx) => {
                  const isSelected = activeLayerIdx === idx;
                  const CapIcon = cap.icon;

                  return (
                    <button
                      key={cap.id}
                      type="button"
                      onClick={() => setActiveLayerIdx(idx)}
                      onMouseEnter={() => setActiveLayerIdx(idx)}
                      className={`text-left rounded-2xl p-4 border-2 transition-all duration-200 cursor-pointer flex items-start gap-3.5 ${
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
      {/* 4. 6-CARD SMOOTH HOVER-MORPHING API GRID                  */}
      {/* ========================================================= */}
      <section className="py-16 px-6 md:px-12 lg:px-20 sm:py-20 bg-[#faf3fd]/50 border-y border-[#edd5f8]/70 relative overflow-hidden">
        <PurpleBackgroundRings top="8%" left="85%" opacity={0.06} />

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs uppercase font-bold tracking-widest text-[#af52de]">
              Complete Integration Suite
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-montserrat text-slate-900 mt-2">
              Key API Solutions{" "}
              <span className="text-[#af52de] relative inline-block">
                We Provide
                <PurpleCurvedUnderline />
              </span>
            </h2>
          </div>

          <div
            onMouseLeave={() => setHoveredCardId(null)}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
          >
            {apiCapabilities.map((cap, idx) => {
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
                    <div className="relative p-6 pb-8 overflow-hidden">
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
      {/* 5. BOTTOM BOOK NOW CONSULTATION CTA BANNER                */}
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
                <Plug className="w-3.5 h-3.5" />
                <span>Unified System Workflows</span>
              </span>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-montserrat leading-tight">
                Ready to connect your platforms with secure APIs?
              </h3>
              <p className="text-purple-100/85 text-sm sm:text-base font-montserrat">
                From CRMs and payment gateways to custom GraphQL &amp; REST architectures, our engineers bridge every workflow cleanly.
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
