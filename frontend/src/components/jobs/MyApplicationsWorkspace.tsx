"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import Link from "next/link";
import {
  FileCheck2,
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
  FileText,
} from "lucide-react";
import toast from "react-hot-toast";

import {
  applicationsService,
  JobApplicationItem,
  ApplicationAnalytics,
  ApplicationCreateParams,
} from "@/src/lib/services/applicationsService";
import { JobsHubNav } from "./JobsHubNav";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";

export type ApplicationStage =
  | "Saved"
  | "Applied"
  | "Assessment"
  | "Interview"
  | "Offer"
  | "Rejected";

const STAGE_CONFIG: Record<
  string,
  { label: string; badge: string; text: string; border: string }
> = {
  Saved: {
    label: "Wishlist",
    badge: "bg-slate-50",
    text: "text-slate-700",
    border: "border-slate-200",
  },
  Applied: {
    label: "Applied",
    badge: "bg-blue-50",
    text: "text-blue-700",
    border: "border-blue-200",
  },
  Assessment: {
    label: "Assessment",
    badge: "bg-amber-50",
    text: "text-amber-700",
    border: "border-amber-200",
  },
  Interview: {
    label: "Interviewing",
    badge: "bg-[#FAF8FF]",
    text: "text-[#6941F5]",
    border: "border-[#E9E2FF]",
  },
  Offer: {
    label: "Offer Extended",
    badge: "bg-emerald-50",
    text: "text-[#10B981]",
    border: "border-emerald-200",
  },
  Rejected: {
    label: "Archived",
    badge: "bg-neutral-100",
    text: "text-neutral-600",
    border: "border-neutral-200",
  },
};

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
    source: "Company Career Portal",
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
    source: "Hyrevix Find Jobs",
    date_applied: "2026-11-08",
    next_action: "Recruiter screen pending confirmation",
    notes: "Targeting model inference latency optimization cluster.",
  },
];

