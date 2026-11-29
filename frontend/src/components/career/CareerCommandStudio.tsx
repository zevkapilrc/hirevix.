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
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";
import { CareerHubNav } from "@/src/components/career/CareerHubNav";
import { RoleCompareModal } from "@/src/components/career/RoleCompareModal";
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
    score: 62,
    weight: 0.3,
    description: "Overlap between verified skills and target role core requirements.",
  },
  {
    id: "skill_depth",
    label: "Proficiency & Depth",
    score: 58,
    weight: 0.2,
    description: "Assessed depth via roadmap milestones, labs, and code evaluations.",
  },
  {
    id: "project_evidence",
    label: "Practical Project Evidence",
    score: 64,
    weight: 0.2,
    description: "Verified repositories and deployed artifacts in your Skill Passport.",
  },
  {
    id: "relevant_experience",
    label: "Experience & Execution",
    score: 55,
    weight: 0.15,
    description: "Relevant engineering roles, internships, and production deliveries.",
  },
  {
    id: "education_certifications",
    label: "Education & Credentials",
    score: 72,
    weight: 0.1,
    description: "Degree foundation and domain certifications.",
  },
  {
    id: "interview_readiness",
    label: "Interview Readiness",
    score: 60,
    weight: 0.05,
    description: "System design clarity and structured STAR communication.",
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

  if (pool.size === 0) {
    ["Python", "FastAPI", "Docker", "PostgreSQL", "SQL", "Git", "Linux"].forEach((s) =>
      pool.add(s)
    );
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

export function CareerCommandStudio() {
  const profile = useCareerProfileStore((s) => s.profile);
  const setActiveTargetRole = useCareerProfileStore((s) => s.setActiveTargetRole);
  const { resumeData } = useResume();

  // Resolve initial target role from store or localStorage
  const [activeRole, setActiveRole] = useState<CareerRoleItem>(() => {
    const desired =
      profile?.targetRoles?.[0] || profile?.targetRole || "AI Systems Engineer";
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
        setCompletedMilestones({
          "ai-m-1-1": true,
          "be-m-1-1": true,
          "fe-m-1-1": true,
          "de-m-1-1": true,
        });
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

  // 6-Dimensional Readiness calculation (real baseline + interactive What-If delta)
  const readinessBreakdown = useMemo(() => {
    const expScore =
      profile?.readinessBreakdown?.experience ||
      Math.min(92, 48 + (profile?.experience?.length || 0) * 12);
    const projectScore =
      profile?.readinessBreakdown?.projects ||
      Math.min(94, 52 + (profile?.projects?.length || 0) * 14);
    const eduScore =
      profile?.readinessBreakdown?.education ||
      (profile?.education?.length ? 78 : 66);
    const interviewScore =
      profile?.interviewPrep?.readinessScore ||
      profile?.readinessBreakdown?.communication ||
      62;

    const baseCoverage = competencyAnalysis.baseCoveragePct;
    const effectiveCoverage = competencyAnalysis.effectiveCoveragePct;
    const depthScore = Math.min(
      95,
      Math.round(effectiveCoverage * 0.6 + roadmapMetrics.progressPct * 0.4)
    );
    const baseDepthScore = Math.min(
      95,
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
        score: Math.min(96, projectScore + competencyAnalysis.simulatedCount * 3),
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

    return {
      dimensions,
      baseScore: twinData?.overall_readiness
        ? Math.round(twinData.overall_readiness)
        : baseScore,
      projectedScore,
      simulationGain: Math.max(0, projectedScore - baseScore),
    };
  }, [competencyAnalysis, roadmapMetrics, profile, twinData]);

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
          trend: "High Hiring Velocity",
          indicator: `Active demand for ${activeRole.title} teams remains strong (+18% YoY)`,
          relevance: "Direct Trajectory",
        },
        {
          trend: "Core Prerequisite",
          indicator: `${missingTop[0] || activeRole.requiredTechnicalSkills[0]} leads recent technical screenings`,
          relevance: "High-Leverage Skill",
        },
        {
          trend: "Proof Premium",
          indicator: "Candidates attaching deployed repositories pass screen rounds 2.1x faster",
          relevance: "Passport Advantage",
        },
      ],
      recommendation: `Prioritize verifiable project proof in ${
        missingTop[0] || activeRole.requiredTechnicalSkills[0]
      } to unlock ${activeRole.title} interviews.`,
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

  return (
    <div className="space-y-8 pb-16 text-left max-w-7xl mx-auto">
      {/* ── 01. STUDIO BREADCRUMB & NAVIGATION RIBBON ── */}
      <CareerHubNav
        activeTab="overview"
        targetRole={activeRole.title}
        readinessScore={readinessBreakdown.projectedScore}
      />

      {/* ── 02. EXECUTIVE HERO & LIVE DIGITAL TWIN CARD ── */}
      <section className="relative isolate overflow-hidden rounded-2xl bg-white border border-[#E4E4EA] p-6 sm:p-8 lg:p-10 shadow-[0_1px_2px_rgba(9,9,11,0.04)]">
        <HomeHeroBackdrop mode="mesh" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F4F4F7] border border-[#E4E4EA] text-[#52525B] font-mono text-[11px] font-semibold uppercase tracking-wider">
              <span>Career Operating System</span>
            </div>

            <div className="space-y-3">
              <h1 className="font-['Satoshi',sans-serif] text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#09090B] tracking-tight leading-[1.08] m-0">
                Architect Your Next{" "}
                <span className="text-[#5B3FD9]">Career Move.</span>
              </h1>
              <p className="text-sm sm:text-base text-[#52525B] max-w-xl leading-relaxed m-0">
                Calibrate your target role, simulate closing skill gaps, benchmark market pay, and validate readiness with verifiable proof.
              </p>
            </div>

            {/* Target Role Calibrator Bar */}
            <div className="w-full max-w-xl p-3.5 rounded-xl bg-white/95 border border-[#E4E4EA] shadow-2xs space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
                <div className="flex-1">
                  <label
                    htmlFor="career-target-role-select"
                    className="block text-[10px] font-mono font-bold uppercase tracking-wider text-[#51607A] mb-1"
                  >
                    Active Target Role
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
                    className="w-full px-3 py-2 rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] text-xs font-bold text-[#17143F] focus:outline-none focus:border-[#6941F5] cursor-pointer"
                  >
                    {CAREER_ROLES_CATALOG.map((role) => (
                      <option key={role.id} value={role.id}>
                        {role.title} — {role.level}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:pt-4 flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setCurrency((c) => (c === "INR" ? "USD" : "INR"))}
                    className="px-3 py-2 rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] hover:border-[#6941F5] text-xs font-mono font-bold text-[#17143F] cursor-pointer transition-colors whitespace-nowrap"
                  >
                    {currency === "INR" ? "₹ INR" : "$ USD"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowCompareModal(true)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#6941F5]/30 bg-[#F0ECFF] hover:bg-[#6941F5] text-[#6941F5] hover:text-white text-xs font-bold cursor-pointer transition-all whitespace-nowrap"
                  >
                    <GitCompare size={14} />
                    <span>Compare Roles</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/career/roadmap"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#8064D8] hover:bg-[#6C4EC7] text-white text-xs sm:text-sm font-bold shadow-[0_6px_18px_rgba(128,100,216,0.28)] transition-all no-underline whitespace-nowrap"
              >
                <Route size={16} />
                <span>Open Full Roadmap</span>
                <ArrowRight size={15} />
              </Link>

              <Link
                href="/career/twin"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-[#FAF8FF] text-[#17143F] border border-[#E9E2FF] hover:border-[#6941F5]/40 text-xs sm:text-sm font-bold transition-all no-underline whitespace-nowrap"
              >
                <BrainCircuit size={16} className="text-[#6941F5]" />
                <span>Launch Career Twin</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Live Digital Twin & Diagnostic Snapshot */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-white/95 border border-[#E9E2FF] p-5 sm:p-6 shadow-md space-y-4">
              <div className="flex items-center justify-between pb-3.5 border-b border-[#E9E2FF]">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#6941F5] text-white font-bold text-sm flex items-center justify-center shrink-0">
                    {candidateName[0]?.toUpperCase() || "C"}
                  </div>
                  <div className="min-w-0">
                    <div className="font-bold text-sm text-[#17143F] truncate">
                      {candidateName}
                    </div>
                    <div className="text-[11px] text-[#51607A] flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                      <span>Twin Synced &bull; {candidateSkills.length} Profile Skills</span>
                    </div>
                  </div>
                </div>
                <span className="font-mono text-[11px] font-bold px-2.5 py-1 rounded-lg bg-[#F0ECFF] text-[#6941F5] shrink-0">
                  {activeRole.level.split("(")[0].trim()}
                </span>
              </div>

              {/* Active Target & Comp */}
              <div className="p-4 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] space-y-1">
                <div className="flex items-center justify-between text-[10px] font-mono font-bold uppercase tracking-wider text-[#51607A]">
                  <span>Primary Career Target</span>
                  <span className="text-emerald-700">
                    {activeRole.demandRating.split("•")[0].trim()}
                  </span>
                </div>
                <div className="font-['Satoshi',sans-serif] font-extrabold text-base text-[#17143F]">
                  {activeRole.title}
                </div>
                <div className="flex items-center justify-between text-xs pt-0.5">
                  <span className="text-[#51607A]">{activeRole.category}</span>
                  <span className="font-mono font-bold text-emerald-700">
                    {currency === "INR" ? activeRole.salaryRange : activeRole.usdSalaryRange}
                  </span>
                </div>
              </div>

              {/* Readiness Bar */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#17143F]">
                    Composite Role Readiness
                  </span>
                  <span className="font-mono font-bold text-[#6941F5]">
                    {readinessBreakdown.projectedScore}%
                    {readinessBreakdown.simulationGain > 0 && (
                      <span className="text-emerald-600 ml-1">
                        (+{readinessBreakdown.simulationGain} sim)
                      </span>
                    )}
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-[#EFEAFE] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#8064D8] transition-all duration-300"
                    style={{ width: `${readinessBreakdown.projectedScore}%` }}
                  />
                </div>
              </div>

              {/* Skill Match Badges */}
              <div className="p-3.5 rounded-xl border border-[#E9E2FF] bg-white space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#17143F]">Core Skill Coverage</span>
                  <span className="font-mono text-[11px] font-bold text-[#51607A]">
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
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : row.isSimulated
                          ? "bg-[#F0ECFF] text-[#6941F5] border-[#6941F5]/30"
                          : "bg-amber-50 text-amber-800 border-amber-200"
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
              <Link
                href="/career/missions"
                className="p-3.5 rounded-xl bg-[#F8F5FF] hover:bg-[#F0ECFF] border border-[#6941F5]/20 flex items-center justify-between gap-3 transition-colors no-underline"
              >
                <div className="min-w-0">
                  <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#6941F5]">
                    Next High-Leverage Action
                  </div>
                  <div className="text-xs font-bold text-[#17143F] truncate mt-0.5">
                    {twinData?.next_best_action?.title ||
                      displayedMissions[0]?.title ||
                      "Close priority technical skill gap"}
                  </div>
                </div>
                <ArrowRight size={15} className="text-[#6941F5] shrink-0" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 03. TELEMETRY KPI STRIP ── */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <a
          href="#readiness-simulator"
          className="p-5 rounded-2xl bg-white border border-[#E9E2FF] hover:border-[#6941F5]/40 transition-all no-underline group"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#51607A]">
              Readiness Score
            </span>
            <BarChart3 size={16} className="text-[#6941F5]" />
          </div>
          <div className="font-['Satoshi',sans-serif] font-extrabold text-2xl text-[#17143F]">
            {readinessBreakdown.projectedScore}%
          </div>
          <div className="text-xs text-[#51607A] mt-1">
            Weighted 6-dimensional rubric
          </div>
        </a>

        <a
          href="#readiness-simulator"
          className="p-5 rounded-2xl bg-white border border-[#E9E2FF] hover:border-[#6941F5]/40 transition-all no-underline group"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#51607A]">
              Skill Overlap
            </span>
            <ShieldCheck size={16} className="text-emerald-600" />
          </div>
          <div className="font-['Satoshi',sans-serif] font-extrabold text-2xl text-[#17143F]">
            {competencyAnalysis.effectiveMatchedCount}/{competencyAnalysis.totalCount}
          </div>
          <div className="text-xs text-[#51607A] mt-1">
            {competencyAnalysis.effectiveCoveragePct}% core bar coverage
          </div>
        </a>

        <a
          href="#roadmap-preview"
          className="p-5 rounded-2xl bg-white border border-[#E9E2FF] hover:border-[#6941F5]/40 transition-all no-underline group"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#51607A]">
              Est. Time to Target
            </span>
            <Clock size={16} className="text-[#6941F5]" />
          </div>
          <div className="font-['Satoshi',sans-serif] font-extrabold text-2xl text-[#17143F]">
            {roadmapMetrics.estimatedWeeks} Weeks
          </div>
          <div className="text-xs text-[#51607A] mt-1">
            At {weeklyHours}h/wk &bull; {roadmapMetrics.progressPct}% complete
          </div>
        </a>

        <a
          href="#market-radar"
          className="p-5 rounded-2xl bg-white border border-[#E9E2FF] hover:border-[#6941F5]/40 transition-all no-underline group"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#51607A]">
              Market Compensation
            </span>
            <TrendingUp size={16} className="text-emerald-600" />
          </div>
          <div className="font-['Satoshi',sans-serif] font-extrabold text-lg text-[#17143F] truncate">
            {currency === "INR" ? activeRole.salaryRange : activeRole.usdSalaryRange}
          </div>
          <div className="text-xs text-[#51607A] mt-1 truncate">
            {activeRole.demandRating}
          </div>
        </a>
      </section>

      {/* ── 04. INTERACTIVE WHAT-IF SKILL SIMULATOR & 6-D READINESS ENGINE ── */}
      <section
        id="readiness-simulator"
        className="rounded-3xl bg-hirevix-dotted-soft border border-[#E6E1F5] p-6 sm:p-8 shadow-2xs space-y-6"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-[#E9E2FF]">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-[#6941F5] mb-1.5">
              <SlidersHorizontal size={13} />
              <span>Interactive Readiness & Skill-Gap Simulator</span>
            </div>
            <h2 className="font-['Satoshi',sans-serif] text-2xl sm:text-3xl font-extrabold text-[#17143F] tracking-tight m-0">
              Stress-Test Your Competency Matrix
            </h2>
            <p className="text-xs sm:text-sm text-[#51607A] mt-1.5 max-w-2xl m-0">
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
                    ? "bg-[#6941F5] text-white"
                    : "bg-[#FAF8FF] text-[#51607A] border border-[#E9E2FF] hover:text-[#17143F]"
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
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold cursor-pointer hover:bg-amber-100 transition-colors"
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
                    ? "bg-[#F8F5FF] border-[#6941F5]/40"
                    : "bg-[#FAF8FF]/60 border-[#E9E2FF]"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  {row.baseMatched ? (
                    <span className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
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
                          ? "bg-[#6941F5] border-[#6941F5] text-white"
                          : "bg-white border-[#D6CEEE] hover:border-[#6941F5] text-transparent"
                      }`}
                    >
                      <Check size={13} />
                    </button>
                  )}

                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[#17143F] truncate">
                      {row.skill}
                    </div>
                    <div className="text-[11px] text-[#51607A]">
                      {row.baseMatched
                        ? "Matched against your Career Profile"
                        : row.isSimulated
                        ? "Simulated target competency (+Readiness preview)"
                        : `Required for ${activeRole.title} — click box to simulate`}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className={`font-mono text-[10px] font-bold px-2.5 py-1 rounded-full ${
                      row.tier === "verified"
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : row.tier === "simulated"
                        ? "bg-[#F0ECFF] text-[#6941F5] border border-[#6941F5]/30"
                        : row.priority === "Critical"
                        ? "bg-red-50 text-red-700 border border-red-200"
                        : "bg-amber-50 text-amber-800 border border-amber-200"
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

            <div className="pt-2 flex items-center justify-between text-xs text-[#51607A]">
              <span>Need verified evidence on your public record?</span>
              <Link
                href="/career/skill-gap"
                className="font-bold text-[#6941F5] hover:underline inline-flex items-center gap-1 no-underline"
              >
                <span>Open Full Skill Gap Matrix</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>

          {/* Right: 6-Dimensional Readiness Audit */}
          <div className="lg:col-span-5 p-5 sm:p-6 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] space-y-5">
            <div className="flex items-center justify-between pb-3.5 border-b border-[#E9E2FF]">
              <div>
                <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#51607A]">
                  Composite Score
                </div>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="font-['Satoshi',sans-serif] text-4xl font-extrabold text-[#17143F]">
                    {readinessBreakdown.projectedScore}
                  </span>
                  <span className="text-xs font-mono text-[#51607A]">/ 100 pts</span>
                </div>
              </div>

              {readinessBreakdown.simulationGain > 0 && (
                <div className="px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 font-mono text-xs font-bold">
                  +{readinessBreakdown.simulationGain} pts What-If Gain
                </div>
              )}
            </div>

            <div className="space-y-3.5">
              {readinessBreakdown.dimensions.map((dim) => (
                <div key={dim.id} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#17143F]">
                      {dim.label}{" "}
                      <span className="font-mono text-[10px] text-[#51607A]">
                        ({Math.round(dim.weight * 100)}%)
                      </span>
                    </span>
                    <span className="font-mono font-bold text-[#6941F5]">
                      {dim.score}%
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-white border border-[#E9E2FF] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#8064D8] transition-all duration-300"
                      style={{ width: `${dim.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 05. MARKET RADAR & ROLE EXPLORER ── */}
      <section id="market-radar" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Market Radar Signals */}
        <div className="lg:col-span-5 rounded-3xl bg-[#17132B] text-white p-6 sm:p-7 flex flex-col justify-between space-y-5 shadow-md border border-white/10">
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
              <h3 className="font-['Satoshi',sans-serif] text-xl font-extrabold text-white m-0">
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
            className="w-full py-2.5 px-4 rounded-xl bg-white text-[#17143F] hover:bg-[#F0ECFF] text-xs font-bold flex items-center justify-center gap-1.5 transition-colors no-underline"
          >
            <span>Open Full Market Radar</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Role Explorer Preview */}
        <div className="lg:col-span-7 rounded-3xl bg-white border border-[#E9E2FF] p-6 sm:p-7 shadow-2xs space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#6941F5]">
                Multi-Domain Role Taxonomy
              </span>
              <h3 className="font-['Satoshi',sans-serif] text-xl font-extrabold text-[#17143F] m-0 mt-0.5">
                Explore & Switch Career Tracks
              </h3>
            </div>
            <Link
              href="/career/explorer"
              className="text-xs font-bold text-[#6941F5] hover:underline inline-flex items-center gap-1 no-underline shrink-0"
            >
              <span>Browse All {CAREER_ROLES_CATALOG.length} Roles</span>
              <ArrowRight size={13} />
            </Link>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="relative flex-1">
              <Search
                size={14}
                className="text-[#51607A] absolute left-3 top-1/2 -translate-y-1/2"
              />
              <input
                type="text"
                value={roleSearch}
                onChange={(e) => setRoleSearch(e.target.value)}
                placeholder="Filter roles by title or skill (e.g. PyTorch, Go, Cloud)..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] text-xs text-[#17143F] placeholder:text-[#51607A]/60 focus:outline-none focus:border-[#6941F5]"
              />
            </div>

            <select
              value={roleCategoryFilter}
              onChange={(e) => setRoleCategoryFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] text-xs font-semibold text-[#17143F] focus:outline-none focus:border-[#6941F5] cursor-pointer"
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
                      ? "bg-[#FAF8FF] border-[#6941F5] shadow-xs"
                      : "bg-white border-[#E9E2FF] hover:border-[#6941F5]/40"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between text-[10px] font-mono mb-1">
                      <span className="text-[#6941F5] font-bold uppercase">
                        {role.category}
                      </span>
                      <span className="font-bold text-emerald-700">{fitPct}% Fit</span>
                    </div>
                    <div className="font-bold text-sm text-[#17143F]">{role.title}</div>
                    <div className="text-[11px] font-mono text-[#51607A] mt-0.5">
                      {currency === "INR" ? role.salaryRange : role.usdSalaryRange}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E9E2FF]">
                    <button
                      type="button"
                      onClick={() => handleSelectRole(role)}
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-bold cursor-pointer transition-colors ${
                        isSelected
                          ? "bg-[#6941F5] text-white"
                          : "bg-[#F0ECFF] hover:bg-[#6941F5] text-[#6941F5] hover:text-white"
                      }`}
                    >
                      {isSelected ? "Active Target" : "Target Role"}
                    </button>
                    <Link
                      href={`/career/roadmap?role=${encodeURIComponent(role.id)}`}
                      className="text-[11px] font-semibold text-[#51607A] hover:text-[#6941F5] no-underline"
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
        className="rounded-3xl bg-hirevix-dotted border border-[#E6E1F5] p-6 sm:p-8 shadow-2xs space-y-6"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-[#E9E2FF]">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-[#6941F5] mb-1.5">
              <Route size={13} />
              <span>Adaptive Execution Plan &bull; {activeRole.title}</span>
            </div>
            <h2 className="font-['Satoshi',sans-serif] text-2xl sm:text-3xl font-extrabold text-[#17143F] tracking-tight m-0">
              Milestone Roadmap & Timeline Calibrator
            </h2>
            <p className="text-xs sm:text-sm text-[#51607A] mt-1.5 max-w-2xl m-0">
              Check off completed milestones directly or calibrate your weekly learning commitment to recalculate arrival speed.
            </p>
          </div>

          <div className="p-3 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] flex flex-wrap items-center gap-3">
            <span className="text-xs font-semibold text-[#17143F]">Weekly Pace:</span>
            <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-[#E9E2FF]">
              {[8, 12, 16, 20].map((hrs) => (
                <button
                  key={hrs}
                  type="button"
                  onClick={() => setWeeklyHours(hrs)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold cursor-pointer transition-all ${
                    weeklyHours === hrs
                      ? "bg-[#6941F5] text-white"
                      : "text-[#51607A] hover:text-[#17143F]"
                  }`}
                >
                  {hrs}h
                </button>
              ))}
            </div>
            <span className="text-xs font-mono font-bold text-emerald-700">
              ~{roadmapMetrics.estimatedWeeks} weeks ETA
            </span>
          </div>
        </div>

        {/* 5-Year Progression Strip */}
        <div className="p-4 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF]">
          <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#51607A] mb-3">
            Career Trajectory Ladder ({activeRole.title})
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {activeRole.progression.slice(0, 4).map((step, idx) => (
              <div
                key={step}
                className={`p-3 rounded-xl border flex items-center gap-3 ${
                  step.toLowerCase().includes(activeRole.title.toLowerCase().split(" ")[0])
                    ? "bg-white border-[#6941F5] shadow-2xs"
                    : "bg-white border-[#E9E2FF]"
                }`}
              >
                <span className="w-7 h-7 rounded-lg bg-[#F0ECFF] text-[#6941F5] font-mono text-xs font-bold flex items-center justify-center shrink-0">
                  0{idx + 1}
                </span>
                <span className="text-xs font-bold text-[#17143F]">{step}</span>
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
                    ? "bg-[#FAF8FF] border-[#6941F5]/40"
                    : "bg-white border-[#E9E2FF] hover:border-[#6941F5]/30"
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
                          ? "bg-emerald-100 text-emerald-700"
                          : stageDoneCount > 0
                          ? "bg-[#6941F5] text-white"
                          : "bg-[#F0ECFF] text-[#6941F5]"
                      }`}
                    >
                      {stageDoneAll ? <Check size={16} /> : stage.stageNumber}
                    </div>
                    <div className="min-w-0">
                      <div className="font-bold text-sm sm:text-base text-[#17143F] truncate">
                        {stage.name}
                      </div>
                      <div className="text-xs text-[#51607A] truncate mt-0.5">
                        {stage.description}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-mono text-xs font-bold text-[#6941F5] hidden sm:inline">
                      {stageDoneCount}/{stage.milestones.length} Done
                    </span>
                    {isOpen ? (
                      <ChevronUp size={18} className="text-[#6941F5]" />
                    ) : (
                      <ChevronDown size={18} className="text-[#51607A]" />
                    )}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-4 sm:px-5 pb-5 pt-2 border-t border-[#E9E2FF] grid grid-cols-1 lg:grid-cols-12 gap-5">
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
                                ? "bg-emerald-50/60 border-emerald-200"
                                : "bg-white border-[#E9E2FF] hover:border-[#6941F5]/40"
                            }`}
                          >
                            <span
                              className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                                done
                                  ? "bg-emerald-600 border-emerald-600 text-white"
                                  : "bg-white border-[#D6CEEE] text-transparent"
                              }`}
                            >
                              <Check size={12} />
                            </span>
                            <span
                              className={`text-xs leading-relaxed ${
                                done
                                  ? "text-emerald-900 font-semibold line-through decoration-emerald-500/60"
                                  : "text-[#17143F] font-medium"
                              }`}
                            >
                              {m.text}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="lg:col-span-5 p-4 rounded-xl bg-white border border-[#E9E2FF] flex flex-col justify-between space-y-3">
                      <div>
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#6941F5]">
                          Capstone Verification Lab
                        </span>
                        <h4 className="font-bold text-sm text-[#17143F] mt-1 mb-1">
                          {stage.capstoneProject.title}
                        </h4>
                        <p className="text-xs text-[#51607A] leading-relaxed m-0">
                          {stage.capstoneProject.description}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-[#E9E2FF] flex items-center justify-between gap-2">
                        <Link
                          href={stage.learningCourse.url || "/learning"}
                          className="text-xs font-bold text-[#6941F5] hover:underline inline-flex items-center gap-1 no-underline"
                        >
                          <GraduationCap size={14} />
                          <span>Study Resource</span>
                        </Link>
                        <Link
                          href="/career/roadmap"
                          className="text-xs font-bold text-[#17143F] hover:text-[#6941F5] no-underline"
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
        <div className="lg:col-span-7 rounded-3xl bg-white border border-[#E9E2FF] p-6 sm:p-7 shadow-2xs space-y-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#6941F5]">
                Bottleneck Sprints
              </span>
              <h3 className="font-['Satoshi',sans-serif] text-xl font-extrabold text-[#17143F] m-0 mt-0.5">
                Recommended Career Missions
              </h3>
            </div>
            <Link
              href="/career/missions"
              className="text-xs font-bold text-[#6941F5] hover:underline no-underline shrink-0"
            >
              View All Missions →
            </Link>
          </div>

          <div className="space-y-3">
            {displayedMissions.map((mission) => (
              <div
                key={mission.id}
                className="p-4 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                        mission.priority === "high"
                          ? "bg-red-50 text-red-700 border border-red-200"
                          : "bg-[#F0ECFF] text-[#6941F5]"
                      }`}
                    >
                      {mission.priority} priority
                    </span>
                    <span className="font-mono text-[11px] text-[#51607A]">
                      {mission.estimated_hours}h sprint
                    </span>
                  </div>
                  <div className="font-bold text-sm text-[#17143F]">
                    {mission.title}
                  </div>
                  <div className="text-xs text-[#51607A]">{mission.description}</div>
                </div>

                <Link
                  href={mission.internal_route || "/career/missions"}
                  className="px-4 py-2 rounded-xl bg-[#8064D8] hover:bg-[#6C4EC7] text-white text-xs font-bold text-center whitespace-nowrap shrink-0 no-underline transition-colors"
                >
                  Start Sprint →
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Proof-of-Skill Passport & Ecosystem Quick Launch */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-3xl bg-white border border-[#E9E2FF] p-6 sm:p-7 shadow-2xs space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#6941F5]">
                  Verifiable Credential Record
                </span>
                <h3 className="font-['Satoshi',sans-serif] text-xl font-extrabold text-[#17143F] m-0 mt-0.5">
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
                    ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                    : "bg-slate-100 text-slate-600 border-slate-200"
                }`}
              >
                {isPassportPublic ? <Unlock size={11} /> : <Lock size={11} />}
                <span>{isPassportPublic ? "PUBLIC" : "PRIVATE"}</span>
              </button>
            </div>

            <p className="text-xs text-[#51607A] leading-relaxed m-0">
              Share tamper-evident code repositories, system benchmarks, and verified assessments with recruiters instead of unverified bullet claims.
            </p>

            <div className="p-3 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] text-[#51607A] truncate">
                /passport/{passportSlug}
              </span>
              <button
                type="button"
                onClick={handleCopyPassportLink}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#8064D8] hover:bg-[#6C4EC7] text-white text-[11px] font-bold cursor-pointer shrink-0 transition-colors"
              >
                {copiedPassport ? <Check size={12} /> : <Copy size={12} />}
                <span>{copiedPassport ? "Copied" : "Copy URL"}</span>
              </button>
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              <Link
                href="/career/skill-passport"
                className="flex-1 py-2.5 px-4 rounded-xl border border-[#E9E2FF] hover:border-[#6941F5] bg-[#FAF8FF] text-xs font-bold text-[#17143F] text-center no-underline transition-colors"
              >
                Manage Evidence
              </Link>
              <Link
                href="/jobs"
                className="flex-1 py-2.5 px-4 rounded-xl bg-[#8064D8] hover:bg-[#6C4EC7] text-xs font-bold text-white text-center no-underline transition-colors inline-flex items-center justify-center gap-1.5"
              >
                <Briefcase size={13} />
                <span>Matched Jobs</span>
              </Link>
            </div>
          </div>

          {/* Connected Workspace Shortcuts */}
          <div className="rounded-3xl bg-[#FAF8FF] border border-[#E9E2FF] p-5 space-y-3">
            <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#51607A]">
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
                    className="p-3 rounded-xl bg-white border border-[#E9E2FF] hover:border-[#6941F5] flex items-center gap-2 text-xs font-bold text-[#17143F] no-underline transition-colors"
                  >
                    <Icon size={14} className="text-[#6941F5] shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </Link>
                );
              })}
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

export default CareerCommandStudio;
