"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  ShieldCheck, ArrowUp, Copy, Check, Mail, Lock, FileText, Scale, ChevronRight
} from "lucide-react";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import { HirevixFooter } from "@/src/components/layout/HirevixFooter";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";

const TERMS_SECTIONS = [
  { id: "acceptance-of-terms", title: "1. Acceptance of Terms" },
  { id: "eligibility", title: "2. Eligibility" },
  { id: "user-accounts", title: "3. User Accounts & Registration" },
  { id: "resume-builder-ai-services", title: "4. Resume Builder & AI Services" },
  { id: "ai-disclaimer", title: "5. AI-Generated Content Disclaimer" },
  { id: "user-responsibilities", title: "6. User Responsibilities" },
  { id: "prohibited-activities", title: "7. Prohibited Activities" },
  { id: "subscription-payments", title: "8. Subscription & Payments" },
  { id: "cancellation-refunds", title: "9. Cancellation & Refunds" },
  { id: "intellectual-property", title: "10. Intellectual Property Rights" },
  { id: "third-party-services", title: "11. Third-Party Services" },
  { id: "privacy", title: "12. Privacy & Data Handling" },
  { id: "service-availability", title: "13. Service Availability & SLA" },
  { id: "limitation-of-liability", title: "14. Limitation of Liability" },
  { id: "indemnification", title: "15. Indemnification" },
  { id: "termination", title: "16. Account Termination" },
  { id: "changes-to-terms", title: "17. Changes to These Terms" },
  { id: "governing-law", title: "18. Governing Law & Dispute Resolution" },
  { id: "contact-information", title: "19. Contact Information" },
];

