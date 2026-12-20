"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Feather, Mail, Sparkles } from "lucide-react";

type FocusTrackId = "ats" | "interviews" | "strategy";

interface FocusTrack {
  id: FocusTrackId;
  label: string;
  subject: string;
  openingHighlight: string;
  keyTakeaway: string;
  closingNote: string;
}

const FOCUS_TRACKS: readonly FocusTrack[] = [
  {
    id: "ats",
    label: "ATS & Resumes",
    subject: "Dispatch #42: Reading Order & Deterministic ATS Calibration",
    openingHighlight:
      "Most strong resumes lose clarity in the first ten seconds not because the experience is missing, but because parser reading order flattens stacked columns and buries measurable outcomes.",
    keyTakeaway:
      "This week's field note breaks down single-column hierarchy, role-aligned keyword density, and approve-first phrasing calibrated strictly from your own baseline.",
    closingNote:
      "Inside: 3 side-by-side layout audits and a checklist you can run before every application.",
  },
  {
    id: "interviews",
    label: "Interview Loops",
    subject: "Dispatch #42: Turning Project Context into Sharp STAR Signal",
    openingHighlight:
      "Hiring panels rarely ask for generic confidence. Instead, they listen for trade-offs you owned, constraints you navigated, and numbers you can defend in follow-up probing.",
    keyTakeaway:
      "We map how to convert dense engineering and product stories into crisp 90-second STAR narratives without sounding rehearsed or stretching your scope.",
    closingNote:
      "Inside: the 4 follow-up prompts interviewers use to verify ownership and how to prepare calmly.",
  },
  {
    id: "strategy",
    label: "Career Strategy",
    subject: "Dispatch #42: Calibrating Target Roles Against Real Market Gaps",
    openingHighlight:
      "Spraying identical applications across twenty job boards trades clarity for fatigue. Targeted applications start by isolating which skill gaps actually block shortlisting.",
    keyTakeaway:
      "This note outlines a disciplined weekly cadence: role-fit scoring, gap prioritization, and turning every interview debrief into a sharper next move.",
    closingNote:
      "Inside: our quiet weekly review template for tracking momentum across active search loops.",
  },
] as const;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function deriveGreetingName(rawName: string, rawEmail: string): string {
  const trimmedName = rawName.trim();
  if (trimmedName.length > 0) {
    return trimmedName.split(/\s+/)[0] || trimmedName;
  }

  const localPart = rawEmail.trim().split("@")[0] ?? "";
  if (localPart.length > 0) {
    const cleaned = localPart.replace(/[._-]+/g, " ").trim().split(/\s+/)[0] ?? "";
    if (cleaned.length > 0) {
      return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
    }
  }

  return "Friend";
}

