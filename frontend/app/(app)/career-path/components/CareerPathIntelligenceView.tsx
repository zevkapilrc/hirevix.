"use client";

import React, { useState, useMemo, useEffect, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Compass,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  BookOpen,
  FolderGit2,
  Target,
  Layers,
  Award,
  ChevronRight,
  TrendingUp,
  Briefcase,
  AlertTriangle,
  GraduationCap,
  Clock,
  ShieldCheck,
  BrainCircuit,
  Upload,
  CircleDot,
  Brain,
  Route,
  Users,
  Calendar,
  Check,
  ExternalLink,
  Printer,
  Bot,
  Info,
  RefreshCw,
  FileText,
  X,
  Sliders,
} from "lucide-react";
import { useCareerProfileStore, EMPTY_CAREER_PROFILE } from "@/src/store/useCareerProfileStore";
import { DirectionalConnector } from "@/src/components/storytelling/DirectionalConnector";
import type { CareerProfile } from "@/src/store/useCareerProfileStore";
import type {
  CareerDomain,
  CareerMode,
  GrowthDimension,
  CareerGap,
  VerifiedFreeCourse,
  ProjectRecommendation,
  RoadmapStage,
  JobMarketStat,
  EvidenceRecord,
  WeeklyTask,
} from "@/src/modules/career-growth/types";
import {
  detectCareerDomain,
  compute10XGrowthScorecard,
  generateDomainRoadmap,
  analyzeCareerGaps,
  getDomainProjects,
  getJobMarketStats,
  generateWeeklyPlan,
  VERIFIED_FREE_COURSES,
} from "@/src/modules/career-growth/services/growthEngine";

// Sub-components & Drawers
import { EvidenceDrawer } from "@/src/modules/career-growth/components/EvidenceDrawer";
import { EditGoalModal } from "@/src/modules/career-growth/components/EditGoalModal";
import { CourseDetailModal } from "@/src/modules/career-growth/components/CourseDetailModal";
import { SkillQuizModal } from "@/src/modules/career-growth/components/SkillQuizModal";
import { CareerCopilotDrawer } from "@/src/modules/career-growth/components/CareerCopilotDrawer";
import { CareerGrowthReportModal } from "@/src/modules/career-growth/components/CareerGrowthReportModal";

// Local storage key for persistent roadmap milestone tracking
const STORAGE_KEY = "hirevix_career_path_progress_v2";

// â”€â”€ DEMO EXPLORATION PROFILE (Used when user hasn't uploaded resume yet) â”€â”€â”€â”€â”€
const DEMO_AI_PROFILE: CareerProfile = {
  ...EMPTY_CAREER_PROFILE,
  personalInfo: {
    name: "Elsa",
    email: "elsa@university.edu",
    phone: "+1 (555) 234-8901",
    location: "San Francisco, CA / Remote",
    links: {
      github: "https://github.com/elsa-ai",
      linkedin: "https://linkedin.com/in/elsa-ai",
      portfolio: "https://elsa.dev",
    },
    summary:
      "AI & Data Science undergraduate focusing on applied machine learning, exploratory data science, and scalable backend pipelines.",
  },
  education: [
    {
      degree: "B.S. in Artificial Intelligence & Data Science",
      institution: "Institute of Technology",
      year: "2022 - 2026",
      gpa: "3.85 / 4.0",
      field: "Computer Science & AI",
    },
  ],
  experience: [
    {
      title: "Machine Learning Research Intern",
      company: "Apex Intelligence Lab",
      duration: "May 2025 - August 2025",
      location: "Hybrid",
      bullets: [
        "Trained and evaluated Random Forest & XGBoost classifiers for tabular anomaly detection achieving 94.2% ROC-AUC.",
        "Engineered automated feature selection pipelines with Pandas and Scikit-Learn across 1.2M customer interaction records.",
      ],
    },
  ],
  skills: ["Python", "SQL", "Machine Learning", "Data Analysis", "Pandas", "Scikit-Learn", "Git"],
  projects: [
    {
      name: "AI Resume Intelligence System",
      description: "Semantic parser and skill extractor evaluating ATS compatibility using vector similarity embeddings.",
      techStack: ["Python", "FastAPI", "PostgreSQL", "Sentence-Transformers"],
      metrics: ["Processed 5,000+ benchmark resumes with 92% extraction accuracy."],
    },
  ],
  certifications: [
    {
      name: "Machine Learning Specialization",
      issuer: "DeepLearning.AI",
      date: "2024",
    },
  ],
  achievements: [
    "Dean's Honor Roll (Top 5% Academic Standing)",
    "1st Place Hackathon Winner - Autonomous Data Pipelines",
  ],
  currentRole: "AI & Data Science Student",
  targetRoles: ["AI Engineer"],
  careerLevel: "Student / Early Career",
  industries: ["Artificial Intelligence", "Technology", "Software"],
  technicalSkills: [
    { name: "Python", proficiency: "Strong", score: 92, evidence: "Used across 3 projects and internship" },
    { name: "Machine Learning", proficiency: "Good", score: 85, evidence: "Trained Random Forest and XGBoost" },
    { name: "SQL", proficiency: "Good", score: 78, evidence: "Relational queries on 1.2M rows" },
    { name: "Docker", proficiency: "Gap", score: 25, evidence: "No containerization detected" },
  ],
  softSkills: [
    { name: "Analytical Problem Solving", proficiency: "Strong" },
    { name: "Cross-Functional Collaboration", proficiency: "Good" },
  ],
  missingSkills: [
    {
      name: "Docker",
      importance: "Critical",
      targetRole: "AI Engineer",
      why: "78% of AI Engineer job requisitions require production container packaging.",
      currentLevel: "Beginner",
      targetLevel: "Intermediate",
      recommendedLearning: "Docker Hands-On Getting Started (Official Docs)",
      projectSuggestion: "Containerize AI Inference API with Docker & Compose",
      interviewRelevance: "High (Multi-stage build & volume isolation questions)",
      jobRelevance: "Critical prerequisite across 78% of active listings",
    },
    {
      name: "Cloud Infrastructure (AWS/GCP)",
      importance: "High",
      targetRole: "AI Engineer",
      why: "Deploying model endpoints into scalable cloud environments.",
      currentLevel: "None",
      targetLevel: "Foundational",
      recommendedLearning: "Cloud Computing Fundamentals (SWAYAM / NPTEL)",
      projectSuggestion: "Deploy inference endpoint on AWS ECS or GCP Cloud Run",
      interviewRelevance: "System architecture and latency optimization",
      jobRelevance: "70% frequency in mid-senior roles",
    },
  ],
  strengths: ["Strong Python Fundamentals", "Statistical Modeling", "Git Version Control"],
  weaknesses: ["Production Containerization", "Cloud Telemetry", "Asynchronous Serving"],
  atsScore: 82,
  careerReadiness: 64,
  readinessBreakdown: {
    technicalSkills: 75,
    experience: 55,
    projects: 70,
    education: 90,
    communication: 80,
    certifications: 60,
    industryAlignment: 72,
  },
  careerInterests: ["Production AI", "LLM Systems", "Data Infrastructure"],
  preferredLocations: ["San Francisco, CA", "Bengaluru", "Remote"],
  preferredWorkMode: "Hybrid",
  salaryExpectation: { current: "Fresher / Intern", target: "â‚¹14L - â‚¹22L / $110k - $145k", currency: "INR/USD" },
  jobPreferences: {
    roles: ["AI Engineer", "ML Engineer", "Data Scientist"],
    industries: ["AI SaaS", "Healthcare AI", "FinTech"],
    seniority: "Associate / Junior AI Engineer",
  },
  phases: [],
  careerJourney: [],
  nextBestAction: {
    title: "Docker Fundamentals",
    category: "Learning",
    description: "Your target AI Engineer path requires production deployment skills, and Docker was not detected in your verified profile.",
    impact: "+14% Job Match for AI Engineer",
    ctaText: "Start Learning",
    ctaLink: "#learning-path",
  },
  interviewPrep: {
    readinessScore: 58,
    questionsCompleted: 4,
    technicalScore: 72,
    communicationScore: 68,
    confidenceScore: 70,
    questions: [
      {
        id: "q_docker_1",
        category: "Technical",
        question: "Explain the difference between a Docker image layer and a running container. Why is layer caching critical?",
        resumeSource: "Target AI Engineer prerequisite",
        difficulty: "Medium",
        idealAnswerFramework: "STAR / Technical architecture definition",
        idealKeywords: ["Image Layers", "Read-Only UnionFS", "Container Layer", "Build Cache"],
      },
    ],
  },
  lastUpdated: new Date().toISOString(),
};

