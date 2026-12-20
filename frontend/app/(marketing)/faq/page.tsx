"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search, HelpCircle, ArrowRight, ShieldCheck } from "lucide-react";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";
import { Accordion, AccordionItem } from "@/src/components/ui/Accordion";

interface FaqEntry extends AccordionItem {
  category: "Account" | "Resume & ATS" | "Billing" | "Privacy & Data";
}

const ALL_FAQS: FaqEntry[] = [
  {
    id: "acc-1",
    category: "Account",
    title: "How do I start using Hirevix without a credit card?",
    content:
      "Create a free account with email or Google sign-in. The Free tier gives you A4 Resume Studio access, baseline 28-point ATS diagnostics, public template browsing, and job pipeline tracking with zero card required.",
  },
  {
    id: "acc-2",
    category: "Account",
    title: "What happens to my resumes if I stay on or return to Free?",
    content:
      "Your documents, skill milestones, and saved items remain intact in your account. You can always view and export your existing work on the Free tier.",
  },
  {
    id: "ats-1",
    category: "Resume & ATS",
    title: "How does Hirevix compute ATS compatibility scores?",
    content:
      "Hirevix runs a deterministic 28-point check inspecting reading order, structural headings, contact parseability, quantified impact density, and keyword overlap against a target job description. Scores reflect structural and keyword checks rather than a guarantee of recruiter selection.",
  },
  {
    id: "ats-2",
    category: "Resume & ATS",
    title: "Does AI rewrite or invent resume claims automatically?",
    content:
      "No. Suggestions appear side-by-side in a review diff grounded strictly in facts you provide. Nothing is written to your document without explicit accept/edit confirmation, and zero employers, degrees, or numbers are invented.",
  },
  {
    id: "ats-3",
    category: "Resume & ATS",
    title: "Which formats do Resume Studio exports support?",
    content:
      "Resume Studio exports clean selectable vector A4 PDFs designed for parser compatibility with Workday, Greenhouse, Lever, and iCIMS.",
  },
  {
    id: "bill-1",
    category: "Billing",
    title: "Are Pro subscriptions billed with automatic recurring charges?",
    content:
      "No. Pro (₹99 / 30 days) and Pro Plus (₹199 / 30 days) support transparent UPI / QR and card payments verified cleanly without automatic lock-in auto-debits.",
  },
  {
    id: "bill-2",
    category: "Billing",
    title: "How long does UPI UTR payment verification take?",
    content:
      "Submit your 12-digit UTR reference after completing payment inside the Pricing dialog. Verified receipts activate Pro immediately upon confirmation by the Finance verification queue.",
  },
  {
    id: "priv-1",
    category: "Privacy & Data",
    title: "Who can view my resumes, interview transcripts, and saved jobs?",
    content:
      "Your workspace data stays private to your account. We do not sell candidate resumes to third-party recruiters or external brokers.",
  },
];

const CATEGORIES = ["All", "Account", "Resume & ATS", "Billing", "Privacy & Data"] as const;

export default function FaqPage() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>("All");

  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_FAQS.filter((item) => {
      const catOk = selectedCategory === "All" || item.category === selectedCategory;
      const queryOk =
        !q ||
        (typeof item.title === "string" && item.title.toLowerCase().includes(q)) ||
        (typeof item.content === "string" && item.content.toLowerCase().includes(q));
      return catOk && queryOk;
    });
  }, [query, selectedCategory]);

  return (
    <div className="min-h-screen flex flex-col bg-page text-ink-950 font-sans">
      <MarketingNavbar />

      <main id="main-content" className="flex-1">
        <section className="relative isolate overflow-hidden py-8 sm:py-10 border-b border-line bg-page">
          <HomeHeroBackdrop mode="mesh" />
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8DFF0] border border-[#E6E1EC]/35 text-[#5F4A8B] text-[11px] font-mono font-bold uppercase tracking-wider mb-4">
              <HelpCircle className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>Frequently Asked Questions</span>
            </div>
            <h1 className="font-display font-bold text-3xl sm:text-5xl tracking-tight text-ink-950 m-0">
              Clear answers, zero fine print.
            </h1>
            <p className="text-base text-ink-700 mt-3 max-w-2xl mx-auto m-0">
              Everything about ATS diagnostic scope, resume ownership, transparent UPI billing, and privacy controls.
            </p>

            {/* Search Input */}
            <div className="mt-8 max-w-xl mx-auto relative">
              <Search className="w-4 h-4 text-ink-500 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search questions (e.g., ATS, UTR, PDF export)..."
                aria-label="Search FAQ"
                className="w-full h-11 pl-11 pr-4 rounded-[12px] bg-surface border border-line text-sm text-ink-950 placeholder:text-ink-500 focus:outline-none focus:border-forest-900 focus:ring-2 focus:ring-forest-900/15"
              />
            </div>

            {/* Category Tabs */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-[10px] text-xs font-semibold border cursor-pointer transition-colors ${
                      active
                        ? "bg-forest-900 text-white border-forest-900"
                        : "bg-surface text-ink-700 border-line hover:border-forest-300"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            {filteredFaqs.length > 0 ? (
              <div className="rounded-[20px] bg-surface border border-line p-6 sm:p-8 shadow-level-1">
                <Accordion
                  items={filteredFaqs}
                  defaultExpanded={[filteredFaqs[0].id]}
                  variant="divider"
                />
              </div>
            ) : (
              <div className="rounded-[20px] bg-surface border border-line p-10 text-center space-y-3">
                <p className="text-sm font-semibold text-ink-950 m-0">
                  No questions matched “{query}”.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setSelectedCategory("All");
                  }}
                  className="px-4 py-2 rounded-[10px] bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs font-semibold border-none cursor-pointer"
                >
                  Reset Search
                </button>
              </div>
            )}

            {/* Escalation Card */}
            <div className="rounded-[20px] bg-[#F7F5F2] text-[#28252D] border border-[#E6E1EC] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1.5 text-left">
                <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[#5F4A8B] uppercase tracking-wider font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Still need help?
                </div>
                <h2 className="font-display font-bold text-xl text-[#28252D] m-0">
                  Reach our Candidate Support Desk directly
                </h2>
                <p className="text-xs sm:text-sm text-[#575163] m-0">
                  Send account, ATS parsing, or payment verification questions anytime.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 shrink-0">
                <Link
                  href="/help"
                  className="inline-flex items-center gap-1.5 h-10 px-4 rounded-[10px] bg-[#FFFFFF] hover:bg-[#E8DFF0] text-[#28252D] border border-[#E6E1EC] text-xs font-semibold no-underline"
                >
                  <span>Help Guides</span>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 h-10 px-4 rounded-[10px] bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs font-semibold no-underline"
                >
                  <span>Contact Support</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <HirevixFooter />
    </div>
  );
}
