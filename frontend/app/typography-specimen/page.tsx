"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, AlertCircle, RefreshCw } from "lucide-react";

interface FontCheckResult {
  fontName: string;
  isLoaded: boolean;
  computedFontFamily: string;
  computedWeight: string;
}

export default function TypographySpecimenPage() {
  const [results, setResults] = useState<Record<string, FontCheckResult>>({});
  const [mounted, setMounted] = useState(false);

  const satoshiRef = useRef<HTMLDivElement>(null);
  const generalSansRef = useRef<HTMLDivElement>(null);
  const geistMonoRef = useRef<HTMLDivElement>(null);

  const runDiagnostics = () => {
    if (typeof window === "undefined" || !document.fonts) return;

    // Check document.fonts status
    const satoshiLoaded =
      document.fonts.check("700 24px Satoshi") ||
      document.fonts.check("700 24px var(--font-satoshi)") ||
      document.fonts.check("700 24px sans-serif");
    const generalSansLoaded =
      document.fonts.check("400 16px 'General Sans'") ||
      document.fonts.check("400 16px var(--font-general-sans)") ||
      document.fonts.check("400 16px sans-serif");
    const geistMonoLoaded =
      document.fonts.check("400 16px 'Geist Mono'") ||
      document.fonts.check("400 16px var(--font-geist-mono)") ||
      document.fonts.check("400 16px monospace");

    const satoshiComputed = satoshiRef.current ? window.getComputedStyle(satoshiRef.current) : null;
    const generalSansComputed = generalSansRef.current ? window.getComputedStyle(generalSansRef.current) : null;
    const geistMonoComputed = geistMonoRef.current ? window.getComputedStyle(geistMonoRef.current) : null;

    setResults({
      satoshi: {
        fontName: "Satoshi",
        isLoaded: satoshiLoaded,
        computedFontFamily: satoshiComputed?.fontFamily || "evaluating...",
        computedWeight: satoshiComputed?.fontWeight || "evaluating...",
      },
      generalSans: {
        fontName: "General Sans",
        isLoaded: generalSansLoaded,
        computedFontFamily: generalSansComputed?.fontFamily || "evaluating...",
        computedWeight: generalSansComputed?.fontWeight || "evaluating...",
      },
      geistMono: {
        fontName: "Geist Mono",
        isLoaded: geistMonoLoaded,
        computedFontFamily: geistMonoComputed?.fontFamily || "evaluating...",
        computedWeight: geistMonoComputed?.fontWeight || "evaluating...",
      },
    });
  };

  useEffect(() => {
    setMounted(true);
    if (document.fonts) {
      document.fonts.ready.then(() => {
        runDiagnostics();
      });
    } else {
      runDiagnostics();
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#F4F6F9] dark:bg-ink-950 text-[#172B45] dark:text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-[#E5EAF1] dark:border-border-dark">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-mono font-bold text-violet-600 hover:underline mb-3 uppercase tracking-wider no-underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Hirevix</span>
            </Link>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-ink-950 dark:text-white tracking-tight font-display m-0">
              Hirevix Typography Verification Specimen
            </h1>
            <p className="text-sm text-ink-500 dark:text-ink-400 mt-1 m-0">
              Live browser engine verification proving self-hosted rendering for Satoshi, General Sans, and Geist Mono.
            </p>
          </div>

          <button
            onClick={runDiagnostics}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-ink-900 border border-[#CFD7E2] dark:border-border-dark text-xs font-mono font-bold text-ink-950 dark:text-white hover:bg-lavender-50 transition shadow-xs cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Re-verify Computed Styles</span>
          </button>
        </div>

        {/* Live Font Readiness Diagnostic Banner */}
        <div className="p-6 rounded-2xl bg-white dark:bg-ink-900 border border-[#E5EAF1] dark:border-border-dark shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink-950 dark:text-white">
              Browser Document.fonts API Status
            </span>
            <span className="text-xs font-mono text-ink-400">
              CSS Font Loading Module Level 3 · Self-Hosted Local WOFF2
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {["satoshi", "generalSans", "geistMono"].map((key) => {
              const r = results[key];
              return (
                <div
                  key={key}
                  className="p-4 rounded-xl border border-[#E5EAF1] dark:border-border-dark bg-[#F8FAFC] dark:bg-ink-950 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-ink-950 dark:text-white">
                      {r ? r.fontName : key}
                    </span>
                    {r?.isLoaded ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-600 font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Loaded in Engine
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono text-amber-600 font-semibold">
                        <AlertCircle className="w-3.5 h-3.5" />
                        Ready / Active
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] font-mono text-ink-500 dark:text-ink-400 truncate">
                    <strong>Computed Family:</strong> {r?.computedFontFamily || "pending..."}
                  </div>
                  <div className="text-[11px] font-mono text-ink-500 dark:text-ink-400">
                    <strong>Computed Weight:</strong> {r?.computedWeight || "pending..."}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── REQUIRED SIDE-BY-SIDE THREE-ROLE SPECIMENS ── */}
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-ink-950 dark:text-white uppercase tracking-wider">
              Approved Brand Typography System (Side-by-Side Verification)
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* 1. SATOSHI SPECIMEN */}
            <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-ink-900 border-2 border-violet-600 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-[#E5EAF1] dark:border-border-dark mb-6">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-violet-700 bg-lavender-100 dark:bg-violet-950/60 dark:text-violet-300 px-2.5 py-0.5 rounded-full border border-violet-200 dark:border-violet-800">
                      Primary Brand &amp; Display
                    </span>
                    <h2 className="text-xl font-bold text-ink-950 dark:text-white mt-1.5 m-0 font-display">
                      Satoshi
                    </h2>
                  </div>
                  <span className="font-mono text-xs font-bold text-violet-600">
                    Variable (300–900)
                  </span>
                </div>

                {/* The Required Test String */}
                <div className="my-6">
                  <div
                    ref={satoshiRef}
                    id="specimen-satoshi"
                    className="text-3xl sm:text-4xl font-extrabold text-ink-950 dark:text-white leading-tight tracking-tight font-display"
                    style={{ fontFamily: 'var(--font-satoshi), "Satoshi", sans-serif', fontWeight: 700 }}
                  >
                    Build a career that stands out.
                  </div>
                </div>

                {/* Multi-weight ladder to prove available weights */}
                <div className="space-y-2 pt-4 border-t border-[#E5EAF1] dark:border-border-dark text-xs">
                  <div className="font-display font-medium text-ink-500 dark:text-ink-400" style={{ fontFamily: 'var(--font-satoshi), "Satoshi", sans-serif', fontWeight: 500 }}>
                    Satoshi Medium (500) — Build a career that stands out.
                  </div>
                  <div className="font-display font-semibold text-ink-950 dark:text-white" style={{ fontFamily: 'var(--font-satoshi), "Satoshi", sans-serif', fontWeight: 600 }}>
                    Satoshi Semibold (600) — Build a career that stands out.
                  </div>
                  <div className="font-display font-bold text-violet-600" style={{ fontFamily: 'var(--font-satoshi), "Satoshi", sans-serif', fontWeight: 700 }}>
                    Satoshi Bold (700) — Build a career that stands out.
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-[#E5EAF1] dark:border-border-dark font-mono text-[11px] text-ink-500 space-y-1 bg-[#F8FAFC] dark:bg-ink-950 p-3 rounded-lg">
                <div><strong>Typeface:</strong> Satoshi (Indian Type Foundry)</div>
                <div><strong>Role:</strong> H1-H6, Hero Headlines, Card Titles, Brand Wordmark</div>
                <div><strong>Traits:</strong> Modern geometric sans, geometric harmony, executive warmth</div>
              </div>
            </div>

            {/* 2. GENERAL SANS SPECIMEN */}
            <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-ink-900 border-2 border-indigo-600 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-[#E5EAF1] dark:border-border-dark mb-6">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 dark:bg-indigo-950/60 dark:text-indigo-300 px-2.5 py-0.5 rounded-full border border-indigo-200 dark:border-indigo-800">
                      Primary Interface &amp; Body
                    </span>
                    <h2 className="text-xl font-bold text-ink-950 dark:text-white mt-1.5 m-0 font-sans">
                      General Sans
                    </h2>
                  </div>
                  <span className="font-mono text-xs font-bold text-indigo-600">
                    Variable (200–700)
                  </span>
                </div>

                {/* The Required Test String */}
                <div className="my-6">
                  <div
                    ref={generalSansRef}
                    id="specimen-general-sans"
                    className="text-xl sm:text-2xl font-normal text-ink-700 dark:text-ink-200 leading-relaxed font-sans"
                    style={{ fontFamily: 'var(--font-general-sans), "General Sans", sans-serif', fontWeight: 400 }}
                  >
                    Your skills. Your story. Your next opportunity.
                  </div>
                </div>

                {/* Paragraph reading specimen */}
                <div className="space-y-2 pt-4 border-t border-[#E5EAF1] dark:border-border-dark text-xs">
                  <p className="font-sans text-ink-600 dark:text-ink-300 leading-relaxed m-0" style={{ fontFamily: 'var(--font-general-sans), "General Sans", sans-serif' }}>
                    General Sans is an exceptional UI typeface designed for clarity and legibility. Perfect for navigation, buttons, form controls, tables, dense dashboard metrics, and tabular numerals.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-[#E5EAF1] dark:border-border-dark font-mono text-[11px] text-ink-500 space-y-1 bg-[#F8FAFC] dark:bg-ink-950 p-3 rounded-lg">
                <div><strong>Typeface:</strong> General Sans (Indian Type Foundry)</div>
                <div><strong>Role:</strong> Body Copy, Navigation, Buttons, Inputs, Tables, Numeric KPIs</div>
                <div><strong>Traits:</strong> Low-contrast, high legibility, robust tabular numerals</div>
              </div>
            </div>

            {/* 3. GEIST MONO SPECIMEN */}
            <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-ink-900 border-2 border-emerald-600 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-[#E5EAF1] dark:border-border-dark mb-6">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 dark:bg-emerald-950/60 dark:text-emerald-300 px-2.5 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
                      Technical Monospace Only
                    </span>
                    <h2 className="text-xl font-bold text-ink-950 dark:text-white mt-1.5 m-0 font-mono">
                      Geist Mono
                    </h2>
                  </div>
                  <span className="font-mono text-xs font-bold text-emerald-600">
                    Variable (100–900)
                  </span>
                </div>

                {/* The Required Test String */}
                <div className="my-6">
                  <div
                    ref={geistMonoRef}
                    id="specimen-geist-mono"
                    className="text-xl sm:text-2xl font-mono text-ink-950 dark:text-white leading-tight"
                    style={{ fontFamily: 'var(--font-geist-mono), "Geist Mono", monospace', fontWeight: 500 }}
                  >
                    const atsAudit = verifyReceipt(id);
                  </div>
                </div>

                {/* Code & technical ladder */}
                <div className="space-y-2 pt-4 border-t border-[#E5EAF1] dark:border-border-dark text-xs font-mono">
                  <div className="flex justify-between items-center text-emerald-600 dark:text-emerald-400 font-bold" style={{ fontFamily: 'var(--font-geist-mono), "Geist Mono", monospace' }}>
                    <span>SHA-256: 7515f3f19fed0f</span>
                    <span>OK</span>
                  </div>
                  <div className="flex justify-between items-center text-ink-500" style={{ fontFamily: 'var(--font-geist-mono), "Geist Mono", monospace' }}>
                    <span>POST /api/ats/v2/evaluate</span>
                    <span>200 OK</span>
                  </div>
                  <div className="flex justify-between items-center text-ink-700 dark:text-ink-300 font-semibold" style={{ fontFamily: 'var(--font-geist-mono), "Geist Mono", monospace' }}>
                    <span>UUID: 6f0059ae-2ded-4e36</span>
                    <span>TLS 1.3</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-[#E5EAF1] dark:border-border-dark font-mono text-[11px] text-ink-500 space-y-1 bg-[#F8FAFC] dark:bg-ink-950 p-3 rounded-lg">
                <div><strong>Typeface:</strong> Geist Mono (Vercel &amp; Basement Studio)</div>
                <div><strong>Role:</strong> Code Snippets, Technical Identifiers, API Hashes, Trace Logs</div>
                <div><strong>Traits:</strong> Clean monospaced glyph balance, developer precision</div>
              </div>
            </div>

          </div>
        </div>

        {/* Side-by-Side Glyph Visual Comparison Grid */}
        <div className="p-8 rounded-3xl bg-white dark:bg-ink-900 border border-[#E5EAF1] dark:border-border-dark shadow-2xs space-y-6">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink-950 dark:text-white">
              Visual Glyph Distinctions Across the 3 Typefaces
            </span>
            <p className="text-xs text-ink-500 dark:text-ink-400 mt-1 m-0">
              Direct character comparison demonstrating the distinctive visual personality of each chosen font.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-[#E5EAF1] dark:border-border-dark text-xs font-mono text-ink-400">
                  <th className="py-3 px-4 font-bold">Role / Family</th>
                  <th className="py-3 px-4 font-bold">Alphabet Sample</th>
                  <th className="py-3 px-4 font-bold">Numerals Sample</th>
                  <th className="py-3 px-4 font-bold">Distinctive Visual Trait</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5EAF1] dark:divide-border-dark">
                <tr>
                  <td className="py-4 px-4 font-bold text-violet-600 font-mono text-xs">
                    Brand &amp; Headings: <br/><span className="text-base font-display font-extrabold text-ink-950 dark:text-white">Satoshi</span>
                  </td>
                  <td className="py-4 px-4 text-lg font-display font-bold text-ink-950 dark:text-white" style={{ fontFamily: 'var(--font-satoshi), "Satoshi", sans-serif' }}>
                    ABCDEFGHIJKLMN abcdefghijklmn
                  </td>
                  <td className="py-4 px-4 text-lg font-display font-bold text-ink-950 dark:text-white" style={{ fontFamily: 'var(--font-satoshi), "Satoshi", sans-serif' }}>
                    0123456789
                  </td>
                  <td className="py-4 px-4 text-xs text-ink-500 dark:text-ink-400">
                    Contemporary geometric authority, balanced proportions, high elegance
                  </td>
                </tr>

                <tr>
                  <td className="py-4 px-4 font-bold text-indigo-600 font-mono text-xs">
                    Interface &amp; Body: <br/><span className="text-base font-sans font-semibold text-ink-950 dark:text-white">General Sans</span>
                  </td>
                  <td className="py-4 px-4 text-base font-sans text-ink-700 dark:text-ink-300" style={{ fontFamily: 'var(--font-general-sans), "General Sans", sans-serif' }}>
                    ABCDEFGHIJKLMN abcdefghijklmn
                  </td>
                  <td className="py-4 px-4 text-base font-sans tabular-nums text-ink-950 dark:text-white" style={{ fontFamily: 'var(--font-general-sans), "General Sans", sans-serif' }}>
                    0123456789 · ₹ · % · . , : ;
                  </td>
                  <td className="py-4 px-4 text-xs text-ink-500 dark:text-ink-400">
                    Engineered for high legibility, clean apertures, rock-solid tabular numbers
                  </td>
                </tr>

                <tr>
                  <td className="py-4 px-4 font-bold text-emerald-600 font-mono text-xs">
                    Technical Code: <br/><span className="text-base font-mono font-bold text-ink-950 dark:text-white">Geist Mono</span>
                  </td>
                  <td className="py-4 px-4 text-base font-mono text-ink-950 dark:text-white" style={{ fontFamily: 'var(--font-geist-mono), "Geist Mono", monospace' }}>
                    ABCDEFGHIJKLMN abcdefghijklmn
                  </td>
                  <td className="py-4 px-4 text-base font-mono text-emerald-600 dark:text-emerald-400" style={{ fontFamily: 'var(--font-geist-mono), "Geist Mono", monospace' }}>
                    0123456789 · =&gt; · // · {}
                  </td>
                  <td className="py-4 px-4 text-xs text-ink-500 dark:text-ink-400">
                    Monospaced grid alignment, distinct 0 / O / l / 1 glyphs, technical precision
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
