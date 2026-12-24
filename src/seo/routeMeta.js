export const SITE_URL = "https://visaops.digi-wire.com";
export const SITE_NAME = "Vyxel VisaOps";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/vyxel-dashboard-hero.png`;

export const HOME_FAQS = [
  {
    question:
      "How does Vyxel VisaOps automate visa workflows for UAE typing centers and immigration agencies?",
    answer:
      "Vyxel materializes every visa case into a deterministic Directed Acyclic Graph (DAG) workflow with up to 41 dependency-locked tasks across MOHRE, GDRFA Dubai, ICP, Amer, and Tasheel stages. Staff cannot trigger downstream steps such as Emirates ID biometrics or visa stamping until prerequisite clearances and documents pass.",
  },
  {
    question:
      "What is Maker-Checker document governance and how does it prevent rejections?",
    answer:
      "Maker-Checker enforces two-tier verification on every passport, Emirates ID, medical certificate, and attested degree. A case processor (Maker) runs OCR extraction and pre-flight validation, while a compliance officer (Checker) performs independent sign-off before ministry submission, creating an immutable SHA-256 audit log.",
  },
  {
    question:
      "Does Vyxel OCR support passport and Emirates ID scanning?",
    answer:
      "Yes. Vyxel automatically extracts MRZ lines, full names, passport numbers, dates of birth, expiry dates, and Emirates ID fields in seconds with confidence scoring, eliminating manual typing mistakes across high-volume manpower and typing center batches.",
  },
  {
    question:
      "Can Vyxel send automated WhatsApp status updates to candidates and employers?",
    answer:
      "Yes. Using event-driven WhatsApp Cloud API triggers (and integrating with Vyxel Connect), Vyxel automatically sends milestone alerts, entry permit PDFs, medical appointment reminders, and visa expiry notifications whenever a workflow gate clears.",
  },
  {
    question:
      "Does Vyxel connect with contract e-signing and internal agency HR/payroll?",
    answer:
      "Yes. Vyxel includes built-in multi-branch HRMS for attendance, leave, and UAE WPS-ready payroll generation, and cross-integrates with Vyxel Sign for automated candidate offer letters and employment contract signing.",
  },
  {
    question:
      "How does Vyxel isolate multi-tenant agency data and comply with UAE PDPL & GDPR?",
    answer:
      "Every database query, Redis cache key, and background worker is strictly scoped by companyId tenant isolation. Sensitive documents are stored in private AWS S3 buckets with AES-256 KMS encryption and 15-minute expiring pre-signed URLs, aligned with UAE PDPL, Saudi NDMO, and GDPR standards.",
  },
  {
    question:
      "How are pricing and workspace onboarding structured for agencies of different sizes?",
    answer:
      "Vyxel supports boutique typing centers (1–5 processors), growing immigration agencies, and 200+ seat manpower enterprises with tier-based subscription entitlements. Request a tailored walkthrough on our Get Started page to receive exact per-seat and branch pricing.",
  },
];

export const ROUTE_META = {
  "/": {
    title: "Vyxel VisaOps | Visa & Manpower Operations CRM (UAE & Global)",
    description:
      "Automate visa processing, OCR document verification, WhatsApp client updates, and manpower workflows for UAE typing centers and immigration agencies.",
    canonical: `${SITE_URL}/`,
    robots: "index, follow",
    pageName: "Vyxel VisaOps Home",
  },
  "/solutions": {
    title: "Visa & Manpower Industry Solutions | UAE Typing Centers & Agencies | Vyxel",
    description:
      "Purpose-built operating models for UAE typing centers, immigration consultancies, overseas manpower agencies, and GCC corporate mobility teams.",
    canonical: `${SITE_URL}/solutions`,
    robots: "index, follow",
    pageName: "Industry Solutions",
  },
  "/workflow": {
    title: "Deterministic Visa Workflow DAG Engine | MOHRE & GDRFA | Vyxel",
    description:
      "Execute 41-task dependency-locked visa workflows across MOHRE, ICP, GDRFA Dubai, Amer, and Tasheel with automated pool assignment and zero process deviation.",
    canonical: `${SITE_URL}/workflow`,
    robots: "index, follow",
    pageName: "Workflow DAG Engine",
  },
  "/features": {
    title: "Features: OCR Verification, WhatsApp Automation & Agency HRMS | Vyxel",
    description:
      "Explore Vyxel's dependency-locked pipelines, AI OCR passport & Emirates ID extraction, Meta WhatsApp Cloud API alerts, and UAE WPS-ready agency HRMS.",
    canonical: `${SITE_URL}/features`,
    robots: "index, follow",
    pageName: "Platform Features",
  },
  "/governance": {
    title: "Maker-Checker Document Governance & UAE Compliance | Vyxel",
    description:
      "Enforce four-eyes Maker-Checker document approval, supervisor override justifications, and SHA-256 immutable audit logs ready for UAE MOHRE and GCC audits.",
    canonical: `${SITE_URL}/governance`,
    robots: "index, follow",
    pageName: "Document Governance",
  },
  "/security": {
    title: "Enterprise Multi-Tenant Security & UAE PDPL Compliance | Vyxel",
    description:
      "Strict companyId tenant isolation, RBAC WorkScope controls, AES-256 encrypted AWS S3 vaults, and UAE PDPL / Saudi NDMO / GDPR data residency readiness.",
    canonical: `${SITE_URL}/security`,
    robots: "index, follow",
    pageName: "Security Architecture",
  },
  "/get-started": {
    title: "Request a Free Demo | Vyxel VisaOps UAE & GCC",
    description:
      "Schedule a personalized live walkthrough of Vyxel VisaOps for your typing center, immigration consultancy, or manpower agency in under 15 minutes.",
    canonical: `${SITE_URL}/get-started`,
    robots: "index, follow",
    pageName: "Request a Free Demo",
  },
  "/contact": {
    title: "Contact Sales & Agency Support | Vyxel VisaOps",
    description:
      "Reach Vyxel VisaOps sales specialists and technical support for UAE & GCC visa CRM onboarding, integrations, and enterprise deployments.",
    canonical: `${SITE_URL}/contact`,
    robots: "index, follow",
    pageName: "Contact Sales & Support",
  },
  "/privacy": {
    title: "Privacy Policy | Vyxel VisaOps (DigiWire Technologies)",
    description:
      "Read how Vyxel VisaOps protects applicant records, passport scans, and agency data under UAE PDPL and GDPR privacy standards.",
    canonical: `${SITE_URL}/privacy`,
    robots: "index, follow",
    pageName: "Privacy Policy",
  },
  "/terms": {
    title: "Terms of Service | Vyxel VisaOps (DigiWire Technologies)",
    description:
      "Review the Terms of Service governing multi-tenant subscriptions, agency data ownership, compliance workflows, and acceptable use for Vyxel VisaOps.",
    canonical: `${SITE_URL}/terms`,
    robots: "index, follow",
    pageName: "Terms of Service",
  },
  "/404": {
    title: "Page Not Found (404) | Vyxel VisaOps",
    description:
      "The requested page could not be found on Vyxel VisaOps. Explore our visa workflow engine, solutions, governance, or request a demo.",
    canonical: `${SITE_URL}/404`,
    robots: "noindex, follow",
    pageName: "404 Not Found",
  },
};

export function getMetaForPath(pathname) {
  const normalized =
    pathname && pathname !== "/" ? pathname.replace(/\/+$/, "") : "/";
  return ROUTE_META[normalized] || ROUTE_META["/404"];
}

export function buildJsonLd(pathname) {
  const normalized =
    pathname && pathname !== "/" ? pathname.replace(/\/+$/, "") : "/";
  const meta = getMetaForPath(normalized);

  const organizationNode = {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "Vyxel Operations Technologies (DigiWire)",
    url: SITE_URL,
    logo: `${SITE_URL}/images/vyxel-logo.png`,
    parentOrganization: {
      "@type": "Organization",
      name: "DigiWire",
      url: "https://digi-wire.com/products",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: "support@vyxel.com",
      areaServed: ["AE", "SA", "QA", "OM", "KW", "BH", "Global"],
    },
  };

  if (normalized === "/") {
    return {
      "@context": "https://schema.org",
      "@graph": [
        organizationNode,
        {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          url: `${SITE_URL}/`,
          name: SITE_NAME,
          publisher: { "@id": `${SITE_URL}/#organization` },
        },
        {
          "@type": "SoftwareApplication",
          "@id": `${SITE_URL}/#software`,
          name: "Vyxel VisaOps",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
          url: `${SITE_URL}/`,
          description: meta.description,
          provider: { "@id": `${SITE_URL}/#organization` },
          featureList: [
            "Deterministic 41-task visa workflow DAG engine",
            "Maker-Checker document governance with SHA-256 audit logs",
            "AI OCR passport and Emirates ID extraction",
            "Automated WhatsApp Cloud API candidate notifications",
            "Multi-branch agency HRMS and UAE WPS payroll",
            "Multi-tenant companyId data isolation and UAE PDPL readiness",
          ],
          offers: {
            "@type": "Offer",
            priceCurrency: "AED",
            price: "0",
            description: "Free personalized live demo and custom agency tier pricing",
            url: `${SITE_URL}/get-started`,
          },
        },
        {
          "@type": "FAQPage",
          "@id": `${SITE_URL}/#faq`,
          mainEntity: HOME_FAQS.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          })),
        },
      ],
    };
  }

  if (normalized === "/404") {
    return {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: meta.title,
      description: meta.description,
    };
  }

  const pageType =
    normalized === "/get-started" || normalized === "/contact"
      ? "ContactPage"
      : "WebPage";

  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode,
      {
        "@type": pageType,
        "@id": `${meta.canonical}#webpage`,
        url: meta.canonical,
        name: meta.title,
        description: meta.description,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: `${SITE_URL}/`,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: meta.pageName,
              item: meta.canonical,
            },
          ],
        },
      },
    ],
  };
}
