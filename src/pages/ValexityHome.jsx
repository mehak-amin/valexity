import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  Shield,
  Headphones,
  TrendingUp,
  Clock,
  Server,
  Cloud,
  Globe,
  Code2,
  PhoneCall,
  Wifi,
  Radio,
  CheckCircle2,
  ExternalLink,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Menu,
  X,
  MapPin,
  Mail,
  Lock,
  Layers,
  Sparkles,
  Zap,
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

// Modern Arrow Button with Valexity #af52de Primary Theme
const ValexityArrowButton = ({
  text,
  textSize = "13px",
  className = "",
  onClick,
}) => {
  return (
    <button
      onClick={onClick}
      className={`group relative px-6 py-3.5 rounded-xl text-white font-semibold flex items-center gap-2.5 
        bg-[#af52de] hover:bg-[#9a35cc] shadow-md shadow-[#af52de]/30 transition-all duration-300 group-hover:pr-10 ${className}`}
    >
      <span
        className="font-montserrat tracking-wider uppercase font-semibold text-xs sm:text-sm"
        style={{ fontSize: textSize }}
      >
        {text}
      </span>

      {/* Animated Arrow */}
      <span className="inline-block">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 10 14"
          className="h-3 w-auto block overflow-visible"
          aria-hidden="true"
        >
          <rect
            x="0"
            y="6"
            height="2"
            fill="white"
            className="w-[12px] group-hover:w-[24px] transition-all duration-300 ease-out"
          />
          <g className="transform transition-transform duration-300 ease-out group-hover:translate-x-[12px]">
            <g transform="translate(12,0)">
              <path
                d="M0 7 L -6 1 M0 7 L -6 13"
                stroke="white"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </g>
          </g>
        </svg>
      </span>
    </button>
  );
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
      <linearGradient id="valexityAf52deCurve" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#7e22ce" />
        <stop offset="50%" stopColor="#af52de" />
        <stop offset="100%" stopColor="#d978fc" />
      </linearGradient>
    </defs>
    <path
      d="M0,50 Q125,0 250,50"
      stroke="url(#valexityAf52deCurve)"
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

// Concentric circle SVG watermark used inside cards
const CardCircleWatermark = () => (
  <svg
    className="absolute right-[-20px] top-[-20px] w-36 h-36 opacity-15 pointer-events-none"
    viewBox="0 0 100 100"
    fill="none"
  >
    <circle cx="50" cy="50" r="45" stroke="white" strokeWidth="2" strokeDasharray="4 4" />
    <circle cx="50" cy="50" r="35" stroke="white" strokeWidth="2" />
    <circle cx="50" cy="50" r="25" stroke="white" strokeWidth="2" strokeDasharray="3 3" />
    <circle cx="50" cy="50" r="15" fill="white" fillOpacity="0.1" />
  </svg>
);

// 14 Client Partners matching client original site (img1 -> img19)
const valexityPartners = [
  {
    id: "img1",
    name: "Microsoft Azure",
    src: "/assets/partners/img1.png",
    render: () => (
      <div className="flex items-center gap-2">
        <svg className="w-7 h-7 shrink-0" viewBox="0 0 24 24" fill="none">
          <path d="M5.5 19h13l-4.5-8-3.5 6-2-3-3 5z" fill="#0089D6" />
          <path d="M12.5 4l-4 7.5 2.5 4.5 7-12h-5.5z" fill="#0072C6" />
        </svg>
        <span className="font-bold text-lg tracking-tight text-[#0072C6]">Azure</span>
      </div>
    ),
  },
  {
    id: "img2",
    name: "Office 365",
    src: "/assets/partners/img2.png",
    render: () => (
      <div className="flex items-center gap-2">
        <div className="grid grid-cols-2 gap-0.5 w-6 h-6 shrink-0">
          <div className="bg-[#D83B01] rounded-sm"></div>
          <div className="bg-[#FF5000] rounded-sm"></div>
          <div className="bg-[#E03A00] rounded-sm"></div>
          <div className="bg-[#B73300] rounded-sm"></div>
        </div>
        <span className="font-bold text-base tracking-tight text-[#D83B01]">Office 365</span>
      </div>
    ),
  },
  {
    id: "img5",
    name: "T-Mobile",
    src: "/assets/partners/img5.png",
    render: () => (
      <div className="flex items-center gap-1 font-black text-xl tracking-wider text-[#E20074]">
        <span>T</span>
        <span className="text-xs">••</span>
        <span>Mobile</span>
        <span className="text-xs">•</span>
      </div>
    ),
  },
  {
    id: "img6",
    name: "Cisco Meraki",
    src: "/assets/partners/img6.png",
    render: () => (
      <div className="flex flex-col items-center leading-none">
        <span className="text-[10px] font-black tracking-widest text-slate-800">CISCO</span>
        <span className="text-lg font-bold tracking-tight text-[#67B346] mt-0.5">Meraki</span>
      </div>
    ),
  },
  {
    id: "img7",
    name: "Datto",
    src: "/assets/partners/img7.png",
    render: () => (
      <span className="font-extrabold text-2xl tracking-tighter lowercase text-[#007AC2]">
        datto
      </span>
    ),
  },
  {
    id: "img8",
    name: "Wasabi",
    src: "/assets/partners/img8.png",
    render: () => (
      <div className="flex items-center gap-1.5">
        <div className="w-6 h-6 rounded-full border-2 border-[#00B050] flex items-center justify-center">
          <div className="w-2.5 h-2.5 rounded-full bg-[#00B050]" />
        </div>
        <span className="font-bold text-lg text-slate-800 lowercase tracking-tight">wasabi</span>
      </div>
    ),
  },
  {
    id: "img9",
    name: "HP",
    src: "/assets/partners/img9.png",
    render: () => (
      <div className="w-10 h-10 rounded-full bg-[#0096D6] flex items-center justify-center text-white italic font-serif font-black text-xl shadow-sm">
        hp
      </div>
    ),
  },
  {
    id: "img11",
    name: "Kove",
    src: "/assets/partners/img11.png",
    render: () => (
      <div className="flex items-center gap-1.5">
        <div className="flex gap-0.5 items-center">
          <span className="w-1 h-5 bg-[#FF5B00] rounded-sm"></span>
          <span className="w-1 h-3.5 bg-[#FF5B00] rounded-sm"></span>
          <span className="w-1 h-5 bg-[#FF5B00] rounded-sm"></span>
        </div>
        <span className="font-black text-lg tracking-wider text-[#FF5B00]">KOVE</span>
      </div>
    ),
  },
  {
    id: "img12",
    name: "Lenovo",
    src: "/assets/partners/img12.png",
    render: () => (
      <div className="bg-[#E2231A] text-white px-3 py-1 rounded text-sm font-black tracking-wide">
        Lenovo
      </div>
    ),
  },
  {
    id: "img14",
    name: "Dell Technologies",
    src: "/assets/partners/img14.png",
    render: () => (
      <div className="w-11 h-11 rounded-full border-2 border-[#007DB8] flex items-center justify-center font-black text-[#007DB8] text-xs tracking-tight">
        DELL
      </div>
    ),
  },
  {
    id: "img15",
    name: "Cloudflare",
    src: "/assets/partners/img15.png",
    render: () => (
      <div className="flex items-center gap-1.5">
        <svg className="w-6 h-6 text-[#F38020]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" />
        </svg>
        <span className="font-extrabold text-[11px] tracking-widest text-slate-800">CLOUDFLARE</span>
      </div>
    ),
  },
  {
    id: "img16",
    name: "Allied Telesis",
    src: "/assets/partners/img16.png",
    render: () => (
      <div className="flex items-center gap-1.5">
        <div className="w-3.5 h-3.5 bg-red-600 rotate-45 rounded-[1px]" />
        <span className="font-bold text-xs text-slate-800 tracking-tight">Allied Telesis</span>
      </div>
    ),
  },
  {
    id: "img18",
    name: "G Suite",
    src: "/assets/partners/img18.png",
    render: () => (
      <div className="flex items-center gap-1">
        <span className="font-black text-2xl text-slate-700 leading-none">G</span>
        <span className="font-medium text-lg text-slate-600">Suite</span>
      </div>
    ),
  },
  {
    id: "img19",
    name: "Microsoft Silver Partner",
    src: "/assets/partners/img19.png",
    render: () => (
      <div className="flex items-center gap-2">
        <div className="grid grid-cols-2 gap-0.5 w-4 h-4 shrink-0">
          <div className="bg-[#F25022]"></div>
          <div className="bg-[#7FBA00]"></div>
          <div className="bg-[#00A4EF]"></div>
          <div className="bg-[#FFB900]"></div>
        </div>
        <div className="leading-none text-left">
          <span className="block text-[11px] font-bold text-slate-800">Microsoft</span>
          <span className="block text-[9px] text-slate-500 font-medium">Silver Partner</span>
        </div>
      </div>
    ),
  },
];

// Single Partner Card in the sliding carousel
const PartnerCard = ({ partner }) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="partner-img-container px-2.5 py-3">
      <div className="bg-white rounded-2xl border border-slate-100 shadow-[0_2px_14px_rgba(0,0,0,0.04)] hover:shadow-xl hover:border-[#af52de]/40 hover:-translate-y-1 transition-all duration-300 px-5 py-4 flex items-center justify-center h-24 sm:h-28 w-full min-w-[170px] max-w-[220px] mx-auto group">
        {!imgFailed ? (
          <img
            src={partner.src}
            alt={partner.name}
            className="max-h-12 max-w-[140px] w-auto h-auto object-contain transition-transform duration-300 group-hover:scale-105"
            onError={() => setImgFailed(true)}
          />
        ) : (
          partner.render()
        )}
      </div>
    </div>
  );
};

