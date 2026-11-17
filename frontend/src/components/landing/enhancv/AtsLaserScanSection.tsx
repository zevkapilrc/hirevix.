"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  RotateCw,
  ShieldCheck,
  Check,
  FileCheck2,
  Cpu,
} from "lucide-react";
import CursorSpotlight from "./effects/CursorSpotlight";

export function AtsLaserScanSection() {
  const [scanStep, setScanStep] = useState<number>(0);
  const [isScanning, setIsScanning] = useState<boolean>(true);

  // Scan sequence controller
  useEffect(() => {
    if (!isScanning) return;

    const timer1 = setTimeout(() => setScanStep(1), 800);   // Contact scanned
    const timer2 = setTimeout(() => setScanStep(2), 1600);  // Summary scanned
    const timer3 = setTimeout(() => setScanStep(3), 2400);  // Experience scanned
    const timer4 = setTimeout(() => setScanStep(4), 3200);  // Skills scanned
    const timer5 = setTimeout(() => {
      setScanStep(5); // Complete
      setIsScanning(false);
    }, 4000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
      clearTimeout(timer5);
    };
  }, [isScanning]);

  const handleReplay = () => {
    setScanStep(0);
    setIsScanning(true);
  };

  return (
    <CursorSpotlight
      radius={280}
      glowColor="rgba(178, 71, 99, 0.28)"
      className="py-20 lg:py-28 bg-[radial-gradient(ellipse_at_center,_var(--wine-900)_0%,_var(--wine-950)_70%,_var(--dark-base)_100%)] text-white border-b border-[var(--wine-900)] select-none"
    >
      <div id="ats-section" className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Narrative & Tick Check Items (5 Cols) */}
          <div className="lg:col-span-5 text-left space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-mono text-[var(--wine-100)] tracking-wide shadow-soft">
              <Cpu size={14} strokeWidth={1.5} className="text-[var(--wine-300)]" />
              <span>Optical OCR Ingestion Engine</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-semibold text-white tracking-[-0.03em] leading-[1.1] m-0">
              Resumes built for ATS and humans.
            </h2>

            <p className="text-sm sm:text-base text-[var(--wine-100)]/80 leading-relaxed font-normal m-0">
              Enterprise applicant tracking systems don&apos;t read like recruiters. They strip complex geometry, evaluate glyph encoding, and fail on two-column layouts. Hirevix calibrates both readability vectors simultaneously.
            </p>

            {/* 3 Check Items with Animated Tick Draw */}
            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5">
                <div className="w-5 h-5 rounded-full bg-[var(--status-success-bg)] text-[var(--status-success)] flex items-center justify-center shrink-0 border border-[var(--status-success)]/30 mt-0.5">
                  <Check size={12} strokeWidth={2.5} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white m-0">Contact data parsing</h3>
                  <p className="text-xs text-[var(--wine-100)]/70 leading-relaxed mt-0.5 m-0">
                    Phone, email, GitHub, and portfolio links indexed in document flow &mdash; never trapped in unsearchable headers.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-5 h-5 rounded-full bg-[var(--status-success-bg)] text-[var(--status-success)] flex items-center justify-center shrink-0 border border-[var(--status-success)]/30 mt-0.5">
                  <Check size={12} strokeWidth={2.5} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white m-0">Experience chronology</h3>
                  <p className="text-xs text-[var(--wine-100)]/70 leading-relaxed mt-0.5 m-0">
                    Companies, dates, and promotions extracted without column-crossing bugs that merge disjointed roles.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-5 h-5 rounded-full bg-[var(--status-success-bg)] text-[var(--status-success)] flex items-center justify-center shrink-0 border border-[var(--status-success)]/30 mt-0.5">
                  <Check size={12} strokeWidth={2.5} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white m-0">Hard skill optimization</h3>
                  <p className="text-xs text-[var(--wine-100)]/70 leading-relaxed mt-0.5 m-0">
                    Target competencies contextually placed inside verified XYZ impact bullets without unnatural keyword stuffing.
                  </p>
                </div>
              </div>
            </div>

            {/* Replay Scan Simulation Button */}
            <div className="pt-2">
              <button
                type="button"
                onClick={handleReplay}
                disabled={isScanning}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/15 text-white text-xs font-mono font-medium transition-colors cursor-pointer border border-white/20 disabled:opacity-50"
              >
                <RotateCw size={13} strokeWidth={1.5} className={isScanning ? "animate-spin" : ""} />
                <span>{isScanning ? "Scanning live in progress..." : "Replay scanner simulation"}</span>
              </button>
            </div>
          </div>

          {/* Right Column: Live Animated Scanning Stage (7 Cols) */}
          <div className="lg:col-span-7">
            <div className="relative rounded-[28px] bg-[var(--wine-950)] border border-[var(--wine-500)]/40 p-6 sm:p-8 shadow-modal text-left overflow-hidden">
              
              {/* Scan Stage Header */}
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--wine-400)]" />
                  <span className="font-mono text-xs font-semibold text-white">
                    Workday &amp; Taleo OCR Pipeline
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-[var(--wine-200)]">
                    {scanStep === 5 ? "Status: Passed" : "Parsing vectors..."}
                  </span>
                </div>
              </div>

              {/* The Scannable Resume Card */}
              <div className="relative bg-[var(--surface)] rounded-[20px] p-6 text-[var(--text-1)] space-y-4 shadow-soft overflow-hidden">
                
                {/* Horizontal Wine Laser Scan Line */}
                {isScanning && (
                  <motion.div
                    animate={{ top: ["0%", "100%"] }}
                    transition={{ duration: 3.8, ease: "linear" }}
                    className="absolute left-0 right-0 h-[2.5px] bg-gradient-to-r from-transparent via-[var(--wine-500)] to-transparent shadow-[0_0_16px_var(--wine-500)] z-20 pointer-events-none"
                  />
                )}

                {/* Section 1: Header */}
                <div
                  className={`p-2.5 rounded-xl transition-colors duration-300 ${
                    scanStep >= 1 ? "bg-[var(--status-success-bg)]/50" : "bg-transparent"
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="text-sm font-semibold text-[var(--text-1)]">
                        Rohan K. Varma
                      </div>
                      <div className="text-[11px] text-[var(--wine-700)] font-medium">
                        Senior Platform Engineer &bull; Bengaluru, IN
                      </div>
                    </div>
                    {scanStep >= 1 && (
                      <span className="text-[10px] font-mono font-medium text-[var(--status-success)] bg-[var(--status-success-bg)] px-2 py-0.5 rounded-full">
                        Parsed ✓
                      </span>
                    )}
                  </div>
                </div>

                {/* Section 2: Summary */}
                <div
                  className={`p-2.5 rounded-xl transition-colors duration-300 ${
                    scanStep >= 2 ? "bg-[var(--status-success-bg)]/50" : "bg-transparent"
                  }`}
                >
                  <div className="text-[10px] font-mono font-medium text-[var(--text-3)] uppercase tracking-wider mb-1">
                    Summary Vector
                  </div>
                  <p className="text-xs text-[var(--text-2)] leading-relaxed m-0">
                    Backend infrastructure engineer with 4+ years architecting event streams and distributed key-value stores.
                  </p>
                </div>

                {/* Section 3: Experience */}
                <div
                  className={`p-2.5 rounded-xl transition-colors duration-300 ${
                    scanStep >= 3 ? "bg-[var(--status-success-bg)]/50" : "bg-transparent"
                  }`}
                >
                  <div className="flex justify-between items-center text-xs mb-1 font-semibold text-[var(--text-1)]">
                    <span>Staff Engineer &bull; PhonePe Payments</span>
                    <span className="font-mono text-[11px] text-[var(--text-3)] font-normal">2021 &ndash; Present</span>
                  </div>
                  <p className="text-xs text-[var(--text-2)] leading-relaxed m-0">
                    &bull; Engineered high-throughput settlement engine processing ₹420M daily, reducing database lock contention by <strong className="text-[var(--wine-600)] font-semibold">34%</strong>.
                  </p>
                </div>

                {/* Section 4: Skills */}
                <div
                  className={`p-2.5 rounded-xl transition-colors duration-300 ${
                    scanStep >= 4 ? "bg-[var(--status-success-bg)]/50" : "bg-transparent"
                  }`}
                >
                  <div className="text-[10px] font-mono font-medium text-[var(--text-3)] uppercase tracking-wider mb-1.5">
                    Extracted Hard Skills
                  </div>
                  <div className="flex gap-1.5 flex-wrap">
                    {["Go", "Kubernetes", "Kafka", "PostgreSQL", "gRPC", "Redis"].map((s) => (
                      <span
                        key={s}
                        className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[var(--wine-50)] text-[var(--wine-800)] border border-[var(--hairline)]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

              {/* Dynamic Score & Ingestion Results Strip */}
              <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between flex-wrap gap-4">
                
                {/* Score Progress Ring */}
                <div className="flex items-center gap-3">
                  <div className="relative w-12 h-12 flex items-center justify-center">
                    <svg className="w-12 h-12 -rotate-90" viewBox="0 0 36 36">
                      <circle
                        cx="18"
                        cy="18"
                        r="15"
                        fill="none"
                        stroke="rgba(255,255,255,0.1)"
                        strokeWidth="3"
                      />
                      <motion.circle
                        cx="18"
                        cy="18"
                        r="15"
                        fill="none"
                        stroke="var(--status-success)"
                        strokeWidth="3"
                        strokeDasharray="94.2"
                        animate={{ strokeDashoffset: scanStep >= 4 ? 6 : 94.2 }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="absolute font-mono text-xs font-bold text-white">
                      {scanStep >= 4 ? "94" : "--"}
                    </span>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-white">
                      {scanStep >= 4 ? "Optimal Compliance" : "Analyzing document..."}
                    </div>
                    <div className="text-[11px] text-[var(--wine-200)] font-mono">
                      Single-column OCR certified
                    </div>
                  </div>
                </div>

                {/* Real Ingested Verification Chips */}
                <div className="flex items-center gap-2 flex-wrap">
                  {scanStep >= 1 && (
                    <motion.span
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="px-2.5 py-1 rounded-full bg-[var(--status-success-bg)] text-[var(--status-success)] text-[11px] font-mono border border-[var(--status-success)]/30 flex items-center gap-1"
                    >
                      <Check size={11} strokeWidth={2} /> Contact indexed
                    </motion.span>
                  )}
                  {scanStep >= 3 && (
                    <motion.span
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="px-2.5 py-1 rounded-full bg-[var(--status-success-bg)] text-[var(--status-success)] text-[11px] font-mono border border-[var(--status-success)]/30 flex items-center gap-1"
                    >
                      <Check size={11} strokeWidth={2} /> Chronology verified
                    </motion.span>
                  )}
                  {scanStep >= 4 && (
                    <motion.span
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="px-2.5 py-1 rounded-full bg-[var(--wine-500)]/30 text-[var(--wine-200)] text-[11px] font-mono border border-[var(--wine-400)]/40 flex items-center gap-1"
                    >
                      <Check size={11} strokeWidth={2} /> 18 Keywords calibrated
                    </motion.span>
                  )}
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </CursorSpotlight>
  );
}

export default AtsLaserScanSection;
