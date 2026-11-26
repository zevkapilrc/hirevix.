"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, ChevronDown, ArrowRight, Sparkles, HelpCircle } from "lucide-react";

export default function HomepagePricingAndFAQ() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const pricingTiers = [
    {
      name: "Free",
      price: "₹0",
      cadence: "forever",
      description: "Everything you need to build ATS-tested resumes and analyze content gaps.",
      features: [
        "Full access to 15+ ATS templates",
        "Deterministic ATS score diagnostic",
        "Standard vector PDF exports",
        "Basic interview question bank",
      ],
      ctaText: "Get Started Free",
      ctaHref: "/resume/builder",
      isPro: false,
    },
    {
      name: "Pro",
      price: "₹99",
      cadence: "per month",
      description: "Complete AI career intelligence suite for active job search and transitions.",
      features: [
        "Unlimited AI bullet & summary optimization",
        "Automated 1-click job tailoring",
        "Deep 28-point parser diagnostic",
        "Full AI mock interview with STAR rubric grading",
        "Real-time compensation benchmark intel",
      ],
      ctaText: "Start Pro Plan",
      ctaHref: "/pricing",
      isPro: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      cadence: "institutional licensing",
      description: "For colleges, placement cells, and enterprise talent acquisition teams.",
      features: [
        "Cohort resume scoring & analytics dashboard",
        "Custom institutional branding & templates",
        "Automated candidate verification screening",
        "Dedicated account manager & SLA",
      ],
      ctaText: "Contact Enterprise",
      ctaHref: "/enterprise",
      isPro: false,
    },
  ];

  const faqs = [
    {
      q: "Is Hyrevix free?",
      a: "Yes. Hyrevix provides a comprehensive Free tier that includes building and exporting resumes with our full library of 15+ ATS-compliant templates, basic diagnostic scoring, and document editing with zero credit card required.",
    },
    {
      q: "Can I import my existing resume?",
      a: "Yes. You can upload any existing PDF or DOCX resume. Our parser extracts your experience, education, skills, and contact details and maps them into your shared normalized profile so you can instantly switch into any template.",
    },
    {
      q: "Are Hyrevix resumes ATS-friendly?",
      a: "Yes. Every Hyrevix template is strictly designed to remain 100% ATS-readable. We do not flatten text into images or canvas. All text remains selectable vector elements verified against 28 parsing rules used by Workday, Taleo, Greenhouse, and Lever.",
    },
    {
      q: "Can I switch templates without losing my data?",
      a: "Absolutely. All 15 templates consume the identical normalized data model. You can switch between Double Column, Ivy League, Timeline, Elegant, or Classic in the Resume Builder at any time without losing a single bullet point or date.",
    },
    {
      q: "Can AI write my resume?",
      a: "Hyrevix uses AI as a precision co-pilot rather than a hallucination engine. It assists you by turning passive task statements into quantified, high-impact achievements, suggesting relevant industry keywords, and ensuring your accomplishments are clearly communicated.",
    },
    {
      q: "Can I tailor my resume to a specific job?",
      a: "Yes. In the Job Tailoring module, you can paste any target job description. Hyrevix highlights matching keywords, identifies critical skill gaps, and recommends targeted resume bullet tweaks tailored directly to that role.",
    },
    {
      q: "Can I download my resume as a PDF?",
      a: "Yes. You can export pixel-perfect, industry-standard A4 and US Letter PDFs with selectable text, correct margins, and intelligent page breaks that prevent awkward section splits.",
    },
    {
      q: "Does Hyrevix support students and new graduates?",
      a: "Yes. We offer specialized layouts for campus placement, templates that emphasize academic coursework and hackathons, and mock interview tools tailored for first-round campus hiring loops.",
    },
    {
      q: "Does Hyrevix support experienced professionals?",
      a: "Yes. Senior leaders, product managers, and software architects can leverage executive templates (like Crest, Elegant, and Modern), strategic compensation benchmarks, and advanced leadership interview preparation.",
    },
    {
      q: "Can organizations use Hyrevix?",
      a: "Yes. Universities, placement cells, and corporate recruitment teams use Hyrevix Enterprise to manage cohort resume analytics, standardize applicant evaluations, and streamline career readiness outcomes.",
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-[var(--hx-bg-band)] border-b border-[var(--hx-border)]">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        
        {/* ── PART 1: COMPACT PRICING PREVIEW ── */}
        <div className="max-w-2xl mx-auto text-center mb-12">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--hx-primary)] block mb-2.5">
            Transparent Investment
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-black text-[var(--hx-text)] tracking-tight leading-[1.15] mb-3">
            Simple, honest pricing.
          </h2>
          <p className="text-base text-[var(--hx-text-2)]">
            Start free without a credit card. Upgrade only when you need deep AI intelligence.
          </p>
        </div>

        {/* 3 Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-16">
          {pricingTiers.map((tier) => (
            <div
              key={tier.name}
              className={`rounded-[var(--hx-radius)] p-7 text-left flex flex-col justify-between transition-all duration-200 ${
                tier.isPro
                  ? "bg-[var(--hx-primary-soft)] border-2 border-[var(--hx-primary)] shadow-md relative"
                  : "bg-white border border-[var(--hx-border)] hover:border-[var(--hx-primary-border)] shadow-[var(--hx-shadow-sm)]"
              }`}
            >
              {tier.isPro && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-[var(--hx-primary)] text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-xs">
                  Most Popular
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-bold text-[var(--hx-text)]">{tier.name}</h3>
                </div>

                <div className="flex items-baseline gap-1.5 mb-3">
                  <span className="text-3xl sm:text-4xl font-black text-[var(--hx-text)] tracking-tight">
                    {tier.price}
                  </span>
                  <span className="text-xs font-medium text-[var(--hx-text-muted)] font-mono">
                    / {tier.cadence}
                  </span>
                </div>

                <p className="text-xs text-[var(--hx-text-2)] leading-relaxed mb-6">
                  {tier.description}
                </p>

                <div className="space-y-2.5 mb-8">
                  {tier.features.map((feat) => (
                    <div key={feat} className="flex items-start gap-2 text-xs text-[var(--hx-text)]">
                      <Check size={14} className="text-[var(--hx-success)] shrink-0 mt-0.5" />
                      <span className="leading-snug">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Link
                  href={tier.ctaHref}
                  className={`no-underline w-full py-3 px-4 rounded-lg text-xs font-semibold tracking-tight inline-flex items-center justify-center gap-1.5 transition-all text-center ${
                    tier.isPro
                      ? "bg-[var(--hx-primary)] hover:bg-[var(--hx-primary-hover)] active:bg-[var(--hx-primary-active)] text-white shadow-xs"
                      : "bg-white text-[var(--hx-primary)] border border-[var(--hx-btn2-border)] hover:bg-[var(--hx-primary-soft)] hover:border-[var(--hx-primary)]"
                  }`}
                >
                  <span>{tier.ctaText}</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Pricing link to full details */}
        <div className="text-center mb-24">
          <Link
            href="/pricing"
            className="no-underline text-xs font-bold text-[var(--hx-link)] hover:text-[var(--hx-link-hover)] hover:underline inline-flex items-center gap-1"
          >
            <span>View detailed feature matrix and campus discounts</span>
            <ArrowRight size={13} />
          </Link>
        </div>

        {/* ── PART 2: FAQ ACCORDION ── */}
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--hx-text-muted)] block mb-2">
              Frequently Asked Questions
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[var(--hx-text)] tracking-tight">
              Everything you need to know.
            </h2>
          </div>

          <div className="space-y-3 text-left">
            {faqs.map((item, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={item.q}
                  className="rounded-[var(--hx-radius)] border border-[var(--hx-border)] overflow-hidden transition-colors bg-white shadow-[var(--hx-shadow-sm)]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="w-full flex items-center justify-between p-5 text-left text-sm font-bold text-[var(--hx-text)] hover:text-[var(--hx-primary)] transition-colors cursor-pointer bg-white"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      size={16}
                      className={`text-[var(--hx-text-muted)] transition-transform duration-200 shrink-0 ml-3 ${
                        isOpen ? "rotate-180 text-[var(--hx-primary)]" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="p-5 pt-0 text-xs sm:text-sm text-[var(--hx-text-2)] leading-relaxed bg-white border-t border-[var(--hx-border-light)]">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
