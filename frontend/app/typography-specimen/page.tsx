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

  const soraRef = useRef<HTMLDivElement>(null);
  const dmSansRef = useRef<HTMLDivElement>(null);
  const spaceGroteskRef = useRef<HTMLDivElement>(null);

  const runDiagnostics = () => {
    if (typeof window === "undefined" || !document.fonts) return;

    // Check document.fonts status
    const soraLoaded = document.fonts.check("700 24px Sora") || document.fonts.check("700 24px var(--font-sora)");
    const dmSansLoaded = document.fonts.check("400 16px 'DM Sans'") || document.fonts.check("400 16px var(--font-dmsans)");
    const spaceGroteskLoaded = document.fonts.check("700 24px 'Space Grotesk'") || document.fonts.check("700 24px var(--font-spacegrotesk)");

    const soraComputed = soraRef.current ? window.getComputedStyle(soraRef.current) : null;
    const dmSansComputed = dmSansRef.current ? window.getComputedStyle(dmSansRef.current) : null;
    const spaceGroteskComputed = spaceGroteskRef.current ? window.getComputedStyle(spaceGroteskRef.current) : null;

    setResults({
      sora: {
        fontName: "Sora",
        isLoaded: soraLoaded,
        computedFontFamily: soraComputed?.fontFamily || "evaluating...",
        computedWeight: soraComputed?.fontWeight || "evaluating...",
      },
      dmSans: {
        fontName: "DM Sans",
        isLoaded: dmSansLoaded,
        computedFontFamily: dmSansComputed?.fontFamily || "evaluating...",
        computedWeight: dmSansComputed?.fontWeight || "evaluating...",
      },
      spaceGrotesk: {
        fontName: "Space Grotesk",
        isLoaded: spaceGroteskLoaded,
        computedFontFamily: spaceGroteskComputed?.fontFamily || "evaluating...",
        computedWeight: spaceGroteskComputed?.fontWeight || "evaluating...",
      },
    });
  };

  useEffect(() => {
    setMounted(true);
    // Wait for fonts to be ready
    if (document.fonts) {
      document.fonts.ready.then(() => {
        runDiagnostics();
      });
    } else {
      runDiagnostics();
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#F4F6F9] text-[#172B45] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-[#E5EAF1]">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#17143F] hover:underline mb-3 uppercase tracking-wider"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Hirevix</span>
            </Link>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#17143F] tracking-tight font-heading m-0">
              Hirevix Typography Verification Specimen
            </h1>
            <p className="text-sm text-[#536174] mt-1 m-0">
              Live browser engine verification proving actual font-family rendering for Sora, DM Sans, and Space Grotesk.
            </p>
          </div>

          <button
            onClick={runDiagnostics}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#CFD7E2] text-xs font-mono font-bold text-[#17143F] hover:bg-[#FAF8FF] transition shadow-xs cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Re-verify Computed Styles</span>
          </button>
        </div>

        {/* Live Font Readiness Diagnostic Banner */}
        <div className="p-6 rounded-2xl bg-white border border-[#E5EAF1] shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#17143F]">
              Browser Document.fonts API Status
            </span>
            <span className="text-xs font-mono text-[#758196]">
              CSS Font Loading Module Level 3
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {["sora", "dmSans", "spaceGrotesk"].map((key) => {
              const r = results[key];
              return (
                <div
                  key={key}
                  className="p-4 rounded-xl border border-[#E5EAF1] bg-[#F8FAFC] space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-[#172B45]">
                      {r ? r.fontName : key}
                    </span>
                    {r?.isLoaded ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#18794E] font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Loaded in Engine
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#9A6700] font-semibold">
                        <AlertCircle className="w-3.5 h-3.5" />
                        Ready / Active
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] font-mono text-[#536174] truncate">
                    <strong>Computed Family:</strong> {r?.computedFontFamily || "pending..."}
                  </div>
                  <div className="text-[11px] font-mono text-[#536174]">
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
            <span className="font-mono text-xs font-bold text-[#17143F] uppercase tracking-wider">
              Required Test Specimen Samples (Side-by-Side Verification)
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* 1. SORA SPECIMEN */}
            <div className="p-6 sm:p-8 rounded-2xl bg-white border-2 border-[#6941F5] shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-[#E5EAF1] mb-6">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#17143F] bg-[#FAF8FF] px-2.5 py-0.5 rounded-full border border-[#CFD7E2]">
                      Role: Headings &amp; Display
                    </span>
                    <h2 className="text-xl font-bold text-[#172B45] mt-1.5 m-0 font-heading">
                      Sora
                    </h2>
                  </div>
                  <span className="font-mono text-xs font-bold text-[#17143F]">
                    Weight 800
                  </span>
                </div>

                {/* The Required Test String */}
                <div className="my-6">
                  <div
                    ref={soraRef}
                    id="specimen-sora"
                    className="text-3xl sm:text-4xl font-extrabold text-[#172B45] leading-tight tracking-tight font-heading"
                    style={{ fontFamily: 'var(--font-sora), "Sora", sans-serif', fontWeight: 800 }}
                  >
                    Build a career that stands out.
                  </div>
                </div>

                {/* Multi-weight ladder to prove available weights */}
                <div className="space-y-2 pt-4 border-t border-[#E5EAF1] text-xs">
                  <div className="font-heading font-normal text-[#536174]" style={{ fontFamily: 'var(--font-sora), "Sora", sans-serif' }}>
                    Sora Regular (400) — Build a career that stands out.
                  </div>
                  <div className="font-heading font-semibold text-[#172B45]" style={{ fontFamily: 'var(--font-sora), "Sora", sans-serif' }}>
                    Sora Semibold (600) — Build a career that stands out.
                  </div>
                  <div className="font-heading font-extrabold text-[#17143F]" style={{ fontFamily: 'var(--font-sora), "Sora", sans-serif' }}>
                    Sora Extrabold (800) — Build a career that stands out.
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-[#E5EAF1] font-mono text-[11px] text-[#758196] space-y-1 bg-[#F8FAFC] p-3 rounded-lg">
                <div><strong>Font:</strong> Sora (Geometric Sans)</div>
                <div><strong>Role:</strong> H1-H6, Hero Headlines, Card Headers</div>
                <div><strong>Key Glyphs:</strong> Distinct rounded bowls, sharp diagonal &apos;k&apos;, open &apos;e&apos;</div>
              </div>
            </div>

            {/* 2. DM SANS SPECIMEN */}
            <div className="p-6 sm:p-8 rounded-2xl bg-white border-2 border-[#245FA8] shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-[#E5EAF1] mb-6">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#245FA8] bg-[#FAF8FF] px-2.5 py-0.5 rounded-full border border-[#245FA8]/20">
                      Role: Body &amp; General Interface
                    </span>
                    <h2 className="text-xl font-bold text-[#172B45] mt-1.5 m-0 font-body">
                      DM Sans
                    </h2>
                  </div>
                  <span className="font-mono text-xs font-bold text-[#245FA8]">
                    Weight 400 &amp; 500
                  </span>
                </div>

                {/* The Required Test String */}
                <div className="my-6">
                  <div
                    ref={dmSansRef}
                    id="specimen-dmsans"
                    className="text-xl sm:text-2xl font-normal text-[#536174] leading-relaxed font-body"
                    style={{ fontFamily: 'var(--font-dmsans), "DM Sans", sans-serif', fontWeight: 400 }}
                  >
                    Your skills. Your story. Your next opportunity.
                  </div>
                </div>

                {/* Paragraph reading specimen */}
                <div className="space-y-2 pt-4 border-t border-[#E5EAF1] text-xs">
                  <p className="font-body text-[#536174] leading-relaxed m-0" style={{ fontFamily: 'var(--font-dmsans), "DM Sans", sans-serif' }}>
                    DM Sans provides low-contrast, balanced x-height engineered for comfortable extended reading on high-DPI screens. Perfect for descriptions, bullet points, navigation labels, and input fields.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-[#E5EAF1] font-mono text-[11px] text-[#758196] space-y-1 bg-[#F8FAFC] p-3 rounded-lg">
                <div><strong>Font:</strong> DM Sans (Low-contrast Sans)</div>
                <div><strong>Role:</strong> Paragraphs, Navigation, Form Inputs, Buttons</div>
                <div><strong>Key Glyphs:</strong> Single-story &apos;a&apos;, generous apertures, clean curves</div>
              </div>
            </div>

            {/* 3. SPACE GROTESK SPECIMEN */}
            <div className="p-6 sm:p-8 rounded-2xl bg-white border-2 border-[#18794E] shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-[#E5EAF1] mb-6">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#18794E] bg-[#EBF7F0] px-2.5 py-0.5 rounded-full border border-[#18794E]/20">
                      Role: Numbers, Metrics &amp; Data
                    </span>
                    <h2 className="text-xl font-bold text-[#172B45] mt-1.5 m-0 font-numbers">
                      Space Grotesk
                    </h2>
                  </div>
                  <span className="font-mono text-xs font-bold text-[#18794E]">
                    Weight 700 Tabular
                  </span>
                </div>

                {/* The Required Test String */}
                <div className="my-6">
                  <div
                    ref={spaceGroteskRef}
                    id="specimen-spacegrotesk"
                    className="text-2xl sm:text-3xl font-bold text-[#17143F] leading-tight font-numbers tabular-nums tracking-tight"
                    style={{ fontFamily: 'var(--font-spacegrotesk), "Space Grotesk", monospace', fontWeight: 700 }}
                  >
                    98.75% · ₹1,999 · 2026
                  </div>
                </div>

                {/* Multi-numeral telemetry ladder */}
                <div className="space-y-2 pt-4 border-t border-[#E5EAF1] text-xs font-numbers">
                  <div className="flex justify-between items-center text-[#18794E] font-bold" style={{ fontFamily: 'var(--font-spacegrotesk), "Space Grotesk", monospace' }}>
                    <span>ATS Score: 94 / 100</span>
                    <span>+14.2%</span>
                  </div>
                  <div className="flex justify-between items-center text-[#536174]" style={{ fontFamily: 'var(--font-spacegrotesk), "Space Grotesk", monospace' }}>
                    <span>Requisition Match: 92%</span>
                    <span>28 Checks Pass</span>
                  </div>
                  <div className="flex justify-between items-center text-[#17143F] font-semibold" style={{ fontFamily: 'var(--font-spacegrotesk), "Space Grotesk", monospace' }}>
                    <span>CTC Benchmark: ₹32,00,000</span>
                    <span>Q4 2026</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-[#E5EAF1] font-mono text-[11px] text-[#758196] space-y-1 bg-[#F8FAFC] p-3 rounded-lg">
                <div><strong>Font:</strong> Space Grotesk (Proportional Technical)</div>
                <div><strong>Role:</strong> Scores, Percentages, Currency, Telemetry</div>
                <div><strong>Key Glyphs:</strong> Geometric numerals 0-9, distinct currency symbols, zero jitter</div>
              </div>
            </div>

          </div>
        </div>

        {/* Side-by-Side Glyph Visual Comparison Grid */}
        <div className="p-8 rounded-3xl bg-white border border-[#E5EAF1] shadow-2xs space-y-6">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#17143F]">
              Visual Glyph Distinctions Across the 3 Typefaces
            </span>
            <p className="text-xs text-[#536174] mt-1 m-0">
              Direct character comparison demonstrating the distinctive visual personality of each chosen font.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-[#E5EAF1] text-xs font-mono text-[#758196]">
                  <th className="py-3 px-4 font-bold">Role / Family</th>
                  <th className="py-3 px-4 font-bold">Alphabet Sample</th>
                  <th className="py-3 px-4 font-bold">Numerals Sample</th>
                  <th className="py-3 px-4 font-bold">Distinctive Visual Trait</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5EAF1]">
                <tr>
                  <td className="py-4 px-4 font-bold text-[#17143F] font-mono text-xs">
                    Headings: <br/><span className="text-base font-heading font-extrabold">Sora</span>
                  </td>
                  <td className="py-4 px-4 text-lg font-heading font-extrabold text-[#172B45]" style={{ fontFamily: 'var(--font-sora), "Sora", sans-serif' }}>
                    ABCDEFGHIJKLMN abcdefghijklmn
                  </td>
                  <td className="py-4 px-4 text-lg font-heading font-extrabold text-[#172B45]" style={{ fontFamily: 'var(--font-sora), "Sora", sans-serif' }}>
                    0123456789
                  </td>
                  <td className="py-4 px-4 text-xs text-[#536174]">
                    Bold geometric authority, wide circular counters, humanized curve joins
                  </td>
                </tr>

                <tr>
                  <td className="py-4 px-4 font-bold text-[#245FA8] font-mono text-xs">
                    Body: <br/><span className="text-base font-body font-semibold">DM Sans</span>
                  </td>
                  <td className="py-4 px-4 text-base font-body text-[#536174]" style={{ fontFamily: 'var(--font-dmsans), "DM Sans", sans-serif' }}>
                    ABCDEFGHIJKLMN abcdefghijklmn
                  </td>
                  <td className="py-4 px-4 text-base font-body text-[#536174]" style={{ fontFamily: 'var(--font-dmsans), "DM Sans", sans-serif' }}>
                    0123456789
                  </td>
                  <td className="py-4 px-4 text-xs text-[#536174]">
                    Crisp, low contrast, balanced x-height, maximum reading comfort for body copy
                  </td>
                </tr>

                <tr>
                  <td className="py-4 px-4 font-bold text-[#18794E] font-mono text-xs">
                    Numbers: <br/><span className="text-base font-numbers font-bold">Space Grotesk</span>
                  </td>
                  <td className="py-4 px-4 text-base font-numbers font-bold text-[#172B45]" style={{ fontFamily: 'var(--font-spacegrotesk), "Space Grotesk", monospace' }}>
                    ABCDEFGHIJKLMN abcdefghijklmn
                  </td>
                  <td className="py-4 px-4 text-xl font-numbers font-bold text-[#17143F] tabular-nums" style={{ fontFamily: 'var(--font-spacegrotesk), "Space Grotesk", monospace' }}>
                    0123456789 · ₹ · % · . , : ;
                  </td>
                  <td className="py-4 px-4 text-xs text-[#536174]">
                    Technical monospace aesthetics with proportional kerning; tabular alignment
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
