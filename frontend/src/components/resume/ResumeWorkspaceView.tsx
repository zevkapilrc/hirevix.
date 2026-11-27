"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FileText,
  Upload,
  Plus,
  Eye,
  Target,
  Download,
  Trash2,
  Clock,
  CheckCircle2,
  GitCompare,
  ArrowRight,
  X,
  ChevronRight,
  TrendingUp,
} from "lucide-react";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import {
  ReadinessRing,
  EvidenceChip,
  Tag,
  Button,
  FileDropzone,
} from "@/src/components/ui";
import { ResumeSheet } from "@/src/components/ui/ResumeSheet";
import { useResumeAIStore } from "@/src/modules/resume-ai/store/useResumeAIStore";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";

interface ResumeVersion {
  id: string;
  name: string;
  role: string;
  score: number;
  lastAnalyzed: string;
  checksPassed: number;
  wordCount: number;
  summary: string;
}

const DEFAULT_RESUMES: ResumeVersion[] = [
  {
    id: "res-v3",
    name: "Software_Engineer_AI_Systems_v3.pdf",
    role: "AI Systems Engineer",
    score: 88,
    lastAnalyzed: "Analyzed 2 days ago",
    checksPassed: 26,
    wordCount: 480,
    summary: "Refactored with STAR metrics. Added FastAPI and Docker project deployment evidence.",
  },
  {
    id: "res-v2",
    name: "General_SWE_Resume_v2.pdf",
    role: "Full Stack Developer",
    score: 82,
    lastAnalyzed: "Analyzed 12 days ago",
    checksPassed: 23,
    wordCount: 512,
    summary: "Included React and Node.js backend experience with SQL indexing optimizations.",
  },
  {
    id: "res-v1",
    name: "College_Campus_Placement_v1.docx",
    role: "Graduate Trainee",
    score: 68,
    lastAnalyzed: "Analyzed 1 month ago",
    checksPassed: 18,
    wordCount: 390,
    summary: "Initial baseline upload from campus placement drive.",
  },
];