export function MyApplicationsWorkspace() {
  const [applications, setApplications] = useState<JobApplicationItem[]>([]);
  const [analytics, setAnalytics] = useState<ApplicationAnalytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStageFilter, setSelectedStageFilter] = useState<string>("all");

  // Modals & Drawers
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [activeDetailApp, setActiveDetailApp] =
    useState<JobApplicationItem | null>(null);

  // New Application Form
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

  // Load applications from API or localStorage
  const loadData = useCallback(async () => {
    setRefreshing(true);
    try {
      const [listRes, statsRes] = await Promise.allSettled([
        applicationsService.listApplications(),
        applicationsService.getAnalytics(),
      ]);

      if (listRes.status === "fulfilled" && listRes.value.length > 0) {
        setApplications(listRes.value);
        localStorage.setItem(
          "hirevix_cached_applications",
          JSON.stringify(listRes.value)
        );
      } else {
        // Fallback to local storage or defaults
        const cached = localStorage.getItem("hirevix_cached_applications");
        if (cached) {
          setApplications(JSON.parse(cached));
        } else {
          setApplications(DEFAULT_SAMPLE_APPLICATIONS);
          localStorage.setItem(
            "hirevix_cached_applications",
            JSON.stringify(DEFAULT_SAMPLE_APPLICATIONS)
          );
        }
      }

      if (statsRes.status === "fulfilled") {
        setAnalytics(statsRes.value);
      }
    } catch {
      const cached = localStorage.getItem("hirevix_cached_applications");
      if (cached) {
        setApplications(JSON.parse(cached));
      } else {
        setApplications(DEFAULT_SAMPLE_APPLICATIONS);
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Stage transition
  const handleUpdateStatus = async (appId: number, targetStage: string) => {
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
      toast.success(`Application updated to ${targetStage}`);
    } catch {
      toast.success(`Status updated to ${targetStage}`);
    }
  };

  // Delete application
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
      toast.success("Application removed");
    } catch {
      toast.success("Application removed");
    }
  };

  // Create new application
  const handleCreateApp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAppForm.company.trim() || !newAppForm.role.trim()) {
      toast.error("Please provide company name and role");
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
      toast.success("Application tracked successfully!");
    } catch {
      const updated = [tempItem, ...applications];
      setApplications(updated);
      localStorage.setItem(
        "hirevix_cached_applications",
        JSON.stringify(updated)
      );
      toast.success("Application tracked locally.");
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

  // Save notes on active detail modal
  const handleSaveDetailNotes = async (notes: string, nextAction: string) => {
    if (!activeDetailApp) return;

    const updated = applications.map((item) =>
      item.id === activeDetailApp.id
        ? { ...item, notes, next_action: nextAction }
        : item
    );
    setApplications(updated);
    setActiveDetailApp({ ...activeDetailApp, notes, next_action: nextAction });
    localStorage.setItem(
      "hirevix_cached_applications",
      JSON.stringify(updated)
    );

    try {
      await applicationsService.updateApplication(activeDetailApp.id, {
        notes,
        next_action: nextAction,
      });
      toast.success("Notes and next actions updated");
    } catch {
      toast.success("Saved notes locally");
    }
  };

  // Filtered applications
  const filteredApps = useMemo(() => {
    return applications.filter((app) => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matches =
          app.company.toLowerCase().includes(q) ||
          app.role.toLowerCase().includes(q) ||
          (app.location && app.location.toLowerCase().includes(q));
        if (!matches) return false;
      }

      if (selectedStageFilter !== "all") {
        if (app.status !== selectedStageFilter) return false;
      }

      return true;
    });
  }, [applications, searchQuery, selectedStageFilter]);

  // Derived KPIs
  const totalCount = applications.length;
  const activePipelineCount = applications.filter((a) =>
    ["Applied", "Assessment", "Interview"].includes(a.status)
  ).length;
  const interviewCount = applications.filter(
    (a) => a.status === "Interview"
  ).length;
  const offerCount = applications.filter((a) => a.status === "Offer").length;

  return (
    <div className="w-full max-w-7xl mx-auto space-y-8 pb-16">
      {/* ── 01. SHARED JOBS NAVIGATION HUB ── */}
      <JobsHubNav
        activeTab="applications"
        applicationsCount={activePipelineCount}
      />

      {/* ── 02. HEADER BANNER ── */}
      <section className="relative isolate overflow-hidden bg-white rounded-[28px] border border-[#E9E2FF] p-6 sm:p-10 shadow-xs">
        <HomeHeroBackdrop />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-3xl space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#6941F5] bg-[#FAF8FF] px-3 py-1 rounded-full border border-[#E9E2FF]">
                Active Career Pipeline
              </span>
              <span className="text-xs font-bold font-['General_Sans',sans-serif] text-[#51607A]">
                {totalCount} Total Applications Logged
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold font-['Satoshi',sans-serif] text-[#1B1535] tracking-tight m-0">
              My Applications Workspace
            </h1>
            <p className="text-xs sm:text-sm font-['General_Sans',sans-serif] text-[#51607A] leading-relaxed m-0">
              A centralized registry of all your active job submissions, interview stages, and follow-ups. Seamlessly advance stages and launch focused interview defense drills.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={loadData}
              disabled={refreshing}
              className="p-2.5 rounded-xl border border-[#E9E2FF] hover:border-[#6941F5] text-[#51607A] hover:text-[#17143F] transition cursor-pointer"
              title="Refresh application data"
            >
              <RefreshCw size={15} className={refreshing ? "animate-spin" : ""} />
            </button>

            <button
              type="button"
              onClick={() => setIsAddModalOpen(true)}
              className="px-5 py-2.5 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold transition flex items-center gap-1.5 shadow-xs cursor-pointer"
            >
              <Plus size={15} />
              <span>Track New Application</span>
            </button>
          </div>
        </div>
      </section>

      {/* ── 03. APPLICATION KPI OVERVIEW ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: "Total Submissions",
            value: totalCount,
            sub: "Logged applications",
            color: "text-[#17143F]",
            border: "border-[#E9E2FF]",
          },
          {
            label: "Active Pipeline",
            value: activePipelineCount,
            sub: "In progress reviews",
            color: "text-[#6941F5]",
            border: "border-[#6941F5]/30",
          },
          {
            label: "Interviews Scheduled",
            value: interviewCount,
            sub: "Live hiring loops",
            color: "text-[#6941F5]",
            border: "border-[#E9E2FF]",
          },
          {
            label: "Offers Extended",
            value: offerCount,
            sub: "Pending decision",
            color: "text-[#10B981]",
            border: "border-emerald-200",
          },
        ].map((kpi, idx) => (
          <div
            key={idx}
            className={`bg-white rounded-2xl border ${kpi.border} p-5 shadow-2xs space-y-1`}
          >
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#51607A] block">
              {kpi.label}
            </span>
            <div className={`text-2xl font-extrabold ${kpi.color}`}>
              {kpi.value}
            </div>
            <p className="text-[11px] text-[#51607A] m-0">{kpi.sub}</p>
          </div>
        ))}
      </div>

      {/* ── 04. TOOLBAR & STAGE FILTERS ── */}
      <div className="bg-white rounded-2xl border border-[#E9E2FF] p-4 shadow-2xs flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-[#51607A] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by company, role, or city..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs bg-[#FAF8FF] border border-[#E9E2FF] rounded-xl text-[#17143F] placeholder-[#51607A] focus:outline-none focus:bg-white focus:border-[#6941F5] transition"
          />
        </div>

        {/* Stage Filter Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto no-scrollbar">
          {[
            { id: "all", label: "All Stages" },
            { id: "Applied", label: "Applied" },
            { id: "Assessment", label: "Assessment" },
            { id: "Interview", label: "Interview" },
            { id: "Offer", label: "Offer" },
            { id: "Rejected", label: "Archived" },
          ].map((stage) => {
            const isSelected = selectedStageFilter === stage.id;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setSelectedStageFilter(stage.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer shrink-0 border ${
                  isSelected
                    ? "bg-[#17143F] border-[#17143F] text-white"
                    : "bg-[#FAF8FF] border-[#E9E2FF] text-[#51607A] hover:bg-white hover:text-[#17143F]"
                }`}
              >
                {stage.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── 05. APPLICATIONS TABLE / LIST ── */}
      {filteredApps.length === 0 ? (
        <div className="bg-white rounded-[28px] border border-[#E9E2FF] p-12 text-center shadow-xs space-y-4 max-w-2xl mx-auto">
          <div className="w-14 h-14 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] flex items-center justify-center mx-auto text-[#6941F5]">
            <FileCheck2 size={24} />
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-extrabold text-[#17143F] m-0">
              No applications match your criteria
            </h3>
            <p className="text-xs text-[#51607A] leading-relaxed max-w-md mx-auto m-0">
              Try adjusting your search terms or track a new application to keep your recruitment pipeline organized.
            </p>
          </div>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => setIsAddModalOpen(true)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold shadow-xs transition cursor-pointer"
            >
              <Plus size={14} />
              <span>Track Application</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-[28px] border border-[#E9E2FF] overflow-hidden shadow-xs divide-y divide-[#E9E2FF]">
          {/* Table Header (Desktop) */}
          <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-3.5 bg-[#FAF8FF] text-[11px] font-bold uppercase tracking-wider text-[#51607A]">
            <div className="col-span-4">Role & Company</div>
            <div className="col-span-2">Stage</div>
            <div className="col-span-2">Date Applied</div>
            <div className="col-span-2">Next Milestone</div>
            <div className="col-span-2 text-right">Actions</div>
          </div>

          {/* Rows */}
          {filteredApps.map((app) => {
            const stageConfig = STAGE_CONFIG[app.status] || STAGE_CONFIG.Applied;

            return (
              <div
                key={app.id}
                className="p-5 sm:px-6 sm:py-4 flex flex-col md:grid md:grid-cols-12 gap-4 items-start md:items-center hover:bg-[#FAF8FF]/50 transition"
              >
                {/* Role & Company */}
                <div className="md:col-span-4 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-sm text-[#17143F] hover:text-[#6941F5] transition cursor-pointer" onClick={() => setActiveDetailApp(app)}>
                      {app.role}
                    </span>
                    {app.match_score && (
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                        {app.match_score}%
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 text-xs text-[#51607A]">
                    <span className="font-bold text-[#17143F]">{app.company}</span>
                    <span>•</span>
                    <span>{app.location || "Remote"}</span>
                  </div>
                </div>

                {/* Stage Dropdown */}
                <div className="md:col-span-2">
                  <select
                    value={app.status}
                    onChange={(e) => handleUpdateStatus(app.id, e.target.value)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${stageConfig.badge} ${stageConfig.text} ${stageConfig.border}`}
                  >
                    <option value="Saved">Wishlist</option>
                    <option value="Applied">Applied</option>
                    <option value="Assessment">Assessment</option>
                    <option value="Interview">Interview</option>
                    <option value="Offer">Offer</option>
                    <option value="Rejected">Archived</option>
                  </select>
                </div>

                {/* Date Applied */}
                <div className="md:col-span-2 text-xs text-[#51607A]">
                  <div className="flex items-center gap-1.5">
                    <Calendar size={13} className="text-[#51607A]" />
                    <span>{app.date_applied || "Recently"}</span>
                  </div>
                  <span className="text-[11px] text-[#51607A]/80">
                    Source: {app.source || "Direct"}
                  </span>
                </div>

                {/* Next Milestone */}
                <div className="md:col-span-2 text-xs">
                  {app.next_action ? (
                    <span className="text-[#17143F] font-medium line-clamp-1">
                      {app.next_action}
                    </span>
                  ) : (
                    <span className="text-[#51607A] italic">No reminder set</span>
                  )}
                </div>

                {/* Actions */}
                <div className="md:col-span-2 flex items-center justify-end gap-2 w-full md:w-auto">
                  <Link
                    href={`/interview?role=${encodeURIComponent(app.role)}&company=${encodeURIComponent(app.company)}`}
                    title="Launch Mock Interview practice for this role"
                    className="p-2 rounded-xl border border-[#E9E2FF] hover:border-[#6941F5] text-[#6941F5] hover:bg-white transition"
                  >
                    <Mic size={14} />
                  </Link>

                  <button
                    type="button"
                    onClick={() => setActiveDetailApp(app)}
                    title="View and edit application notes"
                    className="p-2 rounded-xl border border-[#E9E2FF] hover:border-[#6941F5] text-[#51607A] hover:text-[#17143F] hover:bg-white transition cursor-pointer"
                  >
                    <Edit3 size={14} />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDeleteApp(app.id)}
                    title="Delete application"
                    className="p-2 rounded-xl border border-[#E9E2FF] hover:border-rose-300 text-[#51607A] hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ── 06. APPLICATION DETAIL DRAWER / MODAL ── */}
      {activeDetailApp && (
        <div className="fixed inset-0 z-50 bg-[#17143F]/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-[28px] border border-[#E9E2FF] max-w-xl w-full p-6 sm:p-8 shadow-xl space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between pb-4 border-b border-[#E9E2FF]">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#6941F5] bg-[#FAF8FF] px-2.5 py-0.5 rounded-md border border-[#E9E2FF]">
                  Application Details
                </span>
                <h3 className="text-xl font-extrabold text-[#17143F] mt-1 m-0">
                  {activeDetailApp.role}
                </h3>
                <p className="text-xs font-bold text-[#51607A] mt-0.5 m-0">
                  {activeDetailApp.company} • {activeDetailApp.location || "Remote"}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveDetailApp(null)}
                className="p-2 rounded-xl border border-[#E9E2FF] text-[#51607A] hover:text-[#17143F] transition cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            {/* Stage Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-[#17143F] block">
                Current Stage
              </label>
              <select
                value={activeDetailApp.status}
                onChange={(e) =>
                  handleUpdateStatus(activeDetailApp.id, e.target.value)
                }
                className="w-full px-4 py-2.5 rounded-xl border border-[#E9E2FF] text-xs font-bold text-[#17143F] bg-[#FAF8FF] focus:outline-none focus:border-[#6941F5]"
              >
                <option value="Saved">Wishlist</option>
                <option value="Applied">Applied</option>
                <option value="Assessment">Assessment</option>
                <option value="Interview">Interview</option>
                <option value="Offer">Offer Extended</option>
                <option value="Rejected">Archived</option>
              </select>
            </div>

            {/* Notes & Reminders */}
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-[#17143F] block">
                  Next Milestone / Follow-Up Reminder
                </label>
                <input
                  type="text"
                  defaultValue={activeDetailApp.next_action || ""}
                  id="modal-next-action"
                  placeholder="e.g. Technical Round with Engineering Director on Friday"
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E9E2FF] text-xs text-[#17143F] bg-[#FAF8FF] focus:bg-white focus:outline-none focus:border-[#6941F5]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-[#17143F] block">
                  Preparation & Interview Notes
                </label>
                <textarea
                  rows={4}
                  defaultValue={activeDetailApp.notes || ""}
                  id="modal-notes"
                  placeholder="Record architecture trade-offs, interviewer names, specific talking points, or questions to ask..."
                  className="w-full p-4 rounded-xl border border-[#E9E2FF] text-xs text-[#17143F] bg-[#FAF8FF] focus:bg-white focus:outline-none focus:border-[#6941F5] leading-relaxed resize-y font-sans"
                />
              </div>
            </div>

            {/* Connected Workspace Actions */}
            <div className="p-4 rounded-2xl border border-[#E9E2FF] bg-[#FAF8FF] space-y-2">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#51607A] block">
                Connected Interview Workspace
              </span>
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#51607A]">
                  Practice 5-round simulation tailored for {activeDetailApp.role}
                </span>
                <Link
                  href={`/interview?role=${encodeURIComponent(activeDetailApp.role)}&company=${encodeURIComponent(activeDetailApp.company)}`}
                  className="px-3.5 py-1.5 rounded-xl bg-[#6941F5] text-white text-xs font-bold no-underline hover:bg-[#5427D9] transition flex items-center gap-1"
                >
                  <Mic size={13} />
                  <span>Launch Practice</span>
                </Link>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="pt-3 border-t border-[#E9E2FF] flex items-center justify-between">
              <button
                type="button"
                onClick={() => handleDeleteApp(activeDetailApp.id)}
                className="text-xs font-bold text-rose-600 hover:underline cursor-pointer"
              >
                Delete Application
              </button>

              <button
                type="button"
                onClick={() => {
                  const n = (
                    document.getElementById("modal-notes") as HTMLTextAreaElement
                  )?.value;
                  const a = (
                    document.getElementById(
                      "modal-next-action"
                    ) as HTMLInputElement
                  )?.value;
                  handleSaveDetailNotes(n || "", a || "");
                  setActiveDetailApp(null);
                }}
                className="px-6 py-2.5 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold transition cursor-pointer"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── 07. ADD APPLICATION MODAL ── */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#17143F]/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-[28px] border border-[#E9E2FF] max-w-lg w-full p-6 sm:p-8 shadow-xl space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-[#E9E2FF]">
              <div>
                <h3 className="text-lg font-extrabold text-[#17143F] m-0">
                  Track New Job Application
                </h3>
                <p className="text-xs text-[#51607A] mt-0.5 m-0">
                  Record an application submitted directly or on external company boards.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="p-2 rounded-xl border border-[#E9E2FF] text-[#51607A] hover:text-[#17143F] transition cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleCreateApp} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#17143F] block">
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
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E9E2FF] text-xs text-[#17143F] bg-[#FAF8FF] focus:bg-white focus:outline-none focus:border-[#6941F5]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#17143F] block">
                    Role Title *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Staff Backend Engineer"
                    value={newAppForm.role}
                    onChange={(e) =>
                      setNewAppForm({ ...newAppForm, role: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E9E2FF] text-xs text-[#17143F] bg-[#FAF8FF] focus:bg-white focus:outline-none focus:border-[#6941F5]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#17143F] block">
                    Stage
                  </label>
                  <select
                    value={newAppForm.status}
                    onChange={(e) =>
                      setNewAppForm({ ...newAppForm, status: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E9E2FF] text-xs font-bold text-[#17143F] bg-[#FAF8FF] focus:outline-none focus:border-[#6941F5]"
                  >
                    <option value="Applied">Applied</option>
                    <option value="Assessment">Assessment</option>
                    <option value="Interview">Interview</option>
                    <option value="Offer">Offer Extended</option>
                    <option value="Saved">Wishlist</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#17143F] block">
                    Location
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Remote, San Francisco"
                    value={newAppForm.location || ""}
                    onChange={(e) =>
                      setNewAppForm({ ...newAppForm, location: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E9E2FF] text-xs text-[#17143F] bg-[#FAF8FF] focus:bg-white focus:outline-none focus:border-[#6941F5]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-[#17143F] block">
                  Next Milestone / Immediate Action
                </label>
                <input
                  type="text"
                  placeholder="e.g. Prepare system design presentation for Round 2"
                  value={newAppForm.next_action || ""}
                  onChange={(e) =>
                    setNewAppForm({ ...newAppForm, next_action: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E9E2FF] text-xs text-[#17143F] bg-[#FAF8FF] focus:bg-white focus:outline-none focus:border-[#6941F5]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-[#17143F] block">
                  Initial Notes
                </label>
                <textarea
                  rows={3}
                  placeholder="Referred by teammate, salary range, specific technology stack..."
                  value={newAppForm.notes || ""}
                  onChange={(e) =>
                    setNewAppForm({ ...newAppForm, notes: e.target.value })
                  }
                  className="w-full p-3 rounded-xl border border-[#E9E2FF] text-xs text-[#17143F] bg-[#FAF8FF] focus:bg-white focus:outline-none focus:border-[#6941F5] resize-none"
                />
              </div>

              <div className="pt-3 border-t border-[#E9E2FF] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-[#E9E2FF] text-xs font-bold text-[#51607A] hover:bg-slate-50 transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold transition shadow-xs cursor-pointer"
                >
                  Track Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default MyApplicationsWorkspace;

