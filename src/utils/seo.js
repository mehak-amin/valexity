import { blogPosts } from "../data/blogsData";

export const SITE_URL = "https://www.valexity.com";
export const SITE_NAME = "Valexity Technologies";
export const DEFAULT_IMAGE = `${SITE_URL}/assets/valexitylogo.png`;
export const DEFAULT_ROBOTS =
  "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

const ROUTE_ALIASES = {
  "/about-us": "/about",
  "/location": "/locations",
  "/career": "/careers",
  "/referrals": "/referral",
  "/managed-services": "/managed-it-services",
  "/co-managed-services": "/co-managed-it-services",
  "/website-design": "/website-design-services",
  "/api-integration": "/api-integration-services",
  "/website-development": "/website-development-services",
  "/voip": "/voip-services",
  "/broadband": "/broadband-services",
  "/cellular": "/cellular-services",
  "/terms-conditions": "/terms-and-conditions",
  "/msa": "/master-service-agreement",
  "/sms-tc": "/sms-terms-and-conditions",
  "/accessibility-statement": "/accessibility",
  "/valexity-contact": "/contact",
};

const ROUTE_SEO = {
  "/": {
    title: "Valexity Technologies | Managed IT, Cybersecurity, Telecom & Digital Services",
    description:
      "Valexity Technologies provides 24/7 Managed IT Services, Cybersecurity, Cloud Solutions, Telecom (VoIP, Broadband, 5G), and Digital Web & API services for businesses nationwide.",
    schemaType: "WebPage",
  },
  "/services": {
    title: "IT, Telecom & Digital Services | Valexity Technologies",
    description:
      "Explore Valexity Technologies' end-to-end business technology solutions across Managed IT, Cybersecurity, Cloud, Telecom, Website Design, Development, and API Integration.",
    schemaType: "CollectionPage",
  },
  "/it-services": {
    title: "Business IT Services | Valexity Technologies",
    description:
      "Comprehensive business IT services from Valexity Technologies, including cybersecurity, managed IT, cloud infrastructure, print services, and IT procurement.",
    schemaType: "Service",
  },
  "/cyber-security": {
    title: "Cyber Security Services & 24/7 Threat Defense | Valexity Technologies",
    description:
      "Protect your organization with 24/7 endpoint detection, MFA, zero-trust security, vulnerability assessments, and cyber insurance readiness from Valexity Technologies.",
    schemaType: "Service",
  },
  "/managed-it-services": {
    title: "Managed IT Services & 24/7 Help Desk | Valexity Technologies",
    description:
      "Proactive 24/7 monitoring, automated patching, help desk support, and strategic IT management designed to eliminate downtime and scale your business.",
    schemaType: "Service",
  },
  "/co-managed-it-services": {
    title: "Co-Managed IT Services for Internal IT Teams | Valexity Technologies",
    description:
      "Extend your internal IT team with Valexity's co-managed IT services—shared tooling, 24/7 SOC escalation, overflow support, and infrastructure project delivery.",
    schemaType: "Service",
  },
  "/cloud-services": {
    title: "Cloud Services & Microsoft 365 Migration | Valexity Technologies",
    description:
      "Modernize with secure cloud migrations, Microsoft 365 and Azure governance, immutable cloud backups, and disaster recovery from Valexity Technologies.",
    schemaType: "Service",
  },
  "/print-services": {
    title: "Managed Print Services & Fleet Support | Valexity Technologies",
    description:
      "Streamline office printing with Valexity's managed print services, automated supplies replenishment, secure print release, and proactive hardware maintenance.",
    schemaType: "Service",
  },
  "/it-procurement": {
    title: "IT Procurement & Hardware Lifecycle Management | Valexity Technologies",
    description:
      "Simplify hardware and software sourcing with Valexity IT procurement—competitive vendor pricing, pre-staged configurations, and asset lifecycle management.",
    schemaType: "Service",
  },
  "/digital-services": {
    title: "Digital Services: Web Design, Development & APIs | Valexity Technologies",
    description:
      "Accelerate digital growth with custom website design, full-stack web development, and seamless API integrations engineered by Valexity Technologies.",
    schemaType: "Service",
  },
  "/website-design-services": {
    title: "Website Design Services & UX Engineering | Valexity Technologies",
    description:
      "Conversion-focused, mobile-responsive website design with modern UX, brand consistency, accessibility, and clean SEO foundations from Valexity Technologies.",
    schemaType: "Service",
  },
  "/website-development-services": {
    title: "Website Development Services & Custom Web Apps | Valexity Technologies",
    description:
      "Fast, secure, and scalable custom websites and web applications built with modern frameworks by Valexity Technologies.",
    schemaType: "Service",
  },
  "/api-integration-services": {
    title: "API Integration Services & Workflow Automation | Valexity Technologies",
    description:
      "Connect CRMs, ERPs, payment gateways, and cloud platforms reliably with custom API integration and automation services from Valexity Technologies.",
    schemaType: "Service",
  },
  "/telecom-services": {
    title: "Business Telecom Services: VoIP, Broadband & 5G | Valexity Technologies",
    description:
      "Reliable enterprise telecom solutions from Valexity Technologies, uniting hosted VoIP phone systems, high-speed fiber broadband, and cellular 5G failover.",
    schemaType: "Service",
  },
  "/voip-services": {
    title: "Business VoIP Phone Systems & Unified Communications | Valexity Technologies",
    description:
      "Crystal-clear cloud VoIP telephony, auto-attendants, mobile softphones, and unified communications supported 24/7 by Valexity Technologies.",
    schemaType: "Service",
  },
  "/broadband-services": {
    title: "Business Broadband & Dedicated Fiber Internet | Valexity Technologies",
    description:
      "High-availability business broadband, dedicated fiber, SD-WAN, and multi-carrier redundancy built to keep your offices and cloud apps online.",
    schemaType: "Service",
  },
  "/cellular-services": {
    title: "Business Cellular & 5G Failover Solutions | Valexity Technologies",
    description:
      "Enterprise cellular plans, mobile fleet connectivity, and automatic 5G/LTE internet failover solutions managed by Valexity Technologies.",
    schemaType: "Service",
  },
  "/about": {
    title: "About Valexity Technologies | Our Mission & Team",
    description:
      "Learn about Valexity Technologies—headquartered in Hanover Park, IL and serving businesses nationwide with reliable Managed IT, Cybersecurity, Telecom, and Digital solutions.",
    schemaType: "AboutPage",
  },
  "/locations": {
    title: "Locations & Service Areas | Valexity Technologies",
    description:
      "Valexity Technologies serves businesses from our Hanover Park, Illinois headquarters and regional hubs across California, Florida, Indiana, Minnesota, and Texas.",
    schemaType: "WebPage",
  },
  "/careers": {
    title: "Careers at Valexity Technologies | Join Our Team",
    description:
      "Explore career opportunities in Managed IT, Cybersecurity, Telecom, and Web Engineering at Valexity Technologies.",
    schemaType: "WebPage",
  },
  "/blogs": {
    title: "IT, Cybersecurity & Telecom Insights Blog | Valexity Technologies",
    description:
      "Read practical articles on Managed IT, cybersecurity defense, cyber insurance readiness, cloud governance, and business telecom from Valexity Technologies.",
    schemaType: "CollectionPage",
  },
  "/referral": {
    title: "Referral & Partner Program | Valexity Technologies",
    description:
      "Refer businesses to Valexity Technologies for Managed IT, Cybersecurity, Telecom, or Digital services and earn rewards through our partner referral program.",
    schemaType: "WebPage",
  },
  "/contact": {
    title: "Contact Valexity Technologies | (312) 300-4207",
    description:
      "Get in touch with Valexity Technologies in Hanover Park, IL for 24/7 IT support, cybersecurity consultations, telecom quotes, or digital project inquiries.",
    schemaType: "ContactPage",
  },
  "/privacy-policy": {
    title: "Privacy Policy | Valexity Technologies",
    description:
      "Read the Valexity Technologies Privacy Policy detailing how we collect, use, protect, and safeguard personal and business information.",
    schemaType: "WebPage",
  },
  "/terms-and-conditions": {
    title: "Terms & Conditions | Valexity Technologies",
    description:
      "Review the website Terms and Conditions governing your use of Valexity Technologies websites and digital properties.",
    schemaType: "WebPage",
  },
  "/master-service-agreement": {
    title: "Master Service Agreement (MSA) | Valexity Technologies",
    description:
      "Review the Valexity Technologies Master Service Agreement outlining service terms, SLAs, data protection, and client responsibilities.",
    schemaType: "WebPage",
  },
  "/sms-privacy-policy": {
    title: "SMS Privacy Policy | Valexity Technologies",
    description:
      "Read Valexity Technologies' SMS Privacy Policy covering text messaging consent, data handling, and opt-out rights.",
    schemaType: "WebPage",
  },
  "/sms-terms-and-conditions": {
    title: "SMS Terms & Conditions | Valexity Technologies",
    description:
      "Review the SMS Terms and Conditions for receiving text notifications and support updates from Valexity Technologies.",
    schemaType: "WebPage",
  },
  "/accessibility": {
    title: "Accessibility Statement | Valexity Technologies",
    description:
      "Valexity Technologies is committed to digital accessibility and inclusive experiences for all users across our web properties.",
    schemaType: "WebPage",
  },
};

