import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  PhoneCall,
  Mail,
  MapPin,
  CheckCircle2,
  Shield,
  ChevronDown,
  Headphones,
  TrendingUp,
  Award,
  Zap,
  Activity,
  Server,
  Database,
  Lock,
  Radio,
  ArrowRight,
  Clock,
} from "lucide-react";

// Primary Brand Colors (#af52de)
const BRAND = {
  primary: "#af52de",
  hover: "#9a35cc",
  dark: "#2a0942",
  deep: "#170425",
  light: "#faf3fd",
  tint: "#edd5f8",
  border: "#e5c5f5",
};

// Curved Underline in #af52de
const PurpleCurvedUnderline = ({ className = "" }) => (
  <svg
    className={`absolute left-0 bottom-[-10px] sm:bottom-[-14px] w-full h-[14px] sm:h-[18px] overflow-visible pointer-events-none ${className}`}
    viewBox="0 0 250 60"
    preserveAspectRatio="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <linearGradient id="valexityAf52deCurveContact" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#7e22ce" />
        <stop offset="50%" stopColor="#af52de" />
        <stop offset="100%" stopColor="#d978fc" />
      </linearGradient>
    </defs>
    <path
      d="M0,50 Q125,0 250,50"
      stroke="url(#valexityAf52deCurveContact)"
      strokeWidth="14"
      fill="transparent"
      strokeLinecap="round"
    />
  </svg>
);

