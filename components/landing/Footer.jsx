
import React from "react";
import { Link } from "react-router-dom";

export function Footer({ onOpenCreateWorkspace, onOpenDemo }) {
  return (
    <footer className="bg-[#05162E] border-t border-white/10 text-[#94A3B8] text-xs font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-5 gap-8 lg:gap-10">
          
          {/* Col 1: Brand (Dark Background Variant) */}
          <div className="col-span-2 space-y-3">
            <Link to="/" className="inline-block">
              <img
                src="/images/vyxel-logo-dark.png"
                alt="Vyxel VisaOps Logo"
                width="139"
                height="40"
                className="h-9 sm:h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-xs text-[#94A3B8] leading-relaxed max-w-sm">
              Deterministic operating system for visa processing, document governance, and cross-border manpower operations.
            </p>
            <div className="flex items-center gap-2 text-[11px] font-mono text-emerald-400 pt-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>All Systems Operational • Dubai C4 Active</span>
            </div>
          </div>

          {/* Col 2: Platform Links (Existing Pages Only) */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-bold text-white tracking-wider">
              Product
            </h4>
            <ul className="space-y-2 text-[#94A3B8]">
              <li>
                <Link to="/solutions" className="hover:text-white transition-colors">
                  Solutions
                </Link>
              </li>
              <li>
                <Link to="/workflow" className="hover:text-white transition-colors">
                  Workflow DAG
                </Link>
              </li>
              <li>
                <Link to="/features" className="hover:text-white transition-colors">
                  Features
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Trust & Legal Links */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-bold text-white tracking-wider">
              Trust &amp; Legal
            </h4>
            <ul className="space-y-2 text-[#94A3B8]">
              <li>
                <Link to="/governance" className="hover:text-white transition-colors">
                  Document Governance
                </Link>
              </li>
              <li>
                <Link to="/security" className="hover:text-white transition-colors">
                  Security Architecture
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Action & Access */}
          <div className="space-y-2.5 col-span-2 sm:col-span-1">
            <h4 className="text-xs font-bold text-white tracking-wider">
              Request a Demo
            </h4>
            <ul className="space-y-2 text-[#94A3B8]">
              <li>
                <Link to="/get-started" className="hover:text-white transition-colors text-blue-400 font-semibold inline-flex items-center gap-1">
                  <span>Request a Free Demo</span>
                  <span>→</span>
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact Sales
                </Link>
              </li>
              <li>
                <Link to="/contact#support" className="hover:text-white transition-colors">
                  Agency Support
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenDemo}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  Book Interactive Demo
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Compact Bar */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono text-[#64748B]">
          <div suppressHydrationWarning>
            © {new Date().getFullYear()} Vyxel Operations Technologies. All rights reserved.
          </div>
          <div className="flex flex-wrap items-center gap-4 text-[#94A3B8]">
            <Link to="/privacy" className="hover:text-white transition-colors">
              Privacy
            </Link>
            <span>•</span>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms
            </Link>
            <span>•</span>
            <a
              href="https://digi-wire.com/products"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              DigiWire Products
            </a>
            <span>•</span>
            <span>GDPR &amp; UAE Compliance Ready</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