function normalizePath(pathname) {
  if (!pathname || pathname === "/") {
    return "/";
  }
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed || "/";
}

export function getSeoForPath(pathname) {
  const normalized = normalizePath(pathname);
  const canonicalPath = ROUTE_ALIASES[normalized] || normalized;

  if (canonicalPath.startsWith("/blogs/")) {
    const slug = canonicalPath.slice("/blogs/".length);
    const post = blogPosts.find((item) => item.slug === slug);

    if (!post) {
      return {
        title: "Article Not Found | Valexity Technologies",
        description:
          "The requested article could not be found. Browse all IT, cybersecurity, and telecom insights on the Valexity Technologies blog.",
        canonicalUrl: `${SITE_URL}${canonicalPath}`,
        ogType: "website",
        image: DEFAULT_IMAGE,
        robots: "noindex, follow",
        structuredData: null,
      };
    }

    const canonicalUrl = `${SITE_URL}/blogs/${post.slug}`;
    return {
      title: `${post.title} | Valexity Technologies`,
      description: post.excerpt,
      canonicalUrl,
      ogType: "article",
      image: post.image || DEFAULT_IMAGE,
      robots: DEFAULT_ROBOTS,
      structuredData: {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.title,
        description: post.excerpt,
        image: post.image || DEFAULT_IMAGE,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": canonicalUrl,
        },
        author: {
          "@id": `${SITE_URL}/#organization`,
        },
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
    };
  }

  const entry = ROUTE_SEO[canonicalPath];
  if (!entry) {
    return {
      title: ROUTE_SEO["/"].title,
      description: ROUTE_SEO["/"].description,
      canonicalUrl: `${SITE_URL}${canonicalPath}`,
      ogType: "website",
      image: DEFAULT_IMAGE,
      robots: "noindex, follow",
      structuredData: null,
    };
  }

  const canonicalUrl = canonicalPath === "/" ? `${SITE_URL}/` : `${SITE_URL}${canonicalPath}`;

  const structuredData =
    entry.schemaType === "Service"
      ? {
          "@context": "https://schema.org",
          "@type": "Service",
          name: entry.title.replace(` | ${SITE_NAME}`, ""),
          description: entry.description,
          url: canonicalUrl,
          provider: {
            "@id": `${SITE_URL}/#organization`,
          },
          areaServed: ["Illinois", "Minnesota", "Florida", "California", "Indiana", "Texas"],
        }
      : {
          "@context": "https://schema.org",
          "@type": entry.schemaType,
          name: entry.title,
          description: entry.description,
          url: canonicalUrl,
          isPartOf: {
            "@id": `${SITE_URL}/#website`,
          },
        };

  return {
    title: entry.title,
    description: entry.description,
    canonicalUrl,
    ogType: "website",
    image: DEFAULT_IMAGE,
    robots: DEFAULT_ROBOTS,
    structuredData,
  };
}