// Decorative concentric background rings with #af52de
const PurpleBackgroundRings = ({ top = "0px", left = "0px", opacity = 0.08 }) => (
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

// Service offerings for dropdown matching Valexity services
const serviceOptions = [
  "OUR SERVICES IN DROP DOWN",
  "Cyber Security",
  "Managed IT Services",
  "Cloud Services",
  "Print Services",
  "IT Procurement",
  "CO-Managed IT Services",
  "VOIP",
  "Broadband",
  "Cellular",
  "Website Design",
  "API Integration",
];

// 3-Phase Framework Steps
const supportFrameworkSteps = [
  {
    id: 0,
    title: "15-Minute Triage & Incident Dispatch",
    desc: "Immediate senior US engineer response with zero automated bots or call queue delays.",
    icon: Headphones,
    nodeGroup: [0, 3, 5],
  },
  {
    id: 1,
    title: "Zero-Trust Threat Hardening",
    desc: "Behavioral threat isolation, endpoint containment, and root-cause permanent mitigation.",
    icon: Shield,
    nodeGroup: [1, 2, 4],
  },
  {
    id: 2,
    title: "Continuous SLA & Strategic Roadmap",
    desc: "24/7/365 active SOC monitoring, immutable cloud backups, and executive vCIO technology guidance.",
    icon: TrendingUp,
    nodeGroup: [2, 6, 7],
  },
];

// Constellation Scatter Nodes
const constellationNodes = [
  {
    id: 0,
    size: "w-11 h-11",
    icon: Radio,
    top: "10%",
    left: "35%",
    defaultBg: "bg-[#170425]",
    label: "NOC Telemetry",
  },
  {
    id: 1,
    size: "w-18 h-18 sm:w-20 sm:h-20",
    icon: Award,
    top: "35%",
    left: "15%",
    defaultBg: "bg-[#af52de]",
    label: "Security Standard",
  },
  {
    id: 2,
    size: "w-18 h-18 sm:w-20 sm:h-20",
    icon: Shield,
    top: "18%",
    left: "80%",
    defaultBg: "bg-[#af52de]",
    label: "Zero-Trust SOC",
  },
  {
    id: 3,
    size: "w-12 h-12",
    icon: Activity,
    top: "32%",
    left: "46%",
    defaultBg: "bg-[#170425]",
    label: "Live Telemetry",
  },
  {
    id: 4,
    size: "w-16 h-16 sm:w-18 sm:h-18",
    icon: Zap,
    top: "54%",
    left: "64%",
    defaultBg: "bg-[#af52de]",
    label: "Rapid SLA",
  },
  {
    id: 5,
    size: "w-12 h-12",
    icon: Server,
    top: "66%",
    left: "18%",
    defaultBg: "bg-[#170425]",
    label: "Cloud Core",
  },
  {
    id: 6,
    size: "w-12 h-12",
    icon: Database,
    top: "72%",
    left: "76%",
    defaultBg: "bg-[#170425]",
    label: "Immutable Backups",
  },
  {
    id: 7,
    size: "w-11 h-11",
    icon: Lock,
    top: "54%",
    left: "92%",
    defaultBg: "bg-[#170425]",
    label: "Endpoint EDR",
  },
];

export default function ValexityContact() {
  const [selectedInterest, setSelectedInterest] = useState("OUR SERVICES IN DROP DOWN");
  const [activeFrameworkStep, setActiveFrameworkStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    agreeTerms: false,
    agreeSms: false,
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.agreeTerms) {
      alert("Please accept the Terms & Conditions and Privacy Policy to proceed.");
      return;
    }
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 font-montserrat selection:bg-[#af52de] selection:text-white overflow-x-hidden">
      <Navbar />

      {/* ========================================================= */}
      {/* 1. HERO BANNER SECTION (Exact Reference: media_1796055950305_93af1619.jpg) */}
      {/* ========================================================= */}
      <section className="pt-8 sm:pt-12 pb-6 px-6 md:px-12 lg:px-20 sm:pb-8">
        <div className="max-w-7xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl min-h-[220px] sm:min-h-[260px] md:min-h-[290px] bg-[#170425] border border-purple-900/30 flex items-center">
            {/* Seamless High-Resolution Modern Tech Collaboration Background */}
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80"
              alt="Valexity Technology Experts"
              className="absolute inset-0 w-full h-full object-cover object-[72%_center]"
            />

            {/* Soft ambient gradient overlay to blend into brand purple & enhance text readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-950/20 to-black/35 pointer-events-none" />

            {/* SVG Purple Swoop Overlays */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 1000 320"
              preserveAspectRatio="none"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="purpleBannerSwoop" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#7e22ce" />
                  <stop offset="50%" stopColor="#681b99" />
                  <stop offset="100%" stopColor="#4a0e70" />
                </linearGradient>
                <linearGradient id="purpleEdgeGlow" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#c084fc" stopOpacity="0.8" />
                  <stop offset="50%" stopColor="#d978fc" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#7e22ce" stopOpacity="0.4" />
                </linearGradient>
              </defs>

              {/* Main Left Purple Swoop */}
              <path
                d="M 0,0 L 320,0 C 370,80 410,160 480,240 C 505,270 525,300 545,320 L 0,320 Z"
                fill="url(#purpleBannerSwoop)"
              />
              {/* Glowing Edge Border Line */}
              <path
                d="M 320,0 C 370,80 410,160 480,240 C 505,270 525,300 545,320"
                stroke="url(#purpleEdgeGlow)"
                strokeWidth="3.5"
                fill="none"
              />

              {/* Bottom Right Corner Purple Accent Swoop */}
              <path
                d="M 850,320 C 920,320 970,290 1000,240 L 1000,320 Z"
                fill="url(#purpleBannerSwoop)"
              />
              <path
                d="M 850,320 C 920,320 970,290 1000,240"
                stroke="url(#purpleEdgeGlow)"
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

            {/* Banner Content Layer - Vertically Centered with Generous Padding */}
            <div className="relative z-10 w-full flex flex-col justify-center items-start gap-3 sm:gap-4 p-7 sm:p-10 md:p-12 max-w-xl">
              {/* Frosted Glass Pill Badge */}
              <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md px-3.5 sm:px-4 py-1.5 rounded-full border border-white/20 text-[11px] sm:text-xs font-semibold text-white shadow-sm">
                <span className="w-2 h-2 rounded-full bg-[#d978fc] shadow-[0_0_8px_#d978fc]" />
                <span>We're Here For You 24/7/365</span>
              </div>

              {/* Heading */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight font-montserrat text-white uppercase drop-shadow-md leading-tight">
                CONTACT US
              </h1>

              {/* Breadcrumb */}
              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-purple-100/90 font-montserrat">
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
                <span className="text-purple-300">&gt;</span>
                <span className="text-white font-semibold">Contact Us</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION HEADING & INTRO */}
      {/* ========================================================= */}
      <section className="pt-8 sm:pt-12 pb-12 px-6 md:px-12 lg:px-20 text-center relative">
        <div className="max-w-7xl mx-auto text-center">
          <PurpleBackgroundRings top="-20px" left="5%" opacity={0.06} />

          <div className="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-[#af52de] mb-3">
            <span>Get In Touch</span>
            <span>•</span>
            <span>We're Ready To Help</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-montserrat text-slate-900 tracking-tight">
            CONTACT{" "}
            <span className="text-[#af52de] relative inline-block">
              US
              <PurpleCurvedUnderline />
            </span>
          </h2>

          <p className="text-slate-600 font-montserrat text-sm sm:text-base max-w-2xl mx-auto mt-6 leading-relaxed">
            We're here to <strong className="text-[#af52de] font-semibold">support you</strong> every step of the way, ensuring that you have the assistance and resources you need to succeed and make the most of us.
          </p>
        </div>
      </section>

      {/* ========================================================= */}
      {/* ORIGINAL SPLIT CONTACT BOX FORM */}
      {/* ========================================================= */}
      <section className="pb-20 px-6 md:px-12 lg:px-20 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl border border-[#edd5f8] overflow-hidden grid grid-cols-1 lg:grid-cols-12">

            {/* LEFT SIDE: Deep Purple Gradient Info Card (5 cols) */}
            <div className="lg:col-span-5 bg-gradient-to-br from-[#af52de] via-[#8529b3] to-[#2a0942] p-8 sm:p-10 md:p-12 text-white flex flex-col justify-between relative overflow-hidden">
              {/* Watermark Rings */}
              <div className="absolute -right-16 -top-16 w-56 h-56 rounded-full border-[18px] border-white/10 pointer-events-none" />
              <div className="absolute -left-12 -bottom-12 w-48 h-48 rounded-full border-[14px] border-white/5 pointer-events-none" />

              <div className="relative z-10 space-y-8">
                {/* Heading */}
                <div>
                  <span className="text-xs uppercase font-bold tracking-wider text-purple-200 bg-white/15 px-3 py-1 rounded-full border border-white/20">
                    Ready To Connect
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold font-montserrat mt-4 leading-tight">
                    Let's discuss something{" "}
                    <span className="text-[#d978fc] underline decoration-[#d978fc]/40">
                      cool
                    </span>{" "}
                    together
                  </h3>
                  <p className="text-purple-100/90 text-xs sm:text-sm mt-3 leading-relaxed">
                    Have questions about our Managed IT, SOC cybersecurity, enterprise cloud, or modern telecommunications? Reach out directly.
                  </p>
                </div>

                {/* Contact Information Cards */}
                <div className="space-y-4">
                  {/* Phone Card */}
                  <a
                    href="tel:+13123004207"
                    className="bg-white text-slate-800 rounded-2xl p-4 flex items-center gap-4 shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#af52de]/15 flex items-center justify-center text-[#af52de] shrink-0 group-hover:bg-[#af52de] group-hover:text-white transition-colors">
                      <PhoneCall className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-slate-500 font-bold">
                        Call Us Directly
                      </p>
                      <p className="text-base sm:text-lg font-extrabold text-[#2a0942] group-hover:text-[#af52de] transition-colors">
                        (312) 300-4207
                      </p>
                    </div>
                  </a>

                  {/* Address Card */}
                  <a
                    href="https://maps.app.goo.gl/qAKEUZfhkqXEAcmB9"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-2xl p-4 flex items-start gap-4 hover:bg-white/15 transition-all group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center text-white shrink-0 group-hover:bg-[#af52de] transition-colors">
                      <MapPin className="w-5 h-5 text-purple-200 group-hover:text-white" />
                    </div>
                    <div className="text-xs sm:text-sm">
                      <p className="font-extrabold text-white text-sm">
                        Valexity Technologies
                      </p>
                      <p className="text-purple-100/90 mt-0.5 leading-snug">
                        3855 County Farm Road<br />
                        Hanover Park, IL 60133
                      </p>
                    </div>
                  </a>

                  {/* Email Card */}
                  <a
                    href="mailto:info@valexity.com"
                    className="bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-2xl p-4 flex items-center gap-4 hover:bg-white/15 transition-all group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center text-white shrink-0 group-hover:bg-[#af52de] transition-colors">
                      <Mail className="w-5 h-5 text-purple-200 group-hover:text-white" />
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-purple-200 font-bold">
                        Email Inquiries
                      </p>
                      <p className="text-sm sm:text-base font-bold text-white group-hover:text-purple-200 transition-colors">
                        info@valexity.com
                      </p>
                    </div>
                  </a>
                </div>
              </div>

              {/* Bottom Rapid Response Badge */}
              <div className="pt-8 border-t border-white/15 mt-8 relative z-10 flex items-center justify-between text-xs text-purple-200">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#d978fc]" />
                  <span className="font-semibold">Fast & Guaranteed Response</span>
                </div>
                <span className="font-bold text-white">IL • MN • FL • CA • IN • TX</span>
              </div>
            </div>

            {/* RIGHT SIDE: Interactive Contact Form (7 cols) */}
            <div className="lg:col-span-7 p-8 sm:p-10 md:p-12 bg-white flex flex-col justify-between">
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shadow-lg">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h4 className="text-2xl font-extrabold text-slate-900 font-montserrat">
                    Thank You for Reaching Out!
                  </h4>
                  <p className="text-slate-600 text-sm max-w-md font-montserrat">
                    Your message has been received by our engineering team. We will review your request and get back to you shortly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 px-6 py-2.5 rounded-xl bg-[#af52de] text-white text-xs font-bold hover:bg-[#9a35cc] transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Service Dropdown Selector */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-bold text-slate-700 mb-2">
                      I'm interested in...
                    </label>
                    <div className="relative">
                      <select
                        value={selectedInterest}
                        onChange={(e) => setSelectedInterest(e.target.value)}
                        className="w-full appearance-none bg-[#7e22ce] hover:bg-[#6b21a8] text-white px-5 py-3.5 rounded-xl font-bold text-xs sm:text-sm uppercase tracking-wider cursor-pointer shadow-md focus:outline-none pr-10 transition-colors"
                      >
                        {serviceOptions.map((opt, i) => (
                          <option
                            key={i}
                            value={opt}
                            disabled={i === 0}
                            className="bg-white text-slate-800 font-medium py-1.5"
                          >
                            {opt}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="w-4 h-4 text-white absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>

                  {/* Form Inputs */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Your Name <span className="text-[#af52de]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Jane Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#af52de] focus:ring-2 focus:ring-[#af52de]/20 outline-none text-sm font-montserrat text-slate-800 transition"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Your Email <span className="text-[#af52de]">*</span>
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="jane@company.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#af52de] focus:ring-2 focus:ring-[#af52de]/20 outline-none text-sm font-montserrat text-slate-800 transition"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Your Phone (10 digits) <span className="text-[#af52de]">*</span>
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="(312) 000-0000"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#af52de] focus:ring-2 focus:ring-[#af52de]/20 outline-none text-sm font-montserrat text-slate-800 transition"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Your Message <span className="text-[#af52de]">*</span>
                      </label>
                      <textarea
                        required
                        rows={4}
                        placeholder="Tell us about your IT setup, security concerns, or upcoming project..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#af52de] focus:ring-2 focus:ring-[#af52de]/20 outline-none text-sm font-montserrat text-slate-800 transition resize-none"
                      />
                    </div>
                  </div>

                  {/* Legal Compliance Checkboxes */}
                  <div className="space-y-3 pt-2 text-xs text-slate-600 font-montserrat">
                    <label className="flex items-start gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        required
                        checked={formData.agreeTerms}
                        onChange={(e) => setFormData({ ...formData, agreeTerms: e.target.checked })}
                        className="mt-0.5 rounded text-[#af52de] focus:ring-[#af52de] accent-[#af52de] shrink-0"
                      />
                      <span>
                        I have read and agree to the{" "}
                        <Link to="/privacy-policy" className="text-[#af52de] font-semibold underline">
                          Privacy Policy
                        </Link>{" "}
                        and{" "}
                        <Link to="/terms-and-conditions" className="text-[#af52de] font-semibold underline">
                          Terms &amp; Conditions
                        </Link>
                        . By submitting this form I confirm I am 13 years of age or older.
                      </span>
                    </label>

                    <label className="flex items-start gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.agreeSms}
                        onChange={(e) => setFormData({ ...formData, agreeSms: e.target.checked })}
                        className="mt-0.5 rounded text-[#af52de] focus:ring-[#af52de] accent-[#af52de] shrink-0"
                      />
                      <span className="text-[11px] leading-relaxed text-slate-500">
                        By opting in to receive SMS messages from Valexity Technologies, you agree to receive messages related to IT support services. These messages may include customer support responses, two-factor authentication (2FA/MFA) passcodes, security alerts, and delivery notifications. Message frequency may vary. Message & data rates may apply. Consent is not a condition of purchase. Reply STOP to opt out. Reply HELP for assistance or contact us at{" "}
                        <a href="mailto:info@valexity.com" className="text-[#af52de] font-semibold">
                          info@valexity.com
                        </a>{" "}
                        or{" "}
                        <a href="tel:+13123004207" className="text-[#af52de] font-semibold">
                          (312) 300-4207
                        </a>
                        .{" "}
                        <a href="/sms-privacy-policy" className="text-[#af52de] underline">
                          SMS Privacy Policy
                        </a>{" "}
                        |{" "}
                        <a href="/sms-terms-conditions" className="text-[#af52de] underline">
                          SMS Terms & Conditions
                        </a>
                      </span>
                    </label>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-3">
                    <button
                      type="submit"
                      className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#af52de] hover:bg-[#9a35cc] text-white font-bold text-sm shadow-lg shadow-[#af52de]/30 transition-all flex items-center justify-center gap-2 group"
                    >
                      <span>Submit</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 3. 3-STEP FRAMEWORK & CONSTELLATION NODES */}
      {/* ========================================================= */}
      <section className="py-20 px-6 md:px-12 lg:px-20 bg-gradient-to-b from-white via-slate-50/70 to-white relative overflow-hidden border-t border-[#edd5f8]/50">
        <div className="max-w-7xl mx-auto">
          <PurpleBackgroundRings top="10%" left="80%" opacity={0.06} />

          <div className="max-w-7xl mx-auto relative z-10">
            <div className="mb-12 sm:mb-14">
              <span className="text-xs uppercase font-extrabold tracking-widest text-[#af52de] block mb-2 font-montserrat">
                Our Support & Resolution Framework
              </span>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-montserrat text-slate-900 leading-tight">
                This is how rapid response begins and how your enterprise IT succeeds.
              </h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
              {/* LEFT SIDE: 3 Interactive Stacked Process Cards */}
              <div className="lg:col-span-6 space-y-5">
                {supportFrameworkSteps.map((step, idx) => {
                  const isActive = activeFrameworkStep === idx;
                  const Icon = step.icon;

                  return (
                    <div
                      key={idx}
                      onClick={() => setActiveFrameworkStep(idx)}
                      onMouseEnter={() => setActiveFrameworkStep(idx)}
                      className={`w-full rounded-2xl p-6 sm:p-7 relative flex items-center gap-5 cursor-pointer transition-all duration-300 ${isActive
                        ? "bg-white shadow-2xl border border-slate-200/70 sm:translate-x-2"
                        : "bg-white/90 hover:bg-white shadow-sm hover:shadow-md border border-slate-200/50"
                        }`}
                    >
                      <div
                        className={`absolute left-0 top-3 bottom-3 w-2 rounded-r-full transition-all duration-300 ${isActive
                          ? "bg-[#af52de] shadow-md shadow-[#af52de]/40"
                          : "bg-[#170425]"
                          }`}
                      />

                      <div
                        className={`w-14 h-14 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${isActive
                          ? "bg-purple-50 text-[#af52de] ring-4 ring-[#af52de]/20"
                          : "bg-slate-100 text-slate-600"
                          }`}
                      >
                        <Icon className="w-6 h-6" />
                      </div>

                      <div className="space-y-1">
                        <h4
                          className={`text-base sm:text-lg font-extrabold font-montserrat transition-colors ${isActive ? "text-[#af52de]" : "text-slate-900"
                            }`}
                        >
                          {step.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-500 font-montserrat leading-relaxed">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* RIGHT SIDE: Interactive Constellation Nodes on Pedestals */}
              <div className="lg:col-span-6 relative min-h-[400px] sm:min-h-[460px] flex items-center justify-center p-2">
                <div className="relative w-full max-w-lg h-[390px] sm:h-[440px]">
                  {constellationNodes.map((node) => {
                    const NodeIcon = node.icon;
                    const isHighlighted = supportFrameworkSteps[
                      activeFrameworkStep
                    ].nodeGroup.includes(node.id);

                    return (
                      <div
                        key={node.id}
                        style={{ top: node.top, left: node.left }}
                        className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group cursor-pointer"
                      >
                        <motion.div
                          animate={{
                            y: [0, -18, 0],
                          }}
                          transition={{
                            duration: 0.7 + (node.id % 3) * 0.12,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: (node.id * 0.08) % 0.4,
                          }}
                          className={`${node.size} rounded-full flex items-center justify-center text-white transition-all duration-300 shadow-xl ${isHighlighted
                            ? "bg-gradient-to-br from-[#af52de] to-[#7e22ce] text-white scale-110 ring-4 ring-[#af52de]/35 shadow-purple-500/40"
                            : node.defaultBg
                            }`}
                        >
                          <NodeIcon className="w-5 h-5 sm:w-6 sm:h-6" />
                        </motion.div>

                        <div
                          className={`h-[2px] rounded-full mt-2.5 transition-all duration-300 ${isHighlighted
                            ? "w-14 sm:w-16 bg-[#af52de]"
                            : "w-8 sm:w-12 bg-slate-300/80"
                            }`}
                        />

                        <span className="text-[10px] font-bold text-slate-600 mt-1 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                          {node.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 4. REUSABLE GLOBAL FOOTER */}
      {/* ========================================================= */}
      <Footer />
    </div>
  );
}
