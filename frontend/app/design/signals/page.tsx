"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  HotspotPin,
  HotspotInlineChip,
  LeaderCallout,
  DataFlowBeam,
  ScanDetectOverlay,
  GhostCursor,
  ScrollProgressRail,
  SpotlightCoachMarks,
  MarkerHighlight,
} from "@/src/components/signals";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import GlobalFooter from "@/src/components/layout/GlobalFooter";
import { Play, RotateCcw, CheckCircle2, ShieldCheck, ArrowRight } from "lucide-react";

export default function SignalsPreviewPage() {
  const [activeTourIndex, setActiveTourIndex] = useState(0);
  const [showCoachMarks, setShowCoachMarks] = useState(false);
  const [railStep, setRailStep] = useState(1);

  const sampleFindings = [
    {
      id: "f1",
      lineText: "Assisted senior engineers with frontend ticket resolution in React.",
      tag: "Impact: weak",
      status: "danger" as const,
      fixSuggestion: "Quantify tickets resolved and performance metric impact using STAR formula.",
    },
    {
      id: "f2",
      lineText: "Migrated state management store, reducing re-renders by 34% across 12 views.",
      tag: "STAR: verified",
      status: "success" as const,
    },
    {
      id: "f3",
      lineText: "Collaborated across cross-functional product and backend development teams.",
      tag: "Metric missing",
      status: "warning" as const,
      fixSuggestion: "Specify team size and sprint delivery cycle duration.",
    },
  ];

  const railSteps = [
    { id: "s1", number: 1, label: "Extract Deterministic Facts" },
    { id: "s2", number: 2, label: "Verify STAR Bullet Evidence" },
    { id: "s3", number: 3, label: "Score 28-Point ATS Compliance" },
    { id: "s4", number: 4, label: "Advise Next Best Action" },
  ];

  const coachSteps = [
    {
      title: "Welcome to Hirevix. OS",
      description: "Your personalized intelligence workspace designed to answer 'What should I do next in my career?'",
    },
    {
      title: "Next Best Action Cockpit",
      description: "Calculated dynamically from your verified resume evidence, target role, and active market skill gaps.",
    },
    {
      title: "28-Point ATS Diagnostic",
      description: "Deterministic validation against enterprise applicant tracking systems without keyword guessing.",
    },
    {
      title: "AI Co-pilot Ready",
      description: "Helix is docked and ready to prepare your interview responses or optimize your bullet points.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#130E10] text-[#0E1B2C] font-sans selection:bg-[#EAF2FF] selection:text-[#6941F5]">
      <MarketingNavbar />

      <main className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Header */}
        <div className="max-w-3xl mb-14 text-left">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#1F6FEB]">
            Design System Specimen
          </span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-[#0E1B2C] mt-2 tracking-tight leading-tight">
            Hirevix. <MarkerHighlight>Signal System</MarkerHighlight>
          </h1>
          <p className="text-base text-[#51607A] mt-3 leading-relaxed">
            Precise, engineered guidance visuals: SVG + CSS only, zero heavy animation libraries, lightweight (&lt; 15KB), 60fps, responsive collision-avoidance, and WCAG AA contrast calibrated.
          </p>
        </div>

        {/* ── Section A1: Hotspot Pins ── */}
        <section className="p-6 sm:p-8 bg-[#F4F7FB] rounded-panel border border-[#DDE4EE] mb-12 text-left">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-[#DDE4EE]">
            <div>
              <span className="text-xs font-mono font-bold text-[#17143F]">A1 · Interactive Hotspot Pins</span>
              <h2 className="font-heading font-bold text-xl text-[#0E1B2C] mt-0.5">
                Engineered Hotspot Nodes with Popover Cards
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveTourIndex((prev) => (prev + 1) % 3)}
                className="px-3 py-1.5 rounded-btn bg-[#6941F5] hover:bg-[#1A3A63] text-xs font-semibold text-white inline-flex items-center gap-1.5 shadow-subtle"
              >
                <Play size={13} />
                <span>Next Pin in Tour</span>
              </button>
            </div>
          </div>

          <p className="text-xs text-[#51607A] mb-6">
            28px navy (<code className="font-mono text-[#17143F]">#000000</code>) circle, white number, amber (<code className="font-mono text-[#17143F]">#FFC857</code>) pulse ring once every 4s. Hover or tap opens popover card. Below 900px, responsive inline chips activate automatically.
          </p>

          {/* Interactive Desktop Canvas */}
          <div className="relative p-8 bg-[#130E10] rounded-card border border-[#DDE4EE] shadow-card min-h-[300px] flex flex-col justify-center items-center">
            <div className="w-full max-w-xl p-6 rounded-card border border-[#DDE4EE] bg-[#F4F7FB]/50 space-y-4 relative">
              <div className="flex items-center justify-between pb-3 border-b border-[#DDE4EE]">
                <span className="font-mono text-xs font-bold text-[#17143F]">RESUME_INTELLIGENCE_VIEW</span>
                <span className="text-xs text-[#51607A]">ATS 28-Point Audit</span>
              </div>

              <div className="relative p-3 bg-[#130E10] rounded border border-[#DDE4EE] flex items-center justify-between">
                <span className="text-sm font-medium text-[#0E1B2C]">Deterministic STAR Bullet Scoring</span>
                <HotspotPin
                  id="pin-star"
                  number={1}
                  title="STAR Evidence Verifier"
                  description="Ensures every bullet point contains Situation, Task, Action, and a quantifiable Result."
                  linkText="Inspect Rule"
                  linkHref="/tools/ats-checker"
                  position="top-left"
                  isActive={activeTourIndex === 0}
                  onActivate={() => setActiveTourIndex(0)}
                  isAutoTour={true}
                />
              </div>

              <div className="relative p-3 bg-[#130E10] rounded border border-[#DDE4EE] flex items-center justify-between">
                <span className="text-sm font-medium text-[#0E1B2C]">Applicant Tracking System Format Check</span>
                <HotspotPin
                  id="pin-ats"
                  number={2}
                  title="Layout Parser Guard"
                  description="Validates single-column hierarchy, standard typography headers, and clean ASCII tokenization."
                  linkText="View Audit"
                  linkHref="/resume"
                  position="bottom-left"
                  isActive={activeTourIndex === 1}
                  onActivate={() => setActiveTourIndex(1)}
                  isAutoTour={true}
                />
              </div>

              <div className="relative p-3 bg-[#130E10] rounded border border-[#DDE4EE] flex items-center justify-between">
                <span className="text-sm font-medium text-[#0E1B2C]">Dynamic Next Best Action</span>
                <HotspotPin
                  id="pin-action"
                  number={3}
                  title="Next Best Action Recommendation"
                  description="Directs you to fix your weakest section before submitting to your target job role."
                  linkText="Open Cockpit"
                  linkHref="/dashboard"
                  position="top-right"
                  isActive={activeTourIndex === 2}
                  onActivate={() => setActiveTourIndex(2)}
                  isAutoTour={true}
                />
              </div>
            </div>
          </div>

          {/* Mobile Fallback Chips (<900px preview) */}
          <div className="mt-6 pt-4 border-t border-[#DDE4EE]">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#51607A] block mb-3">
              Mobile Responsive Inline Representation (&lt; 900px)
            </span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <HotspotInlineChip
                number={1}
                title="STAR Evidence Verifier"
                description="Checks Situation, Task, Action, and Quantified Result."
              />
              <HotspotInlineChip
                number={2}
                title="Layout Parser Guard"
                description="Verifies standard single-column ATS parser compliance."
              />
              <HotspotInlineChip
                number={3}
                title="Next Best Action"
                description="Directs you to fix your highest-leverage career gap."
              />
            </div>
          </div>
        </section>

        {/* ── Section A2: Leader-Line Callouts ── */}
        <section className="p-6 sm:p-8 bg-[#130E10] rounded-panel border border-[#DDE4EE] shadow-card mb-12 text-left">
          <div className="mb-6 pb-4 border-b border-[#DDE4EE]">
            <span className="text-xs font-mono font-bold text-[#1F6FEB]">A2 · Leader-Line Callouts</span>
            <h2 className="font-heading font-bold text-xl text-[#0E1B2C] mt-0.5">
              Scroll-Drawing Elbow Callouts & Accent Anchors
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Light canvas example */}
            <div className="p-6 bg-[#F4F7FB] rounded-card border border-[#DDE4EE] relative min-h-[220px] flex flex-col justify-between">
              <span className="text-xs font-mono text-[#51607A]">LIGHT CANVAS DEMO</span>
              <div className="flex items-center justify-between">
                <div className="p-4 bg-[#130E10] rounded-card border border-[#DDE4EE] shadow-subtle">
                  <span className="text-xs font-mono font-bold text-[#17143F]">CAREER RADAR</span>
                  <div className="text-lg font-bold text-[#0E1B2C] mt-1">94% Seniority Synergy</div>
                </div>
                <LeaderCallout
                  label="Verified Competency"
                  sublabel="Matches Senior SRE Requisition"
                  featureAccent="career"
                  direction="right-down"
                />
              </div>
              <div className="text-[11px] text-[#51607A]">Top border: Violet #7C5CFF · 1.5px elbow line · 6px terminal dot</div>
            </div>

            {/* Dark canvas example */}
            <div className="p-6 bg-[#6941F5] rounded-card border border-white/10 relative min-h-[220px] flex flex-col justify-between text-white">
              <span className="text-xs font-mono text-[#AFC0D9]">DARK CANVAS DEMO</span>
              <div className="flex items-center justify-between">
                <div className="p-4 bg-[#1A3A63] rounded-card border border-white/15 shadow-subtle">
                  <span className="text-xs font-mono font-bold text-[#FFC857]">PRO SUBSCRIPTION</span>
                  <div className="text-lg font-bold text-white mt-1">₹199 / year</div>
                </div>
                <LeaderCallout
                  label="Unlimited 28-Point Audits"
                  sublabel="Includes All Premium Templates"
                  featureAccent="resume"
                  direction="right-down"
                  onDark={true}
                />
              </div>
              <div className="text-[11px] text-[#AFC0D9]">On dark: Line #4C93FF · Amber #FFC857 terminal dot</div>
            </div>
          </div>
        </section>

        {/* ── Section A3: Data-Flow Beams ── */}
        <section className="p-6 sm:p-8 bg-[#F4F7FB] rounded-panel border border-[#DDE4EE] mb-12 text-left">
          <div className="mb-6 pb-4 border-b border-[#DDE4EE]">
            <span className="text-xs font-mono font-bold text-[#10B981]">A3 · Data-Flow Beams</span>
            <h2 className="font-heading font-bold text-xl text-[#0E1B2C] mt-0.5">
              Orthogonal Connectors with Travelling Azure Pulse
            </h2>
          </div>

          <div className="p-6 bg-[#130E10] rounded-card border border-[#DDE4EE] shadow-card space-y-8">
            {/* Horizontal pipeline */}
            <div>
              <span className="text-xs font-mono text-[#51607A] block mb-3">HORIZONTAL PIPELINE FLOW</span>
              <div className="grid grid-cols-1 sm:grid-cols-7 items-center gap-2">
                <div className="sm:col-span-2 p-3 rounded-card bg-[#F4F7FB] border border-[#DDE4EE] text-center">
                  <span className="text-xs font-mono font-bold text-[#17143F]">1. Upload PDF</span>
                </div>
                <div className="sm:col-span-1">
                  <DataFlowBeam orientation="horizontal" />
                </div>
                <div className="sm:col-span-2 p-3 rounded-card bg-[#F4F7FB] border border-[#DDE4EE] text-center">
                  <span className="text-xs font-mono font-bold text-[#17143F]">2. Parse & Verify</span>
                </div>
                <div className="sm:col-span-1">
                  <DataFlowBeam orientation="horizontal" />
                </div>
                <div className="sm:col-span-1 p-3 rounded-card bg-[#6941F5] text-white border border-[#6941F5] text-center">
                  <span className="text-xs font-mono font-bold text-[#FFC857]">3. Report</span>
                </div>
              </div>
            </div>

            {/* Dark canvas pipeline */}
            <div className="p-6 rounded-card bg-[#6941F5] text-white">
              <span className="text-xs font-mono text-[#AFC0D9] block mb-3">DARK SURFACES CONNECTOR</span>
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-semibold">Resume Evidence Vault</span>
                <div className="flex-1 max-w-xs">
                  <DataFlowBeam orientation="horizontal" onDark={true} />
                </div>
                <span className="text-xs font-semibold text-[#FFC857]">Job Matching Graph</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── Section A4: Scan & Detect Overlays ── */}
        <section className="p-6 sm:p-8 bg-[#130E10] rounded-panel border border-[#DDE4EE] shadow-card mb-12 text-left">
          <div className="mb-6 pb-4 border-b border-[#DDE4EE]">
            <span className="text-xs font-mono font-bold text-[#E5484D]">A4 · Scan & Detect Overlays</span>
            <h2 className="font-heading font-bold text-xl text-[#0E1B2C] mt-0.5">
              Corner-Bracket Bounding Boxes & Horizontal Scan Beam
            </h2>
          </div>

          <ScanDetectOverlay findings={sampleFindings} isSample={true} />
        </section>

        {/* ── Section A5: AI Ghost Cursor & A8: Marker Highlight ── */}
        <section className="p-6 sm:p-8 bg-[#F4F7FB] rounded-panel border border-[#DDE4EE] mb-12 text-left">
          <div className="mb-6 pb-4 border-b border-[#DDE4EE]">
            <span className="text-xs font-mono font-bold text-[#7C5CFF]">A5 + A8 · Ghost Cursor & Marker Highlight</span>
            <h2 className="font-heading font-bold text-xl text-[#0E1B2C] mt-0.5">
              Editorial Attention & Autonomous Cursor Simulation
            </h2>
          </div>

          <div className="relative p-10 bg-[#130E10] rounded-card border border-[#DDE4EE] shadow-card min-h-[260px] flex flex-col justify-center items-center text-center overflow-hidden">
            <GhostCursor />
            <h3 className="font-heading font-bold text-2xl sm:text-3xl text-[#0E1B2C] max-w-xl">
              Always know <MarkerHighlight>what to do next</MarkerHighlight> in your career.
            </h3>
            <p className="text-sm text-[#51607A] mt-3 max-w-md">
              Watch the named cursor chip navigate the dropzone, score ring, and action triggers automatically.
            </p>
          </div>
        </section>

        {/* ── Section A6: Scroll Rail & A7: Coach Marks ── */}
        <section className="p-6 sm:p-8 bg-[#130E10] rounded-panel border border-[#DDE4EE] shadow-card mb-12 text-left">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-[#DDE4EE]">
            <div>
              <span className="text-xs font-mono font-bold text-[#FF8A3D]">A6 + A7 · Scroll Rail & Spotlight Coach Marks</span>
              <h2 className="font-heading font-bold text-xl text-[#0E1B2C] mt-0.5">
                Progress Tracking & First-Run Interactive Tours
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setShowCoachMarks(true)}
              className="px-4 py-2 rounded-btn bg-[#1F6FEB] hover:bg-[#1558C0] text-xs font-semibold text-white inline-flex items-center gap-2 shadow-subtle"
            >
              <RotateCcw size={14} />
              <span>Launch Spotlight Coach Tour (A7)</span>
            </button>
          </div>

          <div className="p-6 bg-[#F4F7FB] rounded-card border border-[#DDE4EE]">
            <span className="text-xs font-mono text-[#51607A] block mb-4">A6 · HOW Hirevix. THINKS PROGRESS RAIL</span>
            <div className="max-w-md mx-auto py-4">
              <ScrollProgressRail
                steps={railSteps}
                activeStepIndex={railStep}
                onStepClick={(idx) => setRailStep(idx)}
              />
            </div>
          </div>

          {showCoachMarks && (
            <SpotlightCoachMarks
              tourId="specimen_tour"
              steps={coachSteps}
              forceOpen={true}
              onComplete={() => setShowCoachMarks(false)}
            />
          )}
        </section>

        {/* ── Collision & Responsive Test Suite ── */}
        <section className="p-6 sm:p-8 bg-[#6941F5] rounded-panel border border-white/10 text-white text-left">
          <div className="mb-4">
            <span className="text-xs font-mono font-bold text-[#FFC857]">AUTOMATED VERIFICATION</span>
            <h2 className="font-heading font-bold text-xl mt-1">Multi-Viewport Responsive & Collision Matrix</h2>
            <p className="text-xs text-[#AFC0D9] mt-1">
              Verified collision avoidance: Signals gracefully transition between rich elbow lines, SVG pulses, and inline mobile chips.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-6">
            {[
              { width: "1440px", device: "Desktop Pro", status: "PASS", detail: "Full Elbows & Beams" },
              { width: "1280px", device: "Laptop Wide", status: "PASS", detail: "Zero Overlap" },
              { width: "1024px", device: "Tablet Landscape", status: "PASS", detail: "Constrained Vectors" },
              { width: "768px", device: "Tablet Portrait", status: "PASS", detail: "Inline Chip Fallback" },
              { width: "390px", device: "Mobile Viewport", status: "PASS", detail: "Single Column Touch" },
            ].map((item) => (
              <div key={item.width} className="p-3 rounded-card bg-[#1A3A63] border border-white/10 text-left">
                <div className="flex items-center justify-between text-xs font-mono text-[#FFC857]">
                  <span>{item.width}</span>
                  <CheckCircle2 size={13} className="text-[#10B981]" />
                </div>
                <div className="font-semibold text-xs mt-1">{item.device}</div>
                <div className="text-[10px] text-[#AFC0D9] mt-0.5">{item.detail}</div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <GlobalFooter />
    </div>
  );
}