// Client original values data
const values = [
  {
    title: "Security First",
    description: "Prioritizing security ensures safety, trust, and resilience in every aspect.",
    icon: Shield,
    accent: "#af52de",
  },
  {
    title: "Friendly & Effective Support",
    description: "Reliable, friendly, and effective support—always here when you need us!",
    icon: Headphones,
    accent: "#af52de",
  },
  {
    title: "Proactive & Strategic Approach to IT",
    description: "Stay ahead with a proactive and strategic approach to IT, ensuring seamless innovation and security.",
    icon: TrendingUp,
    accent: "#af52de",
  },
  {
    title: "Fast & Guaranteed Response",
    description: "Quick, reliable, and guaranteed responses—because your time matters!",
    icon: Clock,
    accent: "#af52de",
  },
];

// Client original service catalog with rich authentic photography
const serviceCategories = [
  {
    id: "it-services",
    title: "IT Services",
    subtitle: "Professional IT services enhancing efficiency optimizing systems ensuring seamless support",
    icon: Server,
    color: "from-[#af52de] to-[#2a0942]",
    items: [
      {
        name: "Cyber Security",
        tag: "Proactive Shield",
        subline: "Security",
        desc: "Proactive threat detection, 24/7 SOC monitoring, endpoint firewall defense, and vulnerability management.",
        route: "/cyber-security",
        icon: Lock,
        image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80",
      },
      {
        name: "Managed Services",
        tag: "24/7 Support",
        subline: "Infrastructure",
        desc: "Complete IT infrastructure monitoring, workstation optimization, server maintenance, and remote helpdesk.",
        route: "/managed-it-services",
        icon: Server,
        image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
      },
      {
        name: "Cloud Services",
        tag: "Scalable Cloud",
        subline: "Enterprise",
        desc: "Seamless cloud migration, Microsoft Azure / AWS architecture, automated encrypted backups, and disaster recovery.",
        route: "/cloud-services",
        icon: Cloud,
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
      },
      {
        name: "Print Services",
        tag: "Managed Print",
        subline: "Optimization",
        desc: "Streamlined business printing management, toner logistics, maintenance contracts, and secure print workflows.",
        route: "/print-services",
        icon: Layers,
        image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=800&q=80",
      },
      {
        name: "IT Procurement",
        tag: "Tier-1 Hardware",
        subline: "Sourcing",
        desc: "Authorized partner procurement for Dell, HP, Lenovo, and Cisco hardware with expedited deployment.",
        route: "/it-procurement",
        icon: Layers,
        image: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=800&q=80",
      },
      {
        name: "CO-Managed IT Services",
        tag: "Team Augmentation",
        subline: "Team Synergy",
        desc: "Partnering with your internal team to handle tier-3 escalations, compliance tooling, and after-hours coverage.",
        route: "/co-managed-it-services",
        icon: Zap,
        image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
      },
    ],
  },
  {
    id: "digital-services",
    title: "Digital Services",
    subtitle: "Expert digital services driving innovation boosting engagement enhancing online presence",
    icon: Globe,
    color: "from-[#af52de] to-[#2a0942]",
    items: [
      {
        name: "Website Design",
        tag: "UI/UX & Identity",
        subline: "Experience",
        desc: "Custom, conversion-driven responsive designs crafted to reflect your unique brand identity and engage visitors.",
        route: "/website-design-services",
        icon: Globe,
        image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
      },
      {
        name: "Api Integration",
        tag: "Seamless Automation",
        subline: "Workflows",
        desc: "Connecting CRMs, ERPs, billing portals, and proprietary third-party software for real-time automated workflows.",
        route: "/api-integration-services",
        icon: Sparkles,
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
      },
      {
        name: "Website Development",
        tag: "High-Performance",
        subline: "Engineering",
        desc: "Secure, lightning-fast modern web applications built on Next.js, React, and scalable cloud architectures.",
        route: "/website-development-services",
        icon: Code2,
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
      },
    ],
  },
  {
    id: "telecom-services",
    title: "Telecom Services",
    subtitle: "Reliable telecom services ensuring connectivity enhancing communication powering networks",
    icon: PhoneCall,
    color: "from-[#af52de] to-[#2a0942]",
    items: [
      {
        name: "VIOP",
        tag: "Cloud Telephony",
        subline: "Communications",
        desc: "Next-gen business phone systems, mobile softphones, video collaboration, and automated call routing.",
        route: "/voip-services",
        icon: PhoneCall,
        image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
      },
      {
        name: "Broadband",
        tag: "Dedicated Fiber",
        subline: "High-Speed",
        desc: "Enterprise gigabit fiber internet, redundant multi-carrier lines, and SLA-guaranteed low latency.",
        route: "/broadband-services",
        icon: Wifi,
        image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80",
      },
      {
        name: "Cellular/5G",
        tag: "Zero-Downtime",
        subline: "Wireless 5G",
        desc: "Automatic wireless 5G failover routing to keep operations online even during primary ISP fiber cuts.",
        route: "/cellular-services",
        icon: Radio,
        image: "https://images.unsplash.com/photo-1516245834210-c4c142787335?auto=format&fit=crop&w=800&q=80",
      },
    ],
  },
];

