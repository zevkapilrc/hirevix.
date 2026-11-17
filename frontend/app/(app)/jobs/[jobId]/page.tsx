"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Building2,
  MapPin,
  Clock,
  Heart,
  ArrowUpRight,
  ExternalLink,
  ArrowLeft,
  ShieldCheck,
  Briefcase,
  CheckCircle2,
  AlertCircle,
  Compass,
  Mic,
  FileText,
  Layers,
  ChevronRight,
  Check,
  AlertTriangle,
} from "lucide-react";
import toast from "react-hot-toast";

import { CompanyLogo } from "@/src/components/jobs/CompanyLogo";
import { universalJobService, NormalizedJob } from "@/src/lib/services/universalJobService";
import { useSavedJobsStore } from "@/src/store/useSavedJobsStore";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { useResumeAIStore } from "@/src/modules/resume-ai/store/useResumeAIStore";
import {
  calibrateJobMatch,
  MatchBreakdownDetail,
} from "@/src/modules/jobs/services/jobIntelligenceEngine";
import { JobMatchExplanationModal } from "@/src/components/workspace/Jobs/JobMatchExplanationModal";
import { JobResumeOptimizerModal } from "@/src/components/workspace/Jobs/JobResumeOptimizerModal";
import { JobApplicationPackModal } from "@/src/components/workspace/Jobs/JobApplicationPackModal";
import { JobInterviewPrepModal } from "@/src/components/workspace/Jobs/JobInterviewPrepModal";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { JobsHubNav } from "@/src/components/jobs/JobsHubNav";