export function ResumeWorkspaceView() {
  const router = useRouter();
  const { analysisResult } = useResumeAIStore();

  const [resumes, setResumes] = useState<ResumeVersion[]>(() => {
    if (analysisResult?.overallScore) {
      return [
        {
          id: (analysisResult as any)?.resumeId || "res-current",
          name: (analysisResult as any)?.metadata?.fileName || (analysisResult as any)?.fileName || "Latest_Uploaded_Resume.pdf",
          role: (analysisResult as any)?.targetRole || "Target Role",
          score: analysisResult.overallScore,
          lastAnalyzed: "Analyzed just now",
          checksPassed: 25,
          wordCount: 465,
          summary: "Current active analysis in Hyrevix ATS Diagnostic Engine.",
        },
        ...DEFAULT_RESUMES,
      ];
    }
    return DEFAULT_RESUMES;
  });

  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [compareModalOpen, setCompareModalOpen] = useState(false);
  const [historyDrawerResume, setHistoryDrawerResume] = useState<ResumeVersion | null>(null);

  const [compareA, setCompareA] = useState<ResumeVersion>(resumes[0]);
  const [compareB, setCompareB] = useState<ResumeVersion>(resumes[1] || resumes[0]);

  return (
    <HirevixAppShell
      nextBestActionProps={{
        actionText: "Your v3 resume scores 88%. Adding quantitative benchmark metrics can unlock 94%+ ATS pass rate.",
        impactLabel: "+6 pts ATS Lift",
        ctaText: "Open Report",
        ctaHref: `/resume/report/${resumes[0]?.id || "res-v3"}`,
        module: "resume",
      }}
    >
      <div className="space-y-8 pb-16 text-left">
        
        {/* ── Header Strip ── */}
        <section className="relative isolate overflow-hidden rounded-[24px] bg-white border border-[#E9E2FF] p-6 sm:p-8 shadow-xs">
          <HomeHeroBackdrop />
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#3D66A8] px-2 py-0.5 rounded-full bg-[#FAF8FF] border border-[#CFD7E2]">
                  Workspace
                </span>
                <span className="text-xs text-[#6B6585]">•</span>
                <span className="text-xs text-[#6B6585] font-sans">
                  {resumes.length} {resumes.length === 1 ? "Resume" : "Resumes"} Managed
                </span>
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl text-[#120D2B] font-normal tracking-tight m-0">
                Resume Workspace
              </h1>
              <p className="font-sans text-sm text-[#6B6585] m-0 max-w-2xl">
                Track versions, inspect 28-point ATS diagnostics, and compare revisions before applying.
              </p>
            </div>

            <div className="flex items-center gap-2.5 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setCompareModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-[#FAF8FF] border border-[#E5EAF1] text-[#120D2B] font-sans text-xs font-semibold shadow-2xs transition-colors cursor-pointer"
              >
                <GitCompare className="w-3.5 h-3.5 text-[#17143F]" />
                <span>Compare Versions</span>
              </button>
              <Link
                href="/resume/analyze"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#6941F5] hover:bg-[#1B1535] text-white font-sans text-xs font-semibold shadow-2xs transition-colors no-underline"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Upload &amp; Analyze</span>
              </Link>
              <Link
                href="/resume/create"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white hover:bg-[#FAF8FF] border border-[#E5EAF1] text-[#120D2B] font-sans text-xs font-semibold shadow-2xs transition-colors no-underline"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>New in Builder</span>
              </Link>
            </div>
          </div>
        </section>

        {/* ── Resume Grid ── */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Dashed "New resume" card per Section 10.4 */}
          <Link
            href="/resume/builder"
            className="p-6 rounded-[24px] border-2 border-dashed border-[#E9E2FF] hover:border-[#5B3FD9] bg-[#FAF8FF]/70 hover:bg-[#FAF8FF] transition-all flex flex-col items-center justify-center text-center space-y-4 group min-h-[360px] no-underline shadow-2xs hover:shadow-soft-sm"
          >
            <div className="w-14 h-14 rounded-2xl bg-white border border-[#E9E2FF] group-hover:border-[#5B3FD9]/40 text-[#5B3FD9] flex items-center justify-center transition-colors shadow-2xs group-hover:scale-105 duration-200">
              <Plus className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <h3 className="font-sans text-base font-bold text-[#17143F] group-hover:text-[#5B3FD9] m-0">
                New Resume
              </h3>
              <p className="font-sans text-xs text-[#51607A] mt-1 max-w-[200px] leading-relaxed">
                Build from an ATS-proven layout or import existing text
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B3FD9] pt-1">
              <span>Open Builder</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>

          {resumes.map((res, idx) => (
            <div
              key={res.id}
              className="p-5 rounded-[24px] bg-white border border-[#E9E2FF] shadow-2xs hover:shadow-soft-md hover:border-[#5B3FD9]/40 transition-all flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-3.5">
                {/* Code-rendered mini A4 preview thumbnail */}
                <div className="relative aspect-[16/10] rounded-xl bg-[#FAF8FF] border border-[#E9E2FF]/60 overflow-hidden p-2 select-none">
                  <div className="w-[160%] h-[160%] transform scale-[0.62] origin-top-left pointer-events-none">
                    <ResumeSheet
                      name={res.name.replace(/\.[^/.]+$/, "").replace(/_/g, " ")}
                      role={res.role}
                      score={res.score}
                      className="border-none shadow-none text-[9px]"
                    />
                  </div>
                  <div className="absolute top-2 right-2">
                    <ReadinessRing score={res.score} size={48} strokeWidth={5} module="resume" />
                  </div>
                </div>

                {/* Info & Meta */}
                <div>
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#51607A]">
                    <span className="font-semibold text-[#5B3FD9] uppercase tracking-wider">
                      {idx === 0 ? "Active Primary" : `Revision 0${resumes.length - idx}`}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{res.lastAnalyzed}</span>
                    </span>
                  </div>
                  <h3 className="font-sans text-sm font-bold text-[#17143F] m-0 mt-1 line-clamp-1">
                    {res.name}
                  </h3>
                </div>

                {/* Target Role & Checks */}
                <div className="p-3 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#51607A]">Target Role:</span>
                    <span className="font-semibold text-[#17143F]">{res.role}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#51607A]">ATS Checks:</span>
                    <span className="font-mono font-bold text-[#10B981]">{res.checksPassed} / 28 Passed</span>
                  </div>
                  <p className="font-sans text-[11px] text-[#51607A] m-0 pt-1 border-t border-[#E9E2FF]/80 line-clamp-2">
                    {res.summary}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 border-t border-[#E9E2FF] flex items-center justify-between gap-2">
                <Link
                  href={`/resume/report/${res.id}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF8FF] hover:bg-[#F0ECFF] text-[#5B3FD9] font-sans text-xs font-semibold no-underline border border-[#E9E2FF] transition-colors"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>View report</span>
                </Link>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setHistoryDrawerResume(res)}
                    className="p-1.5 rounded-lg text-[#51607A] hover:text-[#17143F] hover:bg-[#FAF8FF] transition-colors cursor-pointer"
                    title="Version History"
                  >
                    <Clock className="w-4 h-4" />
                  </button>
                  <Link
                    href="/resume/tailor"
                    className="p-1.5 rounded-lg text-[#51607A] hover:text-[#5B3FD9] hover:bg-[#F0ECFF] transition-colors"
                    title="Tailor to Job"
                  >
                    <Target className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* ── Version Compare Modal ── */}
        {compareModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="w-full max-w-3xl rounded-3xl bg-white border border-[#E5EAF1] shadow-wine-lg p-6 sm:p-8 space-y-6 animate-in fade-in zoom-in-95 duration-150">
              <div className="flex items-center justify-between border-b border-[#E5EAF1] pb-4">
                <div className="flex items-center gap-2">
                  <GitCompare className="w-5 h-5 text-[#17143F]" />
                  <h3 className="font-serif text-xl text-[#120D2B] font-normal m-0">
                    Compare Resume Revisions
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setCompareModalOpen(false)}
                  className="p-1.5 rounded-xl text-[#6B6585] hover:text-[#120D2B] hover:bg-[#F4F6F9] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Selectors */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-mono text-[#6B6585] uppercase font-bold">Base Revision (A)</label>
                  <select
                    value={compareA.id}
                    onChange={(e) => setCompareA(resumes.find((r) => r.id === e.target.value) || resumes[0])}
                    className="w-full p-2.5 rounded-xl border border-[#E5EAF1] text-xs font-sans font-semibold bg-white text-[#120D2B] focus:outline-none focus:border-[#3D66A8] focus:ring-2 focus:ring-[#3D66A8]/20 transition"
                  >
                    {resumes.map((r) => (
                      <option key={r.id} value={r.id}>{r.name} ({r.score}%)</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-mono text-[#6B6585] uppercase font-bold">Target Revision (B)</label>
                  <select
                    value={compareB.id}
                    onChange={(e) => setCompareB(resumes.find((r) => r.id === e.target.value) || resumes[1] || resumes[0])}
                    className="w-full p-2.5 rounded-xl border border-[#E5EAF1] text-xs font-sans font-semibold bg-white text-[#120D2B] focus:outline-none focus:border-[#3D66A8] focus:ring-2 focus:ring-[#3D66A8]/20 transition"
                  >
                    {resumes.map((r) => (
                      <option key={r.id} value={r.id}>{r.name} ({r.score}%)</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Delta Comparison Matrix */}
              <div className="grid grid-cols-3 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-[#F4F6F9] border border-[#E5EAF1] text-center space-y-1">
                  <div className="text-[11px] font-mono text-[#6B6585]">ATS Overall Score</div>
                  <div className="text-xl font-mono font-bold text-[#120D2B]">
                    {compareA.score}% → {compareB.score}%
                  </div>
                  <div className={`font-mono text-xs font-semibold ${compareB.score >= compareA.score ? "text-[#1F8A5B]" : "text-[#C2272D]"}`}>
                    {compareB.score >= compareA.score ? `+${compareB.score - compareA.score}% improvement` : `${compareB.score - compareA.score}% change`}
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#F4F6F9] border border-[#E5EAF1] text-center space-y-1">
                  <div className="text-[11px] font-mono text-[#6B6585]">28-Point Checks Passed</div>
                  <div className="text-xl font-mono font-bold text-[#120D2B]">
                    {compareA.checksPassed} → {compareB.checksPassed}
                  </div>
                  <div className="font-mono text-xs font-semibold text-[#1F8A5B]">
                    {compareB.checksPassed >= compareA.checksPassed ? `+${compareB.checksPassed - compareA.checksPassed} checks verified` : `${compareB.checksPassed - compareA.checksPassed} checks`}
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#F4F6F9] border border-[#E5EAF1] text-center space-y-1">
                  <div className="text-[11px] font-mono text-[#6B6585]">Word Count</div>
                  <div className="text-xl font-mono font-bold text-[#120D2B]">
                    {compareA.wordCount} → {compareB.wordCount}
                  </div>
                  <div className="font-mono text-xs text-[#6B6585]">
                    Optimal (450–600 words)
                  </div>
                </div>
              </div>

              {/* Key Delta Notes */}
              <div className="p-4 rounded-2xl bg-[#F4F6F9] border border-[#CFD7E2] space-y-2">
                <div className="font-sans text-xs font-bold text-[#17143F]">Key Changes Highlighted:</div>
                <ul className="text-xs font-sans text-[#6B6585] space-y-1 pl-4 list-disc m-0">
                  <li>Upgraded passive verbs to high-impact leadership verbs (&ldquo;Engineered&rdquo;, &ldquo;Optimized&rdquo;, &ldquo;Architected&rdquo;).</li>
                  <li>Injected verified Docker & FastAPI deployment repository links into Experience section.</li>
                  <li>Eliminated 2 structural formatting warnings in Education column ordering.</li>
                </ul>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setCompareModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl bg-[#6941F5] hover:bg-[#1B1535] text-white font-sans text-xs font-semibold cursor-pointer border-none transition-colors"
                >
                  Close comparison
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ── Version History Drawer ── */}
        {historyDrawerResume && (
          <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex justify-end">
            <div className="w-full max-w-md h-full bg-white border-l border-[#E5EAF1] shadow-wine-lg p-6 space-y-6 flex flex-col justify-between overflow-y-auto animate-in slide-in-from-right duration-200">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-[#E5EAF1] pb-4">
                  <div>
                    <h3 className="font-serif text-lg text-[#120D2B] font-normal m-0">
                      Version History
                    </h3>
                    <p className="font-mono text-xs text-[#6B6585] m-0">
                      {historyDrawerResume.name}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setHistoryDrawerResume(null)}
                    className="p-1.5 rounded-xl text-[#6B6585] hover:text-[#120D2B] hover:bg-[#F4F6F9] cursor-pointer transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Timeline */}
                <div className="space-y-4 pl-4 border-l-2 border-[#E5EAF1]">
                  {[
                    { date: "2 days ago", event: "ATS Diagnostic scan run (88%)", note: "Passed 26 of 28 ATS checks" },
                    { date: "5 days ago", event: "Bullet point revision", note: "Integrated Action-Context-Result phrasing" },
                    { date: "12 days ago", event: "Original upload from local drive", note: "Initial diagnostic (82%)" },
                  ].map((item, i) => (
                    <div key={i} className="relative space-y-0.5">
                      <span className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#6941F5] ring-4 ring-white" />
                      <div className="font-mono text-[10px] text-[#6B6585]">{item.date}</div>
                      <div className="font-sans text-xs font-bold text-[#120D2B]">{item.event}</div>
                      <div className="font-sans text-xs text-[#6B6585]">{item.note}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#E5EAF1]">
                <Link
                  href={`/resume/report/${historyDrawerResume.id}`}
                  className="w-full py-2.5 rounded-xl bg-[#6941F5] hover:bg-[#1B1535] text-white font-sans text-xs font-semibold text-center block no-underline transition-colors"
                >
                  Open Full Diagnostic Report
                </Link>
              </div>
            </div>
          </div>
        )}

      </div>
    </HirevixAppShell>
  );
}

export default ResumeWorkspaceView;
