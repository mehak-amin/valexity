import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Handshake, Users, Settings, TrendingUp } from "lucide-react";

export default function ReferralHero3D() {
  const stageRef = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springCfg = { stiffness: 140, damping: 20, mass: 0.75 };
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-14, 10]), springCfg);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), springCfg);
  const shiftX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-16, 16]), springCfg);
  const shiftY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-12, 12]), springCfg);

  const handleMouseMove = (e) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-[340px] sm:h-[390px] lg:h-[420px] flex items-center justify-center select-none"
      style={{ perspective: "1200px" }}
    >
      {/* Ambient Soft Violet & Lavender Radial Halo */}
      <motion.div
        animate={{ scale: [1, 1.07, 1], opacity: [0.45, 0.7, 0.45] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gradient-to-tr from-[#af52de]/35 via-[#d978fc]/30 to-[#7e22ce]/30 blur-3xl pointer-events-none"
      />

      {/* ========================================================= */}
      {/* 3D CYLINDRICAL LAVENDER PEDESTAL BASE                     */}
      {/* ========================================================= */}
      <div className="absolute bottom-4 sm:bottom-5 w-[310px] sm:w-[370px] h-[72px] pointer-events-none z-10 flex items-center justify-center">
        {/* Soft Cast Ground Shadow */}
        <div className="absolute -bottom-3 w-[88%] h-10 rounded-full bg-[#4c1d95]/20 blur-xl" />

        {/* Cylinder Body Wall */}
        <div className="relative w-full h-12 mt-5 rounded-[100%] bg-gradient-to-b from-[#d8b4fe] via-[#c084fc]/70 to-[#9333ea]/50 shadow-[0_18px_35px_-10px_rgba(126,34,206,0.45)] border-b border-purple-400/40" />

        {/* Cylinder Top Glossy Deck Surface */}
        <div className="absolute top-0 w-full h-14 rounded-[100%] bg-gradient-to-br from-white via-[#f3e8ff] to-[#d8b4fe] border border-white/80 shadow-inner" />
      </div>

      {/* ========================================================= */}
      {/* BACK ARC OF 3D ORBITING GLOW RING (Behind Laptop)         */}
      {/* ========================================================= */}
      <svg
        viewBox="0 0 460 220"
        className="absolute w-[350px] sm:w-[440px] h-auto pointer-events-none z-10 -rotate-6"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="referralOrbitBack" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#af52de" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#d978fc" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#af52de" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <path
          d="M 28 118 A 202 68 0 0 1 432 118"
          fill="none"
          stroke="url(#referralOrbitBack)"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>

      {/* ========================================================= */}
      {/* LEVITATING 3D LAPTOP WITH GLOWING HANDSHAKE SCREEN        */}
      {/* ========================================================= */}
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-20 flex flex-col items-center -mt-4"
      >
        {/* Laptop Display Lid */}
        <div
          style={{ transform: "rotateY(-8deg) rotateX(4deg)" }}
          className="relative w-[225px] sm:w-[275px] h-[148px] sm:h-[180px] rounded-t-2xl rounded-b-md p-[6px] bg-gradient-to-br from-[#2a0942] via-[#170425] to-[#0f031a] shadow-[0_24px_45px_-12px_rgba(42,9,66,0.55)] border border-white/25"
        >
          {/* Webcam Dot */}
          <span className="absolute top-[2px] left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-purple-300/60" />

          {/* Glowing Inner Display */}
          <div className="relative w-full h-full rounded-xl overflow-hidden bg-gradient-to-br from-[#2a0942] via-[#581c87] to-[#9d3ee0] flex items-center justify-center">
            {/* Screen Radial Glow */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(240,171,252,0.55),transparent_68%)]" />

            {/* Diagonal Glass Reflection */}
            <div className="absolute -top-12 -left-12 w-36 h-64 bg-white/10 rotate-25 blur-xs pointer-events-none" />

            {/* Pulsing Concentric Ring + Glowing 3D Handshake Emblem */}
            <motion.div
              animate={{ scale: [1, 1.12, 1], opacity: [0.35, 0.7, 0.35] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute w-24 h-24 sm:w-28 sm:h-28 rounded-full border border-[#f5d0fe]/60 bg-[#af52de]/25"
            />
            <motion.div
              animate={{ scale: [1, 1.04, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white/15 backdrop-blur-md border border-white/35 shadow-[0_0_30px_rgba(240,171,252,0.7)] flex items-center justify-center"
            >
              <Handshake className="w-9 h-9 sm:w-11 sm:h-11 text-white drop-shadow-[0_2px_12px_rgba(245,208,254,0.95)] stroke-[1.75]" />
            </motion.div>
          </div>
        </div>

        {/* Laptop Hinge Shadow */}
        <div
          style={{ transform: "rotateY(-8deg)" }}
          className="w-[190px] sm:w-[235px] h-1.5 bg-[#170425]/80 rounded-full -mt-0.5 z-10"
        />

        {/* Angled Metallic-Lavender Keyboard Base */}
        <div
          style={{
            transform: "perspective(500px) rotateX(62deg) rotateY(-4deg)",
            transformOrigin: "top center",
          }}
          className="w-[248px] sm:w-[304px] h-[94px] sm:h-[112px] -mt-1 rounded-b-2xl rounded-t-sm bg-gradient-to-b from-[#ede9fe] via-[#ddd6fe] to-[#c4b5fd] border border-white/80 shadow-[0_22px_32px_-12px_rgba(42,9,66,0.5)] px-4 pt-3 pb-2 flex flex-col justify-between"
        >
          {/* Keyboard Keys Deck */}
          <div className="w-full h-[52%] rounded-md bg-[#4c1d95]/20 p-1.5 grid grid-cols-10 gap-1">
            {Array.from({ length: 30 }).map((_, idx) => (
              <div
                key={idx}
                className="rounded-[2px] bg-[#2a0942]/45 border-b border-white/25"
              />
            ))}
          </div>

          {/* Center Trackpad */}
          <div className="mx-auto w-[34%] h-[28%] rounded-md bg-white/55 border border-purple-300/60" />
        </div>
      </motion.div>

      {/* ========================================================= */}
      {/* FRONT ARC OF 3D ORBITING GLOW RING (In Front of Laptop)   */}
      {/* ========================================================= */}
      <svg
        viewBox="0 0 460 220"
        className="absolute w-[350px] sm:w-[440px] h-auto pointer-events-none z-30 -rotate-6"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="referralOrbitFront" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#9d3ee0" />
            <stop offset="45%" stopColor="#f0abfc" />
            <stop offset="80%" stopColor="#fda4af" />
            <stop offset="100%" stopColor="#af52de" stopOpacity="0.6" />
          </linearGradient>
          <filter id="referralGlowBlur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path
          d="M 28 118 A 202 68 0 0 0 432 118"
          fill="none"
          stroke="url(#referralOrbitFront)"
          strokeWidth="4.5"
          strokeLinecap="round"
          filter="url(#referralGlowBlur)"
        />
        {/* Animated Glowing Spark Traveling Along Front Orbit */}
        <circle r="5" fill="#ffffff" filter="url(#referralGlowBlur)">
          <animateMotion
            dur="3.8s"
            repeatCount="indefinite"
            path="M 28 118 A 202 68 0 0 0 432 118"
          />
        </circle>
      </svg>

      {/* ========================================================= */}
      {/* 3 FLOATING 3D CERAMIC / GLASS FEATURE TILES               */}
      {/* ========================================================= */}
      {/* Tile 1: People / Network (Top-Left) */}
      <motion.div
        style={{ x: shiftX, y: shiftY }}
        className="absolute top-6 sm:top-8 left-4 sm:left-8 lg:left-6 z-30"
      >
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
          className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-white via-[#faf5ff] to-[#f3e8ff] border border-white shadow-[0_18px_35px_-10px_rgba(126,34,206,0.35)] flex items-center justify-center -rotate-6"
        >
          <Users className="w-7 h-7 sm:w-8 sm:h-8 text-[#9333ea] stroke-[2]" />
        </motion.div>
      </motion.div>

      {/* Tile 2: Seamless Process / Gear (Top-Right) */}
      <motion.div
        style={{
          x: useTransform(shiftX, (v) => -v * 0.8),
          y: useTransform(shiftY, (v) => -v * 0.8),
        }}
        className="absolute top-4 sm:top-6 right-4 sm:right-10 lg:right-6 z-30"
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
          className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-white via-[#faf5ff] to-[#f3e8ff] border border-white shadow-[0_18px_35px_-10px_rgba(126,34,206,0.35)] flex items-center justify-center rotate-6"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
          >
            <Settings className="w-7 h-7 sm:w-8 sm:h-8 text-[#af52de] stroke-[2]" />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Tile 3: Growth Rewards Chart (Bottom-Right) */}
      <motion.div
        style={{ x: shiftX, y: useTransform(shiftY, (v) => -v * 0.6) }}
        className="absolute bottom-14 sm:bottom-16 right-6 sm:right-12 lg:right-8 z-30"
      >
        <motion.div
          animate={{ y: [0, -7, 0] }}
          transition={{ duration: 3.9, repeat: Infinity, ease: "easeInOut", delay: 0.9 }}
          className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-white via-[#faf5ff] to-[#f3e8ff] border border-white shadow-[0_18px_35px_-10px_rgba(126,34,206,0.35)] flex items-center justify-center rotate-3"
        >
          <TrendingUp className="w-7 h-7 sm:w-8 sm:h-8 text-[#7e22ce] stroke-[2.2]" />
        </motion.div>
      </motion.div>
    </div>
  );
}
