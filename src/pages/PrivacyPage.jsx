import React from "react";
import { ShieldCheck, Lock } from "lucide-react";
import { LegalDocumentLayout } from "@/components/legal/LegalDocumentLayout";

const PRIVACY_SECTIONS = [
  {
    id: "scope-and-roles",
    number: "01",
    title: "Scope, Legal Entity & Controller vs. Processor Roles",
    paragraphs: [
      "This Privacy Policy explains how Vyxel Operations Technologies (operated under DigiWire at https://visaops.digi-wire.com/) collects, processes, stores, and protects personal information across our public website and the Vyxel VisaOps multi-tenant operations platform.",
      "For demo bookings, sales inquiries, and website telemetry collected directly on this site, Vyxel acts as the Data Controller. For candidate passports, Emirates IDs, visa applications, medical records, WhatsApp logs, and employee HR records uploaded inside an agency's workspace, the subscribing agency acts as the Data Controller and Vyxel acts strictly as a Data Processor following that agency's documented instructions.",
    ],
  },
  {
    id: "data-we-collect",
    number: "02",
    title: "Information We Collect & Process",
    paragraphs: [
      "Depending on whether you visit our public site or operate inside a provisioned Vyxel tenant workspace, we handle the following categories of information:",
    ],
    bullets: [
      {
        label: "Website & Demo Inquiry Data:",
        text: "Full name, business email address, phone/WhatsApp number, agency or company name, operational focus, preferred workspace subdomain, processor team size, and demo notes submitted via our Request a Free Demo, Contact Sales, or Create Workspace forms.",
      },
      {
        label: "Tenant Operational & Applicant Dossiers (Processor Role):",
        text: "Applicant identification records, passport bio-pages and MRZ OCR fields, Emirates ID details, attested educational certificates, police clearance certificates, MOHRE/ICP/GDRFA/USCIS reference numbers, Maker-Checker audit notes, and staff HRMS attendance or UAE WPS payroll datasets.",
      },
      {
        label: "Technical & Security Telemetry:",
        text: "Server timestamps, client IP addresses logged inside immutable SHA-256 audit events, authentication session metadata (15-minute access tokens + rotating HTTP-only refresh tokens), and browser diagnostics needed to maintain security and uptime.",
      },
    ],
  },
  {
    id: "purpose-of-processing",
    number: "03",
    title: "How We Use Information",
    paragraphs: [
      "We process personal and operational data solely for legitimate business, contractual, and compliance purposes:",
    ],
    bullets: [
      {
        label: "Onboarding & Support:",
        text: "Scheduling live product walkthroughs, provisioning isolated tenant sandboxes, responding to agency support inquiries, and assigning solutions engineers.",
      },
      {
        label: "Deterministic Workflow Execution:",
        text: "Materializing visa case DAG tasks, running AI OCR document extraction, enforcing two-tier Maker-Checker sign-offs, and generating tamper-evident compliance logs.",
      },
      {
        label: "Automated Client Communications:",
        text: "Dispatching milestone WhatsApp alerts, entry permits, and reminders when triggered by an authorized agency workflow gate.",
      },
      {
        label: "Platform Security & Entitlements:",
        text: "Preventing unauthorized cross-tenant access, enforcing RBAC WorkScopes, and managing subscription tier quotas.",
      },
    ],
  },
  {
    id: "tenant-isolation-security",
    number: "04",
    title: "Multi-Tenant Isolation & Storage Security",
    paragraphs: [
      "Every tenant record is logically partitioned at the database, background-queue, and Redis cache layers using mandatory companyId filtering so operational records never cross agency boundaries.",
      "Sensitive visa documents and passport scans reside in private AWS S3 buckets encrypted at rest using AES-256 (AWS KMS) and encrypted in transit via strict TLS 1.3. Files are never exposed on public URLs and are served exclusively via 15-minute expiring pre-signed cryptographic URLs.",
    ],
  },
  {
    id: "sharing-and-subprocessors",
    number: "05",
    title: "Disclosures, Sub-Processors & Ecosystem Integrations",
    paragraphs: [
      "Vyxel does not sell, rent, or trade applicant or agency contact data to third-party advertisers or data brokers. Data is shared only in limited, authorized contexts:",
    ],
    bullets: [
      {
        label: "Cloud & Infrastructure Providers:",
        text: "Managed cloud infrastructure (including AWS me-central-1 / regional hosting) under strict confidentiality and encryption controls.",
      },
      {
        label: "Agency-Enabled Integrations:",
        text: "When configured by a tenant administrator, status payloads and documents transmit to Meta WhatsApp Cloud API, Vyxel Sign (e-signatures), or Vyxel Connect messaging channels.",
      },
      {
        label: "Legal & Regulatory Compliance:",
        text: "When required by valid court orders, law enforcement requests, or statutory regulatory obligations.",
      },
    ],
  },
  {
    id: "cookies-and-storage",
    number: "06",
    title: "Cookies & Local Browser Storage",
    paragraphs: [
      "This public website uses strictly essential browser behavior required for routing, modal interactions, and secure form submission. We do not embed invasive cross-site behavioral advertising trackers.",
      "Inside the authenticated Vyxel application, short-lived HTTP-only session cookies and tokens are used exclusively to maintain authenticated user sessions, enforce 2FA, and enable instant remote session revocation.",
    ],
  },
  {
    id: "retention-and-deletion",
    number: "07",
    title: "Data Retention & Workspace Offboarding",
    paragraphs: [
      "Website inquiry records are retained only for as long as necessary to fulfill demo requests, ongoing sales conversations, or customer support obligations.",
      "Inside customer workspaces, agencies control document retention schedules according to local labor and immigration recordkeeping laws. Upon written termination or offboarding of a tenant subscription, agencies may export their records prior to scheduled cryptographic deletion from active storage and rotating backups.",
    ],
  },
  {
    id: "regional-rights",
    number: "08",
    title: "Your Privacy Rights (UAE PDPL, Saudi NDMO & GDPR)",
    paragraphs: [
      "Depending on your jurisdiction—including the UAE Personal Data Protection Law (Federal Decree-Law No. 45 of 2021), Saudi NDMO standards, and EU GDPR—you may have the right to request access, correction, portability, restriction, or deletion of your personal data, or withdraw consent for optional communications.",
      "If you are a visa candidate whose records were uploaded by a hiring agency or typing center, please direct your request to that agency (the Data Controller), and Vyxel will assist the agency promptly in fulfilling it. For website inquiries, contact us directly using the details in Section 10.",
    ],
  },
  {
    id: "childrens-privacy",
    number: "09",
    title: "Children's & Dependent Records",
    paragraphs: [
      "Vyxel VisaOps is a B2B enterprise platform intended strictly for authorized agency personnel and HR teams aged 18 and above. We do not knowingly solicit website inquiries from minors.",
      "Where an agency processes family or dependent residency visas involving minors, such records are handled exclusively under the agency's lawful authority and documented guardian consent.",
    ],
  },
  {
    id: "updates-and-contact",
    number: "10",
    title: "Policy Changes & Privacy Grievance Contact",
    paragraphs: [
      "We may update this Privacy Policy periodically as platform capabilities, regional regulations, or sub-processors evolve. Material revisions will be reflected by updating the Effective Date at the top of this page.",
      "For privacy questions, Data Processing Addendum (DPA) requests, or data-rights inquiries, please email our Privacy & Compliance team at support@vyxel.com or submit a request via our Contact Support page.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalDocumentLayout
      badgeIcon={ShieldCheck}
      badgeText="Privacy & Data Protection"
      title="Vyxel VisaOps Privacy Policy"
      metaItems={[
        "Effective Date: December 24, 2026",
        "Vyxel Operations Technologies (DigiWire)",
        "UAE PDPL, Saudi NDMO & GDPR Aligned",
      ]}
      tocHeading="Policy Sections"
      calloutIcon={Lock}
      calloutLabel="PRIVACY & DPA DESK"
      calloutText="Need a signed Data Processing Addendum (DPA) or enterprise residency brief for AWS me-central-1?"
      sections={PRIVACY_SECTIONS}
      footerLeftLink={{ to: "/terms", label: "Read Terms of Service →" }}
      footerRightLink={{
        to: "/security#disclosure",
        label: "Security & Vulnerability Disclosure",
      }}
    />
  );
}
