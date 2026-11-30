import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar, { ValexityArrowButton } from "../components/Navbar";
import Footer from "../components/Footer";
import {
  PhoneCall,
  Mail,
  MapPin,
  ExternalLink,
  ChevronDown,
  ArrowRight,
  Menu,
  X,
  CheckCircle2,
  Clock,
  Shield,
  Zap,
  Server,
  Headphones,
  Send,
  MessageSquare,
  Sparkles,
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
    className={`absolute left-0 bottom-[-16px] sm:bottom-[-20px] w-full h-[18px] sm:h-[22px] overflow-visible pointer-events-none ${className}`}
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

// Interest options matching Valexity offerings
const interestOptions = [
  "Managed IT Services",
  "Cyber Security",
  "Cloud Services",
  "Website Design & Dev",
  "Telecom & VOIP",
  "IT Procurement",
  "General Inquiry",
];

// Why Contact Us cards
const whyContactCards = [
  {
    icon: Headphones,
    title: "Direct Engineer Access",
    desc: "Speak directly with certified IT and cybersecurity specialists—not a call center script or bot.",
  },
  {
    icon: Zap,
    title: "Guaranteed Rapid Response",
    desc: "SLA-backed emergency turnaround times ensuring minimal downtime across all 6 served states.",
  },
  {
    icon: Shield,
    title: "Security-First Guidance",
    desc: "Every assessment and recommendation is engineered to protect your infrastructure, data, and compliance.",
  },
];

// Contact FAQs
const contactFaqs = [
  {
    question: "What is your typical response time for support requests?",
    answer:
      "For emergency critical outages, our dedicated SLA provides guaranteed response within 15–30 minutes 24/7/365. Standard inquiries and onboarding requests are addressed within 1–2 business hours.",
  },
  {
    question: "Do you provide on-site support or only remote IT services?",
    answer:
      "We provide both! Valexity combines 24/7 proactive remote monitoring and helpdesk intake with scheduled and dispatch on-site field engineering across Illinois, Minnesota, Florida, California, Indiana, and Texas.",
  },
  {
    question: "Can I use this form for urgent after-hours emergencies?",
    answer:
      "Yes, all form submissions route to our on-call SOC & NOC dispatch. However, for immediate critical outages, we strongly recommend calling our 24/7 support line directly at (312) 300-4207.",
  },
  {
    question: "How does the initial onboarding or consultation work?",
    answer:
      "We start with a comprehensive, zero-obligation IT & security posture assessment. We inspect your existing network, endpoints, backups, and licensing, then deliver a clear roadmap with transparent pricing.",
  },
];

export default function ValexityContact() {
  const [selectedInterest, setSelectedInterest] = useState("Managed IT Services");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    agreeTerms: false,
    agreeSms: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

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
      {/* HERO BANNER SECTION (Matching Headset Banner in Reference) */}
      {/* ========================================================= */}
      <section className="pt-8 sm:pt-12 pb-6 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden shadow-2xl h-[240px] sm:h-[300px] md:h-[340px] group bg-slate-900">
          {/* Authentic Call Center / Support Team Photography */}
          <img
            src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1600&q=80"
            alt="Valexity Tech Support Team"
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
          />

          {/* Dark Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/75 flex flex-col justify-between p-6 sm:p-10 md:p-12 text-white">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20 text-xs font-semibold w-max text-purple-200">
              <span className="w-2 h-2 rounded-full bg-[#af52de] animate-pulse" />
              <span>We're Here For You 24/7/365</span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-montserrat text-white uppercase drop-shadow-md">
                  CONTACT US
                </h1>
                <p className="text-purple-200/90 text-xs sm:text-sm font-medium mt-1">
                  Home &gt; Contact Us
                </p>
              </div>

              {/* White Valexity Logo in Bottom Right of Banner */}
              <div className="hidden sm:block">
                <img
                  src="https://www.valexity.com/assets/valexitylogowhite.png"
                  alt="Valexity Logo"
                  className="h-8 md:h-10 w-auto object-contain opacity-85 hover:opacity-100 transition-opacity"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = "https://www.valexity.com/assets/valexitylogo.png";
                    e.currentTarget.className = "h-8 md:h-10 w-auto object-contain brightness-0 invert opacity-85";
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION HEADING & INTRO */}
      {/* ========================================================= */}
      <section className="pt-8 pb-12 px-6 md:px-12 text-center max-w-4xl mx-auto relative">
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
      </section>

      {/* ========================================================= */}
      {/* SPLIT CONTACT BOX (Directly Matching Reference Image) */}
      {/* ========================================================= */}
      <section className="pb-20 px-4 sm:px-8 max-w-7xl mx-auto relative z-10">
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
                  <span className="text-[#FFB800] underline decoration-[#FFB800]/40">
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
                <Clock className="w-4 h-4 text-[#FFB800]" />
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
                {/* Interest Picker */}
                <div>
                  <label className="block text-xs uppercase tracking-wider font-bold text-slate-700 mb-2.5">
                    I'm interested in...
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {interestOptions.map((opt, i) => (
                      <button
                        type="button"
                        key={i}
                        onClick={() => setSelectedInterest(opt)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                          selectedInterest === opt
                            ? "bg-[#af52de] text-white shadow-md shadow-[#af52de]/30 scale-[1.02]"
                            : "bg-[#faf3fd] text-slate-700 hover:bg-[#edd5f8] border border-[#edd5f8]"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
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

                {/* Legal Compliance Checkboxes (Exact wording from Valexity original site) */}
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
                      <a href="/privacy-policy" className="text-[#af52de] font-semibold underline">
                        Privacy Policy
                      </a>{" "}
                      and{" "}
                      <a href="/terms-conditions" className="text-[#af52de] font-semibold underline">
                        Terms & Conditions
                      </a>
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
      </section>

      {/* ========================================================= */}
      {/* WHY CONTACT US (Mashar Style 3-Card Grid) */}
      {/* ========================================================= */}
      <section className="py-16 px-6 md:px-12 bg-[#faf3fd]/40 relative border-t border-[#edd5f8]/50">
        <PurpleBackgroundRings top="10%" left="80%" opacity={0.06} />

        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs uppercase font-bold tracking-widest text-[#af52de]">
              Client First Commitment
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2 font-montserrat">
              Why Connect With Valexity?
            </h3>
            <p className="text-slate-600 text-sm mt-2 font-montserrat">
              Proactive partnerships that protect and accelerate your daily business operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {whyContactCards.map((c, i) => {
              const Icon = c.icon;
              return (
                <div
                  key={i}
                  className="bg-white rounded-2xl p-7 border border-[#edd5f8] shadow-sm hover:shadow-xl hover:border-[#af52de]/40 hover:-translate-y-1 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#af52de]/10 flex items-center justify-center text-[#af52de] mb-5 group-hover:bg-[#af52de] group-hover:text-white transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 mb-2 font-montserrat group-hover:text-[#af52de] transition-colors">
                    {c.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-montserrat">
                    {c.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* DIRECT CLIENT PORTALS RIBBON */}
      {/* ========================================================= */}
      <section className="py-14 px-6 md:px-12 bg-gradient-to-r from-[#af52de] via-[#ba68e8] to-[#9a35cc] text-white shadow-inner">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <h3 className="text-xl sm:text-2xl font-extrabold font-montserrat leading-tight">
              Already a Valexity Client?
            </h3>
            <p className="text-xs sm:text-sm text-purple-100 mt-1 font-montserrat">
              Access your ticket management, hardware purchasing portal, and payments online.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://valexity.itclientportal.com/ClientPortal/Login.aspx"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full bg-white text-[#2a0942] font-bold text-xs hover:bg-[#faf3fd] transition-all shadow-md flex items-center gap-1.5"
            >
              <span>Client Portal</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <a
              href="https://shop.valexity.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white font-bold text-xs hover:bg-white hover:text-[#2a0942] transition-all shadow-md"
            >
              Hardware Shop
            </a>

            <a
              href="https://valexitytech.flexpmts.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white font-bold text-xs hover:bg-white hover:text-[#2a0942] transition-all shadow-md"
            >
              Pay Bill Online
            </a>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* CONTACT FAQS SECTION */}
      {/* ========================================================= */}
      <section id="faq" className="py-20 px-6 md:px-12 lg:px-20 bg-white relative">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs uppercase font-bold tracking-widest text-[#af52de]">
              Common Questions
            </span>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2 font-montserrat">
              Frequently Asked Questions
            </h3>
            <p className="text-slate-600 text-sm mt-2 font-montserrat">
              Everything you need to know about contacting and partnering with Valexity.
            </p>
          </div>

          <div className="space-y-4">
            {contactFaqs.map((faq, idx) => (
              <div
                key={idx}
                className="border border-[#edd5f8] rounded-2xl overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                  className="w-full p-5 text-left font-bold text-sm sm:text-base text-slate-900 flex justify-between items-center hover:bg-[#faf3fd] transition-colors"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#af52de] transition-transform duration-300 ${
                      openFaq === idx ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openFaq === idx && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed font-montserrat border-t border-[#edd5f8]/50 bg-white">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* COMPREHENSIVE FOOTER */}
      {/* ========================================================= */}
      <footer className="bg-[#170425] text-slate-300 pt-16 pb-12 px-6 md:px-12 lg:px-20 border-t border-[#af52de]/20 font-montserrat">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#af52de]/15">
          {/* Col 1 & 2: Company Description & Contacts */}
          <div className="lg:col-span-2 space-y-4">
            <a aria-label="Valexity — go to homepage" href="/" className="inline-block group">
              <img
                src="https://www.valexity.com/assets/valexitylogowhite.png"
                alt="Valexity Technologies"
                className="h-10 sm:h-11 w-auto object-contain transition-opacity duration-300 opacity-90 group-hover:opacity-100"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "https://www.valexity.com/assets/valexitylogo.png";
                  e.currentTarget.className = "h-10 sm:h-11 w-auto object-contain brightness-0 invert opacity-90";
                }}
              />
            </a>

            <p className="text-xs sm:text-sm text-purple-200/80 font-montserrat max-w-sm leading-relaxed">
              Valexity Technologies is an IT Managed Services company that offers solutions and support to businesses.
            </p>

            <div className="space-y-2 pt-2 text-xs text-purple-200/90 font-montserrat">
              <a
                href="https://maps.app.goo.gl/qAKEUZfhkqXEAcmB9"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 hover:text-white transition"
              >
                <MapPin className="w-4 h-4 text-[#af52de] shrink-0 mt-0.5" />
                <span>
                  Valexity Technologies
                  <br />
                  3855 County Farm Road
                  <br />
                  Hanover Park, IL 60133
                </span>
              </a>

              <a
                href="tel:+13123004207"
                className="flex items-center gap-2.5 hover:text-white transition pt-1"
              >
                <PhoneCall className="w-4 h-4 text-[#af52de] shrink-0" />
                <span>(312) 300-4207</span>
              </a>

              <a
                href="mailto:info@valexity.com"
                className="flex items-center gap-2.5 hover:text-white transition"
              >
                <Mail className="w-4 h-4 text-[#af52de] shrink-0" />
                <span>info@valexity.com</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-3">
              <a
                href="https://www.linkedin.com/company/valexitytechnologies"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center hover:bg-[#af52de] hover:text-white transition-colors text-xs font-bold"
                aria-label="Valexity on LinkedIn"
              >
                In
              </a>
              <a
                href="https://www.facebook.com/ValexityTechnologies/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center hover:bg-[#af52de] hover:text-white transition-colors text-xs font-bold"
                aria-label="Valexity on Facebook"
              >
                Fb
              </a>
              <a
                href="https://www.instagram.com/valexity_technologies/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center hover:bg-[#af52de] hover:text-white transition-colors text-xs font-bold"
                aria-label="Valexity on Instagram"
              >
                Ig
              </a>
            </div>
          </div>

          {/* Col 3: Services */}
          <div>
            <h4 className="text-white font-bold font-montserrat text-sm mb-4 uppercase tracking-wider">
              Services
            </h4>
            <ul className="space-y-2.5 text-xs text-purple-200/80">
              <li>
                <a href="/#it-services" className="hover:text-white transition">
                  IT Services
                </a>
              </li>
              <li>
                <a href="/cyber-security" className="hover:text-white transition">
                  Cyber Security
                </a>
              </li>
              <li>
                <a href="/managed-it-services" className="hover:text-white transition">
                  Managed IT Services
                </a>
              </li>
              <li>
                <a href="/cloud-services" className="hover:text-white transition">
                  Cloud Services
                </a>
              </li>
              <li>
                <a href="/print-services" className="hover:text-white transition">
                  Print Services
                </a>
              </li>
              <li>
                <a href="/it-procurement" className="hover:text-white transition">
                  IT Procurement
                </a>
              </li>
              <li>
                <a href="/co-managed-it-services" className="hover:text-white transition">
                  CO-Managed IT
                </a>
              </li>
              <li>
                <a href="/website-design-services" className="hover:text-white transition">
                  Website Design
                </a>
              </li>
              <li>
                <a href="/voip-services" className="hover:text-white transition">
                  VOIP Telecom
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Quick Links */}
          <div>
            <h4 className="text-white font-bold font-montserrat text-sm mb-4 uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs text-purple-200/80">
              <li>
                <a
                  href="https://valexity.itclientportal.com/ClientPortal/Login.aspx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition flex items-center gap-1 text-[#d978fc] font-semibold"
                >
                  <span>Client Portal</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://shop.valexity.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition"
                >
                  Shop
                </a>
              </li>
              <li>
                <a
                  href="https://valexitytech.flexpmts.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition"
                >
                  Pay Bill
                </a>
              </li>
              <li>
                <a href="/blogs" className="hover:text-white transition">
                  Blogs
                </a>
              </li>
              <li>
                <a href="/sitemap" className="hover:text-white transition">
                  Sitemap
                </a>
              </li>
              <li>
                <a href="/referral" className="hover:text-white transition">
                  Referral Program
                </a>
              </li>
            </ul>
          </div>

          {/* Col 5: Legal & Compliance */}
          <div>
            <h4 className="text-white font-bold font-montserrat text-sm mb-4 uppercase tracking-wider">
              Legal
            </h4>
            <ul className="space-y-2.5 text-xs text-purple-200/80">
              <li>
                <a href="/privacy-policy" className="hover:text-white transition">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/terms-conditions" className="hover:text-white transition">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="/msa" className="hover:text-white transition">
                  Master Services Agreement
                </a>
              </li>
              <li>
                <a href="/sms-privacy-policy" className="hover:text-white transition">
                  SMS Privacy Policy
                </a>
              </li>
              <li>
                <a href="/sms-terms-conditions" className="hover:text-white transition">
                  SMS Terms & Conditions
                </a>
              </li>
              <li>
                <a href="/accessibility" className="hover:text-white transition">
                  Accessibility
                </a>
              </li>
              <li>
                <a href="/do-not-sell" className="hover:text-white transition">
                  Do Not Sell My Info
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-purple-200/60 font-montserrat">
          <p>© {new Date().getFullYear()} Valexity Technologies. All Rights Reserved.</p>
          <p>Managed IT, Cybersecurity & Telecom Nationwide.</p>
        </div>
      </footer>
    </div>
  );
}
