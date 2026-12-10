import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BentoFeatureCard from "../components/BentoFeatureCard";
import {
  ArrowRight,
  BarChart3,
  Bot,
  BrainCircuit,
  Check,
  CloudUpload,
  Cpu,
  Handshake,
  Laptop,
  Layers,
  Lightbulb,
  Lock,
  Radio,
  Settings,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
} from "lucide-react";

const PARTNER_LOGOS = [
  { name: "Microsoft Azure", src: "https://www.valexity.com/assets/partners/img1.png" },
  { name: "Office 365", src: "https://www.valexity.com/assets/partners/img2.png" },
  { name: "T-Mobile", src: "https://www.valexity.com/assets/partners/img5.png" },
  { name: "Cisco Meraki", src: "https://www.valexity.com/assets/partners/img6.png" },
  { name: "Datto", src: "https://www.valexity.com/assets/partners/img7.png" },
  { name: "Wasabi", src: "https://www.valexity.com/assets/partners/img8.png" },
  { name: "HP", src: "https://www.valexity.com/assets/partners/img9.png" },
  { name: "Kove", src: "https://www.valexity.com/assets/partners/img11.png" },
  { name: "Lenovo", src: "https://www.valexity.com/assets/partners/img12.png" },
  { name: "Dell Technologies", src: "https://www.valexity.com/assets/partners/img14.png" },
  { name: "Cloudflare", src: "https://www.valexity.com/assets/partners/img15.png" },
  { name: "Allied Telesis", src: "https://www.valexity.com/assets/partners/img16.png" },
  { name: "G Suite", src: "https://www.valexity.com/assets/partners/img18.png" },
  { name: "Microsoft Silver Partner", src: "https://www.valexity.com/assets/partners/img19.png" },
];

const SERVICE_CARDS = [
  {
    id: "it-services",
    number: "01",
    badge: "Infrastructure",
    title: "IT Services",
    description:
      "Proactive IT management, cybersecurity, cloud infrastructure, and hardware procurement built for uptime.",
    highlights: [
      { label: "Cyber Security", route: "/cyber-security" },
      { label: "Managed & Co-Managed IT", route: "/managed-it-services" },
      { label: "Cloud, Print & Procurement", route: "/cloud-services" },
    ],
    ctaLabel: "Explore IT Services",
    route: "/it-services",
    icon: Laptop,
  },
  {
    id: "digital-services",
    number: "02",
    badge: "Web & Platforms",
    title: "Digital Services",
    description:
      "Custom website design, scalable web engineering, and seamless API integrations that accelerate growth.",
    highlights: [
      { label: "Website Design & UX", route: "/website-design-services" },
      { label: "Website Development", route: "/website-development-services" },
      { label: "API & System Integration", route: "/api-integration-services" },
    ],
    ctaLabel: "Explore Digital Services",
    route: "/digital-services",
    icon: Layers,
  },
  {
    id: "telecom-services",
    number: "03",
    badge: "Connectivity",
    title: "Telecom Services",
    description:
      "Business-grade communications, dedicated fiber broadband, and wireless failover engineered for reliability.",
    highlights: [
      { label: "Cloud VoIP Telephony", route: "/voip-services" },
      { label: "Business Fiber Broadband", route: "/broadband-services" },
      { label: "Cellular & 5G Failover", route: "/cellular-services" },
    ],
    ctaLabel: "Explore Telecom Services",
    route: "/telecom-services",
    icon: Radio,
  },
  {
    id: "ai-engineering",
    number: "04",
    badge: "AI Solutions",
    title: "AI Engineering",
    description:
      "End-to-end AI engineering and custom enterprise AI solutions that automate workflows and unlock data.",
    highlights: [
      { label: "Custom AI Agents & Copilots", route: "#ai-engineering", isAnchor: true },
      { label: "Private LLM & RAG Pipelines", route: "#ai-engineering", isAnchor: true },
      { label: "AI Workflow Automation", route: "#ai-engineering", isAnchor: true },
    ],
    ctaLabel: "Explore AI Solutions",
    route: "#ai-engineering",
    isAnchor: true,
    icon: BrainCircuit,
  },
];

