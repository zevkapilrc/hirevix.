"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeftRight, Sparkles, RefreshCw } from "lucide-react";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { useResumeAIStore } from "@/src/modules/resume-ai/store/useResumeAIStore";
import { useLearningStore } from "@/src/modules/learning/store/useLearningStore";
import { analyzeSkillGap } from "@/src/modules/skill-gap/services/skillGapIntelligenceEngine";
import {
  AnalyzedSkill,
  SkillGapAnalysisResult,
  SkillStatus,
  SkillPriority,
  SkillCategory,
} from "@/src/modules/skill-gap/types";

import { SkillGapHeader } from "@/src/modules/skill-gap/components/SkillGapHeader";
import { SkillGapSummaryBar } from "@/src/modules/skill-gap/components/SkillGapSummaryBar";
import { ReadinessMethodologyModal } from "@/src/modules/skill-gap/components/ReadinessMethodologyModal";
import { PriorityGapsSection } from "@/src/modules/skill-gap/components/PriorityGapsSection";
import { SkillMatrixToolbar } from "@/src/modules/skill-gap/components/SkillMatrixToolbar";
import { SkillMatrixTable } from "@/src/modules/skill-gap/components/SkillMatrixTable";
import { SkillDetailDrawer } from "@/src/modules/skill-gap/components/SkillDetailDrawer";
import { SkillActionPlanSection } from "@/src/modules/skill-gap/components/SkillActionPlanSection";
import { CareerComparisonModal } from "@/src/modules/skill-gap/components/CareerComparisonModal";
import { SkillGapSkeletonLoader } from "@/src/modules/skill-gap/components/SkillGapSkeletonLoader";
import { SkillGapEmptyState } from "@/src/modules/skill-gap/components/SkillGapEmptyState";

