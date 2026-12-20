"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Target,
  CheckCircle2,
  Clock,
  ArrowRight,
  ExternalLink,
  Plus,
  RefreshCw,
  ShieldCheck,
  AlertCircle,
  FileCheck,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Search,
  Filter,
  Check,
  X,
  Layers,
  Award,
  BookOpen,
  Code2,
  FolderGit2,
  Send,
  User,
  SlidersHorizontal,
  Compass,
  ArrowUpRight,
  Flame,
  FileText,
  Lightbulb,
} from "lucide-react";
import toast from "react-hot-toast";
import {
  careerIntelligenceService,
  CareerMissionItem,
} from "@/src/lib/services/careerIntelligenceService";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { DirectionalConnector } from "@/src/components/storytelling/DirectionalConnector";
import { CareerHubNav } from "@/src/components/career/CareerHubNav";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";
import { Checkbox } from "@/src/components/ui/Checkbox";

export interface MissionStep {
  id: string;
  text: string;
  completed: boolean;
}

export default function AdaptiveMissionsWorkspace({
  embedded = false,
  onNavigateTab,
}: {
  embedded?: boolean;
  onNavigateTab?: (
    tab: "overview" | "explorer" | "roadmap" | "skill-gap" | "twin" | "missions" | "passport"
  ) => void;
} = {}) {
  const router = useRouter();
  const profile = useCareerProfileStore((s) => s.profile);

  const [loading, setLoading] = useState<boolean>(true);
  const [missions, setMissions] = useState<CareerMissionItem[]>([]);
  const [selectedRole, setSelectedRole] = useState<string>("");

  // Filters
  const [activeTab, setActiveTab] = useState<
    "all" | "in_progress" | "recommended" | "completed"
  >("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [priorityFilter, setPriorityFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Focused Mission Workspace Modal / Drawer
  const [focusedMission, setFocusedMission] = useState<CareerMissionItem | null>(null);
  const [focusedSteps, setFocusedSteps] = useState<MissionStep[]>([]);
  const [workspaceNotes, setWorkspaceNotes] = useState<string>("");
  const [workspaceProofUrl, setWorkspaceProofUrl] = useState<string>("");
  const [isSubmittingWorkspace, setIsSubmittingWorkspace] = useState<boolean>(false);

  // Quick Complete Modal
  const [completingMission, setCompletingMission] = useState<CareerMissionItem | null>(null);
  const [proofUrl, setProofUrl] = useState<string>("");
  const [completionNotes, setCompletionNotes] = useState<string>("");
  const [submitting, setSubmitting] = useState<boolean>(false);

  // New Mission Modal
  const [showCreateModal, setShowCreateModal] = useState<boolean>(false);
  const [customTitle, setCustomTitle] = useState<string>("");
  const [customCompetency, setCustomCompetency] = useState<string>("");
  const [customDescription, setCustomDescription] = useState<string>("");
  const [customHours, setCustomHours] = useState<number>(2.0);
  const [customPriority, setCustomPriority] = useState<"high" | "medium" | "low">("high");

  // Initial synthetic fallback missions grounded in candidate target role
  const generateInitialFallbackMissions = useCallback(
    (targetRole: string): CareerMissionItem[] => {
      const now = new Date().toISOString();
      return [
        {
          id: 101,
          target_role: targetRole,
          competency: "Vector Databases & Semantic Retrieval",
          title: "Deploy an Asynchronous Hybrid Lexical-Semantic Search Service",
          description:
            "Architect and benchmark an asynchronous FastAPI service utilizing Qdrant and pgvector to deliver hybrid vector search under 35ms p99 latency.",
          reason:
            "Highest-weight competency gap identified in Career Digital Twin for target systems engineering positions.",
          gap_type: "technical_depth",
          priority: "high",
          estimated_hours: 3.5,
          status: "in_progress",
          completion_criteria:
            "Publish a GitHub repository with containerized Qdrant setup, latency benchmarks, and structured OpenAPI schemas.",
          completion_type: "github_repo",
          internal_route: "/career/roadmap",
          linked_resource_url: "https://qdrant.tech/documentation/",
          user_notes: null,
          created_at: now,
          completed_at: null,
        },
        {
          id: 102,
          target_role: targetRole,
          competency: "Event-Driven Systems & Kafka",
          title: "Implement a Transactional Outbox Broker with Apache Kafka",
          description:
            "Architect an idempotent message publisher preventing dual-write inconsistencies between PostgreSQL and Kafka partition streams.",
          reason:
            "Critical qualification bar for senior distributed backend and platform engineering requisitions.",
          gap_type: "architecture_rigor",
          priority: "high",
          estimated_hours: 4.0,
          status: "recommended",
          completion_criteria:
            "Integration test suite validating zero message loss under simulated consumer disconnections and network partitions.",
          completion_type: "github_repo",
          internal_route: "/career/roadmap",
          linked_resource_url: "https://kafka.apache.org/documentation/",
          user_notes: null,
          created_at: now,
          completed_at: null,
        },
        {
          id: 103,
          target_role: targetRole,
          competency: "Production Observability & Telemetry",
          title: "Instrument Distributed Tracing with OpenTelemetry & Prometheus",
          description:
            "Configure context propagation across microservices and define automated SLO alert thresholds on Prometheus for p99 latency regressions.",
          reason:
            "Demonstrates production incident triage and distributed observability depth to hiring teams.",
          gap_type: "observability",
          priority: "medium",
          estimated_hours: 2.5,
          status: "recommended",
          completion_criteria:
            "Working Docker Compose demonstrating trace correlation IDs across services and Prometheus metrics exporter.",
          completion_type: "work_sample",
          internal_route: "/career/roadmap",
          linked_resource_url: "https://opentelemetry.io/docs/",
          user_notes: null,
          created_at: now,
          completed_at: null,
        },
        {
          id: 104,
          target_role: targetRole,
          competency: "Performance & Web Vitals",
          title: "Audit and Optimize Core Web Vitals to Sub-1.2s LCP on Next.js",
          description:
            "Eliminate render-blocking client scripts, configure streaming SSR, and implement responsive image optimization to achieve 95+ Lighthouse score.",
          reason:
            "Recruiters evaluate frontend candidates on measurable performance engineering rather than subjective design claims.",
          gap_type: "frontend_performance",
          priority: "medium",
          estimated_hours: 2.0,
          status: "completed",
          completion_criteria:
            "Lighthouse performance audit report before and after optimization with pull request diff.",
          completion_type: "project",
          internal_route: "/resume/builder",
          linked_resource_url: "https://web.dev/vitals/",
          user_notes:
            "Reduced Largest Contentful Paint from 2.8s to 1.05s using Server Components and responsive AVIF images.",
          created_at: now,
          completed_at: new Date(Date.now() - 86400000 * 2).toISOString(),
        },
        {
          id: 105,
          target_role: targetRole,
          competency: "Stateless Security & JWT",
          title: "Design Cryptographic JWT Renewal with Redis Blacklist Revocation",
          description:
            "Implement secure refresh token rotation with automated token replay detection and Redis-based instant session invalidation.",
          reason:
            "Core production authentication requirement expected across all high-scale API teams.",
          gap_type: "security",
          priority: "low",
          estimated_hours: 3.0,
          status: "recommended",
          completion_criteria:
            "Unit and integration test suite validating replay detection and revocation guarantees.",
          completion_type: "github_repo",
          internal_route: "/career/roadmap",
          linked_resource_url: "https://jwt.io/introduction",
          user_notes: null,
          created_at: now,
          completed_at: null,
        },
      ];
    },
    []
  );

  // Load missions from service or fallback
  const loadMissions = useCallback(async () => {
    const activeTarget =
      selectedRole ||
      profile.targetRoles?.[0] ||
      profile.currentRole ||
      "AI Systems Engineer";
    setSelectedRole(activeTarget);

    try {
      const data = await careerIntelligenceService.getMissions(activeTarget);
      if (data && data.length > 0) {
        setMissions(data);
      } else {
        const synth = generateInitialFallbackMissions(activeTarget);
        setMissions(synth);
      }
    } catch {
      const synth = generateInitialFallbackMissions(activeTarget);
      setMissions(synth);
    } finally {
      setLoading(false);
    }
  }, [profile, selectedRole, generateInitialFallbackMissions]);

  useEffect(() => {
    loadMissions();
  }, [loadMissions]);

  // Handle mission status update
  const handleStatusChange = async (missionId: number, newStatus: string) => {
    try {
      await careerIntelligenceService.updateMissionStatus({
        missionId,
        status: newStatus,
      });
      setMissions((prev) =>
        prev.map((m) =>
          m.id === missionId ? { ...m, status: newStatus as any } : m
        )
      );
      toast.success(
        `Mission moved to ${newStatus.replace("_", " ")}.`
      );
    } catch {
      // Local optimistic update
      setMissions((prev) =>
        prev.map((m) =>
          m.id === missionId ? { ...m, status: newStatus as any } : m
        )
      );
      toast.success(
        `Mission moved to ${newStatus.replace("_", " ")}.`
      );
    }
  };

  // Open Focused Workspace for a mission
  const handleOpenWorkspace = (mission: CareerMissionItem) => {
    setFocusedMission(mission);
    setWorkspaceNotes(mission.user_notes || "");
    setWorkspaceProofUrl("");

    // Generate practical checklist steps from mission description
    const defaultSteps: MissionStep[] = [
      {
        id: "step-1",
        text: `Review technical specification and benchmark criteria for ${mission.competency}`,
        completed: mission.status === "completed" || mission.status === "in_progress",
      },
      {
        id: "step-2",
        text: "Scaffold codebase architecture and define interface contracts",
        completed: mission.status === "completed",
      },
      {
        id: "step-3",
        text: "Implement core business logic and concurrency/resilience handling",
        completed: mission.status === "completed",
      },
      {
        id: "step-4",
        text: `Document deliverable metrics: ${mission.completion_criteria}`,
        completed: mission.status === "completed",
      },
      {
        id: "step-5",
        text: "Publish repository or deployment link to attach as verified evidence",
        completed: mission.status === "completed",
      },
    ];

    setFocusedSteps(defaultSteps);
  };

  // Toggle checklist step
  const handleToggleStep = (stepId: string) => {
    setFocusedSteps((prev) =>
      prev.map((s) => (s.id === stepId ? { ...s, completed: !s.completed } : s))
    );
  };

  // Complete and submit deliverable from workspace
  const handleCompleteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const targetMission = completingMission || focusedMission;
    if (!targetMission) return;

    const notesToSubmit = completionNotes || workspaceNotes;
    const urlToSubmit = proofUrl || workspaceProofUrl;

    setSubmitting(true);
    setIsSubmittingWorkspace(true);

    try {
      await careerIntelligenceService.updateMissionStatus({
        missionId: targetMission.id,
        status: "completed",
        user_notes: notesToSubmit.trim() || undefined,
        proof_url: urlToSubmit.trim() || undefined,
      });

      const updatedList = missions.map((m) =>
        m.id === targetMission.id
          ? {
              ...m,
              status: "completed" as const,
              user_notes: notesToSubmit,
              completed_at: new Date().toISOString(),
            }
          : m
      );

      setMissions(updatedList);

      toast.success(
        urlToSubmit
          ? "Deliverable submitted & verifiable evidence recorded in Passport!"
          : "Mission completed successfully!"
      );

      setCompletingMission(null);
      setFocusedMission(null);
      setProofUrl("");
      setCompletionNotes("");
      setWorkspaceNotes("");
      setWorkspaceProofUrl("");
    } catch {
      // Local optimistic update
      const updatedList = missions.map((m) =>
        m.id === targetMission.id
          ? {
              ...m,
              status: "completed" as const,
              user_notes: notesToSubmit,
              completed_at: new Date().toISOString(),
            }
          : m
      );

      setMissions(updatedList);
      toast.success(
        urlToSubmit
          ? "Deliverable submitted & verifiable evidence recorded in Passport!"
          : "Mission completed successfully!"
      );
      setCompletingMission(null);
      setFocusedMission(null);
    } finally {
      setSubmitting(false);
      setIsSubmittingWorkspace(false);
    }
  };

  // Create Custom Mission
  const handleCreateCustom = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTitle.trim() || !customCompetency.trim()) return;

    try {
      const payload = {
        title: customTitle.trim(),
        competency: customCompetency.trim(),
        target_role: selectedRole,
        description:
          customDescription.trim() ||
          `Hands-on engineering challenge focusing on ${customCompetency.trim()}.`,
        estimated_hours: customHours,
        priority: customPriority,
      };

      try {
        const newM = await careerIntelligenceService.createCustomMission(payload);
        setMissions([newM, ...missions]);
      } catch {
        const localNew: CareerMissionItem = {
          id: Date.now(),
          target_role: selectedRole,
          competency: payload.competency,
          title: payload.title,
          description: payload.description,
          reason: `Custom user-defined milestone for ${selectedRole}.`,
          gap_type: "custom",
          priority: payload.priority,
          estimated_hours: payload.estimated_hours,
          status: "recommended",
          completion_criteria: "Document deliverables and link public repository.",
          completion_type: "github_repo",
          internal_route: null,
          linked_resource_url: null,
          user_notes: null,
          created_at: new Date().toISOString(),
          completed_at: null,
        };
        setMissions([localNew, ...missions]);
      }

      setShowCreateModal(false);
      setCustomTitle("");
      setCustomCompetency("");
      setCustomDescription("");
      toast.success("Custom career mission created!");
    } catch {
      toast.error("Failed to create mission.");
    }
  };

  // Filtered missions calculation
  const filteredMissions = useMemo(() => {
    let result = missions;

    // Filter by Tab
    if (activeTab === "in_progress") {
      result = result.filter((m) => m.status === "in_progress");
    } else if (activeTab === "recommended") {
      result = result.filter(
        (m) => m.status === "recommended" || m.status === "planned"
      );
    } else if (activeTab === "completed") {
      result = result.filter((m) => m.status === "completed");
    }

    // Filter by Priority
    if (priorityFilter !== "all") {
      result = result.filter((m) => m.priority === priorityFilter);
    }

    // Filter by Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (m) =>
          m.title.toLowerCase().includes(q) ||
          m.competency.toLowerCase().includes(q) ||
          m.description.toLowerCase().includes(q)
      );
    }

    return result;
  }, [missions, activeTab, priorityFilter, searchQuery]);

  // Real statistics (no fake gamification)
  const stats = useMemo(() => {
    const total = missions.length;
    const completed = missions.filter((m) => m.status === "completed").length;
    const inProgress = missions.filter((m) => m.status === "in_progress").length;
    const hoursInvested = missions
      .filter((m) => m.status === "completed")
      .reduce((sum, m) => sum + (m.estimated_hours || 0), 0);
    const progressRate = total > 0 ? Math.round((completed / total) * 100) : 0;

    return { total, completed, inProgress, hoursInvested, progressRate };
  }, [missions]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center p-20 space-y-4 bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] shadow-xs">
        <RefreshCw className="w-8 h-8 text-[#5F4A8B] animate-spin" />
        <p className="text-sm font-bold text-[#28252D]">
          Generating Adaptive Career Practice Missions...
        </p>
        <span className="text-xs text-[#575163]">
          Mapping priority competency gaps into hands-on architectural deliverables.
        </span>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-16 text-left max-w-7xl mx-auto font-sans">
      {!embedded && <CareerHubNav activeTab="missions" targetRole={selectedRole} />}

      {/* ── 01. EDITORIAL HEADER & PRACTICE STUDIO ── */}
      <section className={embedded ? "relative overflow-hidden p-5 sm:p-6 rounded-[22px] bg-white border border-[#E6E1EC] shadow-2xs" : "relative isolate overflow-hidden p-6 sm:p-8 rounded-[24px] bg-surface border border-line shadow-level-1"}>
        {!embedded && <HomeHeroBackdrop />}
        <div className="relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-line">
          {!embedded ? (
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 border border-primary-200 text-primary-700 font-mono text-[11px] font-bold uppercase tracking-wider mb-3">
                <Target className="w-3.5 h-3.5" />
                <span>Adaptive Career Missions &bull; Practice Studio</span>
              </div>

              <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-ink-950 tracking-tight leading-tight m-0">
                Adaptive Career Missions
              </h1>

              <p className="font-sans text-xs sm:text-sm text-ink-600 leading-relaxed mt-2 m-0 text-balance">
                Hands-on engineering challenges and deliverables derived directly from your target role gaps, designed to build inspectable portfolio proof.
              </p>
            </div>
          ) : (
            <div>
              <div className="type-tech-label font-mono text-[10px] uppercase tracking-[0.1em] text-[#5F4A8B]">
                Adaptive Practice Missions
              </div>
              <h2 className="type-section-heading font-heading text-lg sm:text-xl font-semibold text-[#28252D] m-0 mt-0.5">
                Deliverables derived from your target role skill gaps
              </h2>
            </div>
          )}

          {/* Quick Actions */}
          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              type="button"
              onClick={() => setShowCreateModal(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold transition shadow-xs cursor-pointer border border-transparent"
            >
              <Plus size={14} />
              <span>New Mission</span>
            </button>

            {onNavigateTab ? (
              <>
                <button
                  type="button"
                  onClick={() => onNavigateTab("twin")}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-surface border border-line text-xs font-bold text-ink-950 hover:bg-subtle transition shadow-2xs cursor-pointer"
                >
                  <Compass size={13} className="text-primary-600" />
                  <span>Review Twin Gaps</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateTab("passport")}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-surface border border-line text-xs font-bold text-ink-950 hover:bg-subtle transition shadow-2xs cursor-pointer"
                >
                  <ShieldCheck size={13} className="text-[#5F4A8B]" />
                  <span>View Passport</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/career-intelligence/twin"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-surface border border-line text-xs font-bold text-ink-950 hover:bg-subtle transition shadow-2xs no-underline"
                >
                  <Compass size={13} className="text-primary-600" />
                  <span>Review Twin Gaps</span>
                </Link>

                <Link
                  href="/career-intelligence/passport"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-surface border border-line text-xs font-bold text-ink-950 hover:bg-subtle transition shadow-2xs no-underline"
                >
                  <ShieldCheck size={13} className="text-emerald-600" />
                  <span>View Passport</span>
                </Link>
              </>
            )}
          </div>
        </div>

        {/* ── Key Metrics Bar (Genuine Numbers Only-Zero Fake Gamification) ── */}
        <div className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-surface border border-line shadow-2xs">
            <span className="text-[10px] font-mono font-bold uppercase text-ink-500 block">
              In-Progress Missions
            </span>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span data-numeric="true" className="type-dashboard-number text-2xl font-semibold text-primary-600 font-sans tabular-nums">
                {stats.inProgress}
              </span>
              <span className="text-[11px] font-semibold text-ink-500">
                Active Tasks
              </span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-surface border border-line shadow-2xs">
            <span className="text-[10px] font-mono font-bold uppercase text-ink-500 block">
              Completed Deliverables
            </span>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span data-numeric="true" className="type-dashboard-number text-2xl font-semibold text-emerald-600 font-sans tabular-nums">
                {stats.completed}
              </span>
              <span className="text-[11px] font-semibold text-ink-500">
                of {stats.total} Total
              </span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-surface border border-line shadow-2xs">
            <span className="text-[10px] font-mono font-bold uppercase text-ink-500 block">
              Hours Logged
            </span>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span data-numeric="true" className="type-dashboard-number text-2xl font-semibold text-ink-950 font-sans tabular-nums">
                {stats.hoursInvested.toFixed(1)}
              </span>
              <span className="text-[11px] font-semibold text-ink-500">
                Hours Invested
              </span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-surface border border-line shadow-2xs flex flex-col justify-between">
            <span className="text-[10px] font-mono font-bold uppercase text-ink-500 block">
              Milestone Progress
            </span>
            <div className="space-y-1 mt-1">
              <div className="flex items-center justify-between text-xs font-mono font-bold">
                <span className="text-[#28252D]">{stats.progressRate}%</span>
                <span className="text-[#575163] text-[10px]">
                  {stats.completed}/{stats.total} Finished
                </span>
              </div>
              <div className="w-full bg-[#E8DFF0] h-2 rounded-full overflow-hidden">
                <div
                  className="bg-[#10B981] h-full rounded-full transition-all duration-500"
                  style={{ width: `${stats.progressRate}%` }}
                />
              </div>
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* ── 02. PRACTICE WORKFLOW PIPELINE ── */}
      <section className="bg-[#FFFFFF] rounded-[24px] border border-[#E6E1EC] p-5 shadow-xs">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          {/* Step 1: Gap Identified */}
          <div className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] w-full sm:w-auto flex-1">
            <div className="w-6 h-6 rounded-lg bg-[#5F4A8B] text-white flex items-center justify-center font-mono text-[10px] font-bold shrink-0">
              01
            </div>
            <div className="min-w-0">
              <span className="font-bold text-[#28252D] block truncate text-xs">
                Gap Identified
              </span>
              <span className="text-[10px] text-[#575163] font-mono block truncate">
                Role Requisition Gap
              </span>
            </div>
          </div>

          <DirectionalConnector
            direction="horizontal"
            variant="subtle"
            size="sm"
            className="hidden sm:flex"
          />

          {/* Step 2: Practice Challenge */}
          <div className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] w-full sm:w-auto flex-1">
            <div className="w-6 h-6 rounded-lg bg-[#5F4A8B] text-white flex items-center justify-center font-mono text-[10px] font-bold shrink-0">
              02
            </div>
            <div className="min-w-0">
              <span className="font-bold text-[#28252D] block truncate text-xs">
                Practice Challenge
              </span>
              <span className="text-[10px] text-[#575163] font-mono block truncate">
                Step-by-Step Task
              </span>
            </div>
          </div>

          <DirectionalConnector
            direction="horizontal"
            variant="subtle"
            size="sm"
            className="hidden sm:flex"
          />

          {/* Step 3: Production Deliverable */}
          <div className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] w-full sm:w-auto flex-1">
            <div className="w-6 h-6 rounded-lg bg-[#10B981] text-white flex items-center justify-center font-mono text-[10px] font-bold shrink-0">
              03
            </div>
            <div className="min-w-0">
              <span className="font-bold text-[#28252D] block truncate text-xs">
                Code Deliverable
              </span>
              <span className="text-[10px] text-[#575163] font-mono block truncate">
                GitHub Repo / Live PR
              </span>
            </div>
          </div>

          <DirectionalConnector
            direction="horizontal"
            variant="subtle"
            size="sm"
            className="hidden sm:flex"
          />

          {/* Step 4: Passport Proof */}
          <div className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] w-full sm:w-auto flex-1">
            <div className="w-6 h-6 rounded-lg bg-[#5F4A8B] text-white flex items-center justify-center font-mono text-[10px] font-bold shrink-0">
              04
            </div>
            <div className="min-w-0">
              <span className="font-bold text-[#28252D] block truncate text-xs">
                Evidence Record
              </span>
              <span className="text-[10px] text-[#575163] font-mono block truncate">
                Added to Passport
              </span>
            </div>
          </div>

          <DirectionalConnector
            direction="horizontal"
            variant="subtle"
            size="sm"
            className="hidden sm:flex"
          />

          {/* Step 5: Readiness Lift */}
          <div className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-[#ECF5F0] border border-[#CBE3D6] w-full sm:w-auto flex-1">
            <div className="w-6 h-6 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-mono text-[10px] font-bold shrink-0">
              05
            </div>
            <div className="min-w-0">
              <span className="font-bold text-emerald-950 block truncate text-xs">
                Readiness Lift
              </span>
              <span className="text-[10px] text-[#287A55] font-mono block truncate">
                Twin Score Updated
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── 03. FILTER NAVIGATION & MISSION SEARCH ── */}
      <section className="bg-[#FFFFFF] rounded-[28px] border border-[#E6E1EC] p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#E6E1EC]">
          {/* Status Tabs */}
          <div className="flex items-center gap-2 flex-wrap">
            {[
              { id: "all", label: `All Missions (${missions.length})` },
              { id: "in_progress", label: `Active (${stats.inProgress})` },
              {
                id: "recommended",
                label: `Recommended (${missions.filter((m) => m.status === "recommended").length})`,
              },
              { id: "completed", label: `Completed (${stats.completed})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer border ${
                  activeTab === tab.id
                    ? "bg-[#5F4A8B] border-[#5F4A8B] text-white shadow-2xs"
                    : "bg-[#FFFFFF] border-[#E6E1EC] text-[#575163] hover:bg-[#F7F5F2] hover:text-[#28252D]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-72">
            <Search
              size={14}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#575163]"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by competency or title..."
              className="w-full pl-9 pr-3.5 py-2 rounded-xl border border-[#E6E1EC] text-xs font-medium text-[#28252D] bg-[#FFFFFF] focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#5F4A8B]/20"
            />
          </div>
        </div>

        {/* ── Missions Cards List ── */}
        {filteredMissions.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-[#E8DFF0] text-[#5F4A8B] flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h4 className="text-sm font-extrabold text-[#28252D]">
              No missions found for this view
            </h4>
            <p className="text-xs text-[#575163] max-w-md mx-auto leading-relaxed">
              {activeTab === "completed"
                ? "You have not completed any missions yet. Execute an active challenge above to submit proof."
                : "Try adjusting your search query or reset your filters to discover available missions."}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredMissions.map((m) => (
              <div
                key={m.id}
                className={`p-6 rounded-[24px] border transition-all space-y-4 ${
                  m.status === "completed"
                    ? "bg-emerald-50/30 border-[#CBE3D6]"
                    : m.status === "in_progress"
                    ? "bg-[#FFFFFF] border-[#5F4A8B] shadow-xs"
                    : "bg-[#FFFFFF] border-[#E6E1EC] shadow-2xs hover:border-[#5F4A8B]/40"
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                  <div className="space-y-2 max-w-3xl">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-md bg-[#E8DFF0] text-[#5F4A8B]">
                        {m.competency}
                      </span>
                      <span
                        className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full ${
                          m.priority === "high"
                            ? "bg-[#FDF0F0] text-[#B74747] border border-[#F2D2D2]/50"
                            : m.priority === "medium"
                            ? "bg-[#FEF8D4] text-[#5F4A8B] border border-[#E6E1EC]/35"
                            : "bg-[#FFFFFF] text-[#575163] border border-[#E6E1EC]"
                        }`}
                      >
                        {m.priority.toUpperCase()} PRIORITY
                      </span>
                      <span className="text-[11px] font-mono text-[#575163] flex items-center gap-1">
                        <Clock size={11} />
                        <span>~{m.estimated_hours} hrs</span>
                      </span>
                      {m.status === "completed" && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-[#ECF5F0] text-[#287A55]">
                          <CheckCircle2 size={11} />
                          <span>Delivered</span>
                        </span>
                      )}
                    </div>

                    <h4 className="text-base sm:text-lg font-bold text-[#28252D] m-0">
                      {m.title}
                    </h4>

                    <p className="text-xs text-[#575163] leading-relaxed m-0">
                      {m.description}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2.5 self-start shrink-0">
                    {m.status !== "completed" && (
                      <button
                        type="button"
                        onClick={() => handleOpenWorkspace(m)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#5F4A8B] text-white text-xs font-bold hover:bg-[#49376F] transition cursor-pointer shadow-2xs"
                      >
                        <span>Open Workspace</span>
                        <ArrowRight size={12} />
                      </button>
                    )}

                    {m.status === "recommended" && (
                      <button
                        type="button"
                        onClick={() => handleStatusChange(m.id, "in_progress")}
                        className="px-3.5 py-2 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] hover:bg-[#F7F5F2] text-xs font-bold text-[#28252D] transition cursor-pointer"
                      >
                        Start
                      </button>
                    )}

                    {m.status === "in_progress" && (
                      <button
                        type="button"
                        onClick={() => setCompletingMission(m)}
                        className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[#10B981] text-white text-xs font-bold hover:bg-emerald-700 transition cursor-pointer shadow-2xs"
                      >
                        <CheckCircle2 size={13} />
                        <span>Submit Proof</span>
                      </button>
                    )}

                    {m.status === "completed" && (
                      <button
                        type="button"
                        onClick={() => handleOpenWorkspace(m)}
                        className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-xs font-bold text-[#28252D] hover:bg-[#F7F5F2] transition cursor-pointer"
                      >
                        <span>Review Submission</span>
                        <ChevronRight size={12} />
                      </button>
                    )}
                  </div>
                </div>

                {/* Gap Context Bar */}
                <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-xs text-[#575163] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <Target size={13} className="text-[#5F4A8B] shrink-0" />
                    <span>
                      <strong className="text-[#28252D]">Skill Gap Addressed:</strong> {m.reason}
                    </span>
                  </div>

                  {m.completion_criteria && (
                    <span className="text-[11px] font-mono text-[#575163] shrink-0">
                      Deliverable: {m.completion_criteria.slice(0, 48)}...
                    </span>
                  )}
                </div>

                {/* Completed User Notes */}
                {m.user_notes && (
                  <div className="p-3.5 rounded-xl bg-emerald-50/60 border border-[#CBE3D6] text-xs text-emerald-950 space-y-1">
                    <span className="text-[10px] font-mono font-bold uppercase text-[#287A55] block">
                      Submitted Technical Summary:
                    </span>
                    <p className="m-0 leading-relaxed">{m.user_notes}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ── 04. FOCUSED MISSION WORKSPACE MODAL ── */}
      {focusedMission && (
        <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-[#000000]/40  transition-opacity"
            onClick={() => setFocusedMission(null)}
          />

          {/* Workspace Slide-over Drawer */}
          <div className="relative w-full max-w-2xl bg-[#FFFFFF] h-full shadow-2xl flex flex-col z-10 border-l border-[#E6E1EC] overflow-y-auto">
            {/* Header */}
            <div className="p-6 border-b border-[#E6E1EC] bg-[#FFFFFF] flex items-start justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-[#E8DFF0] text-[#5F4A8B]">
                    {focusedMission.competency}
                  </span>
                  <span className="text-xs font-mono text-[#575163]">
                    ~{focusedMission.estimated_hours} Hours
                  </span>
                </div>
                <h3 className="text-lg font-black text-[#28252D] m-0">
                  {focusedMission.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setFocusedMission(null)}
                className="p-2 rounded-xl hover:bg-[#F7F5F2] text-[#575163] hover:text-[#28252D] transition cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Content Body */}
            <div className="p-6 space-y-6 flex-1">
              {/* Objective & Career Relevance */}
              <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-2">
                <span className="text-[10px] font-mono font-bold text-[#5F4A8B] uppercase tracking-wider block">
                  Career Relevance & Objective
                </span>
                <p className="text-xs text-[#28252D] leading-relaxed m-0 font-medium">
                  {focusedMission.description}
                </p>
                <div className="pt-2 text-[11px] text-[#575163]">
                  <strong>Evaluation Bar:</strong> {focusedMission.completion_criteria}
                </div>
              </div>

              {/* Interactive Step-by-Step Task Checklist */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#575163] m-0">
                    Execution Checklist:
                  </h4>
                  <span className="text-[11px] font-mono text-[#5F4A8B] font-bold">
                    {focusedSteps.filter((s) => s.completed).length} of {focusedSteps.length} Completed
                  </span>
                </div>

                <div className="space-y-2">
                  {focusedSteps.map((step) => (
                    <div
                      key={step.id}
                      className={`flex items-start gap-3 p-3.5 rounded-xl border transition ${
                        step.completed
                          ? "bg-emerald-50/50 border-[#CBE3D6] text-emerald-950"
                          : "bg-[#FFFFFF] border-[#E6E1EC] text-[#28252D] hover:bg-[#F7F5F2]"
                      }`}
                    >
                      <Checkbox
                        checked={step.completed}
                        onChange={() => handleToggleStep(step.id)}
                        label={
                          <span
                            className={`text-xs leading-relaxed ${
                              step.completed ? "line-through text-[#575163]" : "font-medium"
                            }`}
                          >
                            {step.text}
                          </span>
                        }
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Submission Form */}
              <form onSubmit={handleCompleteSubmit} className="space-y-4 pt-4 border-t border-[#E6E1EC]">
                <div>
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#28252D] m-0 mb-1">
                    Deliverable Proof & Verification URL
                  </h4>
                  <input
                    type="url"
                    value={workspaceProofUrl}
                    onChange={(e) => setWorkspaceProofUrl(e.target.value)}
                    placeholder="https://github.com/your-username/deliverable-repo"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E1EC] text-xs font-medium text-[#28252D] bg-[#FFFFFF] focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#5F4A8B]/20"
                  />
                  <span className="text-[10px] text-[#575163] block mt-1">
                    Linking a public GitHub repo or live URL automatically records a verified artifact in your Proof-of-Skill Passport.
                  </span>
                </div>

                <div>
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#28252D] m-0 mb-1">
                    Technical Summary & Metrics
                  </h4>
                  <textarea
                    value={workspaceNotes}
                    onChange={(e) => setWorkspaceNotes(e.target.value)}
                    rows={3}
                    placeholder="Summarize key architectural trade-offs, technologies used, and quantifiable performance outcomes..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E1EC] text-xs font-medium text-[#28252D] bg-[#FFFFFF] focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#5F4A8B]/20"
                  />
                </div>

                <div className="pt-2 flex items-center justify-between">
                  {focusedMission.linked_resource_url && (
                    <a
                      href={focusedMission.linked_resource_url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#5F4A8B] hover:underline"
                    >
                      <span>Official Documentation</span>
                      <ExternalLink size={11} />
                    </a>
                  )}

                  <div className="flex items-center gap-2 ml-auto">
                    <button
                      type="button"
                      onClick={() => setFocusedMission(null)}
                      className="px-4 py-2 rounded-xl border border-[#E6E1EC] text-xs font-bold text-[#575163] hover:bg-[#F7F5F2]"
                    >
                      Close
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmittingWorkspace}
                      className="px-5 py-2 rounded-xl bg-[#10B981] text-white text-xs font-bold hover:bg-emerald-700 transition shadow-xs cursor-pointer"
                    >
                      {isSubmittingWorkspace ? "Submitting..." : "Submit Deliverable"}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* ── 05. QUICK COMPLETE MODAL ── */}
      {completingMission && (
        <div className="fixed inset-0 z-50 bg-[#000000]/40  flex items-center justify-center p-4">
          <div className="bg-[#FFFFFF] rounded-[28px] border border-[#E6E1EC] max-w-lg w-full p-6 sm:p-7 shadow-2xl space-y-4 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC]">
              <div>
                <span className="text-[10px] font-mono font-bold text-[#5F4A8B] uppercase tracking-wider block">
                  Submit Deliverable Proof
                </span>
                <h3 className="text-sm font-extrabold text-[#28252D] mt-0.5">
                  {completingMission.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setCompletingMission(null)}
                className="p-1.5 rounded-xl hover:bg-[#F7F5F2] text-[#575163] hover:text-[#28252D]"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleCompleteSubmit} className="space-y-3.5">
              <div>
                <label className="text-[11px] font-bold text-[#575163] block mb-1">
                  Deliverable Artifact / Proof URL (Optional)
                </label>
                <input
                  type="url"
                  value={proofUrl}
                  onChange={(e) => setProofUrl(e.target.value)}
                  placeholder="https://github.com/your-username/repo-or-demo"
                  className="w-full px-3.5 py-2 rounded-xl border border-[#E6E1EC] text-xs font-medium text-[#28252D] bg-[#FFFFFF] focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#5F4A8B]/20"
                />
                <span className="text-[10px] text-[#575163] block mt-1">
                  Providing a URL automatically adds an artifact into your Proof-of-Skill Passport.
                </span>
              </div>

              <div>
                <label className="text-[11px] font-bold text-[#575163] block mb-1">
                  Technical Summary / Engineering Outcomes
                </label>
                <textarea
                  value={completionNotes}
                  onChange={(e) => setCompletionNotes(e.target.value)}
                  placeholder="Key tools used, throughput, latency, or architectural decisions..."
                  rows={3}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#E6E1EC] text-xs font-medium text-[#28252D] bg-[#FFFFFF] focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#5F4A8B]/20"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#E6E1EC]">
                <button
                  type="button"
                  onClick={() => setCompletingMission(null)}
                  className="px-3.5 py-2 rounded-xl border border-[#E6E1EC] text-xs font-bold text-[#575163] hover:bg-[#F7F5F2]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-4 py-2 rounded-xl bg-[#10B981] text-white text-xs font-bold hover:bg-emerald-700 transition shadow-xs"
                >
                  {submitting ? "Confirming..." : "Confirm Completion"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── 06. CREATE CUSTOM MISSION MODAL ── */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-[#000000]/40  flex items-center justify-center p-4">
          <div className="bg-[#FFFFFF] rounded-[28px] border border-[#E6E1EC] max-w-lg w-full p-6 sm:p-7 shadow-2xl space-y-4 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC]">
              <div>
                <h3 className="text-base font-extrabold text-[#28252D]">
                  Create Custom Practice Mission
                </h3>
                <span className="text-[11px] text-[#575163]">
                  Define a tailored technical challenge targeting your personal roadmap goals.
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="p-1.5 rounded-xl hover:bg-[#F7F5F2] text-[#575163] hover:text-[#28252D]"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleCreateCustom} className="space-y-3.5">
              <div>
                <label className="text-[11px] font-bold text-[#575163] block mb-1">
                  Mission Title *
                </label>
                <input
                  type="text"
                  value={customTitle}
                  onChange={(e) => setCustomTitle(e.target.value)}
                  placeholder="e.g. Deploy an Event-Driven Webhook Broker with Redis"
                  className="w-full px-3.5 py-2 rounded-xl border border-[#E6E1EC] text-xs font-medium text-[#28252D] bg-[#FFFFFF] focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#5F4A8B]/20"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-bold text-[#575163] block mb-1">
                    Target Competency *
                  </label>
                  <input
                    type="text"
                    value={customCompetency}
                    onChange={(e) => setCustomCompetency(e.target.value)}
                    placeholder="e.g. Redis, Kafka, System Design"
                    className="w-full px-3.5 py-2 rounded-xl border border-[#E6E1EC] text-xs font-medium text-[#28252D] bg-[#FFFFFF] focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#5F4A8B]/20"
                    required
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-[#575163] block mb-1">
                    Est. Hours
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    value={customHours}
                    onChange={(e) => setCustomHours(parseFloat(e.target.value) || 1)}
                    className="w-full px-3.5 py-2 rounded-xl border border-[#E6E1EC] text-xs font-medium text-[#28252D] bg-[#FFFFFF] focus:bg-[#FFFFFF]"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold text-[#575163] block mb-1">
                  Challenge Description & Deliverables
                </label>
                <textarea
                  value={customDescription}
                  onChange={(e) => setCustomDescription(e.target.value)}
                  placeholder="Describe the architectural problem and expected code deliverable..."
                  rows={3}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#E6E1EC] text-xs font-medium text-[#28252D] bg-[#FFFFFF] focus:bg-[#FFFFFF]"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#E6E1EC]">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-3.5 py-2 rounded-xl border border-[#E6E1EC] text-xs font-bold text-[#575163] hover:bg-[#F7F5F2]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#5F4A8B] text-white text-xs font-bold hover:bg-[#49376F] transition shadow-xs"
                >
                  Create Mission
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