const AI_CAPABILITIES = [
  {
    title: "Custom AI Agents & Copilots",
    description:
      "Purpose-built AI assistants for customer support, IT helpdesk triage, internal knowledge lookup, and operations.",
    icon: Bot,
  },
  {
    title: "Private LLM & RAG Systems",
    description:
      "Retrieval-augmented generation connected securely to your company documents, SOPs, and databases.",
    icon: BrainCircuit,
  },
  {
    title: "AI Workflow & API Automation",
    description:
      "Intelligent automation bridging your CRM, ERP, billing, and ticketing systems to eliminate manual bottlenecks.",
    icon: Workflow,
  },
  {
    title: "AI-Ready Cloud & Guardrails",
    description:
      "Enterprise security controls, role-based access, private cloud hosting, and governance built from day one.",
    icon: Cpu,
  },
];

const SOLUTION_ITEMS = [
  {
    label: "AI Engineering & Intelligent Automation",
    route: "/api-integration-services",
  },
  {
    label: "Website & Application Development",
    route: "/website-development-services",
  },
  {
    label: "API & System Integration",
    route: "/api-integration-services",
  },
  {
    label: "Cloud & Infrastructure Solutions",
    route: "/cloud-services",
  },
  {
    label: "Network & Security Implementation",
    route: "/cyber-security",
  },
];

const STATS = [
  {
    value: "6+",
    label: "Years of Experience",
    icon: Users,
  },
  {
    value: "24/7",
    label: "Technical Support",
    icon: Layers,
  },
  {
    value: "99.9%",
    label: "System Uptime",
    icon: ShieldCheck,
  },
  {
    value: "100%",
    label: "Client Satisfaction",
    icon: Handshake,
  },
];

const CORE_VALUES = [
  {
    title: "Security First",
    description: "Protecting your data and operations.",
    icon: ShieldCheck,
  },
  {
    title: "Customer Focused",
    description: "Solutions built around your goals.",
    icon: Users,
  },
  {
    title: "Innovation",
    description: "Adopting the right technologies for real impact.",
    icon: Lightbulb,
  },
  {
    title: "Reliability",
    description: "Consistent, high-quality service you can count on.",
    icon: BarChart3,
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.45, ease: "easeOut" },
};

