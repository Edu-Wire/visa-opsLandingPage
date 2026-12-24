import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";
import HomePage from "./pages/HomePage";
import FeaturesPage from "./pages/FeaturesPage";
import SolutionsPage from "./pages/SolutionsPage";
import WorkflowPage from "./pages/WorkflowPage";
import GovernancePage from "./pages/GovernancePage";
import SecurityPage from "./pages/SecurityPage";
import GetStartedPage from "./pages/GetStartedPage";
import PrivacyPage from "./pages/PrivacyPage";
import TermsPage from "./pages/TermsPage";
import NotFoundPage from "./pages/NotFoundPage";
import { PageMeta } from "./components/PageMeta";

// Scroll to hash target or top on every route change
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

export function AppRoutes() {
  return (
    <>
      <PageMeta />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/features" element={<FeaturesPage />} />
        <Route path="/solutions" element={<SolutionsPage />} />
        <Route path="/workflow" element={<WorkflowPage />} />
        <Route path="/governance" element={<GovernancePage />} />
        <Route path="/security" element={<SecurityPage />} />
        <Route path="/get-started" element={<GetStartedPage mode="demo" />} />
        <Route path="/contact" element={<GetStartedPage mode="contact" />} />
        <Route path="/demo" element={<Navigate to="/get-started" replace />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/404" element={<NotFoundPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