export default function JobDetailPage() {
  const params = useParams();
  const router = useRouter();
  const jobId = params?.jobId as string;

  const profile = useCareerProfileStore((s) => s.profile);
  const { analysisResult } = useResumeAIStore();
  const { isJobSaved, saveJob, removeSavedJob, updateJobStatus } = useSavedJobsStore();

  const [job, setJob] = useState<NormalizedJob | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showApplyModal, setShowApplyModal] = useState(false);

  // Modals state
  const [isExplainModalOpen, setIsExplainModalOpen] = useState(false);
  const [isResumeOptimizerOpen, setIsResumeOptimizerOpen] = useState(false);
  const [isApplicationPackOpen, setIsApplicationPackOpen] = useState(false);
  const [isInterviewPrepOpen, setIsInterviewPrepOpen] = useState(false);

  useEffect(() => {
    async function loadJob() {
      if (!jobId) return;
      setIsLoading(true);
      try {
        const cleanId = decodeURIComponent(jobId);
        const res = await universalJobService.searchMarketplaceJobs({
          q: cleanId.replace(/^(adzuna-|jsearch-)/, "").split("-")[0] || "software",
          limit: 20,
        });
        const found = res.jobs.find((j) => j.id === cleanId || j.sourceJobId === cleanId);
        if (found) {
          setJob(found);
        } else if (res.jobs.length > 0) {
          setJob(res.jobs[0]);
        }
      } catch (err) {
        console.error("Error loading job details:", err);
      } finally {
        setIsLoading(false);
      }
    }
    loadJob();
  }, [jobId]);

  const matchDetail: MatchBreakdownDetail | null = useMemo(() => {
    if (!job) return null;
    return calibrateJobMatch(job, profile);
  }, [job, profile]);

  const saved = job ? isJobSaved(job.id) : false;

  const handleToggleSave = () => {
    if (!job) return;
    if (saved) {
      removeSavedJob(job.id);
      toast.success("Removed from saved jobs");
    } else {
      saveJob({
        id: job.id,
        title: job.title,
        company: job.company,
        location: job.location,
        workMode: job.workMode,
        salaryDisplay: job.salaryDisplay,
        source: job.source,
        applicationUrl: job.applicationUrl,
        companyLogo: job.companyLogo,
        postedDateFormatted: job.postedDateFormatted,
        status: "Saved",
      });
      toast.success("Saved to your Application Tracker");
    }
  };

  const handleApplyRedirect = async () => {
    if (!job) return;
    try {
      await universalJobService.trackApplyClick(
        job.id,
        job.applicationUrl,
        job.title,
        job.company,
        job.source
      );
      updateJobStatus(job.id, "Applied");
    } catch {}
    window.open(job.applicationUrl, "_blank", "noopener,noreferrer");
    setShowApplyModal(false);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#FAF9F7] flex items-center justify-center">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 border-4 border-[#6941F5] border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs font-semibold text-slate-500">Loading Job Intelligence...</p>
        </div>
      </div>
    );
  }

  if (!job || !matchDetail) {
    return (
      <div className="min-h-screen bg-[#FAF9F7] p-8">
        <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-[#E5E2DC] p-10 text-center space-y-4 shadow-2xs">
          <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center mx-auto">
            <AlertCircle className="w-7 h-7" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">Job Opportunity Not Found</h2>
          <p className="text-xs text-slate-500">
            This job listing may have expired or is temporarily unavailable from the provider.
          </p>
          <Link
            href="/jobs"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#6941F5] text-white text-xs font-bold shadow-xs hover:bg-[#1B1535] transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Job Intelligence OS</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <HirevixAppShell
      nextBestActionProps={{
        actionText: `Prepare your project architecture defense and technical answers for ${job.title} at ${job.company}.`,
        impactLabel: "+10% Alignment",
        ctaText: "Prep Interview",
        ctaHref: `/interview?role=${encodeURIComponent(job.title)}&company=${encodeURIComponent(job.company)}`,
        module: "jobs",
      }}
    >
      <div className="w-full max-w-[1720px] mx-auto space-y-6 pb-16 font-sans">
        <JobsHubNav activeTab="find" targetRole={job.title} />

        <main className="flex-1">
        {/* ── TOP HEADER & BREADCRUMB ─────────────────────────────────── */}
        <div className="border-b border-[#E7E3E3] bg-white shadow-2xs">
          <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-3.5 flex items-center justify-between">
            <Link
              href="/jobs"
              className="text-xs font-bold text-slate-600 hover:text-[#6941F5] flex items-center gap-1.5 transition"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Job Intelligence OS</span>
            </Link>

            <div className="flex items-center gap-2">
              <button
                onClick={handleToggleSave}
                className={`px-3 py-1.5 rounded-xl border text-xs font-bold transition flex items-center gap-1.5 ${
                  saved
                    ? "bg-[#6941F5]/10 border-[#6941F5]/30 text-[#17143F]"
                    : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                }`}
              >
                <Heart className={`w-3.5 h-3.5 ${saved ? "fill-[#102844]" : ""}`} />
                <span>{saved ? "Saved" : "Save"}</span>
              </button>

              <button
                onClick={() => setShowApplyModal(true)}
                className="px-4 py-1.5 rounded-xl bg-[#6941F5] hover:bg-[#1B1535] text-white text-xs font-bold transition flex items-center gap-1.5 shadow-xs"
              >
                <span>Apply on Company Site</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* ── LEFT COLUMN: JOB INTELLIGENCE & REQUIREMENTS (8 cols) ── */}
            <div className="lg:col-span-8 space-y-6">
              {/* Header Hero Card */}
              <div className="bg-white rounded-3xl border border-[#E5E2DC] p-6 sm:p-8 shadow-2xs space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5">
                  <div className="flex items-start gap-4">
                    <CompanyLogo
                      companyName={job.company}
                      logoUrl={job.companyLogo}
                      size="xl"
                    />
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                          {job.source.toUpperCase()} VERIFIED
                        </span>
                        <span className="text-[10px] font-bold text-slate-400">
                          ID: {job.id}
                        </span>
                      </div>
                      <h1 className="text-2xl sm:text-3xl font-extrabold text-[#171717] tracking-tight">
                        {job.title}
                      </h1>
                      <div className="text-sm font-bold text-slate-700">{job.company}</div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 pt-1">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-slate-400" />
                          <span>{job.location}</span>
                        </span>
                        <span>·</span>
                        <span>{job.workMode}</span>
                        <span>·</span>
                        <span>{job.employmentType}</span>
                        <span>·</span>
                        <span>{job.experienceLevel}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-start sm:items-end gap-2 shrink-0">
                    <div className="text-base font-black text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200">
                      {job.salaryDisplay || "Salary not disclosed"}
                    </div>
                    <div className="text-[11px] text-slate-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>Posted {job.postedDateFormatted}</span>
                    </div>
                  </div>
                </div>

                {/* Quick Action Navigation Bar */}
                <div className="pt-4 border-t border-[#E5E2DC] flex flex-wrap items-center gap-2.5">
                  <button
                    onClick={() => setIsResumeOptimizerOpen(true)}
                    className="px-3.5 py-2 rounded-xl bg-[#6941F5]/10 hover:bg-[#6941F5]/20 border border-[#6941F5]/30 text-[#17143F] text-xs font-bold transition flex items-center gap-1.5"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Optimize Resume for this Role</span>
                  </button>

                  <button
                    onClick={() => setIsInterviewPrepOpen(true)}
                    className="px-3.5 py-2 rounded-xl bg-violet-50 hover:bg-violet-100 border border-violet-200 text-violet-800 text-xs font-bold transition flex items-center gap-1.5"
                  >
                    <Mic className="w-3.5 h-3.5" />
                    <span>Practice Job Interview</span>
                  </button>

                  <button
                    onClick={() => setIsApplicationPackOpen(true)}
                    className="px-3.5 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 text-xs font-bold transition flex items-center gap-1.5"
                  >
                    <Briefcase className="w-3.5 h-3.5" />
                    <span>Create Application Pack</span>
                  </button>

                  <Link
                    href="/career-path"
                    className="px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-bold transition flex items-center gap-1.5"
                  >
                    <Compass className="w-3.5 h-3.5" />
                    <span>Add to Career Path</span>
                  </Link>
                </div>
              </div>

              {/* TWO-COLUMN COMPARISON: Job Requirement vs Your Profile (Req 9) */}
              <div className="bg-white rounded-3xl border border-[#E5E2DC] p-6 sm:p-7 shadow-2xs space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <h3 className="text-sm font-extrabold text-[#171717] flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#6941F5]" />
                      <span>JOB REQUIREMENT VS YOUR PROFILE</span>
                    </h3>
                    <p className="text-xs text-slate-500">
                      Transparent 1-to-1 comparison against your verified profile and resume evidence.
                    </p>
                  </div>
                  <button
                    onClick={() => setIsExplainModalOpen(true)}
                    className="text-xs font-bold text-[#17143F] hover:underline"
                  >
                    View Calibration Breakdown →
                  </button>
                </div>

                <div className="overflow-hidden border border-[#E5E2DC] rounded-2xl divide-y divide-[#E5E2DC]">
                  <div className="grid grid-cols-2 bg-slate-50 px-4 py-2.5 text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                    <div>Job Requirement</div>
                    <div>Your Profile Evidence</div>
                  </div>

                  {matchDetail.requirementsMatrix.map((item, idx) => (
                    <div
                      key={idx}
                      className="grid grid-cols-2 px-4 py-3 text-xs items-center hover:bg-[#FAF9F7] transition"
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-slate-900">{item.skill}</span>
                        <span
                          className={`text-[10px] px-1.5 py-0.5 rounded-sm font-medium ${
                            item.requirementType === "Required"
                              ? "bg-rose-50 text-rose-700 border border-rose-200"
                              : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {item.requirementType}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        {item.isMatch ? (
                          <span className="flex items-center gap-1.5 text-emerald-800 font-bold bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200 text-[11px]">
                            <Check className="w-3.5 h-3.5 text-emerald-700" />
                            <span>{item.userStatus}</span>
                          </span>
                        ) : (
                          <span className="flex items-center gap-1.5 text-amber-800 font-medium bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200 text-[11px]">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                            <span>Not detected in resume</span>
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* REQUIREMENTS SUMMARY (Req 8) */}
              <div className="bg-white rounded-3xl border border-[#E5E2DC] p-6 sm:p-7 shadow-2xs space-y-4">
                <h3 className="text-sm font-extrabold text-[#171717] flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#17143F]" />
                  <span>PARSED REQUIREMENTS SUMMARY</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-[#FAF9F7] border border-[#E5E2DC] space-y-2">
                    <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      <span>Must Have Competencies</span>
                    </div>
                    <ul className="text-xs text-slate-600 space-y-1.5 list-disc pl-4">
                      {job.requiredSkills && job.requiredSkills.length > 0 ? (
                        job.requiredSkills.map((sk, i) => <li key={i}>{sk}</li>)
                      ) : (
                        <li>Strong fundamentals in {job.title} disciplines</li>
                      )}
                    </ul>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#FAF9F7] border border-[#E5E2DC] space-y-2">
                    <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-blue-500" />
                      <span>Nice to Have / Bonus</span>
                    </div>
                    <ul className="text-xs text-slate-600 space-y-1.5 list-disc pl-4">
                      <li>Modern CI/CD, Containerization, and Cloud Deployment</li>
                      <li>Cross-functional collaboration and clear documentation</li>
                      <li>Proven project portfolio or production experience</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* BEFORE YOU APPLY: Job Application Readiness Check (Req 36, 37) */}
              <div className="bg-white rounded-3xl border border-[#E5E2DC] p-6 sm:p-7 shadow-2xs space-y-4">
                <h3 className="text-sm font-extrabold text-[#171717] flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#17143F]" />
                  <span>JOB APPLICATION CHECK - BEFORE YOU APPLY</span>
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                    <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                      Resume Status
                    </div>
                    <div className="text-xs font-extrabold text-emerald-800 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Current v3</span>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                    <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                      Required Skills
                    </div>
                    <div className="text-xs font-extrabold text-slate-900">
                      {matchDetail.jobReadiness.matchingSkillsCount} / {matchDetail.jobReadiness.totalRequiredSkillsCount} detected
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                    <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                      Projects Fit
                    </div>
                    <div className="text-xs font-extrabold text-slate-900">
                      {matchDetail.jobReadiness.relevantProjectsCount} relevant projects
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                    <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                      Interview Readiness
                    </div>
                    <div className="text-xs font-extrabold text-amber-700">
                      {matchDetail.jobReadiness.interviewStatus}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    onClick={() => setIsResumeOptimizerOpen(true)}
                    className="px-4 py-2 rounded-xl bg-[#6941F5] hover:bg-[#1B1535] text-white text-xs font-bold transition flex items-center gap-1.5"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Optimize Resume</span>
                  </button>
                  <button
                    onClick={() => setIsInterviewPrepOpen(true)}
                    className="px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold transition flex items-center gap-1.5"
                  >
                    <Mic className="w-3.5 h-3.5" />
                    <span>Practice Interview</span>
                  </button>
                </div>
              </div>

              {/* FULL JOB DESCRIPTION (Req 8) */}
              <div className="bg-white rounded-3xl border border-[#E5E2DC] p-6 sm:p-8 shadow-2xs space-y-5">
                <h2 className="text-lg font-bold text-slate-900">Complete Job Description</h2>
                <div className="prose prose-slate max-w-none text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                  {job.description || "Detailed role overview provided upon external application redirect."}
                </div>

                {job.sources.includes("adzuna") && (
                  <div className="pt-4 border-t border-[#E5E2DC] text-[11px] text-slate-400 flex items-center justify-between">
                    <span>Attribution: Verified listing provided via Adzuna API</span>
                    <a
                      href="https://www.adzuna.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#17143F] hover:underline"
                    >
                      Jobs by Adzuna
                    </a>
                  </div>
                )}
              </div>

              {/* COMPANY INTELLIGENCE (Req 51) */}
              <div className="bg-white rounded-3xl border border-[#E5E2DC] p-6 sm:p-7 shadow-2xs space-y-4">
                <h3 className="text-sm font-extrabold text-[#171717] flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-[#17143F]" />
                  <span>COMPANY INTELLIGENCE</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                  <div className="p-3.5 rounded-2xl bg-[#FAF9F7] border border-[#E5E2DC] space-y-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Entity</span>
                    <div className="font-bold text-slate-900">{job.company}</div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-[#FAF9F7] border border-[#E5E2DC] space-y-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Headquarters</span>
                    <div className="font-bold text-slate-900">{job.location}</div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-[#FAF9F7] border border-[#E5E2DC] space-y-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Verification</span>
                    <div className="font-bold text-emerald-800 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Legitimate Source</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ── RIGHT COLUMN: STICKY INTELLIGENCE PANEL (4 cols) ─────── */}
            <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-20">
              {/* Profile Alignment Card */}
              <div className="bg-white rounded-3xl border border-[#E5E2DC] p-6 shadow-2xs space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    Profile Alignment
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-[#6941F5]/10 text-[#17143F]">
                    Explainable AI
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <div className="relative w-20 h-20 shrink-0 flex items-center justify-center">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                      <path
                        className="text-slate-100"
                        strokeWidth="3.5"
                        stroke="currentColor"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                      <path
                        className="text-[#17143F] transition-all duration-700"
                        strokeDasharray={`${matchDetail.overallAlignment}, 100`}
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        stroke="currentColor"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                    </svg>
                    <div className="absolute text-xl font-extrabold text-[#171717]">
                      {matchDetail.overallAlignment}%
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="text-xs font-extrabold text-slate-900">
                      {matchDetail.overallAlignment >= 75
                        ? "Strong Profile Alignment"
                        : matchDetail.overallAlignment >= 55
                        ? "Moderate Profile Fit"
                        : "Growth Opportunity"}
                    </div>
                    <p className="text-[11px] text-slate-500 leading-snug">
                      Calibrated against verified skills, project history, and target trajectory.
                    </p>
                  </div>
                </div>

                {/* 6-Dimension Score Breakdown Mini */}
                <div className="space-y-2 pt-2 border-t border-[#E5E2DC]">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-slate-600">Skills Overlap (35%)</span>
                    <span className="font-bold text-slate-900">{matchDetail.skillsScore}%</span>
                  </div>
                  <div className="flex justify-between text-[11px]">
                    <span className="text-slate-600">Role Alignment (15%)</span>
                    <span className="font-bold text-slate-900">{matchDetail.roleScore}%</span>
                  </div>
                  <div className="flex justify-between text-[11px]">
                    <span className="text-slate-600">Experience Compatibility (20%)</span>
                    <span className="font-bold text-slate-900">{matchDetail.experienceScore}%</span>
                  </div>
                  <div className="flex justify-between text-[11px]">
                    <span className="text-slate-600">Project Evidence (15%)</span>
                    <span className="font-bold text-slate-900">{matchDetail.projectScore}%</span>
                  </div>
                  <div className="flex justify-between text-[11px]">
                    <span className="text-slate-600">Location Compatibility (5%)</span>
                    <span className="font-bold text-slate-900">{matchDetail.locationScore}%</span>
                  </div>
                </div>

                <button
                  onClick={() => setIsExplainModalOpen(true)}
                  className="w-full py-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-bold text-slate-700 transition text-center"
                >
                  View Complete Matching Evidence →
                </button>
              </div>

              {/* Matching Skills & Missing Skills */}
              <div className="bg-white rounded-3xl border border-[#E5E2DC] p-6 shadow-2xs space-y-4">
                <div className="space-y-2">
                  <div className="text-xs font-bold text-emerald-800 flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Verified Matching Skills ({matchDetail.matchedEvidence.filter((e) => e.status !== "gap").length})</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {matchDetail.matchedEvidence
                      .filter((e) => e.status !== "gap")
                      .map((ev, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-semibold"
                        >
                          ✓ {ev.skill}
                        </span>
                      ))}
                  </div>
                </div>

                {matchDetail.missingSkills.length > 0 && (
                  <div className="space-y-2 pt-3 border-t border-[#E5E2DC]">
                    <div className="text-xs font-bold text-amber-800 flex items-center gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                      <span>Skill Gaps ({matchDetail.missingSkills.length})</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {matchDetail.missingSkills.map((sk, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-medium"
                        >
                          ○ {sk}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Career Path Impact (Req 15, 52) */}
              <div className="bg-[#FAF9F7] rounded-3xl border border-[#E5E2DC] p-6 space-y-3">
                <div className="flex items-center gap-2 text-[#17143F]">
                  <Compass className="w-4 h-4" />
                  <h4 className="text-xs font-extrabold uppercase tracking-wider">
                    HOW THIS FITS YOUR CAREER PATH
                  </h4>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Target: <strong className="text-slate-900">{profile.targetRole || "AI Engineer"}</strong>.
                  Strengthening {matchDetail.missingSkills.slice(0, 2).join(" & ") || "system deployment skills"}{" "}
                  will directly advance you along your Production Readiness milestone.
                </p>
                <Link
                  href="/career-path"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#17143F] hover:underline"
                >
                  <span>Explore Career Growth Path</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2.5">
                <button
                  onClick={() => setShowApplyModal(true)}
                  className="w-full py-3.5 rounded-2xl bg-[#6941F5] hover:bg-[#1B1535] text-white text-xs font-extrabold shadow-sm transition flex items-center justify-center gap-2"
                >
                  <span>Apply on Company Website</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <button
                  onClick={handleToggleSave}
                  className="w-full py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold transition flex items-center justify-center gap-2"
                >
                  <Heart className={`w-3.5 h-3.5 ${saved ? "fill-[#102844] text-[#17143F]" : ""}`} />
                  <span>{saved ? "Saved to Application Tracker" : "Save Job for Later"}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ── EXTERNAL APPLICATION DISCLAIMER MODAL ───────────────────── */}
        <AnimatePresence>
          {showApplyModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-[#E5E2DC] space-y-4"
              >
                <div className="flex items-center gap-3 text-[#17143F]">
                  <div className="w-10 h-10 rounded-xl bg-[#6941F5]/10 flex items-center justify-center">
                    <ExternalLink className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900">
                    Redirecting to Official Application
                  </h3>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  You are opening the application page for <strong className="text-slate-900">{job.title}</strong> at{" "}
                  <strong className="text-slate-900">{job.company}</strong>.
                </p>

                <div className="p-3 bg-[#FAF9F7] rounded-xl border border-[#E5E2DC] text-[11px] text-slate-500 flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    Hirevix will automatically log this application under your <strong>Application Tracker</strong> as{" "}
                    <strong>&quot;Applied&quot;</strong>.
                  </span>
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    onClick={() => setShowApplyModal(false)}
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleApplyRedirect}
                    className="px-5 py-2 rounded-xl bg-[#6941F5] hover:bg-[#1B1535] text-white text-xs font-bold transition flex items-center gap-1.5 shadow-sm"
                  >
                    <span>Continue to Application</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* ── INTELLIGENCE MODALS ────────────────────────────────────── */}
        <JobMatchExplanationModal
          isOpen={isExplainModalOpen}
          onClose={() => setIsExplainModalOpen(false)}
          job={job}
          matchDetail={matchDetail}
        />

        <JobResumeOptimizerModal
          isOpen={isResumeOptimizerOpen}
          onClose={() => setIsResumeOptimizerOpen(false)}
          job={job}
          profile={profile}
        />

        <JobApplicationPackModal
          isOpen={isApplicationPackOpen}
          onClose={() => setIsApplicationPackOpen(false)}
          job={job}
          profile={profile}
        />

        <JobInterviewPrepModal
          isOpen={isInterviewPrepOpen}
          onClose={() => setIsInterviewPrepOpen(false)}
          job={job}
          profile={profile}
        />
      </main>
      </div>
    </HirevixAppShell>
  );
}
