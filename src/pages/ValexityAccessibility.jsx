import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  Eye,
  CheckCircle2,
  AlertCircle,
  Code2,
  MessageSquare,
  Scale,
  ClipboardCheck,
  Mail,
  PhoneCall,
  ArrowRight,
  ExternalLink,
  Keyboard,
  ShieldCheck,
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
      <linearGradient id="valexityAf52deCurveAccess" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#7e22ce" />
        <stop offset="50%" stopColor="#af52de" />
        <stop offset="100%" stopColor="#d978fc" />
      </linearGradient>
    </defs>
    <path
      d="M0,50 Q125,0 250,50"
      stroke="url(#valexityAf52deCurveAccess)"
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

const tocSections = [
  { id: "conformance-status", number: "01", title: "Conformance Status" },
  { id: "known-limitations", number: "02", title: "Known Limitations" },
  { id: "technical-approach", number: "03", title: "Technical Approach" },
  { id: "feedback-contact", number: "04", title: "Feedback & Contact" },
  { id: "formal-complaints", number: "05", title: "Formal Complaints" },
  { id: "assessment-approach", number: "06", title: "Assessment Approach" },
];

export default function ValexityAccessibility() {
  const [activeSection, setActiveSection] = useState(tocSections[0].id);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const scrollToSection = (id) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 font-montserrat selection:bg-[#af52de] selection:text-white overflow-x-hidden">
      <Navbar />

      {/* ========================================================= */}
      {/* 1. HERO BANNER (Matching Legal & Policy Pages)            */}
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
              src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&w=1600&q=80"
              alt="Valexity Accessibility Commitment"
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
                <linearGradient id="purpleAccessBannerSwoop" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#7e22ce" />
                  <stop offset="50%" stopColor="#681b99" />
                  <stop offset="100%" stopColor="#4a0e70" />
                </linearGradient>
                <linearGradient id="purpleAccessEdgeGlow" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#c084fc" stopOpacity="0.85" />
                  <stop offset="50%" stopColor="#d978fc" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#7e22ce" stopOpacity="0.4" />
                </linearGradient>
              </defs>

              <path
                d="M 0,0 L 320,0 C 370,80 410,160 480,240 C 505,270 525,300 545,320 L 0,320 Z"
                fill="url(#purpleAccessBannerSwoop)"
              />
              <path
                d="M 320,0 C 370,80 410,160 480,240 C 505,270 525,300 545,320"
                stroke="url(#purpleAccessEdgeGlow)"
                strokeWidth="3.5"
                fill="none"
              />
              <path
                d="M 850,320 C 920,320 970,290 1000,240 L 1000,320 Z"
                fill="url(#purpleAccessBannerSwoop)"
              />
              <path
                d="M 850,320 C 920,320 970,290 1000,240"
                stroke="url(#purpleAccessEdgeGlow)"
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
                <span className="w-2 h-2 rounded-full bg-[#d978fc] shadow-[0_0_8px_#d978fc]" />
                <span>WCAG 2.2 Level AA • Inclusive Digital Access</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight font-montserrat text-white uppercase drop-shadow-md leading-tight">
                ACCESSIBILITY STATEMENT
              </h1>

              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-purple-100/90 font-montserrat">
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
                <span className="text-purple-300">&gt;</span>
                <span className="text-white font-semibold">Accessibility</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 2. INTRO HEADER & WCAG HIGHLIGHTS                         */}
      {/* ========================================================= */}
      <section className="pt-8 sm:pt-10 pb-10 px-6 md:px-12 lg:px-20 text-center relative">
        <div className="max-w-7xl mx-auto text-center">
          <PurpleBackgroundRings top="-10px" left="5%" opacity={0.06} />

          <div className="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-[#af52de] mb-3 relative z-10">
            <span>Last updated: July 27, 2025</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-montserrat text-slate-900 tracking-tight relative z-10">
            ACCESSIBILITY{" "}
            <span className="text-[#af52de] relative inline-block">
              STATEMENT
              <PurpleCurvedUnderline />
            </span>
          </h2>

          <p className="text-slate-600 font-montserrat text-sm sm:text-base max-w-3xl mx-auto mt-7 leading-relaxed relative z-10">
            Valexity Technologies is committed to ensuring that our website is
            accessible to people with disabilities. We strive to conform to the{" "}
            <strong className="text-[#af52de]">
              Web Content Accessibility Guidelines (WCAG) 2.2, Level AA
            </strong>
            , published by the World Wide Web Consortium (W3C).
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 mt-8 relative z-10">
            {[
              { icon: Eye, title: "WCAG 2.2 AA", sub: "Target conformance level" },
              { icon: Keyboard, title: "Keyboard Ready", sub: "Visible focus indicators" },
              { icon: ShieldCheck, title: "4.5:1 Contrast", sub: "WCAG 1.4.3 compliant" },
              { icon: MessageSquare, title: "2 Business Days", sub: "Barrier response SLA" },
            ].map((pill) => {
              const Icon = pill.icon;
              return (
                <div
                  key={pill.title}
                  className="bg-[#faf3fd]/70 rounded-2xl p-4 border border-[#edd5f8] flex flex-col items-center justify-center text-center shadow-2xs"
                >
                  <div className="w-8 h-8 rounded-xl bg-white border border-purple-200/70 text-[#af52de] flex items-center justify-center mb-2 shadow-xs">
                    <Icon className="w-4 h-4" />
                  </div>
                  <p className="text-xs font-extrabold text-slate-900">{pill.title}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">{pill.sub}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 3. STICKY TOC SIDEBAR + STATEMENT SECTIONS                */}
      {/* ========================================================= */}
      <section className="pb-20 px-6 md:px-12 lg:px-20 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT SIDEBAR */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
              <div className="bg-white rounded-3xl border border-[#edd5f8] p-6 shadow-lg">
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-purple-100">
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-900">
                    Statement Sections
                  </h3>
                  <span className="text-[10px] font-bold text-[#af52de] bg-[#faf3fd] px-2.5 py-0.5 rounded-full border border-[#edd5f8]">
                    {tocSections.length} Sections
                  </span>
                </div>
                <nav className="space-y-1.5">
                  {tocSections.map((sec) => {
                    const isActive = activeSection === sec.id;
                    return (
                      <button
                        key={sec.id}
                        type="button"
                        onClick={() => scrollToSection(sec.id)}
                        className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs sm:text-[13px] font-semibold transition-all flex items-center gap-3 cursor-pointer ${
                          isActive
                            ? "bg-[#af52de] text-white shadow-md shadow-[#af52de]/25"
                            : "text-slate-600 hover:bg-[#faf3fd] hover:text-[#af52de]"
                        }`}
                      >
                        <span
                          className={`text-[11px] font-extrabold ${
                            isActive ? "text-purple-100" : "text-[#af52de]"
                          }`}
                        >
                          {sec.number}
                        </span>
                        <span className="truncate">{sec.title}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Accessibility Support Desk Card */}
              <div className="rounded-3xl bg-gradient-to-br from-[#170425] via-[#2a0942] to-[#7e22ce] p-6 text-white shadow-xl border border-[#af52de]/30 relative overflow-hidden">
                <div className="absolute -right-10 -top-10 w-36 h-36 rounded-full border-[12px] border-white/10 pointer-events-none" />
                <div className="relative z-10 space-y-3">
                  <span className="inline-block text-[10px] font-extrabold uppercase tracking-widest text-[#d978fc] bg-white/10 px-3 py-1 rounded-full border border-white/15">
                    Accessibility Feedback
                  </span>
                  <h4 className="text-lg font-extrabold font-montserrat">
                    Encountered an Accessibility Barrier?
                  </h4>
                  <p className="text-xs text-purple-100/90 leading-relaxed">
                    Please let us know right away. We aim to respond to accessibility feedback within <strong>2 business days</strong>.
                  </p>
                  <div className="space-y-2 pt-2 text-xs">
                    <a
                      href="mailto:info@valexity.com"
                      className="flex items-center gap-2 text-white hover:text-[#d978fc] transition font-semibold"
                    >
                      <Mail className="w-4 h-4 text-[#d978fc] shrink-0" />
                      <span>info@valexity.com</span>
                    </a>
                    <a
                      href="tel:+13123004207"
                      className="flex items-center gap-2 text-white hover:text-[#d978fc] transition font-semibold"
                    >
                      <PhoneCall className="w-4 h-4 text-[#d978fc] shrink-0" />
                      <span>(312) 300-4207</span>
                    </a>
                  </div>
                  <div className="pt-2">
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#7e22ce] hover:bg-[#faf3fd] font-bold text-xs shadow-md transition-all"
                    >
                      <span>Open Contact Form</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </aside>

            {/* RIGHT MAIN CONTENT */}
            <main id="main-content" className="lg:col-span-8 space-y-6">
              {/* 1. Conformance Status */}
              <article
                id="conformance-status"
                className="scroll-mt-24 bg-white rounded-3xl p-6 sm:p-8 border border-[#edd5f8] shadow-sm space-y-4"
              >
                <div className="flex items-center gap-3.5 pb-4 border-b border-purple-100">
                  <div className="w-11 h-11 rounded-2xl bg-[#faf3fd] border border-[#edd5f8] text-[#af52de] flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#af52de]">
                      Section 01
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold font-montserrat text-slate-900">
                      Conformance Status
                    </h2>
                  </div>
                </div>

                <p className="text-xs sm:text-[14px] text-slate-600 leading-relaxed">
                  We are actively working toward full WCAG 2.2 AA conformance. Current measures implemented include:
                </p>

                <ul className="space-y-2.5">
                  {[
                    <>Semantic HTML landmarks (<code className="text-[#7e22ce] bg-[#faf3fd] px-1.5 py-0.5 rounded">header</code>, <code className="text-[#7e22ce] bg-[#faf3fd] px-1.5 py-0.5 rounded">main</code>, <code className="text-[#7e22ce] bg-[#faf3fd] px-1.5 py-0.5 rounded">footer</code>, <code className="text-[#7e22ce] bg-[#faf3fd] px-1.5 py-0.5 rounded">nav</code>) for screen reader navigation.</>,
                    "Keyboard-navigable interface with visible focus indicators on all interactive elements.",
                    "A “Skip to main content” link at the top of every page.",
                    <>Descriptive <code className="text-[#7e22ce] bg-[#faf3fd] px-1.5 py-0.5 rounded">alt</code> text on informative images; decorative images are hidden from assistive technology.</>,
                    <>Accessible form labels linked to their input fields using <code className="text-[#7e22ce] bg-[#faf3fd] px-1.5 py-0.5 rounded">htmlFor</code> / <code className="text-[#7e22ce] bg-[#faf3fd] px-1.5 py-0.5 rounded">id</code> associations.</>,
                    <>Form error and status messages announced to screen readers via <code className="text-[#7e22ce] bg-[#faf3fd] px-1.5 py-0.5 rounded">role=&quot;alert&quot;</code> and <code className="text-[#7e22ce] bg-[#faf3fd] px-1.5 py-0.5 rounded">aria-live</code>.</>,
                    <>Navigation menus marked with <code className="text-[#7e22ce] bg-[#faf3fd] px-1.5 py-0.5 rounded">aria-label</code> to distinguish primary navigation from footer navigation.</>,
                    "Color contrast ratios meeting the WCAG 1.4.3 minimum (4.5:1 for normal text).",
                    "An on-page accessibility widget for user-adjustable preferences (font size, contrast, etc.).",
                  ].map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 bg-[#faf3fd]/50 border border-[#edd5f8] rounded-xl px-4 py-2.5 text-xs sm:text-[13.5px] text-slate-700 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#af52de] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>

              {/* 2. Known Limitations */}
              <article
                id="known-limitations"
                className="scroll-mt-24 bg-white rounded-3xl p-6 sm:p-8 border border-[#edd5f8] shadow-sm space-y-4"
              >
                <div className="flex items-center gap-3.5 pb-4 border-b border-purple-100">
                  <div className="w-11 h-11 rounded-2xl bg-[#faf3fd] border border-[#edd5f8] text-[#af52de] flex items-center justify-center shrink-0">
                    <AlertCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#af52de]">
                      Section 02
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold font-montserrat text-slate-900">
                      Known Limitations
                    </h2>
                  </div>
                </div>

                <p className="text-xs sm:text-[14px] text-slate-600 leading-relaxed">
                  We are aware of the following areas that may not fully conform and are working to address them:
                </p>

                <ul className="space-y-2.5">
                  {[
                    "Some older embedded PDF documents may not be fully accessible. Text equivalents are being added on a rolling basis.",
                    "The hover-only service mega-menu in the header does not currently support full keyboard disclosure. A keyboard-accessible version is planned.",
                  ].map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 bg-[#faf3fd]/50 border border-[#edd5f8] rounded-xl px-4 py-2.5 text-xs sm:text-[13.5px] text-slate-700 leading-relaxed"
                    >
                      <AlertCircle className="w-4 h-4 text-[#af52de] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>

              {/* 3. Technical Approach */}
              <article
                id="technical-approach"
                className="scroll-mt-24 bg-white rounded-3xl p-6 sm:p-8 border border-[#edd5f8] shadow-sm space-y-4"
              >
                <div className="flex items-center gap-3.5 pb-4 border-b border-purple-100">
                  <div className="w-11 h-11 rounded-2xl bg-[#faf3fd] border border-[#edd5f8] text-[#af52de] flex items-center justify-center shrink-0">
                    <Code2 className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#af52de]">
                      Section 03
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold font-montserrat text-slate-900">
                      Technical Approach
                    </h2>
                  </div>
                </div>

                <p className="text-xs sm:text-[14px] text-slate-600 leading-relaxed">
                  This website is built with Next.js (React) and follows accessibility-first development practices. We use the WCAG 2.2 success criteria as our testing standard across the following conformance levels: <strong>Perceivable</strong>, <strong>Operable</strong>, <strong>Understandable</strong>, and <strong>Robust</strong>.
                </p>
              </article>

              {/* 4. Feedback and Contact */}
              <article
                id="feedback-contact"
                className="scroll-mt-24 bg-white rounded-3xl p-6 sm:p-8 border border-[#edd5f8] shadow-sm space-y-4"
              >
                <div className="flex items-center gap-3.5 pb-4 border-b border-purple-100">
                  <div className="w-11 h-11 rounded-2xl bg-[#faf3fd] border border-[#edd5f8] text-[#af52de] flex items-center justify-center shrink-0">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#af52de]">
                      Section 04
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold font-montserrat text-slate-900">
                      Feedback and Contact
                    </h2>
                  </div>
                </div>

                <p className="text-xs sm:text-[14px] text-slate-600 leading-relaxed">
                  We welcome feedback on the accessibility of our website. If you experience any barriers, please contact us and we will work to address the issue promptly:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <a
                    href="mailto:info@valexity.com"
                    className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-[#faf3fd]/70 border border-[#edd5f8] hover:border-[#af52de] transition-colors text-xs font-bold text-slate-800"
                  >
                    <Mail className="w-4 h-4 text-[#af52de] shrink-0" />
                    <span className="truncate">info@valexity.com</span>
                  </a>
                  <a
                    href="tel:+13123004207"
                    className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-[#faf3fd]/70 border border-[#edd5f8] hover:border-[#af52de] transition-colors text-xs font-bold text-slate-800"
                  >
                    <PhoneCall className="w-4 h-4 text-[#af52de] shrink-0" />
                    <span>(312) 300-4207</span>
                  </a>
                  <Link
                    to="/contact"
                    className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-[#faf3fd]/70 border border-[#edd5f8] hover:border-[#af52de] transition-colors text-xs font-bold text-[#7e22ce]"
                  >
                    <ArrowRight className="w-4 h-4 text-[#af52de] shrink-0" />
                    <span>valexity.com/contact</span>
                  </Link>
                </div>

                <p className="text-xs sm:text-[14px] text-slate-600 leading-relaxed">
                  We aim to respond to accessibility feedback within <strong>2 business days</strong>.
                </p>
              </article>

              {/* 5. Formal Complaints */}
              <article
                id="formal-complaints"
                className="scroll-mt-24 bg-white rounded-3xl p-6 sm:p-8 border border-[#edd5f8] shadow-sm space-y-4"
              >
                <div className="flex items-center gap-3.5 pb-4 border-b border-purple-100">
                  <div className="w-11 h-11 rounded-2xl bg-[#faf3fd] border border-[#edd5f8] text-[#af52de] flex items-center justify-center shrink-0">
                    <Scale className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#af52de]">
                      Section 05
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold font-montserrat text-slate-900">
                      Formal Complaints
                    </h2>
                  </div>
                </div>

                <p className="text-xs sm:text-[14px] text-slate-600 leading-relaxed">
                  If you are not satisfied with our response, you may contact the{" "}
                  <a
                    href="https://www.ada.gov/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#af52de] hover:text-[#7e22ce] font-bold underline inline-flex items-center gap-1"
                  >
                    <span>U.S. Department of Justice ADA Information Line</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>{" "}
                  at <strong>1-800-514-0301</strong> (voice) or{" "}
                  <strong>1-800-514-0383</strong> (TTY).
                </p>
              </article>

              {/* 6. Assessment Approach */}
              <article
                id="assessment-approach"
                className="scroll-mt-24 bg-white rounded-3xl p-6 sm:p-8 border border-[#edd5f8] shadow-sm space-y-4"
              >
                <div className="flex items-center gap-3.5 pb-4 border-b border-purple-100">
                  <div className="w-11 h-11 rounded-2xl bg-[#faf3fd] border border-[#edd5f8] text-[#af52de] flex items-center justify-center shrink-0">
                    <ClipboardCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#af52de]">
                      Section 06
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold font-montserrat text-slate-900">
                      Assessment Approach
                    </h2>
                  </div>
                </div>

                <p className="text-xs sm:text-[14px] text-slate-600 leading-relaxed">
                  Valexity Technologies assesses the accessibility of this website through self-evaluation and periodic third-party audits. Testing is performed using:
                </p>

                <ul className="space-y-2.5">
                  {[
                    "Browser developer tools (Chrome Accessibility Tree, Lighthouse audits)",
                    "Screen readers (NVDA on Windows, VoiceOver on macOS/iOS)",
                    "Keyboard-only navigation testing",
                  ].map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 bg-[#faf3fd]/50 border border-[#edd5f8] rounded-xl px-4 py-2.5 text-xs sm:text-[13.5px] text-slate-700 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#af52de] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2 border-t border-purple-100 text-xs font-semibold text-slate-500">
                  This statement was prepared on <strong className="text-slate-800">July 27, 2025</strong>.
                </div>
              </article>
            </main>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
