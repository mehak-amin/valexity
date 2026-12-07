import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import HeroGlobeVisual from "../components/HeroGlobeVisual";
import {
  MapPin,
  ArrowRight,
  Building2,
  Users,
  Zap,
  ShieldCheck,
  Headphones,
  PhoneCall,
  CheckCircle2,
  X,
} from "lucide-react";

const regionalOffices = [
  {
    id: "california",
    state: "California",
    region: "West Coast Operations",
    hub: "San Francisco & Los Angeles Metro",
    phone: "(312) 300-4207",
    hours: "Mon–Fri 8:00 AM – 6:00 PM PT • 24/7 NOC",
    image:
      "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=900&q=85",
    summary:
      "Supporting fast-scaling tech enterprises, healthcare clinics, and multi-site commercial offices across Northern and Southern California with rapid cloud and security engineering.",
    services: ["Managed IT & 24/7 SOC", "Cloud Migration", "VoIP & Fiber Connectivity"],
    mapPos: { x: 112, y: 175 },
  },
  {
    id: "florida",
    state: "Florida",
    region: "Southeast Regional Hub",
    hub: "Miami, Tampa & Orlando Corridor",
    phone: "(312) 300-4207",
    hours: "Mon–Fri 8:00 AM – 6:00 PM ET • 24/7 NOC",
    image:
      "https://images.unsplash.com/photo-1514214246283-d427a95c5d2f?auto=format&fit=crop&w=900&q=85",
    summary:
      "Delivering storm-resilient disaster recovery, multi-carrier cellular/5G failover, and responsive onsite infrastructure support across Florida's growing business corridors.",
    services: ["Backup & Business Continuity", "5G & Fiber Redundancy", "Co-Managed IT"],
    mapPos: { x: 358, y: 242 },
  },
  {
    id: "illinois",
    state: "Illinois",
    region: "National Headquarters",
    hub: "3855 County Farm Rd, Hanover Park, IL 60133",
    isHQ: true,
    phone: "(312) 300-4207",
    hours: "Mon–Fri 8:00 AM – 6:00 PM CT • 24/7 NOC",
    image:
      "https://images.unsplash.com/photo-1494522855154-9297ac14b55f?auto=format&fit=crop&w=900&q=85",
    summary:
      "Home to Valexity Technologies' primary Security Operations Center, engineering dispatch, and executive leadership serving Chicagoland and enterprises nationwide.",
    services: ["Chicagoland Onsite Dispatch", "24/7 Help Desk & SOC", "Full-Stack Web & Telecom"],
    mapPos: { x: 288, y: 148 },
  },
  {
    id: "indiana",
    state: "Indiana",
    region: "Midwest Operations",
    hub: "Indianapolis & Northern Indiana",
    phone: "(312) 300-4207",
    hours: "Mon–Fri 8:00 AM – 6:00 PM ET • 24/7 NOC",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Indianapolis-1872528_(cropped).jpg?width=900",
    fallback:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=85",
    summary:
      "Partnering with manufacturing facilities, logistics hubs, and regional healthcare providers throughout Indiana for secure OT/IT networking and procurement.",
    services: ["Network & Firewall Security", "IT Procurement & Print", "Proactive Patching"],
    mapPos: { x: 314, y: 162 },
  },
  {
    id: "minnesota",
    state: "Minnesota",
    region: "Upper Midwest Hub",
    hub: "Minneapolis–Saint Paul Metro",
    phone: "(312) 300-4207",
    hours: "Mon–Fri 8:00 AM – 6:00 PM CT • 24/7 NOC",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Minneapolis-MN-stone-arch-bridge.jpg?width=900",
    fallback:
      "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=900&q=85",
    summary:
      "Empowering Twin Cities financial firms, professional practices, and distributed teams with Microsoft 365 modernization, compliance audits, and unified VoIP telephony.",
    services: ["Risk & Compliance Audits", "Microsoft 365 & Cloud", "Hosted VoIP Systems"],
    mapPos: { x: 248, y: 112 },
  },
  {
    id: "texas",
    state: "Texas",
    region: "South Central Hub",
    hub: "Dallas–Fort Worth, Austin & Houston",
    phone: "(312) 300-4207",
    hours: "Mon–Fri 8:00 AM – 6:00 PM CT • 24/7 NOC",
    image:
      "https://images.unsplash.com/photo-1545194445-dddb8f4487c6?auto=format&fit=crop&w=900&q=85",
    summary:
      "Supporting multi-campus Texas enterprises with high-capacity fiber broadband, custom web development, API integrations, and co-managed IT engineering.",
    services: ["Enterprise Broadband & SD-WAN", "Web Dev & APIs", "Cybersecurity Defense"],
    mapPos: { x: 235, y: 222 },
  },
];

