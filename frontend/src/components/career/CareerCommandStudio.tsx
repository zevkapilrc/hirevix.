"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  Compass,
  Route,
  Target,
  BrainCircuit,
  ShieldCheck,
  Award,
  Flame,
  ArrowRight,
  CheckCircle2,
  Clock,
  Check,
  AlertCircle,
  TrendingUp,
  Sparkles,
  RefreshCw,
  GitCompare,
  Lock,
  Unlock,
  Copy,
  ChevronDown,
  ChevronUp,
  Briefcase,
  Search,
  SlidersHorizontal,
  BarChart3,
  ExternalLink,
  Layers,
  GraduationCap,
} from "lucide-react";
import { CareerHubNav } from "@/src/components/career/CareerHubNav";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";
import { EcosystemConnectStrip } from "@/src/components/shared/EcosystemConnectStrip";
import { CareerOSModulesPanel } from "@/src/components/career/CareerOSModulesPanel";
import { RoleCompareModal } from "@/src/components/career/RoleCompareModal";
import { useCareerOSStore } from "@/src/store/useCareerOSStore";
import {
  CAREER_ROLES_CATALOG,
  type CareerRoleItem,
} from "@/src/components/career/CareerWorkspaceHub";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { useResume } from "@/src/context/ResumeContext";
import {
  careerIntelligenceService,
  type CareerMissionItem,
  type CareerTwinData,
} from "@/src/lib/services/careerIntelligenceService";
import { notifySuccess } from "@/src/components/shared/UiverseStatusToast";
import {
  ScoreIndicator,
  ProgressIndicator,
} from "@/src/components/visualizations";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL ||
  (process.env.NODE_ENV === "production" ? "" : "http://localhost:8000");

interface MarketSignalItem {
  trend: string;
  indicator: string;
  relevance: string;
}

interface RadarSnapshot {
  marketSignals: MarketSignalItem[];
  emergingSkills: string[];
  recommendation: string;
}

interface ReadinessDimension {
  id: string;
  label: string;
  score: number;
  weight: number;
  description: string;
}

const DEFAULT_READINESS_DIMENSIONS: ReadinessDimension[] = [
  {
    id: "skill_coverage",
    label: "Technical Skill Coverage",
    score: 0,
    weight: 0.3,
    description: "Overlap between confirmed/resume skills and target role core requirements.",
  },
  {
    id: "skill_depth",
    label: "Proficiency & Depth",
    score: 0,
    weight: 0.2,
    description: "Assessed depth via roadmap milestones, learning modules, and evaluations.",
  },
  {
    id: "project_evidence",
    label: "Practical Project Evidence",
    score: 0,
    weight: 0.2,
    description: "Verified repositories and deployed artifacts in your Skill Passport.",
  },
  {
    id: "relevant_experience",
    label: "Experience & Execution",
    score: 0,
    weight: 0.15,
    description: "Relevant engineering roles, internships, and production deliveries.",
  },
  {
    id: "education_certifications",
    label: "Education & Credentials",
    score: 0,
    weight: 0.1,
    description: "Degree foundation and domain certifications.",
  },
  {
    id: "interview_readiness",
    label: "Interview Readiness",
    score: 0,
    weight: 0.05,
    description: "Measured performance across completed Hirevix interview sessions.",
  },
];

function extractCandidateSkills(
  profile: ReturnType<typeof useCareerProfileStore.getState>["profile"],
  resumeData: ReturnType<typeof useResume>["resumeData"]
): string[] {
  const pool = new Set<string>();

  if (Array.isArray(profile?.skills)) {
    profile.skills.forEach((s) => s && pool.add(String(s).trim()));
  }
  if (Array.isArray(profile?.technicalSkills)) {
    profile.technicalSkills.forEach((s) => s?.name && pool.add(s.name.trim()));
  }
  if (Array.isArray(profile?.detailedSkills)) {
    profile.detailedSkills.forEach((s) => s?.name && pool.add(s.name.trim()));
  }
  if (Array.isArray(resumeData?.skills_detected)) {
    resumeData.skills_detected.forEach((s) => s && pool.add(String(s).trim()));
  }
  if (Array.isArray(resumeData?.skills)) {
    resumeData.skills.forEach((s: any) => {
      const label = typeof s === "string" ? s : s?.name;
      if (label) pool.add(String(label).trim());
    });
  } else if (typeof resumeData?.skills === "string" && resumeData.skills.trim()) {
    resumeData.skills
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .forEach((s) => pool.add(s));
  }

  if (typeof window !== "undefined" && pool.size === 0) {
    try {
      const stored = localStorage.getItem("hirevix_analyzed_resume_data");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed.skills)) {
          parsed.skills.forEach((s: any) => {
            const label = typeof s === "string" ? s : s?.name;
            if (label) pool.add(String(label).trim());
          });
        }
      }
    } catch {
      // ignore invalid JSON
    }
  }

  return Array.from(pool);
}

function skillsMatch(candidateSkills: string[], requiredSkill: string): boolean {
  const req = requiredSkill.toLowerCase();
  return candidateSkills.some((cs) => {
    const c = cs.toLowerCase();
    return c === req || c.includes(req) || req.includes(c);
  });
}

