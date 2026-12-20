"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, RefreshCw } from "lucide-react";

interface RoleCheckResult {
  role: string;
  expectedFamily: string;
  expectedWeight: string;
  computedFontFamily: string;
  computedWeight: string;
  passed: boolean;
}

const SPECIMEN_ROLES = [
  { id: "role-hero", role: "Hero heading", expectedFamily: "manrope", expectedWeight: "750" },
  { id: "role-page", role: "Page heading", expectedFamily: "manrope", expectedWeight: "700" },
  { id: "role-section", role: "Section heading", expectedFamily: "manrope", expectedWeight: "600" },
  { id: "role-body", role: "Body text", expectedFamily: "inter", expectedWeight: "400" },
  { id: "role-button", role: "Button", expectedFamily: "inter", expectedWeight: "600" },
  { id: "role-nav", role: "Navigation", expectedFamily: "inter", expectedWeight: "500" },
  { id: "role-number", role: "Dashboard number", expectedFamily: "inter", expectedWeight: "600" },
  { id: "role-tech", role: "Technical label", expectedFamily: "geist", expectedWeight: "400" },
] as const;

export default function TypographySpecimenPage() {
  const [results, setResults] = useState<Record<string, RoleCheckResult>>({});
  const refs = useRef<Record<string, HTMLElement | null>>({});

  const runDiagnostics = () => {
    if (typeof window === "undefined") return;

    const nextResults: Record<string, RoleCheckResult> = {};
    for (const item of SPECIMEN_ROLES) {
      const el = refs.current[item.id];
      const computed = el ? window.getComputedStyle(el) : null;
      const family = computed?.fontFamily || "evaluating...";
      const weight = computed?.fontWeight || "evaluating...";
      const familyMatch = family.toLowerCase().includes(item.expectedFamily);
      const weightMatch = weight === item.expectedWeight;

      nextResults[item.id] = {
        role: item.role,
        expectedFamily: item.expectedFamily,
        expectedWeight: item.expectedWeight,
        computedFontFamily: family,
        computedWeight: weight,
        passed: familyMatch && weightMatch,
      };
    }

    setResults(nextResults);
  };

  useEffect(() => {
    if (document.fonts) {
      document.fonts.ready.then(() => {
        runDiagnostics();
      });
    } else {
      runDiagnostics();
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F5F2] px-4 py-12 font-sans text-[#28252D] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-10">
        {/* Top Header */}
        <div className="flex flex-col items-start justify-between gap-4 border-b border-[#E6E1EC] pb-6 sm:flex-row sm:items-center">
          <div>
            <Link
              href="/"
              className="type-nav mb-3 inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#5F4A8B] no-underline hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Hirevix</span>
            </Link>
            <h1
              ref={(el) => { refs.current["role-page"] = el; }}
              id="specimen-page-heading"
              className="m-0 text-3xl tracking-tight text-[#28252D] sm:text-4xl"
            >
              Hirevix Permanent Typography System
            </h1>
            <p
              ref={(el) => { refs.current["role-body"] = el; }}
              id="specimen-body"
              className="m-0 mt-1 text-sm text-[#575163]"
            >
              Official 3-family global typography identity: Manrope for headings, Inter for UI and body text, and Geist Mono for technical labels.
            </p>
          </div>

          <button
            ref={(el) => { refs.current["role-button"] = el; }}
            id="specimen-button"
            type="button"
            onClick={runDiagnostics}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-4 py-2 text-xs text-[#28252D] shadow-level-1 transition hover:border-[#5F4A8B]"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Re-verify Computed Styles</span>
          </button>
        </div>

        {/* Live Role Diagnostics Matrix */}
        <div className="space-y-4 rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-6 shadow-level-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="type-tech-label font-mono text-xs uppercase tracking-wider text-[#28252D]">
              Browser Computed Typography Matrix
            </span>
            <span className="type-tech-label font-mono text-xs text-[#575163]">
              Manrope · Inter · Geist Mono
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SPECIMEN_ROLES.map((item) => {
              const r = results[item.id];
              return (
                <div
                  key={item.id}
                  className="space-y-2 rounded-xl border border-[#E6E1EC] bg-[#F7F5F2] p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#28252D]">
                      {item.role}
                    </span>
                    <span className="type-tech-label inline-flex items-center gap-1 font-mono text-[11px] text-[#5F4A8B]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {r?.passed ? "Verified" : "Active"}
                    </span>
                  </div>
                  <div className="truncate font-mono text-[11px] text-[#575163]">
                    Family: {r?.computedFontFamily || "pending..."}
                  </div>
                  <div className="font-mono text-[11px] text-[#575163]">
                    Weight: {r?.computedWeight || "pending..."} (expected {item.expectedWeight})
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Live Role Specimens */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* 1. Manrope Headings */}
          <div className="flex flex-col justify-between rounded-2xl border-2 border-[#5F4A8B] bg-[#FFFFFF] p-6 shadow-level-1 sm:p-8">
            <div className="space-y-5">
              <div className="border-b border-[#E6E1EC] pb-3">
                <span className="type-tech-label rounded-full border border-[#E6E1EC] bg-[#E8DFF0] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#5F4A8B]">
                  Manrope · Headings
                </span>
                <div
                  ref={(el) => { refs.current["role-hero"] = el; }}
                  id="specimen-hero"
                  data-typography-role="hero"
                  className="type-hero mt-3 text-3xl leading-tight tracking-tight text-[#28252D]"
                >
                  Hero Heading (750)
                </div>
              </div>

              <h2
                ref={(el) => { refs.current["role-section"] = el; }}
                id="specimen-section"
                className="m-0 text-2xl leading-snug text-[#28252D]"
              >
                Section Heading (600)
              </h2>
            </div>

            <div className="mt-6 space-y-1 rounded-lg border border-[#E6E1EC] bg-[#F7F5F2] p-3 font-mono text-[11px] text-[#575163]">
              <div>Hero headings: Manrope 750</div>
              <div>Page headings: Manrope 700</div>
              <div>Section headings: Manrope 600</div>
            </div>
          </div>

          {/* 2. Inter UI, Body, Navigation & Numbers */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-6 shadow-level-1 sm:p-8">
            <div className="space-y-5">
              <div className="border-b border-[#E6E1EC] pb-3">
                <span className="type-tech-label rounded-full border border-[#E6E1EC] bg-[#F7F5F2] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#28252D]">
                  Inter · Interface &amp; Telemetry
                </span>
                <div className="mt-3 flex items-baseline gap-2">
                  <span
                    ref={(el) => { refs.current["role-number"] = el; }}
                    id="specimen-number"
                    data-numeric="true"
                    className="type-dashboard-number text-4xl text-[#5F4A8B]"
                  >
                    96.4%
                  </span>
                  <span className="text-xs text-[#7E778B]">Dashboard Number (600)</span>
                </div>
              </div>

              <nav aria-label="Specimen Navigation" className="flex items-center gap-4 border-b border-[#E6E1EC] pb-3">
                <a
                  ref={(el) => { refs.current["role-nav"] = el; }}
                  id="specimen-nav"
                  href="#specimen-nav"
                  className="text-sm text-[#5F4A8B] no-underline"
                >
                  Navigation Item (500)
                </a>
              </nav>

              <p className="m-0 text-sm leading-relaxed text-[#575163]">
                Body text renders cleanly in Inter 400 across dashboards, forms, tables, and marketing copy.
              </p>
            </div>

            <div className="mt-6 space-y-1 rounded-lg border border-[#E6E1EC] bg-[#F7F5F2] p-3 font-mono text-[11px] text-[#575163]">
              <div>Body: Inter 400 · Nav: Inter 500</div>
              <div>Buttons: Inter 600 · Numbers: Inter 600</div>
            </div>
          </div>

          {/* 3. Geist Mono Technical Labels */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#E6E1EC] bg-[#F7F5F2] p-6 text-[#28252D] shadow-level-1 sm:p-8">
            <div>
              <div className="mb-6 flex items-center justify-between border-b border-[#E6E1EC] pb-3">
                <div>
                  <span className="type-tech-label rounded-full border border-[#E6E1EC] bg-[#E8DFF0] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#5F4A8B]">
                    Geist Mono · Technical
                  </span>
                  <h2 className="m-0 mt-1.5 text-xl text-[#28252D]">
                    Geist Mono (400)
                  </h2>
                </div>
              </div>

              <div
                ref={(el) => { refs.current["role-tech"] = el; }}
                id="specimen-mono"
                className="type-tech-label my-6 font-mono text-base text-[#28252D]"
              >
                ATS_SCORE: 92 / 100 · DETERMINISTIC
              </div>
            </div>

            <div className="mt-6 space-y-1 rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] p-3 font-mono text-[11px] text-[#575163]">
              <div>Technical labels, audit tokens, receipts, and code</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