// Curved Underline in #af52de
const PurpleCurvedUnderline = ({ className = "" }) => (
  <svg
    className={`absolute left-0 bottom-[-10px] sm:bottom-[-13px] w-full h-[12px] sm:h-[16px] overflow-visible pointer-events-none ${className}`}
    viewBox="0 0 250 60"
    preserveAspectRatio="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <linearGradient id="valexityAf52deCurveLoc" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#7e22ce" />
        <stop offset="50%" stopColor="#af52de" />
        <stop offset="100%" stopColor="#d978fc" />
      </linearGradient>
    </defs>
    <path
      d="M0,50 Q125,0 250,50"
      stroke="url(#valexityAf52deCurveLoc)"
      strokeWidth="14"
      fill="transparent"
      strokeLinecap="round"
    />
  </svg>
);

export default function ValexityLocations() {
  const [selectedOfficeId, setSelectedOfficeId] = useState("illinois");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const selectedOffice =
    regionalOffices.find((o) => o.id === selectedOfficeId) || regionalOffices[2];

  const scrollToGrid = () => {
    const el = document.getElementById("locations-grid");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 font-montserrat selection:bg-[#af52de] selection:text-white overflow-x-hidden">
      <Navbar />

      {/* ========================================================= */}
      {/* 1. SPLIT HERO SECTION WITH ILLUMINATED DOTTED 3D GLOBE    */}
      {/* ========================================================= */}
      <section className="relative px-6 md:px-12 lg:px-20 overflow-hidden bg-gradient-to-br from-[#fcfaff] via-white to-[#f6ebfc]/85 border-b border-[#edd5f8]/80">
        {/* Background Soft Ambient Glow */}
        <div
          className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#af52de]/10 blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        {/* Sweeping Bottom Dotted Particle Wave Mesh */}
        <svg
          className="absolute bottom-0 left-0 right-0 w-full h-[180px] sm:h-[230px] pointer-events-none z-10 opacity-45"
          viewBox="0 0 1440 240"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path
              key={i}
              d={`M -40 ${160 + i * 10} Q 360 ${95 + i * 12}, 720 ${168 + i * 8} T 1480 ${85 + i * 11}`}
              stroke={i % 2 === 0 ? "#af52de" : "#c084fc"}
              strokeWidth="1.6"
              strokeDasharray="2 7"
              strokeLinecap="round"
            />
          ))}
          {[0, 1, 2, 3].map((j) => (
            <path
              key={`w2-${j}`}
              d={`M -40 ${205 - j * 8} Q 420 ${235 - j * 10}, 860 ${145 + j * 10} T 1480 ${45 + j * 14}`}
              stroke="#9d3ee0"
              strokeWidth="1.4"
              strokeDasharray="1.8 6"
              strokeLinecap="round"
              opacity="0.7"
            />
          ))}
        </svg>

        <div className="max-w-7xl mx-auto pt-10 sm:pt-14 pb-12 sm:pb-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center relative z-20">
          {/* LEFT CONTENT (6 Cols) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="lg:col-span-6 space-y-6 text-center lg:text-left"
          >
            <div className="inline-flex items-center justify-center lg:justify-start gap-3">
              <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.22em] text-slate-800">
                LOCATIONS • NORTH AMERICA NETWORK
              </span>
              <span className="w-12 h-[2px] bg-[#af52de] rounded-full" />
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-black font-montserrat tracking-tight leading-[1.12] text-[#0f172a]">
              Nationwide
              <br />
              Presence,{" "}
              <span className="relative inline-block mt-1">
                <span className="bg-gradient-to-r from-[#7e22ce] via-[#af52de] to-[#9d3ee0] bg-clip-text text-transparent">
                  Local Support
                </span>
                <PurpleCurvedUnderline className="!bottom-[-10px] sm:!bottom-[-13px] !h-[12px] sm:!h-[15px]" />
              </span>
            </h1>

            <p className="text-sm sm:text-base lg:text-[17px] text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium pt-1">
              Offices across key regions in North America, delivering reliable,
              innovative, and responsive IT solutions closer to you.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <button
                type="button"
                onClick={scrollToGrid}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#7e22ce] via-[#9d3ee0] to-[#af52de] hover:from-[#6b21a8] hover:to-[#9a35cc] text-white font-bold text-xs sm:text-sm shadow-lg shadow-[#af52de]/35 transition-all duration-200 cursor-pointer group"
              >
                <span>Explore Our Locations</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full border border-[#af52de]/55 bg-white/85 backdrop-blur-xs hover:bg-[#faf3fd] hover:border-[#af52de] text-slate-800 hover:text-[#7e22ce] font-bold text-xs sm:text-sm transition-all duration-200 shadow-xs"
              >
                Get in Touch
              </Link>
            </div>
          </motion.div>

          {/* RIGHT GLOWING DOTTED 3D NORTH AMERICA GLOBE (6 Cols) */}
          <div className="lg:col-span-6 w-full flex flex-col items-center justify-center lg:justify-end lg:-mr-10 -my-4">
            <HeroGlobeVisual
              selectedOfficeId={selectedOfficeId}
              onSelectOffice={setSelectedOfficeId}
            />
          </div>
        </div>

        {/* BOTTOM 4 STATS / TRUST PILLARS STRIP INSIDE LOCATIONS HERO */}
        <div className="max-w-7xl mx-auto pb-10 relative z-20">
          <div className="pt-8 border-t border-[#edd5f8] grid grid-cols-2 lg:grid-cols-4 gap-6 bg-white/75 backdrop-blur-md rounded-2xl px-4 sm:px-6 py-5 shadow-xs border border-[#edd5f8]/70">
            {[
              { icon: Building2, title: "6", sub: "Regional Offices" },
              { icon: Users, title: "North America", sub: "Coverage" },
              { icon: Zap, title: "Reliable", sub: "IT Services" },
              { icon: ShieldCheck, title: "Committed to", sub: "Client Success" },
            ].map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.sub}
                  className={`flex items-center justify-start gap-3.5 px-1 sm:px-4 ${
                    idx > 0 ? "lg:border-l lg:border-[#edd5f8]/80" : ""
                  }`}
                >
                  <div className="w-11 h-11 rounded-full bg-[#faf3fd] border border-[#edd5f8] text-[#7e22ce] flex items-center justify-center shrink-0 shadow-2xs">
                    <Icon className="w-5 h-5 stroke-[2]" />
                  </div>
                  <div>
                    <p className="text-sm font-black text-slate-900 leading-tight">
                      {stat.title}
                    </p>
                    <p className="text-xs font-medium text-slate-500 mt-0.5">
                      {stat.sub}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 2. OUR LOCATIONS HEADER & 6-CARD NORTH AMERICA GRID       */}
      {/* ========================================================= */}
      <section
        id="locations-grid"
        className="scroll-mt-20 py-14 sm:py-18 px-6 md:px-12 lg:px-20 bg-gradient-to-b from-[#faf3fd]/65 via-white to-white relative"
      >
        <div className="max-w-7xl mx-auto">
          {/* Section Title matching reference */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto mb-12"
          >
            <div className="flex items-center justify-center gap-3 mb-3">
              <span className="w-10 h-[1.5px] bg-[#af52de]/50 rounded-full" />
              <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#7e22ce]">
                OUR LOCATIONS
              </span>
              <span className="w-10 h-[1.5px] bg-[#af52de]/50 rounded-full" />
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-[42px] font-black font-montserrat text-slate-900 tracking-tight">
              Valexity Across{" "}
              <span className="text-[#af52de] relative inline-block">
                North America
                <PurpleCurvedUnderline />
              </span>
            </h2>

            <p className="text-slate-600 font-montserrat text-sm sm:text-base mt-6 leading-relaxed">
              At Valexity, we provide top-notch IT solutions tailored to meet the
              unique needs of businesses in various sectors. Our commitment to
              excellence ensures that we deliver reliable and innovative services
              across our regional offices.
            </p>
          </motion.div>

          {/* 3x2 REGIONAL PHOTO CARDS GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {regionalOffices.map((office, idx) => {
              const isSelected = selectedOfficeId === office.id;
              return (
                <motion.button
                  key={office.id}
                  type="button"
                  onClick={() => setSelectedOfficeId(office.id)}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: (idx % 3) * 0.08 }}
                  className={`group text-left bg-white rounded-[24px] overflow-hidden border-2 transition-all duration-300 cursor-pointer flex flex-col ${
                    isSelected
                      ? "border-[#af52de] shadow-[0_18px_40px_-10px_rgba(175,82,222,0.3)] -translate-y-1"
                      : "border-[#edd5f8] shadow-[0_8px_24px_-10px_rgba(175,82,222,0.12)] hover:border-[#af52de]/70 hover:shadow-[0_16px_36px_-10px_rgba(175,82,222,0.22)] hover:-translate-y-1"
                  }`}
                >
                  {/* City Skyline Photo */}
                  <div className="relative h-44 sm:h-48 w-full overflow-hidden bg-[#170425]">
                    <img
                      src={office.image}
                      alt={`${office.state} regional office`}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src =
                          office.fallback ||
                          "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=85";
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#170425]/45 via-transparent to-transparent pointer-events-none" />
                    {office.isHQ && (
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#170425]/85 backdrop-blur-md border border-[#d978fc]/40 text-[10px] font-extrabold uppercase tracking-wider text-purple-100">
                        HQ • Hanover Park
                      </span>
                    )}
                  </div>

                  {/* Clean White Footer Strip (Matching Reference Card Bottom Bar) */}
                  <div className="px-5 py-4 flex items-center justify-between gap-3 bg-white">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <MapPin className="w-4 h-4 text-[#af52de] shrink-0 fill-[#af52de]/15" />
                      <span className="text-base font-extrabold text-slate-900 font-montserrat truncate">
                        {office.state}
                      </span>
                    </div>

                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 ${
                        isSelected
                          ? "bg-[#af52de] text-white shadow-sm shadow-[#af52de]/40"
                          : "bg-[#faf3fd] text-[#af52de] group-hover:bg-[#af52de] group-hover:text-white"
                      }`}
                    >
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* INTERACTIVE SELECTED REGIONAL OFFICE DETAIL PANEL */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedOffice.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="mt-8 rounded-[26px] bg-gradient-to-br from-[#faf3fd] via-white to-[#f5e8fc]/70 border border-[#edd5f8] p-6 sm:p-8 shadow-lg"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-2.5 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-[#af52de] text-white">
                      <MapPin className="w-3 h-3" />
                      {selectedOffice.state}
                    </span>
                    <span className="text-xs font-bold text-[#7e22ce]">
                      {selectedOffice.region} • {selectedOffice.hub}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {selectedOffice.summary}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {selectedOffice.services.map((svc) => (
                      <span
                        key={svc}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 bg-white px-3 py-1 rounded-full border border-[#edd5f8]"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#af52de]" />
                        {svc}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-3 shrink-0">
                  <a
                    href="tel:+13123004207"
                    className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 hover:text-[#af52de] transition-colors"
                  >
                    <PhoneCall className="w-4 h-4 text-[#af52de]" />
                    <span>{selectedOffice.phone}</span>
                  </a>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#9d3ee0] via-[#af52de] to-[#7e22ce] hover:from-[#8b2fd6] hover:to-[#6b21a8] text-white font-bold text-xs shadow-md shadow-[#af52de]/25 transition-all group"
                  >
                    <span>Connect With {selectedOffice.state} Team</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* ========================================================= */}
          {/* 3. BOTTOM ROUNDED DARK PURPLE CTA BANNER                  */}
          {/* ========================================================= */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="mt-12 mb-6 relative rounded-[24px] overflow-hidden bg-gradient-to-r from-[#170425] via-[#3b0764] to-[#6b21a8] px-6 sm:px-10 py-6 sm:py-7 text-white shadow-2xl border border-[#af52de]/35 flex flex-col sm:flex-row items-center justify-between gap-6"
          >
            {/* Subtle Flowing Wave Lines in #d978fc */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none opacity-20"
              viewBox="0 0 1200 180"
              preserveAspectRatio="none"
              fill="none"
            >
              <path
                d="M 280,180 C 480,40 720,160 980,20"
                stroke="#d978fc"
                strokeWidth="2"
              />
              <path
                d="M 320,190 C 540,65 760,175 1060,40"
                stroke="#af52de"
                strokeWidth="1.5"
              />
            </svg>

            <div className="relative z-10 flex items-center gap-5 text-center sm:text-left">
              <div className="hidden sm:flex w-12 h-12 rounded-2xl bg-white/10 border border-white/20 items-center justify-center shrink-0">
                <Headphones className="w-6 h-6 text-[#e9d5ff]" />
              </div>
              <div className="hidden sm:block w-[1px] h-10 bg-white/20 shrink-0" />
              <div>
                <p className="text-sm sm:text-base font-medium text-purple-100/95">
                  Need Support or Want to
                </p>
                <p className="text-lg sm:text-2xl font-extrabold text-[#e9d5ff] tracking-tight leading-snug">
                  Connect with a Local Office?
                </p>
              </div>
            </div>

            <Link
              to="/contact"
              className="relative z-10 inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white text-[#7e22ce] hover:bg-[#faf3fd] font-bold text-xs sm:text-sm shadow-lg transition-all duration-200 shrink-0 group"
            >
              <span>Get in Touch</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
