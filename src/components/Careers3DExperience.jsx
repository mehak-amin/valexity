import React, { useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  Users,
  Sparkles,
  Laptop,
  PartyPopper,
  Zap,
  Rocket,
  Mail,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const culturePillars = [
  {
    id: "people-craft",
    badge: "CORE PRINCIPLE 01",
    title: "People-First Craft",
    metric: "1B+ Monthly Users",
    icon: Users,
    desc: "We prioritize people, clean engineering craft, and product simplicity that elevates real lives at global scale.",
    highlights: ["Meaningful product ownership", "Direct collaboration with leaders"],
  },
  {
    id: "acumax-fit",
    badge: "CORE PRINCIPLE 02",
    title: "Strength-Aligned Fit",
    metric: "2-Question AcuMax",
    icon: Sparkles,
    desc: "Our thoughtful AcuMax insight & in-person interview process pairs your natural strengths with the right engineering team.",
    highlights: ["Transparent manager conversation", "Hanover Park HQ tour"],
  },
  {
    id: "digital-onboarding",
    badge: "CORE PRINCIPLE 03",
    title: "Frictionless Onboarding",
    metric: "100% Online Setup",
    icon: Laptop,
    desc: "As a modern tech company, we keep paperwork simple through our online onboarding system so you're ready on day one.",
    highlights: ["Pre-configured workstation & access", "Zero first-day paperwork delays"],
  },
  {
    id: "day-one-celebration",
    badge: "CORE PRINCIPLE 04",
    title: "Celebrate Day One",
    metric: "Lunch On Us",
    icon: PartyPopper,
    desc: "Your official first day blends fun team introductions, hands-on process training, and a welcome lunch of your choice.",
    highlights: ["Guided team & process walkthrough", "Welcome lunch of your choice"],
  },
];

export default function Careers3DExperience() {
  const [activeIdx, setActiveIdx] = useState(0);
  const stageRef = useRef(null);

  // Smooth spring-damped mouse 3D tilt tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springCfg = { stiffness: 160, damping: 20, mass: 0.8 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [14, -14]), springCfg);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-16, 16]), springCfg);
  const floatBadgeX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-14, 14]), springCfg);
  const floatBadgeY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-12, 12]), springCfg);

  const active = culturePillars[activeIdx];
  const ActiveIcon = active.icon;

  const handleMouseMove = (e) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
      {/* ========================================================= */}
      {/* LEFT: INTERACTIVE 3D HOLOGRAPHIC STAGE (5 Cols)           */}
      {/* ========================================================= */}
      <div
        ref={stageRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="lg:col-span-5 relative py-6 flex items-center justify-center"
        style={{ perspective: "1200px" }}
      >
        {/* Ambient Pulsing Aura Behind 3D Stage */}
        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.55, 0.35] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute w-72 h-72 sm:w-88 sm:h-88 rounded-full bg-gradient-to-tr from-[#7e22ce]/35 via-[#af52de]/30 to-[#d978fc]/35 blur-3xl pointer-events-none"
        />

        {/* Rotating Orbital 3D Ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          className="absolute w-[310px] h-[310px] sm:w-[370px] sm:h-[370px] rounded-full border border-dashed border-[#af52de]/40 pointer-events-none"
          style={{ transform: "rotateX(68deg) rotateY(-12deg)" }}
        >
          <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#d978fc] shadow-[0_0_12px_#d978fc]" />
          <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#af52de] shadow-[0_0_10px_#af52de]" />
        </motion.div>

        {/* Counter-Rotating Inner 3D Halo Ring */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="absolute w-[250px] h-[250px] sm:w-[300px] sm:h-[300px] rounded-full border border-[#d978fc]/30 pointer-events-none"
          style={{ transform: "rotateX(72deg) rotateY(18deg)" }}
        >
          <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_10px_#ffffff]" />
        </motion.div>

        {/* Main 3D Tilting Depth Card Stack */}
        <motion.div
          style={{
            rotateX,
            rotateY,
            transformStyle: "preserve-3d",
          }}
          className="relative w-full max-w-[380px] rounded-[30px] bg-gradient-to-br from-[#170425] via-[#2a0942] to-[#581c87] p-7 sm:p-8 text-white shadow-[0_30px_70px_-15px_rgba(42,9,66,0.65)] border border-[#d978fc]/35"
        >
          {/* Floating Back-Layer Glow Reflection (Depth Z = -10px) */}
          <div
            className="absolute inset-0 rounded-[30px] bg-gradient-to-tr from-[#af52de]/20 via-transparent to-[#d978fc]/20 pointer-events-none"
            style={{ transform: "translateZ(5px)" }}
          />

          {/* Top Floating Metric Pill (Depth Z = 42px) */}
          <motion.div
            style={{
              x: floatBadgeX,
              y: floatBadgeY,
              transform: "translateZ(42px)",
            }}
            className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/25 text-[10.5px] font-extrabold uppercase tracking-wider text-purple-100 mb-6"
          >
            <Zap className="w-3.5 h-3.5 text-[#d978fc]" />
            <span>{active.badge}</span>
          </motion.div>

          {/* Elevated 3D Icon Pedestal (Depth Z = 56px) */}
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            style={{ transform: "translateZ(56px)" }}
            className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#af52de] to-[#7e22ce] border border-white/30 shadow-[0_14px_30px_rgba(175,82,222,0.55)] flex items-center justify-center mb-5"
          >
            <ActiveIcon className="w-8 h-8 text-white" />
          </motion.div>

          {/* Foreground 3D Text Layer (Depth Z = 36px) */}
          <div style={{ transform: "translateZ(36px)" }} className="space-y-3">
            <h3 className="text-2xl sm:text-3xl font-black font-montserrat leading-tight">
              {active.title}
            </h3>
            <p className="text-xs sm:text-[13.5px] text-purple-100/90 leading-relaxed font-montserrat">
              {active.desc}
            </p>
          </div>

          {/* 3D Highlight Chips */}
          <div
            style={{ transform: "translateZ(30px)" }}
            className="mt-5 pt-4 border-t border-white/15 space-y-2"
          >
            {active.highlights.map((h) => (
              <div
                key={h}
                className="flex items-center gap-2 text-xs text-purple-100 font-medium"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-[#d978fc] shrink-0" />
                <span>{h}</span>
              </div>
            ))}
          </div>

          {/* Bottom Floating Action Strip (Depth Z = 48px) */}
          <div
            style={{ transform: "translateZ(48px)" }}
            className="mt-6 flex items-center justify-between gap-3"
          >
            <span className="text-[11px] font-bold text-[#e9d5ff] bg-white/10 px-3 py-1 rounded-full border border-white/15">
              {active.metric}
            </span>

            <a
              href="mailto:hr@valexity.com"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#7e22ce] hover:bg-[#faf3fd] font-bold text-xs shadow-lg transition-all group"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Apply</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>

          {/* Satellite Floating Orbit Card Top-Right (Desktop Only) */}
          <motion.div
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            style={{ transform: "translateZ(70px)" }}
            className="hidden sm:flex items-center gap-2 bg-white text-slate-900 px-3.5 py-2 rounded-2xl shadow-xl border border-[#edd5f8] absolute -top-4 -right-5"
          >
            <Rocket className="w-4 h-4 text-[#af52de]" />
            <span className="text-[11px] font-extrabold">Build With Us</span>
          </motion.div>
        </motion.div>
      </div>

      {/* ========================================================= */}
      {/* RIGHT: 4 INTERACTIVE 3D-TILT CULTURE CARDS (7 Cols)       */}
      {/* ========================================================= */}
      <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5" style={{ perspective: "900px" }}>
        {culturePillars.map((item, idx) => {
          const isSelected = activeIdx === idx;
          const Icon = item.icon;

          return (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              onMouseEnter={() => setActiveIdx(idx)}
              whileHover={{ y: -6, rotateX: 4, rotateY: -4 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              style={{ transformStyle: "preserve-3d" }}
              className={`text-left rounded-[24px] p-6 border-2 transition-colors duration-200 cursor-pointer flex flex-col justify-between gap-4 relative overflow-hidden ${
                isSelected
                  ? "bg-white border-[#af52de] shadow-[0_20px_45px_-12px_rgba(175,82,222,0.3)]"
                  : "bg-white/90 border-[#edd5f8] shadow-[0_8px_24px_-12px_rgba(175,82,222,0.14)] hover:border-[#af52de]/70"
              }`}
            >
              {/* Soft Corner Glow */}
              <div
                className={`absolute -top-10 -right-10 w-28 h-28 rounded-full bg-[#af52de]/15 blur-xl transition-opacity pointer-events-none ${
                  isSelected ? "opacity-100" : "opacity-0"
                }`}
              />

              <div className="flex items-center justify-between gap-3 relative z-10">
                <div
                  className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 transition-all duration-200 ${
                    isSelected
                      ? "bg-gradient-to-br from-[#af52de] to-[#7e22ce] text-white shadow-md shadow-[#af52de]/35 scale-105"
                      : "bg-[#faf3fd] border border-[#edd5f8] text-[#af52de]"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>

                <span
                  className={`text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                    isSelected
                      ? "bg-[#af52de] text-white"
                      : "bg-[#faf3fd] text-[#7e22ce] border border-[#edd5f8]"
                  }`}
                >
                  0{idx + 1}
                </span>
              </div>

              <div className="relative z-10 space-y-1.5">
                <h4 className="text-base font-black text-slate-900 font-montserrat">
                  {item.title}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