// FAQs retaining client's core services & policies
const faqs = [
  {
    question: "What specific IT services does Valexity Technologies provide?",
    answer:
      "Valexity Technologies provides managed IT, cybersecurity, telecom (VOIP, broadband, cellular 5G), and website design & development services to small and mid-sized businesses across the United States.",
  },
  {
    question: "Which states and regions do you actively serve?",
    answer:
      "We actively serve businesses across Illinois, Minnesota, Florida, California, Indiana, and Texas, with corporate headquarters located at 3855 County Farm Road, Hanover Park, IL 60133.",
  },
  {
    question: "What does 'Security First' mean for our business?",
    answer:
      "Prioritizing security ensures safety, trust, and resilience in every aspect of your operations. We implement proactive endpoint protection, continuous vulnerability scanning, automated cloud backups, and multi-factor authentication across all endpoints.",
  },
  {
    question: "How does Valexity ensure Fast & Guaranteed Response times?",
    answer:
      "We support your business with dedicated SLA guarantees, 24/7 helpdesk intake, and proactive automated monitoring that detects and resolves network or system anomalies before they disrupt your staff.",
  },
  {
    question: "Can you assist with Hardware Procurement and Print Services?",
    answer:
      "Yes. We offer turnkey IT procurement with authorized tier-1 partnerships (Dell, HP, Lenovo, Cisco) and comprehensive print management to reduce costs and streamline supplies.",
  },
];

