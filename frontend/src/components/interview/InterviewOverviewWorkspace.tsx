"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import Link from "next/link";
import {
  Sparkles,
  RefreshCw,
  Play,
  Mic,
  Video,
  FileText,
  Bookmark,
  ExternalLink,
  Search,
  Clock,
  Award,
  CheckCircle2,
  Compass,
  CalendarCheck,
  ShieldCheck,
  Target,
  Layers,
  Code2,
  Server,
  UserCheck,
  ChevronRight,
  Globe,
  Loader2,
  ArrowRight,
  Zap,
  PhoneCall,
} from "lucide-react";
import toast from "react-hot-toast";
import { notifyWarning } from "@/src/components/shared/UiverseStatusToast";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { useResume } from "@/src/context/ResumeContext";
import { InterviewHubNav } from "./InterviewHubNav";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";
import {
  calculateInterviewReadiness,
  generateResumeDefenseQuestions,
} from "@/src/modules/interview/services/interviewIntelligenceEngine";
import {
  fetchOnlineInterviewQuestions,
  type QuestionSourceStatus,
} from "@/src/modules/interview/services/onlineQuestionService";
import { INTERVIEW_QUESTIONS_CATALOG } from "@/src/modules/interview/data/interviewQuestionsCatalog";
import type { InterviewQuestion } from "@/src/modules/interview/types";
import {
  LiveInterviewSimulator,
  type SimulatorChannel,
} from "./LiveInterviewSimulator";
import {
  OneOnOneInterviewRoom,
  type HrRoundPersona,
} from "./OneOnOneInterviewRoom";

const TRACK_OPTIONS = [
  "All",
  "System Design",
  "Technical",
  "Coding",
  "Behavioral",
  "AI & GenAI",
];

const DIFFICULTY_OPTIONS = ["All", "Easy", "Medium", "Hard"];

const COMPANY_STYLES = [
  "FAANG / Big Tech",
  "AI Research Lab",
  "High-Growth Startup",
  "Enterprise Engineering",
];

const ROLE_PRESETS = [
  "AI Systems Engineer",
  "Software Engineer",
  "Full Stack Engineer",
  "Backend Engineer",
  "Frontend Engineer",
  "Data Scientist",
  "DevOps / Cloud Engineer",
];