export default function TermsOfServicePage() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activeSection, setActiveSection] = useState("acceptance-of-terms");
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Scroll Progress Bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);

      // Intersection tracking for TOC
      const sections = TERMS_SECTIONS.map((s) => document.getElementById(s.id));
      const scrollPos = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const sec = sections[i];
        if (sec && sec.offsetTop <= scrollPos) {
          setActiveSection(TERMS_SECTIONS[i].id);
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
            <Scale size={12} />
            <span>LEGAL</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 font-display">
            Terms of Service
          </h1>

          <p className="text-base text-slate-600 font-normal max-w-2xl leading-relaxed">
            Please read these Terms of Service carefully before using Hyrevix. By accessing or using our platform, you agree to these terms.
          </p>

          <div className="pt-2 text-xs font-mono text-slate-400">
            Last Updated: <strong className="text-slate-700">July 2026</strong>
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
            {TERMS_SECTIONS.map((sec) => {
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
          <section id="acceptance-of-terms" className="space-y-4 pt-2 border-b border-slate-100 pb-10">
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight font-display">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing, browsing, or creating an account on Hyrevix (&quot;Platform&quot; or &quot;Services&quot;), you acknowledge that you have read, understood, and agree to be bound by these Terms of Service (&quot;Terms&quot;).
            </p>
            <p>
              If you do not agree with any part of these Terms, you must discontinue using Hyrevix immediately.
            </p>
          </section>

          {/* SECTION 2 */}
          <section id="eligibility" className="space-y-4 border-b border-slate-100 pb-10">
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight font-display">
              2. Eligibility
            </h2>
            <p>
              You must be at least 16 years of age to use Hyrevix. By registering an account, you represent and warrant that you possess the legal authority to enter into these Terms and meet all eligibility requirements.
            </p>
          </section>

          {/* SECTION 3 */}
          <section id="user-accounts" className="space-y-4 border-b border-slate-100 pb-10">
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight font-display">
              3. User Accounts & Security
            </h2>
            <p>
              When registering an account via Firebase or Google OAuth, you are responsible for maintaining the confidentiality of your login credentials and for all activities conducted under your account.
            </p>
            <p>
              You agree to notify us immediately at `hirevix@proton.me` if you suspect any unauthorized access to your account.
            </p>
          </section>

          {/* SECTION 4 */}
          <section id="resume-builder-ai-services" className="space-y-4 border-b border-slate-100 pb-10">
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight font-display">
              4. Resume Builder & AI Services
            </h2>
            <p>
              Hyrevix provides automated ATS resume audits, STAR bullet point rewrites, 5-year promotion trajectory roadmaps, and mock interview simulations powered by artificial intelligence models.
            </p>
            <p>
              While our AI models strive for high precision, Hyrevix does not guarantee job placement, interview callbacks, or employment offers as hiring decisions rest entirely with external recruiters.
            </p>
          </section>

          {/* SECTION 5 */}
          <section id="ai-disclaimer" className="space-y-4 border-b border-slate-100 pb-10">
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight font-display">
              5. AI-Generated Content Disclaimer
            </h2>
            <p>
              AI-generated content (including bullet rewrites, interview questions, and career projections) is provided for informational and assistance purposes.
            </p>
            <p>
              Users are responsible for reviewing, verifying, and confirming the accuracy of all technical skills, job titles, and experience metrics before submitting resumes to employers.
            </p>
          </section>

          {/* SECTION 6 */}
          <section id="user-responsibilities" className="space-y-4 border-b border-slate-100 pb-10">
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight font-display">
              6. User Responsibilities
            </h2>
            <p>
              You agree to provide true, accurate, and current information when creating resumes and using our platform. You retain full ownership of the text and documents you upload to Hyrevix.
            </p>
          </section>

          {/* SECTION 7 */}
          <section id="prohibited-activities" className="space-y-4 border-b border-slate-100 pb-10">
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight font-display">
              7. Prohibited Activities
            </h2>
            <p>
              You agree not to engage in any of the following prohibited behaviors:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-600">
              <li>Reverse engineering, scraping, or automated mining of Hyrevix proprietary code or AI outputs.</li>
              <li>Uploading malicious files, viruses, or code designed to disrupt platform infrastructure.</li>
              <li>Falsifying identity, credentials, or submitting fraudulent resume documents.</li>
              <li>Reselling or commercializing access to Hyrevix AI services without written authorization.</li>
            </ul>
          </section>

          {/* SECTION 8 */}
          <section id="subscription-payments" className="space-y-4 border-b border-slate-100 pb-10">
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight font-display">
              8. Subscriptions & Payment Terms
            </h2>
            <p>
              Hyrevix offers free tier access alongside premium tier subscriptions. Payments are billed in advance on a recurring monthly or annual basis via Stripe.
            </p>
          </section>

          {/* SECTION 9 */}
          <section id="cancellation-refunds" className="space-y-4 border-b border-slate-100 pb-10">
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight font-display">
              9. Cancellation & Refunds
            </h2>
            <p>
              You may cancel your subscription at any time via your Profile Account Settings. Access will continue until the end of your paid billing cycle.
            </p>
          </section>

          {/* SECTION 10 */}
          <section id="intellectual-property" className="space-y-4 border-b border-slate-100 pb-10">
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight font-display">
              10. Intellectual Property Rights
            </h2>
            <p>
              The Hyrevix name, logo, software code, UI designs, ATS algorithms, and visual branding are the exclusive property of Hyrevix AI.
            </p>
          </section>

          {/* SECTION 11 */}
          <section id="third-party-services" className="space-y-4 border-b border-slate-100 pb-10">
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight font-display">
              11. Third-Party Services
            </h2>
            <p>
              Our platform links to external job search APIs (Adzuna, JSearch) and learning resources (YouTube, freeCodeCamp). Hyrevix is not responsible for third-party site practices or content.
            </p>
          </section>

          {/* SECTION 12 */}
          <section id="privacy" className="space-y-4 border-b border-slate-100 pb-10">
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight font-display">
              12. Privacy & Data Handling
            </h2>
            <p>
              Your use of Hyrevix is governed by our dedicated <Link href="/privacy" className="text-[#6941F5] font-bold hover:underline">Privacy Policy</Link>, which details how we collect, store, and process user data.
            </p>
          </section>

          {/* SECTION 13 */}
          <section id="service-availability" className="space-y-4 border-b border-slate-100 pb-10">
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight font-display">
              13. Service Availability & Uptime
            </h2>
            <p>
              We strive to maintain 99.9% platform availability. However, Hyrevix is provided on an &quot;AS IS&quot; and &quot;AS AVAILABLE&quot; basis without warranties of uninterrupted service.
            </p>
          </section>

          {/* SECTION 14 */}
          <section id="limitation-of-liability" className="space-y-4 border-b border-slate-100 pb-10">
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight font-display">
              14. Limitation of Liability
            </h2>
            <p>
              To the maximum extent permitted by law, Hyrevix AI shall not be liable for any indirect, incidental, special, or consequential damages resulting from your use of the platform.
            </p>
          </section>

          {/* SECTION 15 */}
          <section id="indemnification" className="space-y-4 border-b border-slate-100 pb-10">
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight font-display">
              15. Indemnification
            </h2>
            <p>
              You agree to defend, indemnify, and hold harmless Hyrevix AI from any claims, liabilities, or expenses arising from your violation of these Terms or misuse of the platform.
            </p>
          </section>

          {/* SECTION 16 */}
          <section id="termination" className="space-y-4 border-b border-slate-100 pb-10">
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight font-display">
              16. Account Termination
            </h2>
            <p>
              We reserve the right to suspend or terminate account access if a user violates these Terms or engages in fraudulent activity.
            </p>
          </section>

          {/* SECTION 17 */}
          <section id="changes-to-terms" className="space-y-4 border-b border-slate-100 pb-10">
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight font-display">
              17. Changes to These Terms
            </h2>
            <p>
              We may update these Terms from time to time. Continued use of Hyrevix following revisions constitutes acceptance of the updated Terms.
            </p>
          </section>

          {/* SECTION 18 */}
          <section id="governing-law" className="space-y-4 border-b border-slate-100 pb-10">
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight font-display">
              18. Governing Law & Dispute Resolution
            </h2>
            <p>
              These Terms shall be governed by and construed in accordance with the laws of the jurisdiction in which Hyrevix AI operates, without regard to conflict of law principles.
            </p>
          </section>

          {/* SECTION 19 */}
          <section id="contact-information" className="space-y-6 pt-4">
            <div className="p-8 rounded-3xl bg-[#17143F] text-white space-y-4 shadow-xl border border-[#E9E2FF]/20">
              <h2 className="text-2xl font-black tracking-tight font-display">
                19. Contact Information & Legal Inquiries
              </h2>
              <p className="text-xs font-mono text-slate-300">
                Questions about these Terms of Service?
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
