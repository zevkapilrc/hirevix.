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
import { useCareerOSStore } from "@/src/store/useCareerOSStore";
import { getCareerOSAuthHeaders } from "@/src/lib/services/careerOsClient";
import { InterviewHubNav } from "./InterviewHubNav";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";
import { EcosystemConnectStrip } from "@/src/components/shared/EcosystemConnectStrip";
import { StarBorder } from "@/src/components/ui/StarBorder";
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
// Self-paced interview practice (1-on-1 Live Call permanently removed)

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
  const careerOSContext = useCareerOSStore((s) => s.context);
  const refreshCareerOS = useCareerOSStore((s) => s.refreshContext);

  useEffect(() => {
    refreshCareerOS();
  }, [refreshCareerOS]);

  const rawDefaultRole =
    careerOSContext?.identity?.target_role ||
    profile.targetRoles?.[0] ||
    profile.currentRole ||
    "Software Engineer";
  const defaultRole =
    !rawDefaultRole || rawDefaultRole.trim().toLowerCase() === "candidate"
      ? "Software Engineer"
      : rawDefaultRole;

  // Simulator Configuration State (Self-paced practice — 1-on-1 Live Call removed)
  const [studioMode, setStudioMode] = useState<"hr_1on1" | "online_drill">("online_drill");
  const [hrPersona, setHrPersona] = useState<string>("hr_partner");
  const [experienceLevel, setExperienceLevel] = useState("Mid-Senior (2-5 yrs)");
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
    const dbSessions = careerOSContext?.interview_summary?.recent_sessions || [];
    if (typeof window !== "undefined") {
      try {
        const storedSaved = localStorage.getItem("hirevix_saved_interview_questions");
        if (storedSaved) setSavedQuestionIds(JSON.parse(storedSaved));

        const storedDrills = localStorage.getItem("hirevix_interview_prep_completed_days");
        if (storedDrills) setCompletedDrills(JSON.parse(storedDrills));

        const storedMocks = localStorage.getItem("hirevix_completed_mock_interviews");
        const localParsed = storedMocks ? JSON.parse(storedMocks) : [];
        const dbMapped = dbSessions.map((s) => ({
          id: s.id,
          date: s.started_at || new Date().toISOString(),
          targetRole: s.target_role || defaultRole,
          track: s.mode || "mock_interview",
          difficulty: s.difficulty || "Adaptive",
          overallScore: Math.round(s.overall_score || 0),
          weakTopics: s.weak_topics || [],
        }));
        const merged = [...dbMapped];
        for (const loc of localParsed) {
          if (!merged.some((m) => m.id === loc.id)) merged.push(loc);
        }
        setCompletedMocks(merged.slice(0, 15));
      } catch {}
    }
  }, [careerOSContext?.interview_summary?.recent_sessions, defaultRole]);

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
          notifyWarning("Live network sync unavailable-using offline calibrated bank.", "Offline Fallback");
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

  const handleSimulationComplete = async (summary: {
    overallScore: number;
    rounds: any[];
    role: string;
    companyStyle: string;
  }) => {
    const derivedWeakTopics = summary.rounds
      .filter((r) => (r.evaluation?.overallScore ?? 100) < 70 && r.question?.topic)
      .map((r) => String(r.question.topic))
      .slice(0, 5);

    const newSession = {
      id: `sim-${Date.now()}`,
      date: new Date().toISOString(),
      targetRole: summary.role,
      track: selectedTrack === "All" ? "Live Simulator Loop" : selectedTrack,
      difficulty: selectedDifficulty === "All" ? "Adaptive" : selectedDifficulty,
      overallScore: summary.overallScore,
      roundsCount: summary.rounds.length,
      weakTopics: derivedWeakTopics,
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

    // Persist session + weak topics to CareerOS activity log
    await useCareerOSStore.getState().logActivity({
      event_type: "interview_completed",
      source_page: "interview",
      entity_type: "mock_simulation",
      entity_id: newSession.id,
      title: `Completed ${summary.role} Mock (${summary.overallScore}%)`,
      summary:
        derivedWeakTopics.length > 0
          ? `Topics to improve in Learning: ${derivedWeakTopics.join(", ")}`
          : `${summary.rounds.length} rounds completed smoothly`,
      metadata: { weak_topics: derivedWeakTopics, score: summary.overallScore },
    });

    toast.success(`Simulation persisted · Score: ${summary.overallScore}%`);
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
    <div className="min-h-screen bg-page text-ink-950">
      <InterviewHubNav activeTab="overview" />

      {/* SIMULATOR STUDIO HERO */}
      <section className="relative isolate overflow-hidden bg-surface border-b border-line px-4 sm:px-6 pt-8 pb-10">
        <HomeHeroBackdrop mode="mesh" />

        <div className="relative z-10 max-w-7xl mx-auto space-y-6">
          {/* Top Headline & Live Sync Indicator */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-2.5 max-w-2xl">
              <div className="inline-flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 border border-primary-200 text-[11px] font-mono font-bold text-primary-700">
                  <span>SELF-PACED INTERVIEW PRACTICE</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ECF5F0] border border-[#CBE3D6] text-[11px] font-mono font-semibold text-[#287A55]">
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

              <h1 className="type-page-heading text-2xl sm:text-3xl font-bold tracking-tight text-ink-950 m-0 leading-[1.12]">
                Prepare smarter.{" "}
                <span className="text-[#174C3C]">Perform better.</span>
              </h1>
              <p className="type-body text-sm text-ink-600 leading-relaxed m-0">
                Practice role-specific questions, strengthen technical skills and build the confidence to succeed in your next interview.
              </p>

              <div className="inline-flex items-start gap-2 px-3 py-2 rounded-[10px] bg-subtle border border-line text-xs text-ink-700">
                <ShieldCheck size={14} className="text-[#174C3C] shrink-0 mt-0.5" />
                <span>
                  Practice guidance only: mock scores evaluate rubric clarity via AI review (not code execution or an official hiring decision).
                </span>
              </div>

              {(careerOSContext?.interview_summary?.weak_topics?.length ||
                careerOSContext?.jobs_summary?.recent_saved?.length) ? (
                <div className="rounded-xl bg-[#FEF8D4]/65 border border-[#E6E1EC] p-3 space-y-2">
                  <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#49376F]">
                    Adaptive Loop Sync · Recommended Difficulty:{" "}
                    {(careerOSContext?.interview_summary?.recommended_difficulty || "medium").toUpperCase()}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {(careerOSContext?.interview_summary?.weak_topics || []).slice(0, 4).map((wt) => (
                      <button
                        key={wt}
                        type="button"
                        onClick={() => {
                          setSearchQuery(wt);
                          toast.success(`Filtered questions for weak topic: ${wt}`);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-white border border-[#E6E1EC] text-[11px] font-semibold text-[#B74747] hover:border-[#5F4A8B] cursor-pointer"
                      >
                        Drill Weak: {wt}
                      </button>
                    ))}
                    {(careerOSContext?.jobs_summary?.recent_saved || []).slice(0, 2).map((jb) => (
                      <button
                        key={jb.id}
                        type="button"
                        onClick={() => {
                          setTargetRole(jb.role);
                          setCompanyStyle(jb.company);
                          toast.success(`Calibrated simulator for ${jb.role} at ${jb.company}`);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-[#E8DFF0] border border-[#D8CBE8] text-[11px] font-semibold text-[#49376F] cursor-pointer"
                      >
                        Prep Saved Job: {jb.role}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            {/* Primary Interview CTAs */}
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Link
                href="/interview/prep"
                className="type-button inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-[#C9DFD2] text-xs font-semibold text-[#174C3C] hover:bg-[#EAF4F0] transition no-underline"
              >
                <CalendarCheck size={14} />
                <span>Continue Preparation</span>
              </Link>

              <button
                type="button"
                onClick={() => syncQuestionsOnline(true)}
                disabled={isSyncing}
                className="type-button inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-surface border border-line text-xs font-semibold text-ink-950 hover:border-[#174C3C]/40 transition cursor-pointer disabled:opacity-60"
              >
                <RefreshCw size={14} className={isSyncing ? "animate-spin text-[#174C3C]" : ""} />
                <span>Refresh</span>
              </button>

              <StarBorder
                as={Link}
                href="/interview/questions"
                data-typography-role="button"
                theme="dark"
                backgroundColor="#174C3C"
                textColor="#FFFFFF"
                borderColor="rgba(255, 255, 255, 0.22)"
                color="#CBE3D6"
                trailColor="#EAF4F0"
                radius={12}
                thickness={1.25}
                glow={0.5}
                duration={4.2}
                className="type-button inline-flex items-center gap-2 px-4 py-2 rounded-xl text-white text-xs font-semibold hover:bg-[#123D30] transition no-underline shadow-level-1"
              >
                <Compass size={14} />
                <span>Explore Question Bank</span>
                <ArrowRight size={13} />
              </StarBorder>
            </div>
          </div>

          {/* Interactive Simulator Configurator Console */}
          <div className="rounded-2xl bg-white border border-[#E6E1EC] shadow-[0_8px_28px_-12px_rgba(40, 37, 45,0.08)] p-4 sm:p-6 space-y-4">
            {/* Compact Grounded Readiness Strip */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3 pb-3.5 border-b border-[#F7F5F2]">
              <div className="p-2.5 sm:p-3 rounded-xl bg-[#F7F5F2]/70 border border-[#D9CEE6]/70">
                <span className="type-tech-label text-[9.5px] sm:text-[10px] uppercase text-[#5F4A8B] block">
                  Question Bank
                </span>
                <span className="type-dashboard-number text-base sm:text-lg text-[#28252D]">
                  {onlineQuestions.length}
                </span>
              </div>
              <div className="p-2.5 sm:p-3 rounded-xl bg-[#EEF2FF]/80 border border-[#C7D2FE]">
                <span className="type-tech-label text-[9.5px] sm:text-[10px] uppercase text-[#4F46E5] block">
                  Resume Defense
                </span>
                <span className="type-dashboard-number text-base sm:text-lg text-[#28252D]">
                  {resumeDefenseQuestions.length}
                </span>
              </div>
              <div className="p-2.5 sm:p-3 rounded-xl bg-[#FFFBEB]/80 border border-[#FDE68A]">
                <span className="type-tech-label text-[9.5px] sm:text-[10px] uppercase text-[#D97706] block">
                  Practice Sessions
                </span>
                <span className="type-dashboard-number text-base sm:text-lg text-[#28252D]">
                  {completedMocks.length}
                </span>
              </div>
            </div>

            {/* Primary Mode Header (Self-Paced Practice) */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-[#F7F5F2] pb-3.5">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#EAF4F0] border border-[#C9DFD2] text-[#174C3C] text-xs font-semibold">
                <Zap size={13} />
                <span>Self-Paced Interview Practice</span>
              </div>

              <span className="text-[11px] text-[#7E778B]">
                Practice against role-specific technical, coding, SQL, system-design, aptitude, and behavioral questions.
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3">
              {/* Target Role */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#575163]">
                  Target Role
                </label>
                <select
                  value={ROLE_PRESETS.includes(targetRole) ? targetRole : "custom"}
                  onChange={(e) => {
                    if (e.target.value !== "custom") setTargetRole(e.target.value);
                  }}
                  className="w-full h-10 px-3 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-xs font-bold text-[#28252D] focus:outline-none focus:border-[#5F4A8B]"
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
                <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#575163]">
                  Company Calibration
                </label>
                <select
                  value={companyStyle}
                  onChange={(e) => setCompanyStyle(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-xs font-bold text-[#28252D] focus:outline-none focus:border-[#5F4A8B]"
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
                    <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#575163]">
                      HR Interviewer
                    </label>
                    <select
                      value={hrPersona}
                      onChange={(e) => setHrPersona(e.target.value)}
                      className="w-full h-10 px-3 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-xs font-bold text-[#28252D] focus:outline-none focus:border-[#5F4A8B]"
                    >
                      <option value="hr_partner">Senior HR Partner (12+ yrs)</option>
                      <option value="hiring_manager">VP Hiring Lead (15+ yrs)</option>
                      <option value="executive_panel">Executive Talent Director</option>
                    </select>
                  </div>

                  {/* Experience Level */}
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#575163]">
                      Experience Level
                    </label>
                    <select
                      value={experienceLevel}
                      onChange={(e) => setExperienceLevel(e.target.value)}
                      className="w-full h-10 px-3 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-xs font-bold text-[#28252D] focus:outline-none focus:border-[#5F4A8B]"
                    >
                      <option value="Fresher / Entry (0-1 yr)">Fresher / Entry (0-1 yr)</option>
                      <option value="Mid-Senior (2-5 yrs)">Mid-Senior (2-5 yrs)</option>
                      <option value="Senior / Staff (6+ yrs)">Senior / Staff (6+ yrs)</option>
                    </select>
                  </div>
                </>
              ) : (
                <>
                  {/* Track */}
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#575163]">
                      Interview Focus
                    </label>
                    <select
                      value={selectedTrack}
                      onChange={(e) => setSelectedTrack(e.target.value)}
                      className="w-full h-10 px-3 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-xs font-bold text-[#28252D] focus:outline-none focus:border-[#5F4A8B]"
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
                    <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#575163]">
                      Difficulty
                    </label>
                    <select
                      value={selectedDifficulty}
                      onChange={(e) => setSelectedDifficulty(e.target.value)}
                      className="w-full h-10 px-3 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-xs font-bold text-[#28252D] focus:outline-none focus:border-[#5F4A8B]"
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
                <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#575163]">
                  Call Mode
                </label>
                <div className="grid grid-cols-3 gap-1 h-10 p-1 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC]">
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
                        className={`inline-flex items-center justify-center gap-1 rounded-lg text-[11px] font-bold transition cursor-pointer border-none ${
                          active
                            ? "bg-[#5F4A8B] text-white"
                            : "bg-transparent text-[#7E778B] hover:text-[#28252D]"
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
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-[#E6E1EC]/80">
              <div className="flex flex-wrap items-center gap-2 text-[11px]">
                {sourcesStatus.map((src, i) => (
                  <span
                    key={i}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-mono border ${
                      src.status === "live"
                        ? "bg-emerald-50/70 border-[#CBE3D6] text-[#287A55]"
                        : "bg-[#FFFFFF] border-[#E6E1EC] text-[#575163]"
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
                  <span className="text-[#575163] font-mono">
                    Synced {new Date(fetchedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => launchSimulator()}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#174C3C] hover:bg-[#113A2E] text-white text-xs sm:text-sm font-bold transition cursor-pointer shrink-0 border-none"
              >
                <Play size={15} className="fill-white" />
                <span>
                  {simulatorActive ? "Restart Practice Drill" : "Start Question Practice Drill"}
                </span>
              </button>
            </div>
          </div>

          {/* 4 Quick Simulator KPIs */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="p-4 rounded-2xl bg-[#FFFFFF]/90 border border-[#E6E1EC] flex items-center justify-between">
              <div>
                <div className="text-[11px] font-mono uppercase text-[#575163]">Readiness Index</div>
                <div className="text-2xl font-black text-[#28252D]">{avgRecentScore}%</div>
              </div>
              <div className="w-10 h-10 rounded-xl bg-[#E8DFF0] text-[#5F4A8B] flex items-center justify-center">
                <Target size={18} />
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#FFFFFF]/90 border border-[#E6E1EC] flex items-center justify-between">
              <div>
                <div className="text-[11px] font-mono uppercase text-[#575163]">Online Feed</div>
                <div className="text-2xl font-black text-[#28252D]">{onlineQuestions.length}</div>
              </div>
              <div className="w-10 h-10 rounded-xl bg-[#ECF5F0] text-emerald-600 flex items-center justify-center">
                <Globe size={18} />
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#FFFFFF]/90 border border-[#E6E1EC] flex items-center justify-between">
              <div>
                <div className="text-[11px] font-mono uppercase text-[#575163]">Completed Runs</div>
                <div className="text-2xl font-black text-[#28252D]">{completedMocks.length}</div>
              </div>
              <div className="w-10 h-10 rounded-xl bg-[#FEF8D4] text-amber-600 flex items-center justify-center">
                <Award size={18} />
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#FFFFFF]/90 border border-[#E6E1EC] flex items-center justify-between">
              <div>
                <div className="text-[11px] font-mono uppercase text-[#575163]">Bookmarked</div>
                <div className="text-2xl font-black text-[#28252D]">{savedQuestionIds.length}</div>
              </div>
              <div className="w-10 h-10 rounded-xl bg-[#E8DFF0] text-[#5F4A8B] flex items-center justify-center">
                <Bookmark size={18} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN SIMULATOR BODY */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-10">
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
        <section className="space-y-5 p-5 sm:p-7 rounded-3xl border border-[#E6E1EC] bg-hirevix-dotted shadow-2xs">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-[#5F4A8B]">
                <Zap size={13} />
                <span>Online Autofetched Interview Feed</span>
              </div>
              <h2 className="text-2xl font-extrabold text-[#28252D] m-0">
                Real Questions Ready for One-Click Simulation
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative">
                <Search
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#575163]"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter topic, skill, source..."
                  className="h-9 pl-8 pr-3 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-xs text-[#28252D] focus:outline-none focus:border-[#5F4A8B] w-56"
                />
              </div>

              <Link
                href="/interview/questions"
                className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-xs font-bold text-[#5F4A8B] hover:bg-[#E8DFF0] transition"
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
                      ? "bg-[#5F4A8B] text-white shadow-xs"
                      : "bg-[#FFFFFF] border border-[#E6E1EC] text-[#575163] hover:text-[#28252D]"
                  }`}
                >
                  {track}
                </button>
              );
            })}
          </div>

          {/* Questions Grid */}
          {filteredQuestions.length === 0 ? (
            <div className="p-10 rounded-[24px] bg-[#FFFFFF] border border-[#E6E1EC] text-center space-y-2">
              <p className="text-sm font-bold text-[#28252D] m-0">
                No questions matched your current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedTrack("All");
                  setSelectedDifficulty("All");
                  setSearchQuery("");
                }}
                className="text-xs font-bold text-[#5F4A8B] hover:underline cursor-pointer"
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
                    className="p-5 rounded-[22px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs hover:border-[#5F4A8B]/50 hover:shadow-md transition flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-[#E8DFF0] text-[#5F4A8B]">
                            {q.category}
                          </span>
                          <span
                            className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md ${
                              q.difficulty === "Easy"
                                ? "bg-[#ECF5F0] text-[#287A55]"
                                : q.difficulty === "Medium"
                                ? "bg-[#FEF8D4] text-[#5F4A8B]"
                                : "bg-[#FDF0F0] text-[#B74747]"
                            }`}
                          >
                            {q.difficulty}
                          </span>
                          {isLiveOnline && (
                            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-[#ECF5F0] text-[#287A55] border border-[#CBE3D6]">
                              Online Synced
                            </span>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleSaveQuestion(q.id)}
                          className="p-1.5 rounded-lg text-[#575163] hover:text-[#5F4A8B] hover:bg-[#F7F5F2] transition cursor-pointer"
                          title={saved ? "Remove bookmark" : "Save question"}
                        >
                          <Bookmark
                            size={14}
                            className={saved ? "fill-[#5F4A8B] text-[#5F4A8B]" : ""}
                          />
                        </button>
                      </div>

                      <h3 className="text-sm font-extrabold text-[#28252D] leading-snug m-0 line-clamp-3">
                        {q.title}
                      </h3>

                      <div className="flex flex-wrap gap-1">
                        {q.expectedSkills.slice(0, 3).map((sk, idx) => (
                          <span
                            key={idx}
                            className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-[#FFFFFF] border border-[#E6E1EC] text-[#575163]"
                          >
                            {sk}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[#E6E1EC]/70 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#575163] truncate">
                        <Clock size={11} />
                        <span>~{q.estimatedMinutes}m</span>
                        {q.sourceUrl && (
                          <a
                            href={q.sourceUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-0.5 text-[#5F4A8B] hover:underline ml-1"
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
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#5F4A8B] text-white text-[11px] font-bold hover:bg-[#392A59] transition cursor-pointer shrink-0"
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
            <div className="p-6 rounded-[24px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#5F4A8B]">
                    Calibration Breakdown
                  </span>
                  <h3 className="text-lg font-extrabold text-[#28252D] m-0">
                    5-Dimensional Readiness Signal
                  </h3>
                </div>
                <Link
                  href="/interview/analytics"
                  className="text-xs font-bold text-[#5F4A8B] hover:underline inline-flex items-center gap-1"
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
                        <div className="flex items-center gap-2 font-bold text-[#28252D]">
                          <Icon size={14} className="text-[#5F4A8B]" />
                          <span>{dim.label}</span>
                          <span className="text-[11px] font-normal text-[#575163] hidden sm:inline">
                            · {dim.desc}
                          </span>
                        </div>
                        <span className="font-mono font-extrabold text-[#5F4A8B]">{dim.score}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#5F4A8B] to-[#8F6FFF]"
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
                className="p-5 rounded-[22px] bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#5F4A8B] transition flex items-start gap-3.5 group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#E8DFF0] text-[#5F4A8B] flex items-center justify-center shrink-0">
                  <CalendarCheck size={18} />
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-[#28252D] group-hover:text-[#5F4A8B] m-0">
                    21-Day Prep Roadmap
                  </h4>
                  <p className="text-xs text-[#575163] mt-1 m-0">
                    {completedDrills.length} of 21 daily drills completed. Follow your structured sprint.
                  </p>
                </div>
              </Link>

              <Link
                href="/interview/questions"
                className="p-5 rounded-[22px] bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#5F4A8B] transition flex items-start gap-3.5 group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#E8DFF0] text-[#5F4A8B] flex items-center justify-center shrink-0">
                  <Compass size={18} />
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-[#28252D] group-hover:text-[#5F4A8B] m-0">
                    Question Bank & Coding Drills
                  </h4>
                  <p className="text-xs text-[#575163] mt-1 m-0">
                    Filter verified interview questions, coding problems, and role-specific prep tracks.
                  </p>
                </div>
              </Link>
            </div>
          </div>

          {/* Right: Resume Defense & Session Log */}
          <div className="lg:col-span-5 space-y-5">
            {resumeDefenseQuestions.length > 0 && (
              <div className="p-6 rounded-[24px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-3.5">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#5F4A8B]">
                    Personalized From Your Resume
                  </span>
                  <h3 className="text-base font-extrabold text-[#28252D] m-0">
                    Resume Defense Drills
                  </h3>
                </div>
                <div className="space-y-2.5">
                  {resumeDefenseQuestions.slice(0, 2).map((rq) => (
                    <div
                      key={rq.id}
                      className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-2"
                    >
                      <div className="text-[10px] font-mono font-bold text-[#5F4A8B]">
                        {rq.projectOrExperience}
                      </div>
                      <p className="text-xs font-bold text-[#28252D] m-0 leading-snug">
                        {rq.question}
                      </p>
                      <button
                        type="button"
                        onClick={() => launchResumeDefenseQuestion(rq)}
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-[#5F4A8B] hover:underline cursor-pointer"
                      >
                        <Play size={11} />
                        <span>Simulate This Question</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="p-6 rounded-[24px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-3.5">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-extrabold text-[#28252D] m-0">
                  Recent Simulated Sessions
                </h3>
                <span className="text-[11px] font-mono text-[#575163]">
                  {completedMocks.length} Logged
                </span>
              </div>

              {completedMocks.length === 0 ? (
                <div className="p-5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-center text-xs text-[#575163] space-y-2">
                  <CheckCircle2 size={20} className="mx-auto text-[#5F4A8B]/50" />
                  <p className="m-0">
                    Complete your first simulated round above to unlock turn-by-turn score telemetry.
                  </p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {completedMocks.slice(0, 4).map((sess, idx) => (
                    <div
                      key={sess.id || idx}
                      className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-extrabold text-[#28252D] truncate">
                          {sess.targetRole} · {sess.track}
                        </div>
                        <div className="text-[11px] font-mono text-[#575163]">
                          {sess.roundsCount || 1} rounds ·{" "}
                          {sess.date ? new Date(sess.date).toLocaleDateString() : "Recent"}
                        </div>
                      </div>
                      <span className="px-2.5 py-1 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] text-xs font-mono font-black text-[#5F4A8B] shrink-0">
                        {sess.overallScore}%
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Connected Career Ecosystem */}
        <EcosystemConnectStrip current="interview" targetRole={targetRole} />
      </main>
    </div>
  );
}
