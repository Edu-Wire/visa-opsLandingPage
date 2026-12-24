import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { CreateWorkspaceModal } from "@/components/landing/modals/CreateWorkspaceModal";
import { DemoModal } from "@/components/landing/modals/DemoModal";
import { ArrowRight, Mail } from "lucide-react";

/**
 * Shared numbered-section document layout with sticky table of contents
 * used by Privacy Policy and Terms of Service pages.
 */
export function LegalDocumentLayout({
  badgeIcon: BadgeIcon,
  badgeText,
  title,
  metaItems,
  tocHeading,
  calloutIcon: CalloutIcon,
  calloutLabel,
  calloutText,
  calloutActionLabel = "support@vyxel.com",
  calloutActionHref = "mailto:support@vyxel.com",
  sections,
  footerLeftLink,
  footerRightLink,
}) {
  const [isCreateWorkspaceOpen, setIsCreateWorkspaceOpen] = useState(false);
  const [isDemoOpen, setIsDemoOpen] = useState(false);

  return (
    <main className="min-h-screen bg-white text-[#172B4D] flex flex-col">
      <Navbar
        onOpenCreateWorkspace={() => setIsCreateWorkspaceOpen(true)}
        onOpenDemo={() => setIsDemoOpen(true)}
      />

      {/* Document Header */}
      <section className="pt-36 pb-10 sm:pt-44 sm:pb-12 bg-gradient-to-b from-[#F4F8FE] to-white border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EEF4FF] border border-blue-200 text-[#1747E8] text-xs font-semibold uppercase tracking-wide">
            {BadgeIcon && <BadgeIcon className="w-3.5 h-3.5" />}
            <span>{badgeText}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal text-[#102A56] tracking-tight">
            {title}
          </h1>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-[#64748B]">
            {metaItems.map((item, idx) => (
              <React.Fragment key={item}>
                {idx > 0 && <span>•</span>}
                <span>{item}</span>
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* Body + Sticky Sidebar TOC */}
      <section className="py-12 sm:py-16 bg-[#F8FAFC] border-b border-[#E2E8F0] flex-1">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <aside className="lg:col-span-4 lg:sticky lg:top-32 space-y-4">
              <div className="rounded-2xl bg-white border border-[#E2E8F0] p-5 shadow-2xs">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#102A56] pb-3 mb-3 border-b border-slate-100">
                  {tocHeading}
                </h2>
                <nav className="space-y-1.5 text-xs">
                  {sections.map((sec) => (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      className="flex items-start gap-2.5 px-2.5 py-1.5 rounded-lg text-[#475569] hover:text-[#1747E8] hover:bg-[#EEF4FF]/60 transition-colors"
                    >
                      <span className="font-mono font-bold text-[#1747E8] shrink-0">
                        {sec.number}
                      </span>
                      <span className="leading-snug font-medium">{sec.title}</span>
                    </a>
                  ))}
                </nav>
              </div>

              <div className="rounded-2xl bg-[#061F44] text-white p-5 space-y-3 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-mono text-blue-300 font-semibold">
                  {CalloutIcon && <CalloutIcon className="w-3.5 h-3.5" />}
                  <span>{calloutLabel}</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {calloutText}
                </p>
                <a
                  href={calloutActionHref}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 hover:underline"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>{calloutActionLabel}</span>
                </a>
              </div>
            </aside>

            <div className="lg:col-span-8 space-y-6">
              <div className="rounded-3xl bg-white border border-[#E2E8F0] p-6 sm:p-10 shadow-sm divide-y divide-slate-100">
                {sections.map((sec) => (
                  <article
                    key={sec.id}
                    id={sec.id}
                    className="scroll-mt-36 py-6 first:pt-0 last:pb-0 space-y-3"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="px-2 py-0.5 rounded bg-[#EEF4FF] text-[#1747E8] font-mono text-xs font-bold">
                        {sec.number}
                      </span>
                      <h2 className="text-lg sm:text-xl font-bold text-[#102A56]">
                        {sec.title}
                      </h2>
                    </div>

                    {sec.paragraphs.map((p, idx) => (
                      <p
                        key={idx}
                        className="text-sm text-[#475569] leading-relaxed font-sans"
                      >
                        {p}
                      </p>
                    ))}

                    {sec.bullets && (
                      <ul className="space-y-2.5 pt-1 pl-1">
                        {sec.bullets.map((b, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-sm text-[#475569] leading-relaxed"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#1747E8] mt-2 shrink-0" />
                            <span>
                              <strong className="text-[#102A56] font-semibold">
                                {b.label}{" "}
                              </strong>
                              {b.text}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </article>
                ))}

                <div className="pt-6 mt-6 flex flex-wrap items-center justify-between gap-4 text-xs">
                  <Link
                    to={footerLeftLink.to}
                    className="font-semibold text-[#1747E8] hover:underline"
                  >
                    {footerLeftLink.label}
                  </Link>
                  <Link
                    to={footerRightLink.to}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#102A56] hover:text-[#1747E8]"
                  >
                    <span>{footerRightLink.label}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer
        onOpenCreateWorkspace={() => setIsCreateWorkspaceOpen(true)}
        onOpenDemo={() => setIsDemoOpen(true)}
      />

      <CreateWorkspaceModal
        isOpen={isCreateWorkspaceOpen}
        onClose={() => setIsCreateWorkspaceOpen(false)}
      />
      <DemoModal isOpen={isDemoOpen} onClose={() => setIsDemoOpen(false)} />
    </main>
  );
}
