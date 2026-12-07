import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  MessageSquare,
  FileText,
  Smartphone,
  CheckSquare,
  ShieldCheck,
  Lock,
  Bell,
  UserCheck,
  RefreshCw,
  Mail,
  PhoneCall,
  ArrowRight,
  CheckCircle2,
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
      <linearGradient id="valexityAf52deCurveSmsPP" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#7e22ce" />
        <stop offset="50%" stopColor="#af52de" />
        <stop offset="100%" stopColor="#d978fc" />
      </linearGradient>
    </defs>
    <path
      d="M0,50 Q125,0 250,50"
      stroke="url(#valexityAf52deCurveSmsPP)"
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

const smsPrivacySections = [
  {
    id: "introduction",
    number: "01",
    title: "Introduction",
    icon: FileText,
    paragraphs: [
      "Valexity Technologies is committed to protecting your privacy. This policy explains how we collect, use, and safeguard personal information in connection with our SMS/MMS messaging services, in compliance with applicable regulations including 10DLC messaging standards.",
    ],
  },
  {
    id: "information-we-collect",
    number: "02",
    title: "Information We Collect",
    icon: Smartphone,
    paragraphs: [
      "We collect personal information such as your name and phone number when you opt in to receive SMS communications from Valexity Technologies. In certain situations, device information or location data may also be collected as required for regulatory compliance.",
    ],
  },
  {
    id: "how-we-obtain-consent",
    number: "03",
    title: "How We Obtain Consent",
    icon: CheckSquare,
    paragraphs: [
      "You provide explicit consent to receive SMS messages by opting in through our website forms, account interactions, or other approved consent methods. We do not send SMS messages without prior consent.",
    ],
  },
  {
    id: "how-we-use-information",
    number: "04",
    title: "How We Use Information",
    icon: MessageSquare,
    paragraphs: [
      "Information collected is used solely to deliver service-related communications including customer support responses, account notifications, security alerts, authentication codes, and service updates related to Valexity Technologies services.",
    ],
  },
  {
    id: "mobile-information-privacy",
    number: "05",
    title: "Mobile Information Privacy",
    icon: Lock,
    paragraphs: [
      "Valexity Technologies respects your privacy. Mobile phone numbers, SMS consent records, and opt-in information will not be shared, sold, rented, or disclosed to third parties for marketing or promotional purposes.",
      "Information may be shared with trusted service providers such as messaging platforms or technical support vendors only when necessary to operate our services. These providers are required to safeguard your information and may not use it for their own marketing purposes.",
    ],
  },
  {
    id: "messaging-terms",
    number: "06",
    title: "Messaging Terms",
    icon: Bell,
    paragraphs: [
      "If you opt in to receive SMS messages from Valexity Technologies, you may receive messages related to:",
    ],
    bullets: [
      "Customer support responses",
      "Two-factor authentication (2FA/MFA) passcodes",
      "Security alerts related to system activity",
      "Delivery notifications for hardware or service updates",
    ],
    trailingParagraphs: [
      "Message frequency may vary depending on account activity and service requests. Message and data rates may apply.",
      "You may opt out of SMS communications at any time by replying STOP to any message. For assistance, reply HELP or contact us using the details below.",
    ],
  },
  {
    id: "your-privacy-rights",
    number: "07",
    title: "Your Privacy Rights",
    icon: UserCheck,
    paragraphs: [
      "You have the right to access, correct, or request deletion of your personal information. To exercise these rights, please contact us using the information below.",
    ],
  },
  {
    id: "updates-to-this-policy",
    number: "08",
    title: "Updates to This Policy",
    icon: RefreshCw,
    paragraphs: [
      "This policy may be updated periodically to reflect changes in regulations or business practices. Please review this page regularly for updates.",
    ],
  },
  {
    id: "contact-information",
    number: "09",
    title: "Contact Information",
    icon: Mail,
    paragraphs: [
      "If you have any questions about this policy, please contact us:",
    ],
    isContact: true,
  },
];