export function CareerPathIntelligenceView() {
  const router = useRouter();
  const storeProfile = useCareerProfileStore((s) => s.profile);
  const setStoreProfile = useCareerProfileStore((s) => s.setProfile);

  // Determine if active user has real verified data
  const hasRealData = Boolean(
    storeProfile &&
      storeProfile.skills &&
      storeProfile.skills.length > 0 &&
      storeProfile.personalInfo?.name &&
      storeProfile.personalInfo.name !== "Elsa"
  );

  // Active Profile State
  const [profile, setProfile] = useState<CareerProfile>(() => {
    if (storeProfile && storeProfile.skills && storeProfile.skills.length > 0) {
      return storeProfile;
    }
    return DEMO_AI_PROFILE;
  });

  const isDemo = !hasRealData;

  // Active Target Role
  const [targetRole, setTargetRole] = useState(
    profile.targetRoles?.[0] || "AI Engineer"
  );

  // Weekly study commitment
  const [weeklyHours, setWeeklyHours] = useState(10);
  const [dailyTimeMinutes, setDailyTimeMinutes] = useState(45);
  const [learningModality, setLearningModality] = useState("Project-First (Build Capstones)");

  // Career Domain
  const domain: CareerDomain = useMemo(
    () => detectCareerDomain(profile, targetRole),
    [profile, targetRole]
  );

  // Modes: Standard, Student, Switch, Experienced
  const [careerMode, setCareerMode] = useState<CareerMode>("standard");

  // Persistent Milestones State
  const [completedMilestones, setCompletedMilestones] = useState<Record<string, boolean>>(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = localStorage.getItem(`${STORAGE_KEY}_milestones`);
        if (saved) return JSON.parse(saved);
      } catch {}
    }
    return { "stage-1-m1": true, "stage-1-m2": true };
  });

  // Project Statuses
  const [projectStatuses, setProjectStatuses] = useState<Record<string, "Planning" | "Building" | "Completed">>(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = localStorage.getItem(`${STORAGE_KEY}_projects`);
        if (saved) return JSON.parse(saved);
      } catch {}
    }
    return { "proj-1": "Building" };
  });

  // Interactive UI Selection States
  const [selectedDimension, setSelectedDimension] = useState<GrowthDimension | null>(null);
  const [selectedRoadmapStageId, setSelectedRoadmapStageId] = useState<string>("stage-2");
  const [activeGapFilter, setActiveGapFilter] = useState<"ALL" | "DO NEXT" | "DO SOON" | "DO LATER">("ALL");

  // Modals & Drawers
  const [evidenceModalItem, setEvidenceModalItem] = useState<EvidenceRecord | null>(null);
  const [isEditGoalOpen, setIsEditGoalOpen] = useState(false);
  const [activeCourseModal, setActiveCourseModal] = useState<VerifiedFreeCourse | null>(null);
  const [activeQuizSkill, setActiveQuizSkill] = useState<string | null>(null);
  const [isCopilotOpen, setIsCopilotOpen] = useState(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  const [verifiedQuizzesCount, setVerifiedQuizzesCount] = useState(1);
  const [newEvidenceAlert, setNewEvidenceAlert] = useState<string | null>(null);

  // Save progress changes to localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(`${STORAGE_KEY}_milestones`, JSON.stringify(completedMilestones));
        localStorage.setItem(`${STORAGE_KEY}_projects`, JSON.stringify(projectStatuses));
      } catch {}
    }
  }, [completedMilestones, projectStatuses]);

  // Derived Calculations
  const scorecard = useMemo(
    () =>
      compute10XGrowthScorecard(
        profile,
        profile.atsScore || 78,
        profile.careerReadiness || 64,
        Object.values(projectStatuses).filter((s) => s === "Completed").length,
        verifiedQuizzesCount
      ),
    [profile, projectStatuses, verifiedQuizzesCount]
  );

  const roadmap = useMemo(
    () =>
      generateDomainRoadmap(
        domain,
        profile.currentRole,
        targetRole,
        profile.skills,
        profile.careerReadiness
      ),
    [domain, profile.currentRole, targetRole, profile.skills, profile.careerReadiness]
  );

  const selectedRoadmapStage = useMemo(
    () => roadmap.find((s) => s.id === selectedRoadmapStageId) || roadmap[1] || roadmap[0],
    [roadmap, selectedRoadmapStageId]
  );

  const careerGaps = useMemo(
    () => analyzeCareerGaps(profile, domain, targetRole),
    [profile, domain, targetRole]
  );

  const filteredGaps = useMemo(() => {
    if (activeGapFilter === "ALL") return careerGaps;
    return careerGaps.filter((g) => g.priority === activeGapFilter);
  }, [careerGaps, activeGapFilter]);

  const projects = useMemo(
    () => getDomainProjects(domain, targetRole),
    [domain, targetRole]
  );

  const jobStats = useMemo(() => getJobMarketStats(targetRole), [targetRole]);

  const weeklyTasks = useMemo(
    () => generateWeeklyPlan(targetRole, careerGaps[0]?.targetSkill || "Docker"),
    [targetRole, careerGaps]
  );
  const [tasksList, setTasksList] = useState<WeeklyTask[]>(weeklyTasks);

  // Handle Weekly Task Toggle
  const handleToggleTask = (taskId: string) => {
    setTasksList((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, completed: !t.completed } : t))
    );
  };

  // Handle Milestone Checkbox Toggle
  const handleToggleMilestone = (milestoneKey: string) => {
    setCompletedMilestones((prev) => {
      const next = { ...prev, [milestoneKey]: !prev[milestoneKey] };
      return next;
    });
  };

  // Skill verification handler from Quiz
  const handleSkillVerified = (skillName: string) => {
    setVerifiedQuizzesCount((prev) => prev + 1);
    setProfile((prev) => {
      const updatedSkills = Array.from(new Set([...prev.skills, skillName]));
      const updatedReadiness = Math.min(100, (prev.careerReadiness || 60) + 6);
      const updatedMissing = (prev.missingSkills || []).filter((s) => s.name !== skillName);
      const updated: CareerProfile = {
        ...prev,
        skills: updatedSkills,
        careerReadiness: updatedReadiness,
        missingSkills: updatedMissing,
      };
      setStoreProfile(updated);
      return updated;
    });
    setNewEvidenceAlert(`Skill Verified: ${skillName} added to your active career profile.`);
  };

  // Target Goal Update
  const handleSaveGoal = (
    newRole: string,
    specialization: string,
    seniority: string,
    industry: string,
    hours?: number,
    modality?: string
  ) => {
    setTargetRole(newRole);
    if (hours) setWeeklyHours(hours);
    if (modality) setLearningModality(modality);
    setProfile((prev) => {
      const updated: CareerProfile = {
        ...prev,
        targetRoles: [newRole],
        careerLevel: seniority,
        industries: [industry],
      };
      setStoreProfile(updated);
      return updated;
    });
    setNewEvidenceAlert(`Career Goal Updated: Targeting ${newRole} with ${hours || 10}h weekly plan.`);
  };

  // Open Evidence Drawer helper
  const handleOpenEvidence = (
    item: string,
    section: string = "Skills",
    textSnippet?: string
  ) => {
    setEvidenceModalItem({
      item,
      source: "Resume",
      page: 1,
      section,
      originalText:
        textSnippet ||
        `Applicant resume demonstrates practical competence in ${item} with verified academic coursework and project repository implementations.`,
      confidenceScore: 94,
      verifiedAt: new Date().toISOString(),
    });
  };

  // Compute actual completed milestone count
  const completedMilestoneCount = Object.values(completedMilestones).filter(Boolean).length;
  const totalMilestonesCount = Math.max(8, roadmap.length * 2);
  const actualRoadmapProgress = Math.min(100, Math.round((completedMilestoneCount / totalMilestonesCount) * 100));

  return (
    <div className="text-[#28252D] space-y-8 font-sans selection:bg-[#E8EEFF] selection:text-[#28252D] overflow-x-hidden w-full min-w-0">
      {/* â”€â”€ TOP ANNOUNCEMENT / DEMO NOTICE BANNER â”€â”€ */}
      {isDemo && (
        <div className="bg-[#5F4A8B] text-white text-xs px-4 py-3 rounded-2xl border border-[#5F4A8B] shadow-xs">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
            <div className="flex items-center gap-2.5">
              <span className="px-2 py-0.5 rounded-full bg-white/15 text-[10px] font-mono font-bold uppercase tracking-wider text-[#E8EEFF]">
                Demo Exploration
              </span>
              <span className="text-[#E8EEFF] text-xs">
                Exploring default roadmap for <strong>{targetRole}</strong>. Set your custom goal or upload a resume to ground all recommendations in your personal background.
              </span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => setIsEditGoalOpen(true)}
                className="px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-semibold transition-colors"
              >
                Change Goal
              </button>
              <Link
                href="/resume/analyze"
                className="px-3.5 py-1.5 rounded-lg bg-[#FFFFFF] text-[#28252D] text-xs font-bold hover:bg-[#F7F5F2] transition-colors shadow-2xs no-underline flex items-center gap-1.5"
              >
                <Upload size={13} /> Upload My Resume
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* â”€â”€ NEW EVIDENCE ALERT â”€â”€ */}
      <AnimatePresence>
        {newEvidenceAlert && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-[#10B981] text-white text-xs px-4 py-2.5 rounded-xl shadow-xs"
          >
            <div className="flex items-center justify-between">
              <span className="font-semibold flex items-center gap-2">
                <CheckCircle2 size={16} />
                {newEvidenceAlert}
              </span>
              <button
                onClick={() => setNewEvidenceAlert(null)}
                className="text-white/80 hover:text-white font-bold text-sm ml-4"
              >
                âœ•
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* â”€â”€ SECTION 1: PAGE HEADER & ACTION BAR â”€â”€ */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#E6E1EC]">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl flex items-center justify-center text-white shadow-xs bg-[#5F4A8B] border border-[#5F4A8B] shrink-0">
            <Compass size={22} className="text-white" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#28252D] tracking-tight m-0">
                Your Career Path
              </h1>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-[#E8EEFF] text-[#28252D] border border-[#E6E1EC]">
                Target: {targetRole}
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-[#F7F5F2] text-[#575163] border border-[#E6E1EC] capitalize">
                Domain: {domain.replace("_", " ")}
              </span>
            </div>
            <p className="text-xs text-[#575163] mt-1 m-0">
              Turn your career goal into a practical plan of skills, projects, learning, and job-readiness milestones.
            </p>
          </div>
        </div>

        {/* Header Actions */}
        <div className="flex flex-wrap items-center gap-2 max-w-full">
          {/* Career Mode Selector */}
          <div className="bg-[#FFFFFF] p-1 rounded-xl border border-[#E6E1EC] shadow-2xs flex items-center gap-1 overflow-x-auto max-w-full no-scrollbar">
            {(
              [
                { id: "standard", label: "Standard" },
                { id: "student", label: "Student" },
                { id: "switch", label: "Switcher" },
                { id: "experienced", label: "Professional" },
              ] as const
            ).map((mode) => (
              <button
                key={mode.id}
                onClick={() => setCareerMode(mode.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all whitespace-nowrap shrink-0 ${
                  careerMode === mode.id
                    ? "bg-[#5F4A8B] text-white shadow-xs"
                    : "text-[#575163] hover:text-[#28252D] hover:bg-[#F7F5F2]"
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>

          {/* Update Goal CTA */}
          <button
            onClick={() => setIsEditGoalOpen(true)}
            className="py-1.5 px-3.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#000000] text-[#28252D] text-xs font-semibold transition-all shadow-2xs flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <Target size={13} /> Update Goal
          </button>

          {/* AI Advisory CTA */}
          <button
            onClick={() => setIsCopilotOpen(true)}
            className="py-1.5 px-3.5 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] text-[#28252D] hover:bg-[#E8EEFF] text-xs font-semibold transition-all shadow-2xs flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <Bot size={13} /> AI Advisory
          </button>

          {/* Export PDF CTA */}
          <button
            onClick={() => setIsReportModalOpen(true)}
            className="py-1.5 px-3 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-[#575163] hover:bg-[#F7F5F2] text-xs font-medium transition-all shadow-2xs flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <Printer size={13} /> Export PDF
          </button>
        </div>
      </div>

      {/* â”€â”€ MAKE YOUR CAREER PLAN ACTIONABLE (CAREER INTELLIGENCE INTEGRATION) â”€â”€ */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-5 border-l-4 border-l-[#000000] text-left">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#28252D] bg-[#E8EEFF] px-2 py-0.5 rounded-full">
                Career Intelligence Connected
              </span>
              <span className="text-xs font-semibold text-[#10B981] flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" />
                Synced with {targetRole}
              </span>
            </div>
            <h3 className="font-display font-extrabold text-base text-[#28252D] m-0">
              Make your career plan actionable
            </h3>
            <p className="text-xs text-[#575163] max-w-2xl m-0 leading-relaxed">
              Turn your selected career path into practical milestones, verified evidence, and real-time readiness scoring with Hirevix. Career Intelligence.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Link
              href={`/career-intelligence/twin?role=${encodeURIComponent(targetRole)}`}
              className="px-3.5 py-2 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs font-semibold transition-all no-underline shadow-xs flex items-center gap-1.5"
            >
              <BrainCircuit className="w-3.5 h-3.5" />
              <span>Open Career Twin</span>
            </Link>
            <Link
              href="/career-intelligence/missions"
              className="px-3.5 py-2 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#000000] text-[#28252D] text-xs font-semibold transition-all no-underline shadow-2xs flex items-center gap-1.5"
            >
              <Target className="w-3.5 h-3.5 text-[#5F4A8B]" />
              <span>Career Missions</span>
            </Link>
            <Link
              href="/career-intelligence/passport"
              className="px-3.5 py-2 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#000000] text-[#28252D] text-xs font-semibold transition-all no-underline shadow-2xs flex items-center gap-1.5"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#10B981]" />
              <span>Skill Passport</span>
            </Link>
          </div>
        </div>

        {/* â”€â”€ Visual Career Progression Chain â”€â”€ */}
        <div className="pt-4 border-t border-[#E6E1EC] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
          {/* Node 1: Current Baseline */}
          <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-[#F7F5F2] border border-[#CAD5EE] w-full sm:w-auto flex-1">
            <div className="w-6 h-6 rounded-lg bg-[#5F4A8B] text-white flex items-center justify-center font-mono text-[10px] font-bold">
              01
            </div>
            <div className="min-w-0">
              <span className="font-bold text-[#28252D] block truncate">Current Role</span>
              <span className="text-[10px] text-[#575163] font-mono block truncate">{profile.currentRole || "Emerging Specialist"}</span>
            </div>
          </div>

          <DirectionalConnector direction="horizontal" variant="subtle" size="sm" className="hidden sm:flex" />

          {/* Node 2: Competency Gaps */}
          <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-[#F7F5F2] border border-[#CAD5EE] w-full sm:w-auto flex-1">
            <div className="w-6 h-6 rounded-lg bg-amber-600 text-white flex items-center justify-center font-mono text-[10px] font-bold">
              02
            </div>
            <div className="min-w-0">
              <span className="font-bold text-[#28252D] block truncate">Identified Gaps</span>
              <span className="text-[10px] text-[#575163] font-mono block truncate">{careerGaps.length} areas to close</span>
            </div>
          </div>

          <DirectionalConnector direction="horizontal" variant="subtle" size="sm" className="hidden sm:flex" />

          {/* Node 3: Learning Curricula */}
          <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-[#F7F5F2] border border-[#CAD5EE] w-full sm:w-auto flex-1">
            <div className="w-6 h-6 rounded-lg bg-[#5F4A8B] text-white flex items-center justify-center font-mono text-[10px] font-bold">
              03
            </div>
            <div className="min-w-0">
              <span className="font-bold text-[#28252D] block truncate">Curated Learning</span>
              <span className="text-[10px] text-[#575163] font-mono block truncate">Verified Courses</span>
            </div>
          </div>

          <DirectionalConnector direction="horizontal" variant="subtle" size="sm" className="hidden sm:flex" />

          {/* Node 4: Capstone Projects */}
          <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-[#F7F5F2] border border-[#CAD5EE] w-full sm:w-auto flex-1">
            <div className="w-6 h-6 rounded-lg bg-[#10B981] text-white flex items-center justify-center font-mono text-[10px] font-bold">
              04
            </div>
            <div className="min-w-0">
              <span className="font-bold text-[#28252D] block truncate">Capstone Proof</span>
              <span className="text-[10px] text-[#575163] font-mono block truncate">{roadmap.length} Milestones</span>
            </div>
          </div>

          <DirectionalConnector direction="horizontal" variant="subtle" size="sm" className="hidden sm:flex" />

          {/* Node 5: Next Target Role */}
          <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-[#ECF5F0] border border-[#CBE3D6] w-full sm:w-auto flex-1">
            <div className="w-6 h-6 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-mono text-[10px] font-bold">
              05
            </div>
            <div className="min-w-0">
              <span className="font-bold text-emerald-950 block truncate">Target Role</span>
              <span className="text-[10px] text-[#287A55] font-mono block truncate">{targetRole}</span>
            </div>
          </div>
        </div>
      </div>

      {/* â”€â”€ SECTION 2: CAREER OVERVIEW DIAGNOSTIC SUMMARY â”€â”€ */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-1">
          <span className="text-[10px] font-mono uppercase text-[#758196] block font-semibold">
            Target Goal
          </span>
          <span className="text-sm font-bold text-[#28252D] block truncate">
            {targetRole}
          </span>
          <span className="text-[11px] text-[#575163] block truncate">
            {profile.careerLevel || "Early Career"}
          </span>
        </div>

        <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-1">
          <span className="text-[10px] font-mono uppercase text-[#758196] block font-semibold">
            Baseline Position
          </span>
          <span className="text-sm font-bold text-[#28252D] block truncate">
            {profile.currentRole || "Emerging Specialist"}
          </span>
          <span className="text-[11px] text-[#10B981] block font-medium">
            {profile.skills.length} Verified Skills
          </span>
        </div>

        <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-1">
          <span className="text-[10px] font-mono uppercase text-[#758196] block font-semibold">
            Active Stage
          </span>
          <span className="text-sm font-bold text-[#28252D] block truncate">
            Stage 02 â€¢ Core Skills
          </span>
          <span className="text-[11px] text-[#575163] block">
            In Progress
          </span>
        </div>

        <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-1">
          <span className="text-[10px] font-mono uppercase text-[#758196] block font-semibold">
            Milestones Tracked
          </span>
          <span className="text-sm font-bold text-[#28252D] block">
            {completedMilestoneCount} of {totalMilestonesCount} Done
          </span>
          <span className="text-[11px] text-[#10B981] block font-medium">
            {actualRoadmapProgress}% Completion
          </span>
        </div>

        <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-1">
          <span className="text-[10px] font-mono uppercase text-[#758196] block font-semibold">
            Study Velocity
          </span>
          <span className="text-sm font-bold text-[#28252D] block">
            {weeklyHours} Hours / Week
          </span>
          <span className="text-[11px] text-[#575163] block">
            {dailyTimeMinutes}m Daily Dedication
          </span>
        </div>

        <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-1">
          <span className="text-[10px] font-mono uppercase text-[#758196] block font-semibold">
            Next Milestone
          </span>
          <span className="text-sm font-bold text-[#28252D] block truncate">
            {careerGaps[0]?.targetSkill || "Docker"}
          </span>
          <a href="#next-best-move" className="text-[11px] text-[#28252D] hover:underline block font-semibold">
            Jump to Action &darr;
          </a>
        </div>
      </div>

      {/* â”€â”€ SECTION 3: STEPPED VISUAL TRAJECTORY MAP â”€â”€ */}
      <section className="bg-[#FFFFFF] rounded-2xl p-6 sm:p-7 border border-[#E6E1EC] shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E6E1EC]">
          <div>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#28252D] flex items-center gap-1.5 mb-1">
              <Route size={14} className="text-[#28252D]" />
              Visual Trajectory Timeline
            </span>
            <h2 className="text-xl font-bold text-[#28252D] tracking-tight m-0">
              {profile.currentRole || "Emerging Specialist"} &rarr; {targetRole}
            </h2>
            <p className="text-xs text-[#575163] mt-0.5 m-0">
              Structured sequence of milestones connecting current verified evidence to your target career qualification.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-[#F7F5F2] border border-[#E6E1EC] p-3 rounded-xl shrink-0">
            <div>
              <span className="text-[10px] font-mono font-medium text-[#758196] uppercase block">
                Evidence Score
              </span>
              <span className="font-mono text-xl font-bold text-[#28252D]">
                {profile.careerReadiness || 64}%
              </span>
            </div>
            <div className="h-7 w-px bg-[#E8DFF0]" />
            <div>
              <span className="text-[10px] font-mono font-medium text-[#758196] uppercase block">
                Active Gap
              </span>
              <span className="text-xs font-bold text-[#28252D] truncate block max-w-[120px]">
                {careerGaps[0]?.targetSkill || "Docker"} Verification
              </span>
            </div>
          </div>
        </div>

        {/* Stepped Visual Path */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3">
          {/* Node 1: Current Baseline */}
          <div className="p-4 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#10B981]">
                01 &bull; Baseline
              </span>
              <CheckCircle2 size={14} className="text-[#10B981]" />
            </div>
            <div className="font-bold text-xs text-[#28252D]">
              {profile.currentRole || "Emerging Specialist"}
            </div>
            <p className="text-[11px] text-[#575163] m-0">
              Verified foundations with {profile.skills.length} demonstrated skills.
            </p>
          </div>

          {/* Node 2: Skill Acceleration (Active Journey) */}
          <div className="p-4 rounded-xl bg-[#E8EEFF] border-2 border-[#000000] space-y-1.5 shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#28252D]">
                02 &bull; In Progress
              </span>
              <span className="w-2 h-2 rounded-full bg-[#5F4A8B] animate-pulse" />
            </div>
            <div className="font-bold text-xs text-[#28252D]">
              Skill Acceleration
            </div>
            <p className="text-[11px] text-[#575163] m-0">
              Closing gap on {careerGaps[0]?.targetSkill || "Docker"} & packaging.
            </p>
          </div>

          {/* Node 3: Junior Benchmark */}
          <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#758196]">
                03 &bull; Bridge
              </span>
              <CircleDot size={14} className="text-[#758196]" />
            </div>
            <div className="font-bold text-xs text-[#28252D]">
              Associate {targetRole}
            </div>
            <p className="text-[11px] text-[#575163] m-0">
              Demonstrable code & initial project evidence.
            </p>
          </div>

          {/* Node 4: Target Role */}
          <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#28252D]">
                04 &bull; Target
              </span>
              <Target size={14} className="text-[#28252D]" />
            </div>
            <div className="font-bold text-xs text-[#28252D]">
              Full {targetRole}
            </div>
            <p className="text-[11px] text-[#575163] m-0">
              Comprehensive role qualification benchmark.
            </p>
          </div>

          {/* Node 5: Horizon */}
          <div className="p-4 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#758196]">
                05 &bull; Horizon
              </span>
              <Sparkles size={14} className="text-[#758196]" />
            </div>
            <div className="font-bold text-xs text-[#28252D]">
              Senior / Lead Track
            </div>
            <p className="text-[11px] text-[#575163] m-0">
              System architecture & technical direction.
            </p>
          </div>
        </div>
      </section>

      {/* â”€â”€ SECTION 4: NEXT BEST ACTION (HERO PRIORITY CARD) â”€â”€ */}
      <section
        id="next-best-move"
        className="rounded-2xl p-6 sm:p-7 bg-[#F7F5F2] text-[#28252D] shadow-sm relative overflow-hidden border border-[#E6E1EC]"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-[#5F4A8B] text-[10px] font-mono font-bold uppercase tracking-wider text-white">
                Next Best Action
              </span>
              <span className="text-xs text-[#575163] font-mono">
                Estimated Effort: ~4 Hours
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#28252D] tracking-tight m-0">
              Complete: {careerGaps[0]?.targetSkill || "Docker"} Fundamentals
            </h2>
            <p className="text-xs sm:text-sm text-[#575163] leading-relaxed font-normal m-0">
              Your target <strong className="text-[#28252D]">{targetRole}</strong> path requires containerized deployment skills. In our employer demand analysis, 78% of active job postings require Docker container packaging to verify production readiness.
            </p>
            <div className="flex flex-wrap items-center gap-2 text-xs pt-1 text-[#575163]">
              <span className="font-semibold text-[#28252D]">Recommended Prerequisites:</span>
              <span className="bg-[#FFFFFF] border border-[#E6E1EC] px-2 py-0.5 rounded text-[#28252D] text-[11px]">Command Line Basics</span>
              <span className="bg-[#FFFFFF] border border-[#E6E1EC] px-2 py-0.5 rounded text-[#28252D] text-[11px]">Python / Scripting</span>
              <span className="bg-[#FFFFFF] border border-[#E6E1EC] px-2 py-0.5 rounded text-[#28252D] text-[11px]">Git Version Control</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 shrink-0">
            <button
              onClick={() => {
                const course = VERIFIED_FREE_COURSES.find((c) => c.skill === (careerGaps[0]?.targetSkill || "Docker")) || VERIFIED_FREE_COURSES[1];
                setActiveCourseModal(course);
              }}
              className="py-2.5 px-5 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer border-none"
            >
              <BookOpen size={15} />
              Start Free Learning Track
            </button>
            <button
              onClick={() => setActiveQuizSkill(careerGaps[0]?.targetSkill || "Docker")}
              className="py-2.5 px-5 rounded-xl bg-[#FFFFFF] hover:bg-[#E8DFF0] border border-[#E6E1EC] text-[#28252D] text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <FileText size={14} />
              Already Know It? Take Quiz
            </button>
          </div>
        </div>
      </section>

      {/* â”€â”€ SECTION 5: PROFILE DIAGNOSTIC & VERIFIED EVIDENCE â”€â”€ */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Your Verified Profile (2 Columns) */}
        <div className="lg:col-span-2 bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] p-6 shadow-xs space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC]">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#758196] block">
                Evidence Diagnostics
              </span>
              <h3 className="text-base font-bold text-[#28252D] flex items-center gap-2 m-0">
                <Target size={16} className="text-[#28252D]" />
                Your Verified Career Profile
              </h3>
            </div>
            <button
              onClick={() => setIsEditGoalOpen(true)}
              className="py-1 px-3 rounded-lg border border-[#E6E1EC] hover:bg-[#F7F5F2] text-[#28252D] text-xs font-semibold transition-colors flex items-center gap-1.5 shadow-2xs cursor-pointer"
            >
              Update Goal
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div>
              <span className="text-[#758196] block mb-0.5 text-[11px]">Current Stage</span>
              <span className="font-bold text-[#28252D] block truncate">
                {profile.currentRole || "Student / Early Career"}
              </span>
            </div>
            <div>
              <span className="text-[#758196] block mb-0.5 text-[11px]">Primary Domain</span>
              <span className="font-bold text-[#28252D] block truncate capitalize">
                {domain.replace("_", " ")}
              </span>
            </div>
            <div>
              <span className="text-[#758196] block mb-0.5 text-[11px]">Target Objective</span>
              <span className="font-bold text-[#28252D] block truncate">{targetRole}</span>
            </div>
            <div>
              <span className="text-[#758196] block mb-0.5 text-[11px]">Profile Confidence</span>
              <span className="font-bold text-[#10B981] block text-sm">
                {hasRealData ? "92% Verified" : "84% (Demo Mode)"}
              </span>
            </div>
          </div>

          {/* Education & Experience Credentials */}
          <div className="p-4 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] text-xs space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#28252D] flex items-center gap-1.5">
                <GraduationCap size={14} className="text-[#28252D]" />
                {profile.education?.[0]?.degree || "B.S. in Computer Science / AI"}
              </span>
              <button
                onClick={() =>
                  handleOpenEvidence(
                    profile.education?.[0]?.degree || "Education Credentials",
                    "Education",
                    `Degree: ${profile.education?.[0]?.degree || "B.S. Artificial Intelligence"} â€¢ Institution: ${profile.education?.[0]?.institution || "Accredited University"}`
                  )
                }
                className="text-[#28252D] hover:underline text-[11px] font-semibold flex items-center gap-1 cursor-pointer"
              >
                View Evidence <ExternalLink size={11} />
              </button>
            </div>
            <p className="text-[#575163] text-[11px] m-0">
              {profile.education?.[0]?.institution || "Institute of Technology"} &bull; GPA {profile.education?.[0]?.gpa || "3.85 / 4.0"}
            </p>
          </div>

          {/* Verified Skills vs Developing Skills */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-xl border border-[#D1FADF] bg-[#ECFDF3]/40">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#10B981] block mb-2">
                Verified Skills ({profile.skills.length})
              </span>
              <div className="flex flex-wrap gap-1.5">
                {profile.skills.slice(0, 6).map((sk) => (
                  <span
                    key={sk}
                    onClick={() => handleOpenEvidence(sk, "Skills")}
                    className="cursor-pointer px-2 py-0.5 rounded bg-[#D1FADF] text-[#10B981] text-[11px] font-semibold border border-[#A6F4C5] hover:bg-[#A6F4C5] transition-colors"
                    title="Click to view resume proof"
                  >
                    &check; {sk}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-3.5 rounded-xl border border-[#E6E1EC]/35 bg-[#FEFBE8]/40">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#9A6700] block mb-2">
                In-Progress Competencies
              </span>
              <div className="flex flex-wrap gap-1.5">
                {["Docker", "FastAPI Deployment", "Cloud Telemetry"].map((sk) => (
                  <span
                    key={sk}
                    className="px-2 py-0.5 rounded bg-[#FEF08A]/70 text-[#9A6700] text-[11px] font-semibold border border-[#E6E1EC]/35"
                  >
                    &uarr; {sk}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Role Benchmark & Career Readiness Pillar */}
        <div className="bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] p-6 shadow-xs flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC]">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#758196] block">
                  Role Benchmark
                </span>
                <h3 className="text-base font-bold text-[#28252D] m-0">Target Readiness</h3>
              </div>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#E8EEFF] text-[#28252D] border border-[#E6E1EC]">
                {targetRole}
              </span>
            </div>

            {/* Readiness Pillars */}
            <div className="space-y-3 mt-4 text-xs">
              {[
                { label: "Technical Competence", val: 78, color: "bg-[#5F4A8B]" },
                { label: "Hands-On Projects", val: 65, color: "bg-[#287A55]" },
                { label: "Resume ATS Match", val: profile.atsScore || 82, color: "bg-[#5F4A8B]" },
                { label: "Interview Preparation", val: 58, color: "bg-[#9A6700]" },
                { label: "Role Alignment", val: 84, color: "bg-[#49376F]" },
              ].map((item) => (
                <div key={item.label}>
                  <div className="flex justify-between text-[#575163] mb-1">
                    <span className="font-medium">{item.label}</span>
                    <span className="font-bold text-[#28252D]">{item.val}%</span>
                  </div>
                  <div className="w-full bg-[#F7F5F2] h-2 rounded-full overflow-hidden">
                    <div className={`${item.color} h-full rounded-full`} style={{ width: `${item.val}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Ethical Grounding */}
          <div className="p-3.5 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] text-[11px] text-[#575163] leading-relaxed">
            <span className="font-bold text-[#28252D] flex items-center gap-1 mb-0.5">
              <ShieldCheck size={13} className="text-[#28252D]" />
              Ethical Grounding:
            </span>
            Hirevix. measures demonstrable progress and verified qualifications. It does not fabricate guarantees or promise job placement.
          </div>
        </div>
      </div>

      {/* â”€â”€ SECTION 6: STRUCTURED CAREER ROADMAP (DYNAMIC BY DOMAIN) â”€â”€ */}
      <section id="roadmap" className="bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] p-6 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#E6E1EC]">
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#28252D] block">
              Ordered Curricula
            </span>
            <h2 className="text-base font-bold text-[#28252D] flex items-center gap-2 m-0">
              <Route size={16} className="text-[#28252D]" />
              Structured Career Roadmap: {domain.toUpperCase().replace("_", " ")}
            </h2>
          </div>
          <span className="text-xs text-[#575163]">
            Select any stage below to inspect verified resources, exercises, and deliverables.
          </span>
        </div>

        {/* Interactive Stage Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {roadmap.map((stage) => {
            const isSelected = stage.id === selectedRoadmapStage.id;
            const isCompleted = stage.status === "Completed";
            const isInProgress = stage.status === "In Progress";

            return (
              <div
                key={stage.id}
                onClick={() => setSelectedRoadmapStageId(stage.id)}
                className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? "bg-[#E8EEFF] border-[#000000] ring-1 ring-[#000000] shadow-xs"
                    : "bg-[#FFFFFF] border-[#E6E1EC] hover:border-[#E6E1EC] hover:bg-[#F7F5F2]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-xs font-bold text-[#758196]">
                      STAGE {stage.stageNumber}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        isCompleted
                          ? "bg-[#D1FADF] text-[#10B981]"
                          : isInProgress
                          ? "bg-[#E8EEFF] text-[#28252D] border border-[#E6E1EC]"
                          : "bg-[#F7F5F2] text-[#575163]"
                      }`}
                    >
                      {stage.status}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-[#28252D] mb-1">{stage.name}</h3>
                  <span className="text-[10px] uppercase font-mono tracking-wider text-[#28252D] block mb-2 font-semibold">
                    {stage.type}
                  </span>
                  <p className="text-[11px] text-[#575163] line-clamp-2 leading-relaxed m-0">
                    {stage.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E6E1EC] flex items-center justify-between text-xs">
                  <span className="text-[#758196] text-[11px]">Readiness</span>
                  <span className="font-bold text-[#28252D]">{stage.readinessScore}%</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Stage Detail Panel */}
        <div className="p-5 rounded-2xl bg-[#F7F5F2] border border-[#E6E1EC] text-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#E6E1EC]">
            <div>
              <span className="text-[10px] font-mono text-[#28252D] font-bold block uppercase">
                Stage {selectedRoadmapStage.stageNumber} Overview
              </span>
              <h3 className="text-base font-bold text-[#28252D] m-0">
                {selectedRoadmapStage.name}
              </h3>
            </div>
            <span className="text-xs text-[#575163] italic">
              {selectedRoadmapStage.evidenceBasis}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <span className="font-bold text-[#28252D] block mb-1.5 flex items-center gap-1">
                <CheckCircle2 size={13} className="text-[#10B981]" /> Focus Competencies
              </span>
              <div className="flex flex-wrap gap-1">
                {selectedRoadmapStage.skillsInFocus.map((s) => (
                  <span
                    key={s}
                    className="px-2 py-0.5 rounded bg-[#FFFFFF] text-[#28252D] border border-[#E6E1EC] text-[11px] font-semibold"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <span className="font-bold text-[#28252D] block mb-1.5 flex items-center gap-1">
                <BookOpen size={13} className="text-[#28252D]" /> Recommended Free Resources
              </span>
              <div className="space-y-1">
                {selectedRoadmapStage.recommendedCourses.map((c, i) => (
                  <div
                    key={i}
                    className="p-2 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] font-medium text-[#28252D]"
                  >
                    {c}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <span className="font-bold text-[#28252D] block mb-1.5 flex items-center gap-1">
                <FolderGit2 size={13} className="text-[#28252D]" /> Suggested Deliverable
              </span>
              <div className="p-2 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] space-y-0.5">
                <strong className="text-[#28252D] block font-semibold text-xs">
                  {selectedRoadmapStage.suggestedProjects[0]?.title}
                </strong>
                <p className="text-[11px] text-[#575163] m-0">
                  {selectedRoadmapStage.suggestedProjects[0]?.description}
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Milestone Completion Checklist for Selected Stage */}
          <div className="pt-2 border-t border-[#E6E1EC]/70">
            <span className="font-mono text-[11px] font-bold text-[#28252D] uppercase block mb-2">
              Milestone Checklist &bull; Stage {selectedRoadmapStage.stageNumber}
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                { id: `${selectedRoadmapStage.id}-m1`, label: `Master theoretical principles of ${selectedRoadmapStage.skillsInFocus[0] || 'core tools'}` },
                { id: `${selectedRoadmapStage.id}-m2`, label: `Complete practical exercises for ${selectedRoadmapStage.skillsInFocus[1] || 'methodologies'}` },
                { id: `${selectedRoadmapStage.id}-m3`, label: `Implement portfolio deliverable: ${selectedRoadmapStage.suggestedProjects[0]?.title || 'Deliverable'}` },
                { id: `${selectedRoadmapStage.id}-m4`, label: `Verify retention through scenario quiz & code check` },
              ].map((m) => {
                const isChecked = Boolean(completedMilestones[m.id]);
                return (
                  <div
                    key={m.id}
                    onClick={() => handleToggleMilestone(m.id)}
                    className={`p-2.5 rounded-xl border flex items-center gap-2.5 cursor-pointer transition-all ${
                      isChecked
                        ? "bg-[#ECFDF3] border-[#A6F4C5] text-[#10B981]"
                        : "bg-[#FFFFFF] border-[#E6E1EC] text-[#28252D] hover:bg-[#F7F5F2]"
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                        isChecked
                          ? "bg-[#10B981] border-[#10B981] text-white"
                          : "border-[#E6E1EC] bg-[#FFFFFF]"
                      }`}
                    >
                      {isChecked && <Check size={11} />}
                    </div>
                    <span className={`text-xs ${isChecked ? "line-through opacity-80" : "font-medium"}`}>
                      {m.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* â”€â”€ SECTION 7: WHAT IS HOLDING YOUR CAREER BACK? (SKILL GAP ANALYSIS) â”€â”€ */}
      <section className="bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] p-6 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#E6E1EC]">
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#758196] block">
              Deficit Matrix
            </span>
            <h2 className="text-base font-bold text-[#28252D] flex items-center gap-2 m-0">
              <AlertTriangle size={16} className="text-[#9A6700]" />
              Skill Gap Analysis & Required Evidence
            </h2>
          </div>

          {/* Priority Filter Tabs */}
          <div className="flex items-center gap-1 bg-[#F7F5F2] p-1 rounded-xl border border-[#E6E1EC]">
            {(["ALL", "DO NEXT", "DO SOON", "DO LATER"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveGapFilter(tab)}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                  activeGapFilter === tab
                    ? "bg-[#5F4A8B] text-white shadow-2xs"
                    : "text-[#575163] hover:text-[#28252D]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredGaps.map((gap) => (
            <div
              key={gap.id}
              className="p-4 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] hover:border-[#E6E1EC] transition-all flex flex-col justify-between space-y-3"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] uppercase font-mono font-bold text-[#758196]">
                    {gap.category}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      gap.priority === "DO NEXT"
                        ? "bg-[#FEF3F2] text-[#B42318] border border-[#FECDCA]"
                        : gap.priority === "DO SOON"
                        ? "bg-[#FEFBE8] text-[#9A6700] border border-[#E6E1EC]/35"
                        : "bg-[#F7F5F2] text-[#575163] border border-[#E6E1EC]"
                    }`}
                  >
                    {gap.priority}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-[#28252D] mb-1">{gap.title}</h3>
                <p className="text-xs text-[#575163] leading-relaxed mb-2 m-0">{gap.whyItMatters}</p>
                <div className="p-2 rounded bg-[#F7F5F2] border border-[#E6E1EC] text-[11px] text-[#575163] font-mono">
                  <strong>Evidence: </strong>
                  {gap.evidence}
                </div>
              </div>

              <div className="pt-3 border-t border-[#E6E1EC] flex items-center justify-between">
                <span className="text-[11px] text-[#758196]">
                  Est. effort: {gap.effortHours ? `${gap.effortHours}h` : "Self-paced"}
                </span>
                <div className="flex items-center gap-2">
                  {gap.targetSkill && (
                    <button
                      onClick={() => setActiveQuizSkill(gap.targetSkill!)}
                      className="text-xs font-semibold text-[#575163] hover:text-[#28252D]"
                    >
                      Quiz
                    </button>
                  )}
                  <button
                    onClick={() => {
                      if (gap.targetSkill) {
                        const course = VERIFIED_FREE_COURSES.find((c) => c.skill === gap.targetSkill) || VERIFIED_FREE_COURSES[0];
                        setActiveCourseModal(course);
                      }
                    }}
                    className="text-xs font-bold text-[#28252D] hover:text-[#49376F] flex items-center gap-1 cursor-pointer"
                  >
                    {gap.actionCta} <ArrowRight size={12} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* â”€â”€ SECTION 8: VERIFIED FREE LEARNING ENGINE (Hirevix. LEARN INTEGRATION) â”€â”€ */}
      <section id="learning-path" className="bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] p-6 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#E6E1EC]">
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#28252D] block">
              Hirevix. Learn Ecosystem
            </span>
            <h2 className="text-base font-bold text-[#28252D] flex items-center gap-2 m-0">
              <BookOpen size={16} className="text-[#28252D]" />
              Verified Free Learning Resources
            </h2>
          </div>
          <Link
            href="/learning"
            className="text-xs font-bold text-[#28252D] hover:underline flex items-center gap-1 no-underline"
          >
            Explore Complete 35+ Catalog &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {VERIFIED_FREE_COURSES.slice(0, 6).map((course) => (
            <div
              key={course.id}
              className="p-5 rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] hover:border-[#E6E1EC] transition-all flex flex-col justify-between space-y-4 shadow-2xs"
            >
              <div>
                <div className="flex flex-wrap items-center gap-1.5 mb-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#E8EEFF] text-[#28252D] border border-[#E6E1EC]">
                    {course.provider}
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#ECFDF3] text-[#10B981] border border-[#D1FADF]">
                    {course.freeStatus}
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#F7F5F2] text-[#575163] border border-[#E6E1EC]">
                    {course.difficulty}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-[#28252D] leading-snug mb-1">
                  {course.title}
                </h3>
                <div className="flex items-center gap-2 text-[11px] text-[#758196] mb-2 font-mono">
                  <span>{course.duration}</span> &bull; <span>{course.skill}</span>
                </div>
                <p className="text-xs text-[#575163] leading-relaxed line-clamp-2 m-0">
                  {course.learningOutcomes[0]}
                </p>
              </div>

              <div className="pt-3 border-t border-[#E6E1EC] flex items-center justify-between gap-2">
                <button
                  onClick={() => setActiveQuizSkill(course.skill)}
                  className="text-xs font-bold text-[#575163] hover:text-[#28252D] cursor-pointer"
                >
                  Verify Quiz
                </button>
                <button
                  onClick={() => setActiveCourseModal(course)}
                  className="py-1.5 px-3 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1 cursor-pointer"
                >
                  View Details <ArrowRight size={12} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* â”€â”€ SECTION 9: PROOF-OF-WORK PROJECTS (LEARN &rarr; PRACTICE &rarr; BUILD) â”€â”€ */}
      <section className="bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] p-6 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#E6E1EC]">
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#10B981] block">
              Verifiable Evidence
            </span>
            <h2 className="text-base font-bold text-[#28252D] flex items-center gap-2 m-0">
              <FolderGit2 size={16} className="text-[#10B981]" />
              Portfolio Projects: Prove Your Competence
            </h2>
          </div>
          <span className="text-xs text-[#575163]">
            Build production deliverables that directly satisfy employer qualifications.
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((proj) => {
            const status = projectStatuses[proj.id] || "Planning";

            return (
              <div
                key={proj.id}
                className="p-5 rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] hover:border-[#E6E1EC] transition-all flex flex-col justify-between space-y-4 shadow-2xs"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] uppercase font-mono font-bold text-[#758196]">
                      {proj.difficulty} Level
                    </span>
                    <select
                      value={status}
                      onChange={(e) =>
                        setProjectStatuses((prev) => ({
                          ...prev,
                          [proj.id]: e.target.value as any,
                        }))
                      }
                      className="text-[11px] font-bold py-1 px-2.5 rounded-lg border border-[#E6E1EC] bg-[#F7F5F2] text-[#28252D]"
                    >
                      <option value="Planning">Planning</option>
                      <option value="Building">Building</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </div>

                  <h3 className="text-sm font-bold text-[#28252D] mb-1">{proj.title}</h3>
                  <p className="text-xs text-[#575163] leading-relaxed mb-3 m-0">
                    {proj.description}
                  </p>

                  <div className="flex flex-wrap gap-1 mb-3">
                    {proj.skillsRequired.map((sk) => (
                      <span
                        key={sk}
                        className="px-2 py-0.5 rounded bg-[#E8EEFF] text-[#28252D] text-[10px] font-bold border border-[#E6E1EC]"
                      >
                        {sk}
                      </span>
                    ))}
                  </div>

                  <div className="p-2.5 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] text-[11px] text-[#575163] space-y-1">
                    <span className="font-bold text-[#28252D] block text-[10px] uppercase tracking-wider font-mono">
                      Resume Bullet Output:
                    </span>
                    &ldquo;{proj.deliverables.resumeBulletPoint}&rdquo;
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E6E1EC] flex items-center justify-between">
                  <span className="text-[11px] text-[#758196]">
                    Deliverables: GitHub + Live Demo URL
                  </span>
                  <button
                    onClick={() => {
                      setProjectStatuses((prev) => ({ ...prev, [proj.id]: "Completed" }));
                      setNewEvidenceAlert(
                        `Project Completed: "${proj.title}" added to your verified portfolio & resume.`
                      );
                    }}
                    className="py-1.5 px-3 rounded-lg bg-[#ECFDF3] text-[#10B981] hover:bg-[#D1FADF] text-xs font-bold border border-[#A6F4C5] transition-colors cursor-pointer"
                  >
                    {status === "Completed" ? "âœ“ Verified on Profile" : "Mark as Completed"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* â”€â”€ SECTION 10: JOB MARKET DEMAND & INTERVIEW SIMULATION â”€â”€ */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Card 1: Job Market Feedback */}
        <div className="bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC]">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#758196] block">
                Employer Demand Scan
              </span>
              <h3 className="text-base font-bold text-[#28252D] flex items-center gap-2 m-0">
                <Briefcase size={16} className="text-[#28252D]" />
                Job Market Intelligence
              </h3>
            </div>
            <div className="text-right text-[11px] text-[#758196] font-mono">
              <span>{jobStats.sampleSize} Roles Analyzed</span>
              <span className="block text-[#10B981] font-bold">{jobStats.lastUpdated}</span>
            </div>
          </div>

          <p className="text-xs text-[#575163] leading-relaxed m-0">
            Current live requisitions for <strong>{jobStats.role}</strong>. Employer frequency vs your verified skills:
          </p>

          <div className="space-y-2">
            {jobStats.topSkills.map((sk) => (
              <div
                key={sk.name}
                className="flex items-center justify-between p-2 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] text-xs"
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      sk.userStatus === "verified"
                        ? "bg-[#10B981]"
                        : sk.userStatus === "developing"
                        ? "bg-[#9A6700]"
                        : "bg-[#B42318]"
                    }`}
                  />
                  <span className="font-semibold text-[#28252D]">{sk.name}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[#758196] text-[11px]">
                    {sk.frequencyPercent}% of postings
                  </span>
                  <span
                    className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                      sk.userStatus === "verified"
                        ? "bg-[#D1FADF] text-[#10B981]"
                        : sk.userStatus === "developing"
                        ? "bg-[#FEF08A] text-[#9A6700]"
                        : "bg-[#FECDCA] text-[#B42318]"
                    }`}
                  >
                    {sk.userStatus === "verified"
                      ? "âœ“ You Have It"
                      : sk.userStatus === "developing"
                      ? "â†‘ In Progress"
                      : "Gap"}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2 flex items-center justify-between text-xs">
            <span className="text-[#575163]">
              Salary Benchmark: <strong className="text-[#28252D]">{jobStats.commonSalaryRange}</strong>
            </span>
            <Link
              href="/jobs"
              className="py-1.5 px-3 rounded-lg bg-[#5F4A8B] hover:bg-[#49376F] text-white font-bold no-underline transition-all shadow-xs"
            >
              Explore Live Roles &rarr;
            </Link>
          </div>
        </div>

        {/* Card 2: Interview Readiness */}
        <div className="bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] p-6 shadow-xs flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC]">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#28252D] block">
                  Scenario Readiness
                </span>
                <h3 className="text-base font-bold text-[#28252D] flex items-center gap-2 m-0">
                  <Brain size={16} className="text-[#28252D]" />
                  Role-Specific Interview Prep
                </h3>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#E8EEFF] text-[#28252D] border border-[#E6E1EC]">
                58% Ready
              </span>
            </div>

            <div className="space-y-3 mt-4 text-xs">
              <div className="p-3.5 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] space-y-1">
                <span className="text-[10px] uppercase font-mono font-bold text-[#28252D] block">
                  Upcoming Technical Question
                </span>
                <p className="font-bold text-[#28252D] leading-snug m-0">
                  &ldquo;Explain the difference between a Docker image layer and a running container. Why is layer caching critical in CI/CD?&rdquo;
                </p>
                <p className="text-[11px] text-[#575163] leading-relaxed m-0">
                  Framework: Explain read-only UnionFS layers, Dockerfile instruction order, and volume mounts.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] space-y-1">
                <span className="text-[10px] uppercase font-mono font-bold text-[#10B981] block">
                  STAR Behavioral Scenario
                </span>
                <p className="font-bold text-[#28252D] leading-snug m-0">
                  &ldquo;Tell me about a time your machine learning model performed well on validation data but degraded in production.&rdquo;
                </p>
                <p className="text-[11px] text-[#575163] leading-relaxed m-0">
                  Framework: Focus on diagnosing data leakage and implementing isolated cross-validation.
                </p>
              </div>
            </div>
          </div>

          <Link
            href="/interview"
            className="w-full py-2.5 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs font-bold text-center no-underline transition-all shadow-xs flex items-center justify-center gap-1.5"
          >
            <Users size={14} /> Practice Mock Interview in AI Arena &rarr;
          </Link>
        </div>
      </div>

      {/* â”€â”€ SECTION 11: WEEKLY CAREER PLAN & DAILY HABIT â”€â”€ */}
      <section className="bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] p-6 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#E6E1EC]">
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#28252D] block">
              Structured Execution
            </span>
            <h2 className="text-base font-bold text-[#28252D] flex items-center gap-2 m-0">
              <Calendar size={16} className="text-[#28252D]" />
              This Week&apos;s Focused Learning Plan
            </h2>
          </div>

          {/* Time dedication selector */}
          <div className="flex items-center gap-2 text-xs">
            <span className="text-[#575163] font-medium">Daily Dedication:</span>
            {[30, 45, 60, 120].map((mins) => (
              <button
                key={mins}
                onClick={() => setDailyTimeMinutes(mins)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all ${
                  dailyTimeMinutes === mins
                    ? "bg-[#5F4A8B] text-white shadow-2xs"
                    : "bg-[#F7F5F2] text-[#575163] hover:bg-[#E8EEFF]"
                }`}
              >
                {mins >= 60 ? `${mins / 60}h/day` : `${mins}m/day`}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
          {tasksList.map((task) => (
            <div
              key={task.id}
              onClick={() => handleToggleTask(task.id)}
              className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
                task.completed
                  ? "bg-[#F7F5F2] border-[#E6E1EC] opacity-60 line-through text-[#758196]"
                  : "bg-[#FFFFFF] border-[#E6E1EC] hover:border-[#E6E1EC] shadow-2xs text-[#28252D]"
              }`}
            >
              <div
                className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 ${
                  task.completed
                    ? "bg-[#10B981] border-[#10B981] text-white"
                    : "border-[#E6E1EC] bg-[#FFFFFF]"
                }`}
              >
                {task.completed && <Check size={12} />}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-mono font-bold text-[#28252D] uppercase">
                    {task.day} &bull; {task.type}
                  </span>
                  <span className="text-[10px] text-[#758196]">{task.durationMinutes} min</span>
                </div>
                <span className="font-semibold block leading-snug">{task.title}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* â”€â”€ SECTION 12: CAREER READINESS & EVIDENCE CHECKLIST â”€â”€ */}
      <section className="bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC]">
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#758196] block">
              Readiness Check
            </span>
            <h2 className="text-base font-bold text-[#28252D] flex items-center gap-2 m-0">
              <ShieldCheck size={16} className="text-[#10B981]" />
              Career Readiness & Evidence Checklist
            </h2>
          </div>
          <span className="text-xs text-[#758196] font-mono">6 Core Verification Pillars</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
          {[
            {
              title: "1. Core Role Competencies",
              desc: `${profile.skills.length} skills verified via resume and quizzes.`,
              status: "Strong Foundation",
              href: "#roadmap",
              cta: "View Skills",
            },
            {
              title: "2. Portfolio Capstone Deliverables",
              desc: `${Object.values(projectStatuses).filter(s => s === "Completed").length} completed repository projects.`,
              status: "In Progress",
              href: "#learning-path",
              cta: "Build Projects",
            },
            {
              title: "3. ATS-Optimized Resume",
              desc: `ATS Compatibility score evaluated at ${profile.atsScore || 82}/100.`,
              status: "Optimized",
              href: "/resume/analyze",
              cta: "Analyze Resume",
            },
            {
              title: "4. Resume Templates & Presentation",
              desc: "Professional ATS-compliant typography & layouts.",
              status: "Templates Available",
              href: "/templates",
              cta: "Select Template",
            },
            {
              title: "5. Technical & Behavioral Interviews",
              desc: "Mock scenario defense and STAR methodology readiness.",
              status: "58% Ready",
              href: "/interview",
              cta: "Practice Arena",
            },
            {
              title: "6. Employer Discovery & Applications",
              desc: `${jobStats.sampleSize} live matching roles analyzed.`,
              status: "Active Postings",
              href: "/jobs",
              cta: "View Matching Jobs",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-xl border border-[#E6E1EC] bg-[#F7F5F2] flex flex-col justify-between space-y-2"
            >
              <div>
                <span className="font-bold text-[#28252D] block">{item.title}</span>
                <p className="text-[11px] text-[#575163] m-0 leading-relaxed mt-0.5">{item.desc}</p>
              </div>
              <div className="pt-2 border-t border-[#E6E1EC] flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold text-[#10B981]">{item.status}</span>
                <Link href={item.href} className="text-xs font-bold text-[#28252D] hover:underline no-underline">
                  {item.cta} &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* â”€â”€ SECTION 13: ADJACENT ALTERNATIVE CAREER PATHS â”€â”€ */}
      <section className="bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC]">
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#28252D] block">
              Adjacent Trajectories
            </span>
            <h2 className="text-base font-bold text-[#28252D] flex items-center gap-2 m-0">
              <Compass size={16} className="text-[#28252D]" />
              Explore Alternative Career Directions
            </h2>
          </div>
          <span className="text-xs text-[#575163]">
            Click any path to switch trajectory and recalibrate recommendations.
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          {[
            { role: "Machine Learning Engineer", match: "88%", delta: "+12% skills" },
            { role: "Data Scientist", match: "82%", delta: "+8% skills" },
            { role: "Data Engineer", match: "74%", delta: "+18% skills" },
            { role: "Full Stack Developer", match: "79%", delta: "+15% skills" },
          ].map((alt) => (
            <div
              key={alt.role}
              onClick={() => {
                setTargetRole(alt.role);
                setNewEvidenceAlert(`Switched trajectory to ${alt.role}. Recommendations recalibrated.`);
              }}
              className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                targetRole === alt.role
                  ? "bg-[#E8EEFF] border-[#000000] ring-1 ring-[#000000]"
                  : "bg-[#FFFFFF] border-[#E6E1EC] hover:border-[#E6E1EC] hover:bg-[#F7F5F2]"
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold text-[#28252D] truncate">{alt.role}</span>
              </div>
              <div className="flex items-center justify-between text-[11px] text-[#575163]">
                <span className="text-[#10B981] font-bold">{alt.match} Match</span>
                <span>{alt.delta}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* â”€â”€ MODALS & DRAWERS â”€â”€ */}
      <EvidenceDrawer
        isOpen={Boolean(evidenceModalItem)}
        onClose={() => setEvidenceModalItem(null)}
        evidence={evidenceModalItem}
      />

      <EditGoalModal
        isOpen={isEditGoalOpen}
        onClose={() => setIsEditGoalOpen(false)}
        currentTargetRole={targetRole}
        currentDomain={domain}
        currentSeniority={profile.careerLevel}
        onSave={handleSaveGoal}
      />

      <CourseDetailModal
        isOpen={Boolean(activeCourseModal)}
        onClose={() => setActiveCourseModal(null)}
        course={activeCourseModal}
        targetRole={targetRole}
        onLaunchQuiz={(skill) => setActiveQuizSkill(skill)}
      />

      <SkillQuizModal
        isOpen={Boolean(activeQuizSkill)}
        onClose={() => setActiveQuizSkill(null)}
        skillName={activeQuizSkill || "Docker"}
        onSkillVerified={handleSkillVerified}
      />

      <CareerCopilotDrawer
        isOpen={isCopilotOpen}
        onClose={() => setIsCopilotOpen(false)}
        profile={profile}
        targetRole={targetRole}
        nextBestMove={careerGaps[0]?.title || "Docker Fundamentals"}
      />

      <CareerGrowthReportModal
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
        profile={profile}
        targetRole={targetRole}
        scorecard={scorecard}
        gaps={careerGaps}
        roadmap={roadmap}
      />
    </div>
  );
}

export default CareerPathIntelligenceView;
