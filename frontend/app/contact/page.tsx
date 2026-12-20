"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import {
  Mail,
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
  RotateCcw,
  Clock,
} from "lucide-react";
import { MarketingNavbar } from "@/src/navigation/components/MarketingNavbar";
import { HirevixFooter } from "@/src/components/layout/HirevixFooter";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";
import { Checkbox } from "@/src/components/ui/Checkbox";
import FoldSend from "@/src/components/ui/FoldSend";

export type ContactCategory = "GENERAL" | "TECHNICAL" | "BILLING";

interface DeskMeta {
  id: ContactCategory;
  name: string;
  deskName: string;
  sla: string;
  tagline: string;
  description: string;
  dot: string;
  tone: string;
  icon: React.ElementType;
}

const TEAM_DESKS: DeskMeta[] = [
  {
    id: "GENERAL",
    name: "General Enquiries",
    deskName: "Candidate Experience Desk",
    sla: "Within 24h",
    tagline: "Platform & Roadmap",
    description: "Questions about Hirevix capabilities, career intelligence workflows, and general feedback.",
    dot: "bg-primary-500",
    tone: "bg-[#E8DFF0] text-primary-700 border-primary-200",
    icon: HelpCircle,
  },
  {
    id: "TECHNICAL",
    name: "Technical Support",
    deskName: "Engineering Triage Desk",
    sla: "Under 12h",
    tagline: "Troubleshooting & Bugs",
    description: "Help with Resume Studio exports, 28-point ATS scans, login issues, or unexpected errors.",
    dot: "bg-sky-500",
    tone: "bg-tint-sky text-sky-700 border-[#E6E1EC]",
    icon: Zap,
  },
  {
    id: "BILLING",
    name: "Billing & Payments",
    deskName: "Finance & UTR Verification Desk",
    sla: "Same Business Day",
    tagline: "Pro Plans & UPI / QR",
    description: "Inquiries on Pro subscriptions, QR payment verification, UTR updates, or receipts.",
    dot: "bg-emerald-500",
    tone: "bg-tint-mint text-[#287A55] border-[#CBE3D6]",
    icon: CreditCard,
  },
];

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
        You can access all saved resumes, versions, and layouts directly inside{" "}
        <Link href="/resume/builder" className="text-primary-600 font-semibold hover:underline">
          Hirevix Resume Studio
        </Link>
        . Changes are synced to your workspace automatically.
      </span>
    ),
  },
  {
    id: "faq-2",
    question: "How does the ATS resume scanner evaluate my resume?",
    answer: (
      <span>
        The scanner evaluates PDF or DOCX files against 28 deterministic checks covering linear parseability, quantified impact metrics, and keyword density at{" "}
        <Link href="/resume/analyzer" className="text-primary-600 font-semibold hover:underline">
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
        On the{" "}
        <Link href="/pricing" className="text-primary-600 font-semibold hover:underline">
          Pricing Page
        </Link>
        , or email{" "}
        <a href="mailto:hirevixai@gmail.com" className="text-primary-600 font-semibold hover:underline">
          hirevixai@gmail.com
        </a>{" "}
        or check status anytime inside{" "}
        <Link href="/billing" className="text-primary-600 font-semibold hover:underline">
          Billing &amp; Subscriptions
        </Link>
        .
      </span>
    ),
  },
  {
    id: "faq-5",
    question: "What if my login code or verification link hasn't arrived?",
    answer: (
      <span>
        Check spam/promotions first, then retry on the{" "}
        <Link href="/login" className="text-primary-600 font-semibold hover:underline">
          Authentication Portal
        </Link>
        , or message the <strong>Technical Support</strong> desk using your registered email.
      </span>
    ),
  },
];