export function InterviewOverviewWorkspace() {
  const profile = useCareerProfileStore((s) => s.profile);
  const { resumeData } = useResume();

  const rawDefaultRole =
    profile.targetRoles?.[0] || profile.currentRole || "Software Engineer";
  const defaultRole =
    !rawDefaultRole || rawDefaultRole.trim().toLowerCase() === "candidate"
      ? "Software Engineer"
      : rawDefaultRole;

  // Simulator Configuration State
  const [studioMode, setStudioMode] = useState<"hr_1on1" | "online_drill">("hr_1on1");
  const [hrPersona, setHrPersona] = useState<HrRoundPersona>("hr_partner");
  const [experienceLevel, setExperienceLevel] = useState("Mid-Senior (2–5 yrs)");
  const [targetRole, setTargetRole] = useState(defaultRole);
  const [companyStyle, setCompanyStyle] = useState("FAANG / Big Tech");
  const [selectedTrack, setSelectedTrack] = useState("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All");
  const [selectedChannel, setSelectedChannel] = useState<SimulatorChannel>("voice");
  const [searchQuery, setSearchQuery] = useState("");

  // Online Question Bank State
  const [onlineQuestions, setOnlineQuestions] = useState<InterviewQuestion[]>(
    INTERVIEW_QUESTIONS_CATALOG
  );
  const [sourcesStatus, setSourcesStatus] = useState<QuestionSourceStatus[]>([]);
  const [fetchedAt, setFetchedAt] = useState<string | null>(null);
  const [isSyncing, setIsSyncing] = useState(true);

  // Active Sessions State (either 1-on-1 HR Call OR Technical Practice Drill)
  const [hrCallActive, setHrCallActive] = useState(false);
  const [hrCallKey, setHrCallKey] = useState(0);
  const [simulatorActive, setSimulatorActive] = useState(false);
  const [simulatorQueue, setSimulatorQueue] = useState<InterviewQuestion[]>([]);
  const [simulatorKey, setSimulatorKey] = useState(0);

  // Local Persistence State
  const [savedQuestionIds, setSavedQuestionIds] = useState<string[]>([]);
  const [completedDrills, setCompletedDrills] = useState<string[]>([]);
  const [completedMocks, setCompletedMocks] = useState<any[]>([]);

  useEffect(() => {
    setTargetRole(defaultRole);
  }, [defaultRole]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const storedSaved = localStorage.getItem("hirevix_saved_interview_questions");
        if (storedSaved) setSavedQuestionIds(JSON.parse(storedSaved));

        const storedDrills = localStorage.getItem("hirevix_interview_prep_completed_days");
        if (storedDrills) setCompletedDrills(JSON.parse(storedDrills));

        const storedMocks = localStorage.getItem("hirevix_completed_mock_interviews");
        if (storedMocks) setCompletedMocks(JSON.parse(storedMocks));
      } catch {}
    }
  }, []);

  const syncQuestionsOnline = useCallback(
    async (forceRefresh = false) => {
      setIsSyncing(true);
      try {
        const res = await fetchOnlineInterviewQuestions({
          role: targetRole,
          category: selectedTrack,
          difficulty: selectedDifficulty,
          company: companyStyle,
          count: 18,
          refresh: forceRefresh,
        });
        if (Array.isArray(res.questions) && res.questions.length > 0) {
          setOnlineQuestions(res.questions);
          setSourcesStatus(res.sources || []);
          setFetchedAt(res.fetchedAt || new Date().toISOString());
          if (forceRefresh) {
            toast.success(`Synced ${res.questions.length} fresh online interview questions!`);
          }
        }
      } catch {
        if (forceRefresh) {
          notifyWarning("Live network sync unavailable — using offline calibrated bank.", "Offline Fallback");
        }
      } finally {
        setIsSyncing(false);
      }
    },
    [targetRole, selectedTrack, selectedDifficulty, companyStyle]
  );

  useEffect(() => {
    syncQuestionsOnline(false);
  }, [syncQuestionsOnline]);

  // Calculate dynamic readiness score based on candidate profile, resume & mock scores
  const readiness = useMemo(() => {
    const candidateSkills = [
      ...(profile.skills || []),
      ...(profile.technicalSkills?.map((s) => s.name) || []),
      ...(Array.isArray(resumeData?.skills) ? resumeData.skills : []),
    ];
    return calculateInterviewReadiness(candidateSkills, resumeData, completedDrills);
  }, [profile, resumeData, completedDrills]);

  const resumeDefenseQuestions = useMemo(
    () => generateResumeDefenseQuestions(resumeData),
    [resumeData]
  );

  const filteredQuestions = useMemo(() => {
    return onlineQuestions.filter((q) => {
      if (selectedTrack !== "All") {
        const catMatch =
          q.category.toLowerCase().includes(selectedTrack.toLowerCase()) ||
          q.topic.toLowerCase().includes(selectedTrack.toLowerCase());
        if (!catMatch) return false;
      }
      if (selectedDifficulty !== "All" && q.difficulty !== selectedDifficulty) {
        return false;
      }
      if (searchQuery.trim()) {
        const needle = searchQuery.toLowerCase();
        const hit =
          q.title.toLowerCase().includes(needle) ||
          q.topic.toLowerCase().includes(needle) ||
          q.expectedSkills.some((s) => s.toLowerCase().includes(needle)) ||
          (q.sourceName || "").toLowerCase().includes(needle);
        if (!hit) return false;
      }
      return true;
    });
  }, [onlineQuestions, selectedTrack, selectedDifficulty, searchQuery]);

  const toggleSaveQuestion = (id: string) => {
    const updated = savedQuestionIds.includes(id)
      ? savedQuestionIds.filter((item) => item !== id)
      : [...savedQuestionIds, id];
    setSavedQuestionIds(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem("hirevix_saved_interview_questions", JSON.stringify(updated));
    }
    toast.success(
      savedQuestionIds.includes(id) ? "Removed from bookmarks." : "Question saved to bookmarks!"
    );
  };

  const launchHrCall = () => {
    setSimulatorActive(false);
    setHrCallKey((k) => k + 1);
    setHrCallActive(true);
    setTimeout(() => {
      document
        .getElementById("one-on-one-interview-room")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  };

  const launchSimulator = (customQueue?: InterviewQuestion[]) => {
    setHrCallActive(false);
    const pool =
      customQueue && customQueue.length > 0
        ? customQueue
        : filteredQuestions.length > 0
        ? filteredQuestions
        : onlineQuestions;

    if (pool.length === 0) {
      toast.error("No questions loaded for this filter yet. Try resetting filters.");
      return;
    }

    setSimulatorQueue(pool.slice(0, 5));
    setSimulatorKey((k) => k + 1);
    setSimulatorActive(true);
    setTimeout(() => {
      document
        .getElementById("live-simulator-cockpit")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  };

  const launchResumeDefenseQuestion = (defQ: (typeof resumeDefenseQuestions)[number]) => {
    const converted: InterviewQuestion = {
      id: defQ.id,
      title: defQ.question,
      questionPrompt: defQ.question,
      category: "Behavioral",
      topic: `Resume Defense · ${defQ.projectOrExperience}`,
      difficulty: "Medium",
      estimatedMinutes: 15,
      companyTags: [companyStyle],
      roleTags: [targetRole],
      whyAsked: defQ.whyAsked,
      expectedSkills: defQ.expectedConcepts,
      hints: [
        `Reference specific metrics, constraints, and architecture choices from "${defQ.projectOrExperience}".`,
        "State what alternative designs you considered and why you rejected them.",
      ],
      approach:
        "Anchor response using STAR framing, calling out concrete metrics and ownership decisions.",
      sourceType: "curated",
      sourceName: "Hirevix Resume Intelligence",
      isSolved: false,
    };
    launchSimulator([converted, ...onlineQuestions.slice(0, 3)]);
  };

  const handleSimulationComplete = (summary: {
    overallScore: number;
    rounds: any[];
    role: string;
    companyStyle: string;
  }) => {
    const newSession = {
      id: `sim-${Date.now()}`,
      date: new Date().toISOString(),
      targetRole: summary.role,
      track: selectedTrack === "All" ? "Live Simulator Loop" : selectedTrack,
      difficulty: selectedDifficulty === "All" ? "Adaptive" : selectedDifficulty,
      overallScore: summary.overallScore,
      roundsCount: summary.rounds.length,
      evaluations: summary.rounds.map((r, i) => ({
        roundNumber: i + 1,
        overallScore: r.evaluation.overallScore,
        status: r.evaluation.status,
      })),
    };
    const nextMocks = [newSession, ...completedMocks].slice(0, 12);
    setCompletedMocks(nextMocks);
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("hirevix_completed_mock_interviews", JSON.stringify(nextMocks));
      } catch {}
    }
    toast.success(`Simulation saved · Overall score: ${summary.overallScore}%`);
  };

  const liveOnlineCount = useMemo(
    () => onlineQuestions.filter((q) => q.sourceType !== "curated").length,
    [onlineQuestions]
  );

  const avgRecentScore = useMemo(() => {
    if (completedMocks.length === 0) return readiness.overallScore;
    const avg =
      completedMocks.reduce((acc, s) => acc + (Number(s.overallScore) || 0), 0) /
      completedMocks.length;
    return Math.round(avg);
  }, [completedMocks, readiness.overallScore]);

  const fiveDimensions = [
    {
      label: "Technical Knowledge",
      score: readiness.technicalKnowledge,
      icon: Layers,
      desc: "Frameworks & architecture mastery",
    },
    {
      label: "Problem Solving & DSA",
      score: readiness.problemSolving,
      icon: Code2,
      desc: "Algorithmic reasoning & edge cases",
    },
    {
      label: "Communication",
      score: readiness.communication,
      icon: UserCheck,
      desc: "Structured thinking under time limits",
    },
    {
      label: "Behavioral (STAR)",
      score: readiness.behavioralPreparation,
      icon: ShieldCheck,
      desc: "Conflict, leadership & ownership",
    },
    {
      label: "System Design",
      score: readiness.systemDesign,
      icon: Server,
      desc: "Scalability, bottlenecks & trade-offs",
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAFAFB] text-[#09090B]">
      <InterviewHubNav activeTab="overview" />

      {/* SIMULATOR STUDIO HERO (Quiet Atelier Backdrop) */}
      <section className="relative isolate overflow-hidden bg-white border-b border-[#E4E4EA] px-4 sm:px-6 pt-8 pb-10">
        <HomeHeroBackdrop mode="mesh" />

        <div className="relative z-10 max-w-7xl mx-auto space-y-6">
          {/* Top Headline & Live Sync Indicator */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-2.5 max-w-2xl">
              <div className="inline-flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4F4F7] border border-[#E4E4EA] text-[11px] font-mono font-semibold text-[#52525B]">
                  <span>LIVE INTERVIEW SIMULATOR</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-mono font-semibold text-emerald-700">
                  {isSyncing ? (
                    <>
                      <Loader2 size={12} className="animate-spin" />
                      <span>Syncing online banks...</span>
                    </>
                  ) : (
                    <>
                      <Globe size={12} />
                      <span>
                        {liveOnlineCount > 0
                          ? `${liveOnlineCount} Live Online Questions Active`
                          : `${onlineQuestions.length} Calibrated Questions Ready`}
                      </span>
                    </>
                  )}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#09090B] m-0 leading-[1.1]">
                Practice Real Interviews Like a{" "}
                <span className="text-[#5B3FD9]">Live Engineering Loop</span>
              </h1>
              <p className="text-sm text-[#52525B] leading-relaxed m-0">
                Autofetched technical, system-design, coding, and STAR behavioral questions pulled
                live from open engineering repositories, paired with AI voice readout, speech
                dictation, rubric scoring, and adaptive follow-up probes.
              </p>
            </div>

            {/* Online Sync Refresh & Standalone Mock Shortcut */}
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => syncQuestionsOnline(true)}
                disabled={isSyncing}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[10px] bg-white border border-[#E4E4EA] text-xs font-semibold text-[#09090B] hover:border-[#09090B]/30 shadow-2xs transition cursor-pointer disabled:opacity-60"
              >
                <RefreshCw size={14} className={isSyncing ? "animate-spin text-[#5B3FD9]" : ""} />
                <span>Refresh Online Bank</span>
              </button>

              <Link
                href="/interview/mock"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[10px] bg-[#8064D8] text-white text-xs font-bold hover:bg-[#6C4EC7] shadow-[0_6px_18px_rgba(128,100,216,0.26)] transition no-underline"
              >
                <Video size={14} />
                <span>Full Mock Arena</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>

          {/* Interactive Simulator Configurator Console */}
          <div className="rounded-2xl bg-white border border-[#E4E4EA] shadow-[0_1px_2px_rgba(9,9,11,0.04)] p-5 sm:p-6 space-y-5">
            {/* Primary Mode Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4E4EA] pb-4">
              <div className="inline-flex p-1 rounded-[10px] bg-[#F4F4F7] border border-[#E4E4EA] gap-1">
                <button
                  type="button"
                  onClick={() => setStudioMode("hr_1on1")}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-[8px] text-xs font-semibold transition cursor-pointer ${
                    studioMode === "hr_1on1"
                      ? "bg-[#8064D8] text-white shadow-xs"
                      : "text-[#52525B] hover:text-[#09090B]"
                  }`}
                >
                  <PhoneCall size={13} />
                  <span>1-on-1 Live HR Call</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStudioMode("online_drill")}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-[8px] text-xs font-semibold transition cursor-pointer ${
                    studioMode === "online_drill"
                      ? "bg-[#8064D8] text-white shadow-xs"
                      : "text-[#52525B] hover:text-[#09090B]"
                  }`}
                >
                  <Zap size={13} />
                  <span>Online Question Drill</span>
                </button>
              </div>

              <span className="text-[11px] text-[#52525B]">
                {studioMode === "hr_1on1"
                  ? "Realistic 6-stage voice or video 1-on-1 conversation with an experienced HR Partner and zero mid-call interruptions."
                  : "Rapid-fire practice against live autofetched technical, coding, and system-design questions."}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
              {/* Target Role */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#51607A]">
                  Target Role
                </label>
                <select
                  value={ROLE_PRESETS.includes(targetRole) ? targetRole : "custom"}
                  onChange={(e) => {
                    if (e.target.value !== "custom") setTargetRole(e.target.value);
                  }}
                  className="w-full h-10 px-3 rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] text-xs font-bold text-[#17143F] focus:outline-none focus:border-[#6941F5]"
                >
                  {!ROLE_PRESETS.includes(targetRole) && (
                    <option value="custom">{targetRole}</option>
                  )}
                  {ROLE_PRESETS.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>

              {/* Company Style */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#51607A]">
                  Company Calibration
                </label>
                <select
                  value={companyStyle}
                  onChange={(e) => setCompanyStyle(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] text-xs font-bold text-[#17143F] focus:outline-none focus:border-[#6941F5]"
                >
                  {COMPANY_STYLES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              {studioMode === "hr_1on1" ? (
                <>
                  {/* Interviewer Persona */}
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#51607A]">
                      HR Interviewer
                    </label>
                    <select
                      value={hrPersona}
                      onChange={(e) => setHrPersona(e.target.value as HrRoundPersona)}
                      className="w-full h-10 px-3 rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] text-xs font-bold text-[#17143F] focus:outline-none focus:border-[#6941F5]"
                    >
                      <option value="hr_partner">Senior HR Partner (12+ yrs)</option>
                      <option value="hiring_manager">VP Hiring Lead (15+ yrs)</option>
                      <option value="executive_panel">Executive Talent Director</option>
                    </select>
                  </div>

                  {/* Experience Level */}
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#51607A]">
                      Experience Level
                    </label>
                    <select
                      value={experienceLevel}
                      onChange={(e) => setExperienceLevel(e.target.value)}
                      className="w-full h-10 px-3 rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] text-xs font-bold text-[#17143F] focus:outline-none focus:border-[#6941F5]"
                    >
                      <option value="Fresher / Entry (0–1 yr)">Fresher / Entry (0–1 yr)</option>
                      <option value="Mid-Senior (2–5 yrs)">Mid-Senior (2–5 yrs)</option>
                      <option value="Senior / Staff (6+ yrs)">Senior / Staff (6+ yrs)</option>
                    </select>
                  </div>
                </>
              ) : (
                <>
                  {/* Track */}
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#51607A]">
                      Interview Focus
                    </label>
                    <select
                      value={selectedTrack}
                      onChange={(e) => setSelectedTrack(e.target.value)}
                      className="w-full h-10 px-3 rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] text-xs font-bold text-[#17143F] focus:outline-none focus:border-[#6941F5]"
                    >
                      {TRACK_OPTIONS.map((t) => (
                        <option key={t} value={t}>
                          {t === "All" ? "Comprehensive Mix" : t}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Difficulty */}
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#51607A]">
                      Difficulty
                    </label>
                    <select
                      value={selectedDifficulty}
                      onChange={(e) => setSelectedDifficulty(e.target.value)}
                      className="w-full h-10 px-3 rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] text-xs font-bold text-[#17143F] focus:outline-none focus:border-[#6941F5]"
                    >
                      {DIFFICULTY_OPTIONS.map((d) => (
                        <option key={d} value={d}>
                          {d === "All" ? "Adaptive Mix" : d}
                        </option>
                      ))}
                    </select>
                  </div>
                </>
              )}

              {/* Channel Selector */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#51607A]">
                  Call Mode
                </label>
                <div className="grid grid-cols-3 gap-1 h-10 p-1 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF]">
                  {[
                    { id: "voice" as const, icon: Mic, label: "Voice" },
                    { id: "video" as const, icon: Video, label: "Video" },
                    { id: "text" as const, icon: FileText, label: "Text" },
                  ].map((ch) => {
                    const Icon = ch.icon;
                    const active = selectedChannel === ch.id;
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => setSelectedChannel(ch.id)}
                        className={`inline-flex items-center justify-center gap-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${
                          active
                            ? "bg-[#8064D8] text-white shadow-xs"
                            : "text-[#51607A] hover:text-[#17143F]"
                        }`}
                      >
                        <Icon size={12} />
                        <span>{ch.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Bottom Launch Row + Source Telemetry */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-[#E9E2FF]/80">
              <div className="flex flex-wrap items-center gap-2 text-[11px]">
                {sourcesStatus.map((src, i) => (
                  <span
                    key={i}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-mono border ${
                      src.status === "live"
                        ? "bg-emerald-50/70 border-emerald-200 text-emerald-700"
                        : "bg-[#FAF8FF] border-[#E9E2FF] text-[#51607A]"
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        src.status === "live" ? "bg-emerald-500" : "bg-amber-400"
                      }`}
                    />
                    <span>{src.name}</span>
                    <strong>({src.count})</strong>
                  </span>
                ))}
                {fetchedAt && (
                  <span className="text-[#51607A] font-mono">
                    Synced {new Date(fetchedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </span>
                )}
              </div>

              {studioMode === "hr_1on1" ? (
                <button
                  type="button"
                  onClick={launchHrCall}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#6941F5] to-[#5427D9] text-white text-sm font-extrabold shadow-md hover:opacity-95 transition cursor-pointer shrink-0"
                >
                  <PhoneCall size={15} />
                  <span>
                    {hrCallActive ? "Restart 1-on-1 HR Interview" : "Join 1-on-1 Live HR Interview"}
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => launchSimulator()}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#6941F5] to-[#5427D9] text-white text-sm font-extrabold shadow-md hover:opacity-95 transition cursor-pointer shrink-0"
                >
                  <Play size={15} className="fill-white" />
                  <span>
                    {simulatorActive ? "Restart Practice Drill" : "Start Question Practice Drill"}
                  </span>
                </button>
              )}
            </div>
          </div>

          {/* 4 Quick Simulator KPIs */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="p-4 rounded-2xl bg-white/90 border border-[#E9E2FF] flex items-center justify-between">
              <div>
                <div className="text-[11px] font-mono uppercase text-[#51607A]">Readiness Index</div>
                <div className="text-2xl font-black text-[#17143F]">{avgRecentScore}%</div>
              </div>
              <div className="w-10 h-10 rounded-xl bg-[#F0ECFF] text-[#6941F5] flex items-center justify-center">
                <Target size={18} />
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white/90 border border-[#E9E2FF] flex items-center justify-between">
              <div>
                <div className="text-[11px] font-mono uppercase text-[#51607A]">Online Feed</div>
                <div className="text-2xl font-black text-[#17143F]">{onlineQuestions.length}</div>
              </div>
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <Globe size={18} />
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white/90 border border-[#E9E2FF] flex items-center justify-between">
              <div>
                <div className="text-[11px] font-mono uppercase text-[#51607A]">Completed Runs</div>
                <div className="text-2xl font-black text-[#17143F]">{completedMocks.length}</div>
              </div>
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <Award size={18} />
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white/90 border border-[#E9E2FF] flex items-center justify-between">
              <div>
                <div className="text-[11px] font-mono uppercase text-[#51607A]">Bookmarked</div>
                <div className="text-2xl font-black text-[#17143F]">{savedQuestionIds.length}</div>
              </div>
              <div className="w-10 h-10 rounded-xl bg-[#F0ECFF] text-[#6941F5] flex items-center justify-center">
                <Bookmark size={18} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN SIMULATOR BODY */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-10">
        {/* LIVE 1-ON-1 HR INTERVIEW ROOM (Primary True-to-Life 1-on-1 Session) */}
        {hrCallActive && (
          <section className="space-y-3">
            <OneOnOneInterviewRoom
              key={hrCallKey}
              candidateName={profile.personalInfo?.name || "there"}
              targetRole={targetRole}
              companyStyle={companyStyle}
              experienceLevel={experienceLevel}
              persona={hrPersona}
              resumeSkills={[
                ...(profile.skills || []),
                ...(Array.isArray(resumeData?.skills) ? resumeData.skills : []),
              ]}
              enableCameraOnStart={selectedChannel === "video"}
              onExit={() => setHrCallActive(false)}
              onSessionCompleted={(summary) => {
                const newSession = {
                  id: `hr1on1-${Date.now()}`,
                  date: new Date().toISOString(),
                  targetRole: summary.role,
                  track: `1-on-1 ${summary.persona}`,
                  difficulty: experienceLevel,
                  overallScore: summary.overallScore,
                  roundsCount: summary.turnsCount,
                  evaluations: [],
                };
                const nextMocks = [newSession, ...completedMocks].slice(0, 12);
                setCompletedMocks(nextMocks);
                if (typeof window !== "undefined") {
                  try {
                    localStorage.setItem(
                      "hirevix_completed_mock_interviews",
                      JSON.stringify(nextMocks)
                    );
                  } catch {}
                }
                toast.success(
                  `1-on-1 Interview Saved · ${summary.verdict} (${summary.overallScore}%)`
                );
              }}
            />
          </section>
        )}

        {/* IN-PAGE LIVE SIMULATOR COCKPIT (Opens cleanly when user starts a drill or selects a question) */}
        {simulatorActive && (
          <section className="space-y-3">
            <LiveInterviewSimulator
              key={simulatorKey}
              questions={simulatorQueue}
              role={targetRole}
              companyStyle={companyStyle}
              difficulty={selectedDifficulty === "All" ? "Adaptive" : selectedDifficulty}
              initialChannel={selectedChannel}
              autoSpeak={selectedChannel !== "text"}
              onClose={() => setSimulatorActive(false)}
              onSessionComplete={handleSimulationComplete}
            />
          </section>
        )}

        {/* LIVE ONLINE AUTOFETCHED QUESTIONS STREAM */}
        <section className="space-y-5 p-5 sm:p-7 rounded-3xl border border-[#E6E1F5] bg-hirevix-dotted shadow-2xs">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-[#6941F5]">
                <Zap size={13} />
                <span>Online Autofetched Interview Feed</span>
              </div>
              <h2 className="text-2xl font-extrabold text-[#17143F] m-0">
                Real Questions Ready for One-Click Simulation
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative">
                <Search
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#51607A]"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter topic, skill, source..."
                  className="h-9 pl-8 pr-3 rounded-xl border border-[#E9E2FF] bg-white text-xs text-[#17143F] focus:outline-none focus:border-[#6941F5] w-56"
                />
              </div>

              <Link
                href="/interview/questions"
                className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl bg-white border border-[#E9E2FF] text-xs font-bold text-[#6941F5] hover:bg-[#F0ECFF] transition"
              >
                <span>Open Full Bank</span>
                <ChevronRight size={14} />
              </Link>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 flex-wrap">
            {TRACK_OPTIONS.map((track) => {
              const active = selectedTrack === track;
              return (
                <button
                  key={track}
                  type="button"
                  onClick={() => setSelectedTrack(track)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                    active
                      ? "bg-[#8064D8] text-white shadow-xs"
                      : "bg-white border border-[#E9E2FF] text-[#51607A] hover:text-[#17143F]"
                  }`}
                >
                  {track}
                </button>
              );
            })}
          </div>

          {/* Questions Grid */}
          {filteredQuestions.length === 0 ? (
            <div className="p-10 rounded-[24px] bg-white border border-[#E9E2FF] text-center space-y-2">
              <p className="text-sm font-bold text-[#17143F] m-0">
                No questions matched your current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedTrack("All");
                  setSelectedDifficulty("All");
                  setSearchQuery("");
                }}
                className="text-xs font-bold text-[#6941F5] hover:underline cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredQuestions.slice(0, 9).map((q) => {
                const saved = savedQuestionIds.includes(q.id);
                const isLiveOnline = q.sourceType && q.sourceType !== "curated";
                return (
                  <div
                    key={q.id}
                    className="p-5 rounded-[22px] bg-white border border-[#E9E2FF] shadow-2xs hover:border-[#6941F5]/50 hover:shadow-md transition flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-[#F0ECFF] text-[#6941F5]">
                            {q.category}
                          </span>
                          <span
                            className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md ${
                              q.difficulty === "Easy"
                                ? "bg-emerald-50 text-emerald-700"
                                : q.difficulty === "Medium"
                                ? "bg-amber-50 text-amber-700"
                                : "bg-rose-50 text-rose-700"
                            }`}
                          >
                            {q.difficulty}
                          </span>
                          {isLiveOnline && (
                            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                              Online Synced
                            </span>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleSaveQuestion(q.id)}
                          className="p-1.5 rounded-lg text-[#51607A] hover:text-[#6941F5] hover:bg-[#FAF8FF] transition cursor-pointer"
                          title={saved ? "Remove bookmark" : "Save question"}
                        >
                          <Bookmark
                            size={14}
                            className={saved ? "fill-[#6941F5] text-[#6941F5]" : ""}
                          />
                        </button>
                      </div>

                      <h3 className="text-sm font-extrabold text-[#17143F] leading-snug m-0 line-clamp-3">
                        {q.title}
                      </h3>

                      <div className="flex flex-wrap gap-1">
                        {q.expectedSkills.slice(0, 3).map((sk, idx) => (
                          <span
                            key={idx}
                            className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-[#FAF8FF] border border-[#E9E2FF] text-[#51607A]"
                          >
                            {sk}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[#E9E2FF]/70 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#51607A] truncate">
                        <Clock size={11} />
                        <span>~{q.estimatedMinutes}m</span>
                        {q.sourceUrl && (
                          <a
                            href={q.sourceUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-0.5 text-[#6941F5] hover:underline ml-1"
                            title={q.sourceName}
                          >
                            <span>Source</span>
                            <ExternalLink size={10} />
                          </a>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          launchSimulator([
                            q,
                            ...filteredQuestions.filter((other) => other.id !== q.id).slice(0, 3),
                          ])
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#8064D8] text-white text-[11px] font-bold hover:bg-[#6C4EC7] transition cursor-pointer shrink-0"
                      >
                        <Play size={11} className="fill-white" />
                        <span>Simulate Now</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* RESUME DEFENSE + 5-DIMENSIONAL READINESS + SESSION HISTORY */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: 5D Readiness + Roadmap Shortcuts */}
          <div className="lg:col-span-7 space-y-5">
            <div className="p-6 rounded-[24px] bg-white border border-[#E9E2FF] shadow-2xs space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#6941F5]">
                    Calibration Breakdown
                  </span>
                  <h3 className="text-lg font-extrabold text-[#17143F] m-0">
                    5-Dimensional Readiness Signal
                  </h3>
                </div>
                <Link
                  href="/interview/analytics"
                  className="text-xs font-bold text-[#6941F5] hover:underline inline-flex items-center gap-1"
                >
                  <span>Full Analytics</span>
                  <ChevronRight size={13} />
                </Link>
              </div>

              <div className="space-y-3">
                {fiveDimensions.map((dim) => {
                  const Icon = dim.icon;
                  return (
                    <div key={dim.label} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2 font-bold text-[#17143F]">
                          <Icon size={14} className="text-[#6941F5]" />
                          <span>{dim.label}</span>
                          <span className="text-[11px] font-normal text-[#51607A] hidden sm:inline">
                            · {dim.desc}
                          </span>
                        </div>
                        <span className="font-mono font-extrabold text-[#6941F5]">{dim.score}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-[#FAF8FF] border border-[#E9E2FF] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#6941F5] to-[#8F6FFF]"
                          style={{ width: `${Math.min(100, dim.score)}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick Arena Navigation Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link
                href="/interview/prep"
                className="p-5 rounded-[22px] bg-white border border-[#E9E2FF] hover:border-[#6941F5] transition flex items-start gap-3.5 group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#F0ECFF] text-[#6941F5] flex items-center justify-center shrink-0">
                  <CalendarCheck size={18} />
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-[#17143F] group-hover:text-[#6941F5] m-0">
                    21-Day Prep Roadmap
                  </h4>
                  <p className="text-xs text-[#51607A] mt-1 m-0">
                    {completedDrills.length} of 21 daily drills completed. Follow your structured sprint.
                  </p>
                </div>
              </Link>

              <Link
                href="/interview/mock"
                className="p-5 rounded-[22px] bg-white border border-[#E9E2FF] hover:border-[#6941F5] transition flex items-start gap-3.5 group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#F0ECFF] text-[#6941F5] flex items-center justify-center shrink-0">
                  <Compass size={18} />
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-[#17143F] group-hover:text-[#6941F5] m-0">
                    Dedicated Video Arena
                  </h4>
                  <p className="text-xs text-[#51607A] mt-1 m-0">
                    Full-screen timed webcam panel loop synced with your online role tracks.
                  </p>
                </div>
              </Link>
            </div>
          </div>

          {/* Right: Resume Defense & Session Log */}
          <div className="lg:col-span-5 space-y-5">
            {resumeDefenseQuestions.length > 0 && (
              <div className="p-6 rounded-[24px] bg-white border border-[#E9E2FF] shadow-2xs space-y-3.5">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#6941F5]">
                    Personalized From Your Resume
                  </span>
                  <h3 className="text-base font-extrabold text-[#17143F] m-0">
                    Resume Defense Drills
                  </h3>
                </div>
                <div className="space-y-2.5">
                  {resumeDefenseQuestions.slice(0, 2).map((rq) => (
                    <div
                      key={rq.id}
                      className="p-3.5 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] space-y-2"
                    >
                      <div className="text-[10px] font-mono font-bold text-[#6941F5]">
                        {rq.projectOrExperience}
                      </div>
                      <p className="text-xs font-bold text-[#17143F] m-0 leading-snug">
                        {rq.question}
                      </p>
                      <button
                        type="button"
                        onClick={() => launchResumeDefenseQuestion(rq)}
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-[#6941F5] hover:underline cursor-pointer"
                      >
                        <Play size={11} />
                        <span>Simulate This Question</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="p-6 rounded-[24px] bg-white border border-[#E9E2FF] shadow-2xs space-y-3.5">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-extrabold text-[#17143F] m-0">
                  Recent Simulated Sessions
                </h3>
                <span className="text-[11px] font-mono text-[#51607A]">
                  {completedMocks.length} Logged
                </span>
              </div>

              {completedMocks.length === 0 ? (
                <div className="p-5 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] text-center text-xs text-[#51607A] space-y-2">
                  <CheckCircle2 size={20} className="mx-auto text-[#6941F5]/50" />
                  <p className="m-0">
                    Complete your first simulated round above to unlock turn-by-turn score telemetry.
                  </p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {completedMocks.slice(0, 4).map((sess, idx) => (
                    <div
                      key={sess.id || idx}
                      className="p-3.5 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-extrabold text-[#17143F] truncate">
                          {sess.targetRole} · {sess.track}
                        </div>
                        <div className="text-[11px] font-mono text-[#51607A]">
                          {sess.roundsCount || 1} rounds ·{" "}
                          {sess.date ? new Date(sess.date).toLocaleDateString() : "Recent"}
                        </div>
                      </div>
                      <span className="px-2.5 py-1 rounded-lg bg-white border border-[#E9E2FF] text-xs font-mono font-black text-[#6941F5] shrink-0">
                        {sess.overallScore}%
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
