"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { BrainCircuit, Target, ArrowRight } from "lucide-react";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { useResumeAIStore } from "@/src/modules/resume-ai/store/useResumeAIStore";

import { InterviewTab, InterviewTarget, PreparationPlanDay, DsaTopic, InterviewQuestion } from "../types";
import { calculateInterviewReadiness, generatePersonalizedPreparationPlan, generateResumeDefenseQuestions } from "../services/interviewIntelligenceEngine";

import { InterviewHeader } from "./InterviewHeader";
import { InterviewReadinessOverview } from "./InterviewReadinessOverview";
import { InterviewTargetModal } from "./InterviewTargetModal";
import { InterviewTabsNav } from "./InterviewTabsNav";
import { PreparationPlanSection } from "./PreparationPlanSection";
import { CodingDsaSection } from "./CodingDsaSection";
import { CodingPracticeEditor } from "./CodingPracticeEditor";
import { TechnicalAiSection } from "./TechnicalAiSection";
import { SystemDesignSection } from "./SystemDesignSection";
import { BehavioralStarSection } from "./BehavioralStarSection";
import { MockInterviewSection } from "./MockInterviewSection";
import { QuestionBankSection } from "./QuestionBankSection";
import { CompanyPrepSection } from "./CompanyPrepSection";
import { TechInterviewHandbookSection } from "./TechInterviewHandbookSection";
import { InterviewHistorySection } from "./InterviewHistorySection";
import { ResumeDefenseBanner } from "./ResumeDefenseBanner";

interface HirevixInterviewIntelligenceViewProps {
  initialTab?: InterviewTab;
}

