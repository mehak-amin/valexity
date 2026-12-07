import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Careers3DExperience from "../components/Careers3DExperience";
import {
  FileText,
  ClipboardCheck,
  Calendar,
  Building2,
  Laptop,
  PartyPopper,
  Users,
  Briefcase,
  Mail,
  Zap,
  Rocket,
  Heart,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  PhoneCall,
} from "lucide-react";

// Curved Underline in #af52de (matching ValexityHome, About, Services & Detail Pages)
const PurpleCurvedUnderline = ({ className = "" }) => (
  <svg
    className={`absolute left-0 bottom-[-12px] sm:bottom-[-16px] w-full h-[14px] sm:h-[18px] overflow-visible pointer-events-none ${className}`}
    viewBox="0 0 250 60"
    preserveAspectRatio="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <linearGradient id="valexityAf52deCurveCareers" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#7e22ce" />
        <stop offset="50%" stopColor="#af52de" />
        <stop offset="100%" stopColor="#d978fc" />
      </linearGradient>
    </defs>
    <path
      d="M0,50 Q125,0 250,50"
      stroke="url(#valexityAf52deCurveCareers)"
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

const applyingRules = [
  {
    id: "submit-resume",
    number: "01",
    tag: "STEP ONE • APPLICATION",
    title: "Submit Your Resume",
    icon: FileText,
    desc: "Submit your resume and cover letter explaining why you're a great fit for the Valexity!",
    highlights: [
      "Send Resume & Cover Letter to hr@valexity.com",
      "Share How Your Craft & Skills Stand Out",
      "Fast Initial Review By Our Hiring Team",
    ],
  },
  {
    id: "acumax-survey",
    number: "02",
    tag: "STEP TWO • ASSESSMENT",
    title: "Acumax Survey",
    icon: ClipboardCheck,
    desc: "Next, check your email for a link to the quick 2-question AcuMax Survey to help us learn more about you.",
    highlights: [
      "Quick 2-Question AcuMax Assessment",
      "Delivered Directly To Your Inbox",
      "Helps Us Understand Your Strengths & Fit",
    ],
  },
  {
    id: "schedule-interview",
    number: "03",
    tag: "STEP THREE • COORDINATION",
    title: "Schedule Interview",
    icon: Calendar,
    desc: "We'll contact you to schedule a meeting with the hiring manager at our office.",
    highlights: [
      "Direct Outreach From Our Recruiting Team",
      "Convenient Time Slot With Hiring Manager",
      "Clear Preparation & Office Directions",
    ],
  },
  {
    id: "onsite-interview",
    number: "04",
    tag: "STEP FOUR • IN-PERSON",
    title: "On-Site Interview",
    icon: Building2,
    desc: "Visit our office to discuss your AcuMax survey results and show the hiring managers why you're perfect for the job!",
    highlights: [
      "Meet Valexity Leadership & Engineering Team",
      "Discuss AcuMax Survey Insights Together",
      "Tour Our Hanover Park Headquarters",
    ],
  },
  {
    id: "onboarding",
    number: "05",
    tag: "STEP FIVE • DIGITAL SETUP",
    title: "On-boarding",
    icon: Laptop,
    desc: "As a tech company, we keep it simple—use our online onboarding system to complete your paperwork and be ready to start on day one.",
    highlights: [
      "Streamlined Paperless Online Portal",
      "Workstation & Accounts Ready Pre-Start",
      "Zero Day-One Paperwork Friction",
    ],
  },
  {
    id: "first-day",
    number: "06",
    tag: "STEP SIX • WELCOME",
    title: "Official First Day",
    icon: PartyPopper,
    desc: "We celebrate your first day with fun, training on our processes, and a lunch of your choice—on us!",
    highlights: [
      "Hands-On Process & Tooling Orientation",
      "Warm Team Welcome Celebration",
      "Lunch Of Your Choice — On Valexity",
    ],
  },
];

export default function ValexityCareers() {
  const [activeRuleIdx, setActiveRuleIdx] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const activeRule = applyingRules[activeRuleIdx];
  const ActiveIcon = activeRule.icon;

  return (
    <div className="min-h-screen bg-white text-slate-800 font-montserrat selection:bg-[#af52de] selection:text-white overflow-x-hidden">
      <Navbar />

      {/* ========================================================= */}
      {/* 1. SPLIT HERO SECTION (Matching ValexityLocations Layout) */}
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

        <div className="max-w-7xl mx-auto pt-10 sm:pt-14 pb-12 sm:pb-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center relative z-20">
          {/* LEFT CONTENT (6 Cols) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="lg:col-span-6 space-y-6 text-center lg:text-left"
          >
            <div className="inline-flex items-center justify-center lg:justify-start gap-3">
              <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.22em] text-slate-800">
                CAREERS • PEOPLE-FIRST CULTURE
              </span>
              <span className="w-12 h-[2px] bg-[#af52de] rounded-full" />
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-black font-montserrat tracking-tight leading-[1.12] text-[#0f172a]">
              Craft, Simplicity
              <br />
              &amp;{" "}
              <span className="relative inline-block mt-1">
                <span className="bg-gradient-to-r from-[#7e22ce] via-[#af52de] to-[#9d3ee0] bg-clip-text text-transparent">
                  Real Impact
                </span>
                <PurpleCurvedUnderline className="!bottom-[-10px] sm:!bottom-[-13px] !h-[12px] sm:!h-[15px]" />
              </span>
            </h1>

            <p className="text-sm sm:text-base lg:text-[17px] text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium pt-1">
              We put people first, and value craft and simplicity in our work.
              With over 1 billion monthly users — there are countless ways to
              make an impact.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <a
                href="mailto:hr@valexity.com"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#7e22ce] via-[#9d3ee0] to-[#af52de] hover:from-[#6b21a8] hover:to-[#9a35cc] text-white font-bold text-xs sm:text-sm shadow-lg shadow-[#af52de]/35 transition-all duration-200 group"
              >
                <Mail className="w-4 h-4" />
                <span>Apply Now</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="#rules-while-applying"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full border border-[#af52de]/55 bg-white/85 backdrop-blur-xs hover:bg-[#faf3fd] hover:border-[#af52de] text-slate-800 hover:text-[#7e22ce] font-bold text-xs sm:text-sm transition-all duration-200 shadow-xs"
              >
                Rules While Applying
              </a>
            </div>
          </motion.div>

          {/* RIGHT VISUAL: PURPLE-FRAMED CAREERS SHOWCASE COMPOSITION (6 Cols) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6 relative"
          >
            {/* Ambient Atmospheric Purple Halo Behind Visual */}
            <div className="absolute inset-4 rounded-full bg-gradient-to-br from-[#d978fc]/30 via-[#af52de]/20 to-[#7e22ce]/30 blur-3xl pointer-events-none" />

            {/* Subtle Tilted Orbit Ring */}
            <div
              className="hidden sm:block absolute -inset-3 rounded-[36px] border border-[#af52de]/25 rotate-1 pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative z-10 rounded-[30px] overflow-hidden shadow-2xl border-2 border-[#edd5f8] bg-[#170425]">
              <img
                src="https://www.valexity.com/assets/CareersBanner.webp"
                alt="Careers at Valexity Technologies"
                className="w-full h-[270px] sm:h-[340px] lg:h-[370px] object-cover"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src =
                    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=85";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#170425]/60 via-transparent to-[#af52de]/25 pointer-events-none" />

              {/* Bottom-Left Frosted Badge inside Hero Photo */}
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto z-20 flex items-center gap-3 bg-[#170425]/80 backdrop-blur-md border border-white/20 rounded-2xl px-4 py-2.5 text-white">
                <span className="w-2.5 h-2.5 rounded-full bg-[#d978fc] shadow-[0_0_8px_#d978fc] animate-pulse shrink-0" />
                <div className="text-xs leading-tight">
                  <p className="font-extrabold">Join Our Growing Team</p>
                  <p className="text-[11px] text-purple-200/85">
                    hr@valexity.com • Hanover Park, IL
                  </p>
                </div>
              </div>
            </div>

            {/* Floating Top-Right Culture Badge */}
            <div className="hidden sm:flex items-center gap-3 bg-white rounded-2xl px-4 py-3 shadow-xl border border-[#edd5f8] absolute -top-4 right-4 z-20">
              <div className="w-9 h-9 rounded-xl bg-[#faf3fd] border border-[#edd5f8] text-[#af52de] flex items-center justify-center shrink-0">
                <Users className="w-4 h-4" />
              </div>
              <div className="text-xs leading-snug">
                <p className="font-extrabold text-slate-900">People First</p>
                <p className="font-medium text-slate-500">Culture &amp; Craft</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* BOTTOM 4 STATS / CULTURE PILLARS STRIP INSIDE CAREERS HERO */}
        <div className="max-w-7xl mx-auto pb-10 relative z-20">
          <div className="pt-7 border-t border-[#edd5f8] grid grid-cols-2 lg:grid-cols-4 gap-6 bg-white/75 backdrop-blur-md rounded-2xl px-4 sm:px-6 py-5 shadow-xs border border-[#edd5f8]/70">
            {[
              { icon: Users, title: "People First", sub: "Craft & Simplicity" },
              { icon: Zap, title: "1B+ Monthly", sub: "Users Impacted" },
              { icon: Rocket, title: "Career Growth", sub: "Ideas Valued Daily" },
              { icon: Heart, title: "Day-One Ready", sub: "Onboarding & Lunch" },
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
      {/* 2. WHERE DO YOU BELONG & OPEN POSITIONS FEATURE CARDS     */}
      {/* ========================================================= */}
      <section className="py-14 sm:py-16 px-6 md:px-12 lg:px-20 relative z-10">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* CARD 1: Where do You Belong? */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="rounded-[28px] bg-white border-2 border-[#edd5f8] shadow-xl overflow-hidden flex flex-col justify-between group hover:border-[#af52de] transition-all duration-300"
            >
              <div className="relative h-56 sm:h-64 bg-gradient-to-br from-[#170425] via-[#2a0942] to-[#7e22ce] overflow-hidden flex items-center justify-center">
                <img
                  src="https://www.valexity.com/assets/careercard1.png"
                  alt="Where do you belong at Valexity"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src =
                      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=85";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#170425]/85 via-[#2a0942]/30 to-transparent pointer-events-none" />
                <div className="absolute bottom-5 left-6 right-6 z-10 flex items-center justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-widest text-[#e9d5ff] bg-white/15 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 mb-2">
                      <Users className="w-3 h-3 text-[#d978fc]" />
                      Team Culture
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black text-white font-montserrat leading-tight">
                      Where do You{" "}
                      <span className="text-[#d978fc]">Belong?</span>
                    </h3>
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6 bg-gradient-to-b from-white to-[#faf3fd]/40">
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-montserrat">
                  We build innovative products &amp; solutions that deliver
                  unparalleled convenience to urban consumers. The best part?
                  Every bit of your work at Valexity will help elevate the lives
                  of our users.
                </p>

                <div className="pt-4 border-t border-[#edd5f8] flex items-center justify-between">
                  <span className="text-xs font-bold text-[#7e22ce] uppercase tracking-wider">
                    Impact-Driven Engineering
                  </span>
                  <a
                    href="#rules-while-applying"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#af52de] hover:text-[#7e22ce] transition-colors group/lnk"
                  >
                    <span>See Hiring Journey</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/lnk:translate-x-1" />
                  </a>
                </div>
              </div>
            </motion.div>

            {/* CARD 2: Open Positions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="rounded-[28px] bg-white border-2 border-[#edd5f8] shadow-xl overflow-hidden flex flex-col justify-between group hover:border-[#af52de] transition-all duration-300"
            >
              <div className="relative h-56 sm:h-64 bg-gradient-to-br from-[#170425] via-[#2a0942] to-[#7e22ce] overflow-hidden flex items-center justify-center">
                <img
                  src="https://www.valexity.com/assets/careerscard2.png"
                  alt="Open Positions at Valexity Technologies"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src =
                      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=85";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#170425]/85 via-[#2a0942]/30 to-transparent pointer-events-none" />
                <div className="absolute bottom-5 left-6 right-6 z-10 flex items-center justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-widest text-[#e9d5ff] bg-white/15 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 mb-2">
                      <Briefcase className="w-3 h-3 text-[#d978fc]" />
                      Career Growth
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black text-white font-montserrat leading-tight">
                      Open{" "}
                      <span className="text-[#d978fc]">Positions</span>
                    </h3>
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6 bg-gradient-to-b from-white to-[#faf3fd]/40">
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-montserrat">
                  Are you ready to make a difference? At Valexity Technologies,
                  we provide a platform where your skills can shine, your ideas
                  are valued, and your career can flourish. Check out our open
                  positions to see how you can become part of a team that&apos;s
                  redefining what&apos;s possible in technology.
                </p>

                <div className="pt-4 border-t border-[#edd5f8] flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs font-bold text-slate-500">
                    Direct HR Intake: hr@valexity.com
                  </span>
                  <a
                    href="mailto:hr@valexity.com"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#9d3ee0] via-[#af52de] to-[#7e22ce] hover:from-[#8b2fd6] hover:to-[#6b21a8] text-white font-bold text-xs shadow-lg shadow-[#af52de]/30 transition-all group/btn"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Apply</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 4. INTERACTIVE HIRING JOURNEY DECK (RULES WHILE APPLYING) */}
      {/* ========================================================= */}
      <section
        id="rules-while-applying"
        className="scroll-mt-24 pb-16 px-6 md:px-12 lg:px-20 relative z-10"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            className="bg-white rounded-[32px] shadow-2xl border border-[#edd5f8] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
          >
            {/* LEFT PANEL: Active Step Spotlight (5 Cols) */}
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
                  <span>{activeRule.tag}</span>
                </span>

                <div className="w-14 h-14 rounded-2xl bg-[#af52de] text-white flex items-center justify-center shadow-lg shadow-[#af52de]/40 border border-white/25">
                  <ActiveIcon className="w-7 h-7" />
                </div>

                <div className="space-y-3">
                  <h3 className="text-2xl sm:text-3xl font-extrabold font-montserrat leading-tight">
                    {activeRule.title}
                  </h3>
                  <p className="text-purple-100/95 text-xs sm:text-[14px] font-montserrat leading-relaxed">
                    {activeRule.desc}
                  </p>
                </div>

                <div className="space-y-2.5 pt-2">
                  {activeRule.highlights.map((item) => (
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
                <a
                  href="mailto:hr@valexity.com"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#7e22ce] hover:bg-[#faf3fd] font-bold text-xs sm:text-sm shadow-lg transition-all duration-200 group"
                >
                  <span>Apply via Email</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
                <Link
                  to="/locations"
                  className="text-xs font-semibold text-purple-200 hover:text-white underline transition-colors"
                >
                  View Office Locations →
                </Link>
              </div>
            </div>

            {/* RIGHT PANEL: 6 Hiring Rules Selector (7 Cols) */}
            <div className="lg:col-span-7 p-6 sm:p-10 bg-white flex flex-col justify-center">
              <div className="mb-6">
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#af52de]">
                  Transparent Candidate Journey
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold font-montserrat text-slate-900 mt-1">
                  Rules While Applying
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Select any stage below to see what happens from submitting your resume to your first day at Valexity.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {applyingRules.map((rule, idx) => {
                  const isSelected = activeRuleIdx === idx;
                  const RuleIcon = rule.icon;

                  return (
                    <button
                      key={rule.id}
                      type="button"
                      onClick={() => setActiveRuleIdx(idx)}
                      onMouseEnter={() => setActiveRuleIdx(idx)}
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
                        <RuleIcon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#af52de] block">
                          {rule.number} • {rule.tag.split("•")[1]?.trim() || "STEP"}
                        </span>
                        <h4 className="text-sm font-extrabold text-slate-900 leading-snug mt-0.5">
                          {rule.title}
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
      {/* 5. INTERACTIVE 3D LIFE & CULTURE AT VALEXITY              */}
      {/* ========================================================= */}
      <section className="py-16 sm:py-20 px-6 md:px-12 lg:px-20 bg-[#faf3fd]/50 border-y border-[#edd5f8]/70 relative overflow-hidden">
        <PurpleBackgroundRings top="8%" left="85%" opacity={0.06} />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs uppercase font-bold tracking-widest text-[#af52de]">
              Interactive 3D Culture Showcase
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-montserrat text-slate-900 mt-2">
              Life &amp; Growth{" "}
              <span className="text-[#af52de] relative inline-block">
                At Valexity
                <PurpleCurvedUnderline />
              </span>
            </h2>
            <p className="text-slate-600 font-montserrat text-sm sm:text-base mt-6 leading-relaxed">
              Move your cursor over the 3D stage or explore each pillar to see
              what makes working at Valexity rewarding from day one.
            </p>
          </div>

          <Careers3DExperience />
        </div>
      </section>

      {/* ========================================================= */}
      {/* 6. BOTTOM APPLY CTA BANNER                                */}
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
                <Briefcase className="w-3.5 h-3.5" />
                <span>Careers • hr@valexity.com</span>
              </span>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-montserrat leading-tight">
                Ready to shine and flourish at Valexity Technologies?
              </h3>
              <p className="text-purple-100/85 text-sm sm:text-base font-montserrat">
                Send your resume and cover letter directly to our hiring team or reach out with questions about open roles.
              </p>
            </div>

            <div className="relative z-10 flex flex-wrap items-center justify-center gap-4 shrink-0">
              <a
                href="mailto:hr@valexity.com"
                className="px-7 py-3.5 rounded-full bg-[#af52de] hover:bg-[#9a35cc] text-white font-bold text-sm shadow-lg shadow-[#af52de]/40 transition-all flex items-center gap-2 group"
              >
                <Mail className="w-4 h-4" />
                <span>Apply Now</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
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