export default function ContactPage() {
  const router = useRouter();
  const { user } = useFirebaseAuth();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState<ContactCategory>("GENERAL");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [attachmentUrl, setAttachmentUrl] = useState("");
  const [consent, setConsent] = useState(false);

  const [honeypot, setHoneypot] = useState("");
  const [website, setWebsite] = useState("");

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
  const [expandedFaq, setExpandedFaq] = useState<string | null>("faq-1");
  const [isHydrated, setIsHydrated] = useState(false);

  const DRAFT_KEY = "hirevix_contact_pending_draft";

  useEffect(() => {
    setIsHydrated(true);
    if (typeof document !== "undefined") {
      document.body.setAttribute("data-contact-ready", "true");
    }

    // Restore pending draft ONLY if user returned from login redirect
    let restored = false;
    try {
      const rawDraft = sessionStorage.getItem(DRAFT_KEY);
      if (rawDraft && user) {
        const draft = JSON.parse(rawDraft);
        if (draft.fullName) setFullName(draft.fullName);
        if (draft.email) setEmail(draft.email);
        if (draft.category) setCategory(draft.category);
        if (draft.subject) setSubject(draft.subject);
        if (draft.message) setMessage(draft.message);
        if (draft.attachmentUrl) setAttachmentUrl(draft.attachmentUrl);
        sessionStorage.removeItem(DRAFT_KEY);
        restored = true;
      }
    } catch {}

    if (!restored && user) {
      if (user.displayName) setFullName(user.displayName);
      if (user.email) setEmail(user.email);
    }

    return () => {
      // Clear form on normal navigation away so stale text never persists
      if (!sessionStorage.getItem(DRAFT_KEY)) {
        setFullName("");
        setEmail("");
        setCategory("GENERAL");
        setSubject("");
        setMessage("");
        setAttachmentUrl("");
        setConsent(false);
      }
      setErrorMessage(null);
      setSubmittedRef(null);
      setSubmittedData(null);
    };
  }, [user]);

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

  const pendingSubmissionRef = useRef<{
    reference_id: string;
    full_name: string;
    email: string;
    category: ContactCategory;
    subject: string;
  } | null>(null);

  const performSendInquiry = async (): Promise<void> => {
    setErrorMessage(null);

    // Mandatory login check: save temporary draft and redirect to /login
    if (!user) {
      try {
        sessionStorage.setItem(
          DRAFT_KEY,
          JSON.stringify({
            fullName,
            email,
            category,
            subject,
            message,
            attachmentUrl,
          })
        );
      } catch {}
      const msg = "Please sign in to contact our team.";
      setErrorMessage(msg);
      router.push("/login?next=/contact&reason=contact");
      throw new Error(msg);
    }

    if (!fullName.trim() || fullName.trim().length < 2) {
      const msg = "Please enter your full name (minimum 2 characters).";
      setErrorMessage(msg);
      throw new Error(msg);
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailRegex.test(email.trim())) {
      const msg = "Please enter a valid email address.";
      setErrorMessage(msg);
      throw new Error(msg);
    }

    if (!subject.trim() || subject.trim().length < 3) {
      const msg = "Please enter a subject (minimum 3 characters).";
      setErrorMessage(msg);
      throw new Error(msg);
    }

    if (!message.trim() || message.trim().length < 10) {
      const msg = "Please provide a detailed message (minimum 10 characters).";
      setErrorMessage(msg);
      throw new Error(msg);
    }

    if (!consent) {
      const msg = "Please check the Privacy Policy box to submit your inquiry.";
      setErrorMessage(msg);
      throw new Error(msg);
    }

    setIsSubmitting(true);
    try {
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      if (user && typeof (user as any).getIdToken === "function") {
        try {
          const idToken = await (user as any).getIdToken();
          if (idToken) headers["Authorization"] = `Bearer ${idToken}`;
        } catch {}
      }
      const res = await fetch("/api/contact", {
        method: "POST",
        headers,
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

      pendingSubmissionRef.current = {
        reference_id: data.reference_id,
        full_name: fullName.trim(),
        email: email.trim(),
        category,
        subject: subject.trim(),
      };
    } catch (err: any) {
      const msg = err.message || "An unexpected network error occurred. Please try again.";
      setErrorMessage(msg);
      throw new Error(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await performSendInquiry();
      if (pendingSubmissionRef.current) {
        setSubmittedRef(pendingSubmissionRef.current.reference_id);
        setSubmittedData(pendingSubmissionRef.current);
        pendingSubmissionRef.current = null;
      }
    } catch {
      // errorMessage already updated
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

  const activeDesk = TEAM_DESKS.find((d) => d.id === category) || TEAM_DESKS[0];

  return (
    <div className="min-h-screen bg-page text-ink-950 flex flex-col font-sans">
      <MarketingNavbar />

      <main className="flex-1" data-hydrated={isHydrated}>
        {/* ── HERO ── */}
        <section className="relative isolate overflow-hidden pt-8 pb-10 sm:pt-10 sm:pb-12 border-b border-line bg-page">
          <HomeHeroBackdrop />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FEF8D4] border border-[#EDE3AE] text-[#49376F] type-tech-label text-[11px] uppercase tracking-wider mb-3">
              <span className="w-2 h-2 rounded-full bg-[#5F4A8B] animate-pulse" />
              Hirevix Support Desk
            </div>

            <h1 className="type-page-heading tracking-[-0.03em] text-3xl sm:text-4xl lg:text-[46px] text-[#28252D] max-w-3xl mx-auto leading-[1.1] m-0">
              Let&apos;s connect and{" "}
              <span className="text-[#5F4A8B]">resolve it fast.</span>
            </h1>

            <p className="type-body mt-3 text-sm sm:text-base text-[#575163] max-w-2xl mx-auto leading-relaxed">
              Reach us directly at{" "}
              <a
                href="mailto:hirevixai@gmail.com"
                className="font-semibold text-[#5F4A8B] hover:underline"
              >
                hirevixai@gmail.com
              </a>{" "}
              or route your request to candidate support, engineering triage, or billing verification with a tracked reference ID.
            </p>
          </div>
        </section>

        {/* ── TEAM DESKS + INQUIRY WORKSPACE (Contact 11 layout) ── */}
        <section id="contact-form-section" className="py-12 sm:py-16 bg-subtle border-b border-line">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* LEFT (5 COLS): Interactive Team Desks Directory */}
              <div className="lg:col-span-5 space-y-4 text-left">
                <div className="mb-2">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-ink-500 font-semibold">
                    Step 01 · Select Routing Desk
                  </span>
                  <h2 className="font-display font-bold text-2xl text-ink-950 mt-1 m-0">
                    Dedicated Specialist Desks
                  </h2>
                </div>

                <div className="space-y-3">
                  {TEAM_DESKS.map((desk) => {
                    const Icon = desk.icon;
                    const isSelected = category === desk.id;
                    return (
                      <button
                        key={desk.id}
                        type="button"
                        data-category={desk.id}
                        onClick={() => handleCategorySelect(desk.id)}
                        className={`w-full rounded-[18px] p-4 sm:p-5 text-left transition-all cursor-pointer border ${
                          isSelected
                            ? "bg-[#5F4A8B] text-white border-[#49376F] shadow-level-2"
                            : "bg-white text-[#28252D] border-[#E6E1EC] hover:border-[#5F4A8B]/45 shadow-level-1"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div
                              className={`w-10 h-10 rounded-[12px] border flex items-center justify-center shrink-0 ${
                                isSelected ? "bg-white/15 border-white/25 text-white" : desk.tone
                              }`}
                            >
                              <Icon className="w-5 h-5" strokeWidth={1.5} />
                            </div>
                            <div>
                              <div className="text-sm font-semibold leading-tight">{desk.deskName}</div>
                              <div
                                className={`text-xs mt-0.5 ${
                                  isSelected ? "text-[#FEF8D4]" : "text-[#575163]"
                                }`}
                              >
                                {desk.name}
                              </div>
                            </div>
                          </div>

                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono border shrink-0 ${
                              isSelected
                                ? "bg-white/15 text-white border-white/25"
                                : "bg-[#F7F5F2] text-[#575163] border-[#E6E1EC]"
                            }`}
                          >
                            <Clock className="w-3 h-3" strokeWidth={1.5} />
                            {desk.sla}
                          </span>
                        </div>

                        <p
                          className={`text-xs leading-relaxed mt-3 m-0 ${
                            isSelected ? "text-white/85" : "text-[#575163]"
                          }`}
                        >
                          {desk.description}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Direct Support Email */}
                <div className="rounded-[18px] bg-white border border-[#E6E1EC] p-5 shadow-level-1 space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-[12px] bg-[#E8DFF0] border border-[#D9CEE6] text-[#5F4A8B] flex items-center justify-center shrink-0">
                        <Mail className="w-5 h-5" strokeWidth={1.5} />
                      </div>
                      <div className="min-w-0">
                        <div className="type-tech-label text-[10.5px] uppercase tracking-wider text-[#575163]">
                          Official Support Email
                        </div>
                        <a
                          href="mailto:hirevixai@gmail.com"
                          className="text-sm font-semibold text-[#28252D] hover:text-[#5F4A8B] no-underline block truncate"
                        >
                          hirevixai@gmail.com
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText("hirevixai@gmail.com");
                        setCopied(true);
                        setTimeout(() => setCopied(false), 1800);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E6E1EC] bg-[#F7F5F2] hover:bg-[#E8DFF0] text-xs font-semibold text-[#28252D] cursor-pointer transition shrink-0"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-[#287A55]" /> : <Copy className="w-3.5 h-3.5 text-[#5F4A8B]" />}
                      <span>{copied ? "Copied" : "Copy"}</span>
                    </button>
                  </div>
                  <div className="pt-3 border-t border-[#E6E1EC] flex items-center gap-2 text-xs text-[#575163]">
                    <ShieldCheck className="w-4 h-4 text-[#287A55] shrink-0" strokeWidth={1.5} />
                    <span>All form submissions generate an audit-logged reference ID.</span>
                  </div>
                </div>
              </div>

              {/* RIGHT (7 COLS): Inquiry Form Panel */}
              <div className="lg:col-span-7 bg-surface rounded-[24px] p-6 sm:p-9 border border-line shadow-level-2 text-left">
                {submittedRef && submittedData ? (
                  <div className="py-6 text-center">
                    <div className="w-16 h-16 rounded-[18px] bg-tint-mint text-emerald-600 border border-[#CBE3D6] flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 className="w-8 h-8" strokeWidth={1.5} />
                    </div>

                    <h3 className="font-display text-2xl font-bold text-ink-950 m-0">
                      Your Inquiry Has Been Received
                    </h3>
                    <p className="text-sm text-ink-600 mt-2 max-w-md mx-auto leading-relaxed">
                      Routed to <strong>{activeDesk.deskName}</strong> and logged for confirmation at{" "}
                      <strong>{submittedData.email}</strong>.
                    </p>

                    <div className="mt-6 p-5 rounded-[18px] bg-subtle border border-line max-w-md mx-auto text-left">
                      <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-primary-600">
                        Unique Reference ID
                      </div>
                      <div className="flex items-center justify-between mt-1.5">
                        <span
                          data-testid="contact-reference-id"
                          className="font-mono text-lg font-bold text-ink-950 tracking-wide"
                        >
                          {submittedRef}
                        </span>
                        <button
                          type="button"
                          onClick={handleCopyReference}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] bg-surface border border-line hover:border-primary-300 text-xs font-semibold text-ink-950 cursor-pointer"
                        >
                          {copied ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-600" strokeWidth={1.5} />
                              <span className="text-emerald-600">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5 text-primary-600" strokeWidth={1.5} />
                              <span>Copy ID</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={handleResetForm}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 h-11 rounded-[12px] bg-surface border border-line hover:border-primary-300 text-xs font-semibold text-ink-950 cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5 text-primary-600" strokeWidth={1.5} />
                        <span>Submit Another Inquiry</span>
                      </button>
                      <Link
                        href="/dashboard"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 h-11 rounded-[12px] bg-primary-600 hover:bg-primary-700 text-white text-xs font-semibold no-underline"
                      >
                        <span>Return to Dashboard</span>
                        <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                      </Link>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-border-subtle">
                      <div>
                        <div className="text-[11px] font-mono uppercase tracking-wider text-primary-600 font-semibold">
                          Step 02 · Compose Ticket
                        </div>
                        <h3 className="font-display text-xl font-bold text-ink-950 mt-0.5 m-0">
                          Message {activeDesk.deskName}
                        </h3>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-semibold ${activeDesk.tone}`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${activeDesk.dot}`} />
                        {activeDesk.sla}
                      </span>
                    </div>

                    {errorMessage && (
                      <div
                        role="alert"
                        className="p-4 rounded-[14px] bg-tint-rose border border-[#F2D2D2]/50 text-[#B74747] text-xs flex items-start gap-2.5"
                      >
                        <AlertCircle className="w-4 h-4 text-[#B74747] shrink-0 mt-0.5" strokeWidth={1.5} />
                        <div>
                          <span className="font-semibold">Submission Note:</span> {errorMessage}
                        </div>
                      </div>
                    )}

                    {/* Anti-Bot Honeypots */}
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

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="fullName" className="block text-xs font-semibold text-ink-950 mb-1.5">
                          Full Name <span className="text-primary-600">*</span>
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
                          placeholder="Enter your full name"
                          autoComplete="off"
                          className="w-full h-11 px-4 text-sm rounded-xl bg-white border border-[#D8D1E3] hover:border-[#A896C9] shadow-[0_1px_2px_rgba(40,37,45,0.04)] focus:outline-none focus:border-[#6D44B8] focus:ring-4 focus:ring-[#6D44B8]/12 transition-all text-[#28252D] placeholder:text-[#8E869E]"
                        />
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-xs font-semibold text-ink-950 mb-1.5">
                          Email Address <span className="text-primary-600">*</span>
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
                          placeholder="Enter your email address"
                          autoComplete="off"
                          className="w-full h-11 px-4 text-sm rounded-xl bg-white border border-[#D8D1E3] hover:border-[#A896C9] shadow-[0_1px_2px_rgba(40,37,45,0.04)] focus:outline-none focus:border-[#6D44B8] focus:ring-4 focus:ring-[#6D44B8]/12 transition-all text-[#28252D] placeholder:text-[#8E869E]"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="category" className="block text-xs font-semibold text-ink-950 mb-1.5">
                        Inquiry Category <span className="text-primary-600">*</span>
                      </label>
                      <select
                        id="category"
                        value={category}
                        onChange={(e) => handleCategorySelect(e.target.value as ContactCategory)}
                        className="w-full h-11 px-4 text-sm rounded-xl bg-white border border-[#D8D1E3] hover:border-[#A896C9] shadow-[0_1px_2px_rgba(40,37,45,0.04)] focus:outline-none focus:border-[#6D44B8] focus:ring-4 focus:ring-[#6D44B8]/12 transition-all text-[#28252D] cursor-pointer"
                      >
                        <option value="GENERAL">General Enquiries (Platform &amp; Roadmap)</option>
                        <option value="TECHNICAL">Technical Support (Troubleshooting &amp; Bugs)</option>
                        <option value="BILLING">Billing &amp; Payments (Pro Plans &amp; UPI / QR)</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="subject" className="block text-xs font-semibold text-ink-950 mb-1.5">
                        Subject <span className="text-primary-600">*</span>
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
                        placeholder="Enter the subject of your inquiry"
                        autoComplete="off"
                        className="w-full h-11 px-4 text-sm rounded-xl bg-white border border-[#D8D1E3] hover:border-[#A896C9] shadow-[0_1px_2px_rgba(40,37,45,0.04)] focus:outline-none focus:border-[#6D44B8] focus:ring-4 focus:ring-[#6D44B8]/12 transition-all text-[#28252D] placeholder:text-[#8E869E]"
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label htmlFor="message" className="text-xs font-semibold text-ink-950">
                          Detailed Message <span className="text-primary-600">*</span>
                        </label>
                        <span className="text-[11px] font-mono text-ink-500">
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
                        placeholder="Share relevant context, UTR/payment ID, or steps to reproduce..."
                        className="w-full p-4 text-sm rounded-xl bg-white border border-[#D8D1E3] hover:border-[#A896C9] shadow-[0_1px_2px_rgba(40,37,45,0.04)] focus:outline-none focus:border-[#6D44B8] focus:ring-4 focus:ring-[#6D44B8]/12 transition-all text-[#28252D] placeholder:text-[#8E869E] leading-relaxed resize-y"
                      />
                    </div>

                    <div>
                      <label htmlFor="attachmentUrl" className="block text-xs font-semibold text-ink-950 mb-1.5">
                        Optional Attachment Link (Drive, Loom, or Screenshot URL)
                      </label>
                      <input
                        id="attachmentUrl"
                        type="url"
                        value={attachmentUrl}
                        onChange={(e) => setAttachmentUrl(e.target.value)}
                        placeholder="https://drive.google.com/..."
                        autoComplete="off"
                        className="w-full h-11 px-4 text-sm rounded-xl bg-white border border-[#D8D1E3] hover:border-[#A896C9] shadow-[0_1px_2px_rgba(40,37,45,0.04)] focus:outline-none focus:border-[#6D44B8] focus:ring-4 focus:ring-[#6D44B8]/12 transition-all text-[#28252D] placeholder:text-[#8E869E]"
                      />
                    </div>

                    <div className="pt-1">
                      <label
                        htmlFor="consent"
                        className="flex items-start gap-2.5 cursor-pointer select-none text-xs font-normal text-[#575163] leading-relaxed"
                      >
                        <input
                          id="consent"
                          type="checkbox"
                          required
                          checked={consent}
                          onChange={(e) => {
                            setConsent(e.target.checked);
                            if (errorMessage) setErrorMessage(null);
                          }}
                          className="mt-0.5 h-4 w-4 rounded border-[#D8D1E3] text-[#6D44B8] accent-[#6D44B8] focus:ring-2 focus:ring-[#6D44B8]/25 cursor-pointer shrink-0"
                        />
                        <span>
                          By submitting, you agree to Hirevix.&apos;s{" "}
                          <Link href="/privacy" className="text-[#6D44B8] font-medium hover:underline">
                            Privacy Policy
                          </Link>{" "}
                          and receiving a support reply at your email address.
                        </span>
                      </label>
                    </div>

                    <div className="pt-1 flex justify-start" data-testid="contact-submit-btn">
                      <FoldSend
                        onSend={performSendInquiry}
                        onSuccess={() => {
                          setTimeout(() => {
                            if (pendingSubmissionRef.current) {
                              setSubmittedRef(pendingSubmissionRef.current.reference_id);
                              setSubmittedData(pendingSubmissionRef.current);
                              pendingSubmissionRef.current = null;
                            }
                          }, 700);
                        }}
                        label="Send Message"
                        pendingLabel="Sending"
                        successLabel="Sent"
                        retryLabel="Try again"
                        background="#5F4A8B"
                        color="#FFFFFF"
                        successColor="#8cd8b6"
                        errorColor="#f29b91"
                        width={186}
                        height={48}
                        radius={12}
                        disabled={isSubmitting}
                        className="type-button"
                      />
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ── FAQ ACCORDION ── */}
        <section className="py-16 bg-page">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-primary-600">
                Common Questions
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink-950 mt-1 m-0">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {VERIFIED_FAQS.map((faq) => {
                const isOpen = expandedFaq === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="border border-line rounded-[16px] overflow-hidden bg-subtle/50"
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedFaq(isOpen ? null : faq.id)}
                      className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-semibold text-ink-950 text-sm hover:text-primary-600 transition-colors cursor-pointer bg-transparent border-none"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-primary-600 transition-transform duration-200 shrink-0 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        strokeWidth={1.5}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-5 sm:px-5 text-sm text-ink-600 leading-relaxed border-t border-border-subtle pt-3 bg-surface">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <HirevixFooter />
    </div>
  );
}
