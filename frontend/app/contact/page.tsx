"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Mail,
  MessageSquare,
  Send,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  HelpCircle,
  Copy,
  Check,
  Building2,
  Zap,
  CreditCard,
  ChevronDown,
  ArrowRight,
  ExternalLink,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { HirevixPublicNavbar } from "@/src/components/layout/HirevixPublicNavbar";
import { HirevixFooter } from "@/src/components/layout/HirevixFooter";

// ── EXACT FOUR VERIFIED CONTACT CATEGORIES ──
export type ContactCategory = "GENERAL" | "TECHNICAL" | "BILLING" | "ENTERPRISE";

interface CategoryMeta {
  id: ContactCategory;
  name: string;
  tagline: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

const CONTACT_CATEGORIES: CategoryMeta[] = [
  {
    id: "GENERAL",
    name: "General Enquiries",
    tagline: "Platform & Roadmap",
    description: "Questions about Hirevix capabilities, career intelligence features, and general feedback.",
    icon: HelpCircle,
  },
  {
    id: "TECHNICAL",
    name: "Technical Support",
    tagline: "Troubleshooting & Bugs",
    description: "Assistance with Resume Studio, 28-point ATS scanner, login issues, or unexpected errors.",
    icon: Zap,
  },
  {
    id: "BILLING",
    name: "Billing & Payments",
    tagline: "Pro Plans & UPI / QR",
    description: "Inquiries regarding Pro subscriptions, QR payment verification, UTR updates, or invoice receipts.",
    icon: CreditCard,
  },
  {
    id: "ENTERPRISE",
    name: "Business & Enterprise",
    tagline: "Colleges & Companies",
    description: "Institutional partnerships for university cohorts, training institutes, and employer talent pipelines.",
    icon: Building2,
  },
];

// ── 7 VERIFIED PRODUCT FAQS WITH ACTUAL PLATFORM ROUTE LINKS ──
interface FAQItem {
  id: string;
  question: string;
  answer: React.ReactNode;
}

const VERIFIED_FAQS: FAQItem[] = [
  {
    id: "faq-1",
    question: "How do I access or edit my saved resumes?",
    answer: (
      <span>
        You can access all your saved resumes, draft versions, and templates directly in the{" "}
        <Link href="/resume/builder" className="text-violet-600 font-medium hover:underline">
          Hirevix Resume Studio
        </Link>
        . All changes are automatically persisted to your account workspace in real-time.
      </span>
    ),
  },
  {
    id: "faq-2",
    question: "How does the ATS resume scanner evaluate my resume?",
    answer: (
      <span>
        The scanner parses your PDF or DOCX file using deterministic 28-point criteria covering parseability,
        quantifiable impact metrics, STAR bullet formatting, and keyword density. You can run a scan anytime at{" "}
        <Link href="/resume/analyzer" className="text-violet-600 font-medium hover:underline">
          ATS Scanner &amp; Diagnostics
        </Link>
        .
      </span>
    ),
  },
  {
    id: "faq-3",
    question: "How do QR code / UPI manual payments work?",
    answer: (
      <span>
        When upgrading to Pro via UPI/QR on the{" "}
        <Link href="/pricing" className="text-violet-600 font-medium hover:underline">
          Pricing Page
        </Link>
        , scan the official Hirevix UPI QR code, complete the transaction in any UPI app, and submit your 12-digit UTR
        reference. Our Finance Admin verifies the submission in the ledger, and your Pro benefits activate
        immediately. You can monitor verification status anytime in{" "}
        <Link href="/billing" className="text-violet-600 font-medium hover:underline">
          Billing &amp; Subscriptions
        </Link>
        .
      </span>
    ),
  },
  {
    id: "faq-4",
    question: "Can universities, colleges, or training institutes get cohort access?",
    answer: (
      <span>
        Yes! Hirevix offers institutional cohorts with student batch onboarding, placement officer analytics, and
        curriculum-aligned career roadmaps. Select the <strong>Business &amp; Enterprise</strong> category in the form
        above or email us directly at{" "}
        <a href="mailto:hirevix@proton.me" className="text-violet-600 font-medium hover:underline">
          hirevix@proton.me
        </a>{" "}
        with your institution name.
      </span>
    ),
  },
  {
    id: "faq-5",
    question: "What should I do if I didn't receive my login verification code or email?",
    answer: (
      <span>
        First, check your email spam or promotions folder for messages from Hirevix. If it hasn't arrived within 2
        minutes, return to the{" "}
        <Link href="/auth/login" className="text-violet-600 font-medium hover:underline">
          Authentication Portal
        </Link>{" "}
        and click &ldquo;Resend OTP&rdquo;. If you are still experiencing issues, submit a <strong>Technical Support</strong>{" "}
        inquiry with your registered email.
      </span>
    ),
  },
  {
    id: "faq-6",
    question: "Can I tailor my resume for multiple specific job descriptions?",
    answer: (
      <span>
        Yes. With the{" "}
        <Link href="/resume/tailor" className="text-violet-600 font-medium hover:underline">
          Job Tailoring Studio
        </Link>
        , you can paste any target job description. The engine cross-references required skills against your career DNA
        and crafts targeted bullet points tailored to the specific position.
      </span>
    ),
  },
  {
    id: "faq-7",
    question: "Where can I track my submitted job applications and interview rounds?",
    answer: (
      <span>
        Visit your centralized{" "}
        <Link href="/dashboard" className="text-violet-600 font-medium hover:underline">
          Career Dashboard
        </Link>{" "}
        to view your active application kanban, STAR question bank progress, interview readiness scores, and daily next
        best actions.
      </span>
    ),
  },
];

export default function ContactPage() {
  // Form State
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState<ContactCategory>("GENERAL");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [attachmentUrl, setAttachmentUrl] = useState("");
  const [consent, setConsent] = useState(true);

  // Anti-bot Honeypots
  const [honeypot, setHoneypot] = useState("");
  const [website, setWebsite] = useState("");

  // Submission State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<{
    reference_id: string;
    full_name: string;
    email: string;
    category: string;
    subject: string;
  } | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // FAQ Accordion State
  const [expandedFaq, setExpandedFaq] = useState<string | null>("faq-1");

