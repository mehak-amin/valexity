import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import AboutValexitySection from "../components/AboutValexitySection";
import {
  Shield,
  Eye,
  HeartHandshake,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Award,
  Users,
  Lightbulb,
  Server,
  Layers,
} from "lucide-react";

// Curved Underline in #af52de (matching ValexityHome, ValexityServices, ValexityContact)
const PurpleCurvedUnderline = ({ className = "" }) => (
  <svg
    className={`absolute left-0 bottom-[-12px] sm:bottom-[-16px] w-full h-[14px] sm:h-[18px] overflow-visible pointer-events-none ${className}`}
    viewBox="0 0 250 60"
    preserveAspectRatio="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <linearGradient id="valexityAf52deCurveAbout" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#7e22ce" />
        <stop offset="50%" stopColor="#af52de" />
        <stop offset="100%" stopColor="#d978fc" />
      </linearGradient>
    </defs>
    <path
      d="M0,50 Q125,0 250,50"
      stroke="url(#valexityAf52deCurveAbout)"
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

const coreValuePillars = [
  {
    id: "experience",
    tag: "PILLAR 01 • PROVEN EXPERTISE",
    title: "Experience",
    icon: Award,
    featured: false,
    subtitle:
      "Leveraging our collective technical experience across cybersecurity, cloud, and telecom to deliver exceptional enterprise results.",
    bullets: [
      "Senior MSSP & Network Architects",
      "Cross-Industry Compliance Knowledge",
      "Battle-Tested Incident Response",
    ],
  },
  {
    id: "partnership",
    tag: "PILLAR 02 • TRUSTED ALIGNMENT",
    title: "Partnership",
    icon: HeartHandshake,
    featured: true,
    subtitle:
      "Building lasting relationships founded on transparency and trust—fostering true partnerships that drive mutual long-term growth.",
    bullets: [
      "Dedicated Strategic IT Roadmaps",
      "Transparent Proactive Communication",
      "Seamless Hybrid & Co-Managed Alignment",
    ],
  },
  {
    id: "innovation",
    tag: "PILLAR 03 • FUTURE-READY TECH",
    title: "Innovation",
    icon: Lightbulb,
    featured: false,
    subtitle:
      "Embracing automation, digitalization, and modern security architecture to continuously exceed expectations as technology evolves.",
    bullets: [
      "Proactive Automation & Monitoring",
      "Modern Cloud, AI & 5G Integration",
      "Cost-Smart Infrastructure Scaling",
    ],
  },
];

const floatingOrbsData = [
  { id: "cybersecurity", label: "Cybersecurity", size: 118, vx: 0.75, vy: 0.55 },
  { id: "managed-it", label: "Managed IT", size: 128, vx: -0.65, vy: 0.7 },
  { id: "cloud-5g", label: "Cloud & 5G", size: 114, vx: 0.6, vy: -0.75 },
  { id: "future-ready", label: "Future Ready Growth", size: 136, vx: -0.7, vy: -0.5 },
];

/**
 * Interactive Wandering Spheres Showcase ("We Build Resilience / Not Just Systems")
 * Features 4 glossy purple spheres drifting and gently colliding in 2D physics space.
 */
function FloatingAboutOrbsSection() {
  const stageRef = useRef(null);
  const orbRefs = useRef([]);
  const hoveredIdxRef = useRef(null);
  const [hoveredIdx, setHoveredIdx] = useState(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    let animId = null;
    const isSmall = stage.clientWidth < 420;
    const scaleFactor = isSmall ? 0.8 : 1;

    // Initialize positions neatly distributed inside stage bounds
    const w = stage.clientWidth || 520;
    const h = stage.clientHeight || 360;

    const bodies = floatingOrbsData.map((item, idx) => {
      const diameter = Math.round(item.size * scaleFactor);
      const radius = diameter / 2;
      const startSpots = [
        { x: w * 0.22, y: h * 0.25 },
        { x: w * 0.72, y: h * 0.35 },
        { x: w * 0.35, y: h * 0.72 },
        { x: w * 0.68, y: h * 0.75 },
      ];
      return {
        x: Math.min(Math.max(startSpots[idx].x, radius + 8), w - radius - 8),
        y: Math.min(Math.max(startSpots[idx].y, radius + 8), h - radius - 8),
        vx: item.vx,
        vy: item.vy,
        r: radius,
        d: diameter,
      };
    });

    const step = () => {
      if (!stageRef.current) return;
      const curW = stageRef.current.clientWidth || 520;
      const curH = stageRef.current.clientHeight || 360;

      // Update positions & wall bounce
      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        if (hoveredIdxRef.current !== i) {
          b.x += b.vx;
          b.y += b.vy;
        }

        if (b.x - b.r < 4) {
          b.x = b.r + 4;
          b.vx = Math.abs(b.vx);
        } else if (b.x + b.r > curW - 4) {
          b.x = curW - b.r - 4;
          b.vx = -Math.abs(b.vx);
        }

        if (b.y - b.r < 4) {
          b.y = b.r + 4;
          b.vy = Math.abs(b.vy);
        } else if (b.y + b.r > curH - 4) {
          b.y = curH - b.r - 4;
          b.vy = -Math.abs(b.vy);
        }
      }

      // Elastic circle-to-circle collisions so orbs bounce off each other smoothly
      for (let i = 0; i < bodies.length; i++) {
        for (let j = i + 1; j < bodies.length; j++) {
          const a = bodies[i];
          const b = bodies[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy) || 0.01;
          const minDist = a.r + b.r + 6;

          if (dist < minDist) {
            const nx = dx / dist;
            const ny = dy / dist;
            const overlap = (minDist - dist) / 2;

            a.x -= nx * overlap;
            a.y -= ny * overlap;
            b.x += nx * overlap;
            b.y += ny * overlap;

            const dvx = a.vx - b.vx;
            const dvy = a.vy - b.vy;
            const relVel = dvx * nx + dvy * ny;

            if (relVel > 0) {
              a.vx -= relVel * nx;
              a.vy -= relVel * ny;
              b.vx += relVel * nx;
              b.vy += relVel * ny;
            }
          }
        }
      }

      // Apply hardware-accelerated transforms directly
      for (let i = 0; i < bodies.length; i++) {
        const el = orbRefs.current[i];
        if (el) {
          const b = bodies[i];
          el.style.width = `${b.d}px`;
          el.style.height = `${b.d}px`;
          el.style.transform = `translate3d(${b.x - b.r}px, ${b.y - b.r}px, 0)`;
        }
      }

      animId = requestAnimationFrame(step);
    };

    animId = requestAnimationFrame(step);
    return () => {
      if (animId) cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <section className="py-16 px-6 md:px-12 lg:px-20 sm:py-24 bg-white relative overflow-hidden">
      {/* Background Concentric Rings on top-left */}
      <PurpleBackgroundRings top="12px" left="2%" opacity={0.07} />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center relative z-10">
        {/* LEFT COLUMN: Narrative & Highlight Quote Pill */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="lg:col-span-5 space-y-6 text-center lg:text-left"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold font-montserrat text-slate-900 leading-[1.15] tracking-tight">
            We Build Resilience
            <span className="block mt-1">
              <span className="text-[#2a0942]">Not Just </span>
              <span className="text-[#af52de] relative inline-block">
                Systems
                <PurpleCurvedUnderline />
              </span>
            </span>
          </h2>

          {/* Callout Quote Pill matching reference */}
          <div className="inline-block bg-[#faf3fd] border border-[#edd5f8] rounded-2xl px-5 py-3.5 shadow-2xs text-left max-w-md mx-auto lg:mx-0">
            <p className="text-xs sm:text-[13px] font-medium text-slate-600 font-montserrat">
              The question is no longer &ldquo;Does your IT work today?&rdquo;, but:
            </p>
            <p className="text-xs sm:text-sm font-extrabold text-[#2a0942] font-montserrat mt-0.5">
              &ldquo;Is your business{" "}
              <span className="text-[#af52de]">Future Ready?</span>&rdquo;
            </p>
          </div>

          <p className="text-slate-600 text-sm sm:text-[15px] font-montserrat leading-relaxed max-w-lg mx-auto lg:mx-0">
            At Valexity, we don&apos;t give you generic IT support. We engineer
            resilient technology ecosystems grounded in{" "}
            <strong className="text-slate-800 font-semibold">
              cybersecurity, managed precision, cloud agility, and strategic
              growth
            </strong>{" "}
            designed to protect your business and create lasting impact.
          </p>
        </motion.div>

        {/* CENTER DECORATIVE TILTED MICRO-DOT DIAMOND */}
        <div className="hidden lg:flex lg:col-span-1 justify-center items-center pointer-events-none">
          <div
            className="w-24 h-24 rotate-45 opacity-45"
            style={{
              backgroundImage:
                "radial-gradient(circle, #af52de 1.8px, transparent 1.8px)",
              backgroundSize: "14px 14px",
            }}
          />
        </div>

        {/* RIGHT COLUMN: Moving 3D Gradient Balls Stage */}
        <div className="lg:col-span-6 relative">
          {/* Faint Floating Rings behind the orbs */}
          <PurpleBackgroundRings top="18%" left="45%" opacity={0.08} />
          <PurpleBackgroundRings top="58%" left="25%" opacity={0.06} />

          <div
            ref={stageRef}
            className="relative w-full h-[330px] sm:h-[380px] rounded-3xl overflow-hidden select-none"
          >
            {floatingOrbsData.map((orb, idx) => {
              const isOrbHovered = hoveredIdx === idx;
              return (
                <div
                  key={orb.id}
                  ref={(el) => {
                    orbRefs.current[idx] = el;
                  }}
                  onMouseEnter={() => {
                    hoveredIdxRef.current = idx;
                    setHoveredIdx(idx);
                  }}
                  onMouseLeave={() => {
                    hoveredIdxRef.current = null;
                    setHoveredIdx(null);
                  }}
                  style={{
                    width: `${orb.size}px`,
                    height: `${orb.size}px`,
                    willChange: "transform",
                  }}
                  className="absolute top-0 left-0 cursor-pointer group"
                >
                  <div
                    className={`w-full h-full rounded-full flex items-center justify-center p-3 text-center transition-all duration-300 relative overflow-hidden ${
                      isOrbHovered
                        ? "bg-gradient-to-br from-[#e879f9] via-[#af52de] to-[#581c87] scale-110 shadow-[0_20px_45px_rgba(175,82,222,0.55)] ring-4 ring-[#d978fc]/40"
                        : "bg-gradient-to-br from-[#d978fc] via-[#af52de] to-[#7e22ce] shadow-[0_14px_32px_rgba(126,34,206,0.35)]"
                    }`}
                  >
                    {/* 3D Specular Top-Left Gloss Highlight */}
                    <div className="absolute -top-3 -left-3 w-1/2 h-1/2 rounded-full bg-white/30 blur-md pointer-events-none" />
                    <span className="relative z-10 text-white font-bold font-montserrat text-xs sm:text-[13.5px] leading-tight drop-shadow-sm">
                      {orb.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function ValexityAbout() {
  const [hoveredPillar, setHoveredPillar] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-800 font-montserrat selection:bg-[#af52de] selection:text-white overflow-x-hidden">
      <Navbar />

      {/* ========================================================= */}
      {/* 1. HERO BANNER (Matching ValexityContact & ValexityServices) */}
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
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1600&q=80"
              alt="Valexity Technologies Team & Strategy"
              className="absolute inset-0 w-full h-full object-cover object-[72%_center]"
            />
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
                <linearGradient id="purpleAboutBannerSwoop" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#7e22ce" />
                  <stop offset="50%" stopColor="#681b99" />
                  <stop offset="100%" stopColor="#4a0e70" />
                </linearGradient>
                <linearGradient id="purpleAboutEdgeGlow" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#c084fc" stopOpacity="0.85" />
                  <stop offset="50%" stopColor="#d978fc" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#7e22ce" stopOpacity="0.4" />
                </linearGradient>
              </defs>

              <path
                d="M 0,0 L 320,0 C 370,80 410,160 480,240 C 505,270 525,300 545,320 L 0,320 Z"
                fill="url(#purpleAboutBannerSwoop)"
              />
              <path
                d="M 320,0 C 370,80 410,160 480,240 C 505,270 525,300 545,320"
                stroke="url(#purpleAboutEdgeGlow)"
                strokeWidth="3.5"
                fill="none"
              />
              <path
                d="M 850,320 C 920,320 970,290 1000,240 L 1000,320 Z"
                fill="url(#purpleAboutBannerSwoop)"
              />
              <path
                d="M 850,320 C 920,320 970,290 1000,240"
                stroke="url(#purpleAboutEdgeGlow)"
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
                <span>Trusted Managed Security &amp; IT Partner</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight font-montserrat text-white uppercase drop-shadow-md leading-tight">
                ABOUT US
              </h1>

              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-purple-100/90 font-montserrat">
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
                <span className="text-purple-300">&gt;</span>
                <span className="text-white font-semibold">About Us</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 2. SECTION INTRO + PARTNER GROWTH SPOTLIGHT               */}
      {/* ========================================================= */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="pt-8 sm:pt-12 pb-2 px-6 md:px-12 lg:px-20 text-center relative"
      >
        <div className="max-w-7xl mx-auto text-center">
          <PurpleBackgroundRings top="-10px" left="6%" opacity={0.06} />

          <div className="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-[#af52de] mb-3 relative z-10">
            <span>Who We Are</span>
            <span>•</span>
            <span>Technology Made Effortless</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-montserrat text-slate-900 tracking-tight relative z-10">
            ABOUT{" "}
            <span className="text-[#af52de] relative inline-block">
              US
              <PurpleCurvedUnderline />
            </span>
          </h2>

          <p className="text-slate-700 font-montserrat text-base sm:text-xl max-w-3xl mx-auto mt-7 leading-relaxed font-medium relative z-10">
            We will manage your{" "}
            <strong className="text-[#af52de] font-extrabold">technology</strong>{" "}
            while you manage your business.{" "}
            <span className="text-[#2a0942] font-bold">IT should be that simple.</span>
          </p>
        </div>
      </motion.section>

      {/* Slanted Building Showcase + 10+ / 200+ / 100+ Stats Card */}
      <AboutValexitySection ctaTo="/contact" ctaLabel="Know More" />

      {/* ========================================================= */}
      {/* 3. MISSION & VISION UNIFIED SPLIT SHOWCASE                */}
      {/*    (Modern Split Box matching ValexityContact Design)      */}
      {/* ========================================================= */}
      <section className="pb-16 px-6 md:px-12 lg:px-20 relative z-10">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="bg-white rounded-[32px] shadow-2xl border border-[#edd5f8] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
          >
            {/* LEFT PANEL: COMPANY MISSION (Deep Purple Gradient - 5 Cols) */}
            <div className="lg:col-span-5 bg-gradient-to-br from-[#170425] via-[#2a0942] to-[#7e22ce] p-8 sm:p-10 md:p-12 text-white flex flex-col justify-between relative overflow-hidden">
              {/* Concentric Watermark Rings with subtle breathing animation */}
              <motion.div
                animate={{ scale: [1, 1.06, 1], rotate: [0, 8, 0] }}
                transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -right-16 -top-16 w-56 h-56 rounded-full border-[18px] border-white/10 pointer-events-none"
              />
              <motion.div
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-14 -bottom-14 w-48 h-48 rounded-full border-[14px] border-white/5 pointer-events-none"
              />
              <div className="absolute right-10 bottom-10 w-40 h-40 bg-[#af52de]/25 rounded-full blur-2xl pointer-events-none" />

              <div className="relative z-10 space-y-6">
                <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20 text-[11px] font-bold uppercase tracking-wider text-purple-100">
                  <Shield className="w-3.5 h-3.5 text-[#d978fc]" />
                  <span>Our Core Purpose</span>
                </div>

                <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-montserrat leading-tight">
                  Company{" "}
                  <span className="text-[#d978fc]">Mission</span>
                </h3>

                <p className="text-purple-100/95 text-sm sm:text-base font-montserrat leading-relaxed">
                  We provide tailored{" "}
                  <strong className="text-white font-bold">
                    cybersecurity solutions
                  </strong>{" "}
                  with expert guidance to keep your business safe in an evolving
                  digital landscape.
                </p>

                {/* Highlight Checklist */}
                <div className="space-y-3 pt-2">
                  {[
                    "Tailored Zero-Trust Defense Strategies",
                    "Continuous Vulnerability & Threat Guidance",
                    "Dedicated Enterprise Security Governance",
                  ].map((item, idx) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, x: -16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.4, delay: 0.15 + idx * 0.1 }}
                      className="flex items-center gap-2.5 text-xs sm:text-sm text-purple-100 font-medium"
                    >
                      <div className="w-5 h-5 rounded-full bg-white/15 flex items-center justify-center shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#d978fc]" />
                      </div>
                      <span>{item}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="relative z-10 pt-8 mt-8 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#7e22ce] hover:bg-[#faf3fd] font-bold text-xs sm:text-sm shadow-lg transition-all duration-200 group"
                >
                  <span>Explore Solutions</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <span className="text-xs font-semibold text-purple-200/80">
                  MSSP Certified Approach
                </span>
              </div>
            </div>

            {/* RIGHT PANEL: OUR VISION (Clean Executive Card - 7 Cols) */}
            <div className="lg:col-span-7 p-8 sm:p-10 md:p-12 bg-white flex flex-col justify-between relative">
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2 bg-[#faf3fd] border border-[#edd5f8] px-3.5 py-1.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider text-[#af52de]">
                    <Eye className="w-3.5 h-3.5" />
                    <span>Forward-Thinking Strategy</span>
                  </div>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                    MSSP &amp; Modern Workplace
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-montserrat text-slate-900">
                  Our <span className="text-[#af52de]">Vision</span>
                </h3>

                {/* Vision Content Broken Cleanly for Maximum Readability */}
                <div className="space-y-4 text-slate-600 text-sm sm:text-[15px] font-montserrat leading-relaxed border-l-4 border-[#af52de] pl-5 py-1">
                  <p>
                    In the ever-changing workplace, automation, digitalization, and
                    innovation have created the new normal of relationships
                    between firm and customer to digitizing the relationship
                    between employer and employee. As your{" "}
                    <strong className="text-slate-900 font-semibold">
                      MSSP (Managed Security Service Provider)
                    </strong>{" "}
                    whether it is traditional, remote, or a hybrid solution for
                    your business, we have deployed technologies that are
                    essential for the ever-changing world.
                  </p>
                  <p>
                    Information technology has served as the enabler allowing
                    businesses to adapt from what was once normal—driving
                    innovation to create success. We plan, design, develop,
                    monitor, and support continuous delivery of IT services to the
                    true needs of your business, minimizing hardware expenses and
                    controlling staffing needs by leveraging our comprehensive
                    management.
                  </p>
                </div>
              </div>

              {/* 3 Modern Vision Outcome Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-8 mt-8 border-t border-purple-100">
                {[
                  {
                    title: "Hybrid Ready",
                    sub: "Traditional, remote & cloud",
                    icon: Layers,
                  },
                  {
                    title: "Cost Controlled",
                    sub: "Minimized hardware overhead",
                    icon: Server,
                  },
                  {
                    title: "End-to-End Lifecycle",
                    sub: "Plan, deploy & monitor 24/7",
                    icon: Users,
                  },
                ].map((badge, idx) => {
                  const BadgeIcon = badge.icon;
                  return (
                    <motion.div
                      key={badge.title}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.4, delay: 0.1 + idx * 0.1 }}
                      whileHover={{ y: -3 }}
                      className="rounded-2xl bg-[#faf3fd]/60 border border-[#edd5f8] p-3.5 flex items-start gap-3 hover:border-[#af52de]/50 hover:shadow-md transition-all"
                    >
                      <div className="w-8 h-8 rounded-xl bg-white border border-purple-200/70 text-[#af52de] flex items-center justify-center shrink-0 shadow-xs">
                        <BadgeIcon className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-extrabold text-slate-900">
                          {badge.title}
                        </p>
                        <p className="text-[11px] text-slate-500 leading-snug mt-0.5">
                          {badge.sub}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 4. OUR VALUES SECTION (Quote Spotlight + 3 Hover Cards)   */}
      {/* ========================================================= */}
      <section className="py-16 px-6 md:px-12 lg:px-20 sm:py-20 bg-[#faf3fd]/50 border-y border-[#edd5f8]/70 relative overflow-hidden">
        <PurpleBackgroundRings top="8%" left="84%" opacity={0.06} />
        <PurpleBackgroundRings top="60%" left="4%" opacity={0.05} />

        <div className="max-w-6xl mx-auto relative z-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto mb-10"
          >
            <span className="text-xs uppercase font-bold tracking-widest text-[#af52de]">
              What Drives Us Every Day
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-montserrat text-slate-900 mt-2">
              Our{" "}
              <span className="text-[#af52de] relative inline-block">
                Values
                <PurpleCurvedUnderline />
              </span>
            </h2>
          </motion.div>

          {/* Original Quote Feature Banner */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 18 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="bg-white rounded-[28px] p-7 sm:p-10 border border-[#edd5f8] shadow-xl max-w-4xl mx-auto mb-12 relative overflow-hidden text-center"
          >
            <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#7e22ce] via-[#af52de] to-[#d978fc]" />
            <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider text-[#af52de] bg-[#faf3fd] px-3.5 py-1 rounded-full border border-[#edd5f8] mb-4">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              <span>Our Guiding Standard</span>
            </div>
            <h3 className="text-xl sm:text-2xl md:text-[26px] font-extrabold font-montserrat text-[#2a0942] leading-snug mb-4">
              “Cultivating Trust Through Experience, Partnership, and Innovation”
            </h3>
            <p className="text-slate-600 text-xs sm:text-[14.5px] font-montserrat leading-relaxed max-w-3xl mx-auto">
              This value encapsulates our commitment to building lasting
              relationships founded on trust, leveraging our collective
              experience to deliver exceptional results, fostering partnerships
              that drive mutual growth, and embracing innovation to continuously
              exceed expectations.
            </p>
          </motion.div>

          {/* 3 Curved Hover-Morphing Value Cards (Experience, Partnership, Innovation) */}
          <div
            onMouseLeave={() => setHoveredPillar(null)}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch"
          >
            {coreValuePillars.map((pillar, idx) => {
              const isActive = hoveredPillar
                ? hoveredPillar === pillar.id
                : pillar.featured;
              const IconComp = pillar.icon;

              return (
                <motion.div
                  key={pillar.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: idx * 0.1, ease: "easeOut" }}
                  className="h-full"
                >
                  <div
                    onMouseEnter={() => setHoveredPillar(pillar.id)}
                    className={`relative h-full rounded-[28px] border-2 transition-[transform,border-color,box-shadow] duration-300 ease-out flex flex-col justify-between overflow-hidden bg-white ${
                      isActive
                        ? "border-[#af52de] shadow-[0_20px_45px_-10px_rgba(175,82,222,0.34)] -translate-y-1.5"
                        : "border-[#edd5f8] shadow-[0_8px_24px_-10px_rgba(175,82,222,0.12)] translate-y-0"
                    }`}
                  >
                    {/* Top Header with Smooth Crossfading Purple Gradient Overlay */}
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
                          className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 transition-colors duration-200 ${
                            isActive
                              ? "bg-white/15 backdrop-blur-md border border-white/25 text-white"
                              : "bg-[#faf5ff] border border-purple-200/80 text-[#af52de]"
                          }`}
                        >
                          <IconComp className="w-5 h-5 stroke-[2.1]" />
                        </div>
                        <span
                          className={`text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full transition-colors duration-200 ${
                            isActive
                              ? "bg-white/15 text-[#e9d5ff] border border-white/20"
                              : "bg-[#faf3fd] text-[#af52de] border border-[#edd5f8]"
                          }`}
                        >
                          {pillar.tag}
                        </span>
                      </div>

                      <div className="relative z-10">
                        <h4
                          className={`text-xl sm:text-[22px] font-black font-montserrat tracking-tight mb-2 transition-colors duration-200 ${
                            isActive ? "text-white" : "text-slate-900"
                          }`}
                        >
                          {pillar.title}
                        </h4>
                        <p
                          className={`text-xs sm:text-[13px] font-montserrat leading-relaxed transition-colors duration-200 ${
                            isActive ? "text-purple-100/90" : "text-slate-600"
                          }`}
                        >
                          {pillar.subtitle}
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
                        {pillar.bullets.map((bullet, bIdx) => (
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
                        <span className="relative z-10">Work With Us</span>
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
      {/* 5. WANDERING ORBS SHOWCASE ("We Build Resilience")        */}
      {/* ========================================================= */}
      <FloatingAboutOrbsSection />

      {/* ========================================================= */}
      {/* 6. BOTTOM CTA BANNER (Matching Current Valexity Theme)    */}
      {/* ========================================================= */}
      <section className="py-16 px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#170425] via-[#2a0942] to-[#7e22ce] p-8 sm:p-12 text-white shadow-2xl border border-[#af52de]/30 flex flex-col md:flex-row items-center justify-between gap-8"
          >
            <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#af52de]/25 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-16 w-64 h-64 rounded-full bg-[#d978fc]/15 blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-2xl text-center md:text-left space-y-3">
              <span className="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-[#d978fc] bg-white/10 px-3.5 py-1 rounded-full border border-white/15">
                <span className="w-2 h-2 rounded-full bg-[#d978fc]" />
                Ready To Partner?
              </span>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-montserrat leading-tight">
                Get in touch for a quote or speak to one of our technology consultants
              </h3>
              <p className="text-purple-100/85 text-sm sm:text-base font-montserrat">
                Let Valexity Technologies simplify your IT, fortify your cybersecurity, and support your team 24/7/365.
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
              <Link
                to="/services"
                className="px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold text-sm backdrop-blur-md transition-all"
              >
                View Services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
