import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle2,
  Monitor,
  ShoppingCart,
  Wifi,
  ArrowRight,
} from "lucide-react";

export default function IsometricServicePillars() {
  const [hoveredCard, setHoveredCard] = useState(null);

  const cards = [
    {
      id: "it-services",
      title: "IT Services",
      subtitle:
        "Professional IT services enhancing efficiency, optimizing systems, and ensuring seamless 24/7 support.",
      route: "/it-services",
      buttonText: "More IT Services",
      icon: Monitor,
      items: [
        "Cyber Security (Together)",
        "Managed Services (We create)",
        "Cloud Services (Brands)",
        "Print Services",
        "IT Procurement",
        "CO-Managed IT Services",
      ],
      // 3D Angled Laptop with Analytics UI (Valexity Purple)
      renderVisual: (isDark) => (
        <div className="relative w-36 sm:w-40 h-24 pointer-events-none -mr-1">
          {/* Fluid Curved Background Swoosh */}
          <div
            className={`absolute right-0 top-0 w-32 h-22 rounded-bl-[50px] transition-all duration-500 pointer-events-none ${isDark
                ? "bg-gradient-to-bl from-[#af52de]/30 via-[#7e22ce]/20 to-transparent"
                : "bg-gradient-to-bl from-[#edd5f8]/70 via-[#faf3fd]/80 to-transparent"
              }`}
          />

          {/* 3D Laptop */}
          <div className="absolute right-0 top-0.5 w-36 h-24 pointer-events-none transform -rotate-1 hover:rotate-0 transition-transform duration-500">
            {/* Screen Lid */}
            <div className="relative w-32 h-19 bg-[#0f0419] rounded-t-md rounded-b-xs p-1 shadow-lg border border-purple-900/60 ml-auto transform rotate-[-3deg]">
              <div className="w-full h-full bg-gradient-to-br from-[#170425] via-[#2a0942] to-[#4c1d95] rounded-xs p-1 overflow-hidden flex flex-col justify-between">
                <div className="flex items-center justify-between border-b border-purple-400/20 pb-0.5">
                  <div className="flex gap-0.5">
                    <div className="w-1 h-1 rounded-full bg-rose-400" />
                    <div className="w-1 h-1 rounded-full bg-amber-400" />
                    <div className="w-1 h-1 rounded-full bg-emerald-400" />
                  </div>
                  <span className="text-[6px] text-[#d978fc] font-mono font-bold">VALEXITY</span>
                </div>
                <div className="grid grid-cols-2 gap-0.5 my-0.5">
                  <div className="bg-white/10 rounded px-1 py-0.5">
                    <div className="w-3.5 h-0.5 bg-[#d978fc] rounded-full mb-0.5" />
                    <div className="text-[6.5px] font-bold text-white">99.9%</div>
                  </div>
                  <div className="bg-white/10 rounded px-1 py-0.5">
                    <div className="w-3.5 h-0.5 bg-cyan-300 rounded-full mb-0.5" />
                    <div className="text-[6.5px] font-bold text-white">2.4TB</div>
                  </div>
                </div>
                <div className="flex items-end gap-1 h-3 border-t border-purple-400/20 pt-0.5">
                  <div className="w-1.5 h-1.5 bg-[#af52de] rounded-t-xs" />
                  <div className="w-1.5 h-2.5 bg-[#d978fc] rounded-t-xs" />
                  <div className="w-1.5 h-1 bg-purple-400 rounded-t-xs" />
                  <div className="w-1.5 h-2.8 bg-cyan-400 rounded-t-xs" />
                  <div className="w-1.5 h-2 bg-white/80 rounded-t-xs" />
                  <div className="w-1.5 h-3 bg-[#af52de] rounded-t-xs" />
                </div>
              </div>
            </div>
            {/* Keyboard Deck */}
            <div className="w-35 h-2.5 bg-gradient-to-b from-[#cbd5e1] via-[#94a3b8] to-[#475569] rounded-b-md shadow-md border-t border-purple-200 ml-auto transform -rotate-3 -translate-y-0.5 flex items-center justify-center">
              <div className="w-6 h-0.5 bg-slate-400 rounded-full" />
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "digital-services",
      title: "Digital & E-Commerce",
      subtitle:
        "Brand-defining web apps, e-commerce stores, API integrations, and digital platforms built for conversions.",
      route: "/digital-services",
      buttonText: "More Digital Services",
      icon: ShoppingCart,
      items: [
        "Website Design (Together)",
        "E-Commerce Stores & Payment Gateways",
        "Api Integration (We create)",
        "Website Development (Brands)",
        "Custom Web Applications",
        "Responsive UI/UX Layouts",
      ],
      // 3D Smartphone on White Podium with Striped Canopy
      renderVisual: (isDark) => (
        <div className="relative w-32 sm:w-36 h-24 pointer-events-none -mr-1">
          {/* Circular White Podium */}
          <div className="absolute bottom-1 right-2 w-22 h-5 rounded-[50%] bg-gradient-to-b from-white to-[#cbd5e1] shadow-md border border-white/80" />
          <div className="absolute bottom-2.5 right-2 w-22 h-3.5 rounded-[50%] bg-gradient-to-b from-[#faf5ff] to-white" />

          {/* Smartphone Standing Vertically */}
          <div className="absolute bottom-3 right-4 w-14 h-19 bg-slate-950 rounded-lg p-0.5 border-1.5 border-[#d978fc] shadow-lg">
            <div className="w-full h-full bg-gradient-to-b from-[#faf5ff] to-white rounded-md flex flex-col items-center justify-center p-0.5 relative overflow-hidden">
              {/* Purple & White Striped Canopy Awning */}
              <div className="absolute top-0 inset-x-0 h-3 bg-[#af52de] flex overflow-hidden shadow-xs">
                <div className="w-1/4 h-full bg-[#af52de]" />
                <div className="w-1/4 h-full bg-white" />
                <div className="w-1/4 h-full bg-[#af52de]" />
                <div className="w-1/4 h-full bg-white" />
              </div>
              <div className="w-5 h-5 rounded-full bg-[#faf5ff] border border-purple-200 flex items-center justify-center text-[#af52de] mt-2 shadow-xs">
                <ShoppingCart className="w-2.5 h-2.5" />
              </div>
              <div className="w-5 h-0.5 bg-[#af52de] rounded-full mt-0.5" />
            </div>
          </div>

          {/* 3D Purple Shopping Gift Bag */}
          <div className="absolute bottom-2 left-2 w-7 h-8 bg-gradient-to-b from-[#af52de] to-[#7e22ce] rounded-sm shadow-md border border-purple-300 flex flex-col items-center justify-center transform -rotate-6">
            <div className="w-3 h-2 rounded-t-full border-1.5 border-white/80 -mt-2" />
            <div className="w-2 h-0.5 bg-white/40 rounded-full mt-0.5" />
          </div>

          {/* Floating Dark Credit Card with Gold Chip */}
          <div className="absolute bottom-0 right-[-1px] w-10 h-6.5 bg-gradient-to-br from-[#170425] via-[#2a0942] to-[#0f0419] rounded-xs shadow-md border border-[#af52de]/60 p-0.5 transform rotate-12">
            <div className="w-1.5 h-1 bg-amber-300 rounded-xs mb-0.5" />
            <div className="w-5 h-0.5 bg-white/60 rounded-full" />
          </div>
        </div>
      ),
    },
    {
      id: "telecom-services",
      title: "Telecom Services",
      subtitle:
        "Reliable telecom services ensuring connectivity, enhancing communication, and powering resilient networks.",
      route: "/telecom-services",
      buttonText: "More Telecom Services",
      icon: Wifi,
      items: [
        "VIOP (Together)",
        "Broadband (We create)",
        "Cellular/5G (Brands)",
        "Dedicated Fiber Networks",
        "Unified Cloud Telephony",
        "Multi-Carrier Failover",
      ],
      // 3D Cellular Lattice Tower with Radio Waves
      renderVisual: (isDark) => (
        <div className="relative w-36 sm:w-40 h-24 pointer-events-none -mr-1">
          {/* Sky / Cloud Backdrop Swoosh */}
          <div
            className={`absolute right-0 top-0 w-32 h-22 rounded-bl-[50px] transition-all duration-500 pointer-events-none ${isDark
                ? "bg-gradient-to-bl from-[#af52de]/30 via-[#7e22ce]/20 to-transparent"
                : "bg-gradient-to-bl from-[#e0f2fe]/60 via-[#f3e8ff]/50 to-transparent"
              }`}
          />

          {/* Glowing Purple Radio Wave Arcs */}
          <div className="absolute top-1 right-10 w-14 h-7 pointer-events-none flex items-center justify-center">
            <div className="absolute w-6 h-6 rounded-full border-1.5 border-[#d978fc] border-t-transparent border-b-transparent animate-ping [animation-duration:2.5s]" />
            <div className="absolute w-10 h-10 rounded-full border-1.5 border-[#af52de]/80 border-t-transparent border-b-transparent" />
            <div className="absolute w-14 h-14 rounded-full border-1.5 border-[#af52de]/50 border-t-transparent border-b-transparent" />
          </div>

          {/* Cellular Tower SVG */}
          <div className="absolute right-2 top-1 w-20 h-24 flex items-center justify-center">
            <svg viewBox="0 0 100 130" className="w-18 h-22 drop-shadow-sm" fill="none">
              <line x1="50" y1="5" x2="50" y2="30" stroke="#7e22ce" strokeWidth="3" strokeLinecap="round" />
              <circle cx="50" cy="5" r="3" fill="#af52de" className="animate-pulse" />
              <line x1="32" y1="20" x2="68" y2="20" stroke="#581c87" strokeWidth="2.5" />
              <line x1="38" y1="30" x2="62" y2="30" stroke="#581c87" strokeWidth="2.5" />
              <rect x="30" y="16" width="3" height="7" rx="1" fill="#7e22ce" />
              <rect x="66" y="16" width="3" height="7" rx="1" fill="#7e22ce" />
              <rect x="36" y="26" width="3" height="6" rx="1" fill="#7e22ce" />
              <rect x="60" y="26" width="3" height="6" rx="1" fill="#7e22ce" />

              <line x1="42" y1="30" x2="24" y2="125" stroke="#334155" strokeWidth="2.5" />
              <line x1="58" y1="30" x2="76" y2="125" stroke="#334155" strokeWidth="2.5" />
              <line x1="50" y1="30" x2="50" y2="125" stroke="#475569" strokeWidth="1.5" />

              <line x1="41" y1="40" x2="59" y2="55" stroke="#64748b" strokeWidth="1.2" />
              <line x1="59" y1="40" x2="41" y2="55" stroke="#64748b" strokeWidth="1.2" />
              <line x1="39" y1="40" x2="61" y2="40" stroke="#475569" strokeWidth="1.5" />

              <line x1="38" y1="60" x2="62" y2="80" stroke="#64748b" strokeWidth="1.2" />
              <line x1="62" y1="60" x2="38" y2="80" stroke="#64748b" strokeWidth="1.2" />
              <line x1="35" y1="60" x2="65" y2="60" stroke="#475569" strokeWidth="1.5" />

              <circle cx="34" cy="50" r="4" fill="#f8fafc" stroke="#7e22ce" strokeWidth="1.5" />
              <circle cx="64" cy="70" r="5" fill="#f8fafc" stroke="#7e22ce" strokeWidth="1.5" />
            </svg>
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="relative w-full mx-auto py-6 px-4 sm:px-6">
      {/* 3 Compact Cards Side-by-Side (Smooth Gapless Hover & Curved Upper White Wave) */}
      <div
        onMouseLeave={() => setHoveredCard(null)}
        className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 items-stretch relative"
      >
        {cards.map((card) => {
          // Theme Header active when hovered OR by default on center card
          const isThemeHeader = hoveredCard
            ? hoveredCard === card.id
            : card.id === "digital-services";

          const IconComp = card.icon;

          return (
            <div
              key={card.id}
              onMouseEnter={() => setHoveredCard(card.id)}
              className={`relative rounded-[28px] border-2 transition-[transform,border-color,box-shadow] duration-300 ease-out flex flex-col justify-between overflow-hidden bg-white ${
                isThemeHeader
                  ? "border-[#af52de] shadow-[0_20px_45px_-10px_rgba(175,82,222,0.34)] -translate-y-1.5"
                  : "border-slate-200/90 shadow-sm translate-y-0"
              }`}
            >
              {/* ========================================================= */}
              {/* TOP HEADER SECTION (Smooth Crossfading Theme Layer)       */}
              {/* ========================================================= */}
              <div className="relative p-5 pb-7 overflow-hidden">
                {/* Smooth crossfading dark purple gradient overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br from-[#170425] via-[#2a0942] to-[#4c1d95] transition-opacity duration-300 ease-out pointer-events-none ${
                    isThemeHeader ? "opacity-100" : "opacity-0"
                  }`}
                />
                {/* Ambient glow highlight */}
                <div
                  className={`absolute top-0 right-0 w-36 h-36 bg-[#af52de]/25 rounded-full blur-2xl transition-opacity duration-300 pointer-events-none ${
                    isThemeHeader ? "opacity-100" : "opacity-0"
                  }`}
                />

                {/* Top Row: Icon Badge + 3D Graphic */}
                <div className="flex items-start justify-between relative z-10 mb-2">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shadow-xs shrink-0 transition-colors duration-200 ${
                      isThemeHeader
                        ? "bg-white/15 backdrop-blur-md border border-white/25 text-white"
                        : "bg-[#faf5ff] border border-purple-200/80 text-[#af52de]"
                    }`}
                  >
                    <IconComp className="w-4 h-4 stroke-[2.2]" />
                  </div>

                  {/* 3D Illustrated Graphic */}
                  {card.renderVisual(isThemeHeader)}
                </div>

                {/* Title & Description */}
                <div className="relative z-10">
                  <h3
                    className={`text-xl sm:text-[23px] font-black font-montserrat tracking-tight leading-tight mb-1.5 transition-colors duration-200 ${
                      isThemeHeader ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {card.title}
                  </h3>
                  <p
                    className={`text-xs sm:text-[13px] font-montserrat leading-relaxed transition-colors duration-200 ${
                      isThemeHeader ? "text-white/85" : "text-slate-600"
                    }`}
                  >
                    {card.subtitle}
                  </p>

                  {/* Horizontal Accent Bar */}
                  <div
                    className={`w-9 h-1 rounded-full mt-2.5 bg-[#af52de] transition-opacity duration-300 ${
                      isThemeHeader ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </div>
              </div>

              {/* ========================================================= */}
              {/* BOTTOM BODY: Fixed Curved Geometry (Zero Height Jump)     */}
              {/* ========================================================= */}
              <div
                className={`flex flex-col justify-between flex-1 bg-white rounded-t-[28px] sm:rounded-t-[32px] p-5 pt-5 -mt-4 relative z-20 transition-shadow duration-300 ${
                  isThemeHeader
                    ? "shadow-[0_-10px_25px_-5px_rgba(23,4,37,0.18)]"
                    : "border-t border-[#faf3fd]"
                }`}
              >
                {/* 6 Capability Checklist Points */}
                <div className="space-y-2.5 mb-5">
                  {card.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2.5 text-xs sm:text-[13px] text-slate-700 font-montserrat font-medium"
                    >
                      <div className="w-4 h-4 rounded-full bg-[#faf5ff] border border-purple-200 text-[#af52de] flex items-center justify-center shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#af52de]" />
                      </div>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Bottom Action Pill Button */}
                <div>
                  <Link
                    to={card.route}
                    className={`relative overflow-hidden w-full py-3 px-5 rounded-full font-montserrat font-bold text-xs sm:text-[13px] tracking-wide flex items-center justify-center gap-2 group transition-colors duration-300 ${
                      isThemeHeader
                        ? "text-white shadow-md shadow-[#af52de]/30 border border-transparent"
                        : "border border-[#af52de] text-[#af52de] bg-transparent hover:bg-[#af52de] hover:text-white"
                    }`}
                  >
                    <span
                      className={`absolute inset-0 bg-gradient-to-r from-[#9d3ee0] via-[#af52de] to-[#7e22ce] transition-opacity duration-300 pointer-events-none ${
                        isThemeHeader ? "opacity-100" : "opacity-0"
                      }`}
                    />
                    <span className="relative z-10">{card.buttonText}</span>
                    <ArrowRight className="relative z-10 w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
