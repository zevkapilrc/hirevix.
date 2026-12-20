"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import {
  Search,
  Compass,
  Briefcase,
  GraduationCap,
  HelpCircle,
  X,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
} from "lucide-react";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

interface RoleSummary {
  roleId: string;
  title: string;
  domain: string;
  category: string;
  marketStatus: string;
  description: string;
  requiredSkills: string[];
  toolsAndTechnologies: string[];
  roadmapStages: {
    stage: number;
    name: string;
    estimatedHours: number;
    description: string;
    skills: string[];
    projects: string[];
  }[];
}

interface ConnectedPlan {
  role: RoleSummary;
  connectedJobsCount: number;
  connectedJobs: {
    id: string;
    title: string;
    company: string;
    location: string;
    source: string;
  }[];
  connectedCoursesCount: number;
  connectedCourses: {
    id: number;
    title: string;
    provider: string;
    url: string;
    difficulty: string;
    isFree: boolean;
  }[];
  connectedQuestionsCount: number;
  connectedQuestions: {
    id: string;
    questionText: string;
    topic: string;
    difficulty: string;
    questionType: string;
  }[];
}

const MARKET_STATUS_FILTERS = ["All", "Established", "Growing", "Emerging", "Experimental"];

export function EcosystemRoleCatalogPanel() {
  const [roles, setRoles] = useState<RoleSummary[]>([]);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedPlan, setSelectedPlan] = useState<ConnectedPlan | null>(null);
  const [planLoading, setPlanLoading] = useState(false);

  const fetchRoles = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({ limit: "150" });
      if (search.trim()) params.set("q", search.trim());
      if (statusFilter !== "All") params.set("market_status", statusFilter);
      const res = await fetch(`${API_BASE}/api/v1/ecosystem/roles?${params.toString()}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setRoles(data.roles || []);
      setTotal(data.total || 0);
    } catch {
      setError("Could not load the live career role catalog from the backend.");
      setRoles([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter]);

  useEffect(() => {
    const t = setTimeout(fetchRoles, 220);
    return () => clearTimeout(t);
  }, [fetchRoles]);

  const openRolePlan = async (roleId: string) => {
    setPlanLoading(true);
    setSelectedPlan(null);
    try {
      const res = await fetch(
        `${API_BASE}/api/v1/ecosystem/roles/${encodeURIComponent(roleId)}/connected-plan`
      );
      if (res.ok) {
        const data = await res.json();
        setSelectedPlan(data);
      }
    } catch {
      // ignore
    } finally {
      setPlanLoading(false);
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E5E2DC] pb-5">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#174C3C]">
            <Compass className="w-3.5 h-3.5" />
            <span>Unified Career Catalog</span>
          </div>
          <h2 className="type-page-heading text-2xl sm:text-3xl font-bold text-[#1F1D1B] m-0">
            Explore All Career Roles
          </h2>
          <p className="text-sm text-[#5C5752] m-0">
            {loading
              ? "Loading verified roles..."
              : `${total} distinct roles across technical, core engineering, business, design, and emerging domains.`}
          </p>
        </div>

        <button
          type="button"
          onClick={fetchRoles}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#DDD8CE] bg-white text-xs font-semibold text-[#1F1D1B] hover:border-[#174C3C] transition cursor-pointer shrink-0"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Refresh
        </button>
      </div>

      {/* Search & Status Filters */}
      <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search role, domain, or skill..."
            className="w-full h-10 pl-10 pr-4 rounded-xl border border-[#DDD8CE] bg-white text-sm text-[#1F1D1B] placeholder:text-[#8C857D] focus:outline-none focus:border-[#174C3C] focus:ring-2 focus:ring-[#174C3C]/15"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {MARKET_STATUS_FILTERS.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition cursor-pointer border ${
                statusFilter === st
                  ? "bg-[#174C3C] text-white border-[#174C3C]"
                  : "bg-[#FAF8F5] text-[#5C5752] border-[#E5E2DC] hover:border-[#174C3C]/40"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Error State */}
      {error && (
        <div className="p-4 rounded-2xl border border-[#FCA5A5] bg-[#FEF2F2] text-[#B91C1C] text-sm flex items-center justify-between gap-3">
          <span className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            {error}
          </span>
          <button
            type="button"
            onClick={fetchRoles}
            className="px-3 py-1 rounded-lg bg-white border border-[#FCA5A5] text-xs font-semibold cursor-pointer"
          >
            Retry
          </button>
        </div>
      )}

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-44 rounded-2xl border border-[#E5E2DC] bg-[#FAF8F5] animate-pulse" />
          ))}
        </div>
      ) : roles.length === 0 && !error ? (
        <div className="p-10 rounded-2xl border border-[#E5E2DC] bg-[#FAF8F5] text-center text-sm text-[#5C5752]">
          No career roles matched your search or filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {roles.map((role) => (
            <button
              key={role.roleId}
              type="button"
              onClick={() => openRolePlan(role.roleId)}
              className="text-left p-5 rounded-2xl border border-[#E5E2DC] bg-white hover:border-[#174C3C] hover:shadow-md transition-all flex flex-col justify-between gap-3 cursor-pointer"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono text-[#78716C] truncate">
                    {role.domain}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-semibold shrink-0 ${
                      role.marketStatus === "Emerging"
                        ? "bg-[#FEF6E6] text-[#925B14]"
                        : role.marketStatus === "Growing"
                        ? "bg-[#EAF4F0] text-[#174C3C]"
                        : "bg-[#F3F2EF] text-[#5C5752]"
                    }`}
                  >
                    {role.marketStatus}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-[#1F1D1B] m-0">{role.title}</h3>
                <p className="text-xs text-[#5C5752] leading-relaxed m-0 line-clamp-2">
                  {role.description}
                </p>
              </div>

              <div className="pt-2 border-t border-[#F0EDE6] flex items-center justify-between text-[11px]">
                <span className="font-mono text-[#78716C]">
                  {role.roadmapStages?.length || 0}-stage roadmap
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-[#174C3C]">
                  Open Plan <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Connected Role Plan Drawer / Modal */}
      {(planLoading || selectedPlan) && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs">
          <div className="w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-3xl border border-[#E5E2DC] bg-white p-6 sm:p-8 space-y-6 shadow-2xl">
            {planLoading ? (
              <div className="py-16 text-center text-sm text-[#5C5752]">
                Loading connected roadmap, jobs, courses, and interview questions...
              </div>
            ) : selectedPlan ? (
              <>
                <div className="flex items-start justify-between gap-4 border-b border-[#E5E2DC] pb-4">
                  <div className="space-y-1">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#174C3C]">
                      {selectedPlan.role.domain} · {selectedPlan.role.marketStatus}
                    </span>
                    <h3 className="type-page-heading text-2xl font-bold text-[#1F1D1B] m-0">
                      {selectedPlan.role.title}
                    </h3>
                    <p className="text-sm text-[#5C5752] m-0">
                      {selectedPlan.role.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedPlan(null)}
                    aria-label="Close role plan"
                    className="p-2 rounded-xl border border-[#E5E2DC] hover:bg-[#FAF8F5] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* 5-Stage Roadmap */}
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-[#1F1D1B] m-0">
                    Structured Career Roadmap ({selectedPlan.role.roadmapStages.length} Stages)
                  </h4>
                  <div className="space-y-2.5">
                    {selectedPlan.role.roadmapStages.map((st) => (
                      <div
                        key={st.stage}
                        className="p-3.5 rounded-2xl border border-[#E5E2DC] bg-[#FAF8F5] space-y-1.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-[#174C3C] flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Stage {st.stage}: {st.name}
                          </span>
                          <span className="text-[11px] font-mono text-[#78716C] flex items-center gap-1">
                            <Clock className="w-3 h-3" /> ~{st.estimatedHours}h
                          </span>
                        </div>
                        <p className="text-xs text-[#5C5752] m-0">{st.description}</p>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {st.skills.map((sk) => (
                            <span
                              key={sk}
                              className="px-2 py-0.5 rounded-md bg-white border border-[#E5E2DC] text-[11px] text-[#1F1D1B]"
                            >
                              {sk}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Connected Counts Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  <Link
                    href="/jobs"
                    className="p-4 rounded-2xl border border-[#E5E2DC] hover:border-[#174C3C] no-underline text-[#1F1D1B] space-y-1"
                  >
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#174C3C]">
                      <Briefcase className="w-4 h-4" />
                      Matching Jobs
                    </div>
                    <div className="text-xl font-semibold">{selectedPlan.connectedJobsCount}</div>
                  </Link>
                  <Link
                    href="/learning/courses"
                    className="p-4 rounded-2xl border border-[#E5E2DC] hover:border-[#174C3C] no-underline text-[#1F1D1B] space-y-1"
                  >
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#174C3C]">
                      <GraduationCap className="w-4 h-4" />
                      Learning Courses
                    </div>
                    <div className="text-xl font-semibold">{selectedPlan.connectedCoursesCount}</div>
                  </Link>
                  <Link
                    href="/interview/questions"
                    className="p-4 rounded-2xl border border-[#E5E2DC] hover:border-[#174C3C] no-underline text-[#1F1D1B] space-y-1"
                  >
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#174C3C]">
                      <HelpCircle className="w-4 h-4" />
                      Interview Questions
                    </div>
                    <div className="text-xl font-semibold">{selectedPlan.connectedQuestionsCount}</div>
                  </Link>
                </div>
              </>
            ) : null}
          </div>
        </div>
      )}
    </section>
  );
}
