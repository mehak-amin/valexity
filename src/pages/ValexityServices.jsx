import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  Shield,
  Server,
  Cloud,
  Printer,
  Cpu,
  Users,
  Globe,
  Plug,
  Code2,
  ShoppingBag,
  Layers,
  Layout,
  PhoneCall,
  Wifi,
  Radio,
  Network,
  Headphones,
  Activity,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

// Curved Underline in #af52de (matching ValexityHome & ValexityContact)
const PurpleCurvedUnderline = ({ className = "" }) => (
  <svg
    className={`absolute left-0 bottom-[-12px] sm:bottom-[-16px] w-full h-[14px] sm:h-[18px] overflow-visible pointer-events-none ${className}`}
    viewBox="0 0 250 60"
    preserveAspectRatio="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <linearGradient id="valexityAf52deCurveServices" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#7e22ce" />
        <stop offset="50%" stopColor="#af52de" />
        <stop offset="100%" stopColor="#d978fc" />
      </linearGradient>
    </defs>
    <path
      d="M0,50 Q125,0 250,50"
      stroke="url(#valexityAf52deCurveServices)"
      strokeWidth="14"
      fill="transparent"
      strokeLinecap="round"
    />
  </svg>
);

// Decorative concentric background rings with #af52de
const PurpleBackgroundRings = ({ top = "0px", left = "0px", opacity = 0.07 }) => (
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

const serviceDomains = [
  {
    id: "it-services",
    domainBadge: "DOMAIN 01 • PROACTIVE DEFENSE",
    bannerTitleLine1: "IT",
    bannerTitleLine2: "SERVICES",
    title: "IT Services",
    summary:
      "We offer tailored IT services to keep your operations efficient, secure, future-ready, and aligned with your specific business goals and needs.",
    layout: "media-left",
    mainImage:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1000&q=80",
    sideImageTop:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=600&q=80",
    sideImageBottom:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80",
    primaryServices: [
      {
        title: "Cyber Security",
        tag: "Threat Defense",
        icon: Shield,
        route: "/cyber-security",
        desc: "We provide tailored cybersecurity solutions with expert guidance to keep your business safe in an evolving digital landscape.",
      },
      {
        title: "Managed Services",
        tag: "24/7 Operations",
        icon: Server,
        route: "/managed-it-services",
        desc: "Our comprehensive Managed IT Services ensure your business stays secure, efficient, and ready to scale. We provide proactive solutions and expert support to manage your IT infrastructure so you can focus on what matters most.",
      },
      {
        title: "Cloud Services",
        tag: "Scalable Cloud",
        icon: Cloud,
        route: "/cloud-services",
        desc: "Our Cloud Services empower your business to scale, collaborate, and access data securely from anywhere. Whether you're looking for productivity tools, cloud storage, or scalable computing resources, we provide the cloud solutions that fit your needs.",
      },
    ],
    extraServices: [
      {
        title: "Print Services",
        tag: "Managed Print",
        icon: Printer,
        route: "/print-services",
        desc: "Streamlined business printing management, automated toner fulfillment, hardware maintenance contracts, and secure print workflows.",
      },
      {
        title: "IT Procurement",
        tag: "Tier-1 Sourcing",
        icon: Cpu,
        route: "/it-procurement",
        desc: "Authorized partner sourcing for enterprise Dell, HP, Lenovo, and Cisco infrastructure with pre-configured expedited deployment.",
      },
      {
        title: "CO-Managed IT Services",
        tag: "Team Synergy",
        icon: Users,
        route: "/co-managed-it-services",
        desc: "Seamless collaboration alongside your internal IT team to cover tier-3 escalations, compliance tooling, and 24/7 after-hours support.",
      },
    ],
  },
  {
    id: "digital-services",
    domainBadge: "DOMAIN 02 • DIGITAL & E-COMMERCE",
    bannerTitleLine1: "DIGITAL",
    bannerTitleLine2: "SERVICES",
    title: "Digital Services",
    summary:
      "We offer dynamic digital services to enhance your online presence, streamline operations, and drive business success.",
    layout: "media-right",
    mainImage:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=80",
    sideImageTop:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80",
    sideImageBottom:
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&q=80",
    primaryServices: [
      {
        title: "Website Design",
        tag: "UI/UX Identity",
        route: "/website-design-services",
        icon: Globe,
        desc: "Your website is more than just an online presence; it's a powerful tool that represents your brand and engages your customers. We specialize in creating beautiful, functional websites tailored to your business needs, ensuring a seamless experience for your visitors and helping you stand out in the digital world.",
      },
      {
        title: "Api Integration",
        tag: "Connected Systems",
        route: "/api-integration-services",
        icon: Plug,
        desc: "Our API integration services help you bridge the gap between different systems, ensuring smooth communication and enhanced functionality. Whether you're looking to integrate third-party tools or connect your internal systems, we provide robust, scalable, and secure API solutions tailored to your business needs.",
      },
      {
        title: "Website Development",
        tag: "Full-Stack Build",
        route: "/website-development-services",
        icon: Code2,
        desc: "Website development involves both the front-end and back-end of web applications, creating a complete, end-to-end solution. We deliver robust, scalable, and user-friendly UI that provide seamless user experiences across all platforms. From database management to UI/UX design, we offer comprehensive development services to build modern, dynamic applications.",
      },
    ],
    extraServices: [
      {
        title: "E-Commerce Stores & Payment Gateways",
        tag: "High Conversion",
        icon: ShoppingBag,
        desc: "End-to-end online storefronts with secure checkout pipelines, inventory sync, subscription billing, and multi-gateway payment processing.",
      },
      {
        title: "Custom Web Applications",
        tag: "Tailored Architecture",
        icon: Layers,
        desc: "Dedicated client portals, internal workflow dashboards, and cloud-native SaaS applications engineered for speed and security.",
      },
      {
        title: "Responsive UI/UX Layouts",
        tag: "Modern Interfaces",
        icon: Layout,
        desc: "Accessible, mobile-first interface systems crafted to elevate engagement, clarity, and brand authority across every screen size.",
      },
    ],
  },
  {
    id: "telecom-services",
    domainBadge: "DOMAIN 03 • HIGH-SPEED FIBER & 5G",
    bannerTitleLine1: "TELECOM",
    bannerTitleLine2: "SERVICES",
    title: "Telecom Services",
    summary:
      "We deliver telecom solutions designed to keep your business connected, efficient, and future-ready.",
    layout: "media-left",
    mainImage:
      "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1000&q=80",
    sideImageTop:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=600&q=80",
    sideImageBottom:
      "https://images.unsplash.com/photo-1516245834210-c4c142787335?auto=format&fit=crop&w=600&q=80",
    primaryServices: [
      {
        title: "VOIP",
        tag: "Cloud Telephony",
        route: "/voip-services",
        icon: PhoneCall,
        desc: "VOIP technology allows voice communication and multimedia sessions over the internet, instead of traditional telephone lines. This service is popular for businesses and personal use due to its cost-effectiveness, flexibility, and high-quality voice calls.",
      },
      {
        title: "Broadband",
        tag: "High-Speed Fiber",
        route: "/broadband-services",
        icon: Wifi,
        desc: "Broadband is high-speed internet access that provides fast, reliable internet connectivity for various applications, from browsing and streaming to business operations. It typically includes cable, fiber-optic, DSL, or satellite technologies.",
      },
      {
        title: "Cellular",
        tag: "4G / 5G Mobility",
        route: "/cellular-services",
        icon: Radio,
        desc: "Cellular services refer to mobile communications that allow users to make calls, send messages, and access the internet on their smartphones and mobile devices. Cellular networks include 3G, 4G, and 5G technologies, offering varying speeds and coverage.",
      },
    ],
    extraServices: [
      {
        title: "Dedicated Fiber Networks",
        tag: "Guaranteed SLA",
        icon: Network,
        desc: "Symmetric enterprise gigabit fiber lines engineered for ultra-low latency, cloud backups, and uninterrupted multi-site bandwidth.",
      },
      {
        title: "Unified Cloud Telephony",
        tag: "Team Collaboration",
        icon: Headphones,
        desc: "Integrated desk phones, mobile softphones, auto-attendants, and call analytics managed under one unified platform.",
      },
      {
        title: "Multi-Carrier Failover",
        tag: "Zero Downtime",
        icon: Activity,
        desc: "Automatic wireless 5G and secondary ISP failover routing so your business stays online even during primary carrier outages.",
      },
    ],
  },
];

export default function ValexityServices({ initialDomain = "all" }) {
  const location = useLocation();
  const [activeFilter, setActiveFilter] = useState(initialDomain);
  const [expandedDomains, setExpandedDomains] = useState({});

  useEffect(() => {
    setActiveFilter(initialDomain);
  }, [initialDomain]);

  useEffect(() => {
    const hash = location.hash?.replace("#", "");
    const targetId = hash || (initialDomain !== "all" ? initialDomain : null);
    if (targetId) {
      const timer = setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 120);
      return () => clearTimeout(timer);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [location.pathname, location.hash, initialDomain]);

  const toggleExpand = (domainId) => {
    setExpandedDomains((prev) => ({
      ...prev,
      [domainId]: !prev[domainId],
    }));
  };

  const visibleDomains =
    activeFilter === "all"
      ? serviceDomains
      : serviceDomains.filter((d) => d.id === activeFilter);

  return (
    <div className="min-h-screen bg-white text-slate-800 font-montserrat selection:bg-[#af52de] selection:text-white overflow-x-hidden">
      <Navbar />

      {/* ========================================================= */}
      {/* 1. HERO BANNER SECTION (Matching ValexityContact Banner) */}
      {/* ========================================================= */}
      <section className="pt-8 sm:pt-12 pb-6 px-6 md:px-12 lg:px-20 sm:pb-8">
        <div className="max-w-7xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl min-h-[220px] sm:min-h-[260px] md:min-h-[290px] bg-[#170425] border border-purple-900/30 flex items-center">
            {/* High-Resolution Tech Workspace Background */}
            <img
              src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=1600&q=80"
              alt="Valexity Enterprise Services"
              className="absolute inset-0 w-full h-full object-cover object-[72%_center]"
            />

            {/* Soft ambient gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-950/25 to-black/45 pointer-events-none" />

            {/* SVG Purple Swoop Overlays */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 1000 320"
              preserveAspectRatio="none"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="purpleServicesBannerSwoop" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#7e22ce" />
                  <stop offset="50%" stopColor="#681b99" />
                  <stop offset="100%" stopColor="#4a0e70" />
                </linearGradient>
                <linearGradient id="purpleServicesEdgeGlow" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#c084fc" stopOpacity="0.85" />
                  <stop offset="50%" stopColor="#d978fc" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#7e22ce" stopOpacity="0.4" />
                </linearGradient>
              </defs>

              {/* Main Left Purple Swoop */}
              <path
                d="M 0,0 L 320,0 C 370,80 410,160 480,240 C 505,270 525,300 545,320 L 0,320 Z"
                fill="url(#purpleServicesBannerSwoop)"
              />
              {/* Glowing Edge Border Line */}
              <path
                d="M 320,0 C 370,80 410,160 480,240 C 505,270 525,300 545,320"
                stroke="url(#purpleServicesEdgeGlow)"
                strokeWidth="3.5"
                fill="none"
              />

              {/* Bottom Right Corner Purple Accent Swoop */}
              <path
                d="M 850,320 C 920,320 970,290 1000,240 L 1000,320 Z"
                fill="url(#purpleServicesBannerSwoop)"
              />
              <path
                d="M 850,320 C 920,320 970,290 1000,240"
                stroke="url(#purpleServicesEdgeGlow)"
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
                <span>Reliable, Innovative &amp; Scalable</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight font-montserrat text-white uppercase drop-shadow-md leading-tight">
                SERVICES
              </h1>

              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-purple-100/90 font-montserrat">
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
                <span className="text-purple-300">&gt;</span>
                <span className="text-white font-semibold">Services</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 2. SECTION HEADING, INTRO & DOMAIN FILTER PILLS */}
      {/* ========================================================= */}
      <section className="pt-8 sm:pt-12 pb-10 px-6 md:px-12 lg:px-20 text-center relative">
        <div className="max-w-7xl mx-auto text-center">
          <PurpleBackgroundRings top="-10px" left="4%" opacity={0.06} />

          <div className="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-[#af52de] mb-3 relative z-10">
            <span>Expert IT Solutions</span>
            <span>•</span>
            <span>Built For Scale</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-montserrat text-slate-900 tracking-tight relative z-10">
            OUR{" "}
            <span className="text-[#af52de] relative inline-block">
              SERVICES
              <PurpleCurvedUnderline />
            </span>
          </h2>

          <p className="text-slate-600 font-montserrat text-sm sm:text-base max-w-3xl mx-auto mt-7 leading-relaxed relative z-10">
            Expert IT Solutions by Valexity:{" "}
            <strong className="text-[#2a0942] font-bold">
              Reliable, Innovative, Scalable Services
            </strong>{" "}
            to{" "}
            <span className="text-[#af52de] font-semibold">
              Drive Your Business Success!
            </span>
          </p>

          {/* Interactive Domain Filter Pills (matching ValexityHome style) */}
          <div className="inline-flex flex-wrap justify-center items-center gap-1.5 p-1.5 bg-[#faf3fd] rounded-full border border-[#edd5f8] mt-8 shadow-sm relative z-10">
            {[
              { id: "all", label: "All Services" },
              { id: "it-services", label: "IT Services" },
              { id: "digital-services", label: "Digital Services" },
              { id: "telecom-services", label: "Telecom Services" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer ${
                  activeFilter === tab.id
                    ? "bg-[#af52de] text-white shadow-md shadow-[#af52de]/30"
                    : "text-slate-600 hover:text-[#af52de] hover:bg-white/80"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 3. STACKED DOMAIN SHOWCASE SECTIONS (IT / DIGITAL / TELECOM) */}
      {/* ========================================================= */}
      <div className="space-y-20 sm:space-y-24 pb-20">
        {visibleDomains.map((domain, domainIdx) => {
          const isExpanded = !!expandedDomains[domain.id];
          const isMediaLeft = domain.layout === "media-left";

          return (
            <section
              key={domain.id}
              id={domain.id}
              className={`scroll-mt-24 px-6 md:px-12 lg:px-20 relative ${
                domainIdx % 2 === 1 ? "py-14 bg-[#faf3fd]/45 border-y border-[#edd5f8]/60" : "py-2"
              }`}
            >
              {domainIdx === 1 && (
                <PurpleBackgroundRings top="8%" left="84%" opacity={0.05} />
              )}

              <div className="max-w-7xl mx-auto relative z-10">
                {/* --------------------------------------------------- */}
                {/* TOP ALTERNATING BENTO SHOWCASE ROW (12-Col Grid)    */}
                {/* --------------------------------------------------- */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-10">
                  {/* BENTO PHOTO COLLAGE (7 Cols) */}
                  <div
                    className={`lg:col-span-7 grid grid-cols-12 gap-3.5 min-h-[250px] sm:min-h-[290px] ${
                      isMediaLeft ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    {/* Main Showcase Photo Card with Bold Display Text */}
                    <div className="col-span-8 relative rounded-3xl overflow-hidden shadow-xl border border-[#edd5f8] group bg-[#170425]">
                      <img
                        src={domain.mainImage}
                        alt={domain.title}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 opacity-90"
                      />
                      {/* Valexity Gradient Scrim */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-[#170425]/90 via-[#2a0942]/45 to-[#af52de]/25" />

                      {/* Overlaid Typography matching Original Showcase */}
                      <div className="relative z-10 h-full p-6 sm:p-8 flex flex-col justify-between">
                        <span className="self-start inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-white bg-white/15 backdrop-blur-md px-3 py-1 rounded-full border border-white/25">
                          <Sparkles className="w-3 h-3 text-[#d978fc]" />
                          {domain.domainBadge}
                        </span>

                        <div>
                          <h3 className="text-3xl sm:text-4xl md:text-[42px] font-black font-montserrat text-white uppercase leading-[1.04] tracking-tight drop-shadow-lg">
                            {domain.bannerTitleLine1}
                            <br />
                            <span className="text-[#e9d5ff]">{domain.bannerTitleLine2}</span>
                          </h3>
                        </div>
                      </div>
                    </div>

                    {/* Right-Side Stacked Accent Photo Tiles (4 Cols) */}
                    <div className="col-span-4 flex flex-col gap-3.5">
                      <div className="flex-1 relative rounded-2xl overflow-hidden shadow-md border border-[#edd5f8] group bg-[#170425]">
                        <img
                          src={domain.sideImageTop}
                          alt={`${domain.title} infrastructure`}
                          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#2a0942]/65 via-transparent to-[#af52de]/20" />
                      </div>
                      <div className="flex-1 relative rounded-2xl overflow-hidden shadow-md border border-[#edd5f8] group bg-[#170425]">
                        <img
                          src={domain.sideImageBottom}
                          alt={`${domain.title} operations`}
                          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#2a0942]/65 via-transparent to-[#af52de]/20" />
                      </div>
                    </div>
                  </div>

                  {/* PURPLE GRADIENT FEATURE CARD (5 Cols) */}
                  <div
                    className={`lg:col-span-5 rounded-3xl bg-gradient-to-br from-[#af52de] via-[#8529b3] to-[#2a0942] p-7 sm:p-9 text-white shadow-2xl border border-[#af52de]/40 flex flex-col justify-between relative overflow-hidden ${
                      isMediaLeft ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    {/* Concentric Watermark Rings */}
                    <div className="absolute -right-14 -top-14 w-48 h-48 rounded-full border-[16px] border-white/10 pointer-events-none" />
                    <div className="absolute -left-10 -bottom-12 w-36 h-36 rounded-full border-[12px] border-white/5 pointer-events-none" />

                    <div className="relative z-10 space-y-4">
                      <span className="inline-block text-[10px] font-extrabold uppercase tracking-widest text-purple-100 bg-white/15 px-3 py-1 rounded-full border border-white/20">
                        Valexity Core Pillar
                      </span>

                      <h3 className="text-2xl sm:text-3xl font-extrabold font-montserrat tracking-tight">
                        {domain.title}
                      </h3>

                      <p className="text-purple-100/95 text-sm sm:text-[15px] font-montserrat leading-relaxed">
                        {domain.summary}
                      </p>
                    </div>

                    <div className="relative z-10 pt-8 flex flex-wrap items-center justify-between gap-4">
                      <Link
                        to={`/${domain.id}`}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#7e22ce] hover:bg-[#faf3fd] font-bold text-xs sm:text-sm shadow-lg transition-all duration-300 group"
                      >
                        <span>Learn More</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </Link>

                      <span className="text-xs font-semibold text-purple-200/80 flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-[#d978fc]" />
                        24/7 SLA Backed
                      </span>
                    </div>
                  </div>
                </div>

                {/* --------------------------------------------------- */}
                {/* 3 PRIMARY SUB-SERVICE CARDS ROW                     */}
                {/* --------------------------------------------------- */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {domain.primaryServices.map((service) => {
                    const ServiceIcon = service.icon;
                    return (
                      <div
                        key={service.title}
                        className="group bg-white rounded-3xl p-6 sm:p-7 border border-[#edd5f8] shadow-[0_10px_35px_-12px_rgba(175,82,222,0.14)] hover:border-[#af52de] hover:shadow-[0_20px_45px_-10px_rgba(175,82,222,0.26)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
                      >
                        <div>
                          {/* Header Icon & Tag */}
                          <div className="flex items-center justify-between gap-3 mb-5">
                            <div className="w-11 h-11 rounded-2xl bg-[#faf5ff] border border-purple-200/80 text-[#af52de] group-hover:bg-[#af52de] group-hover:text-white group-hover:border-[#af52de] flex items-center justify-center transition-colors duration-300 shadow-xs">
                              <ServiceIcon className="w-5 h-5" />
                            </div>
                            <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#af52de] bg-[#faf3fd] border border-[#edd5f8] px-3 py-1 rounded-full">
                              {service.tag}
                            </span>
                          </div>

                          {/* Title */}
                          <h4 className="text-xl font-extrabold font-montserrat text-slate-900 mb-3 group-hover:text-[#7e22ce] transition-colors">
                            {service.title}
                          </h4>

                          {/* Original Description */}
                          <p className="text-slate-600 text-xs sm:text-[13.5px] font-montserrat leading-relaxed">
                            {service.desc}
                          </p>
                        </div>

                        {/* Learn More Link */}
                        <div className="mt-6 pt-4 border-t border-purple-50">
                          <Link
                            to={service.route || "/contact"}
                            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#af52de] hover:text-[#7e22ce] transition-colors group/link"
                          >
                            <span>Learn More</span>
                            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-1.5" />
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* --------------------------------------------------- */}
                {/* EXPANDABLE EXTRA SERVICES ROW (When "More" Clicked) */}
                {/* --------------------------------------------------- */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0, marginTop: 0 }}
                      animate={{ opacity: 1, height: "auto", marginTop: 24 }}
                      exit={{ opacity: 0, height: 0, marginTop: 0 }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-1 pb-2">
                        {domain.extraServices.map((extra) => {
                          const ExtraIcon = extra.icon;
                          return (
                            <div
                              key={extra.title}
                              className="group bg-gradient-to-b from-white to-[#faf3fd]/50 rounded-3xl p-6 sm:p-7 border border-[#edd5f8] shadow-[0_10px_30px_-12px_rgba(175,82,222,0.14)] hover:border-[#af52de] hover:shadow-[0_18px_40px_-10px_rgba(175,82,222,0.24)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                            >
                              <div>
                                <div className="flex items-center justify-between gap-3 mb-5">
                                  <div className="w-11 h-11 rounded-2xl bg-[#faf5ff] border border-purple-200/80 text-[#af52de] group-hover:bg-[#af52de] group-hover:text-white flex items-center justify-center transition-colors duration-300 shadow-xs">
                                    <ExtraIcon className="w-5 h-5" />
                                  </div>
                                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#af52de] bg-white border border-[#edd5f8] px-3 py-1 rounded-full">
                                    {extra.tag}
                                  </span>
                                </div>

                                <h4 className="text-xl font-extrabold font-montserrat text-slate-900 mb-3 group-hover:text-[#7e22ce] transition-colors">
                                  {extra.title}
                                </h4>

                                <p className="text-slate-600 text-xs sm:text-[13.5px] font-montserrat leading-relaxed">
                                  {extra.desc}
                                </p>
                              </div>

                              <div className="mt-6 pt-4 border-t border-purple-100/70">
                                <Link
                                  to={extra.route || "/contact"}
                                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#af52de] hover:text-[#7e22ce] transition-colors group/link"
                                >
                                  <span>Learn More</span>
                                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-1.5" />
                                </Link>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* --------------------------------------------------- */}
                {/* CENTERED "MORE" PILL BUTTON (From Original Design)  */}
                {/* --------------------------------------------------- */}
                <div className="mt-8 flex justify-center">
                  <button
                    onClick={() => toggleExpand(domain.id)}
                    className="inline-flex items-center gap-2.5 px-7 py-2.5 rounded-full bg-white border-2 border-[#edd5f8] hover:border-[#af52de] text-slate-700 hover:text-[#af52de] font-bold text-xs sm:text-sm shadow-sm hover:shadow-md hover:shadow-[#af52de]/15 transition-all duration-300 cursor-pointer group"
                  >
                    <span>{isExpanded ? "Show Less" : "More"}</span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-[#af52de]" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#af52de] transition-transform duration-300 group-hover:translate-y-0.5" />
                    )}
                  </button>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* ========================================================= */}
      {/* 4. BOTTOM CTA BANNER (Matching Current Theme)             */}
      {/* ========================================================= */}
      <section className="pb-20 px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#170425] via-[#2a0942] to-[#7e22ce] p-8 sm:p-12 md:p-14 text-white shadow-2xl border border-[#af52de]/30 flex flex-col md:flex-row items-center justify-between gap-8">
            {/* Decorative Ambient Glows */}
            <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#af52de]/25 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-16 w-64 h-64 rounded-full bg-[#d978fc]/15 blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-2xl text-center md:text-left space-y-3">
              <span className="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-[#d978fc] bg-white/10 px-3.5 py-1 rounded-full border border-white/15">
                <span className="w-2 h-2 rounded-full bg-[#d978fc]" />
                24/7 Expert Consultation
              </span>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-montserrat leading-tight">
                Get in touch for a quote or speak to one of our technology consultants
              </h3>
              <p className="text-purple-100/85 text-sm sm:text-base font-montserrat">
                Whether you need full Managed IT, proactive Cybersecurity, custom Web Development, or multi-site Telecom failover, we tailor every stack to your business.
              </p>
            </div>

            <div className="relative z-10 flex flex-wrap items-center justify-center gap-4 shrink-0">
              <Link
                to="/contact"
                className="px-7 py-3.5 rounded-full bg-[#af52de] hover:bg-[#9a35cc] text-white font-bold text-sm shadow-lg shadow-[#af52de]/40 transition-all flex items-center gap-2 group"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href="tel:+13123004207"
                className="px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold text-sm backdrop-blur-md transition-all"
              >
                (312) 300-4207
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
