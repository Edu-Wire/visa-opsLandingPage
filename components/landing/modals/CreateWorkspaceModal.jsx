import React, { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import {
  Building2,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";
import { submitContactEnquiry } from "@/src/services/api";

export function CreateWorkspaceModal({ isOpen, onClose }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    agencyName: "",
    subdomain: "",
    region: "dubai",
    teamSize: "10-50",
    workloadType: "visa",
    adminName: "",
    adminEmail: "",
    adminPhone: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [requestRef, setRequestRef] = useState("VX-UAE-84920");

  const mapTeamSizeToCounsellors = (size) => {
    if (size === "1-10") return "1-5";
    if (size === "10-50") return "16-50";
    return "50+";
  };

  const handleNext = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (step === 1) {
      if (!formData.agencyName) return;
      setStep(2);
      return;
    }

    if (step === 2) {
      setIsSubmitting(true);
      try {
        await submitContactEnquiry({
          product: "vyxel_crm",
          name: formData.adminName || formData.agencyName,
          email: formData.adminEmail,
          phone: formData.adminPhone,
          company: formData.agencyName,
          representation: formData.workloadType,
          counsellors: mapTeamSizeToCounsellors(formData.teamSize),
          services: `${formData.workloadType} (${formData.region})`,
          message: `[WORKSPACE SANDBOX REQUEST] Requested subdomain: ${formData.subdomain || "agency"}.vyxel.ops | Jurisdiction: ${formData.region} | Team Size: ${formData.teamSize}`,
        });
        setRequestRef(`VX-${Math.floor(10000 + Math.random() * 90000)}-UAE`);
        setStep(3);
      } catch (err) {
        setErrorMessage(
          err?.message ||
            "Unable to submit workspace provisioning request. Please check your details and try again."
        );
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handleReset = () => {
    setStep(1);
    setErrorMessage("");
    setFormData({
      agencyName: "",
      subdomain: "",
      region: "dubai",
      teamSize: "10-50",
      workloadType: "visa",
      adminName: "",
      adminEmail: "",
      adminPhone: "",
    });
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleReset}
      title={
        step === 3
          ? "Workspace Request Submitted"
          : "Request Your Vyxel Workspace"
      }
      maxWidth="max-w-lg"
    >
      {step === 1 && (
        <form onSubmit={handleNext} className="space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="brand">Step 1 of 2</Badge>
            <span className="text-xs text-[#64748B] font-medium">
              Organization &amp; Tenancy
            </span>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#102A56] uppercase tracking-wider mb-1.5">
              Agency / Firm Legal Name
            </label>
            <div className="relative">
              <Building2 className="absolute left-3.5 top-3 w-4 h-4 text-[#64748B]" />
              <input
                type="text"
                required
                placeholder="e.g. Apex Global Visa & Manpower Ltd."
                value={formData.agencyName}
                onChange={(e) => {
                  const val = e.target.value;
                  const slug = val
                    .toLowerCase()
                    .replace(/[^a-z0-9]/g, "-")
                    .replace(/-+/g, "-")
                    .replace(/^-|-$/g, "")
                    .slice(0, 24);
                  setFormData({ ...formData, agencyName: val, subdomain: slug });
                }}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#E2E8F0] rounded-lg text-sm text-[#172B4D] focus:outline-none focus:border-[#1747E8] transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#102A56] uppercase tracking-wider mb-1.5">
              Preferred Workspace Subdomain
            </label>
            <div className="flex items-center bg-white border border-[#E2E8F0] rounded-lg overflow-hidden focus-within:border-[#1747E8]">
              <span className="pl-3.5 pr-1 text-[#64748B] text-sm font-mono select-none">
                https://
              </span>
              <input
                type="text"
                required
                placeholder="agency-name"
                value={formData.subdomain}
                onChange={(e) =>
                  setFormData({ ...formData, subdomain: e.target.value })
                }
                className="flex-1 py-2.5 bg-transparent text-sm font-mono text-[#1747E8] font-bold focus:outline-none"
              />
              <span className="pr-3.5 pl-1 text-[#64748B] text-xs font-mono select-none">
                .vyxel.ops
              </span>
            </div>
            <p className="mt-1 text-[11px] text-[#64748B]">
              Isolated multi-tenant environment with dedicated encryption boundary.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#102A56] uppercase tracking-wider mb-1.5">
                Primary Jurisdiction
              </label>
              <select
                value={formData.region}
                onChange={(e) =>
                  setFormData({ ...formData, region: e.target.value })
                }
                className="w-full px-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg text-xs text-[#172B4D] focus:outline-none focus:border-[#1747E8]"
              >
                <option value="dubai">Dubai &amp; UAE (MOHRE / ICP)</option>
                <option value="gcc">GCC &amp; Middle East (Qiwa / MoL)</option>
                <option value="uk-eu">UK &amp; Europe</option>
                <option value="global">Global Consultancies</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-[#102A56] uppercase tracking-wider mb-1.5">
                Team Size
              </label>
              <select
                value={formData.teamSize}
                onChange={(e) =>
                  setFormData({ ...formData, teamSize: e.target.value })
                }
                className="w-full px-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg text-xs text-[#172B4D] focus:outline-none focus:border-[#1747E8]"
              >
                <option value="1-10">1 – 10 Processors</option>
                <option value="10-50">10 – 50 Processors</option>
                <option value="50-200">50 – 200 Processors</option>
                <option value="200+">200+ Enterprise Scale</option>
              </select>
            </div>
          </div>

          <div className="pt-3">
            <Button
              type="submit"
              variant="primary"
              className="w-full"
              iconRight={ArrowRight}
            >
              Continue to Operation Focus
            </Button>
          </div>
        </form>
      )}

      {step === 2 && (
        <form onSubmit={handleNext} className="space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="brand">Step 2 of 2</Badge>
            <span className="text-xs text-[#64748B] font-medium">
              Modules &amp; Administrator
            </span>
          </div>

          {errorMessage && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{errorMessage}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-[#102A56] uppercase tracking-wider mb-2">
              Select Operational Focus
            </label>
            <div className="grid grid-cols-1 gap-2">
              {[
                {
                  id: "visa",
                  title: "Visa Processing & Typing Center",
                  desc: "MOHRE/ICP case DAGs, Maker-Checker document review, WhatsApp alerts.",
                },
                {
                  id: "manpower",
                  title: "Manpower Outsourcing & Staffing",
                  desc: "Batch candidate intake, biometric HRMS, attendance & WPS payroll.",
                },
                {
                  id: "hybrid",
                  title: "Full Vertical Agency Suite (All Modules)",
                  desc: "Visa processing, document governance, HRMS, multi-branch operations.",
                },
              ].map((opt) => (
                <label
                  key={opt.id}
                  className={`p-3 rounded-xl border cursor-pointer transition-all block ${
                    formData.workloadType === opt.id
                      ? "bg-[#EEF4FF] border-[#1747E8] text-[#102A56]"
                      : "bg-[#F7F9FC] border-[#E2E8F0] hover:border-[#CBD5E1] text-[#172B4D]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#102A56]">
                      {opt.title}
                    </span>
                    <input
                      type="radio"
                      name="workloadType"
                      value={opt.id}
                      checked={formData.workloadType === opt.id}
                      onChange={() =>
                        setFormData({ ...formData, workloadType: opt.id })
                      }
                      className="accent-[#1747E8]"
                    />
                  </div>
                  <p className="mt-1 text-[11px] text-[#64748B]">{opt.desc}</p>
                </label>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#102A56] uppercase tracking-wider mb-1">
                Admin Full Name
              </label>
              <input
                type="text"
                required
                placeholder="Tariq Al-Nuaimi"
                value={formData.adminName}
                onChange={(e) =>
                  setFormData({ ...formData, adminName: e.target.value })
                }
                className="w-full px-3.5 py-2 bg-white border border-[#E2E8F0] rounded-lg text-sm text-[#172B4D] focus:outline-none focus:border-[#1747E8]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#102A56] uppercase tracking-wider mb-1">
                Phone / WhatsApp
              </label>
              <input
                type="tel"
                required
                placeholder="+971 50 123 4567"
                value={formData.adminPhone}
                onChange={(e) =>
                  setFormData({ ...formData, adminPhone: e.target.value })
                }
                className="w-full px-3.5 py-2 bg-white border border-[#E2E8F0] rounded-lg text-sm text-[#172B4D] focus:outline-none focus:border-[#1747E8]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#102A56] uppercase tracking-wider mb-1">
              Work Email (Admin Account)
            </label>
            <input
              type="email"
              required
              placeholder="operations.lead@company.ae"
              value={formData.adminEmail}
              onChange={(e) =>
                setFormData({ ...formData, adminEmail: e.target.value })
              }
              className="w-full px-3.5 py-2 bg-white border border-[#E2E8F0] rounded-lg text-sm text-[#172B4D] focus:outline-none focus:border-[#1747E8]"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setStep(1)}
              className="w-1/3"
            >
              Back
            </Button>
            <Button
              type="submit"
              variant="primary"
              disabled={isSubmitting}
              className="w-2/3"
              icon={isSubmitting ? Sparkles : ShieldCheck}
            >
              {isSubmitting ? "Submitting..." : "Provision Workspace"}
            </Button>
          </div>
        </form>
      )}

      {step === 3 && (
        <div className="text-center py-4 space-y-4">
          <div className="w-12 h-12 rounded-full bg-[#18A875]/10 text-[#18A875] flex items-center justify-center mx-auto border border-[#18A875]/25">
            <CheckCircle2 className="w-6 h-6" />
          </div>

          <div>
            <h4 className="text-lg font-bold text-[#102A56]">
              Workspace Provisioning Queued
            </h4>
            <p className="text-xs text-[#64748B] mt-1 max-w-sm mx-auto">
              Your onboarding request has been sent to our solutions engineering team. Sandbox access for{" "}
              <span className="font-mono text-[#1747E8]">{formData.adminEmail}</span> will be activated shortly.
            </p>
          </div>

          <div className="bg-[#F7F9FC] p-4 rounded-xl border border-[#E2E8F0] text-left space-y-2 font-mono text-xs">
            <div className="flex justify-between items-center text-[#64748B]">
              <span>Request Ref:</span>
              <span className="text-[#1747E8] font-bold">{requestRef}</span>
            </div>
            <div className="flex justify-between items-center text-[#64748B]">
              <span>Reserved Subdomain:</span>
              <span className="text-[#18A875] font-semibold">
                https://{formData.subdomain || "apex-ops"}.vyxel.ops
              </span>
            </div>
            <div className="flex justify-between items-center text-[#64748B]">
              <span>Work Scope:</span>
              <span className="text-[#102A56] font-semibold">
                ALL_COMPANY (Admin)
              </span>
            </div>
            <div className="flex justify-between items-center text-[#64748B]">
              <span>Default Templates:</span>
              <span className="text-[#1747E8] font-semibold">
                Dubai C4 &amp; UAE MOHRE
              </span>
            </div>
          </div>

          <div className="pt-2">
            <Button variant="primary" onClick={handleReset} className="w-full">
              Done
            </Button>
          </div>
        </div>
      )}
    </Modal>
  );
}