// Enterprise tech photography for the hero right card (clean, authentic, professional)
const heroImages = [
  {
    url: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
    alt: "Enterprise Cloud & Datacenter Infrastructure",
  },
  {
    url: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
    alt: "Modern Security Operations & Technology Workspace",
  },
  {
    url: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80",
    alt: "Enterprise IT Systems Engineering & Networking",
  },
];

export default function ValexityHome() {
  const [activeTab, setActiveTab] = useState("all");
  const [openFaq, setOpenFaq] = useState(0);
  const [heroSlide, setHeroSlide] = useState(0);
  const serviceScrollRef = useRef(null);

  const scrollServices = (direction) => {
    if (serviceScrollRef.current) {
      const scrollAmount = direction === "left" ? -340 : 340;
      serviceScrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  // Auto-sliding settings for Our Partners carousel
  const partnerSliderSettings = {
    dots: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 1800,
    speed: 1800,
    cssEase: "linear",
    slidesToShow: 6,
    slidesToScroll: 1,
    arrows: false,
    pauseOnHover: true,
    swipeToSlide: true,
    responsive: [
      { breakpoint: 1280, settings: { slidesToShow: 5 } },
      { breakpoint: 1024, settings: { slidesToShow: 4 } },
      { breakpoint: 768, settings: { slidesToShow: 3 } },
      { breakpoint: 480, settings: { slidesToShow: 2 } },
    ],
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-800 font-montserrat selection:bg-[#af52de] selection:text-white overflow-x-hidden">
      <Navbar />

      {/* ========================================================= */}
      {/* HERO SECTION (valexity Structure with #af52de Branding) */}
      {/* ========================================================= */}
      <section className="relative px-6 md:px-12 lg:px-20 py-14 lg:py-24 bg-gradient-to-b from-[#faf3fd] via-white to-white overflow-hidden">
        {/* Background Rings in #af52de */}
        <PurpleBackgroundRings top="20px" left="-30px" opacity={0.08} />

        <div className="max-w-7xl mx-auto flex flex-col 924:flex-row items-center justify-between gap-12 lg:gap-16 relative z-10">
          {/* LEFT HERO CONTENT */}
          <div className="flex-1 text-center 924:text-left space-y-6 max-w-2xl">
            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-montserrat leading-[1.18] tracking-tight text-slate-900">
              <span className="text-[#2a0942]">Redefining Tech</span>
              <br />
              <span className="relative inline-block mt-1">
                <span className="text-slate-800">Smarter, Safer, </span>
                <span className="bg-gradient-to-r from-[#af52de] to-[#7e22ce] bg-clip-text text-transparent">
                  Seamless
                </span>
                <PurpleCurvedUnderline />
              </span>
            </h1>

            {/* Original Subtitle Description */}
            <p className="text-base sm:text-lg text-slate-600 font-montserrat font-normal leading-relaxed pt-2">
              Valexity Technologies provides managed IT, cybersecurity, telecom,
              and website design services to small and mid-sized businesses across
              the United States.
            </p>

            {/* Trust Checkpoints */}
            <div className="space-y-3.5 text-left inline-block text-sm font-montserrat pt-2">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-[#af52de]/15 flex items-center justify-center text-[#af52de]">
                  <CheckCircle2 className="w-4 h-4 text-[#af52de]" />
                </div>
                <span className="font-medium text-slate-700">
                  Security-First Proactive Threat Defense & 24/7 Monitoring
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-[#af52de]/15 flex items-center justify-center text-[#af52de]">
                  <CheckCircle2 className="w-4 h-4 text-[#af52de]" />
                </div>
                <span className="font-medium text-slate-700">
                  Dedicated High-Speed Telecom, VOIP & Cellular 5G
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-[#af52de]/15 flex items-center justify-center text-[#af52de]">
                  <CheckCircle2 className="w-4 h-4 text-[#af52de]" />
                </div>
                <span className="font-medium text-slate-700">
                  Guaranteed Fast Response Times Across 6 States
                </span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center 924:justify-start gap-4 pt-4">
              <a href="#services">
                <ValexityArrowButton text="EXPLORE MORE" textSize="14px" />
              </a>
              <a
                href="/careers"
                className="px-6 py-3.5 rounded-xl border-2 border-[#af52de]/30 font-semibold text-[#af52de] hover:bg-[#faf3fd] hover:border-[#af52de] transition-all font-montserrat tracking-wide text-xs sm:text-sm uppercase"
              >
                WORK WITH US
              </a>
            </div>
          </div>

          {/* RIGHT ASYMMETRIC COLLAGE (Styled identically to valexity Hero) */}
          <div className="flex-1 w-full max-w-[15rem] sm:max-w-[18rem] md:max-w-md mx-auto relative">
            <div className="relative w-full">
              {/* Grid Layout (0.8fr / 1fr matching valexity) */}
              <div className="grid grid-cols-[0.8fr_1fr] gap-2.5 items-stretch">
                {/* Left Colored Blocks in Valexity Primary #af52de */}
                <div className="flex flex-col gap-2.5 h-full">
                  {/* Top Block: 99.9% Uptime */}
                  <div className="bg-[#af52de] rounded-xl px-6 py-7 text-white flex-1 flex flex-col justify-center shadow-md">
                    <h3 className="text-2xl sm:text-3xl font-extrabold font-montserrat leading-none">
                      99.9%
                    </h3>
                    <p className="text-[10px] uppercase font-bold tracking-wider text-white/90 mt-1">
                      Guaranteed Uptime
                    </p>
                    <p className="text-[12px] text-white/95 mt-1.5 leading-snug">
                      Proactive IT & Cyber Defense
                    </p>
                  </div>

                  {/* Bottom Block: Rapid Response */}
                  <div className="bg-[#af52de] rounded-xl px-5 py-4 text-white flex items-center justify-between gap-2 shadow-md">
                    <div>
                      <h4 className="text-[12px] font-bold leading-tight uppercase tracking-wider">
                        Rapid Response
                      </h4>
                      <p className="text-[11px] text-white/90 leading-tight mt-0.5">
                        24/7 Dedicated Support
                      </p>
                    </div>
                    <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center shrink-0">
                      <Zap className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>

                {/* Right Image Block (Pure authentic photography replacing the Nationwide text) */}
                <div className="rounded-xl border-2 border-[#af52de] overflow-hidden h-[180px] sm:h-[219px] shadow-md relative bg-slate-900">
                  {heroImages.map((img, index) => (
                    <img
                      key={index}
                      src={img.url}
                      alt={img.alt}
                      className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${index === heroSlide
                        ? "opacity-100 scale-100"
                        : "opacity-0 scale-105 pointer-events-none"
                        }`}
                    />
                  ))}
                </div>
              </div>

              {/* ROTATING CIRCULAR BADGE (valexity Style) */}
              <div className="absolute -left-7 sm:-left-9 top-20 sm:top-24 w-18 h-18 sm:w-20 sm:h-20 flex items-center justify-center z-10 pointer-events-none">
                <div className="relative w-full h-full rounded-full bg-[#170425] border-[6px] border-white shadow-xl flex items-center justify-center">
                  <svg
                    className="absolute w-[88%] h-[88%] animate-spin"
                    style={{ animationDuration: "14s" }}
                    viewBox="0 0 100 100"
                  >
                    <defs>
                      <path
                        id="valexityAf52deBadge"
                        d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0"
                      />
                    </defs>
                    <text
                      fill="white"
                      fontSize="7.5"
                      fontWeight="bold"
                      letterSpacing="2.2"
                    >
                      <textPath href="#valexityAf52deBadge" startOffset="0%">
                        REDEFINING TECH • SMARTER • SAFER •
                      </textPath>
                    </text>
                  </svg>
                  <div className="w-6 h-6 rounded-full bg-[#af52de] flex items-center justify-center text-white text-[9px] font-black">
                    VT
                  </div>
                </div>
              </div>

              {/* BOTTOM IMAGE (valexity Style) */}
              <div className="mt-2.5 rounded-xl overflow-hidden h-[130px] sm:h-[144px] shadow-md relative bg-slate-900">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80"
                  alt="Valexity Client Strategy & Support Team"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 3 CORE PILLARS */}
      {/* ========================================================= */}
      <section id="services" className="py-16 md:py-24 px-6 md:px-12 lg:px-20 bg-[#faf3fd]/50 relative">
        <PurpleBackgroundRings top="10%" left="5%" opacity={0.06} />

        <div className="max-w-7xl mx-auto text-center mb-16 relative z-10">
          <span className="text-xs uppercase tracking-widest text-[#af52de] font-bold">
            Tailored For Business Growth
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-montserrat mt-2 mb-4 text-slate-900">
            Services{" "}
            <span className="text-[#af52de] relative inline-block">
              & Solutions
              <PurpleCurvedUnderline />
            </span>
          </h2>
          <p className="max-w-2xl mx-auto text-slate-600 font-montserrat text-sm sm:text-base">
            Professional IT management, cutting-edge digital development, and dependable
            telecommunications engineered for seamless reliability.
          </p>
        </div>

        {/* 3 Main Service Cards */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
          {/* 1. IT Services */}
          <div className="bg-white rounded-2xl p-8 border border-[#edd5f8] shadow-sm hover:shadow-2xl hover:border-[#af52de]/50 transition-all duration-300 transform hover:-translate-y-2 group flex flex-col justify-between">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-[#af52de]/10 text-[#af52de] flex items-center justify-center mb-6 group-hover:bg-[#af52de] group-hover:text-white transition-colors duration-300 shadow-inner">
                <Server className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold font-montserrat text-slate-900 group-hover:text-[#af52de] transition-colors mb-3">
                IT Services
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-6 font-montserrat">
                Professional <strong className="text-[#af52de] font-semibold">IT services</strong> enhancing
                efficiency optimizing systems ensuring seamless support.
              </p>
              <div className="space-y-2.5 border-t border-purple-50 pt-5">
                {[
                  "Cyber Security (Together)",
                  "Managed Services (We create)",
                  "Cloud Services (Brands)",
                  "Print Services",
                  "IT Procurement",
                  "CO-Managed IT Services",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#af52de]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4">
              <a href="/it-services">
                <ValexityArrowButton text="MORE IT SERVICES" textSize="12px" />
              </a>
            </div>
          </div>

          {/* 2. Digital Services */}
          <div className="bg-white rounded-2xl p-8 border border-[#edd5f8] shadow-sm hover:shadow-2xl hover:border-[#af52de]/50 transition-all duration-300 transform hover:-translate-y-2 group flex flex-col justify-between">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-[#af52de]/10 text-[#af52de] flex items-center justify-center mb-6 group-hover:bg-[#af52de] group-hover:text-white transition-colors duration-300 shadow-inner">
                <Globe className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold font-montserrat text-slate-900 group-hover:text-[#af52de] transition-colors mb-3">
                Digital Services
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-6 font-montserrat">
                Expert <strong className="text-[#af52de] font-semibold">digital services</strong> driving innovation
                boosting engagement enhancing online presence.
              </p>
              <div className="space-y-2.5 border-t border-purple-50 pt-5">
                {[
                  "Website Design (Together)",
                  "Api Integration (We create)",
                  "Website Development (Brands)",
                  "Custom Web Applications",
                  "Responsive UI/UX Layouts",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#af52de]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4">
              <a href="/digital-services">
                <ValexityArrowButton text="MORE DIGITAL SERVICES" textSize="12px" />
              </a>
            </div>
          </div>

          {/* 3. Telecom Services */}
          <div className="bg-white rounded-2xl p-8 border border-[#edd5f8] shadow-sm hover:shadow-2xl hover:border-[#af52de]/50 transition-all duration-300 transform hover:-translate-y-2 group flex flex-col justify-between">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-[#af52de]/10 text-[#af52de] flex items-center justify-center mb-6 group-hover:bg-[#af52de] group-hover:text-white transition-colors duration-300 shadow-inner">
                <PhoneCall className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold font-montserrat text-slate-900 group-hover:text-[#af52de] transition-colors mb-3">
                Telecom Services
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-6 font-montserrat">
                Reliable <strong className="text-[#af52de] font-semibold">telecom services</strong> ensuring
                connectivity enhancing communication powering networks.
              </p>
              <div className="space-y-2.5 border-t border-purple-50 pt-5">
                {[
                  "VIOP (Together)",
                  "Broadband (We create)",
                  "Cellular/5G (Brands)",
                  "Dedicated Fiber Networks",
                  "Unified Cloud Telephony",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#af52de]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4">
              <a href="/telecom-services">
                <ValexityArrowButton text="MORE TELECOM SERVICES" textSize="12px" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* CAPABILITY CATALOG - STADIUM CAPSULE CAROUSEL (Image 2 Style) */}
      {/* ========================================================= */}
      <section className="py-20 px-4 sm:px-8 bg-gradient-to-b from-white via-[#faf3fd]/30 to-white relative overflow-hidden">
        <PurpleBackgroundRings top="5%" left="80%" opacity={0.06} />

        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-8">
            <span className="text-xs uppercase font-bold tracking-widest text-[#af52de]">
              Full Capability Catalog
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-montserrat mt-2 mb-4 text-slate-900">
              Modern Solutions Designed For{" "}
              <span className="text-[#af52de] relative inline-block">
                Efficiency & Growth
                <PurpleCurvedUnderline />
              </span>
            </h2>
            <p className="text-slate-600 font-montserrat text-sm sm:text-base">
              Explore our individual service offerings across IT, web design, and telecommunications.
            </p>

            {/* Filter Pills Styled directly like Image 2 */}
            <div className="inline-flex items-center gap-1.5 p-1.5 bg-slate-100/90 rounded-full border border-slate-200 mt-8 backdrop-blur-sm">
              {[
                { id: "all", label: "All Solutions" },
                { id: "it-services", label: "IT Services" },
                { id: "digital-services", label: "Digital Services" },
                { id: "telecom-services", label: "Telecom Services" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 ${activeTab === tab.id
                    ? "bg-[#af52de] text-white shadow-md shadow-[#af52de]/30 scale-100"
                    : "text-slate-600 hover:text-slate-900 hover:bg-white/60"
                    }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Stadium Capsule Continuous Sliding Carousel (No scrollbar, continuous sliding) */}
          <div className="relative w-full overflow-hidden mt-6 py-4">
            {/* Edge gradient fades for seamless infinite illusion */}
            <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-32  z-20 hidden sm:block" />
            <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-32  z-20 hidden sm:block" />

            {/* Continuous Infinite Sliding Track (Zero scrollbar, continuous slide, pauses on hover) */}
            <div className="animate-continuous-slide flex gap-5 sm:gap-6 py-6 px-4 select-none hover:[animation-play-state:paused]">
              {(() => {
                const currentItems = serviceCategories
                  .filter((cat) => activeTab === "all" || cat.id === activeTab)
                  .flatMap((cat) => cat.items);
                // Duplicate items to ensure a seamless continuous infinite loop
                const loopItems = [
                  ...currentItems,
                  ...currentItems,
                  ...currentItems,
                  ...currentItems,
                ].slice(0, Math.max(currentItems.length * 2, 12));

                return loopItems.map((item, idx) => {
                  const IconComp = item.icon;
                  return (
                    <div
                      key={idx}
                      className="w-52 sm:w-60 md:w-64 h-[390px] sm:h-[430px] rounded-full overflow-hidden shrink-0 relative shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2.5 border-2 border-transparent hover:border-[#af52de] group  cursor-pointer"
                    >
                      {/* Full-bleed Photo */}
                      <img
                        src={item.image}
                        alt={item.name}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-115 opacity-85 group-hover:opacity-100"
                      />

                      {/* Vignette Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/25 to-black/90 group-hover:from-black/75 group-hover:to-black/95 transition-colors duration-500 flex flex-col justify-between items-center text-center p-6 sm:p-7 z-10">
                        {/* Top Title Section (Inspired directly by Ladakh / Shimla labels in Image 2) */}
                        <div className="pt-4 sm:pt-6 w-full flex flex-col items-center">
                          <span className="text-[10px] uppercase font-bold tracking-widest text-[#d978fc] bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/15">
                            {item.subline}
                          </span>
                          <h3 className="text-lg sm:text-xl font-extrabold font-montserrat text-white tracking-wide uppercase mt-3 leading-snug drop-shadow-md">
                            {item.name}
                          </h3>
                        </div>

                        {/* Floating Icon Center */}
                        <div className="w-12 h-12 rounded-full bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center text-white group-hover:scale-110 group-hover:bg-[#af52de] group-hover:border-[#af52de] transition-all duration-300 shadow-md">
                          <IconComp className="w-5 h-5 text-white" />
                        </div>

                        {/* Bottom Slide-up Animation Content */}
                        <div className="pb-4 sm:pb-6 w-full flex flex-col items-center">
                          <p className="text-[11px] sm:text-xs text-purple-100/90 leading-relaxed max-w-[200px] line-clamp-2 group-hover:line-clamp-none transition-all duration-300">
                            {item.desc}
                          </p>
                          <a
                            href={item.route}
                            className="mt-3 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#af52de] text-white text-xs font-bold hover:bg-[#9a35cc] transition-colors shadow-md group-hover:shadow-lg"
                          >
                            <span>Explore</span>
                            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                          </a>
                        </div>
                      </div>
                    </div>
                  );
                });
              })()}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* STATS RIBBON (Bright, Luminous #af52de with Crisp White Cards) */}
      {/* ========================================================= */}
      <section className="py-16 px-6 md:px-12 bg-gradient-to-r from-[#af52de] via-[#ba68e8] to-[#9a35cc] relative overflow-hidden shadow-inner">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 sm:gap-6">
            {[
              { number: "6+", label: "States Served Across US" },
              { number: "24/7", label: "Proactive NOC & SOC Monitoring" },
              { number: "99.9%", label: "Guaranteed Network Uptime" },
              { number: "100%", label: "Security-First Focus" },
              { number: "Fast", label: "Guaranteed Response Time" },
            ].map((stat, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 sm:p-7 text-center shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 border border-white/60 flex flex-col items-center justify-center"
              >
                <h3 className="text-3xl sm:text-4xl md:text-[40px] font-extrabold font-montserrat text-[#af52de] mb-1.5 leading-none">
                  {stat.number}
                </h3>
                <p className="text-xs sm:text-sm font-semibold font-montserrat text-slate-700 leading-snug">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* OUR VALUES SECTION */}
      {/* ========================================================= */}
      <section id="values" className="py-20 md:py-28 px-6 md:px-12 lg:px-20 bg-[#faf3fd]/40 relative">
        <PurpleBackgroundRings top="15%" left="5%" opacity={0.07} />

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs uppercase font-bold tracking-widest text-[#af52de]">
              The Valexity Promise
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-montserrat mt-2 mb-3 text-slate-900">
              Our{" "}
              <span className="text-[#af52de] relative inline-block">
                Values
                <PurpleCurvedUnderline />
              </span>
            </h2>
            <p className="text-slate-600 font-montserrat text-sm sm:text-base">
              What are we providing with experience
            </p>
          </div>

          {/* 4 Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
            {values.map((val, idx) => {
              const IconComponent = val.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-7 border border-[#edd5f8] shadow-sm hover:shadow-xl hover:border-[#af52de]/50 transition-all duration-300 transform hover:-translate-y-1.5 flex flex-col justify-between group"
                >
                  <div>
                    <div className="w-14 h-14 rounded-2xl bg-[#af52de]/10 text-[#af52de] flex items-center justify-center mb-6 group-hover:bg-[#af52de] group-hover:text-white transition-colors duration-300 shadow-inner">
                      <IconComponent className="w-7 h-7" />
                    </div>

                    <h3 className="text-xl font-bold font-montserrat text-slate-900 group-hover:text-[#af52de] transition-colors mb-3">
                      {val.title}
                    </h3>

                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-montserrat">
                      {val.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-purple-50 flex items-center justify-between text-xs font-semibold text-[#af52de]">
                    <span>Core Value 0{idx + 1}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Main Description Banner from Original Site */}
          <div className="bg-white rounded-2xl p-8 sm:p-10 border border-[#edd5f8] shadow-md text-center max-w-4xl mx-auto relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#af52de]" />
            <h4 className="text-lg sm:text-2xl font-bold font-montserrat text-slate-800 leading-relaxed mb-6">
              “Integrity innovation excellence collaboration customer-focused solutions and continuous improvement”
            </h4>
            <div className="flex justify-center">
              <a href="/services">
                <ValexityArrowButton text="EXPLORE ALL SERVICES" textSize="13px" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* OUR PARTNERS (Sliding Carousel matching Mashar) */}
      {/* ========================================================= */}
      <section id="partners" className="py-20 px-4 sm:px-8 bg-white relative overflow-hidden">
        {/* Background Decorative Rings in #af52de */}
        <PurpleBackgroundRings top="20px" left="5%" opacity={0.06} />

        <div className="max-w-7xl mx-auto text-center mb-10 relative z-10">
          <span className="text-xs uppercase font-bold tracking-widest text-[#af52de]">
            Enterprise Alliances
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-montserrat mt-2 mb-3 text-slate-900">
            Our{" "}
            <span className="text-[#af52de] relative inline-block">
              Partners
              <PurpleCurvedUnderline />
            </span>
          </h2>
          <p className="text-slate-600 font-montserrat text-sm sm:text-base max-w-xl mx-auto">
            Trusted partners driving success together
          </p>
        </div>

        {/* Sliding Partners Container */}
        <div className="our-partners-container max-w-7xl mx-auto relative px-2">
          {/* Edge gradient fades for seamless sliding aesthetic */}
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-white via-white/80 to-transparent z-10 hidden sm:block" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-white via-white/80 to-transparent z-10 hidden sm:block" />

          <Slider {...partnerSliderSettings}>
            {valexityPartners.map((partner, idx) => (
              <PartnerCard key={idx} partner={partner} />
            ))}
          </Slider>
        </div>
      </section>

      {/* ========================================================= */}
      {/* FAQS SECTION */}
      {/* ========================================================= */}
      <section id="faq" className="py-20 px-6 md:px-12 lg:px-20 bg-[#faf3fd]/50 relative">
        <PurpleBackgroundRings top="10%" left="85%" opacity={0.06} />

        <div className="max-w-4xl mx-auto relative z-10">
          <div className="text-center mb-14">
            <span className="text-xs uppercase font-bold tracking-widest text-[#af52de]">
              Client Inquiries
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-montserrat mt-2 mb-3 text-slate-900">
              Frequently Asked{" "}
              <span className="text-[#af52de] relative inline-block">
                Questions
                <PurpleCurvedUnderline />
              </span>
            </h2>
            <p className="text-slate-600 font-montserrat text-sm sm:text-base">
              Answers regarding our IT services, security methodologies, and support agreements.
            </p>
          </div>

          <div className="space-y-4 font-montserrat">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl border border-[#edd5f8] overflow-hidden shadow-sm transition-all"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                    className="w-full p-6 text-left flex justify-between items-center gap-4 hover:bg-[#faf3fd] transition-colors"
                  >
                    <span className="font-semibold text-slate-800 text-base sm:text-lg font-montserrat">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#af52de] shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : "rotate-0"
                        }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-1 text-slate-600 text-sm leading-relaxed border-t border-[#edd5f8] font-montserrat">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* HIGH-IMPACT PRE-FOOTER CTA */}
      {/* ========================================================= */}
      <section
        id="contact"
        className="py-20 px-6 md:px-12 bg-gradient-to-br from-[#170425] via-[#2a0942] to-[#451066] text-white text-center relative overflow-hidden"
      >
        <div className="max-w-4xl mx-auto relative z-10 space-y-6">
          <span className="inline-block px-4 py-1 rounded-full bg-white/10 border border-[#af52de]/30 text-xs font-semibold text-purple-200 uppercase tracking-wider font-montserrat">
            Get in touch for a quote or speak to one of our consultants
          </span>

          <h2 className="text-3xl sm:text-5xl font-extrabold font-montserrat leading-tight text-white">
            Redefine Your Tech with Valexity Technologies.
          </h2>

          <p className="text-purple-200 text-sm sm:text-base max-w-2xl mx-auto font-montserrat">
            Contact us today for managed IT services, advanced cybersecurity,
            telecom, or custom website solutions tailored for your business.
          </p>

          <div className="pt-4 flex flex-wrap justify-center gap-4">
            <a href="tel:+13123004207">
              <ValexityArrowButton
                text="CONTACT US: (312) 300-4207"
                textSize="14px"
                className="!bg-white !text-[#2a0942] shadow-xl hover:!bg-[#faf3fd]"
              />
            </a>
            <a
              href="/services"
              className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-xs sm:text-sm uppercase transition font-montserrat tracking-wide"
            >
              LEARN MORE
            </a>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* FOOTER */}
      {/* ========================================================= */}
      <Footer />
    </div>
  );
}
