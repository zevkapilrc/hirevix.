"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Compass,
  FolderGit2,
  GraduationCap,
  Layers,
  Mic,
  Plus,
  Send,
  ShieldCheck,
  Sparkles,
  Target,
  Trash2,
  UserCheck,
  Briefcase,
} from "lucide-react";
import toast from "react-hot-toast";
import {
  careerOsClient,
  type CareerOSActivityItem,
  type CareerOSContext,
  type CareerOSGoal,
} from "@/src/lib/services/careerOsClient";
import { useCareerOSStore } from "@/src/store/useCareerOSStore";

type CareerOSTab = "goals" | "skills" | "timeline" | "assistant";

interface Props {
  activeTargetRole: string;
  onTargetRoleChanged?: (role: string) => void;
}

const QUICK_ASSISTANT_QUESTIONS = [
  "What should I learn next based on my current skills and gaps?",
  "Am I ready for my target role right now?",
  "Which portfolio projects will strengthen my evidence fastest?",
  "How do my interview weaknesses connect to my resume gaps?",
];

export function CareerOSModulesPanel({ activeTargetRole, onTargetRoleChanged }: Props) {
  const { context, authenticated, loading, refreshContext } = useCareerOSStore();
  const [activeTab, setActiveTab] = useState<CareerOSTab>("goals");

  // Goals state
  const [newGoalTitle, setNewGoalTitle] = useState("");
  const [newGoalRole, setNewGoalRole] = useState(activeTargetRole || "");
  const [newGoalDate, setNewGoalDate] = useState("");
  const [newGoalPrimary, setNewGoalPrimary] = useState(true);
  const [newGoalMilestonesText, setNewGoalMilestonesText] = useState("");
  const [savingGoal, setSavingGoal] = useState(false);

  // Skill confirm state
  const [newSkillName, setNewSkillName] = useState("");
  const [newSkillCategory, setNewSkillCategory] = useState("technical");
  const [newSkillLevel, setNewSkillLevel] = useState("intermediate");
  const [savingSkill, setSavingSkill] = useState(false);
  const [provenanceFilter, setProvenanceFilter] = useState<
    "all" | "verified_activity" | "user_confirmed" | "resume_extracted"
  >("all");

  // Timeline filter state
  const [activityFilterPage, setActivityFilterPage] = useState<string>("all");
  const [filteredActivities, setFilteredActivities] = useState<CareerOSActivityItem[] | null>(null);

  // Assistant state
  const [assistantInput, setAssistantInput] = useState("");
  const [assistantLoading, setAssistantLoading] = useState(false);
  const [assistantResponse, setAssistantResponse] = useState<{
    source: string;
    provider?: string | null;
    answer: string;
    evidence_citations: string[];
    recommended_next_steps: Array<{ title: string; module: string; href: string }>;
  } | null>(null);

  useEffect(() => {
    refreshContext();
  }, [refreshContext]);

  useEffect(() => {
    if (activeTargetRole && !newGoalRole) {
      setNewGoalRole(activeTargetRole);
    }
  }, [activeTargetRole, newGoalRole]);

  useEffect(() => {
    if (activityFilterPage === "all") {
      setFilteredActivities(null);
      return;
    }
    let mounted = true;
    careerOsClient
      .listActivities({ source_page: activityFilterPage, limit: 35 })
      .then((items) => {
        if (mounted) setFilteredActivities(items);
      });
    return () => {
      mounted = false;
    };
  }, [activityFilterPage]);

  const goals: CareerOSGoal[] = context?.goals || [];
  const skills = context?.skills_intelligence || [];
  const filteredSkills = useMemo(() => {
    if (provenanceFilter === "all") return skills;
    return skills.filter((s) => s.provenance === provenanceFilter);
  }, [skills, provenanceFilter]);

  const activities =
    activityFilterPage === "all"
      ? context?.recent_activities || []
      : filteredActivities || [];

  const handleCreateGoal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoalTitle.trim()) return;
    setSavingGoal(true);
    try {
      const milestones = newGoalMilestonesText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean)
        .map((title, idx) => ({ id: `m-${Date.now()}-${idx}`, title, completed: false }));

      await careerOsClient.createGoal({
        title: newGoalTitle.trim(),
        target_role: newGoalRole.trim() || activeTargetRole,
        target_date: newGoalDate || undefined,
        is_primary: newGoalPrimary,
        milestones,
      });
      if (newGoalPrimary && (newGoalRole.trim() || activeTargetRole) && onTargetRoleChanged) {
        onTargetRoleChanged(newGoalRole.trim() || activeTargetRole);
      }
      setNewGoalTitle("");
      setNewGoalMilestonesText("");
      await refreshContext(true);
      toast.success("Career goal persisted and synchronized across Career OS");
    } catch {
      toast.error("Sign in to persist custom career goals.");
    } finally {
      setSavingGoal(false);
    }
  };

  const handleToggleGoalMilestone = async (goal: CareerOSGoal, milestoneId: string) => {
    const updated = (goal.milestones || []).map((m) =>
      m.id === milestoneId ? { ...m, completed: !m.completed } : m
    );
    try {
      await careerOsClient.updateGoal(goal.id, { milestones: updated });
      await refreshContext(true);
      toast.success("Milestone progress saved");
    } catch {
      toast.error("Unable to update milestone.");
    }
  };

  const handleDeleteGoal = async (goalId: number) => {
    try {
      await careerOsClient.deleteGoal(goalId);
      await refreshContext(true);
      toast.success("Career goal removed");
    } catch {
      toast.error("Unable to remove career goal.");
    }
  };

  const handleConfirmSkill = async (
    skillName: string,
    category = "technical",
    proficiency = "intermediate"
  ) => {
    if (!skillName.trim()) return;
    setSavingSkill(true);
    try {
      const ok = await careerOsClient.confirmSkill({
        skill_name: skillName.trim(),
        category,
        proficiency_level: proficiency,
      });
      if (ok) {
        setNewSkillName("");
        await refreshContext(true);
        toast.success(`"${skillName.trim()}" saved to Verified Career Skills`);
      } else {
        toast.error("Please sign in to confirm skills.");
      }
    } finally {
      setSavingSkill(false);
    }
  };

  const handleAskAssistant = async (questionOverride?: string) => {
    const q = (questionOverride ?? assistantInput).trim();
    if (!q) return;
    setAssistantInput(q);
    setAssistantLoading(true);
    try {
      const res = await careerOsClient.askAssistant(
        q,
        context?.identity?.target_role || activeTargetRole
      );
      if (res) {
        setAssistantResponse(res);
      } else {
        toast.error("Sign in to use the Career Intelligence Assistant.");
      }
    } finally {
      setAssistantLoading(false);
    }
  };

  return (
    <section
      id="career-os-unified-workspace"
      className="rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] p-6 sm:p-8 shadow-2xs space-y-6"
    >
      {/* Header & Cross-Module Intelligence Strip */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#E6E1EC] pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FEF8D4] border border-[#E6E1EC] text-[10px] font-mono font-bold uppercase tracking-wider text-[#49376F]">
              <Sparkles className="w-3 h-3 text-[#5F4A8B]" />
              Career Operating System · Live Sync
            </span>
            {context?.resume?.ats_score !== null && context?.resume?.ats_score !== undefined && (
              <span className="px-2.5 py-1 rounded-full bg-[#F7F5F2] border border-[#E6E1EC] text-[10px] font-mono font-bold text-[#28252D]">
                ATS Baseline: {Math.round(context.resume.ats_score)}%
              </span>
            )}
          </div>
          <h2 className="font-display text-2xl font-extrabold text-[#28252D] m-0">
            Goals, Skills Intelligence, Gap Matrix & Assistant
          </h2>
          <p className="text-xs text-[#575163] m-0">
            Strictly derived from your Master Profile, active resume, jobs pipeline, completed interviews, and learning progress.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: "goals", label: `Goals (${goals.length})`, icon: Target },
              { id: "skills", label: `Skills & Gaps (${skills.length})`, icon: Layers },
              { id: "timeline", label: `Activity (${context?.recent_activities?.length || 0})`, icon: Activity },
              { id: "assistant", label: "Career AI Assistant", icon: Sparkles },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                  active
                    ? "bg-[#5F4A8B] text-white border-[#5F4A8B] shadow-xs"
                    : "bg-[#F7F5F2] text-[#28252D] border-[#E6E1EC] hover:border-[#5F4A8B]"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {!authenticated && !loading && (
        <div className="rounded-2xl bg-[#FEF8D4]/55 border border-[#E6E1EC] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-xs text-[#28252D]">
            <span className="font-bold">Sign in for live persistent intelligence:</span> Your career goals, skill verification, job matches, interview weaknesses, and learning progress sync across sessions once signed in.
          </div>
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#5F4A8B] text-white text-xs font-bold no-underline shrink-0"
          >
            <span>Sign In</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      )}

      {/* TAB 1: PERSISTENT CAREER GOALS & MILESTONES */}
      {activeTab === "goals" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 rounded-2xl bg-[#F7F5F2] border border-[#E6E1EC] p-5 space-y-4">
            <div>
              <h3 className="text-sm font-extrabold text-[#28252D] m-0">Create Career Goal & Plan</h3>
              <p className="text-[11px] text-[#575163] m-0 mt-0.5">
                Primary goal updates your target role across Jobs, Interview & Learning.
              </p>
            </div>
            <form onSubmit={handleCreateGoal} className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-[#28252D] mb-1">Goal Title</label>
                <input
                  type="text"
                  value={newGoalTitle}
                  onChange={(e) => setNewGoalTitle(e.target.value)}
                  placeholder="e.g., Land AI Engineer Role in Bengaluru"
                  className="w-full px-3 py-2 rounded-xl bg-white border border-[#E6E1EC] text-xs text-[#28252D] outline-none focus:border-[#5F4A8B]"
                />
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[11px] font-bold text-[#28252D] mb-1">Target Role</label>
                  <input
                    type="text"
                    value={newGoalRole}
                    onChange={(e) => setNewGoalRole(e.target.value)}
                    placeholder="AI Engineer"
                    className="w-full px-3 py-2 rounded-xl bg-white border border-[#E6E1EC] text-xs text-[#28252D] outline-none focus:border-[#5F4A8B]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#28252D] mb-1">Target Date</label>
                  <input
                    type="date"
                    value={newGoalDate}
                    onChange={(e) => setNewGoalDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-[#E6E1EC] text-xs text-[#28252D] outline-none focus:border-[#5F4A8B]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#28252D] mb-1">
                  Milestones (one per line, optional — auto-populates role milestones if blank)
                </label>
                <textarea
                  rows={3}
                  value={newGoalMilestonesText}
                  onChange={(e) => setNewGoalMilestonesText(e.target.value)}
                  placeholder={"Build production RAG service\nComplete 3 system design mocks"}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-[#E6E1EC] text-xs text-[#28252D] outline-none focus:border-[#5F4A8B]"
                />
              </div>
              <label className="flex items-center gap-2 text-xs text-[#28252D] cursor-pointer">
                <input
                  type="checkbox"
                  checked={newGoalPrimary}
                  onChange={(e) => setNewGoalPrimary(e.target.checked)}
                />
                <span>Set as primary career target across Hirevix</span>
              </label>
              <button
                type="submit"
                disabled={savingGoal || !newGoalTitle.trim()}
                className="w-full py-2.5 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] disabled:opacity-50 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{savingGoal ? "Saving Goal..." : "Save Career Goal"}</span>
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {goals.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#E6E1EC] p-8 text-center space-y-2">
                <Target className="w-7 h-7 text-[#5F4A8B] mx-auto" />
                <p className="text-sm font-bold text-[#28252D] m-0">No persisted goals yet</p>
                <p className="text-xs text-[#575163] m-0">
                  Add your first career goal to unlock milestone tracking and role-synchronized recommendations across Jobs, Interview, and Learning.
                </p>
              </div>
            ) : (
              goals.map((goal) => (
                <div
                  key={goal.id}
                  className="rounded-2xl bg-white border border-[#E6E1EC] p-5 space-y-3 shadow-2xs"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-extrabold text-[#28252D]">{goal.title}</span>
                        {goal.target_role && (
                          <span className="px-2 py-0.5 rounded-md bg-[#E8DFF0] text-[#49376F] text-[10px] font-bold">
                            {goal.target_role}
                          </span>
                        )}
                        <span className="px-2 py-0.5 rounded-md bg-[#F7F5F2] border border-[#E6E1EC] text-[10px] font-mono text-[#575163]">
                          {Math.round(goal.progress_percent)}%
                        </span>
                      </div>
                      {goal.target_date && (
                        <div className="text-[11px] font-mono text-[#575163] mt-0.5 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          <span>Target date: {goal.target_date}</span>
                        </div>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteGoal(goal.id)}
                      className="p-1.5 rounded-lg text-[#575163] hover:text-[#B74747] hover:bg-[#FDF0F0] cursor-pointer"
                      aria-label="Delete career goal"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="w-full h-1.5 rounded-full bg-[#F7F5F2] overflow-hidden">
                    <div
                      className="h-full bg-[#5F4A8B] transition-all"
                      style={{ width: `${Math.min(100, Math.max(0, goal.progress_percent))}%` }}
                    />
                  </div>

                  {(goal.milestones || []).length > 0 && (
                    <div className="space-y-1.5 pt-1">
                      {(goal.milestones || []).map((ms) => (
                        <button
                          key={ms.id}
                          type="button"
                          onClick={() => handleToggleGoalMilestone(goal, ms.id)}
                          className={`w-full text-left px-3 py-2 rounded-xl border text-xs flex items-center gap-2.5 cursor-pointer transition-colors ${
                            ms.completed
                              ? "bg-[#ECF5F0]/60 border-[#CBE3D6] text-[#287A55]"
                              : "bg-[#F7F5F2] border-[#E6E1EC] text-[#28252D] hover:border-[#5F4A8B]"
                          }`}
                        >
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 ${
                              ms.completed ? "text-[#287A55]" : "text-[#81767A]"
                            }`}
                          />
                          <span className={ms.completed ? "line-through font-medium" : "font-semibold"}>
                            {ms.title}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 2: SKILLS INTELLIGENCE (PROVENANCE) & GAP ANALYSIS */}
      {activeTab === "skills" && (
        <div className="space-y-6">
          {/* Role-Specific Gap Summary */}
          {context?.gap_analysis && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-2xl bg-[#ECF5F0]/55 border border-[#CBE3D6] p-4 space-y-2">
                <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold text-[#287A55] uppercase">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Verified / Confirmed Fit ({context.gap_analysis.strong_verified_skills.length})
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {context.gap_analysis.strong_verified_skills.length > 0 ? (
                    context.gap_analysis.strong_verified_skills.map((s) => (
                      <span
                        key={s}
                        className="px-2 py-0.5 rounded-md bg-white border border-[#CBE3D6] text-[11px] font-semibold text-[#287A55]"
                      >
                        {s}
                      </span>
                    ))
                  ) : (
                    <span className="text-[11px] text-[#575163]">
                      Confirm your existing skills or complete learning assessments to verify competencies.
                    </span>
                  )}
                </div>
              </div>

              <div className="rounded-2xl bg-[#FEF8D4]/55 border border-[#E6E1EC] p-4 space-y-2">
                <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold text-[#49376F] uppercase">
                  <UserCheck className="w-3.5 h-3.5" />
                  Resume-Only Unverified ({context.gap_analysis.resume_only_unverified.length})
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {context.gap_analysis.resume_only_unverified.length > 0 ? (
                    context.gap_analysis.resume_only_unverified.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => handleConfirmSkill(s)}
                        className="px-2 py-0.5 rounded-md bg-white border border-[#E6E1EC] hover:border-[#5F4A8B] text-[11px] font-semibold text-[#28252D] cursor-pointer"
                        title="Click to confirm in Master Profile"
                      >
                        {s} + Confirm
                      </button>
                    ))
                  ) : (
                    <span className="text-[11px] text-[#575163]">
                      No unverified resume-only skills flagged for this role.
                    </span>
                  )}
                </div>
              </div>

              <div className="rounded-2xl bg-[#FDF0F0]/70 border border-[#F2D2D2] p-4 space-y-2">
                <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold text-[#B74747] uppercase">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  Missing Role & Interview Gaps ({context.gap_analysis.missing_skills.length + context.gap_analysis.interview_weak_topics.length})
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {context.gap_analysis.missing_skills.map((s) => (
                    <Link
                      key={s}
                      href={`/learning/courses?q=${encodeURIComponent(s)}`}
                      className="px-2 py-0.5 rounded-md bg-white border border-[#F2D2D2] text-[11px] font-semibold text-[#B74747] no-underline hover:bg-[#5F4A8B] hover:text-white transition-colors"
                    >
                      {s} → Learn
                    </Link>
                  ))}
                  {context.gap_analysis.interview_weak_topics.map((wt) => (
                    <Link
                      key={wt}
                      href={`/learning/courses?q=${encodeURIComponent(wt)}`}
                      className="px-2 py-0.5 rounded-md bg-[#FEF8D4] border border-[#E6E1EC] text-[11px] font-semibold text-[#49376F] no-underline"
                    >
                      Interview Weak: {wt} → Practice
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Add & Confirm Skill Bar */}
          <div className="rounded-2xl bg-[#F7F5F2] border border-[#E6E1EC] p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 flex-1">
              <input
                type="text"
                value={newSkillName}
                onChange={(e) => setNewSkillName(e.target.value)}
                placeholder="Add or verify a skill (e.g., Docker, PyTorch, SQL)..."
                className="flex-1 min-w-[200px] px-3 py-2 rounded-xl bg-white border border-[#E6E1EC] text-xs text-[#28252D] outline-none focus:border-[#5F4A8B]"
              />
              <select
                value={newSkillCategory}
                onChange={(e) => setNewSkillCategory(e.target.value)}
                className="px-3 py-2 rounded-xl bg-white border border-[#E6E1EC] text-xs text-[#28252D]"
              >
                <option value="technical">Technical / Stack</option>
                <option value="language">Programming Language</option>
                <option value="cloud">Cloud & DevOps</option>
                <option value="ai_ml">AI / ML</option>
                <option value="tool">Tool / Platform</option>
                <option value="soft">Soft Skill</option>
              </select>
              <select
                value={newSkillLevel}
                onChange={(e) => setNewSkillLevel(e.target.value)}
                className="px-3 py-2 rounded-xl bg-white border border-[#E6E1EC] text-xs text-[#28252D]"
              >
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
              <button
                type="button"
                disabled={savingSkill || !newSkillName.trim()}
                onClick={() => handleConfirmSkill(newSkillName, newSkillCategory, newSkillLevel)}
                className="px-4 py-2 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] disabled:opacity-50 text-white text-xs font-bold cursor-pointer"
              >
                {savingSkill ? "Saving..." : "+ Confirm Skill"}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: "all", label: "All" },
                  { id: "verified_activity", label: "Verified Activity" },
                  { id: "user_confirmed", label: "User Confirmed" },
                  { id: "resume_extracted", label: "Resume Mention" },
                ] as const
              ).map((pf) => (
                <button
                  key={pf.id}
                  type="button"
                  onClick={() => setProvenanceFilter(pf.id)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-bold cursor-pointer border ${
                    provenanceFilter === pf.id
                      ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
                      : "bg-white text-[#575163] border-[#E6E1EC]"
                  }`}
                >
                  {pf.label}
                </button>
              ))}
            </div>
          </div>

          {/* Skill Inventory Grid */}
          {filteredSkills.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#E6E1EC] p-6 text-center text-xs text-[#575163]">
              No skills recorded for this filter yet. Upload a resume or add skills above — Hirevix never invents skills for your profile.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredSkills.map((sk) => (
                <div
                  key={sk.skill_name}
                  className="rounded-2xl bg-white border border-[#E6E1EC] p-4 flex flex-col justify-between gap-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-sm font-extrabold text-[#28252D]">{sk.skill_name}</div>
                      <div className="text-[10px] font-mono text-[#575163] uppercase">
                        {sk.category} · {sk.proficiency_level}
                      </div>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${
                        sk.provenance === "verified_activity"
                          ? "bg-[#ECF5F0] text-[#287A55] border-[#CBE3D6]"
                          : sk.provenance === "user_confirmed"
                          ? "bg-[#E8DFF0] text-[#49376F] border-[#D8CBE8]"
                          : "bg-[#FEF8D4] text-[#49376F] border-[#E6E1EC]"
                      }`}
                    >
                      {sk.provenance === "verified_activity"
                        ? "Verified"
                        : sk.provenance === "user_confirmed"
                        ? "Confirmed"
                        : "Resume-Only"}
                    </span>
                  </div>

                  <div className="text-[11px] text-[#575163]">
                    Evidence: {(sk.evidence_sources || []).join(", ") || "Recorded"}
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-[#F7F5F2] text-[10px] font-bold">
                    <Link
                      href={`/jobs?q=${encodeURIComponent(sk.skill_name)}`}
                      className="text-[#5F4A8B] hover:underline no-underline"
                    >
                      Matching Jobs →
                    </Link>
                    <Link
                      href={`/learning/courses?q=${encodeURIComponent(sk.skill_name)}`}
                      className="text-[#49376F] hover:underline no-underline"
                    >
                      Practice / Learn →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: CHRONOLOGICAL ACTIVITY TIMELINE */}
      {activeTab === "timeline" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {["all", "career", "jobs", "interview", "learning", "resume"].map((pg) => (
                <button
                  key={pg}
                  type="button"
                  onClick={() => setActivityFilterPage(pg)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize cursor-pointer border ${
                    activityFilterPage === pg
                      ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
                      : "bg-[#F7F5F2] text-[#28252D] border-[#E6E1EC]"
                  }`}
                >
                  {pg === "all" ? "All Activity" : pg}
                </button>
              ))}
            </div>
            <span className="text-[11px] font-mono text-[#575163]">
              Persisted events across Career, Jobs, Interview, Learning & Resume
            </span>
          </div>

          {activities.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#E6E1EC] p-8 text-center text-xs text-[#575163]">
              No activity recorded in this category yet. Saving jobs, analyzing a resume, completing mock interviews, or finishing learning milestones automatically populates this timeline.
            </div>
          ) : (
            <div className="space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
              {activities.map((ev) => (
                <div
                  key={ev.id}
                  className="rounded-2xl bg-[#F7F5F2]/70 border border-[#E6E1EC] p-3.5 flex items-start justify-between gap-4"
                >
                  <div className="flex items-start gap-3">
                    <span className="px-2 py-1 rounded-lg bg-[#E8DFF0] text-[#49376F] text-[10px] font-mono font-bold uppercase shrink-0">
                      {ev.source_page}
                    </span>
                    <div>
                      <div className="text-xs font-bold text-[#28252D]">{ev.title}</div>
                      {ev.summary && <div className="text-[11px] text-[#575163] mt-0.5">{ev.summary}</div>}
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-[#575163] shrink-0">
                    {ev.created_at ? new Date(ev.created_at).toLocaleDateString() : "Recent"}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 4: CAREER INTELLIGENCE AI ASSISTANT */}
      {activeTab === "assistant" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {QUICK_ASSISTANT_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => handleAskAssistant(q)}
                className="px-3 py-1.5 rounded-xl bg-[#F7F5F2] hover:bg-[#E8DFF0] border border-[#E6E1EC] text-[11px] font-semibold text-[#28252D] cursor-pointer transition-colors"
              >
                {q}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleAskAssistant();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={assistantInput}
              onChange={(e) => setAssistantInput(e.target.value)}
              placeholder="Ask about your readiness, missing skills, next projects, or job fit..."
              className="flex-1 px-4 py-2.5 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] text-xs text-[#28252D] outline-none focus:border-[#5F4A8B]"
            />
            <button
              type="submit"
              disabled={assistantLoading || !assistantInput.trim()}
              className="px-4 py-2.5 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] disabled:opacity-50 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{assistantLoading ? "Analyzing..." : "Ask AI"}</span>
            </button>
          </form>

          {assistantResponse && (
            <div className="rounded-2xl bg-[#F7F5F2] border border-[#E6E1EC] p-5 space-y-4">
              <div className="flex items-center justify-between text-[10px] font-mono font-bold text-[#5F4A8B] uppercase">
                <span>Grounded Career Intelligence Response</span>
                <span>
                  {assistantResponse.source === "ai_core"
                    ? `Provider: ${assistantResponse.provider || "Hirevix AI"}`
                    : "Deterministic Evidence Engine"}
                </span>
              </div>
              <div className="text-xs text-[#28252D] whitespace-pre-line leading-relaxed">
                {assistantResponse.answer}
              </div>

              {assistantResponse.evidence_citations?.length > 0 && (
                <div className="pt-3 border-t border-[#E6E1EC] space-y-1.5">
                  <div className="text-[10px] font-mono font-bold text-[#575163] uppercase">
                    Source Context Used
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {assistantResponse.evidence_citations.map((c, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-lg bg-white border border-[#E6E1EC] text-[11px] text-[#28252D]"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {assistantResponse.recommended_next_steps?.length > 0 && (
                <div className="pt-2 flex flex-wrap gap-2">
                  {assistantResponse.recommended_next_steps.map((step, idx) => (
                    <Link
                      key={idx}
                      href={step.href || "/career"}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#5F4A8B] text-white text-[11px] font-bold no-underline"
                    >
                      <span>{step.title}</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
