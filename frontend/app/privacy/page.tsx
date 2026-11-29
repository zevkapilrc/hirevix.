"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  ShieldCheck, ArrowUp, Copy, Check, Mail, Lock, FileText, ChevronRight
} from "lucide-react";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import { HirevixFooter } from "@/src/components/layout/HirevixFooter";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";
import { useCookieConsent } from "@/src/context/ConsentContext";

const PRIVACY_SECTIONS = [
  { id: "information-we-collect", title: "1. Information We Collect" },
  { id: "how-we-use-your-data", title: "2. How We Use Your Data" },
  { id: "resume-file-uploads", title: "3. Resume & File Uploads" },
  { id: "ai-processing", title: "4. AI Processing" },
  { id: "cookies", title: "5. Cookies & Tracking" },
  { id: "third-party-services", title: "6. Third-Party Services" },
  { id: "data-security", title: "7. Data Security" },
  { id: "data-retention", title: "8. Data Retention" },
  { id: "user-rights", title: "9. User Rights & Data Control" },
  { id: "childrens-privacy", title: "10. Children's Privacy" },
  { id: "international-users", title: "11. International Data Transfers" },
  { id: "changes-to-policy", title: "12. Changes to This Policy" },
  { id: "contact-us", title: "13. Contact Us" },
];