export default function ValexityHome() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-montserrat selection:bg-[#af52de] selection:text-white overflow-x-hidden">
      <Navbar />

      {/* ========================================================= */}
      {/* HERO SECTION */}
      {/* ========================================================= */}
      <section className="relative bg-gradient-to-br from-[#fcfbfe] via-[#f8f5fc] to-white overflow-hidden min-h-[500px] sm:min-h-[540px] lg:min-h-[560px] flex items-center">
        {/* SVG ClipPath for slanted right-side architectural panel with rounded top-left corner */}
        <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
          <defs>
            <clipPath id="valexityHeroBuildingClip" clipPathUnits="objectBoundingBox">
              <path d="M 0 1 L 0.50 0.08 Q 0.535 0.015 0.60 0.015 L 1 0.015 L 1 1 Z" />
            </clipPath>
          </defs>
        </svg>

        {/* Right-side Slanted Rounded Building Visual (Desktop) */}
        <div
          className="hidden lg:block absolute inset-y-0 right-0 w-[53%] xl:w-[52%] pointer-events-none select-none"
          aria-hidden="true"
        >
          <div
            className="w-full h-full relative overflow-hidden"
            style={{ clipPath: "url(#valexityHeroBuildingClip)" }}
          >
            <img
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=85"
              alt=""
              className="w-full h-full object-cover object-center"
            />
            {/* Dusk sky & warm sunset architectural reflection tint */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#c4b5fd]/30 via-transparent to-[#1e1b4b]/35" />
            {/* Signature magenta-purple glow along the left-bottom slanted edge */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse at 14% 76%, rgba(192, 38, 211, 0.82) 0%, rgba(147, 51, 234, 0.48) 34%, rgba(126, 34, 206, 0.14) 58%, transparent 78%)",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#a855f7]/55 via-[#a855f7]/10 to-transparent" />
          </div>
        </div>

        {/* Left Content Container */}
        <div className="w-full max-w-7xl px-6 md:px-12 lg:px-20 py-14 sm:py-16 lg:py-20 relative z-10">
          <div className="max-w-xl lg:max-w-[640px]">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-3.5 mb-4">
              <span className="text-[11px] sm:text-xs font-bold tracking-[0.18em] uppercase text-slate-700">
                IT Solutions for a Connected World
              </span>
              <span className="w-10 h-[2px] bg-[#7e22ce] rounded-full" />
            </div>

            {/* Main Headline */}
            <h1 className="text-[36px] sm:text-[46px] lg:text-[52px] font-extrabold tracking-tight leading-[1.1] text-slate-950">
              Redefining Technology
              <br />
              for a{" "}
              <span className="bg-gradient-to-r from-[#6b21a8] via-[#7e22ce] to-[#9333ea] bg-clip-text text-transparent">
                Smarter,
                <br />
                Safer Future
              </span>
            </h1>

            {/* Subtitle */}
            <p className="mt-5 text-[15px] sm:text-[16px] text-slate-600 leading-[1.6] max-w-[465px]">
              Reliable, secure, and scalable IT solutions that help businesses
              operate efficiently, innovate continuously, and grow with
              confidence.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/services"
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-gradient-to-r from-[#6b21a8] via-[#7e22ce] to-[#8b2fc9] hover:from-[#581c87] hover:to-[#7e22ce] text-white text-sm font-semibold shadow-lg shadow-[#6b21a8]/25 transition-all duration-200"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-white border border-[#7e22ce]/35 hover:border-[#7e22ce] hover:bg-[#faf5ff] text-slate-800 hover:text-[#5b21b6] text-sm font-semibold transition-all duration-200"
              >
                Talk to Our Team
              </Link>
            </div>
          </div>

          {/* Mobile/Tablet Building Image Preview */}
          <div className="mt-10 lg:hidden relative rounded-2xl overflow-hidden h-56 sm:h-72 shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85"
              alt="Modern corporate office building"
              className="w-full h-full object-cover object-center"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse at 15% 80%, rgba(192, 38, 211, 0.72) 0%, rgba(147, 51, 234, 0.35) 45%, transparent 78%)",
              }}
            />
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* OUR PARTNERS / TRUSTED PLATFORMS */}
      {/* ========================================================= */}
      <section
        id="partners"
        className="bg-[#f8f7fb] border-y border-slate-200/75 py-6 px-6 md:px-12 lg:px-20 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-6 lg:gap-10">
          <div className="text-center lg:text-left lg:pr-10 lg:border-r lg:border-slate-300/80 shrink-0">
            <span className="block text-[10px] font-bold tracking-[0.18em] uppercase text-[#7e22ce] mb-0.5">
              Our Partners
            </span>
            <p className="text-xs sm:text-sm font-bold text-slate-700 leading-snug">
              Trusted by
              <br className="hidden lg:block" />{" "}
              <span>Leading Platforms</span>
            </p>
          </div>

          <div className="our-partners-container flex-1 w-full relative overflow-hidden">
            <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-r from-[#f8f7fb] to-transparent z-10" />
            <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-l from-[#f8f7fb] to-transparent z-10" />

            <div
              className="animate-continuous-slide flex items-center py-1 select-none hover:[animation-play-state:paused]"
              style={{ animationDuration: "32s" }}
            >
              {[...PARTNER_LOGOS, ...PARTNER_LOGOS].map((partner, idx) => (
                <div
                  key={`${partner.src}-${idx}`}
                  className="partner-img-container shrink-0 px-5 sm:px-7 flex items-center justify-center"
                >
                  <img
                    src={partner.src}
                    alt={`${partner.name} logo`}
                    loading="lazy"
                    className="h-9 sm:h-11 w-auto max-w-[140px] object-contain opacity-90 hover:opacity-100 hover:scale-105 transition-all duration-300"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* OUR SERVICES */}
      {/* ========================================================= */}
      <section id="services" className="py-16 md:py-24 px-6 md:px-12 lg:px-20 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Two-column Header */}
          <motion.div
            {...fadeUp}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
          >
            <div>
              <span className="text-[11px] sm:text-xs font-bold tracking-[0.16em] uppercase text-[#7e22ce]">
                Our Services
              </span>
              <h2 className="mt-2.5 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
                Comprehensive IT Services
                <br />
                for Modern Businesses
              </h2>
            </div>

            <p className="text-sm sm:text-[15px] text-slate-600 max-w-md leading-relaxed lg:pb-1">
              From managed IT, telecom, and web platforms to dedicated AI
              engineering, we deliver end-to-end technology solutions built for
              your business.
            </p>
          </motion.div>

          {/* 4-Card Modern Bento Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
            {SERVICE_CARDS.map((card, index) => (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: index * 0.07 }}
                className="h-full"
              >
                <BentoFeatureCard
                  icon={card.icon}
                  badgeText={`${card.number} • ${card.badge}`}
                  title={card.title}
                  description={card.description}
                  bullets={card.highlights}
                  ctaLabel={card.ctaLabel}
                  ctaTo={!card.isAnchor ? card.route : undefined}
                  ctaHref={card.isAnchor ? card.route : undefined}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* EXPLICIT AI ENGINEERING & AI SOLUTIONS SHOWCASE */}
      {/* ========================================================= */}
      <section
        id="ai-engineering"
        className="relative py-16 md:py-24 px-6 md:px-12 lg:px-20 bg-gradient-to-br from-[#170425] via-[#2a0942] to-[#3b0764] text-white overflow-hidden"
      >
        {/* Subtle ambient glows */}
        <div
          className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#af52de]/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-[#7e22ce]/25 blur-3xl"
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Narrative */}
          <motion.div {...fadeUp} className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-[#d978fc]/35 text-[11px] font-bold uppercase tracking-[0.16em] text-[#e9d5ff]">
              <Sparkles className="w-3.5 h-3.5 text-[#d978fc]" />
              <span>AI Engineering &amp; AI Solutions</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight text-white">
              We Engineer{" "}
              <span className="bg-gradient-to-r from-[#e9d5ff] via-[#d978fc] to-[#af52de] bg-clip-text text-transparent">
                Custom AI Solutions
              </span>{" "}
              for Real Business Impact
            </h2>

            <p className="text-sm sm:text-[15px] text-purple-100/85 leading-relaxed">
              Valexity Technologies delivers applied AI engineering—designing,
              integrating, and securing custom AI agents, private LLM knowledge
              systems, and intelligent workflow automation tailored to your
              existing stack.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-gradient-to-r from-[#9333ea] to-[#af52de] hover:from-[#7e22ce] hover:to-[#9333ea] text-white text-sm font-semibold shadow-lg shadow-[#af52de]/30 transition-all duration-200"
              >
                <span>Talk to Our AI Engineers</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <Link
                to="/api-integration-services"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg border border-white/25 hover:border-white/50 hover:bg-white/10 text-white text-sm font-semibold transition-all duration-200"
              >
                Explore API Integrations
              </Link>
            </div>
          </motion.div>

          {/* Right 4 AI Solution Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {AI_CAPABILITIES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.38, delay: idx * 0.07 }}
                  className="rounded-2xl bg-white/[0.07] backdrop-blur-md border border-white/15 hover:border-[#d978fc]/50 hover:bg-white/[0.11] p-6 transition-all duration-300"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#af52de]/25 border border-[#d978fc]/35 text-[#e9d5ff] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" strokeWidth={1.85} />
                  </div>
                  <h3 className="text-base sm:text-[17px] font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-[13px] text-purple-100/80 leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* OUR SOLUTIONS */}
      {/* ========================================================= */}
      <section
        id="solutions"
        className="py-16 md:py-24 px-6 md:px-12 lg:px-20 bg-gradient-to-b from-white via-[#faf8fd] to-white"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Visual: Laptop Photo + Floating HUD Glass Icons */}
          <motion.div {...fadeUp} className="lg:col-span-6 relative">
            {/* Soft lavender angled backing card */}
            <div
              className="hidden sm:block absolute -bottom-4 -right-3 w-[94%] h-[92%] rounded-2xl bg-gradient-to-br from-[#ede9fe] to-[#d8b4fe]/70 -rotate-1"
              aria-hidden="true"
            />

            <div className="relative rounded-2xl overflow-hidden shadow-xl border border-purple-100 bg-slate-900 aspect-[16/10]">
              <img
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85"
                alt="Engineer working on modern cloud and security technology solutions"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#170425]/65 via-[#2a0942]/20 to-transparent" />

              {/* Floating Frosted HUD Tiles */}
              <div
                className="absolute inset-0 flex items-center justify-center gap-3 sm:gap-5 px-4 pointer-events-none"
                aria-hidden="true"
              >
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-white/15 backdrop-blur-md border border-white/35 shadow-lg flex items-center justify-center text-white -rotate-3 translate-y-2">
                  <Lock className="w-7 h-7 sm:w-8 sm:h-8" strokeWidth={1.6} />
                </div>
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-[#7e22ce]/35 backdrop-blur-md border border-white/45 shadow-xl flex items-center justify-center text-white -translate-y-2">
                  <CloudUpload className="w-9 h-9 sm:w-10 sm:h-10" strokeWidth={1.6} />
                </div>
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-white/15 backdrop-blur-md border border-white/35 shadow-lg flex items-center justify-center text-white rotate-3 translate-y-2">
                  <Settings className="w-7 h-7 sm:w-8 sm:h-8" strokeWidth={1.6} />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Solutions Copy */}
          <motion.div {...fadeUp} className="lg:col-span-6 lg:pl-4">
            <span className="text-[11px] sm:text-xs font-bold tracking-[0.16em] uppercase text-[#7e22ce]">
              Our Solutions
            </span>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
              Modern Technology Solutions
              <br />
              for Lasting Growth
            </h2>

            <ul className="mt-7 space-y-3.5">
              {SOLUTION_ITEMS.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.route}
                    className="group inline-flex items-center gap-3 text-sm sm:text-[15px] font-semibold text-slate-800 hover:text-[#6d28d9] transition-colors"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#6d28d9] text-white flex items-center justify-center shrink-0 shadow-sm group-hover:bg-[#9333ea] transition-colors">
                      <Check className="w-3 h-3" strokeWidth={3} />
                    </span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Link
                to="/services"
                className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-lg border border-[#7e22ce]/45 hover:border-[#7e22ce] hover:bg-[#faf5ff] text-slate-800 hover:text-[#6d28d9] text-sm font-semibold transition-all duration-200"
              >
                <span>View All Solutions</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* STATS RIBBON */}
      {/* ========================================================= */}
      <section className="relative bg-gradient-to-r from-[#4c1d95] via-[#6b21a8] to-[#7e22ce] text-white py-10 px-6 md:px-12 lg:px-20 overflow-hidden">
        {/* Subtle geometric edge accents */}
        <svg
          className="hidden md:block absolute left-0 top-0 h-full w-40 text-white/10 pointer-events-none"
          viewBox="0 0 160 120"
          fill="none"
          aria-hidden="true"
        >
          <path d="M0 20H70L95 45H140M0 70H55L80 95H130" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="140" cy="45" r="3" fill="currentColor" />
          <circle cx="130" cy="95" r="3" fill="currentColor" />
        </svg>
        <svg
          className="hidden md:block absolute right-0 top-0 h-full w-40 text-white/10 pointer-events-none"
          viewBox="0 0 160 120"
          fill="none"
          aria-hidden="true"
        >
          <path d="M160 30H90L65 55H20M160 85H105L80 60H35" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="20" cy="55" r="3" fill="currentColor" />
          <circle cx="35" cy="60" r="3" fill="currentColor" />
        </svg>

        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/15">
          {STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="flex items-center justify-center lg:justify-start gap-4 py-5 sm:py-3 sm:px-6 lg:px-8 first:lg:pl-0 last:lg:pr-0"
              >
                <div className="w-11 h-11 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
                  <Icon className="w-6 h-6 text-purple-100" strokeWidth={1.6} />
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-none">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs sm:text-[13px] text-purple-100/85 font-medium">
                    {stat.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ========================================================= */}
      {/* OUR VALUES */}
      {/* ========================================================= */}
      <section
        id="values"
        className="relative py-16 md:py-24 px-6 md:px-12 lg:px-20 bg-gradient-to-b from-white via-[#faf8fd]/70 to-white overflow-hidden"
      >
        {/* Soft ambient lavender glow */}
        <div
          className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-[480px] h-[480px] rounded-full bg-[#af52de]/5 blur-3xl"
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Header */}
          <motion.div {...fadeUp} className="lg:col-span-4 space-y-4">
            <span className="inline-block text-[11px] sm:text-xs font-bold tracking-[0.16em] uppercase text-[#7e22ce]">
              Our Values
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
              The Principles
              <br />
              That Drive Us
            </h2>
            <div className="w-12 h-1 rounded-full bg-gradient-to-r from-[#6b21a8] via-[#7e22ce] to-[#c084fc]" />
            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-sm">
              Every engagement is guided by security, accountability, and
              dependable execution built around your long-term growth.
            </p>
          </motion.div>

          {/* Right 2x2 Value Cards Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {CORE_VALUES.map((val, index) => {
              const Icon = val.icon;
              return (
                <motion.div
                  key={val.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: index * 0.07 }}
                  className="group relative rounded-2xl bg-white p-6 sm:p-7 border border-[#edd5f8]/90 shadow-[0_6px_24px_rgba(42,9,66,0.04)] hover:shadow-[0_14px_34px_rgba(126,34,206,0.12)] hover:border-[#af52de]/55 hover:-translate-y-1 transition-all duration-300 overflow-hidden"
                >
                  {/* Top hover accent bar */}
                  <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#6b21a8] via-[#9333ea] to-[#c084fc] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#faf5ff] to-[#f3e8ff] border border-[#e9d5ff] text-[#7e22ce] flex items-center justify-center group-hover:from-[#6b21a8] group-hover:to-[#9333ea] group-hover:text-white group-hover:border-transparent transition-all duration-300 shadow-sm">
                      <Icon className="w-5 h-5" strokeWidth={1.8} />
                    </div>
                    <span className="text-xs font-bold tracking-widest text-purple-300 group-hover:text-[#7e22ce] transition-colors">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 text-base sm:text-[17px] font-bold text-slate-900 group-hover:text-[#5b21b6] transition-colors">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-[13.5px] text-slate-600 leading-relaxed">
                    {val.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* BOTTOM CTA BANNER */}
      {/* ========================================================= */}
      <section className="px-6 md:px-12 lg:px-20 pb-16 md:pb-24 bg-white">
        <motion.div
          {...fadeUp}
          className="max-w-7xl mx-auto relative rounded-2xl overflow-hidden shadow-xl"
        >
          {/* Mountain Background Image */}
          <img
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1600&q=85"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />

          {/* Rich Left-to-Right Purple Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#2e1065]/95 via-[#4c1d95]/85 to-[#6b21a8]/45" />

          <div className="relative z-10 px-8 py-12 sm:px-12 sm:py-14 lg:px-14 lg:py-16 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Let&apos;s Build What&apos;s Next Together
            </h2>

            <p className="mt-3 text-sm sm:text-base text-purple-100/90 leading-relaxed max-w-lg">
              Partner with Valexity Technologies for secure, scalable, and
              future-ready IT solutions.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#9333ea] hover:bg-[#7e22ce] text-white text-sm font-semibold shadow-lg shadow-black/20 transition-all duration-200"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <Link
                to="/about"
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-white/55 hover:bg-white/10 text-white text-sm font-semibold transition-all duration-200"
              >
                Learn More
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