export function HomeNewsletterSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedTrackId, setSelectedTrackId] = useState<FocusTrackId>("ats");
  const [status, setStatus] = useState<"idle" | "error" | "subscribed">("idle");
  const [errorText, setErrorText] = useState("");

  const activeTrack = useMemo(
    () => FOCUS_TRACKS.find((track) => track.id === selectedTrackId) ?? FOCUS_TRACKS[0],
    [selectedTrackId],
  );

  const trimmedName = name.trim();
  const trimmedEmail = email.trim();
  const greetingName = useMemo(() => deriveGreetingName(name, email), [name, email]);
  const envelopeRecipient = trimmedName || "Future Hirevix Reader";
  const hasRecipientInput = trimmedName.length > 0 || trimmedEmail.length > 0;

  function handleNameChange(e: React.ChangeEvent<HTMLInputElement>) {
    setName(e.target.value);
    if (status === "subscribed") {
      setStatus("idle");
    }
  }

  function handleEmailChange(e: React.ChangeEvent<HTMLInputElement>) {
    setEmail(e.target.value);
    if (status === "error" || status === "subscribed") {
      setStatus("idle");
      setErrorText("");
    }
  }

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setStatus("error");
      setErrorText("Please enter a valid email address to address your dispatch.");
      return;
    }

    setStatus("subscribed");
    setErrorText("");
  }

  return (
    <section
      id="newsletter"
      data-testid="newsletter3-section"
      aria-labelledby="newsletter-heading"
      className="relative overflow-hidden border-b border-[#E6E1EC] bg-[#F7F5F2] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Interactive signup & track selector */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col"
          >
            <div className="inline-flex self-start items-center gap-2 rounded-full border border-[#E6E1EC]/35 bg-[#E8DFF0] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5F4A8B]">
              <Feather className="h-3.5 w-3.5 text-[#5F4A8B]" aria-hidden="true" />
              <span>The Hirevix Signal Brief</span>
            </div>

            <h2
              id="newsletter-heading"
              className="mt-4 font-display text-3xl font-bold leading-[1.12] tracking-[-0.02em] text-[#28252D] sm:text-4xl"
            >
              One calm dispatch a week, addressed directly to your craft.
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-[#575163] sm:text-base">
              Practical teardowns on deterministic ATS structure, crisp STAR storytelling, and disciplined job-search calibration, with zero fluff or inbox noise.
            </p>

            <form
              onSubmit={handleSubscribe}
              noValidate
              className="mt-6 flex-1 flex flex-col justify-between rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-5 shadow-sm sm:p-6"
            >
              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="newsletter-name"
                    className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#28252D]"
                  >
                    Your name
                  </label>
                  <input
                    id="newsletter-name"
                    data-testid="newsletter-name-input"
                    type="text"
                    value={name}
                    onChange={handleNameChange}
                    placeholder="Maya Nair"
                    autoComplete="name"
                    className="mt-1.5 h-11 w-full rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3.5 text-sm text-[#28252D] placeholder-[#575163] transition focus:border-[#5F4A8B] focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#5F4A8B]/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="newsletter-email"
                    className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#28252D]"
                  >
                    Email address
                  </label>
                  <div className="relative mt-1.5">
                    <Mail
                      className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7E778B]"
                      aria-hidden="true"
                    />
                    <input
                      id="newsletter-email"
                      data-testid="newsletter-email-input"
                      type="email"
                      value={email}
                      onChange={handleEmailChange}
                      placeholder="maya@scale.dev"
                      autoComplete="email"
                      aria-invalid={status === "error"}
                      aria-describedby={status === "error" ? "newsletter-error" : undefined}
                      className="h-11 w-full rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] pl-10 pr-3.5 text-sm text-[#28252D] placeholder-[#575163] transition focus:border-[#5F4A8B] focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#5F4A8B]/15"
                    />
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#28252D]">
                    Preview focus
                  </span>
                  <div
                    role="group"
                    aria-label="Select newsletter focus track"
                    className="mt-2 flex flex-wrap gap-2"
                  >
                    {FOCUS_TRACKS.map((track) => {
                      const isActive = track.id === selectedTrackId;
                      return (
                        <button
                          key={track.id}
                          type="button"
                          onClick={() => setSelectedTrackId(track.id)}
                          aria-pressed={isActive}
                          className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                            isActive
                              ? "border-[#5F4A8B] bg-[#5F4A8B] text-white"
                              : "border-[#E6E1EC] bg-[#FFFFFF] text-[#575163] hover:border-[#5F4A8B]/40 hover:bg-[#E8DFF0]"
                          }`}
                        >
                          {track.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <button
                type="submit"
                data-testid="newsletter-submit"
                className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#5F4A8B] px-5 text-sm font-semibold text-white transition hover:bg-[#392A59] focus:outline-none focus:ring-2 focus:ring-[#5F4A8B] focus:ring-offset-2"
              >
                <span>
                  {status === "subscribed" ? "Addressed & Subscribed" : "Send Me the Brief"}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              {status === "error" && (
                <p
                  id="newsletter-error"
                  role="alert"
                  className="mt-3 text-xs font-medium text-[#991B1B]"
                >
                  {errorText}
                </p>
              )}

              {status === "subscribed" && (
                <div
                  role="status"
                  className="mt-3 flex items-start gap-2 rounded-xl border border-[#E6E1EC] bg-[#E8DFF0] px-3.5 py-2.5 text-xs font-medium text-[#5F4A8B]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5F4A8B]" aria-hidden="true" />
                  <span>
                    Subscribed for <strong>{greetingName}</strong> ({trimmedEmail}). Your next{" "}
                    {activeTrack.label} issue is queued.
                  </span>
                </div>
              )}

              <p className="mt-3 text-[11px] text-[#7E778B]">
                Weekly cadence. One-click unsubscribe anytime, never shared with third parties.
              </p>
            </form>
          </motion.div>

          {/* Right column: Editorial letter preview addressed live as you type */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex flex-col"
          >
            <div
              data-testid="newsletter-letter-preview"
              aria-live="polite"
              className="h-full flex flex-col overflow-hidden rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] shadow-[0_24px_60px_-28px_rgba(0,0,0,0.18)]"
            >
              {/* Top letterpress header strip (Velvet Aubergine) */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#7966A0] bg-gradient-to-r from-[#392A59] to-[#442231] px-5 py-3.5 text-white sm:px-7">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#CFC7DC] font-display text-xs font-bold tracking-wider text-[#392A59]">
                    HX
                  </span>
                  <div className="leading-tight">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#CFC7DC]">
                      Hirevix Dispatch · No. 42
                    </p>
                    <p className="text-xs text-[#E6E1EC]/85">Live Stationery Preview</p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[11px] font-medium text-[#CFC7DC]">
                  <Sparkles className="h-3 w-3 text-[#CFC7DC]" aria-hidden="true" />
                  {status === "subscribed"
                    ? "Queued for Delivery"
                    : hasRecipientInput
                      ? "Addressing Live"
                      : "Type to Address"}
                </span>
              </div>

              {/* Envelope / recipient metadata block */}
              <div className="border-b border-[#E6E1EC] bg-[#FFFFFF] px-5 py-4 sm:px-7">
                <dl className="space-y-2 text-xs sm:text-[13px]">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <dt className="w-16 shrink-0 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7E778B]">
                      To
                    </dt>
                    <dd className="min-w-0 flex-1 break-words font-medium text-[#28252D]">
                      <span>{envelopeRecipient}</span>{" "}
                      <span className="font-mono text-xs text-[#575163]">
                        {trimmedEmail ? `<${trimmedEmail}>` : "<your-email@domain.com>"}
                      </span>
                    </dd>
                  </div>

                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <dt className="w-16 shrink-0 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7E778B]">
                      Track
                    </dt>
                    <dd className="min-w-0 flex-1 font-medium text-[#5F4A8B]">
                      {activeTrack.label}
                    </dd>
                  </div>

                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <dt className="w-16 shrink-0 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7E778B]">
                      Subject
                    </dt>
                    <dd className="min-w-0 flex-1 font-semibold text-[#28252D]">
                      {activeTrack.subject}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Editorial letter body */}
              <div className="flex-1 flex flex-col justify-between px-5 py-6 sm:px-8 sm:py-7">
                <div>
                  <p className="font-heading font-semibold text-xl text-[#5F4A8B] sm:text-2xl m-0">
                    Dear {greetingName},
                  </p>

                <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-[#575163] sm:text-[15px]">
                  <p>{activeTrack.openingHighlight}</p>

                  <div className="rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] p-4">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5F4A8B]">
                      In This Week&apos;s Dispatch
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#28252D]">
                      {activeTrack.keyTakeaway}
                    </p>
                  </div>

                  <p className="text-[#575163]">{activeTrack.closingNote}</p>
                </div>
                </div>

                {/* Stationery signature footer */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E6E1EC] pt-4 text-xs text-[#7E778B]">
                  <div>
                    <p className="font-semibold text-[#28252D]">With precision,</p>
                    <p>Hirevix Editorial Desk · Craft &amp; Signal Dispatch</p>
                  </div>
                  <div className="rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] px-3 py-1.5 font-mono text-[11px] font-medium text-[#5F4A8B]">
                    {trimmedEmail ? `Addressed -> ${trimmedEmail}` : "Preview -> Ready"}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default HomeNewsletterSection;
