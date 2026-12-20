"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Sparkles,
  Sliders,
  Palette,
  Type,
  Download,
  ArrowRight,
  ShieldCheck,
  FileCheck,
} from "lucide-react";

export default function HomepageResumeBuilderShowcase() {
  const [activeStep, setActiveStep] = useState(2); // 0-indexed: "Improve content with AI"
  const [selectedColor, setSelectedColor] = useState("#000000");
  const [selectedFont, setSelectedFont] = useState("Inter");

  const steps = [
    {
      num: "01",
      title: "Choose a professional template",
      description: "Pick from 15+ industry-tested layouts designed for ATS compliance and clean typography.",
    },
    {
      num: "02",
      title: "Add your experience",
      description: "Structure your career milestones with guided fields for roles, responsibilities, and achievements.",
    },
    {
      num: "03",
      title: "Improve content with AI",
      description: "Turn passive task descriptions into quantified, high-impact bullet points with a single click.",
    },
    {
      num: "04",
      title: "Check ATS compatibility",
      description: "Run real-time diagnostics against parser heuristics to verify keyword density and layout safety.",
    },
    {
      num: "05",
      title: "Export your finished resume",
      description: "Download crystal-clear, standard A4/US Letter PDFs with 100% selectable vector text.",
    },
  ];

  const colorPalette = [
    { name: "Plum", hex: "#000000" },
    { name: "Deep Ink", hex: "#000000" },
    { name: "Sage", hex: "#575163" },
    { name: "Brass", hex: "#B39A72" },
    { name: "Teal", hex: "#0D9488" },
    { name: "Slate", hex: "#28252D" },
  ];

  return (
    <section className="py-20 lg:py-28 bg-[#FFFFFF] border-b border-[#E6E4E0]/80">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-14 lg:mb-16">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--hx-primary)] block mb-2.5">
            Full Creative Control
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-[var(--hx-text)] tracking-tight leading-[1.15] mb-4">
            Your resume, built around your story.
          </h2>
          <p className="text-base sm:text-lg text-[var(--hx-text-2)] leading-relaxed">
            Start from scratch or transform an existing resume into a polished, professional application.
          </p>
        </div>

        {/* 2-Column Split: Steps on Left, Editor Workspace Mockup on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* â”€â”€ LEFT: Interactive 5-Step List â”€â”€ */}
          <div className="lg:col-span-5 space-y-3">
            {steps.map((step, idx) => {
              const isActive = activeStep === idx;
              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-[var(--hx-primary-soft)] border-[var(--hx-primary-border)] shadow-xs"
                      : "bg-[#FFFFFF] border-[var(--hx-border)] hover:bg-[var(--hx-bg-alt)]"
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <span
                      className={`text-xs font-mono font-bold px-2 py-0.5 rounded-md shrink-0 transition-colors ${
                        isActive
                          ? "bg-[var(--hx-primary)] text-white"
                          : "bg-[var(--hx-bg-alt)] text-[var(--hx-text-2)]"
                      }`}
                    >
                      {step.num}
                    </span>
                    <div>
                      <h3
                        className={`text-sm sm:text-base font-bold transition-colors ${
                          isActive ? "text-[var(--hx-primary)]" : "text-[var(--hx-text)]"
                        }`}
                      >
                        {step.title}
                      </h3>
                      <p className="text-xs text-[var(--hx-text-2)] leading-relaxed mt-1">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}

            <div className="pt-2">
              <Link
                href="/resume/builder"
                className="no-underline inline-flex items-center gap-2 text-sm font-bold text-[var(--hx-primary)] hover:text-[var(--hx-primary-hover)] hover:underline"
              >
                <span>Launch Interactive Resume Builder</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          {/* â”€â”€ RIGHT: Realistic Resume Editor Visualization â”€â”€ */}
          <div className="lg:col-span-7">
            <div className="bg-[#FFFFFF] rounded-2xl border border-[#E6E4E0] p-4 sm:p-6 shadow-xl">
              
              {/* Workspace Mini-Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-[var(--hx-border)]">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-[var(--hx-text)] flex items-center gap-1.5">
                    <Sliders size={14} className="text-[var(--hx-primary)]" />
                    Editor Controls
                  </span>
                  <span className="text-[11px] text-[var(--hx-text-muted)] font-mono">Template: Double Column</span>
                </div>

                <div className="flex items-center gap-2">
                  <Link
                    href="/resume/builder"
                    className="no-underline px-2.5 py-1 rounded-lg bg-[#FFFFFF] border border-[var(--hx-border)] text-[11px] font-semibold text-[var(--hx-text)] flex items-center gap-1 shadow-2xs hover:bg-[var(--hx-bg-alt)] hover:text-[var(--hx-primary)] transition-colors"
                  >
                    <Download size={12} className="text-[var(--hx-primary)]" />
                    <span>Export PDF</span>
                  </Link>
                </div>
              </div>

              {/* Editor Workspace Split */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                
                {/* Left Mini Controls Panel (4 cols) */}
                <div className="md:col-span-4 space-y-3.5 text-left text-xs bg-[#FFFFFF] rounded-xl border border-[var(--hx-border)] p-3.5">
                  {/* Theme Accent Picker */}
                  <div>
                    <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--hx-text-muted)] block mb-2 flex items-center gap-1">
                      <Palette size={12} className="text-[var(--hx-primary)]" />
                      Accent Theme
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {colorPalette.map((c) => (
                        <button
                          key={c.hex}
                          type="button"
                          onClick={() => setSelectedColor(c.hex)}
                          className={`w-6 h-6 rounded-full transition-transform ${
                            selectedColor === c.hex ? "scale-115 ring-2 ring-offset-1 ring-[var(--hx-primary)]" : "hover:scale-105"
                          }`}
                          style={{ backgroundColor: c.hex }}
                          title={c.name}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Typography Control */}
                  <div className="pt-2.5 border-t border-[var(--hx-border-light)]">
                    <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--hx-text-muted)] block mb-1.5 flex items-center gap-1">
                      <Type size={12} className="text-[var(--hx-text-muted)]" />
                      Typography
                    </label>
                    <div className="grid grid-cols-2 gap-1 text-[11px]">
                      {["Inter", "Merriweather", "Roboto", "Georgia"].map((f) => (
                        <button
                          key={f}
                          type="button"
                          onClick={() => setSelectedFont(f)}
                          className={`px-2 py-1 rounded text-center font-medium border ${
                            selectedFont === f
                              ? "bg-[var(--hx-primary-soft)] text-[var(--hx-primary)] border-[var(--hx-primary-border)]"
                              : "bg-[#FFFFFF] text-[var(--hx-text-2)] border-[var(--hx-border)] hover:bg-[var(--hx-bg-alt)]"
                          }`}
                        >
                          {f}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* AI Suggestion Chip */}
                  <div className="pt-2.5 border-t border-[var(--hx-border-light)] bg-[var(--hx-ai-soft)] -mx-3.5 -mb-3.5 p-3 rounded-b-xl border-t border-[var(--hx-primary-border)]/30">
                    <div className="flex items-center gap-1 text-[10px] font-mono font-bold uppercase text-[var(--hx-ai-2)]">
                      <Sparkles size={11} />
                      AI Optimization Active
                    </div>
                    <p className="text-[10px] text-[var(--hx-text-2)] mt-1 leading-snug">
                      Detected 3 strong action verbs. Ready to export.
                    </p>
                  </div>
                </div>

                {/* Right Mini Live Preview (8 cols) */}
                <div className="md:col-span-8 bg-[#FFFFFF] rounded-xl border border-[#E6E4E0] p-4 text-left shadow-2xs">
                  
                  {/* Resume Header with dynamic color accent */}
                  <div className="border-b pb-3 mb-3" style={{ borderColor: `${selectedColor}33` }}>
                    <div className="flex justify-between items-start">
                      <div>
                        <h4
                          className="text-sm font-bold tracking-tight"
                          style={{ color: selectedColor, fontFamily: selectedFont === "Merriweather" || selectedFont === "Georgia" ? "serif" : "sans-serif" }}
                        >
                          Elsa
                        </h4>
                        <p className="text-[10px] font-semibold text-[#575163]">Senior Product Engineer</p>
                      </div>
                      <span className="px-1.5 py-0.5 rounded text-[9px] font-mono uppercase bg-[#ECF5F0] text-[#16A34A] border border-[#CBE3D6]">
                        ATS: 98%
                      </span>
                    </div>
                  </div>

                  {/* Two-Column Simulation */}
                  <div className="grid grid-cols-12 gap-3 text-[10px]">
                    {/* Left Column (65%) */}
                    <div className="col-span-8 space-y-2">
                      <div
                        className="font-mono text-[9px] font-bold uppercase tracking-wider"
                        style={{ color: selectedColor }}
                      >
                        Experience
                      </div>
                      <div className="border-l-2 pl-2" style={{ borderColor: selectedColor }}>
                        <div className="font-semibold text-[#28252D]">Lead Frontend Architect</div>
                        <div className="text-[9px] text-[#7E778B]">Stripe Labs Â· 2022 - Present</div>
                        <p className="text-[9px] text-[#7E778B] mt-0.5 leading-tight">
                          Engineered micro-frontend pipeline accelerating deploy velocity by 42%.
                        </p>
                      </div>
                      <div className="border-l-2 pl-2 border-[#E6E1EC]">
                        <div className="font-semibold text-[#28252D]">Senior Software Engineer</div>
                        <div className="text-[9px] text-[#7E778B]">Flipkart Â· 2020 - 2022</div>
                        <p className="text-[9px] text-[#7E778B] mt-0.5 leading-tight">
                          Optimized mobile checkout funnel driving 18% higher conversion.
                        </p>
                      </div>
                    </div>

                    {/* Right Rail (35%) */}
                    <div className="col-span-4 space-y-2.5 bg-[#FFFFFF] p-2 rounded-lg border border-[#E6E1EC]">
                      <div>
                        <div
                          className="font-mono text-[9px] font-bold uppercase tracking-wider"
                          style={{ color: selectedColor }}
                        >
                          Skills
                        </div>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {["TypeScript", "React", "GraphQL", "Next.js", "Docker"].map((s) => (
                            <span key={s} className="px-1 py-0.5 bg-[#FFFFFF] text-[8px] rounded border border-[#E6E1EC] text-[#575163]">
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="pt-1.5 border-t border-[#E6E1EC]">
                        <div
                          className="font-mono text-[9px] font-bold uppercase tracking-wider"
                          style={{ color: selectedColor }}
                        >
                          Education
                        </div>
                        <div className="text-[9px] font-semibold text-[#575163] mt-0.5">B.Tech Computer Science</div>
                        <div className="text-[8px] text-[#7E778B]">IIT Madras Â· 2016-2020</div>
                      </div>
                    </div>
                  </div>

                </div>

              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
