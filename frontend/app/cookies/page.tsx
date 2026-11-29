"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Cookie,
  ShieldCheck,
  Lock,
  SlidersHorizontal,
  CheckCircle2,
  XCircle,
  Clock,
  FileText,
  Globe,
} from "lucide-react";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import { HirevixFooter } from "@/src/components/layout/HirevixFooter";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";
import { useCookieConsent } from "@/src/context/ConsentContext";

const COOKIE_SECTIONS = [
  { id: "overview", title: "1. What This Policy Covers" },
  { id: "categories", title: "2. Cookie Categories We Use" },
  { id: "inventory", title: "3. Exact Cookie Inventory" },
  { id: "browser-storage", title: "4. Local & Session Storage" },
  { id: "consent-lifecycle", title: "5. Consent & Withdrawal" },
  { id: "jurisdictions", title: "6. DPDPA, GDPR & PECR Rights" },
  { id: "contact", title: "7. Privacy Contact" },
];

export default function CookiePolicyPage() {
  const {
    policyConfig,
    consent,
    categories,
    openPreferences,
    acceptAll,
    rejectOptional,
  } = useCookieConsent();
  const [activeSection, setActiveSection] = useState("overview");

  useEffect(() => {
    const onScroll = () => {
      const pos = window.scrollY + 200;
      for (let i = COOKIE_SECTIONS.length - 1; i >= 0; i--) {
        const el = document.getElementById(COOKIE_SECTIONS[i].id);
        if (el && el.offsetTop <= pos) {
          setActiveSection(COOKIE_SECTIONS[i].id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#0F172A] font-sans">
      <MarketingNavbar />

      {/* Hero Section */}
      <header className="relative isolate overflow-hidden pt-14 pb-12 border-b border-[#E2E8F0] bg-white">
        <HomeHeroBackdrop />
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E2E8F0] text-[#0F172A] text-xs font-semibold shadow-2xs">
            <Cookie size={13} className="text-[#8064D8]" />
            <span>PRIVACY &amp; COOKIE DISCLOSURES</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#0F172A] font-display m-0">
            Cookie Policy
          </h1>

          <p className="text-sm sm:text-base text-[#475569] max-w-2xl leading-relaxed m-0">
            Transparent disclosure of the cookies, local browser storage, and telemetry controls actively used across the HYREVIX Career Operating System.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2 text-xs text-[#64748B]">
            <span>
              Active Policy Version:{" "}
              <strong className="font-mono text-[#0F172A]">v{policyConfig.policyVersion}</strong>
            </span>
            <span>&middot;</span>
            <span>
              Default Renewal Period:{" "}
              <strong className="text-[#0F172A]">{policyConfig.expirationDays} days</strong>
            </span>
          </div>
        </div>
      </header>

      <main
        id="main-content"
        className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
      >
        {/* Sticky Desktop TOC */}
        <aside className="hidden lg:block lg:col-span-4 sticky top-24 space-y-4">
          <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] border-b border-[#E2E8F0] pb-2.5 m-0 flex items-center gap-2">
              <FileText size={14} className="text-[#8064D8]" />
              <span>Contents</span>
            </h2>
            <nav className="space-y-1">
              {COOKIE_SECTIONS.map((sec) => {
                const isActive = activeSection === sec.id;
                return (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className={`block py-1.5 px-3 rounded-lg text-xs font-medium no-underline transition-colors ${
                      isActive
                        ? "bg-[#8064D8] text-white font-semibold"
                        : "text-[#475569] hover:text-[#0F172A] hover:bg-white"
                    }`}
                  >
                    {sec.title}
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Live Consent Control Card */}
          <div className="p-5 rounded-2xl bg-white border border-[#E2E8F0] shadow-xs space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-[#0F172A]">Your Current Choice</span>
              <span className="px-2 py-0.5 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] text-[10.5px] font-semibold text-[#475569] capitalize">
                {consent?.status ? consent.status.replace(/_/g, " ") : "Essential Only"}
              </span>
            </div>

            <div className="space-y-1.5 text-xs">
              {policyConfig.categories.map((cat) => {
                const enabled = cat.required || categories[cat.id];
                return (
                  <div key={cat.id} className="flex items-center justify-between py-1 border-b border-[#F1F5F9] last:border-b-0">
                    <span className="text-[#334155] font-medium">{cat.name}</span>
                    <span
                      className={`inline-flex items-center gap-1 font-semibold text-[11px] ${
                        enabled ? "text-[#059669]" : "text-[#64748B]"
                      }`}
                    >
                      {enabled ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                      <span>{cat.required ? "Always On" : enabled ? "Enabled" : "Disabled"}</span>
                    </span>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={openPreferences}
              data-testid="cookie-policy-manage-btn"
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#8064D8] hover:bg-[#6C4EC7] text-white text-xs font-semibold cursor-pointer border-none transition-colors"
            >
              <SlidersHorizontal size={14} />
              <span>Manage Cookie Preferences</span>
            </button>
          </div>
        </aside>

        {/* Policy Body */}
        <article className="lg:col-span-8 space-y-10 text-[#334155] text-sm sm:text-[15px] leading-relaxed">
          {/* Mobile Quick Controls Card */}
          <div className="lg:hidden p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-[#0F172A]">Your Privacy Settings</span>
              <span className="text-[11px] font-mono text-[#64748B]">
                v{policyConfig.policyVersion}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => rejectOptional("api")}
                className="min-h-[40px] px-3 py-2 rounded-xl border border-[#CBD5E1] bg-white text-[#0F172A] text-xs font-semibold cursor-pointer"
              >
                Reject Optional
              </button>
              <button
                type="button"
                onClick={openPreferences}
                className="min-h-[40px] px-3 py-2 rounded-xl bg-[#8064D8] hover:bg-[#6C4EC7] text-white text-xs font-semibold cursor-pointer border-none"
              >
                Customize Cookies
              </button>
            </div>
          </div>

          <section id="overview" className="space-y-3 border-b border-[#E2E8F0] pb-8">
            <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] font-display m-0">
              1. What This Policy Covers
            </h2>
            <p className="m-0">
              Cookies are small text files stored by your web browser when you visit a site. HYREVIX follows a privacy-by-default model: only Strictly Necessary cookies required for security, session authentication, CSRF protection, and checkout integrity are active before you make a choice. Optional Functional, Analytics, Performance, and Marketing cookies remain disabled until you explicitly grant consent.
            </p>
            <p className="m-0">
              Your preference record stores anonymized consent flags, a random consent ID (<code className="text-xs font-mono bg-[#F1F5F9] px-1.5 py-0.5 rounded">hvc_...</code>), policy version, and expiration date. HYREVIX never stores passwords, raw resume content, emails, or sensitive credentials inside client-readable cookies.
            </p>
          </section>

          <section id="categories" className="space-y-4 border-b border-[#E2E8F0] pb-8">
            <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] font-display m-0">
              2. Cookie Categories We Use
            </h2>
            <div className="space-y-3">
              {policyConfig.categories.map((cat) => (
                <div
                  key={cat.id}
                  className="p-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-[#0F172A] m-0">
                      {cat.name}
                    </h3>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white border border-[#E2E8F0] text-[11px] font-semibold text-[#475569]">
                      {cat.required ? (
                        <>
                          <Lock size={11} className="text-[#059669]" />
                          <span>Always Active</span>
                        </>
                      ) : (
                        <>
                          <Clock size={11} />
                          <span>Opt-in Required &middot; {cat.duration_summary}</span>
                        </>
                      )}
                    </span>
                  </div>
                  <p className="text-xs sm:text-[13px] text-[#475569] m-0">{cat.description}</p>
                  <p className="text-xs text-[#64748B] m-0">
                    <strong className="text-[#334155]">Purpose:</strong> {cat.purpose}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section id="inventory" className="space-y-4 border-b border-[#E2E8F0] pb-8">
            <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] font-display m-0">
              3. Exact Cookie Inventory
            </h2>
            <p className="m-0">
              Only cookies actually implemented or conditionally gated by HYREVIX are listed below. We do not load undeclared ad-network trackers.
            </p>
            <div className="overflow-x-auto rounded-xl border border-[#E2E8F0]">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[#0F172A]">
                    <th className="py-2.5 px-3 font-semibold">Cookie Name</th>
                    <th className="py-2.5 px-3 font-semibold">Category</th>
                    <th className="py-2.5 px-3 font-semibold">Provider</th>
                    <th className="py-2.5 px-3 font-semibold">Purpose</th>
                    <th className="py-2.5 px-3 font-semibold">Duration</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1F5F9]">
                  {policyConfig.categories.flatMap((cat) =>
                    cat.cookies.map((ck) => (
                      <tr key={`${cat.id}-${ck.name}`} className="bg-white">
                        <td className="py-2.5 px-3 align-top font-mono font-semibold text-[#0F172A] whitespace-nowrap">
                          {ck.name}
                        </td>
                        <td className="py-2.5 px-3 align-top text-[#475569] whitespace-nowrap">
                          {cat.name.replace(" Cookies", "")}
                        </td>
                        <td className="py-2.5 px-3 align-top text-[#475569] whitespace-nowrap">
                          {ck.provider}
                        </td>
                        <td className="py-2.5 px-3 align-top text-[#475569] min-w-[220px]">
                          {ck.purpose}
                        </td>
                        <td className="py-2.5 px-3 align-top text-[#475569] whitespace-nowrap">
                          {ck.duration}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>

          <section id="browser-storage" className="space-y-3 border-b border-[#E2E8F0] pb-8">
            <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] font-display m-0">
              4. Local &amp; Session Storage Transparency
            </h2>
            <p className="m-0">
              Interactive features such as your in-progress Resume Studio draft (<code className="text-xs font-mono bg-[#F1F5F9] px-1.5 py-0.5 rounded">hirevix_analyzed_resume_data</code>), ATS analysis report cache (<code className="text-xs font-mono bg-[#F1F5F9] px-1.5 py-0.5 rounded">hirevix_analysis_*</code>), saved jobs, and privacy decision mirror (<code className="text-xs font-mono bg-[#F1F5F9] px-1.5 py-0.5 rounded">hirevix_consent_preferences_v1</code>) use browser <code className="text-xs font-mono bg-[#F1F5F9] px-1.5 py-0.5 rounded">localStorage</code> or <code className="text-xs font-mono bg-[#F1F5F9] px-1.5 py-0.5 rounded">sessionStorage</code> strictly to operate user-initiated workflows and isolate sessions across logout.
            </p>
            <p className="m-0">
              Account sign-out clears user-specific workspace caches automatically while preserving your privacy consent choice so you are not repeatedly interrupted across sign-in and sign-out cycles.
            </p>
          </section>

          <section id="consent-lifecycle" className="space-y-3 border-b border-[#E2E8F0] pb-8">
            <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] font-display m-0">
              5. How Consent, Re-Consent &amp; Withdrawal Work
            </h2>
            <ul className="list-disc pl-5 space-y-1.5 text-[#475569]">
              <li><strong>No Implied Consent:</strong> Scrolling, browsing, or closing overlays does not opt you into optional categories.</li>
              <li><strong>Instant Script &amp; Cookie Teardown:</strong> Turning off Analytics, Performance, Functional, or Marketing removes any active optional cookies, disables optional tracker gates immediately, and prevents script execution on subsequent routes.</li>
              <li><strong>Policy Version Renewal:</strong> Material changes to providers or purposes increment the policy version and prompt a fresh review.</li>
              <li><strong>Always Accessible:</strong> Click <strong>Manage Cookie Preferences</strong> in the footer, visit <Link href="/settings?tab=privacy" className="text-[#8064D8] font-semibold">Settings &rarr; Privacy</Link>, or use the quick buttons below.</li>
            </ul>
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => acceptAll("preference_center")}
                className="min-h-[40px] px-4 py-2 rounded-xl bg-[#8064D8] hover:bg-[#6C4EC7] text-white text-xs font-semibold cursor-pointer border-none"
              >
                Accept All
              </button>
              <button
                type="button"
                onClick={() => rejectOptional("preference_center")}
                className="min-h-[40px] px-4 py-2 rounded-xl border border-[#CBD5E1] bg-white hover:bg-[#F8FAFC] text-[#0F172A] text-xs font-semibold cursor-pointer"
              >
                Reject Optional
              </button>
              <button
                type="button"
                onClick={openPreferences}
                className="min-h-[40px] px-4 py-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] hover:bg-[#F1F5F9] text-[#0F172A] text-xs font-semibold cursor-pointer"
              >
                Open Preference Center
              </button>
            </div>
          </section>

          <section id="jurisdictions" className="space-y-3 border-b border-[#E2E8F0] pb-8">
            <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] font-display m-0 flex items-center gap-2">
              <Globe size={18} className="text-[#0D9488]" />
              <span>6. India DPDPA 2023, EEA GDPR &amp; UK PECR Notice</span>
            </h2>
            <p className="m-0">
              HYREVIX aligns cookie preference controls with transparency, purpose limitation, itemized consent, and withdrawal-ease principles under India&apos;s Digital Personal Data Protection Act, 2023 (DPDPA), the EU GDPR / ePrivacy Directive, and the UK GDPR / PECR.
            </p>
            <p className="text-xs text-[#64748B] m-0">
              Note: Regulatory compliance also depends on organizational Data Fiduciary registration, localized Data Protection Officer designation where applicable, and sub-processor agreements maintained outside client browser controls. See our{" "}
              <Link href="/privacy" className="text-[#8064D8] font-semibold">
                Privacy Policy
              </Link>{" "}
              for broader personal data handling terms.
            </p>
          </section>

          <section id="contact" className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] font-display m-0">
              7. Contact Privacy Team
            </h2>
            <div className="p-5 rounded-2xl bg-[#0F172A] text-white space-y-2">
              <div className="flex items-center gap-2 text-sm font-bold">
                <ShieldCheck size={16} className="text-[#38BDF8]" />
                <span>HYREVIX Privacy Governance</span>
              </div>
              <p className="text-xs text-[#CBD5E1] m-0">
                For questions regarding cookies, DPDPA grievance redressal, or GDPR access/erasure inquiries, contact{" "}
                <span className="font-mono text-white">hirevix@proton.me</span> or submit a request via{" "}
                <Link href="/contact" className="text-[#A5B4FC] font-semibold underline">
                  Contact Us
                </Link>.
              </p>
            </div>
          </section>
        </article>
      </main>

      <HirevixFooter />
    </div>
  );
}