export function SkillGapIntelligenceView() {
  const router = useRouter();

  // Connected real user data stores
  const candidateProfile = useCareerProfileStore((s) => s.candidateProfile);
  const userProfile = useCareerProfileStore((s) => s.profile);
  const { analysisResult: resumeAnalysis } = useResumeAIStore();
  const completedModuleIds = useLearningStore((s) => s.completedModuleIds) || [];

  // Active target role (default to candidate's goal or AI Engineer)
  const initialRole =
    userProfile?.targetRole ||
    candidateProfile?.domain?.primaryDomain ||
    "AI Engineer";

  const [targetRole, setTargetRole] = useState<string>(initialRole);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [analysis, setAnalysis] = useState<SkillGapAnalysisResult | null>(null);

  // Selected skill for side drawer
  const [selectedSkill, setSelectedSkill] = useState<AnalyzedSkill | null>(null);

  // Modals state
  const [isMethodologyOpen, setIsMethodologyOpen] = useState<boolean>(false);
  const [isComparisonOpen, setIsComparisonOpen] = useState<boolean>(false);

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<SkillStatus | "all">("all");
  const [priorityFilter, setPriorityFilter] = useState<SkillPriority | "all">("all");
  const [categoryFilter, setCategoryFilter] = useState<SkillCategory | "all">("all");
  const [sortBy, setSortBy] = useState<"priority" | "gap" | "name" | "status">("priority");

  // Re-run analysis when target role changes
  const executeAnalysis = (roleToAnalyze: string) => {
    setIsAnalyzing(true);

    setTimeout(() => {
      // Aggregate user skills from profile
      const technicalSkills = candidateProfile?.skills?.technical || [];
      const detailedSkills = (userProfile?.detailedSkills || []).map((s) => s.name);
      const combinedSkills = Array.from(new Set([...technicalSkills, ...detailedSkills]));

      // Run real intelligence engine
      const result = analyzeSkillGap(
        roleToAnalyze,
        combinedSkills,
        resumeAnalysis,
        completedModuleIds
      );

      setAnalysis(result);
      setIsAnalyzing(false);
    }, 600);
  };

  // Initial analysis on mount
  useEffect(() => {
    executeAnalysis(targetRole);
  }, [targetRole]);

  // Handle Target Role Switch
  const handleTargetRoleChange = (newRole: string) => {
    setTargetRole(newRole);
    executeAnalysis(newRole);
  };

  // Handle Self Assessment Update in Drawer
  const handleUpdateSelfAssessment = (skillName: string, level: string) => {
    if (!analysis) return;

    const updatedSkills = analysis.skills.map((s) => {
      if (s.name.toLowerCase() === skillName.toLowerCase()) {
        const hasExisting = s.evidence.some((e) => e.sourceType === "self_assessed");
        const newEvidence = hasExisting
          ? s.evidence.map((e) =>
              e.sourceType === "self_assessed"
                ? { ...e, detail: `Self-assessed proficiency: ${level}` }
                : e
            )
          : [
              ...s.evidence,
              {
                sourceType: "self_assessed" as const,
                sourceName: "User Self-Assessment",
                detail: `Self-assessed proficiency: ${level}`,
                verified: false,
              },
            ];

        return {
          ...s,
          currentLevel: (level === "Advanced" ? "Advanced" : level === "Comfortable" ? "Intermediate" : "Beginner") as any,
          status: (level === "Advanced" || level === "Comfortable" ? "developing" : "needs_development") as any,
          evidence: newEvidence,
        };
      }
      return s;
    });

    setAnalysis({
      ...analysis,
      skills: updatedSkills,
    });
  };

  // Filter & Sort Skills for Matrix Table
  const filteredSkills = useMemo(() => {
    if (!analysis) return [];

    return analysis.skills
      .filter((skill) => {
        // Search query
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchesName = skill.name.toLowerCase().includes(q);
          const matchesCategory = skill.category.toLowerCase().includes(q);
          const matchesWhere = skill.whereItIsUsed.toLowerCase().includes(q);
          if (!matchesName && !matchesCategory && !matchesWhere) return false;
        }

        // Status filter
        if (statusFilter !== "all" && skill.status !== statusFilter) {
          return false;
        }

        // Priority filter
        if (priorityFilter !== "all" && skill.priority !== priorityFilter) {
          return false;
        }

        // Category filter
        if (categoryFilter !== "all" && skill.category !== categoryFilter) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === "priority") {
          const priorityWeights = { critical: 0, high: 1, medium: 2, low: 3 };
          return priorityWeights[a.priority] - priorityWeights[b.priority];
        }
        if (sortBy === "gap") {
          const gapWeights = { Large: 0, Moderate: 1, Low: 2, None: 3 };
          return gapWeights[a.gapMagnitude] - gapWeights[b.gapMagnitude];
        }
        if (sortBy === "name") {
          return a.name.localeCompare(b.name);
        }
        if (sortBy === "status") {
          const statusWeights = { missing: 0, needs_development: 1, developing: 2, strong: 3 };
          return statusWeights[a.status] - statusWeights[b.status];
        }
        return 0;
      });
  }, [analysis, searchQuery, statusFilter, priorityFilter, categoryFilter, sortBy]);

  return (
    <div className="bg-[#F5F1E9] text-[#575163] min-h-screen pb-24 font-body selection:bg-[#E7E3F5] selection:text-[#575163]">
      
      {/* ── EXPANSIVE CONTAINER (Max-width 1720px) ── */}
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 pt-8 pb-12 space-y-8">
        
        {/* SECTION 1: Skill Gap Header */}
        <SkillGapHeader
          targetRole={targetRole}
          onTargetRoleChange={handleTargetRoleChange}
          onAnalyze={() => executeAnalysis(targetRole)}
          isAnalyzing={isAnalyzing}
          sourcesUsed={
            analysis?.sourcesUsed || {
              hasResume: Boolean(resumeAnalysis),
              hasProfile: Boolean(candidateProfile?.skills?.technical?.length),
              hasLearning: completedModuleIds.length > 0,
              hasProjects: Boolean(resumeAnalysis?.projects?.length),
            }
          }
        />

        {/* Global Toolbar Action to Compare Careers */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-[#FFFFFF] rounded-xl border border-[#E7E3F5] px-5 py-3 shadow-2xs font-ui">
          <div className="flex items-center gap-2 text-xs text-[#7E778B]">
            <span className="w-2 h-2 rounded-full bg-[#16A34A]" />
            <span>Active Benchmark: <strong className="text-[#575163]">{targetRole}</strong></span>
          </div>

          <button
            onClick={() => setIsComparisonOpen(true)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#575163] hover:text-[#575163] bg-[#F7F5F2] hover:bg-[#E5DED3] px-3.5 py-1.5 rounded-lg border border-[#E7E3F5] transition cursor-pointer"
          >
            <ArrowLeftRight size={13} />
            <span>Compare Across Career Paths</span>
          </button>
        </div>

        {/* Loading State or Rendered Workspace */}
        {isAnalyzing ? (
          <SkillGapSkeletonLoader />
        ) : analysis ? (
          <>
            {/* SECTION 2: Analysis Summary & Career Readiness Score */}
            <SkillGapSummaryBar
              targetRole={targetRole}
              counts={analysis.counts}
              readiness={analysis.readiness}
              onOpenMethodology={() => setIsMethodologyOpen(true)}
            />

            {/* SECTION 3: Highest-Priority Gaps */}
            <PriorityGapsSection
              priorityGaps={analysis.topPriorityGaps}
              onSelectSkill={(skill) => setSelectedSkill(skill)}
            />

            {/* SECTION 4: Skill Matrix Workspace */}
            <section className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#575163] tracking-tight">
                    Comprehensive Competency Matrix
                  </h3>
                  <p className="text-xs text-[#7E778B] mt-0.5">
                    Full breakdown of required, recommended, and optional competencies for {targetRole}.
                  </p>
                </div>
              </div>

              {/* Toolbar */}
              <SkillMatrixToolbar
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                statusFilter={statusFilter}
                onStatusFilterChange={setStatusFilter}
                priorityFilter={priorityFilter}
                onPriorityFilterChange={setPriorityFilter}
                categoryFilter={categoryFilter}
                onCategoryFilterChange={setCategoryFilter}
                sortBy={sortBy}
                onSortByChange={setSortBy}
                totalFiltered={filteredSkills.length}
              />

              {/* Matrix Table / Mobile Cards */}
              <SkillMatrixTable
                skills={filteredSkills}
                onSelectSkill={(skill) => setSelectedSkill(skill)}
              />
            </section>

            {/* SECTION 5: Action Plan & "What Should I Learn First?" */}
            <SkillActionPlanSection
              skills={analysis.skills}
              topGaps={analysis.topPriorityGaps}
              onSelectSkill={(skill) => setSelectedSkill(skill)}
              targetRole={targetRole}
            />
          </>
        ) : (
          <SkillGapEmptyState onSelectRole={handleTargetRoleChange} />
        )}

      </div>

      {/* ── SKILL DETAIL DRAWER (Section 16) ── */}
      <SkillDetailDrawer
        skill={selectedSkill}
        onClose={() => setSelectedSkill(null)}
        targetRole={targetRole}
        onUpdateSelfAssessment={handleUpdateSelfAssessment}
      />

      {/* ── METHODOLOGY & TRANSPARENCY MODAL (Section 8 & 42) ── */}
      <ReadinessMethodologyModal
        isOpen={isMethodologyOpen}
        onClose={() => setIsMethodologyOpen(false)}
        targetRole={targetRole}
      />

      {/* ── CAREER COMPARISON MODAL (Section 31) ── */}
      <CareerComparisonModal
        isOpen={isComparisonOpen}
        onClose={() => setIsComparisonOpen(false)}
        onSelectRole={handleTargetRoleChange}
        currentRole={targetRole}
      />

    </div>
  );
}