export const HirevixInterviewIntelligenceView: React.FC<HirevixInterviewIntelligenceViewProps> = ({
  initialTab,
}) => {
  const searchParams = useSearchParams();
  const urlTab = searchParams?.get("tab") as InterviewTab | null;
  const urlRole = searchParams?.get("role");

  // Read stores
  const userProfile = useCareerProfileStore((s) => s.profile);
  const candidateProfile = useCareerProfileStore((s) => s.candidateProfile);
  const { analysisResult: resumeAnalysis } = useResumeAIStore();

  // Active target role configuration
  const initialRole =
    urlRole ||
    userProfile?.targetRole ||
    candidateProfile?.domain?.primaryDomain ||
    "AI Engineer";

  const [target, setTarget] = useState<InterviewTarget>({
    role: initialRole,
    experienceLevel: "Entry Level",
    targetCompanies: ["Anthropic", "Stripe", "Google", "OpenAI"],
    prepTimelineDays: 21,
  });

  const [activeTab, setActiveTab] = useState<InterviewTab>(
    initialTab || urlTab || "overview"
  );

  const [isTargetModalOpen, setIsTargetModalOpen] = useState(false);

  // Active practice problem for CodingPracticeEditor
  const [activeCodingProblem, setActiveCodingProblem] = useState<any>(null);

  // Completed plan day tracking
  const [completedDayIds, setCompletedDayIds] = useState<string[]>(["day-1"]);

  // Calculate dynamic readiness & 21-day plan
  const technicalSkills = candidateProfile?.skills?.technical || [];
  const detailedSkills = (userProfile?.detailedSkills || []).map((s) => s.name);
  const combinedSkills = Array.from(new Set([...technicalSkills, ...detailedSkills]));

  const readiness = calculateInterviewReadiness(
    combinedSkills,
    resumeAnalysis,
    completedDayIds
  );

  const [planDays, setPlanDays] = useState<PreparationPlanDay[]>(() =>
    generatePersonalizedPreparationPlan(target.role, combinedSkills)
  );

  // Generate resume-defense questions
  const resumeDefenseQuestions = generateResumeDefenseQuestions(resumeAnalysis);

  // Handle Target Goal updates
  const handleSaveTarget = (updated: InterviewTarget) => {
    setTarget(updated);
    setPlanDays(generatePersonalizedPreparationPlan(updated.role, combinedSkills));
  };

  // Toggle completion of day in plan
  const handleToggleCompleteDay = (dayId: string) => {
    if (completedDayIds.includes(dayId)) {
      setCompletedDayIds(completedDayIds.filter((id) => id !== dayId));
      setPlanDays(planDays.map((d) => (d.id === dayId ? { ...d, status: "up_next" } : d)));
    } else {
      setCompletedDayIds([...completedDayIds, dayId]);
      setPlanDays(planDays.map((d) => (d.id === dayId ? { ...d, status: "completed" } : d)));
    }
  };

  // Launch practice for topic or question
  const handlePracticeTopic = (topic: DsaTopic) => {
    setActiveCodingProblem({
      title: `${topic.name}: Classic Algorithmic Pattern`,
      difficulty: topic.difficulty,
      description: `Implement the foundational pattern for ${topic.name}. Focus on optimal ${topic.complexity.time} time complexity.`,
      examples: [
        { input: "Sample input collection", output: "Optimal partition or target index" },
      ],
      starterCode: `# ${topic.name} Implementation
def solve_problem(data):
    # TODO: Implement ${topic.patterns[0]} pattern
    pass
`,
    });
    setActiveTab("coding");
  };

  const handlePracticeQuestion = (question: InterviewQuestion) => {
    setActiveCodingProblem({
      title: question.title,
      difficulty: question.difficulty,
      description: question.approach,
      examples: [
        { input: "Sample input", output: "Target output" },
      ],
      starterCode: question.codeSnippet || `# ${question.title}\ndef solve():\n    pass\n`,
    });
    setActiveTab("coding");
  };

  return (
    <div className="bg-[#FFFFFF] text-[#0B1535] min-h-screen pb-24 selection:bg-[#F5F7FC] selection:text-[#120D2B] font-body">
      
      {/* Expansive Container (1720px max-width) */}
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 pt-8 pb-12 space-y-8">
        
        {/* SECTION 1: Hero Header */}
        <InterviewHeader
          target={target}
          onEditTarget={() => setIsTargetModalOpen(true)}
          onContinuePrep={() => setActiveTab("plan")}
          onStartMock={() => setActiveTab("mock")}
          onSelectTab={(tab) => setActiveTab(tab as any)}
        />

        {/* SECTION 2: Readiness Overview */}
        <InterviewReadinessOverview
          readiness={readiness}
          targetRole={target.role}
        />

        {/* Contextual Career Intelligence: Twin & Missions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
          <div className="p-4 rounded-2xl bg-white border border-[#E9E2FF] shadow-2xs flex flex-col justify-between group hover:border-[#E9E2FF] transition-colors">
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="w-8 h-8 rounded-lg bg-[#EBF1FA] text-[#120D2B] flex items-center justify-center">
                  <BrainCircuit className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-[#EBF1FA] text-[#120D2B]">
                  Twin Diagnostics
                </span>
              </div>
              <h4 className="text-sm font-semibold text-[#0B1535] group-hover:text-[#120D2B] transition-colors m-0">
                Prepare for your next step
              </h4>
              <p className="text-xs text-[#4A5578] mt-1 leading-relaxed m-0">
                Use relevant interview feedback to calibrate technical readiness and identify what to practice next for {target.role}.
              </p>
            </div>
            <Link
              href={`/career-intelligence/twin?role=${encodeURIComponent(target.role)}`}
              className="mt-4 pt-3 border-t border-[#F5F7FC] text-xs font-semibold text-[#120D2B] flex items-center justify-between no-underline"
            >
              <span>Explore Career Twin</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-[#E9E2FF] shadow-2xs flex flex-col justify-between group hover:border-[#E9E2FF] transition-colors">
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="w-8 h-8 rounded-lg bg-[#E8EEFF] text-[#2F5BFF] flex items-center justify-center">
                  <Target className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-[#E8EEFF] text-[#2F5BFF]">
                  Missions
                </span>
              </div>
              <h4 className="text-sm font-semibold text-[#0B1535] group-hover:text-[#120D2B] transition-colors m-0">
                Keep building role readiness
              </h4>
              <p className="text-xs text-[#4A5578] mt-1 leading-relaxed m-0">
                Find practical project and algorithm missions connected directly to the skills you want to strengthen.
              </p>
            </div>
            <Link
              href="/career-intelligence/missions"
              className="mt-4 pt-3 border-t border-[#F5F7FC] text-xs font-semibold text-[#120D2B] flex items-center justify-between no-underline"
            >
              <span>View Career Missions</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </div>

        {/* SECTION 3: Resume Defense Project Questions */}
        {resumeDefenseQuestions.length > 0 && (
          <ResumeDefenseBanner
            questions={resumeDefenseQuestions}
            onPracticeQuestion={() => setActiveTab("behavioral")}
          />
        )}

        {/* SECTION 4: Segmented Product Navigation Tabs */}
        <InterviewTabsNav
          activeTab={activeTab}
          onSelectTab={setActiveTab}
        />

        {/* SECTION 5: Dynamic Workspace Views */}
        <div className="transition-all duration-200">
          
          {/* TAB 1: OVERVIEW COMPOSITE VIEW */}
          {activeTab === "overview" && (
            <div className="space-y-8">
              {/* Active Day Roadmap */}
              <PreparationPlanSection
                planDays={planDays}
                targetRole={target.role}
                onStartDay={(day) => {
                  if (day.focusArea === "Coding & DSA") setActiveTab("coding");
                  else if (day.focusArea === "System Design") setActiveTab("system_design");
                  else if (day.focusArea === "Behavioral & STAR") setActiveTab("behavioral");
                  else if (day.focusArea === "Mock Interview") setActiveTab("mock");
                  else setActiveTab("technical");
                }}
                onToggleCompleteDay={handleToggleCompleteDay}
              />

              {/* Coding DSA Roadmap Preview */}
              <CodingDsaSection onPracticeTopic={handlePracticeTopic} />

              {/* Free Open-Source Resources Hub */}
              <TechInterviewHandbookSection />
            </div>
          )}

          {/* TAB 2: 21-DAY PREPARATION ROADMAP */}
          {activeTab === "plan" && (
            <PreparationPlanSection
              planDays={planDays}
              targetRole={target.role}
              onStartDay={(day) => {
                if (day.focusArea === "Coding & DSA") setActiveTab("coding");
                else if (day.focusArea === "System Design") setActiveTab("system_design");
                else if (day.focusArea === "Behavioral & STAR") setActiveTab("behavioral");
                else if (day.focusArea === "Mock Interview") setActiveTab("mock");
                else setActiveTab("technical");
              }}
              onToggleCompleteDay={handleToggleCompleteDay}
            />
          )}

          {/* TAB 3: CODING & DSA ROADMAP + PRACTICE IDE */}
          {activeTab === "coding" && (
            <div className="space-y-8">
              {activeCodingProblem && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#120D2B] uppercase tracking-wider font-mono">
                      Active Interactive Practice Lab
                    </span>
                    <button
                      onClick={() => setActiveCodingProblem(null)}
                      className="text-xs font-bold text-[#4A5578] hover:text-[#0B1535]"
                    >
                      Hide Editor & Browse 20 Topics
                    </button>
                  </div>
                  <CodingPracticeEditor initialProblem={activeCodingProblem} />
                </div>
              )}
              <CodingDsaSection onPracticeTopic={handlePracticeTopic} />
            </div>
          )}

          {/* TAB 4: TECHNICAL & AI ENGINEER DEPTH */}
          {activeTab === "technical" && <TechnicalAiSection />}

          {/* TAB 5: SYSTEM DESIGN ARENA */}
          {activeTab === "system_design" && <SystemDesignSection />}

          {/* TAB 6: BEHAVIORAL STAR STORY BUILDER */}
          {activeTab === "behavioral" && <BehavioralStarSection />}

          {/* TAB 7: LIVE AI MOCK INTERVIEW SIMULATOR */}
          {activeTab === "mock" && <MockInterviewSection targetRole={target.role} />}

          {/* TAB 8: SEARCHABLE QUESTION BANK */}
          {activeTab === "questions" && (
            <QuestionBankSection onPracticeQuestion={handlePracticeQuestion} />
          )}

          {/* TAB 9: TARGET COMPANY PREPARATION */}
          {activeTab === "company" && <CompanyPrepSection />}

          {/* TAB 10: FREE OPEN-SOURCE RESOURCES */}
          {activeTab === "resources" && <TechInterviewHandbookSection />}

          {/* TAB 11: SESSION TELEMETRY & HISTORY */}
          {activeTab === "history" && <InterviewHistorySection />}

        </div>

      </div>

      {/* Target Goal Configuration Modal */}
      <InterviewTargetModal
        isOpen={isTargetModalOpen}
        onClose={() => setIsTargetModalOpen(false)}
        target={target}
        onSaveTarget={handleSaveTarget}
      />

    </div>
  );
};
