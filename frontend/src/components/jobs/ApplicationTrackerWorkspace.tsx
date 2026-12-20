"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import Link from "next/link";
import {
  KanbanSquare,
  Plus,
  Building2,
  Calendar,
  DollarSign,
  MapPin,
  Search,
  Filter,
  Trash2,
  Edit3,
  X,
  ArrowRight,
  ExternalLink,
  Mic,
  AlertCircle,
  RefreshCw,
  Clock,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  Briefcase,
} from "lucide-react";
import toast from "react-hot-toast";

import {
  applicationsService,
  JobApplicationItem,
  ApplicationAnalytics,
  ApplicationCreateParams,
} from "@/src/lib/services/applicationsService";
import { JobsHubNav } from "./JobsHubNav";

export type ApplicationStage =
  | "Saved"
  | "Applied"
  | "Assessment"
  | "Interview"
  | "Offer"
  | "Rejected";

interface StageDefinition {
  id: ApplicationStage;
  title: string;
  badge: string;
  text: string;
  border: string;
  dot: string;
}

const STAGES: StageDefinition[] = [
  {
    id: "Saved",
    title: "Wishlist",
    badge: "bg-[#FFFFFF]",
    text: "text-[#575163]",
    border: "border-[#E6E1EC]",
    dot: "bg-slate-400",
  },
  {
    id: "Applied",
    title: "Applied",
    badge: "bg-[#E8DFF0]",
    text: "text-[#5F4A8B]",
    border: "border-[#E6E1EC]",
    dot: "bg-blue-500",
  },
  {
    id: "Assessment",
    title: "Assessment",
    badge: "bg-[#FEF8D4]",
    text: "text-[#5F4A8B]",
    border: "border-[#E6E1EC]/35",
    dot: "bg-amber-500",
  },
  {
    id: "Interview",
    title: "Interviewing",
    badge: "bg-[#FFFFFF]",
    text: "text-[#5F4A8B]",
    border: "border-[#E6E1EC]",
    dot: "bg-[#5F4A8B]",
  },
  {
    id: "Offer",
    title: "Offer Extended",
    badge: "bg-[#ECF5F0]",
    text: "text-[#10B981]",
    border: "border-[#CBE3D6]",
    dot: "bg-[#10B981]",
  },
  {
    id: "Rejected",
    title: "Archived",
    badge: "bg-[#FFFFFF]",
    text: "text-[#7E778B]",
    border: "border-[#E6E1EC]",
    dot: "bg-neutral-400",
  },
];

const DEFAULT_SAMPLE_APPLICATIONS: JobApplicationItem[] = [
  {
    id: 101,
    user_id: 1,
    company: "Stripe",
    role: "Senior Distributed Systems Engineer",
    status: "Interview",
    location: "Remote",
    salary: "$185,000 - $210,000",
    match_score: 94,
    source: "Company Portal",
    date_applied: "2026-11-02",
    next_action: "System Architecture Round on Nov 14",
    notes: "Focused on idempotency keys and multi-region database failover strategies.",
  },
  {
    id: 102,
    user_id: 1,
    company: "Datadog",
    role: "Staff Backend Engineer, Observability",
    status: "Assessment",
    location: "New York / Remote",
    salary: "$195,000",
    match_score: 91,
    source: "LinkedIn",
    date_applied: "2026-11-05",
    next_action: "Complete distributed tracing take-home review",
    notes: "Requires deep understanding of OpenTelemetry collector pipeline.",
  },
  {
    id: 103,
    user_id: 1,
    company: "Anthropic",
    role: "AI Infrastructure Engineer",
    status: "Applied",
    location: "San Francisco / Hybrid",
    salary: "$220,000 - $250,000",
    match_score: 96,
    source: "Hirevix. Find Jobs",
    date_applied: "2026-11-08",
    next_action: "Recruiter screen pending confirmation",
    notes: "Targeting model inference latency optimization cluster.",
  },
  {
    id: 104,
    user_id: 1,
    company: "Figma",
    role: "Core Systems Engineer",
    status: "Saved",
    location: "San Francisco / Remote",
    salary: "$190,000",
    match_score: 89,
    source: "Wishlist",
    date_applied: "2026-11-09",
    next_action: "Tailor resume before submitting",
  },
];