  // Prefill authenticated user if available
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
    if (typeof document !== "undefined") {
      document.body.setAttribute("data-contact-ready", "true");
    }
    try {
      const stored = localStorage.getItem("hirevix_user") || localStorage.getItem("user");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed.name && !fullName) setFullName(parsed.name);
        if (parsed.email && !email) setEmail(parsed.email);
      }
    } catch {
      // Ignore if not logged in
    }
  }, []);

  const handleCategorySelect = (catId: ContactCategory) => {
    setCategory(catId);
    setErrorMessage(null);
  };

  const handleCopyReference = () => {
    if (submittedRef) {
      navigator.clipboard.writeText(submittedRef);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    // Validation
    if (!fullName.trim() || fullName.trim().length < 2) {
      setErrorMessage("Please enter your full name (minimum 2 characters).");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailRegex.test(email.trim())) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    if (!subject.trim() || subject.trim().length < 3) {
      setErrorMessage("Please enter a subject (minimum 3 characters).");
      return;
    }

    if (!message.trim() || message.trim().length < 10) {
      setErrorMessage("Please provide a detailed message (minimum 10 characters).");
      return;
    }

    if (!consent) {
      setErrorMessage("Please accept the privacy policy to submit your inquiry.");
      return;
    }

    setIsSubmitting(true);

    try {
      // Submit through Next.js API route which forwards to FastAPI backend & Resend
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          category,
          subject: subject.trim(),
          message: message.trim(),
          attachmentUrl: attachmentUrl.trim() || null,
          honeypot: honeypot || null,
          website: website || null,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || data.detail || "Failed to submit inquiry. Please try again.");
      }

      setSubmittedRef(data.reference_id);
      setSubmittedData({
        reference_id: data.reference_id,
        full_name: fullName.trim(),
        email: email.trim(),
        category,
        subject: subject.trim(),
      });
    } catch (err: any) {
      setErrorMessage(err.message || "An unexpected network error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetForm = () => {
    setSubmittedRef(null);
    setSubmittedData(null);
    setSubject("");
    setMessage("");
    setAttachmentUrl("");
    setErrorMessage(null);
  };

  const scrollToForm = () => {
    const el = document.getElementById("contact-form-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8FF] text-[#120D2B] flex flex-col font-sans selection:bg-[#6941F5]/15 selection:text-[#120D2B]">
      {/* Global Public Navbar */}
      <HirevixPublicNavbar />

      <main className="flex-1" data-hydrated={isHydrated}>
        {/* ── 1. HERO SECTION ── */}
        <section className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-20 border-b border-[#E9E2FF]/80 bg-linear-to-b from-white via-[#FAF8FF] to-[#FAF8FF]">
          {/* Subtle glow accents */}
          <div
            className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#6941F5]/5 blur-[120px] pointer-events-none rounded-full"
            aria-hidden="true"
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E9E2FF] shadow-xs mb-6">
              <span className="w-2 h-2 rounded-full bg-[#6941F5] animate-pulse" />
              <span className="text-xs font-semibold text-[#6941F5] tracking-wide uppercase">
                Hirevix Contact &amp; Support Desk
              </span>
            </div>

            {/* Primary Heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#120D2B] max-w-4xl mx-auto leading-[1.15]">
              We&apos;re Here to Help You{" "}
              <span className="text-[#6941F5] relative inline-block">
                Move Forward
                <svg
                  className="absolute -bottom-1.5 left-0 w-full h-2 text-[#6941F5]/30 pointer-events-none"
                  viewBox="0 0 100 8"
                  preserveAspectRatio="none"
                >
                  <path d="M0 5 Q 50 0, 100 5" stroke="currentColor" strokeWidth="3" fill="none" />
                </svg>
              </span>
              .
            </h1>

            {/* Subheading */}
            <p className="mt-6 text-base sm:text-lg text-[#4B5563] max-w-2xl mx-auto leading-relaxed">
              Have a question about the AI Career Operating System, need assistance with your resume or ATS scan, or
              exploring institutional access for your university? Our team is dedicated to supporting your journey.
            </p>
          </div>
        </section>

        {/* ── 2. FOUR VERIFIED CONTACT CATEGORIES ── */}
        <section className="py-12 bg-white border-b border-[#E9E2FF]/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6941F5]">Inquiry Topics</span>
              <h2 className="text-xl sm:text-2xl font-bold text-[#120D2B] mt-1">Select an Inquiry Category</h2>
              <p className="text-xs sm:text-sm text-[#6B7280] mt-1">
                Choose the category that best matches your request for direct routing.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {CONTACT_CATEGORIES.map((cat) => {
                const IconComponent = cat.icon;
                const isSelected = category === cat.id;

                return (
                  <button
                    key={cat.id}
                    type="button"
                    data-category={cat.id}
                    onClick={() => handleCategorySelect(cat.id)}
                    className={`relative p-5 rounded-2xl text-left transition-all cursor-pointer border ${
                      isSelected
                        ? "bg-[#FAF8FF] border-[#6941F5] shadow-md shadow-[#6941F5]/10 ring-2 ring-[#6941F5]/20"
                        : "bg-white border-[#E9E2FF] hover:border-[#6941F5]/40 hover:bg-[#FAF8FF]/50 shadow-xs"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                          isSelected ? "bg-[#6941F5] text-white" : "bg-[#FAF8FF] text-[#6941F5] border border-[#E9E2FF]"
                        }`}
                      >
                        <IconComponent className="w-5 h-5" />
                      </div>
                      {isSelected && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#6941F5] bg-white px-2 py-0.5 rounded-full border border-[#E9E2FF]">
                          <Check className="w-3 h-3" /> Selected
                        </span>
                      )}
                    </div>
                    <div className="text-xs font-semibold text-[#6941F5] uppercase tracking-wider">{cat.tagline}</div>
                    <div className="text-base font-bold text-[#120D2B] mt-0.5">{cat.name}</div>
                    <p className="text-xs text-[#6B7280] mt-1.5 leading-relaxed">{cat.description}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── 3. MAIN CONTACT WORKSPACE (FORM + VERIFIED DETAILS) ── */}
        <section id="contact-form-section" className="py-14 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* LEFT COLUMN: THE CONTACT FORM (7 COLS) */}
              <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-[#E9E2FF] shadow-xl shadow-[#120D2B]/5">
                {submittedRef && submittedData ? (
                  /* ── SUBMISSION SUCCESS STATE ── */
                  <div className="py-6 text-center">
                    <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto mb-6 shadow-xs">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>

                    <h3 className="text-2xl font-bold text-[#120D2B]">Your Inquiry Has Been Received</h3>
                    <p className="text-sm text-[#4B5563] mt-2 max-w-md mx-auto leading-relaxed">
                      Thank you for contacting Hirevix. Your message has been safely logged in our central database.
                    </p>

                    {/* Reference ID Card */}
                    <div className="mt-6 p-5 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] max-w-md mx-auto text-left">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#6941F5]">
                        Unique Reference ID
                      </div>
                      <div className="flex items-center justify-between mt-1">
                        <span
                          data-testid="contact-reference-id"
                          className="font-mono text-lg font-bold text-[#120D2B] tracking-wide"
                        >
                          {submittedRef}
                        </span>
                        <button
                          type="button"
                          onClick={handleCopyReference}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#E9E2FF] hover:border-[#6941F5] text-xs font-semibold text-[#120D2B] transition-colors cursor-pointer"
                        >
                          {copied ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-600" />
                              <span className="text-emerald-600">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5 text-[#6941F5]" />
                              <span>Copy ID</span>
                            </>
                          )}
                        </button>
                      </div>

                      {/* Summary Table */}
                      <div className="mt-4 pt-3 border-t border-[#E9E2FF] space-y-1.5 text-xs text-[#4B5563]">
                        <div className="flex justify-between">
                          <span className="text-[#6B7280]">Full Name:</span>
                          <span className="font-semibold text-[#120D2B]">{submittedData.full_name}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#6B7280]">Email:</span>
                          <span className="font-semibold text-[#120D2B]">{submittedData.email}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#6B7280]">Category:</span>
                          <span className="font-semibold text-[#6941F5]">{submittedData.category}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#6B7280]">Status:</span>
                          <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Received (Queued for Review)
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 text-xs text-[#6B7280] max-w-sm mx-auto leading-relaxed">
                      A confirmation email has been dispatched to <strong>{submittedData.email}</strong>. Our team
                      reviews all inquiries systematically in order of submission.
                    </div>

                    {/* Actions */}
                    <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={handleResetForm}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-[#E9E2FF] hover:border-[#6941F5] text-xs font-semibold text-[#120D2B] transition-colors cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5 text-[#6941F5]" />
                        <span>Submit Another Inquiry</span>
                      </button>
                      <Link
                        href="/dashboard"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#6941F5] hover:bg-[#5833D6] text-white text-xs font-semibold transition-colors shadow-xs"
                      >
                        <span>Return to Dashboard</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                ) : (
                  /* ── ACTIVE INPUT FORM ── */
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    <div>
                      <h3 className="text-xl font-bold text-[#120D2B]">Send Us a Message</h3>
                      <p className="text-xs text-[#6B7280] mt-1">
                        Fill out the details below. Authenticated candidates will have their account profile
                        automatically linked.
                      </p>
                    </div>

                    {/* Error Alert */}
                    {errorMessage && (
                      <div
                        role="alert"
                        className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-start gap-2.5"
                      >
                        <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-semibold">Submission Note:</span> {errorMessage}
                        </div>
                      </div>
                    )}

                    {/* Anti-Bot Honeypot (Visually Hidden) */}
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="website-hp">Website URL</label>
                      <input
                        id="website-hp"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                      />
                      <label htmlFor="honeypot-hp">Phone Extension</label>
                      <input
                        id="honeypot-hp"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                      />
                    </div>

                    {/* Two-Column Grid for Name & Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Full Name */}
                      <div>
                        <label htmlFor="fullName" className="block text-xs font-semibold text-[#120D2B] mb-1.5">
                          Full Name <span className="text-[#6941F5]">*</span>
                        </label>
                        <input
                          id="fullName"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => {
                            setFullName(e.target.value);
                            if (errorMessage) setErrorMessage(null);
                          }}
                          placeholder="e.g. Maya Chen"
                          className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6941F5]/30 focus:border-[#6941F5] transition-all text-[#120D2B] placeholder-[#9CA3AF]"
                        />
                      </div>

                      {/* Email Address */}
                      <div>
                        <label htmlFor="email" className="block text-xs font-semibold text-[#120D2B] mb-1.5">
                          Email Address <span className="text-[#6941F5]">*</span>
                        </label>
                        <input
                          id="email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (errorMessage) setErrorMessage(null);
                          }}
                          placeholder="e.g. maya@example.com"
                          className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6941F5]/30 focus:border-[#6941F5] transition-all text-[#120D2B] placeholder-[#9CA3AF]"
                        />
                      </div>
                    </div>

                    {/* Category Selector */}
                    <div>
                      <label htmlFor="category" className="block text-xs font-semibold text-[#120D2B] mb-1.5">
                        Inquiry Category <span className="text-[#6941F5]">*</span>
                      </label>
                      <select
                        id="category"
                        value={category}
                        onChange={(e) => handleCategorySelect(e.target.value as ContactCategory)}
                        className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6941F5]/30 focus:border-[#6941F5] transition-all text-[#120D2B]"
                      >
                        <option value="GENERAL">General Enquiries (Platform &amp; Roadmap)</option>
                        <option value="TECHNICAL">Technical Support (Troubleshooting &amp; Bugs)</option>
                        <option value="BILLING">Billing &amp; Payments (Pro Plans &amp; UPI / QR)</option>
                        <option value="ENTERPRISE">Business &amp; Enterprise (Colleges &amp; Companies)</option>
                      </select>
                    </div>

                    {/* Subject */}
                    <div>
                      <label htmlFor="subject" className="block text-xs font-semibold text-[#120D2B] mb-1.5">
                        Subject <span className="text-[#6941F5]">*</span>
                      </label>
                      <input
                        id="subject"
                        type="text"
                        required
                        value={subject}
                        onChange={(e) => {
                          setSubject(e.target.value);
                          if (errorMessage) setErrorMessage(null);
                        }}
                        placeholder="e.g. Clarification on ATS scanner formatting"
                        className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6941F5]/30 focus:border-[#6941F5] transition-all text-[#120D2B] placeholder-[#9CA3AF]"
                      />
                    </div>

                    {/* Detailed Message */}
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label htmlFor="message" className="text-xs font-semibold text-[#120D2B]">
                          Detailed Message <span className="text-[#6941F5]">*</span>
                        </label>
                        <span className="text-[11px] text-[#9CA3AF]">
                          {message.length} / 5000 chars
                        </span>
                      </div>
                      <textarea
                        id="message"
                        required
                        rows={5}
                        value={message}
                        onChange={(e) => {
                          setMessage(e.target.value);
                          if (errorMessage) setErrorMessage(null);
                        }}
                        placeholder="Please describe your question or issue in detail. If reporting a bug, describe the steps taken..."
                        className="w-full px-4 py-3 text-xs sm:text-sm rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6941F5]/30 focus:border-[#6941F5] transition-all text-[#120D2B] placeholder-[#9CA3AF] leading-relaxed resize-y"
                      />
                    </div>

                    {/* Attachment Link (Optional) */}
                    <div>
                      <label htmlFor="attachmentUrl" className="block text-xs font-semibold text-[#120D2B] mb-1.5">
                        Optional Attachment Link (Google Drive, Dropbox, Loom, or Image URL)
                      </label>
                      <input
                        id="attachmentUrl"
                        type="url"
                        value={attachmentUrl}
                        onChange={(e) => setAttachmentUrl(e.target.value)}
                        placeholder="https://drive.google.com/..."
                        className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6941F5]/30 focus:border-[#6941F5] transition-all text-[#120D2B] placeholder-[#9CA3AF]"
                      />
                      <p className="text-[11px] text-[#6B7280] mt-1">
                        Helpful for screenshots, error logs, or sample resumes. Ensure sharing permissions are public.
                      </p>
                    </div>

                    {/* Privacy & Terms Consent */}
                    <div className="flex items-start gap-2.5 pt-1">
                      <input
                        id="consent"
                        type="checkbox"
                        checked={consent}
                        onChange={(e) => setConsent(e.target.checked)}
                        className="mt-0.5 rounded border-[#E9E2FF] text-[#6941F5] focus:ring-[#6941F5] cursor-pointer"
                      />
                      <label htmlFor="consent" className="text-xs text-[#4B5563] leading-relaxed cursor-pointer">
                        I agree to Hirevix&apos;s{" "}
                        <Link href="/privacy" className="text-[#6941F5] hover:underline">
                          Privacy Policy
                        </Link>{" "}
                        and consent to receiving a support email reply regarding this inquiry.
                      </label>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="button"
                      onClick={handleSubmit}
                      data-testid="contact-submit-btn"
                      disabled={isSubmitting}
                      className="w-full py-3.5 px-6 rounded-xl bg-[#6941F5] hover:bg-[#5833D6] disabled:bg-[#6941F5]/60 text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all shadow-md shadow-[#6941F5]/20 cursor-pointer active:scale-[0.99]"
                    >
                      {isSubmitting ? (
                        <>
                          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>Submitting Inquiry...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>

              {/* RIGHT COLUMN: VERIFIED CONTACT DETAILS & GUARANTEES (5 COLS) */}
              <div className="lg:col-span-5 space-y-6">
                {/* Verified Support Details Card */}
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E9E2FF] shadow-sm">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#6941F5]">
                    Official Channels
                  </span>
                  <h3 className="text-lg font-bold text-[#120D2B] mt-1">Verified Contact Details</h3>
                  <p className="text-xs text-[#6B7280] mt-1 leading-relaxed">
                    All inquiries are recorded in our audit trail and monitored directly by our platform operations.
                  </p>

                  <div className="mt-6 space-y-4">
                    {/* Support Email */}
                    <div className="p-4 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-white border border-[#E9E2FF] text-[#6941F5] flex items-center justify-center shrink-0 shadow-xs">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-[11px] font-semibold text-[#6B7280]">Official Support Inbox</div>
                        <a
                          href="mailto:hirevix@proton.me"
                          className="text-sm font-bold text-[#120D2B] hover:text-[#6941F5] transition-colors truncate block"
                        >
                          hirevix@proton.me
                        </a>
                        <div className="text-[11px] text-[#6B7280] mt-0.5">Direct encrypted mailbox</div>
                      </div>
                    </div>

                    {/* Platform Domain */}
                    <div className="p-4 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-white border border-[#E9E2FF] text-[#6941F5] flex items-center justify-center shrink-0 shadow-xs">
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-[11px] font-semibold text-[#6B7280]">Web Platform</div>
                        <div className="text-sm font-bold text-[#120D2B]">hirevix.ai</div>
                        <div className="text-[11px] text-[#6B7280] mt-0.5">24/7 AI-Powered Career Operating System</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Instant Self-Serve Shortcuts */}
                <div className="bg-[#FAF8FF] rounded-3xl p-6 sm:p-8 border border-[#E9E2FF]">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#6941F5]">
                    <Sparkles className="w-4 h-4" />
                    <span>Quick Solutions</span>
                  </div>
                  <h4 className="text-base font-bold text-[#120D2B] mt-1">Looking for Instant Answers?</h4>
                  <p className="text-xs text-[#6B7280] mt-1 leading-relaxed">
                    Save time by checking these frequently requested platform features:
                  </p>

                  <div className="mt-4 space-y-2">
                    <Link
                      href="/resume/builder"
                      className="p-3 rounded-xl bg-white border border-[#E9E2FF] hover:border-[#6941F5] flex items-center justify-between text-xs font-semibold text-[#120D2B] hover:text-[#6941F5] transition-all shadow-xs group"
                    >
                      <span>Resume Studio &amp; Editor</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#9CA3AF] group-hover:text-[#6941F5] group-hover:translate-x-0.5 transition-all" />
                    </Link>

                    <Link
                      href="/resume/analyzer"
                      className="p-3 rounded-xl bg-white border border-[#E9E2FF] hover:border-[#6941F5] flex items-center justify-between text-xs font-semibold text-[#120D2B] hover:text-[#6941F5] transition-all shadow-xs group"
                    >
                      <span>28-Point ATS Resume Scanner</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#9CA3AF] group-hover:text-[#6941F5] group-hover:translate-x-0.5 transition-all" />
                    </Link>

                    <Link
                      href="/pricing"
                      className="p-3 rounded-xl bg-white border border-[#E9E2FF] hover:border-[#6941F5] flex items-center justify-between text-xs font-semibold text-[#120D2B] hover:text-[#6941F5] transition-all shadow-xs group"
                    >
                      <span>Pro Subscription &amp; QR Pricing</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#9CA3AF] group-hover:text-[#6941F5] group-hover:translate-x-0.5 transition-all" />
                    </Link>

                    <Link
                      href="/billing"
                      className="p-3 rounded-xl bg-white border border-[#E9E2FF] hover:border-[#6941F5] flex items-center justify-between text-xs font-semibold text-[#120D2B] hover:text-[#6941F5] transition-all shadow-xs group"
                    >
                      <span>Billing &amp; Payment Status</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#9CA3AF] group-hover:text-[#6941F5] group-hover:translate-x-0.5 transition-all" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 4. VERIFIED PRODUCT FAQS ACCORDION ── */}
        <section className="py-16 sm:py-20 bg-white border-y border-[#E9E2FF]/80">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6941F5]">Common Questions</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#120D2B] mt-1">Frequently Asked Questions</h2>
              <p className="text-xs sm:text-sm text-[#6B7280] mt-1.5 max-w-xl mx-auto">
                Verified answers to the most common inquiries regarding Hirevix features, tools, and subscriptions.
              </p>
            </div>

            <div className="space-y-3.5">
              {VERIFIED_FAQS.map((faq) => {
                const isOpen = expandedFaq === faq.id;

                return (
                  <div
                    key={faq.id}
                    className="border border-[#E9E2FF] rounded-2xl overflow-hidden bg-[#FAF8FF]/40 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedFaq(isOpen ? null : faq.id)}
                      className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-semibold text-[#120D2B] text-xs sm:text-sm hover:text-[#6941F5] transition-colors cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#6941F5] transition-transform duration-200 shrink-0 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="px-4 pb-5 sm:px-5 sm:pb-5 text-xs sm:text-sm text-[#4B5563] leading-relaxed border-t border-[#E9E2FF]/60 pt-3 bg-white">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── 5. FINAL CALL TO ACTION ── */}
        <section className="py-16 sm:py-20 bg-[#FAF8FF] text-center relative overflow-hidden">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#120D2B]">
              Let&apos;s Make Your Next Career Move Better.
            </h2>
            <p className="text-xs sm:text-sm text-[#4B5563] mt-3 max-w-xl mx-auto leading-relaxed">
              Whether you are preparing for your next engineering interview or optimizing your ATS score, we are ready
              to assist you every step of the way.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={scrollToForm}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#6941F5] hover:bg-[#5833D6] text-white text-xs sm:text-sm font-semibold transition-all shadow-md shadow-[#6941F5]/20 cursor-pointer active:scale-[0.98]"
              >
                Send Us a Message
              </button>

              <a
                href="mailto:hirevix@proton.me"
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-white border border-[#E9E2FF] hover:border-[#6941F5] text-[#120D2B] text-xs sm:text-sm font-semibold transition-all cursor-pointer shadow-xs inline-flex items-center justify-center gap-2"
              >
                <Mail className="w-4 h-4 text-[#6941F5]" />
                <span>Direct Email: hirevix@proton.me</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Global Master Footer */}
      <HirevixFooter />
    </div>
  );
}
