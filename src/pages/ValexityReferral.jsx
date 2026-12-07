import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ReferralHero3D from "../components/ReferralHero3D";
import {
  Handshake,
  BadgeDollarSign,
  FileDown,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  PlayCircle,
  Sparkles,
  Users,
  ShieldCheck,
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
      <linearGradient id="valexityAf52deCurveReferral" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#7e22ce" />
        <stop offset="50%" stopColor="#af52de" />
        <stop offset="100%" stopColor="#d978fc" />
      </linearGradient>
    </defs>
    <path
      d="M0,50 Q125,0 250,50"
      stroke="url(#valexityAf52deCurveReferral)"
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

const referralPrograms = [
  {
    id: "referral-partner",
    number: "01",
    tag: "CLIENT INTRODUCTIONS",
    title: "Referral",
    icon: Handshake,
    formUrl:
      "https://www.valexity.com/ValexityReferralPartnerAgreementv1.3(12.10.25).pdf",
    formFileLabel: "Valexity Referral Partner Agreement v1.3",
    desc: "Our Referral Partner Program is designed for businesses and professionals who want to collaborate with Valexity by referring clients in need of our IT, Digital, and or Telecom services. When you refer a customer who becomes a Valexity client, you earn a referral reward based on the value of the project.",
    highlights: [
      "Open to Businesses & Industry Professionals",
      "Covers IT, Digital & Telecom Client Referrals",
      "Reward Scaled to Total Project Value",
    ],
  },
  {
    id: "commission-program",
    number: "02",
    tag: "RECURRING REWARDS",
    title: "Commission",
    icon: BadgeDollarSign,
    formUrl:
      "https://www.valexity.com/ValexityCommissionProgramv1.3(12.10.25).pdf",
    formFileLabel: "Valexity Commission Program v1.3",
    desc: "Valexity’s Commission Program rewards partners who contribute directly to new business opportunities or service upgrades. This program applies to team members who generate leads, close new projects, or upsell additional services during client interactions. Payout is based on recurring projects or services.",
    highlights: [
      "Rewards Lead Generation, Closings & Upsells",
      "Applies to New Opportunities & Service Upgrades",
      "Payout Based on Recurring Projects or Services",
    ],
  },
];

export default function ValexityReferral() {
  const [hoveredCardId, setHoveredCardId] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-800 font-montserrat selection:bg-[#af52de] selection:text-white overflow-x-hidden">
      <Navbar />

      {/* ========================================================= */}
      {/* 1. SPLIT 3D HERO SECTION (Matching Reference Aesthetic)   */}
      {/* ========================================================= */}
      <section className="relative px-6 md:px-12 lg:px-20 overflow-hidden bg-gradient-to-br from-[#faf5ff] via-[#fcfaff] to-[#ede9fe]/85 border-b border-[#edd5f8]">
        {/* Ambient Lavender/Purple Radial Glows */}
        <div
          className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#af52de]/10 blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute top-0 right-0 w-[460px] h-[460px] rounded-full bg-[#d978fc]/15 blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        {/* Sweeping Bottom Dotted Particle Wave Mesh */}
        <svg
          className="absolute bottom-0 left-0 right-0 w-full h-[170px] sm:h-[210px] pointer-events-none z-10 opacity-45"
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

        <div className="max-w-7xl mx-auto pt-10 sm:pt-14 pb-10 sm:pb-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center relative z-20">
          {/* LEFT HERO CONTENT (6 Cols) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="lg:col-span-6 space-y-5 text-center lg:text-left"
          >
            {/* Eyebrow Badge + Purple Line */}
            <div className="inline-flex items-center justify-center lg:justify-start gap-3">
              <div className="inline-flex items-center gap-2 bg-[#f3e8ff] border border-[#d8b4fe]/70 text-[#7e22ce] px-4 py-1.5 rounded-full text-xs font-bold shadow-2xs">
                <Handshake className="w-4 h-4 text-[#9333ea]" />
                <span>Partner With Valexity</span>
              </div>
              <span className="w-10 h-[2px] bg-[#af52de] rounded-full hidden sm:inline-block" />
            </div>

            {/* Bold Two-Line Headline matching Site Density */}
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-black font-montserrat tracking-tight leading-[1.1] text-[#2a0942]">
              Referral &amp; Partner
              <br />
              <span className="relative inline-block mt-1">
                <span className="bg-gradient-to-r from-[#7e22ce] via-[#af52de] to-[#ec4899] bg-clip-text text-transparent">
                  Program
                </span>
                <PurpleCurvedUnderline className="!bottom-[-10px] sm:!bottom-[-13px] !h-[12px] sm:!h-[15px]" />
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-base lg:text-[17px] text-slate-600 font-montserrat font-medium leading-relaxed max-w-xl mx-auto lg:mx-0 pt-2">
              Bring new business opportunities to Valexity across{" "}
              <strong className="text-[#7e22ce] font-bold">
                IT, Digital, and Telecom services
              </strong>{" "}
              and earn project-value rewards or recurring commissions together.
            </p>

            {/* Quick Value Highlights (Balances Left Vertical Density) */}
            <div className="space-y-2.5 text-left inline-block text-xs sm:text-sm font-montserrat pt-1">
              {[
                "Project-value referral rewards when introduced clients onboard",
                "Recurring commission payouts on leads, closings & service upgrades",
                "Instant official PDF Partner & Commission agreements available below",
              ].map((point) => (
                <div key={point} className="flex items-center gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-[#af52de]/15 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#af52de]" />
                  </div>
                  <span className="font-medium text-slate-700">{point}</span>
                </div>
              ))}
            </div>

            {/* Dual Pill CTAs matching reference */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <a
                href="#programs"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#6b21a8] via-[#7e22ce] to-[#9d3ee0] hover:from-[#581c87] hover:to-[#7e22ce] text-white font-bold text-xs sm:text-sm shadow-lg shadow-[#af52de]/35 transition-all duration-200 group"
              >
                <span>Become a Referral Partner</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-slate-300 hover:border-[#af52de] bg-white/85 backdrop-blur-xs hover:bg-[#faf3fd] text-slate-800 hover:text-[#7e22ce] font-bold text-xs sm:text-sm transition-all duration-200 shadow-xs"
              >
                <PlayCircle className="w-4 h-4 text-[#7e22ce]" />
                <span>How It Works</span>
              </a>
            </div>
          </motion.div>

          {/* RIGHT 3D ANIMATED SHOWCASE SCENE (6 Cols) */}
          <div className="lg:col-span-6 w-full">
            <ReferralHero3D />
          </div>
        </div>

        {/* BOTTOM 4-PILLAR PARTNER HIGHLIGHTS BAR INSIDE HERO */}
        <div className="max-w-7xl mx-auto pb-10 relative z-20">
          <div className="pt-6 border-t border-[#edd5f8] grid grid-cols-2 lg:grid-cols-4 gap-5 bg-white/75 backdrop-blur-md rounded-2xl px-4 sm:px-6 py-4 shadow-xs border border-[#edd5f8]/70">
            {[
              { icon: Handshake, title: "Partner Program", sub: "Client introductions" },
              { icon: BadgeDollarSign, title: "Recurring Pay", sub: "Project & service tier" },
              { icon: ShieldCheck, title: "All 3 Domains", sub: "IT, Digital & Telecom" },
              { icon: FileDown, title: "Instant Forms", sub: "PDF v1.3 downloads" },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`flex items-center justify-start gap-3.5 px-1 sm:px-4 ${
                    idx > 0 ? "lg:border-l lg:border-[#edd5f8]/80" : ""
                  }`}
                >
                  <div className="w-11 h-11 rounded-full bg-[#faf3fd] border border-[#edd5f8] text-[#7e22ce] flex items-center justify-center shrink-0 shadow-2xs">
                    <Icon className="w-5 h-5 stroke-[2]" />
                  </div>
                  <div>
                    <p className="text-sm font-black text-slate-900 leading-tight">
                      {item.title}
                    </p>
                    <p className="text-xs font-medium text-slate-500 mt-0.5">
                      {item.sub}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 2. REFERRAL & COMMISSION SMOOTH HOVER-MORPHING CARDS      */}
      {/* ========================================================= */}
      <section
        id="programs"
        className="scroll-mt-20 py-14 sm:py-16 px-6 md:px-12 lg:px-20 bg-[#faf3fd]/50 border-b border-[#edd5f8]/70 relative overflow-hidden"
      >
        <PurpleBackgroundRings top="8%" left="85%" opacity={0.06} />
        <PurpleBackgroundRings top="62%" left="3%" opacity={0.05} />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs uppercase font-bold tracking-widest text-[#af52de]">
              Official Partner Agreements
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-montserrat text-slate-900 mt-2">
              Referral &amp;{" "}
              <span className="text-[#af52de] relative inline-block">
                Commission Forms
                <PurpleCurvedUnderline />
              </span>
            </h2>
          </div>
          <div
            onMouseLeave={() => setHoveredCardId(null)}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch"
          >
            {referralPrograms.map((prog, idx) => {
              const isActive = hoveredCardId
                ? hoveredCardId === prog.id
                : idx === 0;
              const IconComp = prog.icon;

              return (
                <motion.div
                  key={prog.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="h-full"
                >
                  <div
                    onMouseEnter={() => setHoveredCardId(prog.id)}
                    className={`relative h-full rounded-[28px] border-2 transition-[transform,border-color,box-shadow] duration-300 ease-out flex flex-col justify-between overflow-hidden bg-white ${
                      isActive
                        ? "border-[#af52de] shadow-[0_20px_45px_-10px_rgba(175,82,222,0.34)] -translate-y-1.5"
                        : "border-[#edd5f8] shadow-[0_8px_24px_-10px_rgba(175,82,222,0.12)] translate-y-0"
                    }`}
                  >
                    {/* Top Header with Smooth Crossfading Gradient Layer */}
                    <div className="relative p-7 sm:p-8 pb-10 overflow-hidden">
                      <div
                        className={`absolute inset-0 bg-gradient-to-br from-[#170425] via-[#2a0942] to-[#4c1d95] transition-opacity duration-300 ease-out pointer-events-none ${
                          isActive ? "opacity-100" : "opacity-0"
                        }`}
                      />
                      <div
                        className={`absolute -top-8 -right-8 w-40 h-40 bg-[#af52de]/30 rounded-full blur-2xl transition-opacity duration-300 pointer-events-none ${
                          isActive ? "opacity-100" : "opacity-0"
                        }`}
                      />

                      <div className="flex items-center justify-between gap-3 relative z-10 mb-5">
                        <div
                          className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-colors duration-300 ${
                            isActive
                              ? "bg-white/15 backdrop-blur-md border border-white/25 text-white"
                              : "bg-[#faf5ff] border border-purple-200/80 text-[#af52de]"
                          }`}
                        >
                          <IconComp className="w-6 h-6 stroke-[2]" />
                        </div>
                        <span
                          className={`text-[10px] font-extrabold uppercase tracking-wider px-3.5 py-1.5 rounded-full transition-colors duration-300 ${
                            isActive
                              ? "bg-white/15 text-[#e9d5ff] border border-white/20"
                              : "bg-[#faf3fd] text-[#af52de] border border-[#edd5f8]"
                          }`}
                        >
                          {prog.number} • {prog.tag}
                        </span>
                      </div>

                      <div className="relative z-10">
                        <h3
                          className={`text-2xl sm:text-3xl font-black font-montserrat tracking-tight leading-snug mb-3 transition-colors duration-300 ${
                            isActive ? "text-white" : "text-slate-900"
                          }`}
                        >
                          {prog.title}
                        </h3>
                        <p
                          className={`text-sm sm:text-[15px] font-montserrat leading-relaxed transition-colors duration-300 ${
                            isActive ? "text-purple-100/95" : "text-slate-600"
                          }`}
                        >
                          {prog.desc}
                        </p>
                        <div
                          className={`w-10 h-1 rounded-full mt-4 bg-[#af52de] transition-opacity duration-300 ${
                            isActive ? "opacity-100" : "opacity-0"
                          }`}
                        />
                      </div>
                    </div>

                    {/* Bottom Curved White Body */}
                    <div
                      className={`flex flex-col justify-between flex-1 bg-white rounded-t-[28px] p-7 sm:p-8 pt-6 -mt-4 relative z-20 transition-shadow duration-300 ${
                        isActive
                          ? "shadow-[0_-10px_25px_-5px_rgba(23,4,37,0.18)]"
                          : "border-t border-[#faf3fd]"
                      }`}
                    >
                      <div className="space-y-3 mb-7">
                        {prog.highlights.map((bullet, bIdx) => (
                          <div
                            key={bIdx}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 font-montserrat font-medium"
                          >
                            <div className="w-5 h-5 rounded-full bg-[#faf5ff] border border-purple-200 text-[#af52de] flex items-center justify-center shrink-0 mt-0.5">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#af52de]" />
                            </div>
                            <span>{bullet}</span>
                          </div>
                        ))}
                      </div>

                      <div className="space-y-2.5">
                        <p className="text-[11px] font-semibold text-slate-400 text-center">
                          Official Document: {prog.formFileLabel} (PDF)
                        </p>
                        <a
                          href={prog.formUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`relative overflow-hidden w-full py-3.5 px-6 rounded-full font-montserrat font-bold text-xs sm:text-sm tracking-wide flex items-center justify-center gap-2 group transition-colors duration-300 ${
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
                          <FileDown className="relative z-10 w-4 h-4" />
                          <span className="relative z-10">Download Form</span>
                          <ArrowRight className="relative z-10 w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 4. HOW OUR PARTNER PROGRAM WORKS (3 STEPS)                */}
      {/* ========================================================= */}
      <section id="how-it-works" className="scroll-mt-20 py-16 px-6 md:px-12 lg:px-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs uppercase font-bold tracking-widest text-[#af52de]">
              Simple Partnership Workflow
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-montserrat text-slate-900 mt-2">
              Three Steps To{" "}
              <span className="text-[#af52de] relative inline-block">
                Partner Rewards
                <PurpleCurvedUnderline />
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                num: "01",
                icon: FileDown,
                title: "Download & Review Form",
                desc: "Choose either the Referral Partner Agreement or the Commission Program document and review the terms.",
              },
              {
                num: "02",
                icon: Users,
                title: "Refer or Introduce",
                desc: "Connect businesses needing Managed IT, Cybersecurity, Web Design, or Telecom solutions with Valexity.",
              },
              {
                num: "03",
                icon: TrendingUp,
                title: "Earn Rewards & Payouts",
                desc: "Receive project-value referral rewards or recurring commissions as projects close and services launch.",
              },
            ].map((step) => {
              const StepIcon = step.icon;
              return (
                <div
                  key={step.num}
                  className="bg-[#faf3fd]/50 rounded-2xl p-6 sm:p-7 border border-[#edd5f8] hover:border-[#af52de] transition-colors flex flex-col justify-between gap-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-2xl bg-white border border-[#edd5f8] text-[#af52de] flex items-center justify-center shadow-xs">
                      <StepIcon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-black text-[#af52de] bg-white px-3 py-1 rounded-full border border-[#edd5f8]">
                      STEP {step.num}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 5. BOTTOM PARTNER CTA BANNER                              */}
      {/* ========================================================= */}
      <section className="pb-16 px-6 md:px-12 lg:px-20">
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
                <Sparkles className="w-3.5 h-3.5" />
                <span>Valexity Partner Network</span>
              </span>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-montserrat leading-tight">
                Have a client referral or partner question?
              </h3>
              <p className="text-purple-100/85 text-sm sm:text-base font-montserrat">
                Connect with our partnerships team to submit a completed agreement or introduce a new business opportunity.
              </p>
            </div>

            <div className="relative z-10 flex flex-wrap items-center justify-center gap-4 shrink-0">
              <Link
                to="/contact"
                className="px-7 py-3.5 rounded-full bg-[#af52de] hover:bg-[#9a35cc] text-white font-bold text-sm shadow-lg shadow-[#af52de]/40 transition-all flex items-center gap-2 group"
              >
                <span>Submit Referral</span>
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