export function ApplicationTrackerWorkspace() {
  const [applications, setApplications] = useState<JobApplicationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Modals
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [activeDetailApp, setActiveDetailApp] =
    useState<JobApplicationItem | null>(null);

  // New application form
  const [newAppForm, setNewAppForm] = useState<ApplicationCreateParams>({
    company: "",
    role: "",
    status: "Applied",
    location: "Remote",
    salary: "",
    job_url: "",
    match_score: 88,
    notes: "",
    next_action: "",
    date_applied: new Date().toISOString().split("T")[0],
  });

  // Load applications
  const loadData = useCallback(async () => {
    setRefreshing(true);
    try {
      const list = await applicationsService.listApplications();
      if (list && list.length > 0) {
        setApplications(list);
        localStorage.setItem(
          "hirevix_cached_applications",
          JSON.stringify(list)
        );
      } else {
        const cached = localStorage.getItem("hirevix_cached_applications");
        if (cached) {
          setApplications(JSON.parse(cached));
        } else {
          setApplications([]);
        }
      }
    } catch {
      const cached = localStorage.getItem("hirevix_cached_applications");
      if (cached) {
        setApplications(JSON.parse(cached));
      } else {
        setApplications([]);
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  const handleLoadDemoPipeline = () => {
    setApplications(DEFAULT_SAMPLE_APPLICATIONS);
    localStorage.setItem(
      "hirevix_cached_applications",
      JSON.stringify(DEFAULT_SAMPLE_APPLICATIONS)
    );
    toast.success("Loaded sample pipeline entries");
  };

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Stage change
  const handleMoveStage = async (appId: number, targetStage: ApplicationStage) => {
    const updated = applications.map((item) =>
      item.id === appId ? { ...item, status: targetStage } : item
    );
    setApplications(updated);
    localStorage.setItem(
      "hirevix_cached_applications",
      JSON.stringify(updated)
    );

    if (activeDetailApp?.id === appId) {
      setActiveDetailApp({ ...activeDetailApp, status: targetStage });
    }

    try {
      await applicationsService.updateApplication(appId, {
        status: targetStage,
      });
      toast.success(`Moved to ${targetStage}`);
    } catch {
      toast.success(`Updated stage to ${targetStage}`);
    }

    // Dispatch real-time domain event notification
    const targetApp = applications.find((a) => a.id === appId);
    fetch("/api/notifications", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: "default_user",
        type: "NEW_JOB_MATCH",
        title: "Application Pipeline Updated",
        message: `${targetApp?.role || "Role"} at ${targetApp?.company || "Company"} advanced to "${targetStage}".`,
        actionUrl: "/jobs/tracker",
        priority: "NORMAL",
        channels: ["IN_APP", "PUSH"],
      }),
    }).catch(() => {});
  };

  // Delete
  const handleDeleteApp = async (appId: number) => {
    if (!confirm("Are you sure you want to delete this application?")) return;

    const filtered = applications.filter((item) => item.id !== appId);
    setApplications(filtered);
    localStorage.setItem(
      "hirevix_cached_applications",
      JSON.stringify(filtered)
    );

    if (activeDetailApp?.id === appId) {
      setActiveDetailApp(null);
    }

    try {
      await applicationsService.deleteApplication(appId);
      toast.success("Application deleted");
    } catch {
      toast.success("Application deleted");
    }
  };

  // Create
  const handleCreateApp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAppForm.company.trim() || !newAppForm.role.trim()) {
      toast.error("Please enter company and role title");
      return;
    }

    const tempItem: JobApplicationItem = {
      id: Date.now(),
      user_id: 1,
      company: newAppForm.company.trim(),
      role: newAppForm.role.trim(),
      status: newAppForm.status || "Applied",
      location: newAppForm.location || "Remote",
      salary: newAppForm.salary || "Competitive",
      match_score: newAppForm.match_score || 85,
      job_url: newAppForm.job_url,
      source: newAppForm.source || "Manual Entry",
      date_applied:
        newAppForm.date_applied || new Date().toISOString().split("T")[0],
      notes: newAppForm.notes,
      next_action: newAppForm.next_action,
    };

    try {
      const created = await applicationsService.createApplication(newAppForm);
      const updated = [created, ...applications];
      setApplications(updated);
      localStorage.setItem(
        "hirevix_cached_applications",
        JSON.stringify(updated)
      );
      toast.success("Application added to pipeline!");
    } catch {
      const updated = [tempItem, ...applications];
      setApplications(updated);
      localStorage.setItem(
        "hirevix_cached_applications",
        JSON.stringify(updated)
      );
      toast.success("Application added to pipeline.");
    }

    setIsAddModalOpen(false);
    setNewAppForm({
      company: "",
      role: "",
      status: "Applied",
      location: "Remote",
      salary: "",
      job_url: "",
      match_score: 88,
      notes: "",
      next_action: "",
      date_applied: new Date().toISOString().split("T")[0],
    });
  };

  // Group applications by stage
  const groupedByStage = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    const filtered = applications.filter((app) => {
      if (!q) return true;
      return (
        app.company.toLowerCase().includes(q) ||
        app.role.toLowerCase().includes(q) ||
        (app.location && app.location.toLowerCase().includes(q))
      );
    });

    const groups: Record<ApplicationStage, JobApplicationItem[]> = {
      Saved: [],
      Applied: [],
      Assessment: [],
      Interview: [],
      Offer: [],
      Rejected: [],
    };

    filtered.forEach((app) => {
      const stage = (app.status as ApplicationStage) || "Applied";
      if (groups[stage]) {
        groups[stage].push(app);
      } else {
        groups["Applied"].push(app);
      }
    });

    return groups;
  }, [applications, searchQuery]);

  const activePipelineTotal = applications.filter((a) =>
    ["Applied", "Assessment", "Interview"].includes(a.status)
  ).length;

  return (
    <div className="w-full max-w-[1720px] mx-auto space-y-8 pb-16">
      {/* ── 01. SHARED JOBS NAVIGATION HUB ── */}
      <JobsHubNav
        activeTab="tracker"
        applicationsCount={activePipelineTotal}
      />

      {/* ── 02. COMPACT HEADER BAR ── */}
      <section className="bg-surface rounded-2xl border border-line p-5 sm:p-6 shadow-level-1">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="max-w-2xl space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-primary-700 bg-primary-50 px-2.5 py-0.5 rounded-full border border-primary-200">
                Application Pipeline
              </span>
              <span className="text-xs font-medium text-ink-500 tabular-nums">
                {activePipelineTotal} active {activePipelineTotal === 1 ? "role" : "roles"}
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl font-bold font-display text-ink-950 tracking-tight m-0">
              Application Tracker
            </h1>
            <p className="text-xs sm:text-sm text-ink-600 leading-relaxed m-0">
              Track hiring stages from wishlist to offer, log recruiter notes, and manage follow-ups.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            <div className="relative flex-1 sm:w-56 min-w-[140px]">
              <Search className="w-4 h-4 text-ink-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search pipeline..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs bg-subtle border border-line rounded-xl text-ink-950 placeholder-ink-400 focus:outline-none focus:bg-surface focus:border-primary-600"
              />
            </div>

            <button
              type="button"
              onClick={loadData}
              disabled={refreshing}
              className="p-2 rounded-xl border border-line hover:border-primary-600 text-ink-500 hover:text-ink-950 transition cursor-pointer bg-surface"
              title="Refresh application data"
            >
              <RefreshCw size={15} className={refreshing ? "animate-spin" : ""} />
            </button>

            <button
              type="button"
              onClick={() => setIsAddModalOpen(true)}
              className="px-4 py-2 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer shrink-0 border-none shadow-xs"
            >
              <Plus size={15} />
              <span>Track Application</span>
            </button>
          </div>
        </div>
      </section>

      {!loading && applications.length === 0 && (
        <div className="bg-[#FFFFFF] rounded-2xl border border-dashed border-[#E6E1EC] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-bold text-[#28252D] m-0">Your pipeline board is empty</h2>
            <p className="text-xs text-[#7E778B] m-0 mt-0.5">
              Save openings from Find Jobs, add an application manually, or load sample stages to explore.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsAddModalOpen(true)}
              className="px-3.5 py-2 rounded-lg bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-semibold border-none cursor-pointer"
            >
              Add First Application
            </button>
            <button
              type="button"
              onClick={handleLoadDemoPipeline}
              className="px-3.5 py-2 rounded-lg bg-[#FFFFFF] hover:bg-[#E8DFF0] text-[#28252D] border border-[#E6E1EC] text-xs font-semibold cursor-pointer"
            >
              Load Sample Data
            </button>
          </div>
        </div>
      )}

      {/* ── 03. PIPELINE BOARD COLUMNS ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 items-start">
        {STAGES.map((stage, stageIdx) => {
          const stageApps = groupedByStage[stage.id] || [];

          return (
            <div
              key={stage.id}
              onDragOver={(e) => {
                e.preventDefault();
                e.dataTransfer.dropEffect = "move";
              }}
              onDrop={(e) => {
                e.preventDefault();
                const idStr = e.dataTransfer.getData("text/plain");
                const appId = parseInt(idStr, 10);
                if (!isNaN(appId)) {
                  handleMoveStage(appId, stage.id);
                }
              }}
              className="bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] p-3.5 flex flex-col gap-3 min-h-[160px] sm:min-h-[480px] transition-colors"
            >
              {/* Column Header */}
              <div className="flex items-center justify-between px-1.5 pb-2 border-b border-[#E6E1EC]">
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${stage.dot}`} />
                  <h3 className="text-xs font-bold font-display text-[#28252D] uppercase tracking-wider m-0">
                    {stage.title}
                  </h3>
                </div>
                <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D]">
                  {stageApps.length}
                </span>
              </div>

              {/* Cards in Column */}
              <div className="space-y-3 flex-1 overflow-y-auto max-h-[70vh]">
                {stageApps.length === 0 ? (
                  <div className="py-8 text-center text-[11px] text-[#575163] border border-dashed border-[#E6E1EC] rounded-xl bg-white/50">
                    No applications
                  </div>
                ) : (
                  stageApps.map((app) => (
                    <div
                      key={app.id}
                      draggable
                      onDragStart={(e) => {
                        e.dataTransfer.setData("text/plain", app.id.toString());
                        e.dataTransfer.effectAllowed = "move";
                      }}
                      className="bg-[#FFFFFF] rounded-xl border border-[#E6E1EC] p-3.5 shadow-2xs hover:border-[#5F4A8B]/40 hover:shadow-xs transition space-y-2.5 text-left cursor-grab active:cursor-grabbing"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span
                            onClick={() => setActiveDetailApp(app)}
                            className="font-extrabold text-xs text-[#28252D] hover:text-[#5F4A8B] cursor-pointer line-clamp-1"
                          >
                            {app.role}
                          </span>
                          <span className="text-[11px] font-bold text-[#575163] flex items-center gap-1 mt-0.5">
                            <Building2 size={12} className="text-[#5F4A8B]" />
                            <span>{app.company}</span>
                          </span>
                        </div>

                        {app.match_score && (
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#ECF5F0] text-[#10B981] border border-[#CBE3D6] shrink-0">
                            {app.match_score}%
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between text-[10px] text-[#575163]">
                        <span>{app.location || "Remote"}</span>
                        <span>{app.date_applied || "Recently"}</span>
                      </div>

                      {app.next_action && (
                        <div className="p-2 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] text-[10px] text-[#28252D] font-medium line-clamp-2">
                          <strong className="text-[#5F4A8B]">Next: </strong>
                          {app.next_action}
                        </div>
                      )}

                      {/* Card Bottom Controls */}
                      <div className="pt-2 border-t border-[#E6E1EC] flex items-center justify-between gap-1">
                        <Link
                          href={`/interview?role=${encodeURIComponent(app.role)}&company=${encodeURIComponent(app.company)}`}
                          title="Prep interview for this position"
                          className="p-1 rounded-md text-[#575163] hover:text-[#5F4A8B] hover:bg-[#F7F5F2] transition"
                        >
                          <Mic size={12} />
                        </Link>

                        <button
                          type="button"
                          onClick={() => setActiveDetailApp(app)}
                          title="Edit application details"
                          className="p-1 rounded-md text-[#575163] hover:text-[#28252D] hover:bg-[#F7F5F2] transition cursor-pointer"
                        >
                          <Edit3 size={12} />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDeleteApp(app.id)}
                          title="Delete application"
                          className="p-1 rounded-md text-[#575163] hover:text-[#B74747] hover:bg-[#FDF0F0] transition cursor-pointer"
                        >
                          <Trash2 size={12} />
                        </button>

                        {/* Stage Progression Buttons */}
                        <div className="flex items-center gap-0.5 ml-auto">
                          {stageIdx > 0 && (
                            <button
                              type="button"
                              onClick={() =>
                                handleMoveStage(app.id, STAGES[stageIdx - 1].id)
                              }
                              title={`Move back to ${STAGES[stageIdx - 1].title}`}
                              className="p-1 rounded-md text-[#575163] hover:text-[#28252D] hover:bg-[#F7F5F2] transition cursor-pointer"
                            >
                              <ChevronLeft size={13} />
                            </button>
                          )}
                          {stageIdx < STAGES.length - 1 && (
                            <button
                              type="button"
                              onClick={() =>
                                handleMoveStage(app.id, STAGES[stageIdx + 1].id)
                              }
                              title={`Advance to ${STAGES[stageIdx + 1].title}`}
                              className="px-1.5 py-1 rounded-md bg-[#5F4A8B] text-white hover:bg-[#49376F] transition flex items-center gap-0.5 text-[10px] font-bold cursor-pointer"
                            >
                              <span>Next</span>
                              <ChevronRight size={11} />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* ── 04. APPLICATION DETAIL MODAL ── */}
      {activeDetailApp && (
        <div className="fixed inset-0 z-50 bg-[#000000]/40  flex items-center justify-center p-4">
          <div className="bg-[#FFFFFF] rounded-[28px] border border-[#E6E1EC] max-w-xl w-full p-6 sm:p-8 shadow-xl space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between pb-4 border-b border-[#E6E1EC]">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#5F4A8B] bg-[#FFFFFF] px-2.5 py-0.5 rounded-md border border-[#E6E1EC]">
                  Pipeline Record
                </span>
                <h3 className="text-xl font-extrabold text-[#28252D] mt-1 m-0">
                  {activeDetailApp.role}
                </h3>
                <p className="text-xs font-bold text-[#575163] mt-0.5 m-0">
                  {activeDetailApp.company} • {activeDetailApp.location || "Remote"}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveDetailApp(null)}
                className="p-2 rounded-xl border border-[#E6E1EC] text-[#575163] hover:text-[#28252D] transition cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            {/* Stage Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-[#28252D] block">
                Current Pipeline Stage
              </label>
              <select
                value={activeDetailApp.status}
                onChange={(e) =>
                  handleMoveStage(
                    activeDetailApp.id,
                    e.target.value as ApplicationStage
                  )
                }
                className="w-full px-4 py-2.5 rounded-xl border border-[#E6E1EC] text-xs font-bold text-[#28252D] bg-[#FFFFFF] focus:outline-none focus:border-[#5F4A8B] cursor-pointer"
              >
                {STAGES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Notes & Milestone */}
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-[#28252D] block">
                  Next Milestone
                </label>
                <input
                  type="text"
                  defaultValue={activeDetailApp.next_action || ""}
                  id="tracker-modal-next"
                  placeholder="e.g. Technical System Design Round with Hiring Manager"
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E6E1EC] text-xs text-[#28252D] bg-[#FFFFFF] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#5F4A8B]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-[#28252D] block">
                  Interview Preparation Notes
                </label>
                <textarea
                  rows={4}
                  defaultValue={activeDetailApp.notes || ""}
                  id="tracker-modal-notes"
                  placeholder="Record trade-offs discussed, interviewer names, specific questions to address..."
                  className="w-full p-4 rounded-xl border border-[#E6E1EC] text-xs text-[#28252D] bg-[#FFFFFF] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#5F4A8B] resize-y font-sans"
                />
              </div>
            </div>

            {/* Connected Interview Preparation */}
            <div className="p-4 rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-[#28252D] block">
                  Practice Interview for this Role
                </span>
                <span className="text-[11px] text-[#575163]">
                  Customized questions for {activeDetailApp.company}
                </span>
              </div>
              <Link
                href={`/interview?role=${encodeURIComponent(activeDetailApp.role)}&company=${encodeURIComponent(activeDetailApp.company)}`}
                className="px-4 py-2 rounded-xl bg-[#5F4A8B] text-white text-xs font-bold no-underline hover:bg-[#49376F] transition flex items-center gap-1.5"
              >
                <Mic size={13} />
                <span>Start Practice</span>
              </Link>
            </div>

            {/* Actions */}
            <div className="pt-3 border-t border-[#E6E1EC] flex items-center justify-between">
              <button
                type="button"
                onClick={() => handleDeleteApp(activeDetailApp.id)}
                className="text-xs font-bold text-[#B74747] hover:underline cursor-pointer"
              >
                Delete Application
              </button>

              <button
                type="button"
                onClick={() => {
                  const n = (
                    document.getElementById(
                      "tracker-modal-notes"
                    ) as HTMLTextAreaElement
                  )?.value;
                  const a = (
                    document.getElementById(
                      "tracker-modal-next"
                    ) as HTMLInputElement
                  )?.value;

                  const updated = applications.map((item) =>
                    item.id === activeDetailApp.id
                      ? { ...item, notes: n, next_action: a }
                      : item
                  );
                  setApplications(updated);
                  localStorage.setItem(
                    "hirevix_cached_applications",
                    JSON.stringify(updated)
                  );
                  applicationsService
                    .updateApplication(activeDetailApp.id, {
                      notes: n,
                      next_action: a,
                    })
                    .catch(() => {});
                  toast.success("Saved changes");
                  setActiveDetailApp(null);
                }}
                className="px-6 py-2.5 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-bold transition cursor-pointer"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── 05. ADD APPLICATION MODAL ── */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#000000]/40  flex items-center justify-center p-4">
          <div className="bg-[#FFFFFF] rounded-[28px] border border-[#E6E1EC] max-w-lg w-full p-6 sm:p-8 shadow-xl space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-[#E6E1EC]">
              <div>
                <h3 className="text-lg font-extrabold text-[#28252D] m-0">
                  Track Application in Pipeline
                </h3>
                <p className="text-xs text-[#575163] mt-0.5 m-0">
                  Add an active recruitment loop to your stage tracker.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="p-2 rounded-xl border border-[#E6E1EC] text-[#575163] hover:text-[#28252D] transition cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleCreateApp} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#28252D] block">
                    Company Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. OpenAI, Stripe"
                    value={newAppForm.company}
                    onChange={(e) =>
                      setNewAppForm({ ...newAppForm, company: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E6E1EC] text-xs text-[#28252D] bg-[#FFFFFF] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#5F4A8B]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#28252D] block">
                    Role Title *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Distributed Systems Engineer"
                    value={newAppForm.role}
                    onChange={(e) =>
                      setNewAppForm({ ...newAppForm, role: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E6E1EC] text-xs text-[#28252D] bg-[#FFFFFF] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#5F4A8B]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#28252D] block">
                    Starting Stage
                  </label>
                  <select
                    value={newAppForm.status}
                    onChange={(e) =>
                      setNewAppForm({
                        ...newAppForm,
                        status: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E6E1EC] text-xs font-bold text-[#28252D] bg-[#FFFFFF] focus:outline-none focus:border-[#5F4A8B]"
                  >
                    {STAGES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#28252D] block">
                    Location
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Remote, San Francisco"
                    value={newAppForm.location || ""}
                    onChange={(e) =>
                      setNewAppForm({ ...newAppForm, location: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E6E1EC] text-xs text-[#28252D] bg-[#FFFFFF] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#5F4A8B]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-[#28252D] block">
                  Next Milestone
                </label>
                <input
                  type="text"
                  placeholder="e.g. Complete coding challenge by Sunday"
                  value={newAppForm.next_action || ""}
                  onChange={(e) =>
                    setNewAppForm({ ...newAppForm, next_action: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E6E1EC] text-xs text-[#28252D] bg-[#FFFFFF] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#5F4A8B]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-[#28252D] block">
                  Notes
                </label>
                <textarea
                  rows={3}
                  placeholder="Architecture requirements, key contacts, or initial talking points..."
                  value={newAppForm.notes || ""}
                  onChange={(e) =>
                    setNewAppForm({ ...newAppForm, notes: e.target.value })
                  }
                  className="w-full p-3 rounded-xl border border-[#E6E1EC] text-xs text-[#28252D] bg-[#FFFFFF] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#5F4A8B] resize-none"
                />
              </div>

              <div className="pt-3 border-t border-[#E6E1EC] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-[#E6E1EC] text-xs font-bold text-[#575163] hover:bg-[#F7F5F2] transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-bold transition shadow-xs cursor-pointer"
                >
                  Add to Tracker
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default ApplicationTrackerWorkspace;

