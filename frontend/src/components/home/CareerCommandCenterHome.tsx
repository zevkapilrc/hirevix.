"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  ChevronRight,
  CheckCircle2,
  FileText,
  Zap,
  Award,
  Building,
  MapPin,
  Bot,
  Send,
  HelpCircle,
  Briefcase,
  Search,
  ExternalLink,
  ShieldCheck,
  TrendingUp,
  Target,
  Mic,
  Compass,
  AlertCircle,
  Clock,
  Flame,
  RotateCcw,
  CheckCheck,
  ThumbsUp,
  Layers,
  ShieldAlert,
} from "lucide-react";
import GlobalNavbar from "@/src/components/layout/GlobalNavbar";
import GlobalFooter from "@/src/components/layout/GlobalFooter";
import HelixAICopilotDrawer from "@/src/components/shared/HelixAICopilotDrawer";
import GlobalCommandPalette from "@/src/components/shared/GlobalCommandPalette";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import { useTheme } from "@/src/components/shared/ThemeProvider";

export default function CareerCommandCenterHome() {
  const router = useRouter();
  const { user } = useFirebaseAuth();
  const { theme } = useTheme();

  const profile = useCareerProfileStore((s) => s.profile);
  const targetRoles = useCareerProfileStore((s) => s.targetRoles);
  const activeTargetRole = useCareerProfileStore((s) => s.activeTargetRole);

  const [mounted, setMounted] = useState(false);
  const [copilotOpen, setCopilotOpen] = useState(false);
  const [copilotPrompt, setCopilotPrompt] = useState("");
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [aiAssistantInput, setAiAssistantInput] = useState("");

  // -- Decision Engine State --
  const [timeHorizon, setTimeHorizon] = useState<"30d" | "90d" | "6m" | "1y">("90d");
  const [decisionData, setDecisionData] = useState<any>(null);
  const [loadingDecision, setLoadingDecision] = useState(false);
  const [dismissedActions, setDismissedActions] = useState<string[]>([]);
  const [feedbackState, setFeedbackState] = useState<Record<string, string>>({});
  const [actionDone, setActionDone] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setMounted(true);
  }, []);

  // Keyboard shortcut for Command Palette (?K / Ctrl+K) and Copilot (?J)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
      if ((e.metaKey || e.ctrlKey) && e.key === "j") {
        e.preventDefault();
        setCopilotOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Candidate identity & greeting
  const candidateRawName =
    user?.displayName || user?.email?.split("@")[0] || profile?.personalInfo?.name || "Candidate";
  const firstName = candidateRawName.trim().split(" ")[0] || "Candidate";

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  const domainLabel = (profile as any)?.academicDomain || (profile as any)?.domain?.primaryDomain || "Engineering & Technology";
  const targetRole =
    activeTargetRole || targetRoles?.[0] || profile?.targetRoles?.[0] || (profile as any)?.careerIntent || "AI Engineer";

  // -- Load Decision Engine Live from FastAPI --
  useEffect(() => {
    let isMounted = true;
    async function loadDecision() {
      setLoadingDecision(true);
      try {
        const payload = {
          profile_data: profile || {
            careerReadiness: 74,
            atsScore: 84,
            interviewScore: 51,
            targetRoles: [targetRole],
            academicDomain: domainLabel,
            recentInterviewWeakness: "Project Architecture & Implementation Decisions",
            skills: { technical: ["Python", "Machine Learning", "SQL"] },
            projects: [{ title: "Dual-Axis Solar Tracker", technologies: ["Python", "TensorFlow"] }],
            missingSkills: ["Docker", "FastAPI"]
          },
          target_role: targetRole,
          time_horizon: timeHorizon,
          dismissed_action_ids: dismissedActions,
        };
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || process.env.NEXT_PUBLIC_BACKEND_URL || "http://127.0.0.1:8000"}/api/v1/decision/evaluate`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (res.ok) {
          const json = await res.json();
          if (json.data && isMounted) {
            setDecisionData(json.data);
          }
        }
      } catch (e) {
        console.warn("Decision engine evaluation fallback notice:", e);
      } finally {
        if (isMounted) setLoadingDecision(false);
      }
    }
    loadDecision();
    return () => { isMounted = false; };
  }, [profile, targetRole, timeHorizon, dismissedActions, domainLabel]);

  const handleActionFeedback = async (actionId: string, feedbackType: string) => {
    setFeedbackState((prev) => ({ ...prev, [actionId]: feedbackType }));
    if (feedbackType === "DISMISSED" || feedbackType === "WRONG_GOAL") {
      setDismissedActions((prev) => [...prev, actionId]);
    }
    if (feedbackType === "COMPLETED") {
      setActionDone((prev) => ({ ...prev, [actionId]: true }));
    }
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL || process.env.NEXT_PUBLIC_BACKEND_URL || "http://127.0.0.1:8000"}/api/v1/decision/feedback`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action_id: actionId, action: feedbackType }),
      });
    } catch (e) {
      console.error(e);
    }
  };

  // Readiness Metrics & Profile Data
  const careerReadiness = decisionData?.careerState?.readinessScore || profile?.careerReadiness || 74;
  const atsScore = profile?.atsScore || 84;

  const bottleneck = decisionData?.currentBottleneck || {
    type: "INTERVIEW_PERFORMANCE",
    severity: "HIGH",
    title: "Interview Performance: Project Architecture",
    evidence: `Technical readiness is solid (${careerReadiness}%), but latest mock evaluation revealed difficulty in explaining project architecture.`,
    impact: "Resolving this directly unlocks recruiter technical interview rounds.",
    recommendedAction: "Practice explaining project architecture (20 mins)",
    ctaLabel: "Practice Architecture Defense",
    ctaUrl: "/interview",
  };

  const primaryAction = decisionData?.primaryNextBestAction || {
    action_id: "act_interview_project_arch",
    type: "PRACTICE_INTERVIEW",
    title: "Practice explaining your project architecture",
    reason: "Your technical readiness is strong, but your latest interview performance shows a weakness in explaining implementation decisions.",
    priority: "CRITICAL",
    readiness_impact: "+6% Target Readiness",
    estimated_effort_label: "20 minutes",
    related_module: "Interview Arena",
    cta_label: "Practice Architecture Defense",
    cta_url: "/interview",
  };

  const secondaryActions = decisionData?.secondaryActions || [
    {
      action_id: "act_multi_gap",
      title: "Ground project evidence: Build Model API with FastAPI & Docker",
      reason: "Closes Docker & FastAPI gaps simultaneously with verifiable deployment.",
      estimated_effort_label: "2-3 hours",
      cta_url: "/resume-ai",
      readiness_impact: "+8% Project Readiness"
    },
    {
      action_id: "act_tailor",
      title: `Tailor resume for 2 high-matching ${targetRole} roles`,
      reason: "Align keywords and format into Action-Context-Result standard.",
      estimated_effort_label: "25 minutes",
      cta_url: "/resume-ai",
      readiness_impact: "+5% ATS Score"
    },
    {
      action_id: "act_jobs",
      title: `Apply to 3 verified ${targetRole} roles with >85% fit`,
      reason: "Your profile meets recruiter shortlisting thresholds.",
      estimated_effort_label: "35 minutes",
      cta_url: "/jobs",
      readiness_impact: "+4% Market Fit"
    }
  ];

  const counterfactuals = decisionData?.counterfactuals || {
    currentReadiness: careerReadiness,
    projectedReadiness: careerReadiness + 6,
    readinessDelta: "+6%",
    potentialNewJobMatches: "+8 strong matches",
    interviewReadinessBoost: "+8-12 points in technical communication",
    disclaimer: "Projections are evidence-based estimates derived from market benchmarks, not guaranteed employment outcomes."
  };

  // Trigger Copilot with specific context
  const handleAskCopilot = (customPrompt?: string) => {
    if (customPrompt) {
      setCopilotPrompt(customPrompt);
    }
    setCopilotOpen(true);
  };

  const handleAiAssistantSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiAssistantInput.trim()) return;
    handleAskCopilot(aiAssistantInput.trim());
    setAiAssistantInput("");
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-navy-900 font-ui selection:bg-navy-50 selection:text-[#5F4A8B]">
      {/* -- GLOBAL TOP NAVIGATION -- */}
      <GlobalNavbar />

      {/* -- COMMAND CENTER MAIN CANVAS -- */}
      <main id="main-content" className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 pb-24 space-y-10">
        
        {/* ----------------------------------------------------------
            1. HERO & TARGET GOAL BANNER
            Warm greeting + Active Target Role + Planning Horizon Switcher
           ---------------------------------------------------------- */}
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E6E1EC]">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <h1 className="font-display text-3xl sm:text-4xl text-navy-900 font-extrabold leading-tight m-0">
                Your Career
              </h1>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[6px] bg-[#E7F6F0] text-xs font-ui font-semibold text-[#12805C] border border-[#A8E1CD]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#12805C] animate-pulse" />
                <span>Intelligence Active</span>
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-ui text-sm text-[#7E778B]">
              <span>Current Position: <strong className="font-ui font-semibold text-navy-900">Software Engineer</strong></span>
              <span className="text-[#E7E3F5]">•</span>
              <span>Target Role: <strong className="font-ui font-semibold text-[#17143F]">{targetRole}</strong></span>
              <span className="text-[#E7E3F5]">•</span>
              <span>Career Readiness: <span className="font-mono font-bold text-navy-900 text-base">{careerReadiness}%</span></span>
            </div>
          </div>

          {/* Time-Horizon Selector */}
          <div className="flex items-center gap-1.5 p-1 rounded-[8px] bg-[#FFFFFF] border border-[#E6E1EC] text-xs font-ui font-medium self-start md:self-auto">
            <span className="px-2 text-[11px] font-semibold text-[#7E778B] uppercase tracking-wider hidden sm:inline">Horizon:</span>
            {(["30d", "90d", "6m", "1y"] as const).map((h) => (
              <button
                key={h}
                type="button"
                onClick={() => setTimeHorizon(h)}
                className={`px-3 py-1 rounded-[6px] transition-all font-semibold cursor-pointer border-none ${
                  timeHorizon === h
                    ? "bg-[#FFFFFF] text-[#17143F] shadow-2xs"
                    : "bg-transparent text-[#7E778B] hover:text-navy-900"
                }`}
              >
                {h === "30d" ? "30d Sprint" : h === "90d" ? "90d Quarter" : h === "6m" ? "6 Months" : "1 Year"}
              </button>
            ))}
          </div>
        </section>

        {/* ----------------------------------------------------------
            2. CURRENT CAREER BOTTLENECK CARD
            "WHAT IS STOPPING ME?" - The single diagnosed blocker
           ---------------------------------------------------------- */}
        <section className="p-5 sm:p-6 rounded-[12px] bg-[#FFF4DC] border border-[#A56600]/25 flex flex-col md:flex-row md:items-center justify-between gap-5 shadow-2xs">
          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-[8px] bg-[#A56600]/15 text-[#A56600] shrink-0 mt-0.5">
              <ShieldAlert size={20} />
            </div>
            <div className="space-y-1 max-w-2xl text-left">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-ui font-bold uppercase tracking-wider px-2 py-0.5 rounded-[4px] bg-[#A56600]/20 text-[#A56600]">
                  Current Career Bottleneck
                </span>
                <span className="text-xs font-body font-medium text-[#7E778B]">
                  Severity: {bottleneck.severity}
                </span>
              </div>
              <h3 className="font-ui text-base font-bold text-navy-900 m-0">
                {bottleneck.title}
              </h3>
              <p className="font-body text-xs sm:text-sm text-[#7E778B] m-0 leading-relaxed">
                {bottleneck.evidence} <strong className="text-navy-900">{bottleneck.impact}</strong>
              </p>
            </div>
          </div>
          <Link
            href={bottleneck.ctaUrl || "/interview"}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[8px] bg-[#5F4A8B] hover:bg-[#28252D] text-white text-xs font-ui font-semibold shrink-0 transition-colors no-underline shadow-xs"
          >
            <span>{bottleneck.ctaLabel || "Resolve Blocker"}</span>
            <ArrowRight size={14} />
          </Link>
        </section>

        {/* ----------------------------------------------------------
            3. WHAT SHOULD HAPPEN NEXT? (PRIMARY NEXT BEST ACTION)
           ---------------------------------------------------------- */}
        <section className="space-y-4 text-left">
          <div className="flex items-baseline justify-between">
            <div>
              <h2 className="font-ui text-xl sm:text-2xl font-bold text-navy-900 m-0 tracking-tight">
                What should happen next?
              </h2>
              <p className="font-body text-xs text-[#7E778B] m-0 mt-0.5">
                Highest leverage action recommended by the Hirevix. Career Intelligence engine.
              </p>
            </div>
            <span className="text-xs font-ui font-semibold text-[#17143F] bg-navy-50 px-2.5 py-0.5 rounded-[4px] border border-[#5F4A8B]/20">
              Highest Leverage
            </span>
          </div>

          <div className="p-6 sm:p-8 rounded-[14px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs space-y-6 relative overflow-hidden">
            {/* Card Header & Badge */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#5F4A8B]" />
                <span className="text-xs font-ui font-bold uppercase tracking-wider text-[#17143F]">
                  Recommended Action
                </span>
                <span className="text-[#E7E3F5]">•</span>
                <span className="text-xs font-body text-[#7E778B]">
                  Grounded in Career Intelligence Graph
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 text-xs font-ui font-semibold px-2.5 py-1 rounded-md bg-navy-50 text-[#17143F] border border-[#E6E1EC]">
                  <Flame size={12} />
                  <span>Priority: {primaryAction.priority || "CRITICAL"}</span>
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-ui font-semibold px-2.5 py-1 rounded-md bg-[#FFFFFF] border border-[#E6E1EC] text-[#7E778B]">
                  <Clock size={12} />
                  <span>{primaryAction.estimated_effort_label || "20 mins"}</span>
                </span>
              </div>
            </div>

            {/* Action Title & Rationale */}
            <div className="space-y-3">
              <h3 className="font-ui text-xl sm:text-2xl font-bold text-navy-900 m-0 tracking-tight leading-snug">
                {primaryAction.title}
              </h3>
              <div className="p-4 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] space-y-1">
                <div className="text-[11px] font-ui font-bold uppercase tracking-wider text-[#7E778B]">
                  Because:
                </div>
                <p className="font-body text-xs sm:text-sm text-[#7E778B] m-0 leading-relaxed">
                  {primaryAction.reason}
                </p>
              </div>
            </div>

            {/* Execution Bar: Primary CTA + Feedback Buttons */}
            <div className="pt-2 flex flex-col md:flex-row md:items-center justify-between gap-4 border-t border-[#E6E1EC]">
              <div className="flex items-center gap-3">
                <Link
                  href={primaryAction.cta_url || "/interview"}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#5F4A8B] hover:bg-[#28252D] text-white text-sm font-ui font-semibold transition-all shadow-xs no-underline"
                >
                  <span>{primaryAction.cta_label || "Close This Gap"}</span>
                  <ArrowRight size={15} />
                </Link>
                <button
                  type="button"
                  onClick={() => handleAskCopilot(`How should I prepare for "${primaryAction.title}"?`)}
                  className="inline-flex items-center gap-1.5 px-4 py-3 rounded-lg bg-[#FFFFFF] hover:bg-[#FFFFFF] border border-[#E7E3F5] text-navy-900 text-xs font-ui font-semibold transition cursor-pointer"
                >
                  <Bot size={14} className="text-[#17143F]" />
                  <span>Ask Helix AI</span>
                </button>
              </div>

              {/* Recommendation Feedback & Status Strip */}
              <div className="flex items-center gap-2 text-xs font-ui text-[#7E778B]">
                <span className="text-[11px] font-medium mr-1">Feedback:</span>
                <button
                  type="button"
                  onClick={() => handleActionFeedback(primaryAction.action_id || "primary", "USEFUL")}
                  className={`px-2.5 py-1 rounded-md border transition-colors cursor-pointer text-[11px] font-medium ${
                    feedbackState[primaryAction.action_id || "primary"] === "USEFUL"
                      ? "bg-[#FFFFFF] text-[#16A34A] border-[#ECFDF5] font-bold"
                      : "bg-[#FFFFFF] border-[#E6E1EC] text-[#7E778B] hover:bg-[#FFFFFF]"
                  }`}
                >
                  Useful
                </button>
                <button
                  type="button"
                  onClick={() => handleActionFeedback(primaryAction.action_id || "primary", "DISMISSED")}
                  className={`px-2.5 py-1 rounded-md border transition-colors cursor-pointer text-[11px] font-medium ${
                    feedbackState[primaryAction.action_id || "primary"] === "DISMISSED"
                      ? "bg-[#FFFFFF] text-navy-900 border-[#E7E3F5] font-bold"
                      : "bg-[#FFFFFF] border-[#E6E1EC] text-[#7E778B] hover:bg-[#FFFFFF]"
                  }`}
                >
                  Not useful
                </button>
                <button
                  type="button"
                  onClick={() => handleActionFeedback(primaryAction.action_id || "primary", "COMPLETED")}
                  className={`px-2.5 py-1 rounded-md border transition-colors cursor-pointer text-[11px] font-medium ${
                    actionDone[primaryAction.action_id || "primary"]
                      ? "bg-[#10B981] text-white border-[#10B981] font-bold"
                      : "bg-[#FFFFFF] border-[#E6E1EC] text-[#7E778B] hover:bg-[#FFFFFF]"
                  }`}
                >
                  {actionDone[primaryAction.action_id || "primary"] ? "Completed ?" : "I did this"}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ----------------------------------------------------------
            4. AFTER THAT: MAXIMUM 3 SEQUENCED SUPPORTING ACTIONS
            Enforces strict sequencing & dependencies
           ---------------------------------------------------------- */}
        <section className="space-y-4 text-left">
          <div className="flex items-baseline justify-between">
            <div>
              <h2 className="text-lg sm:text-xl font-ui font-bold text-navy-900 m-0 tracking-tight">
                After That
              </h2>
              <p className="text-xs font-body text-[#7E778B] m-0 mt-0.5">
                Sequenced next steps to execute once your primary bottleneck is resolved.
              </p>
            </div>
            <span className="text-xs font-ui font-semibold text-[#7E778B]">
              {secondaryActions.length} Sequenced Moves
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {secondaryActions.map((action: any, idx: number) => (
              <div
                key={action.action_id || idx}
                className="p-5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs flex flex-col justify-between space-y-4 hover:border-[#E7E3F5] transition-all"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-md bg-navy-50 text-[#17143F] border border-[#E6E1EC]">
                      STEP 0{idx + 1}
                    </span>
                    <span className="text-[11px] font-ui font-medium text-[#7E778B]">
                      {action.estimated_effort_label || "30 mins"}
                    </span>
                  </div>
                  <h3 className="text-sm font-ui font-bold text-navy-900 m-0 leading-snug">
                    {action.title}
                  </h3>
                  <p className="text-xs font-body text-[#7E778B] m-0 leading-relaxed">
                    {action.reason}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#E6E1EC] flex items-center justify-between">
                  <span className="text-[11px] font-mono font-bold text-[#10B981]">
                    {action.readiness_impact || "+5% Readiness"}
                  </span>
                  <Link
                    href={action.cta_url || "/resume-ai"}
                    className="inline-flex items-center gap-1 text-xs font-ui font-semibold text-[#17143F] hover:text-[#575163] transition-colors no-underline"
                  >
                    <span>Execute</span>
                    <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ----------------------------------------------------------
            5. COUNTERFACTUAL INTELLIGENCE: "WHAT IF?"
            Estimated impact on readiness, jobs, and interviews
           ---------------------------------------------------------- */}
        <section className="p-6 rounded-[14px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-4 text-left">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#E7E3F5]">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#16A34A]" />
              <h3 className="text-xs font-ui font-bold uppercase tracking-wider text-[#16A34A] m-0">
                Counterfactual Intelligence · &ldquo;What If?&rdquo;
              </h3>
            </div>
            <span className="text-xs font-body text-[#7E778B]">
              Simulated impact upon completing your Next Best Action
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
            <div className="p-4 rounded-[10px] bg-[#FFFFFF] border border-[#E6E1EC] space-y-1">
              <div className="text-xs font-ui text-[#7E778B]">Target Career Readiness</div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold font-data text-navy-900">{counterfactuals.currentReadiness}%</span>
                <span className="text-sm font-bold font-data text-[#16A34A]">? {counterfactuals.projectedReadiness}%</span>
              </div>
              <div className="text-[11px] text-[#16A34A] font-ui font-semibold">{counterfactuals.readinessDelta} Projected Lift</div>
            </div>

            <div className="p-4 rounded-[10px] bg-[#FFFFFF] border border-[#E6E1EC] space-y-1">
              <div className="text-xs font-ui text-[#7E778B]">Unlocked Job Opportunities</div>
              <div className="text-2xl font-bold font-data text-navy-900">{counterfactuals.potentialNewJobMatches}</div>
              <div className="text-[11px] font-body text-[#7E778B]">Higher shortlisting fit for {targetRole}</div>
            </div>

            <div className="p-4 rounded-[10px] bg-[#FFFFFF] border border-[#E6E1EC] space-y-1">
              <div className="text-xs font-ui text-[#7E778B]">Technical Interview Impact</div>
              <div className="text-sm font-bold font-ui text-navy-900 mt-1 leading-snug">{counterfactuals.interviewReadinessBoost}</div>
              <div className="text-[11px] font-body text-[#7E778B]">Eliminates architecture defense weakness</div>
            </div>
          </div>

          <p className="text-[11px] font-body text-[#7E778B] m-0 pt-1 font-normal italic">
            * {counterfactuals.disclaimer}
          </p>
        </section>

        {/* ----------------------------------------------------------
            6. STRONGEST OPPORTUNITY (1 CURATED JOB) + RESUME HEALTH
           ---------------------------------------------------------- */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch text-left">
          {/* -- Left Column (60%): Job match (EMERALD FEATURE ACCENT) -- */}
          <div className="lg:col-span-7 p-6 sm:p-7 rounded-[14px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs hover:border-[#10B981]/30 transition-all flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[#FFFFFF] text-[#16A34A] flex items-center justify-center">
                    <Briefcase size={16} />
                  </div>
                  <span className="text-xs font-ui font-bold text-navy-900">
                    Job Match
                  </span>
                </div>

                <span className="px-2.5 py-0.5 rounded-full bg-[#FFFFFF] text-[11px] font-mono font-bold text-[#16A34A] border border-[#ECFDF5]">
                  94% match
                </span>
              </div>

              <div>
                <h3 className="text-lg font-ui font-bold text-navy-900 m-0 tracking-tight">
                  AI Systems Engineer
                </h3>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-body text-[#7E778B] mt-1">
                  <span className="font-semibold text-navy-900">Stripe Infrastructure</span>
                  <span>•</span>
                  <span>Bengaluru · Full-time</span>
                  <span>•</span>
                  <span className="font-mono font-bold text-navy-900">?28L - ?38L</span>
                </div>
              </div>

              {/* Why it fits & gap */}
              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC]">
                  <div className="text-[11px] font-ui font-semibold text-[#7E778B] mb-1">
                    Why it fits
                  </div>
                  <div className="text-xs font-body text-[#7E778B] leading-normal">
                    Your Python, ML and FastAPI experience align directly with this platform role.
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC]">
                  <div className="text-[11px] font-ui font-semibold text-[#7E778B] mb-1">
                    Potential gap
                  </div>
                  <div className="text-xs font-ui text-navy-900 font-semibold">
                    AWS Container Orchestration
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-3 flex items-center gap-3">
              <Link
                href="/jobs"
                className="px-4 py-2 rounded-lg bg-[#5F4A8B] hover:bg-[#28252D] text-white text-xs font-ui font-semibold transition no-underline shadow-2xs"
              >
                View opportunity
              </Link>
              <Link
                href="/jobs"
                className="px-4 py-2 rounded-lg bg-[#FFFFFF] border border-[#E7E3F5] hover:bg-[#FFFFFF] text-navy-900 text-xs font-ui font-semibold transition no-underline"
              >
                Apply now
              </Link>
            </div>
          </div>

          {/* -- Right Column (40%): Resume Health (INDIGO FEATURE ACCENT) -- */}
          <div className="lg:col-span-5 p-6 sm:p-7 rounded-[14px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs hover:border-[#5F4A8B]/30 transition-all flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[#FFFFFF] text-[#5B3FD9] flex items-center justify-center">
                    <FileText size={16} />
                  </div>
                  <span className="text-xs font-ui font-bold text-navy-900">
                    Resume Health
                  </span>
                </div>
                <span className="text-[11px] font-ui font-medium text-[#7E778B]">
                  Active file
                </span>
              </div>

              <div>
                <div className="flex items-center gap-2 text-xs font-ui font-semibold text-navy-900 truncate">
                  <span className="truncate">Software_Engineer_Resume.pdf</span>
                </div>
                <div className="text-[11px] font-body text-[#7E778B] mt-1">
                  Last verified 2 days ago · Standard ATS format
                </div>
              </div>

              {/* 4 Metric grid */}
              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <div className="p-3 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC]">
                  <div className="text-[11px] font-ui text-[#7E778B]">ATS Score</div>
                  <div className="text-xl font-bold text-[#10B981] mt-0.5 font-mono">
                    91
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC]">
                  <div className="text-[11px] font-ui text-[#7E778B]">Keywords</div>
                  <div className="text-xl font-bold text-[#10B981] mt-0.5 font-mono">
                    94%
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC]">
                  <div className="text-[11px] font-ui text-[#7E778B]">Impact</div>
                  <div className="text-xl font-bold text-[#10B981] mt-0.5 font-mono">
                    82%
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC]">
                  <div className="text-[11px] font-ui text-[#7E778B]">Readability</div>
                  <div className="text-xl font-bold text-[#10B981] mt-0.5 font-mono">
                    88%
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/resume/builder"
                className="inline-flex items-center gap-1.5 text-xs font-ui font-semibold text-[#17143F] hover:text-[#575163] hover:underline no-underline"
              >
                <span>Open Resume Studio</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </section>

        {/* ----------------------------------------------------------
            7. CAREER PATH PREVIEW & INTERVIEW READINESS (50 / 50)
           ---------------------------------------------------------- */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch text-left">
          {/* -- Left Column (6 col): Career Path (TEAL FEATURE ACCENT) -- */}
          <div className="lg:col-span-6 p-6 sm:p-7 rounded-[14px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs hover:border-[#0D9488]/30 transition-all flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[#FFFFFF] text-[#0D9488] flex items-center justify-center">
                    <Compass size={16} />
                  </div>
                  <span className="text-xs font-ui font-bold text-navy-900">
                    Career Path
                  </span>
                </div>
                <span className="text-xs font-mono font-bold text-[#0D9488]">
                  68% progress
                </span>
              </div>

              {/* Linear Path Progression */}
              <div className="space-y-2 py-1">
                <div className="flex items-center gap-2 text-xs font-ui font-semibold text-[#7E778B]">
                  <span className="text-[#7E778B]">Python Developer</span>
                  <ChevronRight size={13} className="text-[#E7E3F5]" />
                  <span className="text-[#0D9488] font-bold">AI Engineer</span>
                  <ChevronRight size={13} className="text-[#E7E3F5]" />
                  <span className="text-[#7E778B]">Staff Systems Architect</span>
                </div>

                <div className="w-full h-1.5 rounded-full bg-[#FFFFFF] overflow-hidden mt-2">
                  <div className="h-full rounded-full bg-[#0D9488] w-[68%]" />
                </div>
              </div>

              <div className="pt-2">
                <div className="text-[11px] font-ui font-semibold text-[#7E778B] uppercase tracking-wider mb-1.5">
                  Next skills to unlock
                </div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-ui font-medium text-navy-900">
                  <span className="px-2.5 py-1 rounded-md bg-[#FFFFFF] text-navy-900 border border-[#E6E1EC]">
                    Cloud Architecture
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-[#FFFFFF] text-navy-900 border border-[#E6E1EC]">
                    Distributed Consensus
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-[#FFFFFF] text-navy-900 border border-[#E6E1EC]">
                    System Design
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/career-path"
                className="inline-flex items-center gap-1.5 text-xs font-ui font-semibold text-[#17143F] hover:text-[#575163] hover:underline transition-colors no-underline"
              >
                <span>Explore career path</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>

          {/* -- Right Column (6 col): Interview Readiness (AMBER FEATURE ACCENT) -- */}
          <div className="lg:col-span-6 p-6 sm:p-7 rounded-[14px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs hover:border-[#F59E0B]/30 transition-all flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[#FFFFFF] text-[#5F4A8B] flex items-center justify-center">
                    <Mic size={16} />
                  </div>
                  <span className="text-xs font-ui font-bold text-navy-900">
                    Interview Readiness
                  </span>
                </div>
                <span className="text-xs font-mono font-bold text-[#0D9488]">
                  76 / 100
                </span>
              </div>

              {/* 3 Metric breakdown rows */}
              <div className="space-y-2.5 pt-1">
                <div className="flex items-center justify-between text-xs font-ui">
                  <span className="text-[#7E778B]">Technical depth</span>
                  <span className="font-bold text-navy-900 font-mono">84</span>
                </div>
                <div className="w-full h-1 bg-[#FFFFFF] rounded-full overflow-hidden">
                  <div className="h-full bg-[#10B981] rounded-full w-[84%]" />
                </div>

                <div className="flex items-center justify-between text-xs font-ui pt-1">
                  <span className="text-[#7E778B]">Behavioral leadership</span>
                  <span className="font-bold text-navy-900 font-mono">71</span>
                </div>
                <div className="w-full h-1 bg-[#FFFFFF] rounded-full overflow-hidden">
                  <div className="h-full bg-[#0D9488] rounded-full w-[71%]" />
                </div>

                <div className="flex items-center justify-between text-xs font-ui pt-1">
                  <span className="text-[#7E778B]">System design</span>
                  <span className="font-bold text-[#0D9488] font-mono">64</span>
                </div>
                <div className="w-full h-1 bg-[#FFFFFF] rounded-full overflow-hidden">
                  <div className="h-full bg-[#0D9488] rounded-full w-[64%]" />
                </div>
              </div>

              <div className="text-xs font-body text-[#7E778B] pt-1">
                Your primary preparation focus:{" "}
                <strong className="text-navy-900 font-ui font-semibold">
                  System Design Architecture Defense
                </strong>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/interview"
                className="inline-flex items-center gap-1.5 text-xs font-ui font-semibold text-[#17143F] hover:text-[#575163] hover:underline no-underline"
              >
                <span>Enter Interview Arena</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </section>

        {/* ----------------------------------------------------------
            8. SKILL INTELLIGENCE (SKILLS THAT MATTER NEXT)
           ---------------------------------------------------------- */}
        <section className="space-y-4 text-left">
          <div className="flex items-baseline justify-between">
            <h2 className="text-base sm:text-lg font-ui font-bold text-navy-900 m-0 tracking-tight">
              Skills that matter next
            </h2>
            <span className="text-xs font-ui text-[#7E778B]">
              Based on active market hiring criteria
            </span>
          </div>

          <div className="divide-y divide-[#E7E3F5] rounded-[14px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs p-2 sm:p-3">
            {[
              {
                name: "AWS Container Orchestration",
                priority: "High priority",
                reason: "Could improve your target role job compatibility by +12%.",
                pClass: "bg-[#E8DFF0] text-[#5B3FD9] border border-[#E6E1EC]",
              },
              {
                name: "Distributed Consensus & Raft",
                priority: "High priority",
                reason: "Required in 80% of senior infrastructure requisitions.",
                pClass: "bg-[#E8DFF0] text-[#5B3FD9] border border-[#E6E1EC]",
              },
              {
                name: "System Design Trade-Offs",
                priority: "High priority",
                reason: "Key differentiator in final round technical interviews.",
                pClass: "bg-[#E8DFF0] text-[#5B3FD9] border border-[#E6E1EC]",
              },
              {
                name: "Docker Containerization",
                priority: "Medium priority",
                reason: "Baseline deployment standard across enterprise candidate pool.",
                pClass: "bg-[#FFFFFF] text-[#7E778B] border border-[#E6E1EC]",
              },
            ].map((skill, si) => (
              <div
                key={si}
                className="py-3 px-3 sm:px-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 hover:bg-[#FFFFFF] transition-colors rounded-lg"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-ui font-bold text-navy-900">
                      {skill.name}
                    </span>
                    <span className={`text-[10px] font-ui font-semibold px-2 py-0.5 rounded-full ${skill.pClass}`}>
                      {skill.priority}
                    </span>
                  </div>
                  <p className="text-xs font-body text-[#7E778B] m-0 mt-0.5 leading-normal">
                    {skill.reason}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleAskCopilot(`How can I quickly learn and demonstrate ${skill.name} on my resume?`)
                  }
                  className="inline-flex items-center gap-1 text-xs font-ui font-semibold text-[#17143F] hover:text-[#575163] transition-colors cursor-pointer bg-transparent border-none p-0 shrink-0"
                >
                  <span>Learn skill</span>
                  <ArrowRight size={12} />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* ----------------------------------------------------------
            9. INLINE ASK Hirevix. AI ENTRY
           ---------------------------------------------------------- */}
        <section className="p-6 sm:p-7 rounded-[14px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-4 text-left">
          <div className="space-y-1">
            <div className="text-xs font-ui font-semibold text-[#17143F] uppercase tracking-wider">
              Helix Intelligence
            </div>
            <h3 className="text-base sm:text-lg font-ui font-bold text-navy-900 m-0">
              What should I improve next?
            </h3>
          </div>

          <form onSubmit={handleAiAssistantSubmit} className="relative">
            <input
              type="text"
              value={aiAssistantInput}
              onChange={(e) => setAiAssistantInput(e.target.value)}
              placeholder="Ask anything about your career trajectory, interview prep, or resume gaps..."
              className="w-full px-4 py-3 pr-12 rounded-[8px] bg-[#FFFFFF] border border-[#E6E1EC] text-xs sm:text-sm font-body text-navy-900 placeholder:text-[#7E778B] hover:border-[#D8CEC7] focus:outline-none focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/20/20 transition"
            />
            <button
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-[6px] bg-[#5F4A8B] hover:bg-[#28252D] active:scale-[0.98] text-white transition cursor-pointer border-none shadow-xs"
              title="Send to Helix AI"
            >
              <Send size={13} />
            </button>
          </form>

          {/* Suggested Prompts */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-[11px] font-ui text-[#7E778B]">Suggested:</span>
            {[
              "Improve my ATS score",
              "Find jobs matching my skills",
              "What should I learn next?",
              "Practice system design interview",
            ].map((chip, ci) => (
              <button
                key={ci}
                type="button"
                onClick={() => handleAskCopilot(chip)}
                className="px-2.5 py-1 rounded-[6px] bg-[#FFFFFF] border border-[#E6E1EC] hover:bg-navy-50 hover:text-[#5F4A8B] hover:border-[#5F4A8B]/30 text-[11px] font-ui font-medium text-[#7E778B] transition-colors cursor-pointer"
              >
                {chip}
              </button>
            ))}
          </div>
        </section>
      </main>

      {/* Global Command Palette & Copilot Drawer */}
      <GlobalCommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onOpenHelix={() => setCopilotOpen(true)}
      />

      <HelixAICopilotDrawer
        isOpen={copilotOpen}
        onClose={() => setCopilotOpen(false)}
        initialPrompt={copilotPrompt}
      />

      {/* Global Footer (Deep Burgundy #28252D Brand Footer) */}
      <GlobalFooter showPreFooter={false} />
    </div>
  );
}
