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
import { ResumeHubNav } from "@/src/components/resume/ResumeHubNav";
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
          summary: "Current active analysis in Hirevix. ATS Diagnostic Engine.",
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
        actionText: analysisResult?.overallScore
          ? `Your active resume scored ${analysisResult.overallScore}/100. Review prioritized fixes to strengthen ATS readability.`
          : "Run a 28-point ATS audit on your active resume to identify formatting and keyword improvements.",
        impactLabel: analysisResult?.overallScore ? "Active Report" : "28-Point Check",
        ctaText: analysisResult?.overallScore ? "Open Report" : "Analyze Resume",
        ctaHref: analysisResult?.overallScore
          ? `/resume/report/${resumes[0]?.id || "res-current"}`
          : "/resume/analyze",
        module: "resume",
      }}
    >
      <div className="space-y-6 pb-16 text-left">
        <ResumeHubNav activeTab="my-resumes" inAppShell />
        
        {/* ── Header Strip ── */}
        <section className="relative isolate overflow-hidden rounded-[24px] bg-[#FFFFFF] border border-[#E6E1EC] p-6 sm:p-8 shadow-xs">
          <HomeHeroBackdrop />
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#5F4A8B] px-2 py-0.5 rounded-full bg-[#FFFFFF] border border-[#E6E1EC]">
                  Workspace
                </span>
                <span className="text-xs text-[#7E778B]">•</span>
                <span className="text-xs text-[#7E778B] font-sans">
                  {resumes.length} {resumes.length === 1 ? "Resume" : "Resumes"} Managed
                </span>
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl text-[#28252D] font-normal tracking-tight m-0">
                Resume Workspace
              </h1>
              <p className="font-sans text-sm text-[#7E778B] m-0 max-w-2xl">
                Track versions, inspect 28-point ATS diagnostics, and compare revisions before applying.
              </p>
            </div>

            <div className="flex items-center gap-2.5 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setCompareModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FFFFFF] hover:bg-[#F7F5F2] border border-[#E6E1EC] text-[#28252D] font-sans text-xs font-semibold shadow-2xs transition-colors cursor-pointer"
              >
                <GitCompare className="w-3.5 h-3.5 text-[#28252D]" />
                <span>Compare Versions</span>
              </button>
              <Link
                href="/resume/analyze"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white font-sans text-xs font-semibold shadow-2xs transition-colors no-underline"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Upload &amp; Analyze</span>
              </Link>
              <Link
                href="/resume/create"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FFFFFF] hover:bg-[#F7F5F2] border border-[#E6E1EC] text-[#28252D] font-sans text-xs font-semibold shadow-2xs transition-colors no-underline"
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
            className="p-6 rounded-[24px] border-2 border-dashed border-[#E6E1EC] hover:border-[#5F4A8B] bg-[#FFFFFF]/70 hover:bg-[#F7F5F2] transition-all flex flex-col items-center justify-center text-center space-y-4 group min-h-[360px] no-underline shadow-2xs hover:shadow-soft-sm"
          >
            <div className="w-14 h-14 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] group-hover:border-[#5F4A8B]/40 text-[#5F4A8B] flex items-center justify-center transition-colors shadow-2xs group-hover:scale-105 duration-200">
              <Plus className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <h3 className="font-sans text-base font-bold text-[#28252D] group-hover:text-[#5F4A8B] m-0">
                New Resume
              </h3>
              <p className="font-sans text-xs text-[#575163] mt-1 max-w-[200px] leading-relaxed">
                Build from an ATS-proven layout or import existing text
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5F4A8B] pt-1">
              <span>Open Builder</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>

          {resumes.map((res, idx) => (
            <div
              key={res.id}
              className="p-5 rounded-[24px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs hover:shadow-soft-md hover:border-[#5F4A8B]/40 transition-all flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-3.5">
                {/* Code-rendered mini A4 preview thumbnail */}
                <div className="relative aspect-[16/10] rounded-xl bg-[#FFFFFF] border border-[#E6E1EC]/60 overflow-hidden p-2 select-none">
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
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#575163]">
                    <span className="font-semibold text-[#5F4A8B] uppercase tracking-wider">
                      {res.id.startsWith("res-v")
                        ? "Sample Benchmark"
                        : idx === 0
                        ? "Active Primary"
                        : `Revision 0${resumes.length - idx}`}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{res.lastAnalyzed}</span>
                    </span>
                  </div>
                  <h3 className="font-sans text-sm font-bold text-[#28252D] m-0 mt-1 line-clamp-1">
                    {res.name}
                  </h3>
                </div>

                {/* Target Role & Checks */}
                <div className="p-3 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#575163]">Target Role:</span>
                    <span className="font-semibold text-[#28252D]">{res.role}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#575163]">ATS Checks:</span>
                    <span className="font-mono font-bold text-[#10B981]">{res.checksPassed} / 28 Passed</span>
                  </div>
                  <p className="font-sans text-[11px] text-[#575163] m-0 pt-1 border-t border-[#E6E1EC]/80 line-clamp-2">
                    {res.summary}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 border-t border-[#E6E1EC] flex items-center justify-between gap-2">
                <Link
                  href={`/resume/report/${res.id}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FFFFFF] hover:bg-[#E8DFF0] text-[#5F4A8B] font-sans text-xs font-semibold no-underline border border-[#E6E1EC] transition-colors"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>View report</span>
                </Link>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setHistoryDrawerResume(res)}
                    className="p-1.5 rounded-lg text-[#575163] hover:text-[#28252D] hover:bg-[#F7F5F2] transition-colors cursor-pointer"
                    title="Version History"
                  >
                    <Clock className="w-4 h-4" />
                  </button>
                  <Link
                    href="/resume/tailor"
                    className="p-1.5 rounded-lg text-[#575163] hover:text-[#5F4A8B] hover:bg-[#E8DFF0] transition-colors"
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
          <div className="fixed inset-0 z-50 bg-black/40  flex items-center justify-center p-4">
            <div className="w-full max-w-3xl rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-wine-lg p-6 sm:p-8 space-y-6 animate-in fade-in zoom-in-95 duration-150">
              <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-4">
                <div className="flex items-center gap-2">
                  <GitCompare className="w-5 h-5 text-[#28252D]" />
                  <h3 className="font-serif text-xl text-[#28252D] font-normal m-0">
                    Compare Resume Revisions
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setCompareModalOpen(false)}
                  className="p-1.5 rounded-xl text-[#7E778B] hover:text-[#28252D] hover:bg-[#F7F5F2] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Selectors */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-mono text-[#7E778B] uppercase font-bold">Base Revision (A)</label>
                  <select
                    value={compareA.id}
                    onChange={(e) => setCompareA(resumes.find((r) => r.id === e.target.value) || resumes[0])}
                    className="w-full p-2.5 rounded-xl border border-[#E6E1EC] text-xs font-sans font-semibold bg-[#FFFFFF] text-[#28252D] focus:outline-none focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/20 transition"
                  >
                    {resumes.map((r) => (
                      <option key={r.id} value={r.id}>{r.name} ({r.score}%)</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-mono text-[#7E778B] uppercase font-bold">Target Revision (B)</label>
                  <select
                    value={compareB.id}
                    onChange={(e) => setCompareB(resumes.find((r) => r.id === e.target.value) || resumes[1] || resumes[0])}
                    className="w-full p-2.5 rounded-xl border border-[#E6E1EC] text-xs font-sans font-semibold bg-[#FFFFFF] text-[#28252D] focus:outline-none focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/20 transition"
                  >
                    {resumes.map((r) => (
                      <option key={r.id} value={r.id}>{r.name} ({r.score}%)</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Delta Comparison Matrix */}
              <div className="grid grid-cols-3 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-[#F7F5F2] border border-[#E6E1EC] text-center space-y-1">
                  <div className="text-[11px] font-mono text-[#7E778B]">ATS Overall Score</div>
                  <div className="text-xl font-mono font-bold text-[#28252D]">
                    {compareA.score}% → {compareB.score}%
                  </div>
                  <div className={`font-mono text-xs font-semibold ${compareB.score >= compareA.score ? "text-[#1F8A5B]" : "text-[#C2272D]"}`}>
                    {compareB.score >= compareA.score ? `+${compareB.score - compareA.score}% improvement` : `${compareB.score - compareA.score}% change`}
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#F7F5F2] border border-[#E6E1EC] text-center space-y-1">
                  <div className="text-[11px] font-mono text-[#7E778B]">28-Point Checks Passed</div>
                  <div className="text-xl font-mono font-bold text-[#28252D]">
                    {compareA.checksPassed} → {compareB.checksPassed}
                  </div>
                  <div className="font-mono text-xs font-semibold text-[#1F8A5B]">
                    {compareB.checksPassed >= compareA.checksPassed ? `+${compareB.checksPassed - compareA.checksPassed} checks verified` : `${compareB.checksPassed - compareA.checksPassed} checks`}
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#F7F5F2] border border-[#E6E1EC] text-center space-y-1">
                  <div className="text-[11px] font-mono text-[#7E778B]">Word Count</div>
                  <div className="text-xl font-mono font-bold text-[#28252D]">
                    {compareA.wordCount} → {compareB.wordCount}
                  </div>
                  <div className="font-mono text-xs text-[#7E778B]">
                    Optimal (450-600 words)
                  </div>
                </div>
              </div>

              {/* Key Delta Notes */}
              <div className="p-4 rounded-2xl bg-[#F7F5F2] border border-[#E6E1EC] space-y-2">
                <div className="font-sans text-xs font-bold text-[#28252D]">Key Changes Highlighted:</div>
                <ul className="text-xs font-sans text-[#7E778B] space-y-1 pl-4 list-disc m-0">
                  <li>Upgraded passive verbs to high-impact leadership verbs (&ldquo;Engineered&rdquo;, &ldquo;Optimized&rdquo;, &ldquo;Architected&rdquo;).</li>
                  <li>Injected verified Docker & FastAPI deployment repository links into Experience section.</li>
                  <li>Eliminated 2 structural formatting warnings in Education column ordering.</li>
                </ul>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setCompareModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white font-sans text-xs font-semibold cursor-pointer border-none transition-colors"
                >
                  Close comparison
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ── Version History Drawer ── */}
        {historyDrawerResume && (
          <div className="fixed inset-0 z-50 bg-black/40  flex justify-end">
            <div className="w-full max-w-md h-full bg-[#FFFFFF] border-l border-[#E6E1EC] shadow-wine-lg p-6 space-y-6 flex flex-col justify-between overflow-y-auto animate-in slide-in-from-right duration-200">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-4">
                  <div>
                    <h3 className="font-serif text-lg text-[#28252D] font-normal m-0">
                      Version History
                    </h3>
                    <p className="font-mono text-xs text-[#7E778B] m-0">
                      {historyDrawerResume.name}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setHistoryDrawerResume(null)}
                    className="p-1.5 rounded-xl text-[#7E778B] hover:text-[#28252D] hover:bg-[#F7F5F2] cursor-pointer transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Timeline */}
                <div className="space-y-4 pl-4 border-l-2 border-[#E6E1EC]">
                  {[
                    { date: "2 days ago", event: "ATS Diagnostic scan run (88%)", note: "Passed 26 of 28 ATS checks" },
                    { date: "5 days ago", event: "Bullet point revision", note: "Integrated Action-Context-Result phrasing" },
                    { date: "12 days ago", event: "Original upload from local drive", note: "Initial diagnostic (82%)" },
                  ].map((item, i) => (
                    <div key={i} className="relative space-y-0.5">
                      <span className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#5F4A8B] ring-4 ring-white" />
                      <div className="font-mono text-[10px] text-[#7E778B]">{item.date}</div>
                      <div className="font-sans text-xs font-bold text-[#28252D]">{item.event}</div>
                      <div className="font-sans text-xs text-[#7E778B]">{item.note}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#E6E1EC]">
                <Link
                  href={`/resume/report/${historyDrawerResume.id}`}
                  className="w-full py-2.5 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white font-sans text-xs font-semibold text-center block no-underline transition-colors"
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
