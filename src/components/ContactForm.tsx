"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Mail,
  ArrowUpRight,
} from "lucide-react";

const PROJECT_TYPES = [
  "Modpack Development",
  "Modpack Optimization",
  "Debugging & Crash Fixing",
  "Custom Mod Development",
  "Server Development",
  "Mod Compatibility",
  "Other",
];

const BUDGET_OPTIONS = [
  "Prefer not to disclose",
  "Under $250",
  "$250 – $500",
  "$500 – $1,000",
  "$1,000 – $2,500",
  "$2,500+",
  "Custom Budget",
];

const TIMELINE_OPTIONS = [
  "ASAP / Urgent",
  "1 – 2 Weeks",
  "2 – 4 Weeks",
  "1 – 2 Months",
  "Flexible",
];

export function ContactForm() {
  const searchParams = useSearchParams();
  const preselectedService = searchParams.get("service");

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [minecraftVersion, setMinecraftVersion] = useState("");
  const [projectDescription, setProjectDescription] = useState("");
  const [budget, setBudget] = useState(BUDGET_OPTIONS[0]);
  const [customBudget, setCustomBudget] = useState("");
  const [timeline, setTimeline] = useState(TIMELINE_OPTIONS[1]);
  const [additionalRequirements, setAdditionalRequirements] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [mailtoFallback, setMailtoFallback] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedService) {
      const match = PROJECT_TYPES.find(
        (t) => t.toLowerCase() === preselectedService.toLowerCase()
      );
      if (match) {
        setProjectType(match);
      }
    }
  }, [preselectedService]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    setErrorMsg(null);
    setMailtoFallback(null);

    if (!fullName.trim() || !email.trim() || !projectDescription.trim()) {
      setErrorMsg("Please fill in all required fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          organization,
          projectType,
          minecraftVersion,
          projectDescription,
          budget,
          customBudget,
          timeline,
          additionalRequirements,
          website,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(
          data.error || "Something went wrong. Please try again or email us directly."
        );
        if (data.mailtoFallback) {
          setMailtoFallback(data.mailtoFallback);
        }
        return;
      }

      setSubmitted(true);
    } catch {
      setErrorMsg(
        "Network error while sending your inquiry. Please email zibadigital15@gmail.com directly."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="p-8 sm:p-10 rounded-sm bg-[#101613] border border-[#36D17C]/50 space-y-5">
        <div className="w-12 h-12 rounded-sm bg-[#36D17C]/15 border border-[#36D17C]/40 flex items-center justify-center text-[#36D17C]">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="font-heading text-2xl font-bold text-[#F1F5F2]">
          Inquiry Received
        </h3>
        <p className="text-sm sm:text-base text-[#929D96] leading-relaxed">
          Thank you, <span className="text-[#F1F5F2]">{fullName}</span>. Your{" "}
          <span className="text-[#B5F5CD]">{projectType}</span> inquiry has been
          sent to{" "}
          <span className="font-mono text-[#36D17C]">
            zibadigital15@gmail.com
          </span>
          . We will review your requirements and respond shortly.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setFullName("");
            setEmail("");
            setOrganization("");
            setMinecraftVersion("");
            setProjectDescription("");
            setCustomBudget("");
            setAdditionalRequirements("");
          }}
          className="px-5 py-2.5 rounded-sm bg-[#151D19] border border-[#25332B] hover:border-[#36D17C] font-mono text-xs uppercase tracking-wider text-[#F1F5F2] transition-colors"
        >
          Submit Another Inquiry
        </button>
      </div>
    );
  }

  const inputClass =
    "w-full px-4 py-3 rounded-sm bg-[#080B0A] border border-[#25332B] text-sm text-[#F1F5F2] placeholder:text-[#929D96]/50 focus:outline-none focus:border-[#36D17C] transition-colors";
  const labelClass =
    "block font-mono text-[11px] uppercase tracking-[0.16em] text-[#929D96] mb-2";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="p-6 sm:p-8 lg:p-10 rounded-sm bg-[#101613] border border-[#25332B] space-y-6"
    >
      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="p-4 rounded-sm bg-red-950/40 border border-red-500/40 text-sm text-red-200 space-y-3"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
          {mailtoFallback && (
            <a
              href={mailtoFallback}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-[#36D17C] text-[#080B0A] font-mono text-xs font-semibold uppercase tracking-wider hover:bg-[#B5F5CD] transition-colors"
            >
              <Mail className="w-4 h-4" />
              Open Prefilled Email
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="fullName" className={labelClass}>
            Full Name <span className="text-[#36D17C]">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            placeholder="Alex Mercer"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>
            Email Address <span className="text-[#36D17C]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="you@domain.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="organization" className={labelClass}>
            Company or Minecraft Server Name (Optional)
          </label>
          <input
            id="organization"
            name="organization"
            type="text"
            placeholder="e.g. Aetherius Network"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="minecraftVersion" className={labelClass}>
            Minecraft Version (Optional)
          </label>
          <input
            id="minecraftVersion"
            name="minecraftVersion"
            type="text"
            placeholder="e.g. 1.20.1 Forge / 1.21 Fabric"
            value={minecraftVersion}
            onChange={(e) => setMinecraftVersion(e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div>
          <label htmlFor="projectType" className={labelClass}>
            Project Type <span className="text-[#36D17C]">*</span>
          </label>
          <select
            id="projectType"
            name="projectType"
            value={projectType}
            onChange={(e) => setProjectType(e.target.value)}
            className={inputClass}
          >
            {PROJECT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="budget" className={labelClass}>
            Estimated Budget
          </label>
          <select
            id="budget"
            name="budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className={inputClass}
          >
            {BUDGET_OPTIONS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="timeline" className={labelClass}>
            Desired Timeline <span className="text-[#36D17C]">*</span>
          </label>
          <select
            id="timeline"
            name="timeline"
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            className={inputClass}
          >
            {TIMELINE_OPTIONS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      {budget === "Custom Budget" && (
        <div>
          <label htmlFor="customBudget" className={labelClass}>
            Custom Budget Range (Optional)
          </label>
          <input
            id="customBudget"
            name="customBudget"
            type="text"
            placeholder="Enter your target budget or range"
            value={customBudget}
            onChange={(e) => setCustomBudget(e.target.value)}
            className={inputClass}
          />
        </div>
      )}

      <div>
        <label htmlFor="projectDescription" className={labelClass}>
          Project Description <span className="text-[#36D17C]">*</span>
        </label>
        <textarea
          id="projectDescription"
          name="projectDescription"
          rows={5}
          required
          placeholder="Describe what you are building, the challenges you are facing, mod loader, and any specific goals..."
          value={projectDescription}
          onChange={(e) => setProjectDescription(e.target.value)}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="additionalRequirements" className={labelClass}>
          Additional Requirements (Optional)
        </label>
        <textarea
          id="additionalRequirements"
          name="additionalRequirements"
          rows={3}
          placeholder="Links to modlists, crash logs, or specific hosting constraints..."
          value={additionalRequirements}
          onChange={(e) => setAdditionalRequirements(e.target.value)}
          className={inputClass}
        />
      </div>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-sm bg-[#36D17C] text-[#080B0A] font-mono text-xs font-semibold uppercase tracking-wider hover:bg-[#B5F5CD] disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Sending Inquiry...
            </>
          ) : (
            <>
              Submit Project Inquiry
              <Send className="w-4 h-4" />
            </>
          )}
        </button>

        <span className="text-xs text-[#929D96]">
          Direct email:{" "}
          <a
            href="mailto:zibadigital15@gmail.com"
            className="text-[#F1F5F2] hover:text-[#36D17C] underline underline-offset-4"
          >
            zibadigital15@gmail.com
          </a>
        </span>
      </div>
    </form>
  );
}
