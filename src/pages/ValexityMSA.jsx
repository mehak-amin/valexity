import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  FileText,
  Layers,
  Clock,
  KeyRound,
  CreditCard,
  Lock,
  Code2,
  RefreshCw,
  ShieldAlert,
  Scale,
  Mail,
  PhoneCall,
  ArrowRight,
  CheckCircle2,
  Building2,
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
      <linearGradient id="valexityAf52deCurveMSA" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#7e22ce" />
        <stop offset="50%" stopColor="#af52de" />
        <stop offset="100%" stopColor="#d978fc" />
      </linearGradient>
    </defs>
    <path
      d="M0,50 Q125,0 250,50"
      stroke="url(#valexityAf52deCurveMSA)"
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

const msaClauses = [
  {
    id: "agreement-structure",
    number: "01",
    title: "Agreement Structure & Definitions",
    icon: FileText,
    body: [
      "This Master Service Agreement (“MSA” or “Agreement”) is entered into between Valexity LLC d/b/a Valexity Technologies (“Company,” “Valexity,” “we,” or “us”) and the business entity executing a Statement of Work, Proposal, Service Order, or Quote (“Client”).",
      "Together with each executed Statement of Work (“SOW”) and Valexity’s posted Standard Terms & Conditions, this Agreement establishes the overarching legal and operational framework governing all Managed IT, Cybersecurity, Cloud, Digital, Procurement, and Telecom services delivered to Client.",
    ],
  },
  {
    id: "scope-of-work",
    number: "02",
    title: "Scope of Services & Statements of Work",
    icon: Layers,
    body: [
      "Specific deliverables, managed endpoints, software licenses, project milestones, SLA commitments, and pricing are defined within mutually approved Statements of Work, Quotes, or Work Orders referencing this MSA.",
      "Valexity performs all Services in alignment with recognized industry standards and vendor best practices. Where an explicit term in an executed SOW conflicts with this MSA, the SOW governs solely with respect to that specific engagement.",
    ],
  },
  {
    id: "sla-maintenance",
    number: "03",
    title: "Service Levels, Support & Maintenance",
    icon: Clock,
    body: [
      "Standard operational engineering and onsite dispatch hours run Monday through Friday, 9:00 AM to 5:30 PM Central Time (excluding standard federal and Company holidays), supplemented by 24/7 automated NOC/SOC telemetry monitoring for subscribed Managed Services agreements.",
      "To maintain peak reliability and security posture, Valexity reserves scheduled maintenance windows for OS patching, firmware updates, and security remediation. Emergency out-of-hours interventions requested outside contracted coverage may incur applicable after-hours engineering rates.",
    ],
  },
  {
    id: "client-obligations",
    number: "04",
    title: "Client Responsibilities & Site Access",
    icon: KeyRound,
    body: [
      "Client agrees to provide timely physical and remote administrative access, designated points of contact, accurate network documentation, and third-party vendor authorizations required for Valexity to execute Services without delay.",
      "Specialized third-party trade work (such as licensed electrical wiring, structural construction, or building permitting) remains Client’s responsibility unless explicitly itemized in an executed SOW.",
    ],
  },
  {
    id: "fees-billing",
    number: "05",
    title: "Fees, Invoicing & Payment Terms",
    icon: CreditCard,
    body: [
      "Client shall pay recurring managed service fees, project milestones, hardware procurement deposits, and approved time-and-materials invoices in accordance with the billing schedule specified in each SOW or invoice.",
      "Payments are processed securely via the Valexity Client Portal (0% fee on ACH/eCheck; standard 3.5% processing fee applies to credit card transactions). Shipping, insurance, carrier tariffs, and applicable state or local sales taxes remain Client’s responsibility unless valid tax-exempt documentation is supplied.",
    ],
  },
  {
    id: "confidentiality-security",
    number: "06",
    title: "Confidentiality & Data Safeguards",
    icon: Lock,
    body: [
      "Both parties agree to protect non-public business, financial, network architecture, and security credentials (“Confidential Information”) using no less than a reasonable standard of care and solely to fulfill obligations under this Agreement.",
      "Valexity applies layered safeguards—including role-based access, multi-factor authentication, and encrypted backups where contracted—to help defend Client environments, while Client retains ownership and regulatory compliance responsibility over its business records and end-user data.",
    ],
  },
  {
    id: "ip-licensing",
    number: "07",
    title: "Intellectual Property & Software Licensing",
    icon: Code2,
    body: [
      "Each party retains exclusive ownership of its pre-existing intellectual property, proprietary automation scripts, monitoring frameworks, templates, and internal methodologies.",
      "Upon full settlement of applicable fees, custom website designs, web applications, and bespoke API deliverables created specifically for Client under a Digital Services SOW vest in Client, excluding third-party open-source frameworks and Valexity’s reusable development libraries (which are licensed on a perpetual, non-exclusive basis for Client’s business use).",
    ],
  },
  {
    id: "term-termination",
    number: "08",
    title: "Term, Renewal & Offboarding",
    icon: RefreshCw,
    body: [
      "This Agreement remains in effect for as long as any active Statement of Work is in force. Recurring Managed IT, Co-Managed IT, and physical security subscriptions typically carry an initial 12-month minimum commitment unless otherwise specified in the applicable SOW.",
      "Either party may terminate an SOW for uncured material breach following thirty (30) days’ written notice. Upon expiration or termination, Client remains responsible for accrued fees, non-cancellable annual software or telecom carrier commitments, and mutually agreed offboarding documentation transfer.",
    ],
  },
  {
    id: "liability-indemnity",
    number: "09",
    title: "Warranties, Limitation of Liability & Indemnity",
    icon: ShieldAlert,
    body: [
      "Valexity warrants that Services will be performed in a professional, workmanlike manner consistent with managed IT industry standards. Manufacturer warranties govern all third-party hardware and equipment procured on Client’s behalf.",
      "To the maximum extent permitted by law, neither party shall be liable for indirect, incidental, consequential, or lost-profit damages, and Valexity’s aggregate liability arising under any claim shall not exceed the total service fees paid by Client under the applicable SOW during the preceding six (6) months. Neither party is liable for delays caused by Force Majeure events beyond reasonable control.",
    ],
  },
  {
    id: "governing-law",
    number: "10",
    title: "Governing Law & General Provisions",
    icon: Scale,
    body: [
      "This Master Service Agreement and all related Statements of Work shall be governed by and construed under the laws of the State of Illinois, without regard to conflict-of-laws rules. Valexity acts solely as an independent contractor and not as an employee, agent, or joint venturer of Client.",
      "Official legal or contractual notices may be delivered to Valexity Technologies at 3855 County Farm Road, Hanover Park, IL 60133, or by email to info@valexity.com.",
    ],
  },
];

