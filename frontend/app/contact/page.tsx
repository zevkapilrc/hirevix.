"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Mail,
  MessageSquare,
  Send,
  CheckCircle2,
  AlertTriangle,
  Clock,
  ShieldCheck,
  HelpCircle,
  Copy,
  Check,
  LifeBuoy,
  RefreshCw,
  Paperclip,
  Building2,
  Layers,
  ChevronDown,
  Zap,
} from "lucide-react";
import { HirevixPublicNavbar } from "@/src/components/layout/HirevixPublicNavbar";
import { HirevixFooter } from "@/src/components/layout/HirevixFooter";
import { HeroPatternOverlay } from "@/src/components/ui/HeroPatternOverlay";

const CATEGORIES = [
  {
    id: "General Query",
    label: "General Inquiry",
    desc: "Platform questions and feedback",
    icon: HelpCircle,
  },
  {
    id: "Technical Support",
    label: "Technical Support",
    desc: "Resume parsing or account troubleshooting",
    icon: Zap,
  },
  {
    id: "Billing & Subscription",
    label: "Billing & Plan Support",
    desc: "Subscriptions, UPI verification, or refunds",
    icon: ShieldCheck,
  },
  {
    id: "Enterprise & Recruiter",
    label: "Organizations & Teams",
    desc: "University cohorts and employer workspaces",
    icon: Building2,
  },
  {
    id: "Bug Report",
    label: "Bug Report",
    desc: "Report unexpected UI or API behavior",
    icon: AlertTriangle,
  },
  {
    id: "Feature Request",
    label: "Feature Request",
    desc: "Suggest workflow or tool improvements",
    icon: MessageSquare,
  },
];

const PRIORITIES = [
  { id: "Low", label: "Standard", sla: "~12 Hours" },
  { id: "Medium", label: "Priority", sla: "~4 Hours" },
  { id: "High", label: "Urgent", sla: "~2 Hours" },
  { id: "Urgent", label: "Critical", sla: "< 1 Hour" },
];

const FAQS = [
  {
    q: "How fast will I receive a response to my support request?",
    a: "Incoming tickets are routed directly to our support team. Billing and urgent technical issues are typically reviewed within 1 to 2 business hours.",
  },
  {
    q: "Where do contact submissions get delivered?",
    a: "Submissions are dispatched directly to our support inbox at hirevix@proton.me, with a confirmation reference sent to your email address.",
  },
  {
    q: "Can I attach screenshots or sample resume links?",
    a: "Yes. Include a Google Drive, Dropbox, or hosted link in the attachment field so our team can inspect the issue quickly.",
  },
  {
    q: "How do I manage or upgrade my Hirevix Pro subscription?",
    a: "Visit the Pricing page or open Billing inside your account workspace to inspect subscription status and payment verification.",
  },
];