export default function PrivacyPolicyPage() {
  const { openPreferences } = useCookieConsent();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activeSection, setActiveSection] = useState("information-we-collect");
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Scroll Progress Bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);

      // Intersection tracking for TOC
      const sections = PRIVACY_SECTIONS.map((s) => document.getElementById(s.id));
      const scrollPos = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const sec = sections[i];
        if (sec && sec.offsetTop <= scrollPos) {
          setActiveSection(PRIVACY_SECTIONS[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("hirevix@proton.me");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-[#F0ECFF] selection:text-[#6941F5] relative">
      
      {/* ── TOP SCROLL PROGRESS INDICATOR ────────────────────────────────── */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-[#6941F5] z-50 origin-left"
        style={{ scaleX }}
      />

      {/* STICKY NAVBAR */}
      <MarketingNavbar />

      {/* ── HERO SECTION ────────────────────────────────────────────────── */}
      <header className="relative isolate overflow-hidden pt-16 pb-12 border-b border-[#E9E2FF] bg-white">
        <HomeHeroBackdrop />
        <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F0ECFF] border border-[#E9E2FF] text-[#6941F5] text-xs font-mono font-bold uppercase tracking-widest">
            <Lock size={12} />
            <span>LEGAL</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 font-display">
            Privacy Policy
          </h1>

          <p className="text-base text-slate-600 font-normal max-w-2xl leading-relaxed">
            Your privacy matters. Learn how Hyrevix collects, uses, stores and protects your information.
          </p>

          <div className="pt-2 text-xs font-mono text-slate-400">
            Last Updated: <strong className="text-slate-700">November 2026</strong>
          </div>
        </div>
      </header>

      {/* ── MAIN CONTENT CONTAINER (READING WIDTH 800PX) ───────────────────── */}
      <main id="main-content" className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* DESKTOP STICKY TABLE OF CONTENTS (4 COLS) */}
        <aside className="hidden lg:block lg:col-span-4 sticky top-28 space-y-4 p-6 rounded-3xl bg-slate-50 border border-slate-200 text-xs font-mono">
          <h3 className="font-extrabold uppercase tracking-wider text-slate-900 text-sm border-b border-slate-200 pb-3 flex items-center gap-2">
            <FileText size={15} className="text-[#6941F5]" /> Table of Contents
          </h3>

          <nav className="space-y-1 max-h-[calc(100vh-220px)] overflow-y-auto pr-2">
            {PRIVACY_SECTIONS.map((sec) => {
              const active = activeSection === sec.id;
              return (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className={`block py-1.5 px-3 rounded-xl transition-colors no-underline text-xs ${
                    active
                      ? "bg-[#6941F5] text-white font-bold shadow-xs"
                      : "text-slate-600 hover:text-[#6941F5] hover:bg-slate-100"
                  }`}
                >
                  {sec.title}
                </a>
              );
            })}
          </nav>
        </aside>

        {/* READING CONTENT AREA (8 COLS, MAX 800PX READABILITY) */}
        <article className="lg:col-span-8 max-w-[800px] space-y-12 text-slate-700 text-base leading-relaxed font-normal">
          
          {/* SECTION 1 */}
          <section id="information-we-collect" className="space-y-4 pt-2 border-b border-slate-100 pb-10">
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight font-display">
              1. Information We Collect
            </h2>
            <p>
              Hyrevix (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) collects information that you provide directly to us when using our platform, creating an account, uploading a resume, or communicating with our team.
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-600">
              <li><strong>Account Credentials:</strong> Name, email address, profile picture, and authentication tokens provided via Firebase / Google OAuth.</li>
              <li><strong>Resume & Career Data:</strong> Uploaded PDF, DOCX, or text files, work history, skill competencies, target roles, and education history.</li>
              <li><strong>Usage Vitals:</strong> IP addresses, browser specifications, operating system details, page interaction events, and time spent on specific modules.</li>
            </ul>
          </section>

          {/* SECTION 2 */}
          <section id="how-we-use-your-data" className="space-y-4 border-b border-slate-100 pb-10">
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight font-display">
              2. How We Use Your Data
            </h2>
            <p>
              We process your data strictly to deliver, improve, and secure our career intelligence modules:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-600">
              <li>To execute 10-category ATS resume audits and generate quantified STAR bullet point rewrites.</li>
              <li>To forecast 5-year promotion trajectory roadmaps and rank live global job matches.</li>
              <li>To deliver tailored mock interview questions inside the Interview Arena.</li>
              <li>To send essential transactional notifications, security alerts, and system updates.</li>
            </ul>
          </section>

          {/* SECTION 3 */}
          <section id="resume-file-uploads" className="space-y-4 border-b border-slate-100 pb-10">
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight font-display">
              3. Resume & File Uploads
            </h2>
            <p>
              When you upload a resume or document to Hyrevix, the file is parsed in memory to extract text node metadata.
            </p>
            <p>
              Your uploaded resumes are never made public, sold to third-party recruiters, or included in public search indexes without your explicit opt-in consent.
            </p>
          </section>

          {/* SECTION 4 */}
          <section id="ai-processing" className="space-y-4 border-b border-slate-100 pb-10">
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight font-display">
              4. AI Processing & Neural Privacy
            </h2>
            <p>
              Hyrevix utilizes proprietary AI models and secure neural pipelines to analyze resume structures, score ATS compatibility, and synthesize interview scenarios.
            </p>
            <p>
              Text payloads transmitted to AI processing endpoints are encrypted in transit via TLS 1.3 and processed according to enterprise privacy standards. Data passed to AI engines is never retained to train public foundational LLM models.
            </p>
          </section>

          {/* SECTION 5 */}
          <section id="cookies" className="space-y-4 border-b border-slate-100 pb-10">
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight font-display">
              5. Cookies &amp; Local Storage
            </h2>
            <p>
              Hyrevix uses Strictly Necessary cookies (<code className="text-xs font-mono bg-slate-100 px-1.5 py-0.5 rounded">hirevix_session</code>, <code className="text-xs font-mono bg-slate-100 px-1.5 py-0.5 rounded">hv_admin_jwt</code>, <code className="text-xs font-mono bg-slate-100 px-1.5 py-0.5 rounded">hirevix_cookie_consent</code>, and NextAuth CSRF tokens) alongside workspace <code className="text-xs font-mono bg-slate-100 px-1.5 py-0.5 rounded">localStorage</code> to keep sessions secure and isolate resume workspace state.
            </p>
            <p>
              Optional Functional, Analytics, Performance, and Marketing cookies remain disabled by default until you explicitly grant consent via our Cookie Preference Center. You may review the exact cookie inventory in our{" "}
              <Link href="/cookies" className="text-[#8064D8] font-semibold underline">
                Cookie Policy
              </Link>{" "}
              or withdraw consent anytime.
            </p>
            <button
              type="button"
              onClick={openPreferences}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#8064D8] hover:bg-[#6C4EC7] text-white text-xs font-semibold cursor-pointer border-none transition-colors"
            >
              Manage Cookie Preferences
            </button>
          </section>

          {/* SECTION 6 */}
          <section id="third-party-services" className="space-y-4 border-b border-slate-100 pb-10">
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight font-display">
              6. Third-Party Services
            </h2>
            <p>
              We integrate with trusted infrastructure and billing providers to operate Hyrevix reliably:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-600">
              <li><strong>Firebase Authentication &amp; NextAuth:</strong> Secure user identity verification and OAuth sign-in.</li>
              <li><strong>Cashfree Checkout &amp; UPI Verification:</strong> Encrypted transaction execution and verification when upgrading plans.</li>
              <li><strong>AI Inference Providers:</strong> Configured LLM endpoints (Gemini, Groq, OpenAI, OpenRouter) used strictly on demand for resume parsing and career simulations.</li>
              <li><strong>Adzuna &amp; JSearch APIs:</strong> Live global job search listings.</li>
              <li><strong>Google Analytics 4 (Consent-Gated Only):</strong> Only loaded if configured by the operator and explicitly consented under Analytics Cookies.</li>
            </ul>
          </section>

          {/* SECTION 7 */}
          <section id="data-security" className="space-y-4 border-b border-slate-100 pb-10">
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight font-display">
              7. Data Security
            </h2>
            <p>
              We implement industry-standard administrative, physical, and technical safeguards to protect your personal information against unauthorized access, destruction, or disclosure.
            </p>
            <p>
              All traffic between your browser and Hyrevix servers is encrypted using HTTPS and TLS 1.3 encryption protocols.
            </p>
          </section>

          {/* SECTION 8 */}
          <section id="data-retention" className="space-y-4 border-b border-slate-100 pb-10">
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight font-display">
              8. Data Retention
            </h2>
            <p>
              We retain your personal data for as long as your account remains active or as needed to provide our services. You can delete your account or stored resume versions at any time via Profile Settings.
            </p>
          </section>

          {/* SECTION 9 */}
          <section id="user-rights" className="space-y-4 border-b border-slate-100 pb-10">
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight font-display">
              9. User Rights & Data Control
            </h2>
            <p>
              Regardless of your location, you hold full ownership of your data:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-600">
              <li>Right to withdraw or update optional cookie and telemetry consent at any time without impacting core access.</li>
              <li>Right to access, correct, or request erasure of your personal data under applicable frameworks including India DPDPA 2023 and GDPR.</li>
              <li>Right to export stored resume files and candidate workspace records in standard formats.</li>
            </ul>
          </section>

          {/* SECTION 10 */}
          <section id="childrens-privacy" className="space-y-4 border-b border-slate-100 pb-10">
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight font-display">
              10. Children&apos;s Privacy
            </h2>
            <p>
              Hyrevix is designed for working professionals and job seekers over the age of 16. We do not knowingly collect personal data from individuals under 16 years of age.
            </p>
          </section>

          {/* SECTION 11 */}
          <section id="international-users" className="space-y-4 border-b border-slate-100 pb-10">
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight font-display">
              11. International Data Transfers
            </h2>
            <p>
              If you access Hyrevix outside the United States, your information may be transferred to and processed in servers located in the US and global cloud regions in compliance with GDPR and CCPA frameworks.
            </p>
          </section>

          {/* SECTION 12 */}
          <section id="changes-to-policy" className="space-y-4 border-b border-slate-100 pb-10">
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight font-display">
              12. Changes to This Policy
            </h2>
            <p>
              We may update this Privacy Policy periodically to reflect new AI features or regulatory changes. We will notify registered users via email or site banners when material revisions occur.
            </p>
          </section>

          {/* SECTION 13 */}
          <section id="contact-us" className="space-y-6 pt-4">
            <div className="p-8 rounded-3xl bg-[#17143F] text-white space-y-4 shadow-xl border border-[#E9E2FF]/20">
              <h2 className="text-2xl font-black tracking-tight font-display">
                13. Contact Us & Data Requests
              </h2>
              <p className="text-xs font-mono text-slate-300">
                Questions about this Privacy Policy or need to submit a data erasure request?
              </p>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-2">
                <div className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-black/30 border border-white/15 font-mono text-sm font-bold text-white">
                  <Mail size={16} className="text-[#F0ECFF]" />
                  <span>hirevix@proton.me</span>
                </div>

                <button
                  onClick={handleCopyEmail}
                  className="px-5 py-3 rounded-2xl font-bold text-xs bg-[#6941F5] hover:bg-[#5427D9] text-white border-none shadow-md cursor-pointer flex items-center gap-2 transition-all"
                >
                  {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copiedEmail ? "Email Copied!" : "Copy Email Address"}</span>
                </button>
              </div>
            </div>
          </section>

        </article>
      </main>

      {/* ── FLOATING BACK TO TOP BUTTON ─────────────────────────────────── */}
      {showBackToTop && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-40 p-3.5 rounded-full bg-[#17143F] text-white shadow-2xl hover:bg-[#6941F5] transition-colors border border-[#E9E2FF]/30 cursor-pointer"
          title="Back to Top"
        >
          <ArrowUp size={18} />
        </motion.button>
      )}

      {/* CANONICAL GLOBAL FOOTER */}
      <HirevixFooter />
    </div>
  );
}
