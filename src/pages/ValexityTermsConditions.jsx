import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  FileText,
  Ban,
  CreditCard,
  RotateCcw,
  KeyRound,
  ShieldAlert,
  RefreshCw,
  Scale,
  Recycle,
  Mail,
  PhoneCall,
  ArrowRight,
  Clock,
  CheckCircle2,
  Building2,
} from "lucide-react";

// Curved Underline in #af52de (matching ValexityHome, Services, About, Privacy, Contact)
const PurpleCurvedUnderline = ({ className = "" }) => (
  <svg
    className={`absolute left-0 bottom-[-12px] sm:bottom-[-16px] w-full h-[14px] sm:h-[18px] overflow-visible pointer-events-none ${className}`}
    viewBox="0 0 250 60"
    preserveAspectRatio="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <linearGradient id="valexityAf52deCurveTerms" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#7e22ce" />
        <stop offset="50%" stopColor="#af52de" />
        <stop offset="100%" stopColor="#d978fc" />
      </linearGradient>
    </defs>
    <path
      d="M0,50 Q125,0 250,50"
      stroke="url(#valexityAf52deCurveTerms)"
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
  { id: "scope-of-services", number: "01", title: "Scope of Services" },
  { id: "exclusions", number: "02", title: "Exclusions From Scope" },
  { id: "payment", number: "03", title: "Payment & Billing" },
  { id: "returns-rma", number: "04", title: "Return / Exchanges & RMA" },
  { id: "access-to-premises", number: "05", title: "Access to Premises" },
  { id: "warranties-liability", number: "06", title: "Warranties & Liability" },
  { id: "renewals-termination", number: "07", title: "Renewals & Termination" },
  { id: "miscellaneous", number: "08", title: "Miscellaneous" },
  { id: "electronic-waste", number: "09", title: "Electronic Waste (E-Waste)" },
];

const ClauseBlock = ({ code, title, children, highlight = false }) => (
  <div
    className={`rounded-2xl p-4 sm:p-5 border text-xs sm:text-[13.5px] leading-relaxed ${
      highlight
        ? "bg-[#faf3fd] border-[#d978fc]/60 text-slate-700"
        : "bg-[#faf3fd]/45 border-[#edd5f8] text-slate-600"
    }`}
  >
    <p>
      {code && (
        <strong className="text-[#7e22ce] font-extrabold mr-1.5">{code}</strong>
      )}
      {title && <strong className="text-slate-900 font-bold mr-1.5">{title}</strong>}
      {children}
    </p>
  </div>
);