export function CareerCommandStudio({
  embedded = false,
  onSwitchTab,
}: {
  embedded?: boolean;
  onSwitchTab?: (
    tab: "overview" | "explorer" | "roadmap" | "skill-gap" | "twin" | "missions" | "passport"
  ) => void;
} = {}) {
  const profile = useCareerProfileStore((s) => s.profile);
  const setActiveTargetRole = useCareerProfileStore((s) => s.setActiveTargetRole);
  const { resumeData } = useResume();

  const careerOSContext = useCareerOSStore((s) => s.context);
  const refreshCareerOS = useCareerOSStore((s) => s.refreshContext);

  useEffect(() => {
    refreshCareerOS();
  }, [refreshCareerOS]);

  // Resolve initial target role from CareerOS, Master Profile, or store
  const [activeRole, setActiveRole] = useState<CareerRoleItem>(() => {
    const desired =
      careerOSContext?.identity?.target_role ||
      profile?.targetRoles?.[0] ||
      profile?.targetRole ||
      "AI Systems Engineer";
    const match = CAREER_ROLES_CATALOG.find(
      (r) => r.title.toLowerCase() === desired.toLowerCase()
    );
    return match || CAREER_ROLES_CATALOG[0];
  });

  // Sync persisted target role on mount
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const stored = localStorage.getItem("hirevix_active_target_role");
      if (stored) {
        const match = CAREER_ROLES_CATALOG.find(
          (r) => r.title.toLowerCase() === stored.toLowerCase()
        );
        if (match) setActiveRole(match);
      }
    } catch {
      // ignore storage error
    }
  }, []);

  // Candidate display identity (strictly derived, never hardcoded placeholder)
  const candidateName = useMemo(() => {
    const raw =
      profile?.personalInfo?.name?.trim() ||
      profile?.preferredName?.trim() ||
      resumeData?.name?.trim() ||
      "";
    if (!raw || raw.toLowerCase() === "candidate") return "Your Career Profile";
    return raw;
  }, [profile, resumeData]);

  const candidateSkills = useMemo(
    () => extractCandidateSkills(profile, resumeData),
    [profile, resumeData]
  );

  // Studio controls & interactive state
  const [currency, setCurrency] = useState<"INR" | "USD">("INR");
  const [weeklyHours, setWeeklyHours] = useState<number>(12);
  const [expandedStageId, setExpandedStageId] = useState<string>(
    activeRole.roadmapStages[0]?.id || ""
  );
  const [completedMilestones, setCompletedMilestones] = useState<
    Record<string, boolean>
  >({});
  const [simulatedSkills, setSimulatedSkills] = useState<Record<string, boolean>>({});
  const [skillFilter, setSkillFilter] = useState<"all" | "matched" | "gaps">("all");
  const [roleSearch, setRoleSearch] = useState("");
  const [roleCategoryFilter, setRoleCategoryFilter] = useState<string>("all");
  const [showCompareModal, setShowCompareModal] = useState(false);

  // Live backend enrichment state (non-blocking)
  const [radarData, setRadarData] = useState<RadarSnapshot | null>(null);
  const [radarLoading, setRadarLoading] = useState(false);
  const [twinData, setTwinData] = useState<CareerTwinData | null>(null);
  const [missions, setMissions] = useState<CareerMissionItem[]>([]);
  const [isPassportPublic, setIsPassportPublic] = useState(true);
  const [passportSlug, setPassportSlug] = useState<string>(() => {
    const slugBase = (profile?.personalInfo?.name || profile?.preferredName || "hirevix-candidate")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    return slugBase || "hirevix-candidate";
  });
  const [copiedPassport, setCopiedPassport] = useState(false);

  // Load persisted roadmap milestones
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const saved = localStorage.getItem("hirevix_career_roadmap_milestones");
      if (saved) {
        setCompletedMilestones(JSON.parse(saved));
      } else {
        setCompletedMilestones({});
      }
    } catch {
      // ignore
    }
  }, []);

  // Reset stage accordion and simulations when activeRole changes
  useEffect(() => {
    setExpandedStageId(activeRole.roadmapStages[0]?.id || "");
    setSimulatedSkills({});
  }, [activeRole]);

  // Fetch Market Radar signals for activeRole
  useEffect(() => {
    let cancelled = false;
    async function loadRadar() {
      setRadarLoading(true);
      try {
        const res = await fetch(`${API_BASE}/api/v1/career/radar`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            academic_domain: activeRole.category,
            target_role: activeRole.title,
            verified_skills: candidateSkills.slice(0, 8),
          }),
        });
        if (res.ok) {
          const json = await res.json();
          if (!cancelled && json.success) {
            setRadarData({
              marketSignals: json.marketSignals || [],
              emergingSkills: json.emergingSkills || [],
              recommendation: json.recommendation || "",
            });
          }
        }
      } catch {
        // Fallback populated cleanly below via memo
      } finally {
        if (!cancelled) setRadarLoading(false);
      }
    }
    loadRadar();
    return () => {
      cancelled = true;
    };
  }, [activeRole.title, activeRole.category, candidateSkills]);

  // Fetch authenticated Career Twin, Passport, & Missions when token exists
  useEffect(() => {
    let cancelled = false;
    async function loadAuthenticatedIntelligence() {
      try {
        const [twinRes, missionsRes, passportRes] = await Promise.allSettled([
          careerIntelligenceService.getTwin(activeRole.title),
          careerIntelligenceService.getMissions(activeRole.title),
          careerIntelligenceService.getPassport(),
        ]);
        if (cancelled) return;
        if (twinRes.status === "fulfilled") setTwinData(twinRes.value);
        if (missionsRes.status === "fulfilled" && Array.isArray(missionsRes.value)) {
          setMissions(missionsRes.value);
        }
        if (passportRes.status === "fulfilled" && passportRes.value?.config) {
          setIsPassportPublic(Boolean(passportRes.value.config.is_public));
          if (passportRes.value.config.share_slug) {
            setPassportSlug(passportRes.value.config.share_slug);
          }
        }
      } catch {
        // Graceful guest mode
      }
    }
    loadAuthenticatedIntelligence();
    return () => {
      cancelled = true;
    };
  }, [activeRole.title]);

  const handleSelectRole = (role: CareerRoleItem) => {
    setActiveRole(role);
    setActiveTargetRole(role.title);
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("hirevix_active_target_role", role.title);
      } catch {
        // ignore
      }
    }
    useCareerOSStore.getState().logActivity({
      event_type: "career_goal_changed",
      source_page: "career",
      entity_type: "target_role",
      entity_id: role.id,
      title: `Set primary career target: ${role.title}`,
      summary: `Synchronized target role across Career, Jobs, Interview, and Learning`,
    });
    notifySuccess(`Target calibrated to ${role.title}`, "Career Target Updated");
  };

  const toggleMilestone = (milestoneId: string) => {
    setCompletedMilestones((prev) => {
      const nextDone = !prev[milestoneId];
      const updated = { ...prev, [milestoneId]: nextDone };
      if (typeof window !== "undefined") {
        try {
          localStorage.setItem(
            "hirevix_career_roadmap_milestones",
            JSON.stringify(updated)
          );
        } catch {
          // ignore
        }
      }
      if (nextDone) {
        useCareerOSStore.getState().logActivity({
          event_type: "milestone_completed",
          source_page: "career",
          entity_type: "milestone",
          entity_id: milestoneId,
          title: `Completed roadmap milestone: ${milestoneId}`,
          summary: `Target track: ${activeRole.title}`,
        });
        notifySuccess("Milestone verified in your Career Roadmap", "Progress Saved");
      }
      return updated;
    });
  };

  // Competency matrix + interactive What-If simulation calculation
  const competencyAnalysis = useMemo(() => {
    const core = activeRole.requiredTechnicalSkills;
    const rows = core.map((skill, idx) => {
      const baseMatched = skillsMatch(candidateSkills, skill);
      const isSimulated = Boolean(simulatedSkills[skill]);
      const isEffectiveMatch = baseMatched || isSimulated;
      const tier: "verified" | "simulated" | "gap" = baseMatched
        ? "verified"
        : isSimulated
        ? "simulated"
        : "gap";
      return {
        skill,
        baseMatched,
        isSimulated,
        isEffectiveMatch,
        tier,
        priority: idx < 3 ? "Critical" : idx < 6 ? "High" : "Recommended",
      };
    });

    const baseMatchedCount = rows.filter((r) => r.baseMatched).length;
    const effectiveMatchedCount = rows.filter((r) => r.isEffectiveMatch).length;
    const simulatedCount = rows.filter((r) => !r.baseMatched && r.isSimulated).length;

    const baseCoveragePct = Math.round(
      (baseMatchedCount / Math.max(1, rows.length)) * 100
    );
    const effectiveCoveragePct = Math.round(
      (effectiveMatchedCount / Math.max(1, rows.length)) * 100
    );

    const filteredRows = rows.filter((r) => {
      if (skillFilter === "matched") return r.isEffectiveMatch;
      if (skillFilter === "gaps") return !r.isEffectiveMatch;
      return true;
    });

    return {
      rows,
      filteredRows,
      totalCount: rows.length,
      baseMatchedCount,
      effectiveMatchedCount,
      simulatedCount,
      baseCoveragePct,
      effectiveCoveragePct,
    };
  }, [activeRole, candidateSkills, simulatedSkills, skillFilter]);

  // Roadmap completion stats
  const roadmapMetrics = useMemo(() => {
    const stages = activeRole.roadmapStages;
    const allMilestones = stages.flatMap((s) => s.milestones);
    const completedCount = allMilestones.filter((m) => !!completedMilestones[m.id]).length;
    const totalCount = allMilestones.length;
    const progressPct =
      totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

    // 14 hours estimated per remaining milestone
    const remainingMilestones = Math.max(0, totalCount - completedCount);
    const totalRemainingHours = remainingMilestones * 14;
    const estimatedWeeks = Math.max(
      1,
      Math.ceil(totalRemainingHours / Math.max(4, weeklyHours))
    );

    return {
      completedCount,
      totalCount,
      progressPct,
      totalRemainingHours,
      estimatedWeeks,
    };
  }, [activeRole, completedMilestones, weeklyHours]);

  // 6-Dimensional Readiness calculation (strictly derived from real user evidence; zero fake baselines)
  const readinessBreakdown = useMemo(() => {
    const expCount = careerOSContext?.experience_count ?? (profile?.experience?.length || 0);
    const projCount = careerOSContext?.project_count ?? (profile?.projects?.length || 0);
    const eduCount = careerOSContext?.education_count ?? (profile?.education?.length || 0);

    const expScore =
      profile?.readinessBreakdown?.experience ??
      Math.min(100, expCount * 28);
    const projectScore =
      profile?.readinessBreakdown?.projects ??
      Math.min(100, projCount * 30);
    const eduScore =
      profile?.readinessBreakdown?.education ??
      (eduCount > 0 ? Math.min(100, 60 + eduCount * 20) : 0);
    const interviewScore =
      careerOSContext?.interview_summary?.completed_sessions
        ? Math.round(careerOSContext.interview_summary.average_score || 0)
        : profile?.interviewPrep?.readinessScore ??
          profile?.readinessBreakdown?.communication ??
          0;

    const baseCoverage = competencyAnalysis.baseCoveragePct;
    const effectiveCoverage = competencyAnalysis.effectiveCoveragePct;
    const depthScore = Math.min(
      100,
      Math.round(effectiveCoverage * 0.6 + roadmapMetrics.progressPct * 0.4)
    );
    const baseDepthScore = Math.min(
      100,
      Math.round(baseCoverage * 0.6 + roadmapMetrics.progressPct * 0.4)
    );

    const dimensions: ReadinessDimension[] = [
      {
        ...DEFAULT_READINESS_DIMENSIONS[0],
        score: effectiveCoverage,
      },
      {
        ...DEFAULT_READINESS_DIMENSIONS[1],
        score: depthScore,
      },
      {
        ...DEFAULT_READINESS_DIMENSIONS[2],
        score: Math.min(100, projectScore + competencyAnalysis.simulatedCount * 3),
      },
      {
        ...DEFAULT_READINESS_DIMENSIONS[3],
        score: expScore,
      },
      {
        ...DEFAULT_READINESS_DIMENSIONS[4],
        score: eduScore,
      },
      {
        ...DEFAULT_READINESS_DIMENSIONS[5],
        score: interviewScore,
      },
    ];

    const baseScore = Math.round(
      baseCoverage * 0.3 +
        baseDepthScore * 0.2 +
        projectScore * 0.2 +
        expScore * 0.15 +
        eduScore * 0.1 +
        interviewScore * 0.05
    );

    const projectedScore = Math.round(
      dimensions.reduce((acc, d) => acc + d.score * d.weight, 0)
    );

    const authoritativelyPersisted =
      careerOSContext && competencyAnalysis.simulatedCount === 0
        ? Math.round(careerOSContext.readiness.composite_score)
        : twinData?.overall_readiness
        ? Math.round(twinData.overall_readiness)
        : baseScore;

    return {
      dimensions,
      baseScore: authoritativelyPersisted,
      projectedScore:
        competencyAnalysis.simulatedCount > 0 ? projectedScore : authoritativelyPersisted,
      simulationGain:
        competencyAnalysis.simulatedCount > 0
          ? Math.max(0, projectedScore - authoritativelyPersisted)
          : 0,
    };
  }, [competencyAnalysis, roadmapMetrics, profile, twinData, careerOSContext]);

  // Role Explorer quick filter
  const categories = useMemo(
    () => ["all", ...Array.from(new Set(CAREER_ROLES_CATALOG.map((r) => r.category)))],
    []
  );

  const explorerPreviewRoles = useMemo(() => {
    const q = roleSearch.trim().toLowerCase();
    return CAREER_ROLES_CATALOG.filter((r) => {
      const catOk = roleCategoryFilter === "all" || r.category === roleCategoryFilter;
      const queryOk =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q) ||
        r.requiredTechnicalSkills.some((s) => s.toLowerCase().includes(q));
      return catOk && queryOk;
    }).slice(0, 6);
  }, [roleSearch, roleCategoryFilter]);

  const effectiveRadar: RadarSnapshot = useMemo(() => {
    if (radarData && radarData.marketSignals.length > 0) return radarData;
    const missingTop = activeRole.requiredTechnicalSkills
      .filter((s) => !skillsMatch(candidateSkills, s))
      .slice(0, 3);
    return {
      emergingSkills:
        missingTop.length > 0
          ? missingTop
          : activeRole.requiredTechnicalSkills.slice(0, 3),
      marketSignals: [
        {
          trend: "Role Focus",
          indicator: `Calibrated skill alignment against core ${activeRole.title} competencies.`,
          relevance: "Direct Trajectory",
        },
        {
          trend: "Priority Skill",
          indicator: `${missingTop[0] || activeRole.requiredTechnicalSkills[0]} is a high-leverage capability for ${activeRole.title} roles.`,
          relevance: "High-Leverage Skill",
        },
        {
          trend: "Portfolio Proof",
          indicator: "Supporting claims with deployed repositories or Skill Passport evidence strengthens verification.",
          relevance: "Passport Advantage",
        },
      ],
      recommendation: `Prioritize verifiable project proof in ${
        missingTop[0] || activeRole.requiredTechnicalSkills[0]
      } to strengthen your ${activeRole.title} readiness.`,
    };
  }, [radarData, activeRole, candidateSkills]);

  // Fallback missions grounded to current target gaps when user isn't signed in yet
  const displayedMissions = useMemo(() => {
    if (missions.length > 0) return missions.slice(0, 3);
    const gapSkills = competencyAnalysis.rows
      .filter((r) => !r.baseMatched)
      .slice(0, 2);
    const primaryGap = gapSkills[0]?.skill || activeRole.requiredTechnicalSkills[0];
    const secondaryGap = gapSkills[1]?.skill || activeRole.requiredTechnicalSkills[1];
    const capstone = activeRole.roadmapStages[0]?.capstoneProject;
    return [
      {
        id: -1,
        target_role: activeRole.title,
        competency: primaryGap,
        title: `Build & Benchmark ${primaryGap} Lab`,
        description:
          capstone?.description ||
          `Ship a documented mini-project proving production mastery in ${primaryGap}.`,
        reason: `Closes a critical competency gap for ${activeRole.title}.`,
        gap_type: "skill_gap",
        priority: "high" as const,
        estimated_hours: 4,
        status: "recommended" as const,
        completion_criteria:
          capstone?.deliverable || "Submit a reproducible GitHub repository.",
        completion_type: "evidence_submission",
        internal_route: "/career/missions",
        linked_resource_url: null,
        user_notes: null,
        created_at: null,
        completed_at: null,
      },
      {
        id: -2,
        target_role: activeRole.title,
        competency: secondaryGap,
        title: `Verify ${secondaryGap} Architecture`,
        description: `Complete the practical assessment and attach repository evidence in your Skill Passport.`,
        reason: `Upgrades ${secondaryGap} from self-declared to verified proof.`,
        gap_type: "evidence_gap",
        priority: "medium" as const,
        estimated_hours: 3,
        status: "in_progress" as const,
        completion_criteria: "Attach live URL or test benchmark in Skill Passport.",
        completion_type: "evidence_submission",
        internal_route: "/career/skill-passport",
        linked_resource_url: null,
        user_notes: null,
        created_at: null,
        completed_at: null,
      },
      {
        id: -3,
        target_role: activeRole.title,
        competency: "System Design & Articulation",
        title: `Defend ${activeRole.title} Mock Loop`,
        description: `Run a realistic 1-on-1 HR & engineering interview tailored to ${activeRole.title}.`,
        reason: "Boosts Interview Readiness weight and communication score.",
        gap_type: "interview_readiness",
        priority: "medium" as const,
        estimated_hours: 1.5,
        status: "recommended" as const,
        completion_criteria: "Score 75%+ in Interview Simulator rubric.",
        completion_type: "interview_drill",
        internal_route: "/interview",
        linked_resource_url: null,
        user_notes: null,
        created_at: null,
        completed_at: null,
      },
    ];
  }, [missions, competencyAnalysis.rows, activeRole]);

  const handleCopyPassportLink = () => {
    if (typeof window === "undefined") return;
    const url = `${window.location.origin}/passport/${passportSlug}`;
    navigator.clipboard?.writeText(url);
    setCopiedPassport(true);
    notifySuccess("Public Proof-of-Skill URL copied to clipboard", "Link Copied");
    setTimeout(() => setCopiedPassport(false), 2500);
  };

  if (embedded) {
    return (
      <div
        className="space-y-3 text-left max-w-7xl mx-auto"
        data-testid="career-command-hub-bento"
      >
        {/* ── BAND A: EXECUTIVE COMMAND HEADER + LIVE CALIBRATOR ── */}
        <section
          data-testid="career-platform-hero"
          aria-label="Career Command Hub Header"
          className="relative isolate overflow-hidden rounded-3xl bg-white border border-[#E6E1EC] p-6 sm:p-8 shadow-[0_14px_40px_-18px_rgba(109,68,184,0.18)]"
        >
          <HomeHeroBackdrop />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#6D44B8] via-[#8561C9] to-[#34D399] z-10"
          />

          <div className="relative z-10 space-y-5">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="min-w-0 space-y-2.5">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EEE8FA] border border-[#D4C6EE] text-[#5B34A3] type-tech-label text-[10.5px] uppercase tracking-[0.1em]">
                    <Sparkles size={11} className="text-[#6D44B8]" />
                    <span>Career Command Hub · {CAREER_ROLES_CATALOG.length} Tracks</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#ECF5F0] border border-[#CBE3D6] text-[11px] font-medium text-[#1E5E41]">
                    <ShieldCheck size={12} className="text-[#287A55]" />
                    <span>{candidateSkills.length} Profile Skills Synced</span>
                  </span>
                </div>

                <h1 className="type-page-heading text-2xl sm:text-3xl lg:text-[34px] text-[#28252D] tracking-[-0.025em] leading-[1.12] m-0">
                  Architect your next{" "}
                  <span className="text-[#6D44B8]">career move.</span>
                </h1>
              </div>

              <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
                <div className="flex-1 sm:flex-initial min-w-[210px] sm:min-w-[250px]">
                  <label htmlFor="career-target-role-select" className="sr-only">
                    Active Target Role
                  </label>
                  <select
                    id="career-target-role-select"
                    value={activeRole.id}
                    onChange={(e) => {
                      const next = CAREER_ROLES_CATALOG.find((r) => r.id === e.target.value);
                      if (next) handleSelectRole(next);
                    }}
                    className="w-full h-10 px-3.5 rounded-xl border border-[#D8D1E3] hover:border-[#A896C9] bg-white text-xs font-semibold text-[#28252D] focus:outline-none focus:border-[#6D44B8] focus:ring-4 focus:ring-[#6D44B8]/12 cursor-pointer transition-all shadow-[0_1px_2px_rgba(40,37,45,0.04)]"
                  >
                    {CAREER_ROLES_CATALOG.map((role) => (
                      <option key={role.id} value={role.id}>
                        {role.title} · {role.level.split("(")[0].trim()}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  onClick={() => setCurrency((c) => (c === "INR" ? "USD" : "INR"))}
                  className="type-button h-10 px-3 rounded-xl border border-[#D8D1E3] bg-white hover:border-[#6D44B8] hover:text-[#6D44B8] text-xs text-[#28252D] cursor-pointer transition-all whitespace-nowrap"
                >
                  {currency === "INR" ? "₹ INR" : "$ USD"}
                </button>

                <button
                  type="button"
                  onClick={() => setShowCompareModal(true)}
                  className="type-button h-10 inline-flex items-center gap-1.5 px-3.5 rounded-xl border border-[#D4C6EE] bg-[#EEE8FA] hover:bg-[#6D44B8] text-[#5B34A3] hover:text-white text-xs cursor-pointer transition-all whitespace-nowrap"
                >
                  <GitCompare size={14} />
                  <span className="hidden sm:inline">Compare</span>
                </button>

                {onSwitchTab && (
                  <button
                    type="button"
                    onClick={() => onSwitchTab("roadmap")}
                    className="type-button h-10 inline-flex items-center gap-1.5 px-4 rounded-xl bg-[#6D44B8] hover:bg-[#5B34A3] text-white text-xs cursor-pointer transition-all whitespace-nowrap shadow-[0_8px_20px_-8px_rgba(109,68,184,0.6)]"
                  >
                    <Route size={14} />
                    <span>Roadmap</span>
                    <ArrowRight size={14} />
                  </button>
                )}
              </div>
            </div>

            {/* Clean Quick Role Switcher Row */}
            <div className="flex items-center gap-2 overflow-x-auto pt-3 border-t border-[#F0ECF5] scrollbar-none">
              <span className="type-tech-label text-[10px] uppercase tracking-wider text-[#7E778B] shrink-0 mr-1">
                Quick switch:
              </span>
              {CAREER_ROLES_CATALOG.slice(0, 6).map((r) => {
                const isCurrent = r.id === activeRole.id;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => handleSelectRole(r)}
                    className={`px-3 py-1 rounded-full text-xs border transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                      isCurrent
                        ? "bg-[#6D44B8] text-white border-[#6D44B8] font-semibold shadow-xs"
                        : "bg-[#FAF9F7] text-[#575163] border-[#E6E1EC] hover:border-[#6D44B8]/45 hover:text-[#28252D]"
                    }`}
                  >
                    {r.title}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── BAND B: EXECUTIVE 4-KPI STRIP ── */}
        <section
          aria-label="Career Readiness Metrics"
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
        >
          <div className="rounded-2xl bg-white border border-[#E6E1EC] hover:border-[#6D44B8]/40 hover:shadow-sm transition-all px-5 py-4 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="type-tech-label text-[10px] uppercase tracking-wider text-[#7E778B]">
                Readiness Score
              </div>
              <div className="flex items-baseline gap-1.5 mt-1">
                <span className="type-dashboard-number text-2xl sm:text-[28px] text-[#28252D] tabular-nums leading-none">
                  {readinessBreakdown.projectedScore}%
                </span>
                {readinessBreakdown.simulationGain > 0 && (
                  <span className="type-tech-label text-[10.5px] text-[#287A55]">
                    +{readinessBreakdown.simulationGain}% sim
                  </span>
                )}
              </div>
            </div>
            <div className="w-10 h-10 rounded-xl bg-[#EEE8FA] border border-[#D4C6EE] text-[#6D44B8] flex items-center justify-center shrink-0">
              <BarChart3 size={18} />
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-[#E6E1EC] hover:border-[#6D44B8]/40 hover:shadow-sm transition-all px-5 py-4 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="type-tech-label text-[10px] uppercase tracking-wider text-[#7E778B]">
                Skill Overlap
              </div>
              <div className="flex items-baseline gap-1.5 mt-1">
                <span className="type-dashboard-number text-xl sm:text-2xl text-[#28252D] tabular-nums">
                  {competencyAnalysis.effectiveMatchedCount}/{competencyAnalysis.totalCount}
                </span>
                <span className="text-[11px] text-[#575163]">
                  ({competencyAnalysis.effectiveCoveragePct}%)
                </span>
              </div>
            </div>
            <div className="w-8 h-8 rounded-xl bg-[#ECF5F0] text-[#287A55] flex items-center justify-center shrink-0">
              <ShieldCheck size={15} />
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-[#E6E1EC] px-4 py-2.5 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="type-tech-label text-[10px] uppercase tracking-wider text-[#716A6D]">
                Est. Target Horizon
              </div>
              <div className="flex items-baseline gap-1.5 mt-0.5">
                <span className="type-dashboard-number text-xl sm:text-2xl text-[#28252D] tabular-nums">
                  {roadmapMetrics.estimatedWeeks}w
                </span>
                <span className="text-[11px] text-[#575163] truncate">
                  {weeklyHours}h/wk &bull; {roadmapMetrics.progressPct}% done
                </span>
              </div>
            </div>
            <div className="w-8 h-8 rounded-xl bg-[#FAF8F5] border border-[#E6E1EC] text-[#5F4A8B] flex items-center justify-center shrink-0">
              <Clock size={15} />
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-[#E6E1EC] px-4 py-2.5 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="type-tech-label text-[10px] uppercase tracking-wider text-[#716A6D]">
                Market Benchmark
              </div>
              <div className="type-dashboard-number text-sm sm:text-base text-[#28252D] truncate mt-0.5">
                {currency === "INR" ? activeRole.salaryRange : activeRole.usdSalaryRange}
              </div>
              <div className="text-[10.5px] text-[#575163] truncate">
                {activeRole.demandRating.split("•")[0].trim()}
              </div>
            </div>
            <div className="w-8 h-8 rounded-xl bg-[#FEF8D4] border border-[#EDE3AE] text-[#49376F] flex items-center justify-center shrink-0">
              <TrendingUp size={15} />
            </div>
          </div>
        </section>

        {/* ── BAND C: SINGLE-VIEWPORT 3-COLUMN EXECUTIVE BENTO ── */}
        <section
          aria-label="Career Command Bento Workspace"
          className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch"
        >
          {/* COLUMN 1 (4 cols): DIGITAL TWIN & READINESS BREAKDOWN */}
          <div className="lg:col-span-4 rounded-[20px] bg-[#241A38] text-white border border-[#49376F] p-4 shadow-[0_18px_40px_-18px_rgba(36,26,56,0.45)] flex flex-col justify-between gap-3">
            <div className="space-y-3">
              <div className="flex items-center justify-between pb-2.5 border-b border-white/12">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#5F4A8B] border border-[#FEF8D4]/30 text-[#FEF8D4] font-semibold text-sm flex items-center justify-center shrink-0">
                    {candidateName[0]?.toUpperCase() || "C"}
                  </div>
                  <div className="min-w-0">
                    <div className="type-section-heading text-sm text-white truncate">
                      {candidateName}
                    </div>
                    <div className="text-[11px] text-[#FEF8D4] flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FEF8D4] shrink-0" />
                      <span>Digital Twin &bull; {candidateSkills.length} Skills</span>
                    </div>
                  </div>
                </div>
                <span className="type-tech-label text-[10.5px] px-2 py-0.5 rounded-md bg-white/10 text-[#E8DFF0] border border-white/10 shrink-0">
                  {activeRole.level.split("(")[0].trim()}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-white/[0.06] border border-white/10 space-y-1">
                <div className="flex items-center justify-between text-[10px] type-tech-label uppercase tracking-wider text-[#CFC7DC]">
                  <span>Primary Target</span>
                  <span className="text-[#FEF8D4]">{activeRole.category}</span>
                </div>
                <div className="type-section-heading text-[15px] text-white truncate">
                  {activeRole.title}
                </div>
                <div className="flex items-center justify-between text-[11px] pt-0.5 text-[#CFC7DC]">
                  <span>Projected Composite Fit</span>
                  <span className="type-dashboard-number text-[#FEF8D4] tabular-nums">
                    {readinessBreakdown.projectedScore}%
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-white/15 overflow-hidden mt-1">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${readinessBreakdown.projectedScore}%`,
                      background: "linear-gradient(90deg, #7966A0 0%, #FEF8D4 100%)",
                    }}
                  />
                </div>
              </div>

              {/* 4 Compact Readiness Micro-Dimensions */}
              <div className="grid grid-cols-2 gap-1.5">
                {readinessBreakdown.dimensions.slice(0, 4).map((dim) => (
                  <div
                    key={dim.id}
                    className="px-2.5 py-2 rounded-xl bg-white/[0.04] border border-white/10"
                  >
                    <div className="text-[10px] text-[#CFC7DC] truncate">
                      {dim.label.replace("Technical ", "")}
                    </div>
                    <div className="type-dashboard-number text-xs text-white mt-0.5 tabular-nums">
                      {Math.round(dim.score)}%
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() => onSwitchTab?.("twin")}
                className="type-button h-9 rounded-xl bg-[#5F4A8B] hover:bg-[#7966A0] text-white text-xs inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <BrainCircuit size={14} />
                <span>Career Twin</span>
              </button>
              <button
                type="button"
                onClick={() => onSwitchTab?.("explorer")}
                className="type-button h-9 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-[#FEF8D4] text-xs inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Compass size={14} />
                <span>Role Explorer</span>
              </button>
            </div>
          </div>

          {/* COLUMN 2 (4 cols): INTERACTIVE SKILL MATRIX & WHAT-IF SIMULATOR */}
          <div className="lg:col-span-4 rounded-[20px] bg-white border border-[#E6E1EC] p-4 flex flex-col justify-between gap-2.5">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="type-tech-label text-[10px] uppercase tracking-wider text-[#5F4A8B]">
                    What-If Skill Simulator
                  </div>
                  <h2 className="type-section-heading text-[15px] text-[#28252D] m-0">
                    Core Competency Matrix
                  </h2>
                </div>
                {competencyAnalysis.simulatedCount > 0 ? (
                  <button
                    type="button"
                    onClick={() => setSimulatedSkills({})}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#FEF8D4] border border-[#EDE3AE] text-[#49376F] text-[10.5px] font-semibold cursor-pointer"
                  >
                    <RefreshCw size={10} />
                    <span>Reset</span>
                  </button>
                ) : (
                  <span className="type-tech-label text-[10.5px] px-2 py-0.5 rounded-md bg-[#FAF8F5] border border-[#E6E1EC] text-[#575163] tabular-nums">
                    {competencyAnalysis.effectiveMatchedCount}/{competencyAnalysis.totalCount}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                {(["all", "matched", "gaps"] as const).map((filterKey) => (
                  <button
                    key={filterKey}
                    type="button"
                    onClick={() => setSkillFilter(filterKey)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-medium capitalize cursor-pointer transition-colors ${
                      skillFilter === filterKey
                        ? "bg-[#5F4A8B] text-white"
                        : "bg-[#FAF8F5] text-[#575163] border border-[#E6E1EC] hover:text-[#28252D]"
                    }`}
                  >
                    {filterKey === "all"
                      ? `All (${competencyAnalysis.totalCount})`
                      : filterKey === "matched"
                      ? `Matched (${competencyAnalysis.effectiveMatchedCount})`
                      : `Gaps (${competencyAnalysis.totalCount - competencyAnalysis.effectiveMatchedCount})`}
                  </button>
                ))}
              </div>

              {/* Internally scrolled skill simulation list so the page never overflows */}
              <div className="max-h-[224px] overflow-y-auto pr-1 space-y-1.5">
                {competencyAnalysis.filteredRows.map((row) => (
                  <div
                    key={row.skill}
                    className={`px-2.5 py-2 rounded-xl border flex items-center justify-between gap-2 transition-colors ${
                      row.isSimulated
                        ? "bg-[#F3EEF8] border-[#5F4A8B]/40"
                        : "bg-[#FAF8F5]/75 border-[#E6E1EC]"
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      {row.baseMatched ? (
                        <span className="w-5 h-5 rounded-md bg-[#ECF5F0] text-[#287A55] flex items-center justify-center shrink-0">
                          <Check size={11} />
                        </span>
                      ) : row.isSimulated ? (
                        <span className="w-5 h-5 rounded-md bg-[#5F4A8B] text-white flex items-center justify-center shrink-0">
                          <Sparkles size={10} />
                        </span>
                      ) : (
                        <span className="w-5 h-5 rounded-md bg-[#FEF3C7] text-[#B77928] flex items-center justify-center shrink-0">
                          <AlertCircle size={11} />
                        </span>
                      )}
                      <span className="text-xs font-medium text-[#28252D] truncate">
                        {row.skill}
                      </span>
                    </div>

                    {row.baseMatched ? (
                      <span className="type-tech-label text-[10px] text-[#287A55] shrink-0">
                        Verified
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          setSimulatedSkills((prev) => ({
                            ...prev,
                            [row.skill]: !prev[row.skill],
                          }))
                        }
                        className={`px-2 py-0.5 rounded-md text-[10.5px] font-semibold cursor-pointer shrink-0 transition-colors ${
                          row.isSimulated
                            ? "bg-[#5F4A8B] text-white"
                            : "bg-white border border-[#D9CEE6] text-[#5F4A8B] hover:bg-[#F3EEF8]"
                        }`}
                      >
                        {row.isSimulated ? "Simulated" : "+ Simulate"}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 border-t border-[#F1ECEE] flex items-center justify-between gap-2">
              <span className="text-[11px] text-[#716A6D] truncate">
                {activeRole.requiredTechnicalSkills
                  .filter((s) => !skillsMatch(candidateSkills, s))
                  .slice(0, 1)[0]
                  ? `Top gap: ${
                      activeRole.requiredTechnicalSkills.filter(
                        (s) => !skillsMatch(candidateSkills, s)
                      )[0]
                    }`
                  : "All core requirements matched"}
              </span>
              <button
                type="button"
                onClick={() => onSwitchTab?.("skill-gap")}
                className="text-xs font-semibold text-[#5F4A8B] hover:text-[#49376F] inline-flex items-center gap-1 cursor-pointer shrink-0"
              >
                <span>Deep Analysis</span>
                <ArrowRight size={12} />
              </button>
            </div>
          </div>

          {/* COLUMN 3 (4 cols): PRIORITY MISSIONS & SKILL PASSPORT LAUNCHER */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            {/* Top: Priority Next Missions */}
            <div className="rounded-[20px] bg-white border border-[#E6E1EC] p-4 flex-1 flex flex-col justify-between gap-2.5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="type-tech-label text-[10px] uppercase tracking-wider text-[#5F4A8B]">
                    Adaptive Execution
                  </div>
                  <h2 className="type-section-heading text-[15px] text-[#28252D] m-0">
                    Priority High-Leverage Moves
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onSwitchTab?.("missions")}
                  className="text-[11px] font-semibold text-[#5F4A8B] hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>All ({displayedMissions.length})</span>
                  <ArrowRight size={11} />
                </button>
              </div>

              <div className="space-y-2">
                {displayedMissions.slice(0, 2).map((mission) => (
                  <button
                    key={mission.id}
                    type="button"
                    onClick={() => onSwitchTab?.("missions")}
                    className="w-full text-left p-2.5 rounded-xl bg-[#FAF8F5] hover:bg-[#F3EEF8]/60 border border-[#E6E1EC] hover:border-[#5F4A8B]/40 transition-colors flex items-start justify-between gap-2.5 cursor-pointer"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`type-tech-label text-[9.5px] uppercase px-1.5 py-0.5 rounded ${
                            mission.priority === "high"
                              ? "bg-[#FEF8D4] text-[#49376F] border border-[#EDE3AE]"
                              : "bg-white text-[#575163] border border-[#E6E1EC]"
                          }`}
                        >
                          {mission.priority}
                        </span>
                        <span className="text-[10.5px] text-[#716A6D] truncate">
                          {mission.competency}
                        </span>
                      </div>
                      <div className="text-xs font-semibold text-[#28252D] truncate">
                        {mission.title}
                      </div>
                    </div>
                    <span className="type-tech-label text-[10.5px] text-[#5F4A8B] shrink-0 pt-0.5">
                      ~{mission.estimated_hours}h
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Bottom: Verified Skill Passport + Direct Cross-Module Links */}
            <div className="rounded-[20px] bg-[#FAF8F5] border border-[#E6E1EC] p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 min-w-0">
                  <Award size={14} className="text-[#5F4A8B] shrink-0" />
                  <span className="type-section-heading text-xs text-[#28252D] truncate">
                    Skill Passport
                  </span>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setIsPassportPublic((v) => !v)}
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold border cursor-pointer ${
                      isPassportPublic
                        ? "bg-[#ECF5F0] text-[#287A55] border-[#CBE3D6]"
                        : "bg-white text-[#716A6D] border-[#E6E1EC]"
                    }`}
                  >
                    {isPassportPublic ? <Unlock size={10} /> : <Lock size={10} />}
                    <span>{isPassportPublic ? "Public" : "Private"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyPassportLink}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#5F4A8B] text-white text-[10px] font-semibold cursor-pointer"
                  >
                    {copiedPassport ? <Check size={10} /> : <Copy size={10} />}
                    <span>{copiedPassport ? "Copied" : "Copy"}</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => onSwitchTab?.("passport")}
                  className="px-2.5 py-2 rounded-xl bg-white border border-[#E6E1EC] hover:border-[#5F4A8B] flex items-center gap-1.5 text-[11.5px] font-medium text-[#28252D] cursor-pointer transition-colors"
                >
                  <Award size={13} className="text-[#5F4A8B] shrink-0" />
                  <span className="truncate">Open Passport</span>
                </button>
                <button
                  type="button"
                  onClick={() => onSwitchTab?.("roadmap")}
                  className="px-2.5 py-2 rounded-xl bg-white border border-[#E6E1EC] hover:border-[#5F4A8B] flex items-center gap-1.5 text-[11.5px] font-medium text-[#28252D] cursor-pointer transition-colors"
                >
                  <Route size={13} className="text-[#5F4A8B] shrink-0" />
                  <span className="truncate">Stage Roadmap</span>
                </button>
                <Link
                  href="/jobs"
                  className="px-2.5 py-2 rounded-xl bg-white border border-[#E6E1EC] hover:border-[#5F4A8B] flex items-center gap-1.5 text-[11.5px] font-medium text-[#28252D] no-underline transition-colors"
                >
                  <Briefcase size={13} className="text-[#5F4A8B] shrink-0" />
                  <span className="truncate">Matched Jobs</span>
                </Link>
                <Link
                  href="/interview"
                  className="px-2.5 py-2 rounded-xl bg-white border border-[#E6E1EC] hover:border-[#5F4A8B] flex items-center gap-1.5 text-[11.5px] font-medium text-[#28252D] no-underline transition-colors"
                >
                  <Target size={13} className="text-[#5F4A8B] shrink-0" />
                  <span className="truncate">Interview Prep</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Side-by-Side Comparison Modal */}
        <RoleCompareModal
          isOpen={showCompareModal}
          onClose={() => setShowCompareModal(false)}
          candidateSkills={candidateSkills}
          activeRoleId={activeRole.id}
          currency={currency}
          onSelectTargetRole={handleSelectRole}
        />
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-16 text-left max-w-7xl mx-auto">
      {/* ── 01. STUDIO BREADCRUMB & NAVIGATION RIBBON ── */}
      {!embedded && (
        <CareerHubNav
          activeTab="overview"
          targetRole={activeRole.title}
          readinessScore={readinessBreakdown.projectedScore}
        />
      )}

      {/* ── 02. EXPANDED CAREER HERO / CALIBRATOR & LIVE DIGITAL TWIN COMMAND CENTER ── */}
      <section className={embedded ? "relative isolate overflow-hidden rounded-[24px] bg-white border border-[#E6E1EC] p-5 sm:p-7 shadow-[0_8px_28px_-14px_rgba(95,74,139,0.14)]" : "relative isolate overflow-hidden rounded-[24px] bg-white border border-[#E6E1EC] p-5 sm:p-10 lg:p-12 shadow-[0_14px_40px_-16px_rgba(40,37,45,0.08)]"}>
        <HomeHeroBackdrop />
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-5">
            {!embedded ? (
              <>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FEF8D4]/75 border border-[#E6E1EC] text-[#5F4A8B] font-mono text-[11px] font-bold uppercase tracking-wider">
                  <Sparkles size={13} className="text-[#5F4A8B]" />
                  <span>Career Intelligence Studio · {CAREER_ROLES_CATALOG.length} Tracks</span>
                </div>

                <div className="space-y-3">
                  <h1 className="type-hero font-heading text-[32px] sm:text-[42px] lg:text-[48px] text-[#28252D] tracking-[-0.025em] leading-[1.06] m-0">
                    Architect Your Next{" "}
                    <span className="text-[#5F4A8B]">Career Move.</span>
                  </h1>
                  <p className="type-body text-sm sm:text-base text-[#575163] max-w-xl leading-relaxed m-0">
                    Select from {CAREER_ROLES_CATALOG.length} industry-calibrated target roles, quantify skill gaps against your resume, benchmark pay, and execute a verified roadmap.
                  </p>
                </div>
              </>
            ) : (
              <div className="space-y-1.5">
                <div className="type-tech-label font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#5F4A8B]">
                  Command Calibrator · {CAREER_ROLES_CATALOG.length} Role Tracks
                </div>
                <h2 className="type-section-heading font-heading text-xl sm:text-2xl font-semibold text-[#28252D] m-0">
                  Calibrate target role &amp; readiness metrics
                </h2>
              </div>
            )}

            {/* Target Role Calibrator Bar */}
            <div className="w-full max-w-2xl p-3.5 sm:p-4 rounded-2xl bg-white/95 border border-[#E6E1EC] space-y-3 shadow-[0_4px_18px_rgba(40, 37, 45,0.04)]">
              <div className="flex flex-col sm:flex-row sm:items-end gap-2.5">
                <div className="flex-1 min-w-0">
                  <label
                    htmlFor="career-target-role-select"
                    className="block text-[10px] font-mono font-bold uppercase tracking-wider text-[#7E778B] mb-1.5"
                  >
                    Active Target Role ({CAREER_ROLES_CATALOG.length} Available)
                  </label>
                  <select
                    id="career-target-role-select"
                    value={activeRole.id}
                    onChange={(e) => {
                      const next = CAREER_ROLES_CATALOG.find(
                        (r) => r.id === e.target.value
                      );
                      if (next) handleSelectRole(next);
                    }}
                    className="w-full px-3 py-2.5 rounded-xl border border-[#E6E1EC] bg-[#FAF8F5] text-xs sm:text-sm font-semibold text-[#28252D] focus:outline-none focus:border-[#5F4A8B] cursor-pointer"
                  >
                    {CAREER_ROLES_CATALOG.map((role) => (
                      <option key={role.id} value={role.id}>
                        {role.title} ({role.category}) · {role.level}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 sm:flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setCurrency((c) => (c === "INR" ? "USD" : "INR"))}
                    className="h-10 px-3 rounded-xl border border-[#E6E1EC] bg-white hover:border-[#5F4A8B] text-xs font-sans font-semibold text-[#28252D] cursor-pointer transition-colors whitespace-nowrap"
                  >
                    {currency === "INR" ? "₹ INR" : "$ USD"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowCompareModal(true)}
                    className="h-10 inline-flex items-center justify-center gap-1.5 px-3.5 rounded-xl border border-[#C7D2FE] bg-[#EEF2FF] hover:bg-[#4F46E5] text-[#4F46E5] hover:text-white text-xs font-semibold cursor-pointer transition-all whitespace-nowrap"
                  >
                    <GitCompare size={14} />
                    <span>Compare Roles</span>
                  </button>
                </div>
              </div>

              {/* Quick Popular Role Pills (Mobile & Desktop) */}
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                {CAREER_ROLES_CATALOG.slice(0, 6).map((r) => {
                  const isCurrent = r.id === activeRole.id;
                  return (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => handleSelectRole(r)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap shrink-0 cursor-pointer border transition-colors ${
                        isCurrent
                          ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
                          : "bg-[#FAF8F5] text-[#575163] border-[#E6E1EC] hover:border-[#5F4A8B]/40"
                      }`}
                    >
                      {r.title}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 w-full sm:w-auto pt-1">
              {onSwitchTab ? (
                <>
                  <button
                    type="button"
                    onClick={() => onSwitchTab("roadmap")}
                    className="type-button h-11 inline-flex items-center justify-center gap-2 px-4 sm:px-5 rounded-xl bg-[#5F4A8B] hover:bg-[#392A59] text-white text-xs sm:text-sm font-semibold transition-all cursor-pointer border-none whitespace-nowrap shadow-[0_8px_20px_-6px_rgba(95,74,139,0.45)]"
                  >
                    <Route size={16} />
                    <span>Open Roadmap</span>
                    <ArrowRight size={15} className="hidden sm:inline" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onSwitchTab("twin")}
                    className="type-button h-11 inline-flex items-center justify-center gap-2 px-4 sm:px-5 rounded-xl bg-white hover:bg-[#F3EEF8] text-[#28252D] border border-[#E6E1EC] hover:border-[#5F4A8B] text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap"
                  >
                    <BrainCircuit size={16} className="text-[#5F4A8B]" />
                    <span>Career Twin</span>
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/career/roadmap"
                    className="type-button h-11 inline-flex items-center justify-center gap-2 px-4 sm:px-5 rounded-xl bg-[#5F4A8B] hover:bg-[#392A59] text-white text-xs sm:text-sm font-semibold transition-all no-underline whitespace-nowrap shadow-[0_8px_20px_-6px_rgba(95, 74, 139,0.45)]"
                  >
                    <Route size={16} />
                    <span>Open Roadmap</span>
                    <ArrowRight size={15} className="hidden sm:inline" />
                  </Link>

                  <Link
                    href="/career/twin"
                    className="type-button h-11 inline-flex items-center justify-center gap-2 px-4 sm:px-5 rounded-xl bg-white hover:bg-[#F5F3FF] text-[#28252D] border border-[#E6E1EC] hover:border-[#7C3AED] text-xs sm:text-sm font-semibold transition-all no-underline whitespace-nowrap"
                  >
                    <BrainCircuit size={16} className="text-[#7C3AED]" />
                    <span>Career Twin</span>
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Right Column: Live Digital Twin & Diagnostic Snapshot */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[#2D2147] text-white border border-[#49376F] p-5 sm:p-6 shadow-[0_22px_50px_-18px_rgba(45,33,71,0.45)] space-y-4">
              <div className="flex items-center justify-between pb-3.5 border-b border-white/15">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#5F4A8B] border border-[#FEF8D4]/30 text-[#FEF8D4] font-bold text-sm flex items-center justify-center shrink-0">
                    {candidateName[0]?.toUpperCase() || "C"}
                  </div>
                  <div className="min-w-0">
                    <div className="font-bold text-sm text-white truncate">
                      {candidateName}
                    </div>
                    <div className="text-[11px] text-[#FEF8D4] flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#FEF8D4] shrink-0" />
                      <span>Twin Synced &bull; {candidateSkills.length} Profile Skills</span>
                    </div>
                  </div>
                </div>
                <span className="font-mono text-[11px] font-bold px-2.5 py-1 rounded-lg bg-white/10 text-[#E8DFF0] border border-white/10 shrink-0">
                  {activeRole.level.split("(")[0].trim()}
                </span>
              </div>

              {/* Active Target & Comp */}
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <div className="flex items-center justify-between text-[10px] font-mono font-bold uppercase tracking-wider text-[#CFC7DC]">
                  <span>Primary Career Target</span>
                  <span className="text-[#FEF8D4]">
                    {activeRole.demandRating.split("•")[0].trim()}
                  </span>
                </div>
                <div className="font-heading font-bold text-base text-white">
                  {activeRole.title}
                </div>
                <div className="flex items-center justify-between text-xs pt-0.5">
                  <span className="text-[#B8B0C6]">{activeRole.category}</span>
                  <span className="font-mono font-bold text-[#FEF8D4]">
                    {currency === "INR" ? activeRole.salaryRange : activeRole.usdSalaryRange}
                  </span>
                </div>
              </div>

              {/* Readiness Bar */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-white/85">
                    Composite Role Readiness
                  </span>
                  <span
                    data-numeric="true"
                    className="type-dashboard-number font-sans font-semibold text-[#FEF8D4] tabular-nums"
                  >
                    {readinessBreakdown.projectedScore}%
                    {readinessBreakdown.simulationGain > 0 && (
                      <span className="text-[#E8DFF0] ml-1">
                        (+{readinessBreakdown.simulationGain} sim)
                      </span>
                    )}
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-white/15 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${readinessBreakdown.projectedScore}%`,
                      background: "linear-gradient(90deg, #7966A0 0%, #FEF8D4 100%)",
                    }}
                  />
                </div>
              </div>

              {/* Skill Match Badges */}
              <div className="p-3.5 rounded-xl border border-white/10 bg-white/5 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-white">Core Skill Coverage</span>
                  <span className="font-mono text-[11px] font-bold text-[#575163] tabular-nums">
                    {competencyAnalysis.effectiveMatchedCount} /{" "}
                    {competencyAnalysis.totalCount} Matched
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {competencyAnalysis.rows.slice(0, 6).map((row) => (
                    <span
                      key={row.skill}
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium border ${
                        row.baseMatched
                          ? "bg-emerald-500/15 text-emerald-300 border-emerald-400/30"
                          : row.isSimulated
                          ? "bg-primary-500/20 text-primary-200 border-primary-400/30"
                          : "bg-amber-500/15 text-amber-300 border-amber-400/30"
                      }`}
                    >
                      {row.isEffectiveMatch ? (
                        <Check size={10} />
                      ) : (
                        <AlertCircle size={10} />
                      )}
                      <span>{row.skill}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Next Highest-Leverage Move */}
              {onSwitchTab ? (
                <button
                  type="button"
                  onClick={() => onSwitchTab("missions")}
                  className="w-full text-left p-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 flex items-center justify-between gap-3 transition-colors cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-primary-300">
                      Next High-Leverage Action
                    </div>
                    <div className="text-xs font-bold text-white truncate mt-0.5">
                      {twinData?.next_best_action?.title ||
                        displayedMissions[0]?.title ||
                        "Close priority technical skill gap"}
                    </div>
                  </div>
                  <ArrowRight size={15} className="text-primary-300 shrink-0" />
                </button>
              ) : (
                <Link
                  href="/career/missions"
                  className="p-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 flex items-center justify-between gap-3 transition-colors no-underline"
                >
                  <div className="min-w-0">
                    <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-primary-300">
                      Next High-Leverage Action
                    </div>
                    <div className="text-xs font-bold text-white truncate mt-0.5">
                      {twinData?.next_best_action?.title ||
                        displayedMissions[0]?.title ||
                        "Close priority technical skill gap"}
                    </div>
                  </div>
                  <ArrowRight size={15} className="text-primary-300 shrink-0" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── 03. TELEMETRY KPI STRIP ── */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <a
          href="#readiness-simulator"
          className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#5F4A8B]/40 transition-all no-underline group"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#575163]">
              Readiness Score
            </span>
            <BarChart3 size={16} className="text-[#5F4A8B]" />
          </div>
          <div className="font-display font-extrabold text-2xl text-[#28252D]">
            {readinessBreakdown.projectedScore}%
          </div>
          <div className="text-xs text-[#575163] mt-1">
            Weighted 6-dimensional rubric
          </div>
        </a>

        <a
          href="#readiness-simulator"
          className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#5F4A8B]/40 transition-all no-underline group"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#575163]">
              Skill Overlap
            </span>
            <ShieldCheck size={16} className="text-emerald-600" />
          </div>
          <div className="font-display font-extrabold text-2xl text-[#28252D]">
            {competencyAnalysis.effectiveMatchedCount}/{competencyAnalysis.totalCount}
          </div>
          <div className="text-xs text-[#575163] mt-1">
            {competencyAnalysis.effectiveCoveragePct}% core bar coverage
          </div>
        </a>

        <a
          href="#roadmap-preview"
          className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#5F4A8B]/40 transition-all no-underline group"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#575163]">
              Est. Time to Target
            </span>
            <Clock size={16} className="text-[#5F4A8B]" />
          </div>
          <div className="font-display font-extrabold text-2xl text-[#28252D]">
            {roadmapMetrics.estimatedWeeks} Weeks
          </div>
          <div className="text-xs text-[#575163] mt-1">
            At {weeklyHours}h/wk &bull; {roadmapMetrics.progressPct}% complete
          </div>
        </a>

        <a
          href="#market-radar"
          className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#5F4A8B]/40 transition-all no-underline group"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#575163]">
              Market Compensation
            </span>
            <TrendingUp size={16} className="text-emerald-600" />
          </div>
          <div className="font-display font-extrabold text-lg text-[#28252D] truncate">
            {currency === "INR" ? activeRole.salaryRange : activeRole.usdSalaryRange}
          </div>
          <div className="text-xs text-[#575163] mt-1 truncate">
            {activeRole.demandRating}
          </div>
        </a>
      </section>

      {/* ── 04. INTERACTIVE WHAT-IF SKILL SIMULATOR & 6-D READINESS ENGINE ── */}
      <section
        id="readiness-simulator"
        className="rounded-3xl bg-hirevix-dotted-soft border border-[#E6E1EC] p-6 sm:p-8 shadow-2xs space-y-6"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-[#E6E1EC]">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-[#5F4A8B] mb-1.5">
              <SlidersHorizontal size={13} />
              <span>Interactive Readiness & Skill-Gap Simulator</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#28252D] tracking-tight m-0">
              Stress-Test Your Competency Matrix
            </h2>
            <p className="text-xs sm:text-sm text-[#575163] mt-1.5 max-w-2xl m-0">
              Toggle missing skills below to simulate closing gaps and watch your 6-dimensional Readiness Score update in real time.
            </p>
          </div>

          <div className="flex items-center flex-wrap gap-2">
            {(["all", "matched", "gaps"] as const).map((filterKey) => (
              <button
                key={filterKey}
                type="button"
                onClick={() => setSkillFilter(filterKey)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize cursor-pointer transition-colors ${
                  skillFilter === filterKey
                    ? "bg-[#5F4A8B] text-white"
                    : "bg-[#FFFFFF] text-[#575163] border border-[#E6E1EC] hover:text-[#28252D]"
                }`}
              >
                {filterKey === "all"
                  ? `All (${competencyAnalysis.totalCount})`
                  : filterKey === "matched"
                  ? `Matched (${competencyAnalysis.effectiveMatchedCount})`
                  : `Gaps (${competencyAnalysis.totalCount - competencyAnalysis.effectiveMatchedCount})`}
              </button>
            ))}

            {competencyAnalysis.simulatedCount > 0 && (
              <button
                type="button"
                onClick={() => setSimulatedSkills({})}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FEF8D4] border border-[#E6E1EC]/35 text-[#5F4A8B] text-xs font-bold cursor-pointer hover:bg-[#FEF8D4] transition-colors"
              >
                <RefreshCw size={12} />
                <span>Reset Simulation</span>
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Interactive Competency Table */}
          <div className="lg:col-span-7 space-y-2.5">
            {competencyAnalysis.filteredRows.map((row) => (
              <div
                key={row.skill}
                className={`p-3.5 rounded-2xl border flex items-center justify-between gap-4 transition-all ${
                  row.isSimulated
                    ? "bg-[#F8F5FF] border-[#5F4A8B]/40"
                    : "bg-[#FFFFFF]/60 border-[#E6E1EC]"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  {row.baseMatched ? (
                    <span className="w-6 h-6 rounded-lg bg-[#ECF5F0] text-[#287A55] flex items-center justify-center shrink-0">
                      <Check size={14} />
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        setSimulatedSkills((prev) => ({
                          ...prev,
                          [row.skill]: !prev[row.skill],
                        }))
                      }
                      aria-label={`Simulate acquiring ${row.skill}`}
                      className={`w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 cursor-pointer transition-all ${
                        row.isSimulated
                          ? "bg-[#5F4A8B] border-[#5F4A8B] text-white"
                          : "bg-[#FFFFFF] border-[#D6CEEE] hover:border-[#5F4A8B] text-transparent"
                      }`}
                    >
                      <Check size={13} />
                    </button>
                  )}

                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[#28252D] truncate">
                      {row.skill}
                    </div>
                    <div className="text-[11px] text-[#575163]">
                      {row.baseMatched
                        ? "Matched against your Career Profile"
                        : row.isSimulated
                        ? "Simulated target competency (+Readiness preview)"
                        : `Required for ${activeRole.title}: click box to simulate`}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className={`font-mono text-[10px] font-bold px-2.5 py-1 rounded-full ${
                      row.tier === "verified"
                        ? "bg-[#ECF5F0] text-[#287A55] border border-[#CBE3D6]"
                        : row.tier === "simulated"
                        ? "bg-[#E8DFF0] text-[#5F4A8B] border border-[#5F4A8B]/30"
                        : row.priority === "Critical"
                        ? "bg-[#FDF0F0] text-[#B74747] border border-[#F2D2D2]/50"
                        : "bg-[#FEF8D4] text-[#5F4A8B] border border-[#E6E1EC]/35"
                    }`}
                  >
                    {row.tier === "verified"
                      ? "Verified"
                      : row.tier === "simulated"
                      ? "Simulated"
                      : `${row.priority} Gap`}
                  </span>
                </div>
              </div>
            ))}

            <div className="pt-2 flex items-center justify-between text-xs text-[#575163]">
              <span>Need verified evidence on your public record?</span>
              <Link
                href="/career/skill-gap"
                className="font-bold text-[#5F4A8B] hover:underline inline-flex items-center gap-1 no-underline"
              >
                <span>Open Full Skill Gap Matrix</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>

          {/* Right: 6-Dimensional Readiness Audit */}
          <div className="lg:col-span-5 p-5 sm:p-6 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-5">
            <div className="flex items-center justify-between gap-4 pb-3.5 border-b border-[#E5EEEC]">
              <ScoreIndicator
                score={readinessBreakdown.projectedScore}
                maxScore={100}
                previousScore={
                  readinessBreakdown.simulationGain > 0
                    ? readinessBreakdown.projectedScore - readinessBreakdown.simulationGain
                    : undefined
                }
                size={84}
                variant="ring"
                label="Readiness"
                showTierBadge
              />

              {readinessBreakdown.simulationGain > 0 && (
                <div className="px-3 py-1.5 rounded-xl bg-[#ECF4F1] border border-[#C5DBD2] text-[#5F4A8B] font-mono text-xs font-normal tabular-nums">
                  +{readinessBreakdown.simulationGain} pts What-If Gain
                </div>
              )}
            </div>

            <div className="space-y-3">
              {readinessBreakdown.dimensions.map((dim) => (
                <ProgressIndicator
                  key={dim.id}
                  label={`${dim.label} (${Math.round(dim.weight * 100)}%)`}
                  value={dim.score}
                  max={100}
                  size="sm"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 05. MARKET RADAR & ROLE EXPLORER ── */}
      <section id="market-radar" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Market Radar Signals */}
        <div className="lg:col-span-5 rounded-3xl bg-[#5F4A8B] text-white p-6 sm:p-7 flex flex-col justify-between space-y-5 shadow-md border border-white/10">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 text-[#C9BCFF] font-mono text-[10px] font-bold uppercase tracking-wider">
                <TrendingUp size={12} /> Market Radar Live
              </span>
              {radarLoading && (
                <span className="text-[11px] font-mono text-white/60">Syncing...</span>
              )}
            </div>

            <div>
              <h3 className="font-display text-xl font-extrabold text-white m-0">
                {activeRole.title} Market Intelligence
              </h3>
              <p className="text-xs text-white/75 mt-1 leading-relaxed m-0">
                {effectiveRadar.recommendation}
              </p>
            </div>

            <div className="space-y-2.5">
              {effectiveRadar.marketSignals.map((sig, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-white/8 border border-white/12 space-y-1"
                >
                  <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-[#C9BCFF]">
                    <span>{sig.trend}</span>
                    <span>{sig.relevance}</span>
                  </div>
                  <div className="text-xs text-white/95 leading-snug">
                    {sig.indicator}
                  </div>
                </div>
              ))}
            </div>

            <div>
              <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-white/60 mb-2">
                High-Velocity Emerging Skills
              </div>
              <div className="flex flex-wrap gap-1.5">
                {effectiveRadar.emergingSkills.map((sk) => (
                  <span
                    key={sk}
                    className="px-2.5 py-1 rounded-lg bg-white/12 border border-white/15 text-[11px] font-mono font-semibold text-white"
                  >
                    {sk}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <Link
            href="/career/radar"
            className="w-full py-2.5 px-4 rounded-xl bg-[#FFFFFF] text-[#28252D] hover:bg-[#E8DFF0] text-xs font-bold flex items-center justify-center gap-1.5 transition-colors no-underline"
          >
            <span>Open Full Market Radar</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Role Explorer Preview */}
        <div className="lg:col-span-7 rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] p-6 sm:p-7 shadow-2xs space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#5F4A8B]">
                Multi-Domain Role Taxonomy
              </span>
              <h3 className="font-display text-xl font-extrabold text-[#28252D] m-0 mt-0.5">
                Explore & Switch Career Tracks
              </h3>
            </div>
            <Link
              href="/career/explorer"
              className="text-xs font-bold text-[#5F4A8B] hover:underline inline-flex items-center gap-1 no-underline shrink-0"
            >
              <span>Browse All {CAREER_ROLES_CATALOG.length} Roles</span>
              <ArrowRight size={13} />
            </Link>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="relative flex-1">
              <Search
                size={14}
                className="text-[#575163] absolute left-3 top-1/2 -translate-y-1/2"
              />
              <input
                type="text"
                value={roleSearch}
                onChange={(e) => setRoleSearch(e.target.value)}
                placeholder="Filter roles by title or skill (e.g. PyTorch, Go, Cloud)..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-xs text-[#28252D] placeholder:text-[#28252D]/60 focus:outline-none focus:border-[#5F4A8B]"
              />
            </div>

            <select
              value={roleCategoryFilter}
              onChange={(e) => setRoleCategoryFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-xs font-semibold text-[#28252D] focus:outline-none focus:border-[#5F4A8B] cursor-pointer"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === "all" ? "All Domains" : cat}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {explorerPreviewRoles.map((role) => {
              const isSelected = role.id === activeRole.id;
              const matchCount = role.requiredTechnicalSkills.filter((s) =>
                skillsMatch(candidateSkills, s)
              ).length;
              const fitPct = Math.round(
                (matchCount / Math.max(1, role.requiredTechnicalSkills.length)) * 100
              );

              return (
                <div
                  key={role.id}
                  className={`p-4 rounded-2xl border transition-all flex flex-col justify-between gap-3 ${
                    isSelected
                      ? "bg-[#FFFFFF] border-[#5F4A8B] shadow-xs"
                      : "bg-[#FFFFFF] border-[#E6E1EC] hover:border-[#5F4A8B]/40"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between text-[10px] font-mono mb-1">
                      <span className="text-[#5F4A8B] font-bold uppercase">
                        {role.category}
                      </span>
                      <span className="font-bold text-[#287A55]">{fitPct}% Fit</span>
                    </div>
                    <div className="font-bold text-sm text-[#28252D]">{role.title}</div>
                    <div className="text-[11px] font-mono text-[#575163] mt-0.5">
                      {currency === "INR" ? role.salaryRange : role.usdSalaryRange}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E6E1EC]">
                    <button
                      type="button"
                      onClick={() => handleSelectRole(role)}
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-bold cursor-pointer transition-colors ${
                        isSelected
                          ? "bg-[#5F4A8B] text-white"
                          : "bg-[#E8DFF0] hover:bg-[#392A59] text-[#5F4A8B] hover:text-white"
                      }`}
                    >
                      {isSelected ? "Active Target" : "Target Role"}
                    </button>
                    <Link
                      href={`/career/roadmap?role=${encodeURIComponent(role.id)}`}
                      className="text-[11px] font-semibold text-[#575163] hover:text-[#5F4A8B] no-underline"
                    >
                      View Path →
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 06. INTERACTIVE ROADMAP & 5-YEAR PROGRESSION LADDER ── */}
      <section
        id="roadmap-preview"
        className="rounded-3xl bg-hirevix-dotted border border-[#E6E1EC] p-6 sm:p-8 shadow-2xs space-y-6"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-[#E6E1EC]">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-[#5F4A8B] mb-1.5">
              <Route size={13} />
              <span>Adaptive Execution Plan &bull; {activeRole.title}</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#28252D] tracking-tight m-0">
              Milestone Roadmap & Timeline Calibrator
            </h2>
            <p className="text-xs sm:text-sm text-[#575163] mt-1.5 max-w-2xl m-0">
              Check off completed milestones directly or calibrate your weekly learning commitment to recalculate arrival speed.
            </p>
          </div>

          <div className="p-3 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] flex flex-wrap items-center gap-3">
            <span className="text-xs font-semibold text-[#28252D]">Weekly Pace:</span>
            <div className="flex items-center gap-1 bg-[#FFFFFF] p-1 rounded-xl border border-[#E6E1EC]">
              {[8, 12, 16, 20].map((hrs) => (
                <button
                  key={hrs}
                  type="button"
                  onClick={() => setWeeklyHours(hrs)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold cursor-pointer transition-all ${
                    weeklyHours === hrs
                      ? "bg-[#5F4A8B] text-white"
                      : "text-[#575163] hover:text-[#28252D]"
                  }`}
                >
                  {hrs}h
                </button>
              ))}
            </div>
            <span className="text-xs font-mono font-bold text-[#287A55]">
              ~{roadmapMetrics.estimatedWeeks} weeks ETA
            </span>
          </div>
        </div>

        {/* 5-Year Progression Strip */}
        <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC]">
          <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#575163] mb-3">
            Career Trajectory Ladder ({activeRole.title})
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {activeRole.progression.slice(0, 4).map((step, idx) => (
              <div
                key={step}
                className={`p-3 rounded-xl border flex items-center gap-3 ${
                  step.toLowerCase().includes(activeRole.title.toLowerCase().split(" ")[0])
                    ? "bg-[#FFFFFF] border-[#5F4A8B] shadow-2xs"
                    : "bg-[#FFFFFF] border-[#E6E1EC]"
                }`}
              >
                <span className="w-7 h-7 rounded-lg bg-[#E8DFF0] text-[#5F4A8B] font-mono text-xs font-bold flex items-center justify-center shrink-0">
                  0{idx + 1}
                </span>
                <span className="text-xs font-bold text-[#28252D]">{step}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Stage Accordions */}
        <div className="space-y-3">
          {activeRole.roadmapStages.slice(0, 4).map((stage) => {
            const isOpen = expandedStageId === stage.id;
            const stageDoneCount = stage.milestones.filter(
              (m) => !!completedMilestones[m.id]
            ).length;
            const stageDoneAll =
              stage.milestones.length > 0 && stageDoneCount === stage.milestones.length;

            return (
              <div
                key={stage.id}
                className={`rounded-2xl border transition-all ${
                  isOpen
                    ? "bg-[#FFFFFF] border-[#5F4A8B]/40"
                    : "bg-[#FFFFFF] border-[#E6E1EC] hover:border-[#5F4A8B]/30"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setExpandedStageId(isOpen ? "" : stage.id)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer bg-transparent border-none"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center font-mono text-xs font-bold shrink-0 ${
                        stageDoneAll
                          ? "bg-[#ECF5F0] text-[#287A55]"
                          : stageDoneCount > 0
                          ? "bg-[#5F4A8B] text-white"
                          : "bg-[#E8DFF0] text-[#5F4A8B]"
                      }`}
                    >
                      {stageDoneAll ? <Check size={16} /> : stage.stageNumber}
                    </div>
                    <div className="min-w-0">
                      <div className="font-bold text-sm sm:text-base text-[#28252D] truncate">
                        {stage.name}
                      </div>
                      <div className="text-xs text-[#575163] truncate mt-0.5">
                        {stage.description}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-mono text-xs font-bold text-[#5F4A8B] hidden sm:inline">
                      {stageDoneCount}/{stage.milestones.length} Done
                    </span>
                    {isOpen ? (
                      <ChevronUp size={18} className="text-[#5F4A8B]" />
                    ) : (
                      <ChevronDown size={18} className="text-[#575163]" />
                    )}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-4 sm:px-5 pb-5 pt-2 border-t border-[#E6E1EC] grid grid-cols-1 lg:grid-cols-12 gap-5">
                    <div className="lg:col-span-7 space-y-2.5">
                      {stage.milestones.map((m) => {
                        const done = Boolean(completedMilestones[m.id]);
                        return (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => toggleMilestone(m.id)}
                            className={`w-full p-3.5 rounded-xl border text-left flex items-start gap-3 transition-all cursor-pointer ${
                              done
                                ? "bg-emerald-50/60 border-[#CBE3D6]"
                                : "bg-[#FFFFFF] border-[#E6E1EC] hover:border-[#5F4A8B]/40"
                            }`}
                          >
                            <span
                              className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                                done
                                  ? "bg-emerald-600 border-emerald-600 text-white"
                                  : "bg-[#FFFFFF] border-[#D6CEEE] text-transparent"
                              }`}
                            >
                              <Check size={12} />
                            </span>
                            <span
                              className={`text-xs leading-relaxed ${
                                done
                                  ? "text-[#287A55] font-semibold line-through decoration-emerald-500/60"
                                  : "text-[#28252D] font-medium"
                              }`}
                            >
                              {m.text}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="lg:col-span-5 p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] flex flex-col justify-between space-y-3">
                      <div>
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#5F4A8B]">
                          Capstone Verification Lab
                        </span>
                        <h4 className="font-bold text-sm text-[#28252D] mt-1 mb-1">
                          {stage.capstoneProject.title}
                        </h4>
                        <p className="text-xs text-[#575163] leading-relaxed m-0">
                          {stage.capstoneProject.description}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-[#E6E1EC] flex items-center justify-between gap-2">
                        <Link
                          href={stage.learningCourse.url || "/learning"}
                          className="text-xs font-bold text-[#5F4A8B] hover:underline inline-flex items-center gap-1 no-underline"
                        >
                          <GraduationCap size={14} />
                          <span>Study Resource</span>
                        </Link>
                        <Link
                          href="/career/roadmap"
                          className="text-xs font-bold text-[#28252D] hover:text-[#5F4A8B] no-underline"
                        >
                          Full Stage Details →
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ── 07. ADAPTIVE MISSIONS & PROOF-OF-SKILL PASSPORT ── */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Missions Column */}
        <div className="lg:col-span-7 rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] p-6 sm:p-7 shadow-2xs space-y-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#5F4A8B]">
                Bottleneck Sprints
              </span>
              <h3 className="font-display text-xl font-extrabold text-[#28252D] m-0 mt-0.5">
                Recommended Career Missions
              </h3>
            </div>
            <Link
              href="/career/missions"
              className="text-xs font-bold text-[#5F4A8B] hover:underline no-underline shrink-0"
            >
              View All Missions →
            </Link>
          </div>

          <div className="space-y-3">
            {displayedMissions.map((mission) => (
              <div
                key={mission.id}
                className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                        mission.priority === "high"
                          ? "bg-[#FDF0F0] text-[#B74747] border border-[#F2D2D2]/50"
                          : "bg-[#E8DFF0] text-[#5F4A8B]"
                      }`}
                    >
                      {mission.priority} priority
                    </span>
                    <span className="font-mono text-[11px] text-[#575163]">
                      {mission.estimated_hours}h sprint
                    </span>
                  </div>
                  <div className="font-bold text-sm text-[#28252D]">
                    {mission.title}
                  </div>
                  <div className="text-xs text-[#575163]">{mission.description}</div>
                </div>

                <Link
                  href={mission.internal_route || "/career/missions"}
                  className="px-4 py-2 rounded-xl bg-[#5F4A8B] hover:bg-[#392A59] text-white text-xs font-bold text-center whitespace-nowrap shrink-0 no-underline transition-colors"
                >
                  Start Sprint →
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Proof-of-Skill Passport & Ecosystem Quick Launch */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] p-6 sm:p-7 shadow-2xs space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#5F4A8B]">
                  Verifiable Credential Record
                </span>
                <h3 className="font-display text-xl font-extrabold text-[#28252D] m-0 mt-0.5">
                  Proof-of-Skill Passport
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  const next = !isPassportPublic;
                  setIsPassportPublic(next);
                  careerIntelligenceService
                    .updatePassportConfig({ is_public: next })
                    .catch(() => {});
                }}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold border cursor-pointer transition-colors ${
                  isPassportPublic
                    ? "bg-[#ECF5F0] text-[#287A55] border-[#CBE3D6]"
                    : "bg-[#FFFFFF] text-[#7E778B] border-[#E6E1EC]"
                }`}
              >
                {isPassportPublic ? <Unlock size={11} /> : <Lock size={11} />}
                <span>{isPassportPublic ? "PUBLIC" : "PRIVATE"}</span>
              </button>
            </div>

            <p className="text-xs text-[#575163] leading-relaxed m-0">
              Share tamper-evident code repositories, system benchmarks, and verified assessments with recruiters instead of unverified bullet claims.
            </p>

            <div className="p-3 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] text-[#575163] truncate">
                /passport/{passportSlug}
              </span>
              <button
                type="button"
                onClick={handleCopyPassportLink}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#5F4A8B] hover:bg-[#392A59] text-white text-[11px] font-bold cursor-pointer shrink-0 transition-colors"
              >
                {copiedPassport ? <Check size={12} /> : <Copy size={12} />}
                <span>{copiedPassport ? "Copied" : "Copy URL"}</span>
              </button>
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              <Link
                href="/career/skill-passport"
                className="flex-1 py-2.5 px-4 rounded-xl border border-[#E6E1EC] hover:border-[#5F4A8B] bg-[#FFFFFF] text-xs font-bold text-[#28252D] text-center no-underline transition-colors"
              >
                Manage Evidence
              </Link>
              <Link
                href="/jobs"
                className="flex-1 py-2.5 px-4 rounded-xl bg-[#5F4A8B] hover:bg-[#392A59] text-xs font-bold text-white text-center no-underline transition-colors inline-flex items-center justify-center gap-1.5"
              >
                <Briefcase size={13} />
                <span>Matched Jobs</span>
              </Link>
            </div>
          </div>

          {/* Connected Workspace Shortcuts */}
          <div className="rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] p-5 space-y-3">
            <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#575163]">
              Career Operating Modules
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {[
                { label: "Role Explorer", href: "/career/explorer", icon: Compass },
                { label: "Career Twin", href: "/career/twin", icon: BrainCircuit },
                { label: "Growth Path", href: "/career/growth-path", icon: Layers },
                { label: "Interview Prep", href: "/interview", icon: ExternalLink },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="p-3 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#5F4A8B] flex items-center gap-2 text-xs font-bold text-[#28252D] no-underline transition-colors"
                  >
                    <Icon size={14} className="text-[#5F4A8B] shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Persistent CareerOS Goals, Skills Provenance, Activity Timeline & AI Assistant */}
      <CareerOSModulesPanel
        activeTargetRole={activeRole.title}
        onTargetRoleChanged={(title) => {
          const match = CAREER_ROLES_CATALOG.find(
            (r) => r.title.toLowerCase() === title.toLowerCase()
          );
          if (match) handleSelectRole(match);
        }}
      />

      {/* Connected Career Ecosystem */}
      <EcosystemConnectStrip current="career" targetRole={activeRole.title} />

      {/* Side-by-Side Comparison Modal */}
      <RoleCompareModal
        isOpen={showCompareModal}
        onClose={() => setShowCompareModal(false)}
        candidateSkills={candidateSkills}
        activeRoleId={activeRole.id}
        currency={currency}
        onSelectTargetRole={handleSelectRole}
      />
    </div>
  );
}

export default CareerCommandStudio;