export default function ValexityMSA() {
  const [activeSection, setActiveSection] = useState(msaClauses[0].id);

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
      {/* 1. HERO BANNER (Matching Terms & Privacy Legal Pages)     */}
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
              src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1600&q=80"
              alt="Valexity Master Service Agreement"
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
                <linearGradient id="purpleMSABannerSwoop" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#7e22ce" />
                  <stop offset="50%" stopColor="#681b99" />
                  <stop offset="100%" stopColor="#4a0e70" />
                </linearGradient>
                <linearGradient id="purpleMSAEdgeGlow" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#c084fc" stopOpacity="0.85" />
                  <stop offset="50%" stopColor="#d978fc" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#7e22ce" stopOpacity="0.4" />
                </linearGradient>
              </defs>

              <path
                d="M 0,0 L 320,0 C 370,80 410,160 480,240 C 505,270 525,300 545,320 L 0,320 Z"
                fill="url(#purpleMSABannerSwoop)"
              />
              <path
                d="M 320,0 C 370,80 410,160 480,240 C 505,270 525,300 545,320"
                stroke="url(#purpleMSAEdgeGlow)"
                strokeWidth="3.5"
                fill="none"
              />
              <path
                d="M 850,320 C 920,320 970,290 1000,240 L 1000,320 Z"
                fill="url(#purpleMSABannerSwoop)"
              />
              <path
                d="M 850,320 C 920,320 970,290 1000,240"
                stroke="url(#purpleMSAEdgeGlow)"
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
                <span>Valexity LLC • Master Service Agreement</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight font-montserrat text-white uppercase drop-shadow-md leading-tight">
                MASTER SERVICE AGREEMENT
              </h1>

              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-purple-100/90 font-montserrat">
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
                <span className="text-purple-300">&gt;</span>
                <span className="text-white font-semibold">MSA</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 2. SECTION HEADING & KEY MSA HIGHLIGHTS                   */}
      {/* ========================================================= */}
      <section className="pt-8 sm:pt-10 pb-10 px-6 md:px-12 lg:px-20 text-center relative">
        <div className="max-w-7xl mx-auto text-center">
          <PurpleBackgroundRings top="-10px" left="5%" opacity={0.06} />

          <div className="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-[#af52de] mb-3 relative z-10">
            <span>Enterprise Engagement</span>
            <span>•</span>
            <span>MSA Framework</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-montserrat text-slate-900 tracking-tight relative z-10">
            MASTER SERVICE{" "}
            <span className="text-[#af52de] relative inline-block">
              AGREEMENT
              <PurpleCurvedUnderline />
            </span>
          </h2>

          <p className="text-slate-600 font-montserrat text-sm sm:text-base max-w-3xl mx-auto mt-7 leading-relaxed relative z-10">
            Foundational commercial and service-level agreement governing{" "}
            <strong className="text-[#2a0942]">
              Managed IT, Cybersecurity, Cloud, Digital, and Telecom engagements
            </strong>{" "}
            executed with <strong className="text-[#af52de]">Valexity Technologies</strong>.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 mt-8 relative z-10">
            {[
              { icon: Layers, title: "SOW Governed", sub: "Modular statements of work" },
              { icon: Clock, title: "24/7 Monitoring", sub: "SLA-backed response targets" },
              { icon: Lock, title: "Mutual NDA", sub: "Confidential data protection" },
              { icon: Building2, title: "Illinois Law", sub: "Hanover Park, IL HQ" },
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
      {/* 3. STICKY TOC SIDEBAR + MODULAR MSA CLAUSE CARDS          */}
      {/* ========================================================= */}
      <section className="pb-20 px-6 md:px-12 lg:px-20 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT SIDEBAR: Sticky TOC + Legal Support Box */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
              <div className="bg-white rounded-3xl border border-[#edd5f8] p-6 shadow-lg">
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-purple-100">
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-900">
                    MSA Clauses
                  </h3>
                  <span className="text-[10px] font-bold text-[#af52de] bg-[#faf3fd] px-2.5 py-0.5 rounded-full border border-[#edd5f8]">
                    {msaClauses.length} Sections
                  </span>
                </div>
                <nav className="space-y-1.5">
                  {msaClauses.map((clause) => {
                    const isActive = activeSection === clause.id;
                    return (
                      <button
                        key={clause.id}
                        type="button"
                        onClick={() => scrollToSection(clause.id)}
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
                          {clause.number}
                        </span>
                        <span className="truncate">{clause.title}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Client Portal & Contract Questions Box */}
              <div className="rounded-3xl bg-gradient-to-br from-[#170425] via-[#2a0942] to-[#7e22ce] p-6 text-white shadow-xl border border-[#af52de]/30 relative overflow-hidden">
                <div className="absolute -right-10 -top-10 w-36 h-36 rounded-full border-[12px] border-white/10 pointer-events-none" />
                <div className="relative z-10 space-y-3">
                  <span className="inline-block text-[10px] font-extrabold uppercase tracking-widest text-[#d978fc] bg-white/10 px-3 py-1 rounded-full border border-white/15">
                    Contracts &amp; SOW Desk
                  </span>
                  <h4 className="text-lg font-extrabold font-montserrat">
                    Need an Executed MSA or Custom SOW?
                  </h4>
                  <p className="text-xs text-purple-100/90 leading-relaxed">
                    Request a countersigned PDF copy of our Master Service Agreement or discuss enterprise Statement of Work terms with Valexity leadership.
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
                      to="/contact"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#7e22ce] hover:bg-[#faf3fd] font-bold text-xs shadow-md transition-all"
                    >
                      <span>Request MSA Copy</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      to="/terms-and-conditions"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/25 font-bold text-xs transition-all"
                    >
                      <span>Terms &amp; Conditions</span>
                    </Link>
                  </div>
                </div>
              </div>
            </aside>

            {/* RIGHT MAIN CONTENT: Structured MSA Clauses */}
            <div id="main-content" className="lg:col-span-8 space-y-6">
              {msaClauses.map((clause) => {
                const IconComp = clause.icon;
                return (
                  <article
                    key={clause.id}
                    id={clause.id}
                    className="scroll-mt-24 bg-white rounded-3xl p-6 sm:p-8 border border-[#edd5f8] shadow-sm hover:border-[#af52de]/60 transition-colors space-y-4"
                  >
                    <div className="flex items-center gap-3.5 pb-4 border-b border-purple-100">
                      <div className="w-11 h-11 rounded-2xl bg-[#faf3fd] border border-[#edd5f8] text-[#af52de] flex items-center justify-center shrink-0">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#af52de]">
                          Clause {clause.number}
                        </span>
                        <h3 className="text-xl sm:text-2xl font-extrabold font-montserrat text-slate-900">
                          {parseInt(clause.number, 10)}. {clause.title}
                        </h3>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {clause.body.map((para, idx) => (
                        <p
                          key={idx}
                          className="text-xs sm:text-[14px] text-slate-600 leading-relaxed"
                        >
                          {para}
                        </p>
                      ))}
                    </div>
                  </article>
                );
              })}

              {/* Related Legal Navigation Banner */}
              <div className="rounded-3xl bg-[#faf3fd] border border-[#edd5f8] p-6 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-700 font-semibold">
                  <CheckCircle2 className="w-5 h-5 text-[#af52de] shrink-0" />
                  <span>
                    Review related Valexity policies and billing terms:
                  </span>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    to="/terms-and-conditions"
                    className="px-4 py-2 rounded-full bg-white border border-[#edd5f8] hover:border-[#af52de] text-xs font-bold text-[#7e22ce] transition-colors"
                  >
                    Terms &amp; Conditions
                  </Link>
                  <Link
                    to="/privacy-policy"
                    className="px-4 py-2 rounded-full bg-white border border-[#edd5f8] hover:border-[#af52de] text-xs font-bold text-[#7e22ce] transition-colors"
                  >
                    Privacy Policy
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
