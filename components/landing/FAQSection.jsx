import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, HelpCircle, ArrowRight } from "lucide-react";
import { HOME_FAQS } from "@/src/seo/routeMeta";

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      className="py-16 sm:py-20 bg-[#F8FAFC] border-t border-[#E2E8F0]"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EEF4FF] border border-blue-200 text-[#1747E8] text-xs font-semibold tracking-wide uppercase mb-4">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Frequently Asked Questions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#102A56] tracking-tight">
            Questions from UAE Typing Centers &amp; Visa Agencies
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#475569] max-w-2xl mx-auto">
            Everything you need to know about MOHRE/ICP workflows, Maker-Checker governance, OCR verification, and multi-tenant deployment.
          </p>
        </div>

        <div className="space-y-3">
          {HOME_FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-white border border-[#E2E8F0] shadow-2xs overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#F8FAFC] transition-colors"
                >
                  <span className="text-sm sm:text-[15px] font-bold text-[#102A56]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#1747E8] shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-1 text-xs sm:text-sm text-[#475569] leading-relaxed border-t border-slate-100">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 text-center flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm">
          <Link
            to="/governance"
            className="inline-flex items-center gap-1.5 font-semibold text-[#1747E8] hover:underline"
          >
            <span>Explore Maker-Checker Governance</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <span className="text-slate-300">•</span>
          <Link
            to="/get-started"
            className="inline-flex items-center gap-1.5 font-semibold text-[#102A56] hover:text-[#1747E8]"
          >
            <span>Request Custom Agency Pricing &amp; Demo</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