export default function ContactPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState("Technical Support");
  const [priority, setPriority] = useState("High");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [attachmentUrl, setAttachmentUrl] = useState("");
  const [isConfirmed, setIsConfirmed] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [submittedTicket, setSubmittedTicket] = useState<{
    ticketId: string;
    submittedAt: string;
    estimatedResponse: string;
    email: string;
  } | null>(null);
  const [copiedTicket, setCopiedTicket] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (
      !fullName.trim() ||
      !email.trim() ||
      !subject.trim() ||
      !message.trim()
    ) {
      setErrorMsg("Please complete all required fields marked with *.");
      return;
    }

    if (message.trim().length < 15) {
      setErrorMsg(
        "Please provide at least 15 characters describing your inquiry."
      );
      return;
    }

    if (!isConfirmed) {
      setErrorMsg("Please confirm you agree to submit this support inquiry.");
      return;
    }

    try {
      setIsSubmitting(true);
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          category,
          priority,
          subject,
          message,
          attachmentUrl,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to create support ticket.");
      }

      setSubmittedTicket({
        ticketId: data.ticketId,
        submittedAt: data.submittedAt,
        estimatedResponse: data.estimatedResponse,
        email,
      });
    } catch (err: any) {
      setErrorMsg(
        err?.message || "An error occurred while creating your support ticket."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyTicketId = () => {
    if (!submittedTicket) return;
    navigator.clipboard.writeText(submittedTicket.ticketId);
    setCopiedTicket(true);
    setTimeout(() => setCopiedTicket(false), 2000);
  };

  const resetForm = () => {
    setSubmittedTicket(null);
    setSubject("");
    setMessage("");
    setAttachmentUrl("");
    setIsConfirmed(false);
  };

  const isFormValid = Boolean(
    fullName.trim() &&
      email.trim().includes("@") &&
      subject.trim() &&
      message.trim().length >= 15 &&
      isConfirmed
  );

  return (
    <div className="min-h-screen bg-[#FAF8FF] text-[#17143F] font-sans selection:bg-[#F0ECFF] selection:text-[#6941F5]">
      <HirevixPublicNavbar />

      <main
        id="main-content"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-12"
      >
        {/* Hero */}
        <section className="relative overflow-hidden rounded-3xl border border-[#E9E2FF] bg-white p-8 sm:p-12 shadow-sm text-center space-y-5">
          {/* Calibrated 18% Black Trellis Architectural Pattern Overlay */}
          <HeroPatternOverlay opacity={0.18} />

          <div className="relative z-10 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E9E2FF] bg-[#FAF8FF] px-3.5 py-1 text-xs font-semibold text-[#5427D9]">
              <LifeBuoy className="h-3.5 w-3.5 text-[#6941F5]" />
              <span>Support &amp; Inquiries</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#17143F] m-0">
              How can our team help{" "}
              <span className="text-[#6941F5]">your career workflow?</span>
            </h1>
            <p className="mx-auto max-w-2xl text-sm sm:text-base text-[#51607A] leading-relaxed m-0">
              Reach our support engineers directly for account help, billing and UPI verification, university partnerships, or product feedback.
            </p>

            <div className="mx-auto grid max-w-3xl grid-cols-2 gap-3 pt-2 sm:grid-cols-4 text-xs">
              {[
                { label: "Support Email", val: "hirevix@proton.me" },
                { label: "Target SLA", val: "< 2 Hours" },
                { label: "Coverage", val: "Account & Billing" },
                { label: "Confirmation", val: "Ticket ID Issued" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-[#E9E2FF] bg-[#FAF8FF] p-3.5 text-center"
                >
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-[#51607A]">
                    {item.label}
                  </div>
                  <div className="mt-1 font-bold text-[#17143F]">{item.val}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Main Grid */}
        <section className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Channels & FAQ */}
          <div className="space-y-6 lg:col-span-4">
            <div className="space-y-5 rounded-3xl border border-[#E9E2FF] bg-white p-6 sm:p-7 shadow-sm">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#6941F5]">
                  Direct Channels
                </span>
                <h2 className="mt-1 m-0 text-xl font-bold text-[#17143F]">
                  Hirevix Support Desk
                </h2>
                <p className="mt-1 m-0 text-xs leading-relaxed text-[#51607A]">
                  Every submission generates a tracked ticket reference and routes to our engineering and billing desk.
                </p>
              </div>

              <div className="space-y-3 text-xs">
                <div className="rounded-2xl border border-[#E9E2FF] bg-[#FAF8FF] p-4">
                  <div className="flex items-center justify-between text-[10px] font-semibold uppercase text-[#51607A]">
                    <span>Primary Inbox</span>
                    <Mail className="h-3.5 w-3.5 text-[#6941F5]" />
                  </div>
                  <div className="mt-1 font-mono font-bold text-[#17143F] select-all">
                    hirevix@proton.me
                  </div>
                </div>

                <div className="rounded-2xl border border-[#E9E2FF] bg-[#FAF8FF] p-4">
                  <div className="flex items-center justify-between text-[10px] font-semibold uppercase text-[#51607A]">
                    <span>Operating Hours</span>
                    <Clock className="h-3.5 w-3.5 text-emerald-600" />
                  </div>
                  <div className="mt-1 font-semibold text-emerald-700">
                    Mon–Sat, 9:00 AM – 7:00 PM IST
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3 rounded-3xl border border-[#E9E2FF] bg-white p-6 shadow-sm">
              <h3 className="m-0 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#17143F]">
                <HelpCircle className="h-4 w-4 text-[#6941F5]" />
                Frequently Asked Questions
              </h3>

              <div className="space-y-2">
                {FAQS.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div
                      key={faq.q}
                      className="overflow-hidden rounded-2xl border border-[#E9E2FF] bg-[#FAF8FF]"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="flex w-full cursor-pointer items-center justify-between gap-2 border-none bg-transparent p-3.5 text-left text-xs font-semibold text-[#17143F]"
                      >
                        <span>{faq.q}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#51607A] transition-transform ${
                            isOpen ? "rotate-180 text-[#6941F5]" : ""
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="border-t border-[#E9E2FF] bg-white px-3.5 py-3 text-xs leading-relaxed text-[#51607A]">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-8">
            <div className="rounded-3xl border border-[#E9E2FF] bg-white p-6 sm:p-10 shadow-sm">
              {submittedTicket ? (
                <div className="space-y-6 py-6 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-600">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>

                  <div className="mx-auto max-w-lg space-y-2">
                    <h2 className="m-0 text-2xl font-bold text-[#17143F]">
                      Support Ticket Submitted
                    </h2>
                    <p className="m-0 text-xs sm:text-sm text-[#51607A]">
                      A copy of your inquiry was dispatched to{" "}
                      <strong className="text-[#17143F]">hirevix@proton.me</strong>{" "}
                      with confirmation queued for{" "}
                      <strong className="text-[#17143F]">{submittedTicket.email}</strong>.
                    </p>
                  </div>

                  <div className="mx-auto max-w-md space-y-3 rounded-2xl border border-[#E9E2FF] bg-[#FAF8FF] p-5 text-left text-xs">
                    <div className="flex items-center justify-between border-b border-[#E9E2FF] pb-3">
                      <span className="font-semibold text-[#51607A]">
                        Reference ID:
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-base font-bold text-[#6941F5]">
                          {submittedTicket.ticketId}
                        </span>
                        <button
                          type="button"
                          onClick={copyTicketId}
                          aria-label="Copy ticket ID"
                          className="rounded-lg border border-[#E9E2FF] bg-white p-1.5 text-[#51607A] hover:text-[#17143F] cursor-pointer"
                        >
                          {copiedTicket ? (
                            <Check className="h-3.5 w-3.5 text-emerald-600" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-[10px] font-semibold uppercase text-[#51607A]">
                          Status
                        </div>
                        <div className="mt-0.5 font-bold text-emerald-700">
                          Open
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] font-semibold uppercase text-[#51607A]">
                          Expected Response
                        </div>
                        <div className="mt-0.5 font-bold text-[#17143F]">
                          {submittedTicket.estimatedResponse}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col justify-center gap-3 pt-2 sm:flex-row">
                    <Link
                      href="/"
                      className="inline-flex items-center justify-center rounded-full border border-[#E9E2FF] bg-white px-6 py-2.5 text-xs font-semibold text-[#17143F] no-underline hover:bg-[#FAF8FF]"
                    >
                      Return to Home
                    </Link>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#6941F5] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#5427D9] cursor-pointer border-none"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                      Submit Another Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E9E2FF] pb-4">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#6941F5]">
                        Ticket Form
                      </span>
                      <h2 className="mt-0.5 m-0 text-xl font-bold text-[#17143F]">
                        Submit a Support Request
                      </h2>
                    </div>
                    <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-700">
                      Support Desk Online
                    </span>
                  </div>

                  {errorMsg && (
                    <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-xs font-medium text-rose-800">
                      <AlertTriangle className="h-4 w-4 shrink-0 text-rose-600" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  {/* Categories */}
                  <div className="space-y-2">
                    <label className="flex items-center gap-1.5 text-xs font-semibold text-[#17143F]">
                      <Layers className="h-3.5 w-3.5 text-[#6941F5]" />
                      Issue Category *
                    </label>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {CATEGORIES.map((cat) => {
                        const Icon = cat.icon;
                        const isSelected = category === cat.id;
                        return (
                          <button
                            type="button"
                            key={cat.id}
                            onClick={() => setCategory(cat.id)}
                            className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-3.5 text-left transition ${
                              isSelected
                                ? "border-[#6941F5] bg-[#FAF8FF] shadow-xs"
                                : "border-[#E9E2FF] bg-white hover:bg-[#FAF8FF]"
                            }`}
                          >
                            <div
                              className={`rounded-xl p-2 ${
                                isSelected
                                  ? "bg-[#6941F5] text-white"
                                  : "bg-[#F0ECFF] text-[#6941F5]"
                              }`}
                            >
                              <Icon className="h-4 w-4" />
                            </div>
                            <div>
                              <div className="text-xs font-bold text-[#17143F]">
                                {cat.label}
                              </div>
                              <div className="text-[11px] text-[#51607A]">
                                {cat.desc}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Priority */}
                  <div className="space-y-2 text-xs">
                    <label className="flex items-center gap-1.5 font-semibold text-[#17143F]">
                      <Clock className="h-3.5 w-3.5 text-[#6941F5]" />
                      Priority Level
                    </label>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {PRIORITIES.map((p) => (
                        <button
                          type="button"
                          key={p.id}
                          onClick={() => setPriority(p.id)}
                          className={`cursor-pointer rounded-xl border p-3 text-center transition ${
                            priority === p.id
                              ? "border-[#6941F5] bg-[#F0ECFF] text-[#5427D9]"
                              : "border-[#E9E2FF] bg-[#FAF8FF] text-[#51607A] hover:text-[#17143F]"
                          }`}
                        >
                          <div className="font-bold">{p.label}</div>
                          <div className="mt-0.5 text-[10px] opacity-80">
                            {p.sla}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#17143F]">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        placeholder="Your full name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] px-3.5 py-2.5 text-xs text-[#17143F] focus:border-[#6941F5] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#17143F]">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        placeholder="you@domain.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] px-3.5 py-2.5 text-xs text-[#17143F] focus:border-[#6941F5] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#17143F]">
                        Phone Number (Optional)
                      </label>
                      <input
                        type="tel"
                        placeholder="+91 or +1"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] px-3.5 py-2.5 text-xs text-[#17143F] focus:border-[#6941F5] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#17143F]">
                        Subject *
                      </label>
                      <input
                        type="text"
                        placeholder="Brief summary of your inquiry"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] px-3.5 py-2.5 text-xs text-[#17143F] focus:border-[#6941F5] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <label className="font-semibold text-[#17143F]">
                        Details *
                      </label>
                      <span className="text-[11px] text-[#51607A]">
                        {message.length} characters
                      </span>
                    </div>
                    <textarea
                      rows={5}
                      placeholder="Describe the issue, UTR reference (for billing), or steps to reproduce..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full resize-none rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] px-3.5 py-3 text-xs leading-relaxed text-[#17143F] focus:border-[#6941F5] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="flex items-center gap-1.5 text-xs font-semibold text-[#17143F]">
                      <Paperclip className="h-3.5 w-3.5 text-[#51607A]" />
                      Attachment URL (Optional)
                    </label>
                    <input
                      type="url"
                      placeholder="https://drive.google.com/..."
                      value={attachmentUrl}
                      onChange={(e) => setAttachmentUrl(e.target.value)}
                      className="w-full rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] px-3.5 py-2.5 text-xs text-[#17143F] focus:border-[#6941F5] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] p-3.5 text-xs text-[#17143F]">
                    <input
                      type="checkbox"
                      checked={isConfirmed}
                      onChange={(e) => setIsConfirmed(e.target.checked)}
                      className="h-4 w-4 accent-[#6941F5]"
                    />
                    <span>
                      I confirm this inquiry is accurate and accept Hirevix{" "}
                      <Link href="/privacy" className="text-[#6941F5] underline">
                        Privacy Policy
                      </Link>
                      .
                    </span>
                  </label>

                  <div className="flex justify-end pt-2">
                    <button
                      type="submit"
                      disabled={!isFormValid || isSubmitting}
                      className="inline-flex items-center gap-2 rounded-full bg-[#6941F5] px-7 py-3 text-xs font-semibold text-white shadow-sm transition hover:bg-[#5427D9] cursor-pointer border-none disabled:opacity-40"
                    >
                      <Send className="h-3.5 w-3.5" />
                      {isSubmitting ? "Sending Request..." : "Submit Support Request"}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <HirevixFooter />
    </div>
  );
}
