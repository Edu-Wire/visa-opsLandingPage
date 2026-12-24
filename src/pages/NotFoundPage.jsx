import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { CreateWorkspaceModal } from "@/components/landing/modals/CreateWorkspaceModal";
import { DemoModal } from "@/components/landing/modals/DemoModal";
import { AlertTriangle, ArrowRight, Home } from "lucide-react";

export default function NotFoundPage() {
  const [isCreateWorkspaceOpen, setIsCreateWorkspaceOpen] = useState(false);
  const [isDemoOpen, setIsDemoOpen] = useState(false);

  return (
    <main className="min-h-screen bg-white text-[#172B4D] flex flex-col">
      <Navbar
        onOpenCreateWorkspace={() => setIsCreateWorkspaceOpen(true)}
        onOpenDemo={() => setIsDemoOpen(true)}
      />

      <section className="pt-40 pb-20 sm:pt-48 sm:pb-28 bg-gradient-to-b from-[#F4F8FE] to-white flex-1 flex items-center">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-mono font-bold uppercase tracking-wider">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
            <span>HTTP 404 • Route Not Found</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-serif font-normal text-[#102A56] tracking-tight">
            This page does not exist.
          </h1>

          <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
            The URL you requested could not be found on Vyxel VisaOps. Explore our UAE &amp; GCC visa workflow engine, document governance modules, or schedule a live demo below.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#102A56] hover:bg-[#1747E8] text-white text-sm font-semibold transition-all shadow-sm"
            >
              <Home className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>
            <Link
              to="/solutions"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-white border border-[#CBD5E1] hover:border-[#102A56] text-[#102A56] text-sm font-semibold transition-all"
            >
              <span>Explore Solutions</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/get-started"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#F5B335] hover:bg-[#EAA31E] text-[#0A2540] text-sm font-semibold transition-all"
            >
              <span>Request a Free Demo</span>
            </Link>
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