export default function ValexityTermsConditions() {
  const [activeSection, setActiveSection] = useState("scope-of-services");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 180;
      for (let i = tocSections.length - 1; i >= 0; i--) {
        const el = document.getElementById(tocSections[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(tocSections[i].id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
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
      {/* 1. HERO BANNER (Matching Contact / Services / About / Privacy) */}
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
              src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1600&q=80"
              alt="Valexity Terms and Conditions"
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
                <linearGradient id="purpleTermsBannerSwoop" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#7e22ce" />
                  <stop offset="50%" stopColor="#681b99" />
                  <stop offset="100%" stopColor="#4a0e70" />
                </linearGradient>
                <linearGradient id="purpleTermsEdgeGlow" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#c084fc" stopOpacity="0.85" />
                  <stop offset="50%" stopColor="#d978fc" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#7e22ce" stopOpacity="0.4" />
                </linearGradient>
              </defs>

              <path
                d="M 0,0 L 320,0 C 370,80 410,160 480,240 C 505,270 525,300 545,320 L 0,320 Z"
                fill="url(#purpleTermsBannerSwoop)"
              />
              <path
                d="M 320,0 C 370,80 410,160 480,240 C 505,270 525,300 545,320"
                stroke="url(#purpleTermsEdgeGlow)"
                strokeWidth="3.5"
                fill="none"
              />
              <path
                d="M 850,320 C 920,320 970,290 1000,240 L 1000,320 Z"
                fill="url(#purpleTermsBannerSwoop)"
              />
              <path
                d="M 850,320 C 920,320 970,290 1000,240"
                stroke="url(#purpleTermsEdgeGlow)"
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
                <span>Valexity LLC • Standard Client Agreement</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight font-montserrat text-white uppercase drop-shadow-md leading-tight">
                TERMS &amp; CONDITIONS
              </h1>

              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-purple-100/90 font-montserrat">
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
                <span className="text-purple-300">&gt;</span>
                <span className="text-white font-semibold">Terms &amp; Conditions</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 2. SECTION HEADING & KEY AGREEMENT HIGHLIGHTS             */}
      {/* ========================================================= */}
      <section className="pt-8 sm:pt-10 pb-10 px-6 md:px-12 lg:px-20 text-center relative">
        <div className="max-w-7xl mx-auto text-center">
          <PurpleBackgroundRings top="-10px" left="5%" opacity={0.06} />

          <div className="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-[#af52de] mb-3 relative z-10">
            <span>Service Agreement</span>
            <span>•</span>
            <span>Standard Terms</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-montserrat text-slate-900 tracking-tight relative z-10">
            TERMS &amp;{" "}
            <span className="text-[#af52de] relative inline-block">
              CONDITIONS
              <PurpleCurvedUnderline />
            </span>
          </h2>

          <p className="text-slate-600 font-montserrat text-sm sm:text-base max-w-3xl mx-auto mt-7 leading-relaxed relative z-10">
            Standard Terms &amp; Conditions governing professional services,
            managed IT, physical security, hardware procurement, and statements of
            work provided by <strong className="text-[#2a0942]">Valexity LLC</strong>.
          </p>

          {/* Key Terms Snapshot */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 mt-8 relative z-10">
            {[
              { icon: Clock, title: "Standard Hours", sub: "Mon–Fri, 9:00 AM – 5:30 PM" },
              { icon: CreditCard, title: "Portal Billing", sub: "ACH (0% fee) or Card (3.5%)" },
              { icon: CheckCircle2, title: "12-Month Minimum", sub: "MSP & physical security terms" },
              { icon: Building2, title: "Illinois Law", sub: "Governed by State of Illinois" },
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
      {/* 3. STICKY TOC SIDEBAR + MODULAR TERMS CARDS               */}
      {/* ========================================================= */}
      <section className="pb-20 px-6 md:px-12 lg:px-20 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT SIDEBAR: Sticky TOC + Billing & Agreement Desk */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
              <div className="bg-white rounded-3xl border border-[#edd5f8] p-6 shadow-lg">
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-purple-100">
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-900">
                    Agreement Sections
                  </h3>
                  <span className="text-[10px] font-bold text-[#af52de] bg-[#faf3fd] px-2.5 py-0.5 rounded-full border border-[#edd5f8]">
                    9 Clauses
                  </span>
                </div>
                <nav className="space-y-1.5">
                  {tocSections.map((sec) => {
                    const isActive = activeSection === sec.id;
                    return (
                      <button
                        key={sec.id}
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

              {/* Client Portal & Questions Box */}
              <div className="rounded-3xl bg-gradient-to-br from-[#170425] via-[#2a0942] to-[#7e22ce] p-6 text-white shadow-xl border border-[#af52de]/30 relative overflow-hidden">
                <div className="absolute -right-10 -top-10 w-36 h-36 rounded-full border-[12px] border-white/10 pointer-events-none" />
                <div className="relative z-10 space-y-3">
                  <span className="inline-block text-[10px] font-extrabold uppercase tracking-widest text-[#d978fc] bg-white/10 px-3 py-1 rounded-full border border-white/15">
                    Client Support &amp; Billing
                  </span>
                  <h4 className="text-lg font-extrabold font-montserrat">
                    Questions on These Terms?
                  </h4>
                  <p className="text-xs text-purple-100/90 leading-relaxed">
                    Manage payment methods in the Client Portal or reach out to Valexity management for invoice or Statement of Work inquiries.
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
                    <a
                      href="https://valexity.itclientportal.com/ClientPortal/Login.aspx"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#7e22ce] hover:bg-[#faf3fd] font-bold text-xs shadow-md transition-all"
                    >
                      <span>Client Portal</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/25 font-bold text-xs transition-all"
                    >
                      <span>Contact Us</span>
                    </Link>
                  </div>
                </div>
              </div>
            </aside>

            {/* RIGHT MAIN CONTENT: Structured Clause Cards */}
            <div id="main-content" className="lg:col-span-8 space-y-8">
              {/* 1. SCOPE OF SERVICES */}
              <article
                id="scope-of-services"
                className="scroll-mt-24 bg-white rounded-3xl p-6 sm:p-8 border border-[#edd5f8] shadow-sm space-y-4"
              >
                <div className="flex items-center gap-3.5 pb-4 border-b border-purple-100">
                  <div className="w-11 h-11 rounded-2xl bg-[#faf3fd] border border-[#edd5f8] text-[#af52de] flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#af52de]">
                      Clause 01
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold font-montserrat text-slate-900">
                      1. SCOPE OF SERVICES
                    </h2>
                  </div>
                </div>
                <p className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed">
                  Company (Valexity LLC) agrees to assist Client with professional services, goods, and advice as set forth in one or more applicable statements of work, quotes, or service tickets (each, a “Statement of Work”) that may be executed from time-to-time under this Agreement (collectively, the “Services”). To be effective, each Statement of Work (if any) shall reference this Agreement and, when executed by both parties, shall automatically be deemed a part of, and governed by the terms of, this Agreement. Each Statement of Work is enforceable according to the terms and conditions contained therein, and in the event of a direct conflict between the language of this Agreement and any Statement of Work, the language of the Statement of Work shall control, but only with respect to that particular Statement of Work. Company shall perform all Services in accordance with the relevant best practices for the industry, as well as those service levels explicitly described in any relevant Statement of Work. All services provided are based on a customary work schedule or a typical business day, Monday through Friday, 9:00 AM to 5:30 PM (Company and standard holidays excluded). If the client requires Company to work other than during these indicated times, hourly incremental overtime rates may apply, unless previously agreed to in writing in advance by Client and Company. For all Statement of Work ordered, the Company will commence ordering of the Client’s components as soon as possible after Client’s written approval and initial down-payment. The Company will make reasonable efforts to deliver the items ordered by Client as soon as they are received unless a different time has been agreed to by Client and the Company in writing. The pricing listed in any Statement of Work may not include shipping costs, insurance and local sales and value added taxes. Additional costs for necessary permits may be incurred and are not included. Shipping costs, insurance and taxes are the responsibility of the Client unless there is an agreement in writing between the Company and Client to the contrary. Client must provide documentation of tax-exempt status if Client is not subject to sales tax. Regarding Managed Services, Company warrants and represents that Services shall be available to Client on a consistent and reliable basis, except during Scheduled Downtime or as the result of a Force Majeure, or due to client-side downtime.
                </p>
              </article>

              {/* 2. EXCLUSIONS FROM SCOPE OF SERVICES */}
              <article
                id="exclusions"
                className="scroll-mt-24 bg-white rounded-3xl p-6 sm:p-8 border border-[#edd5f8] shadow-sm space-y-4"
              >
                <div className="flex items-center gap-3.5 pb-4 border-b border-purple-100">
                  <div className="w-11 h-11 rounded-2xl bg-[#faf3fd] border border-[#edd5f8] text-[#af52de] flex items-center justify-center shrink-0">
                    <Ban className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#af52de]">
                      Clause 02
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold font-montserrat text-slate-900">
                      2. EXCLUSIONS FROM SCOPE OF SERVICES
                    </h2>
                  </div>
                </div>
                <p className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed">
                  Company is not responsible for any specialized work not included in the scope of Company’s agreement. Such work must be performed by a third-party with the needed expertise, the Client is responsible for hiring said party. This also applies to any trade work (i.e.: electrical, construction) required to successfully complete the installation work required under this Agreement. Any and all necessary trade work is to be completed by the Client or by another contractor at the Client’s expense. Unless otherwise agreed in writing, Company quotes all projects and work without any electrical/construction expenses included in the proposal. Any cabling problems encountered during any phase of this project will be the responsibility of the Client, unless Company has provided installation or has provided upgrades to that particular cabling section, and/or it is under warranty. Additional charges will apply at Company’s Time and Material rate to correct the problem. Company is not liable or responsible for any damage or faulty installations by other contractors supplied hired by Client.
                </p>
              </article>

              {/* 3. PAYMENT */}
              <article
                id="payment"
                className="scroll-mt-24 bg-white rounded-3xl p-6 sm:p-8 border border-[#edd5f8] shadow-sm space-y-4"
              >
                <div className="flex items-center gap-3.5 pb-4 border-b border-purple-100">
                  <div className="w-11 h-11 rounded-2xl bg-[#faf3fd] border border-[#edd5f8] text-[#af52de] flex items-center justify-center shrink-0">
                    <CreditCard className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#af52de]">
                      Clause 03
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold font-montserrat text-slate-900">
                      3. PAYMENT
                    </h2>
                  </div>
                </div>

                <div className="space-y-3">
                  <ClauseBlock code="a.)">
                    All invoices are due upon receipt. A payment method must be on file for every serviceable project, service, and order, without exception. All payments must be made through the client portal — checks are not accepted, and clients must set up either ACH or a credit card as their payment method on file; a 3.5% processing fee applies to credit card payments, while ACH carries no fee. Monthly managed services are billed automatically each month to the payment method on file, and autopay is required for all monthly recurring services; all other orders and billable service calls are billed to the payment method on file once the invoice becomes due. Access to the portal, where clients can set up and manage payment methods and view invoices, is provided to each client to manage their account.
                  </ClauseBlock>

                  <ClauseBlock code="b.)">
                    In the event the monthly payments are not made for managed services, support services will be unavailable to the client from the date of the non-payment. A full disruption of services will apply for Managed Services invoices that are unpaid past 60 days. Should this occur, a reinstatement fee will apply based on the extent of services needed. Invoices past due 30 days or more accrue a late fee of 2.8% a month (33.6% per annum) or $25.00 per month past due, whichever amount is greater.
                  </ClauseBlock>

                  <ClauseBlock code="c.)">
                    Any accounts outstanding past 90 days will be sent to collections or any other legal recourse to settle the account. Client agrees to these terms and accepts to be liable for all reasonable attorneys’ fees, as well as costs incurred in collection of past due balances including but not limited to collection fees, filing fees and court costs.
                  </ClauseBlock>

                  <ClauseBlock code="d.)" title="TIME IS OF THE ESSENCE IN THE PERFORMANCE OF ALL PAYMENT OBLIGATIONS BY CLIENT.">
                    Any disputes, concerns or issues in regards to the work performed by the Company or its employees, staff members, or subcontractors must be sent to the Company’s management in written form. Company will take immediate action to rectify any problem or concern. Invoices may be disputed within five (5) days of issue date. Client must include a written explanation of what portion of the invoice is disputed. The written explanation of the portion of the invoice disputed must be addressed to an Valexity Technologies manager. Any invoices disputed after five (5) days of issuance will not be considered.
                  </ClauseBlock>

                  <ClauseBlock code="e.)">
                    All MSP and physical security services require at a very minimum a one (1) year term agreement, with options or requirements for other commitments specified in the Statement of Work. Any additional work requested will be billed separately and is subject to Company’s current standard rates. If client already has existing MSP services with Company, new services will be added to existing monthly services agreement with the necessary fees. Additions to an existing recurring contract will extend the contractual terms twelve (12) months for the entire contract starting from the date additional recurring services were added. Changes in number of computers, servers, firewalls/locations, or other systems at client’s site must be notified and updated immediately to Company for MSP agreement to be eligible for support and valid; changes in monthly billing will reflect up-to-date number of systems covered and will be subject to fees from date of addition.
                  </ClauseBlock>

                  <ClauseBlock code="f.)">
                    Unless otherwise stated in writing, each Statement of Work ordered by the Client will need a minimum deposit of one hundred percent (100%) of parts plus fifty percent (50%) of labor plus any applicable tax and shipping. If Statement of Work does not include any components, fifty percent (50%) of the total cost of the Statement of Work must be paid prior to services being performed. In certain instances, or large projects, progressive billing for the project may also be put into place at the discretion of the Finance Manager. The outstanding amount, plus any other additional charges incurred during the project, are due on the same day of project completion. If a service request is placed without a specific statement of work or quote, the invoice for the labor will outline payment terms. Pricing on quoted orders are dependent on vendor pricing and is not guaranteed. Orders with a down payment invoice that is not paid 21 days after the date of the invoice will be canceled and must go through the quoting process again to obtain updated pricing.
                  </ClauseBlock>

                  <ClauseBlock code="g.)">
                    Client acknowledges that the cost of parts, equipment, hardware, software licenses, and other materials may fluctuate based on market conditions, manufacturer pricing, supply chain disruptions, or other factors outside of Provider’s control. In the event that the price of any Materials increases after the date a quote, estimate, or invoice is issued, Provider shall have the right to adjust the applicable invoice(s) to reflect the increased cost. Client agrees to pay any such difference in price as a condition of Provider procuring, delivering, or installing the affected Materials. Provider will provide notice of the adjustment and will not be obligated to proceed with procurement or installation until the increased amount is paid or otherwise approved by Client in writing.
                  </ClauseBlock>

                  <ClauseBlock code="h.)" title="ANNUAL RATE ADJUSTMENT.">
                    Company reserves the right to increase the monthly service rates for all agreements by up to four percent (4%) annually. Such increases will take effect on the anniversary date of the agreement or at the start of each new term, whichever is applicable. Client will be notified of any rate adjustment no less that thirty (30) days prior to the effective date of the increase. For clients enrolled in multi-year agreements, the annual rate adjustment applies to each year of the term. The rate adjustment is not a breach of the agreed-upon pricing, but rather a standard cost-of-business adjustment to account for increases in vendor costs, software licensing, labor, and other operational expenses. Continued use of Company’s services following notice of a rate adjustment constitutes Client’s acceptance of the updated rates.
                  </ClauseBlock>
                </div>
              </article>

              {/* 4. RETURN / EXCHANGES AND RMA PROCESS */}
              <article
                id="returns-rma"
                className="scroll-mt-24 bg-white rounded-3xl p-6 sm:p-8 border border-[#edd5f8] shadow-sm space-y-4"
              >
                <div className="flex items-center gap-3.5 pb-4 border-b border-purple-100">
                  <div className="w-11 h-11 rounded-2xl bg-[#faf3fd] border border-[#edd5f8] text-[#af52de] flex items-center justify-center shrink-0">
                    <RotateCcw className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#af52de]">
                      Clause 04
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold font-montserrat text-slate-900">
                      4. Return/Exchanges and RMA Process
                    </h2>
                  </div>
                </div>

                <p className="text-xs sm:text-[13.5px] text-slate-700 font-semibold leading-relaxed">
                  All sales are final. Any return or exchange is subject to prior written approval by the Company which shall be granted or denied at the Company’s sole discretion.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  <ClauseBlock code="a.)" title="Restocking Fee">
                    A restocking fee will apply, calculated as the greater of $30 or a percentage based on the item’s value, availability and other factors.
                  </ClauseBlock>

                  <ClauseBlock code="b.)" title="Timeframe">
                    All return requests must be submitted to the Company within ten (10) calendar days of delivery or installation, as applicable. This timeframe is required to allow the Company sufficient time to comply with applicable vendor or manufacturer return and RMA deadlines. Approved returns must comply with all timelines and instructions provided by the Company. Return timelines may be subject to vendor or manufacturer requirements, and items returned outside of applicable deadlines may not be accepted. The Company shall not be held liable for any costs, losses, or denied credits resulting from missed return or RMA deadlines.
                  </ClauseBlock>

                  <ClauseBlock code="c.)" title="Conditions & Packaging">
                    All approved returns must be received in original packaging and in like-new, resalable condition, unless otherwise authorized in writing by the Company.
                  </ClauseBlock>

                  <ClauseBlock code="d.)" title="Adjustments">
                    The Company reserves the right to adjust restocking fees, return eligibility, and timelines based on vendor or manufacturer policies, contractual obligations, or specific client circumstances.
                  </ClauseBlock>
                </div>
              </article>

              {/* 5. ACCESS TO PREMISES */}
              <article
                id="access-to-premises"
                className="scroll-mt-24 bg-white rounded-3xl p-6 sm:p-8 border border-[#edd5f8] shadow-sm space-y-4"
              >
                <div className="flex items-center gap-3.5 pb-4 border-b border-purple-100">
                  <div className="w-11 h-11 rounded-2xl bg-[#faf3fd] border border-[#edd5f8] text-[#af52de] flex items-center justify-center shrink-0">
                    <KeyRound className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#af52de]">
                      Clause 05
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold font-montserrat text-slate-900">
                      5. ACCESS TO PREMISES
                    </h2>
                  </div>
                </div>
                <p className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed">
                  To the extent that Services are performed on Client’s premises (“Premises”), Client hereby grants to Company the right of ingress and egress over the Premises and further grants Company a license to provide the Services described in any Statement of Work within the Premises. To the extent that Services are provided to Client on property other than the Premises, it shall be Client’s responsibility to secure, at Client’s own cost, prior to the commencement of any Services, any necessary rights of entry, licenses, permits or other permission necessary for Company to provide Services at such location(s). Client shall provide Company with any passwords or keys (digital or otherwise) that Company requires in order to provide the Services to Client. Company shall not be liable for delay in performance or nonperformance of any term or condition of this Agreement directly or indirectly resulting from Client&apos;s denial to Company of full and free access to Client&apos;s systems and components thereof, or Client’s denial to Company of full and free access to Client’s personnel or Premises pursuant to this Agreement.
                </p>
              </article>

              {/* 6. WARRANTIES; LIMITATIONS; LIMITATIONS OF LIABILITY */}
              <article
                id="warranties-liability"
                className="scroll-mt-24 bg-white rounded-3xl p-6 sm:p-8 border border-[#edd5f8] shadow-sm space-y-4"
              >
                <div className="flex items-center gap-3.5 pb-4 border-b border-purple-100">
                  <div className="w-11 h-11 rounded-2xl bg-[#faf3fd] border border-[#edd5f8] text-[#af52de] flex items-center justify-center shrink-0">
                    <ShieldAlert className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#af52de]">
                      Clause 06
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold font-montserrat text-slate-900">
                      6. WARRANTIES; LIMITATIONS; LIMITATIONS OF LIABILITY
                    </h2>
                  </div>
                </div>

                <div className="space-y-3">
                  <ClauseBlock code="a.)">
                    Any third party products provided to Client pursuant to this Agreement, including but not limited to third party hardware, software, peripherals and accessories (collectively, “Third Party Products”), shall be provided to Client carrying Manufacturer’s warranties. Company shall use reasonable efforts to assign all warranties (if any) for the Third Party Products to Client, but will have no liability whatsoever for such third party products and software, including Managed Services software and offerings. All Third-Party Products are provided without any warranty as between Company and Client, and Company shall not be held liable as an insurer or guarantor of the performance or quality of Third Party Products. Company assumes no liability for failure of equipment or software or any losses resulting from such failure.
                  </ClauseBlock>

                  <ClauseBlock code="b.)">
                    Although best practices and protection is offered through the Managed Services offerings and other security measures, the Company will assume no responsibility and shall not be held liable for any attacks or issues arising from malware, ransomware, crypto-ware or other malicious attacks stemming from similar destructive and harmful software, hacking attacks, etc. Client is encouraged to be vigilant and take proactive participation in the protection of property, data and information. Due to the ever-changing nature of software and other technologies, different software bundles or applications may be used or changed during the duration of the Managed Services offering. Company reserves the right to make any changes to third party products, software bundles, underlying platforms or technologies used with/for Client that may differ from the original outlined software in the Managed Services agreement. Not all software or services listed in managed services offering may be compatible with clients’ existing technology infrastructure, configurations, systems or networks. Deployment and installation will be done at Company’s discretion.
                  </ClauseBlock>

                  <ClauseBlock code="c.)">
                    Client agrees that client retains the sole responsibility for its software licensing and warrants and represents that it shall not use systems or software for any purposes or activities that violate the laws of any jurisdiction, including the sending of unsolicited, bulk commercial email (i.e., SPAM), etc.
                  </ClauseBlock>

                  <ClauseBlock code="d.)" highlight>
                    Client agrees that client retains the sole responsibility for the life and health of persons on the premise: for protecting against property and personal injury losses in the premises for both the Client and others, Client agrees that Valexity LLC is not responsible for personal injury or other losses which are allegedly caused by improper operation or non-operation of the CCTV system or other computer / technology systems, including cases where these systems never function. The client further agrees that Valexity LLC is not an insurer, and that insurance, if any covering personal injury and other losses shall be obtained by the client. If there is any liability on Valexity LLC’s part, it will be limited to two hundred fifty dollars ($250) and this liability shall be exclusive; and that the provisions of this section shall apply if loss or damage, irrespective of cause or origin, results directly or indirectly to person or property, from performance or nonperformance of the obligations imposed by this contract, or from negligence, active or otherwise, of dealer, their agents, servants, assigns or employees.
                  </ClauseBlock>
                </div>
              </article>

              {/* 7. RENEWALS & TERMINATION */}
              <article
                id="renewals-termination"
                className="scroll-mt-24 bg-white rounded-3xl p-6 sm:p-8 border border-[#edd5f8] shadow-sm space-y-4"
              >
                <div className="flex items-center gap-3.5 pb-4 border-b border-purple-100">
                  <div className="w-11 h-11 rounded-2xl bg-[#faf3fd] border border-[#edd5f8] text-[#af52de] flex items-center justify-center shrink-0">
                    <RefreshCw className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#af52de]">
                      Clause 07
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold font-montserrat text-slate-900">
                      7. RENEWALS &amp; TERMINATION
                    </h2>
                  </div>
                </div>

                <div className="space-y-3">
                  <ClauseBlock code="a.)">
                    Managed Services Provided (MSP), including physical security services, (if applicable). All MSP and physical security services are subject to the terms and duration outlined in agreement; upon the expiration of the terms, the Managed Services agreement will auto-renew with the same duration as the original agreement unless otherwise stated in writing. All contracts require a minimum twelve (12) month term for all services. Month-to-month terms are no longer applicable, and all contracts will be auto-renewed at a minimum of twelve (12) months. Client may cancel Agreement auto-renewal by providing the Company written notice of termination a minimum of thirty (30) days before renewal date. Client may also terminate agreement at any time by paying the remaining monthly fees left in the agreement. Client acknowledges that monthly prices or rates may be subject to increases at time of renewal and new rates may apply for new term. Client will be notified of applicable rate changes before the notice of cancellation is due. Company reserves the right to terminate MSP agreement for any reason at any time by providing the Client party with thirty (30) days prior written notice.
                  </ClauseBlock>

                  <ClauseBlock code="b.)" title="Without Cause.">
                    Either party may terminate separate Statements of Work for any reason by providing the other party with thirty (30) days prior written notice. Any Statements of Work already approved and placed by Client are still subject to payment of all goods purchased and services that have been performed.
                  </ClauseBlock>

                  <ClauseBlock code="c.)" title="Equipment Removal.">
                    Upon termination of this Agreement for any reason, Client shall provide Company with access, during normal business hours, to Client’s premises (or any other locations at which Company-owned equipment is located) to enable Company to remove all Company-owned equipment, software, or other items from such premises (if any).
                  </ClauseBlock>

                  <ClauseBlock code="d.)" title="Transition.">
                    In the event this Agreement is terminated for any reason whatsoever, all Client data held by Company shall be returned to the Client (provided that all fees due and owing to Company under this Agreement are paid to Company in full) in a commercially reasonable manner and time frame, not to exceed thirty (30) calendar days from the last day the agreement is active. In the event that Client Requests Company’s assistance to transition to a new service provider, Company shall do so provided that (i) all fees due and owing to Company under this Agreement are paid to Company in full prior to Company providing its assistance to Client, and (ii) Client agrees to pay Company its then-current hourly rate for such assistance, with upfront amounts to be paid to Company as agreed upon between the parties. Company shall have no obligation to store or maintain any Client data in Company’s possession or control following the termination of this Agreement. Company shall be held harmless for and indemnified by Client against any and all claims, costs, fees, or expenses incurred by either party that arise from, or are related to, Company’s deletion of Client data beyond the time frames described in this Section.
                  </ClauseBlock>

                  <ClauseBlock code="e.)" title="Impact.">
                    Termination of a Statement of Work shall not act as a termination of any other Statement of Work or as a termination of this Agreement as a whole. Termination of this Agreement, however, shall act as a termination of all Statements of Work then pending, unless the parties agree otherwise in writing.
                  </ClauseBlock>

                  <ClauseBlock code="f.)" title="No Liability:">
                    Unless expressly stated in this Agreement, neither party shall be liable to the other party or any third party for any compensation, reimbursement, losses, expenses, costs or damages (collectively, “Damages”) arising from or related to, directly or indirectly, the termination of this Agreement for any reason, or for Damages arising from or relating to Company’s disclosure of information pursuant to any valid legal request to which Company is required to comply. This waiver of liability shall include, but shall not be limited to, the loss of actual or anticipated profits, anticipated or actual sales, and of expenditures, investments, or commitments in connection with such party’s or any third party’s goodwill or business.
                  </ClauseBlock>

                  <ClauseBlock code="g.)">
                    In addition to all other rights and remedies at law or equity that Service Provider may have if an event of default occurs, Service Provider, at its option without further notice to customer, may declare immediately due and payable the unpaid balance of the value of this agreement, together with all other sums owed by customer under this agreement.
                  </ClauseBlock>

                  <ClauseBlock code="h.)" title="OFFBOARDING FEES." highlight>
                    Upon early termination or expiration of this Agreement for any reason, Client agrees to reimburse Company for all time spent offboarding Client&apos;s systems, accounts, data, and any other services managed by Company under this Agreement. Offboarding is billed at Company&apos;s then-current standard Time and Materials rate based solely on the actual time required to complete the offboarding process. Offboarding fees are due upon receipt and are non-refundable. If Client does not request any data or materials, no Termination Fee will be assessed. If Client requests data exports, reports, or requires coordination with Client&apos;s IT department to transfer information, such work will be billed accordingly. The total time and cost will vary based on the complexity of the deletion and the client’s request.{" "}
                    <span className="block mt-2 font-bold text-[#2a0942]">
                      COMPANY IS UNDER NO OBLIGATION TO RETAIN, PRESERVE, STORE, OR RETURN ANY CLIENT DATA UPON TERMINATION OF THIS AGREEMENT. CLIENT SHOULD HAVE NO EXPECTATION THAT ANY DATA, CONFIGURATIONS, CREDENTIALS, OR OTHER INFORMATION MANAGED BY COMPANY WILL BE AVAILABLE FOLLOWING TERMINATION. BY SIGNING THIS AGREEMENT, CLIENT ACKNOWLEDGES AND AGREES THAT ALL DATA PROVIDED TO OR MANAGED BY COMPANY WILL BE PERMANENTLY DELETED UPON TERMINATION.
                    </span>
                  </ClauseBlock>
                </div>
              </article>

              {/* 8. MISCELLANEOUS */}
              <article
                id="miscellaneous"
                className="scroll-mt-24 bg-white rounded-3xl p-6 sm:p-8 border border-[#edd5f8] shadow-sm space-y-4"
              >
                <div className="flex items-center gap-3.5 pb-4 border-b border-purple-100">
                  <div className="w-11 h-11 rounded-2xl bg-[#faf3fd] border border-[#edd5f8] text-[#af52de] flex items-center justify-center shrink-0">
                    <Scale className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#af52de]">
                      Clause 08
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold font-montserrat text-slate-900">
                      8. MISCELLANEOUS
                    </h2>
                  </div>
                </div>

                <div className="space-y-3">
                  <ClauseBlock code="a.)" title="Amendment.">
                    No amendment or modification of this Agreement or any Statement of Work (including any schedules or exhibits) shall be valid or binding upon the parties unless such amendment or modification specifically refers to this Agreement, is in writing, and is signed by one of the Designated Contacts of each party.
                  </ClauseBlock>

                  <ClauseBlock code="b.)" title="Time Limitations.">
                    The parties mutually agree that any action for breach of or upon a matter arising out of this Agreement or any Statement of Work must be commenced within six (6) months after the cause of action accrues or the action is forever barred.
                  </ClauseBlock>

                  <ClauseBlock code="c.)" title="Severability.">
                    If any provision hereof or any Statement of Work is declared invalid by a court of competent jurisdiction, such provision shall be ineffective only to the extent of such invalidity, illegibility or unenforceability so that the remainder of that provision and all remaining provisions of this Agreement or any Statement of Work shall be valid and enforceable to the fullest extent permitted by applicable law.
                  </ClauseBlock>

                  <ClauseBlock code="d.)" title="Other Terms.">
                    Company shall not be bound by any terms or conditions printed on any purchase order, invoice, memorandum, or other written communication between the parties unless such terms or conditions are incorporated into a duly executed Statement of Work. In the event any provision contained in this Agreement is held to be unenforceable in any respect, such unenforceability shall not affect any other provision of this Agreement, and the Agreement shall be construed as if such an unenforceable provision or provisions had never been included in this Agreement.
                  </ClauseBlock>

                  <ClauseBlock code="e.)" title="No Waiver.">
                    The failure of either party to enforce or insist upon compliance with any of the terms and conditions of this Agreement, the temporary or recurring waiver of any term or condition of this Agreement, or the granting of an extension of the time for performance, shall not constitute an Agreement to waive such terms with respect to any other occurrences.
                  </ClauseBlock>

                  <ClauseBlock code="f.)" title="Merger.">
                    This Agreement, together with any Statement(s) of Work, sets forth the understanding of the parties and supersedes any and all prior agreements, arrangements or understandings related to the Services, and no representation, promise, inducement or statement of intention has been made by either party which is not embodied herein. Any document that is not expressly and specifically incorporated into this Agreement or Statement of Work shall act only to provide illustrations or descriptions of Services to be provided and shall not act to modify this Agreement or provide binding contractual language between the parties. Company shall not be bound by any agents’ or employees’ representations, promises or inducements not explicitly set forth herein.
                  </ClauseBlock>

                  <ClauseBlock code="g.)" title="Force Majeure.">
                    Company shall not be liable to Client for delays or failures to perform its obligations under this Agreement or any Statement of Work because of circumstances beyond its reasonable control. Such circumstances include, but shall not be limited to, any acts or omissions of any governmental authority, natural disaster, act of a public enemy, acts of terrorism, riot, sabotage, disputes or differences with workmen, power failure, communications delays/outages, delays in transportation or deliveries of supplies or materials, acts of God, or any other events beyond the reasonable control of Company.
                  </ClauseBlock>

                  <ClauseBlock code="h.)" title="Non-Solicitation.">
                    Client acknowledges and agrees that during the term of this Agreement and for a period of one (1) year following the termination of this Agreement or from last date of work done for Client, Client will not, individually or in conjunction with others, directly or indirectly solicit, induce or influence any of Company’s employees or subcontractors to discontinue or reduce the scope of their business relationship with Company, or recruit, solicit or otherwise influence any employee or agent of Company to discontinue such employment or agency relationship with Company. In the event that Client violates these terms, the parties acknowledge and agree that the damages to Company would be difficult or impracticable to determine, and agree that in such event, as Company’s sole and exclusive remedy therefore, Client shall pay Company as liquidated damages and not as a penalty an amount equal to fifty percent (50%) percent of that employee or subcontractor’s first year of base salary with Client (including any signing or other bonus).
                  </ClauseBlock>

                  <ClauseBlock code="i.)" title="Insurance.">
                    Company and Client shall each maintain, at their own expense, all insurance reasonably required in connection with this Agreement or any Statement of Work, including but not limited to, workers compensation and general liability.
                  </ClauseBlock>

                  <ClauseBlock code="j.)" title="Records.">
                    Photos or other records of services performed may be taken by the Company for use in their records, evaluations, portfolio or marketing material; these photos are the property of the Company. If Client does not approve of the use of these photos, said restriction must be requested in writing by client before start of project. All services provided by Valexity Technologies will be pursuant to the direction of Client.
                  </ClauseBlock>

                  <ClauseBlock code="k.)" title="Governing Law; Venue.">
                    This Agreement and any Statement of Work shall be governed by, and construed according to, the laws of the State of Illinois.
                  </ClauseBlock>

                  <ClauseBlock code="l.)" title="Independent Contractor.">
                    Each party is an independent contractor of the other, and neither is an employee, partner or joint venture of the other.
                  </ClauseBlock>

                  <ClauseBlock code="m.)" title="Subcontractors.">
                    Company may subcontract part or all of the Services to one or more third parties provided, however that Company shall be responsible for, and shall guarantee, all work performed by any Company-designated subcontractor as if Company performed such work itself. Notwithstanding the foregoing, Company shall not delegate or subcontract any Services that are expressly designated as being non-delegable by Client on a statement of work.
                  </ClauseBlock>

                  <ClauseBlock code="n.)" title="Counterparts.">
                    The parties may execute and deliver this Agreement and any Statement of Work in any number of counterparts, each of which shall be deemed an original and all of which, when taken together, shall be deemed to be one agreement. Each party acknowledges and agrees that this Agreement may be executed and transmitted to the other party via electronic means. Accordingly, a party may execute and deliver this Agreement (or any Statement of Work) electronically (e.g., by digital signature and/or electronic reproduction of a handwritten signature), and the receiving party shall be entitled to rely upon the apparent integrity and authenticity of such signature for all purposes.
                  </ClauseBlock>

                  <ClauseBlock code="o.)" title="Standard Terms.">
                    The terms of this Agreement referred to herein will govern all transactions between Company and Client. Client accepts these Standard Terms with Company by executing this Agreement and reaffirms these Standard Terms and Conditions by engaging Company to perform or procure any services. These Standard Terms and Conditions can be modified or changed at any time. Any changes or updates will be communicated via email. Continuation of services will be considered acceptance of the Standard Terms and Conditions.
                  </ClauseBlock>
                </div>
              </article>

              {/* 9. ELECTRONIC WASTE (E-WASTE) */}
              <article
                id="electronic-waste"
                className="scroll-mt-24 bg-white rounded-3xl p-6 sm:p-8 border border-[#edd5f8] shadow-sm space-y-4"
              >
                <div className="flex items-center gap-3.5 pb-4 border-b border-purple-100">
                  <div className="w-11 h-11 rounded-2xl bg-[#faf3fd] border border-[#edd5f8] text-[#af52de] flex items-center justify-center shrink-0">
                    <Recycle className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#af52de]">
                      Clause 09
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold font-montserrat text-slate-900">
                      9. ELECTRONIC WASTE (E-WASTE)
                    </h2>
                  </div>
                </div>
                <p className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed">
                  Client is solely responsible for the proper disposal of all end-of-life, surplus, or decommissioned electronic equipment at their premises. E-Waste disposal is not a service provided by Company under this Agreement. In the event that Client fails to arrange disposal of electronic equipment and Company is required to remove, transport, or dispose of such equipment in the course of performing Services, Client agrees to reimburse Company for all costs incurred. A base fee of $250.00 per occurrence will apply, plus additional per-unit fees determined by the type of equipment and the actual cost of responsible recycling and disposal at the time of removal. Company will provide Client with the applicable fees prior to or at the time of removal. These fees are due upon receipt and are non-refundable. Client is solely responsible for ensuring all data is removed from any equipment prior to Company handling it; Company assumes no liability for data remaining on devices. Company reserves the right to refuse removal of any equipment at its sole discretion.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