export default function ValexitySmsPrivacyPolicy() {
  const [activeSection, setActiveSection] = useState(smsPrivacySections[0].id);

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
      {/* 1. HERO BANNER (Matching Legal & Privacy Policy Theme)    */}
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
              src="https://www.valexity.com/assets/smspp.webp"
              alt="SMS Privacy Policy Banner"
              className="absolute inset-0 w-full h-full object-cover object-[72%_center]"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src =
                  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1600&q=80";
              }}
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
                <linearGradient id="purpleSmsPPBannerSwoop" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#7e22ce" />
                  <stop offset="50%" stopColor="#681b99" />
                  <stop offset="100%" stopColor="#4a0e70" />
                </linearGradient>
                <linearGradient id="purpleSmsPPEdgeGlow" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#c084fc" stopOpacity="0.85" />
                  <stop offset="50%" stopColor="#d978fc" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#7e22ce" stopOpacity="0.4" />
                </linearGradient>
              </defs>

              <path
                d="M 0,0 L 320,0 C 370,80 410,160 480,240 C 505,270 525,300 545,320 L 0,320 Z"
                fill="url(#purpleSmsPPBannerSwoop)"
              />
              <path
                d="M 320,0 C 370,80 410,160 480,240 C 505,270 525,300 545,320"
                stroke="url(#purpleSmsPPEdgeGlow)"
                strokeWidth="3.5"
                fill="none"
              />
              <path
                d="M 850,320 C 920,320 970,290 1000,240 L 1000,320 Z"
                fill="url(#purpleSmsPPBannerSwoop)"
              />
              <path
                d="M 850,320 C 920,320 970,290 1000,240"
                stroke="url(#purpleSmsPPEdgeGlow)"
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
                <span>10DLC Compliant • Mobile Privacy Standards</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight font-montserrat text-white uppercase drop-shadow-md leading-tight">
                SMS PRIVACY POLICY
              </h1>

              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-purple-100/90 font-montserrat">
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
                <span className="text-purple-300">&gt;</span>
                <span className="text-white font-semibold">SMS Privacy Policy</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 2. INTRO HEADER & KEY HIGHLIGHTS                          */}
      {/* ========================================================= */}
      <section className="pt-8 sm:pt-10 pb-10 px-6 md:px-12 lg:px-20 text-center relative">
        <div className="max-w-7xl mx-auto text-center">
          <PurpleBackgroundRings top="-10px" left="5%" opacity={0.06} />

          <div className="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-[#af52de] mb-3 relative z-10">
            <span>Last Updated: March 07, 2026</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-montserrat text-slate-900 tracking-tight relative z-10">
            SMS PRIVACY{" "}
            <span className="text-[#af52de] relative inline-block">
              POLICY
              <PurpleCurvedUnderline />
            </span>
          </h2>

          <p className="text-slate-600 font-montserrat text-sm sm:text-base max-w-3xl mx-auto mt-7 leading-relaxed relative z-10">
            How{" "}
            <strong className="text-[#2a0942]">Valexity Technologies</strong>{" "}
            collects, uses, and protects your mobile information in full
            alignment with{" "}
            <strong className="text-[#af52de]">10DLC messaging standards</strong>.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 mt-8 relative z-10">
            {[
              { icon: CheckSquare, title: "Explicit Consent", sub: "Opt-in required prior" },
              { icon: Lock, title: "Zero Third-Party Sale", sub: "Never shared for promos" },
              { icon: ShieldCheck, title: "2FA & Alerts", sub: "Support & security only" },
              { icon: MessageSquare, title: "STOP / HELP", sub: "Opt out anytime via SMS" },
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
      {/* 3. STICKY TOC SIDEBAR + POLICY CARDS                      */}
      {/* ========================================================= */}
      <section className="pb-20 px-6 md:px-12 lg:px-20 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT SIDEBAR */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
              <div className="bg-white rounded-3xl border border-[#edd5f8] p-6 shadow-lg">
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-purple-100">
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-900">
                    Policy Sections
                  </h3>
                  <span className="text-[10px] font-bold text-[#af52de] bg-[#faf3fd] px-2.5 py-0.5 rounded-full border border-[#edd5f8]">
                    {smsPrivacySections.length} Clauses
                  </span>
                </div>
                <nav className="space-y-1.5">
                  {smsPrivacySections.map((sec) => {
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

              {/* SMS Support Card */}
              <div className="rounded-3xl bg-gradient-to-br from-[#170425] via-[#2a0942] to-[#7e22ce] p-6 text-white shadow-xl border border-[#af52de]/30 relative overflow-hidden">
                <div className="absolute -right-10 -top-10 w-36 h-36 rounded-full border-[12px] border-white/10 pointer-events-none" />
                <div className="relative z-10 space-y-3">
                  <span className="inline-block text-[10px] font-extrabold uppercase tracking-widest text-[#d978fc] bg-white/10 px-3 py-1 rounded-full border border-white/15">
                    SMS Compliance Desk
                  </span>
                  <h4 className="text-lg font-extrabold font-montserrat">
                    Need Messaging Assistance?
                  </h4>
                  <p className="text-xs text-purple-100/90 leading-relaxed">
                    Reply <strong>STOP</strong> anytime to opt out, <strong>HELP</strong> for support, or review our companion SMS Terms &amp; Conditions.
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
                  <div className="pt-2 flex flex-wrap gap-2">
                    <Link
                      to="/sms-terms-and-conditions"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#7e22ce] hover:bg-[#faf3fd] font-bold text-xs shadow-md transition-all"
                    >
                      <span>SMS Terms &amp; Conditions</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </aside>

            {/* RIGHT MAIN CONTENT */}
            <div id="main-content" className="lg:col-span-8 space-y-6">
              {smsPrivacySections.map((sec) => {
                const IconComp = sec.icon;
                return (
                  <article
                    key={sec.id}
                    id={sec.id}
                    className="scroll-mt-24 bg-white rounded-3xl p-6 sm:p-8 border border-[#edd5f8] shadow-sm hover:border-[#af52de]/60 transition-colors space-y-4"
                  >
                    <div className="flex items-center gap-3.5 pb-4 border-b border-purple-100">
                      <div className="w-11 h-11 rounded-2xl bg-[#faf3fd] border border-[#edd5f8] text-[#af52de] flex items-center justify-center shrink-0">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#af52de]">
                          Section {sec.number}
                        </span>
                        <h3 className="text-xl sm:text-2xl font-extrabold font-montserrat text-slate-900">
                          {sec.title}
                        </h3>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {sec.paragraphs.map((para, idx) => (
                        <p
                          key={idx}
                          className="text-xs sm:text-[14px] text-slate-600 leading-relaxed"
                        >
                          {para}
                        </p>
                      ))}

                      {sec.bullets && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 pb-1">
                          {sec.bullets.map((b) => (
                            <div
                              key={b}
                              className="flex items-start gap-2.5 bg-[#faf3fd]/60 border border-[#edd5f8] rounded-xl px-3.5 py-2.5 text-xs sm:text-[13px] font-medium text-slate-700"
                            >
                              <CheckCircle2 className="w-4 h-4 text-[#af52de] shrink-0 mt-0.5" />
                              <span>{b}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {sec.trailingParagraphs &&
                        sec.trailingParagraphs.map((para, idx) => (
                          <p
                            key={`t-${idx}`}
                            className="text-xs sm:text-[14px] text-slate-600 leading-relaxed"
                          >
                            {para}
                          </p>
                        ))}

                      {sec.isContact && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                          <a
                            href="mailto:info@valexity.com"
                            className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#faf3fd]/70 border border-[#edd5f8] hover:border-[#af52de] transition-colors text-xs sm:text-sm font-bold text-slate-800"
                          >
                            <Mail className="w-4 h-4 text-[#af52de]" />
                            <span>info@valexity.com</span>
                          </a>
                          <a
                            href="tel:+13123004207"
                            className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#faf3fd]/70 border border-[#edd5f8] hover:border-[#af52de] transition-colors text-xs sm:text-sm font-bold text-slate-800"
                          >
                            <PhoneCall className="w-4 h-4 text-[#af52de]" />
                            <span>(312) 300-4207</span>
                          </a>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
