"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FileText,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Target,
  Sparkles,
  Layers,
  Check,
  X,
  Lock,
  Eye,
  FileCheck,
  Building2,
  Compass,
} from "lucide-react";
import { SAMPLE_PROFILES, SampleProfile } from "./ResumeUploadHero";

interface ResumeIntelligenceEditorialSectionsProps {
  onScrollToUpload?: () => void;
  onSelectSampleProfile?: (profile: SampleProfile) => void;
}

export function ResumeIntelligenceEditorialSections({
  onScrollToUpload,
  onSelectSampleProfile,
}: ResumeIntelligenceEditorialSectionsProps) {
  const [activeTab, setActiveTab] = useState<"beforeAfter" | "evidence">("evidence");

  return (
    <div className="space-y-16 sm:space-y-24 py-14 sm:py-20 bg-[#FFFFFF] text-[#171316]">
      
      {/* ─────────────────────────────────────────────────────────────
          SECTION 1: WHAT Hirevix. LOOKS AT (Section 25)
          ───────────────────────────────────────────────────────────── */}
      <section className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        <div className="text-center space-y-3 max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFFFFF] text-[#28252D] text-[11px] font-mono font-bold uppercase tracking-wider border border-[#E6E1EC]/35">
            <Target size={13} />
            <span>Comprehensive Audit</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#171316] tracking-tight font-sans">
            What Hirevix. Looks At
          </h2>
          <p className="text-xs sm:text-sm text-[#6E6367] leading-relaxed">
            Our intelligence engine evaluates your resume across three foundational dimensions, inspecting every section with deterministic rigor.
          </p>
        </div>

        {/* 3 Column Clean Editorial Grid (Section 25) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Column 1: CONTENT */}
          <div className="bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] p-6 shadow-xs space-y-4 hover:border-[#5F4A8B]/30 transition-all group">
            <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#FFFFFF] text-[#28252D] flex items-center justify-center font-bold text-xs font-mono">
                  01
                </div>
                <h3 className="text-sm font-bold text-[#171316] uppercase tracking-wider font-mono">
                  Content
                </h3>
              </div>
              <span className="text-[10px] font-mono text-[#6E6367]">Substance</span>
            </div>

            <p className="text-xs text-[#6E6367] leading-relaxed">
              Verifies the factual depth, credibility, and impact of your professional milestones.
            </p>

            <ul className="space-y-2 text-xs text-[#171316] pt-1">
              {[
                "Experience depth & chronological continuity",
                "Quantifiable achievements & business metrics",
                "Technical, domain & leadership skills",
                "High-impact projects & key contributions",
                "Education, degrees & accredited credentials",
                "Industry-specific vocabulary & keyword depth",
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <Check size={14} className="text-[#16A34A] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: STRUCTURE */}
          <div className="bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] p-6 shadow-xs space-y-4 hover:border-[#5F4A8B]/30 transition-all group">
            <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#FFFFFF] text-[#28252D] flex items-center justify-center font-bold text-xs font-mono">
                  02
                </div>
                <h3 className="text-sm font-bold text-[#171316] uppercase tracking-wider font-mono">
                  Structure
                </h3>
              </div>
              <span className="text-[10px] font-mono text-[#6E6367]">Layout &amp; ATS</span>
            </div>

            <p className="text-xs text-[#6E6367] leading-relaxed">
              Audits formatting hierarchy and machine readability across leading applicant tracking systems.
            </p>

            <ul className="space-y-2 text-xs text-[#171316] pt-1">
              {[
                "Standard section headers & parsing hierarchy",
                "Multi-column & table parsing reliability",
                "Typography consistency & visual balance",
                "6-second recruiter visual eye-flow pattern",
                "Font encoding & vector text extraction",
                "Deterministic 28-point ATS compliance audit",
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <Check size={14} className="text-[#16A34A] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: CAREER RELEVANCE */}
          <div className="bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] p-6 shadow-xs space-y-4 hover:border-[#5F4A8B]/30 transition-all group">
            <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#FFFFFF] text-[#28252D] flex items-center justify-center font-bold text-xs font-mono">
                  03
                </div>
                <h3 className="text-sm font-bold text-[#171316] uppercase tracking-wider font-mono">
                  Career Relevance
                </h3>
              </div>
              <span className="text-[10px] font-mono text-[#6E6367]">Alignment</span>
            </div>

            <p className="text-xs text-[#6E6367] leading-relaxed">
              Measures how strongly your experience signals readiness for your target role and seniority.
            </p>

            <ul className="space-y-2 text-xs text-[#171316] pt-1">
              {[
                "Target role & seniority benchmark alignment",
                "Required vs. demonstrated competency matching",
                "Concrete source evidence for claimed skills",
                "Identified skill gaps with targeted suggestions",
                "Career trajectory & promotion readiness",
                "Competitive positioning against market peers",
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <Check size={14} className="text-[#16A34A] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 2: EVIDENCE-FIRST RESUME INTELLIGENCE (Section 26)
          ───────────────────────────────────────────────────────────── */}
      <section className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        <div className="bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] p-6 sm:p-10 shadow-sm space-y-8">
          
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFFFFF] text-[#28252D] text-[11px] font-mono font-bold uppercase tracking-wider border border-[#E6E1EC]/35">
              <Sparkles size={13} />
              <span>Grounded Evaluation</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#171316] tracking-tight font-sans">
              Evidence-First Resume Intelligence
            </h2>
            <p className="text-xs sm:text-sm text-[#6E6367] leading-relaxed">
              Hirevix. doesn&apos;t just search for keywords. It identifies the concrete evidence behind your experience and shows where important accomplishments are missing or unclear.
            </p>
          </div>

          {/* Concrete Visual Example Card (Section 26) */}
          <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC]">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-[#6E6367] uppercase">Skill Evaluated:</span>
                <span className="px-2.5 py-0.5 rounded-md bg-[#FFFFFF] text-[#28252D] font-mono font-bold text-xs border border-[#5F4A8B]/20">
                  Python
                </span>
              </div>
              <span className="text-[11px] font-mono text-[#16A34A] font-semibold">
                Evidence Confidence: 84%
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Evidence Found Card */}
              <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#16A34A]/25 space-y-2 shadow-2xs">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#16A34A] font-mono uppercase">
                  <CheckCircle2 size={14} />
                  <span>Found Evidence</span>
                </div>
                <blockquote className="text-xs text-[#171316] italic border-l-2 border-[#16A34A] pl-3 py-0.5">
                  &ldquo;Built predictive telemetry models using Python for 14M events/min, reducing p99 tail latency by 42%...&rdquo;
                </blockquote>
                <p className="text-[11px] text-[#6E6367]">
                  Quantified production metric provides strong proof of high-scale engineering ability.
                </p>
              </div>

              {/* Evidence Missing Card */}
              <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#B7791F]/30 space-y-2 shadow-2xs">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#B7791F] font-mono uppercase">
                  <AlertTriangle size={14} />
                  <span>Missing Evidence</span>
                </div>
                <div className="text-xs text-[#171316] font-medium">
                  Production Deployment &amp; CI/CD Pipeline Verification
                </div>
                <p className="text-[11px] text-[#6E6367]">
                  The resume demonstrates algorithmic use but lacks mention of packaging, automated testing (pytest), or containerized deployment (Docker).
                </p>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 3: WHAT HAPPENS NEXT — WORKFLOW (Section 54)
          ───────────────────────────────────────────────────────────── */}
      <section className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        <div className="text-center space-y-3 max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFFFFF] text-[#28252D] text-[11px] font-mono font-bold uppercase tracking-wider border border-[#E6E1EC]/35">
            <Compass size={13} />
            <span>The Intelligence Workflow</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#171316] tracking-tight font-sans">
            From Raw Document to Career Advantage
          </h2>
          <p className="text-xs sm:text-sm text-[#6E6367]">
            Four intelligent phases turn your existing resume into a structured roadmap for advancement.
          </p>
        </div>

        {/* 4 Steps Flow */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {[
            {
              step: "01",
              title: "Upload",
              desc: "Secure document intake. Your original file layout is preserved without unwanted alteration.",
            },
            {
              step: "02",
              title: "Understand",
              desc: "Deterministic extraction reads layout geometry, typography, tables, and credentials.",
            },
            {
              step: "03",
              title: "Analyze",
              desc: "Audited against 28 ATS compliance rules, industry keywords, and concrete evidence gaps.",
            },
            {
              step: "04",
              title: "Improve",
              desc: "Actionable STAR rewrites, tailored career pathways, and 1-click optimization in Forge.",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs space-y-2.5 hover:border-[#5F4A8B]/40 transition-colors"
            >
              <span className="text-xs font-mono font-bold text-[#28252D] bg-[#FFFFFF] px-2 py-0.5 rounded">
                STEP {item.step}
              </span>
              <h3 className="text-sm font-bold text-[#171316] pt-1">
                {item.title}
              </h3>
              <p className="text-xs text-[#6E6367] leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 4: SEE WHAT CHANGES — ORIGINAL VS OPTIMIZED (Section 27)
          ───────────────────────────────────────────────────────────── */}
      <section className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        <div className="rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] p-6 sm:p-10 shadow-sm space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFFFFF] text-[#28252D] text-[11px] font-mono font-bold uppercase tracking-wider border border-[#E6E1EC]/35">
              <Layers size={13} />
              <span>Intelligent Transformation</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#171316] tracking-tight font-sans">
              See What Changes
            </h2>
            <p className="text-xs sm:text-sm text-[#6E6367] max-w-2xl leading-relaxed">
              After analysis, Hirevix. will show you what can be improved &mdash; elevating clarity, metrics, and hiring resonance while keeping your authentic voice.
            </p>
          </div>

          {/* Before & After Comparison Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            
            {/* Before (Original Draft) */}
            <div className="p-5 rounded-2xl border border-[#F2D2D2]/50 bg-rose-50/40 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono font-bold text-[#B42318] pb-2 border-b border-[#F2D2D2]/50">
                <span className="flex items-center gap-1.5">
                  <X size={14} /> ORIGINAL RESUME DRAFT
                </span>
                <span className="text-[10px]">Unquantified &bull; Passive</span>
              </div>
              <p className="text-xs text-[#171316] italic leading-relaxed">
                &ldquo;Worked on Python models for company data processing and helped the backend team with servers. Managed database updates when needed.&rdquo;
              </p>
              <div className="pt-2 text-[11px] text-[#6E6367] space-y-1">
                <div className="text-[#B74747] font-semibold">&bull; Weak action verbs (&ldquo;Worked on&rdquo;, &ldquo;helped&rdquo;)</div>
                <div className="text-[#B74747] font-semibold">&bull; Zero measurable business outcomes or scale numbers</div>
                <div className="text-[#B74747] font-semibold">&bull; Misses technical keywords (Kafka, latency, distributed)</div>
              </div>
            </div>

            {/* After (Hirevix. Optimized) */}
            <div className="p-5 rounded-2xl border border-[#16A34A]/30 bg-[#16A34A]/5 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono font-bold text-[#16A34A] pb-2 border-b border-[#16A34A]/30">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 size={14} /> Hirevix.-OPTIMIZED BULLET
                </span>
                <span className="text-[10px] font-bold">Google XYZ Calibrated</span>
              </div>
              <p className="text-xs text-[#171316] font-medium leading-relaxed">
                &ldquo;Architected distributed Python streaming pipelines handling 14M events/min, slashing p99 tail latency by 42% and reducing annual cloud egress costs by $340K.&rdquo;
              </p>
              <div className="pt-2 text-[11px] text-[#16A34A] space-y-1 font-medium">
                <div>&bull; Strong technical leadership verb (&ldquo;Architected&rdquo;)</div>
                <div>&bull; Two verified quantifiable outcomes (42% latency, $340K savings)</div>
                <div>&bull; Fully aligned with Tier-1 engineering benchmarks</div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 5: INDUSTRY APPLICABILITY (Section 31)
          ───────────────────────────────────────────────────────────── */}
      <section className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        <div className="p-6 sm:p-8 rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] text-center space-y-4">
          <div className="space-y-1 max-w-xl mx-auto">
            <h3 className="text-base sm:text-lg font-bold text-[#171316]">
              Calibrated Across Diverse Disciplines
            </h3>
            <p className="text-xs text-[#6E6367]">
              Hirevix. adapts its intelligence models to the exact vocabulary, credentials, and evidence expectations of your field.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            {[
              "Technology & Software",
              "Executive & Product",
              "Finance & Banking",
              "Healthcare & Clinical",
              "Engineering & Infrastructure",
              "Science & Research",
              "Law & Compliance",
              "Education & Academia",
              "Design & Creative",
              "Marketing & Growth",
            ].map((ind) => (
              <span
                key={ind}
                className="px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-xs font-semibold text-[#171316] hover:border-[#5F4A8B]/30 hover:text-[#5F4A8B] transition-colors"
              >
                {ind}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 6: PRIVACY & SECURITY (Sections 28 & 29)
          ───────────────────────────────────────────────────────────── */}
      <section className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        <div className="p-6 sm:p-8 rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#FFFFFF] text-[#28252D] flex items-center justify-center shrink-0 border border-[#5F4A8B]/15">
              <ShieldCheck size={26} />
            </div>
            <div className="space-y-1.5 text-left">
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-[#171316]">
                  Your Resume Is Your Data.
                </h3>
                <span className="text-[10px] font-mono font-bold text-[#16A34A] bg-[#16A34A]/10 px-2 py-0.5 rounded">
                  Private Session
                </span>
              </div>
              <p className="text-xs text-[#6E6367] max-w-2xl leading-relaxed">
                Your uploaded document is processed through Hirevix.&apos;s private analysis pipeline to extract skills and structure. Your original file remains untouched, is never made public, and is never used to train public third-party AI models without explicit consent.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="flex items-center gap-1.5 text-xs text-[#6E6367] font-mono">
              <Lock size={13} className="text-[#16A34A]" />
              <span>TLS 256-bit In-Transit</span>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 7: SAMPLE PROFILES ANALYSIS (Section 30)
          ───────────────────────────────────────────────────────────── */}
      <section className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        <div className="p-6 sm:p-10 rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E6E1EC]">
            <div className="space-y-1 text-left">
              <h3 className="text-base sm:text-lg font-bold text-[#171316]">
                Explore Sample Intelligence Reports
              </h3>
              <p className="text-xs text-[#6E6367]">
                Test-drive our 28-point intelligence engine using calibrated resumes across seniority levels.
              </p>
            </div>
            <span className="text-xs font-mono font-bold text-[#28252D]">
              Instant Interactive Preview
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {SAMPLE_PROFILES.map((p) => (
              <div
                key={p.id}
                className="p-4 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] hover:border-[#5F4A8B]/40 transition-all space-y-3 text-left"
              >
                <div>
                  <div className="text-xs font-bold text-[#171316]">{p.name}</div>
                  <div className="text-[11px] text-[#28252D] font-semibold">{p.role}</div>
                  <div className="text-[10px] text-[#6E6367]">{p.company}</div>
                </div>

                <div className="flex items-center justify-between text-xs pt-1 border-t border-[#E6E1EC]/60">
                  <span className="font-mono text-[10px] text-[#6E6367]">ATS Benchmark</span>
                  <span className="font-mono font-bold text-[#16A34A]">{p.atsScore}/100</span>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectSampleProfile?.(p)}
                  className="w-full py-2 px-3 rounded-lg bg-[#FFFFFF] hover:bg-[#FFFFFF] text-[#28252D] border border-[#E6E1EC] hover:border-[#5F4A8B]/30 text-xs font-bold transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <span>Test with {p.name.split(" ")[0]}</span>
                  <ArrowRight size={12} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 8: FINAL CTA BANNER (Section 54)
          ───────────────────────────────────────────────────────────── */}
      <section className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        <div
          style={{
            background: "linear-gradient(135deg, #000000 0%, #000000 50%, #000000 100%)",
          }}
          className="rounded-3xl p-8 sm:p-12 text-center text-white shadow-xl space-y-6 relative overflow-hidden"
        >
          <div className="max-w-2xl mx-auto space-y-3">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight font-brand text-white !text-white">
              Ready to turn your resume into your career advantage?
            </h2>
            <p className="text-xs sm:text-sm text-[#F7F5F2]/90 leading-relaxed font-normal">
              Upload your resume once. Get a complete, career-focused analysis with mathematical ATS precision.
            </p>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={onScrollToUpload}
              className="px-8 py-3.5 rounded-xl bg-[#FFFFFF] text-[#28252D] hover:bg-[#FFFFFF] active:bg-[#FFFFFF] text-xs font-bold tracking-tight transition-all shadow-lg hover:shadow-xl cursor-pointer inline-flex items-center gap-2 select-none"
            >
              <span>Upload Your Resume</span>
              <ArrowRight size={14} />
            </button>
          </div>

          <div className="text-[11px] text-[#F7F5F2]/60 pt-2 font-mono">
            PDF &bull; DOCX &bull; JPG &bull; PNG &bull; Max 15MB
          </div>
        </div>
      </section>

    </div>
  );
}
