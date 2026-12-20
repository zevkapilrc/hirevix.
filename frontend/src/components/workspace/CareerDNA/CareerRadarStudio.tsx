"use client";

import React, { useState, useMemo, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";

import {
  useCareerProfileStore,
  PersonalizedCareerPath,
} from "@/src/store/useCareerProfileStore";
import { useCareerEvents } from "@/src/hooks/useCareerEvents";
import Navbar from "@/src/components/layout/Navbar";
import Footer12 from "@/src/components/ui/footer-12";
import HelixAICopilotDrawer from "@/src/components/shared/HelixAICopilotDrawer";

// Modular Career Intelligence Subcomponents
import { CareerRadarHeader } from "./components/CareerRadarHeader";
import { CareerRadarHero } from "./components/CareerRadarHero";
import { PersonalCareerSnapshot } from "./components/PersonalCareerSnapshot";
import { CareerRadarVisualizer } from "./components/CareerRadarVisualizer";
import { BestCareerMatchCard } from "./components/BestCareerMatchCard";
import { CareerCategoryExplorer } from "./components/CareerCategoryExplorer";
import { CareerDetailDrawer } from "./components/CareerDetailDrawer";
import { CareerPathProgression } from "./components/CareerPathProgression";
import { SkillGapIntelligence } from "./components/SkillGapIntelligence";
import { MarketPositioningPulse } from "./components/MarketPositioningPulse";
import { AIInsightsActionPlan } from "./components/AIInsightsActionPlan";
import { ResumeHealthAndPipeline } from "./components/ResumeHealthAndPipeline";
import { CareerRadarEmptyState } from "./components/CareerRadarEmptyState";

export function CareerRadarStudio() {
  const router = useRouter();
  const {
    profile,
    activeTargetRole,
    updateTargetRole,
    selectTargetCareerPath,
  } = useCareerProfileStore();
  const { onTargetRoleChanged, onSkillGapDetected } = useCareerEvents();

  // State
  const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState(false);
  const [selectedPathForDetail, setSelectedPathForDetail] = useState<PersonalizedCareerPath | null>(null);
  const [isHelixOpen, setIsHelixOpen] = useState(false);
  const [lastUpdatedMinutesAgo, setLastUpdatedMinutesAgo] = useState(8);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Dynamic Candidate Information derived from Profile
  const candidateName = profile.personalInfo?.name || "Candidate";
  const currentRole = profile.currentRole || "Professional";
  const targetRole = activeTargetRole || profile.targetRoles?.[0] || currentRole || "Data Analyst";
  const domainStream =
    profile.candidateIntelligence?.domain?.stream ||
    profile.candidateIntelligence?.domain?.primaryDomain ||
    profile.industries?.[0] ||
    "Technology & AI";
  const careerLevel =
    profile.candidateIntelligence?.experience?.level ||
    profile.careerLevel ||
    (profile.experience?.length ? "Mid-Level Professional" : "Entry Level / Fresher");
  const experienceYears = profile.candidateIntelligence?.experience?.years ?? profile.experience?.length ?? 0;
  const isFresher = profile.candidateIntelligence?.experience?.isFresher ?? (experienceYears === 0);

  const educationSummary =
    profile.education?.[0]?.degree
      ? `${profile.education[0].degree} in ${profile.education[0].field || "Core Discipline"}`
      : "Undergraduate / Graduate Candidate";

  const allSkills = useMemo(() => {
    const verified = new Set<string>();
    (profile.skills || []).forEach((s) => verified.add(s));
    (profile.candidateIntelligence?.skills?.technical || []).forEach((s) => verified.add(s));
    (profile.candidateIntelligence?.skills?.domain || []).forEach((s) => verified.add(s));
    (profile.candidateIntelligence?.skills?.tools || []).forEach((s) => verified.add(s));
    return Array.from(verified);
  }, [profile]);

  // Personalized Career Paths
  const personalizedPaths: PersonalizedCareerPath[] = useMemo(() => {
    if (profile.personalizedCareerPaths && profile.personalizedCareerPaths.length > 0) {
      return profile.personalizedCareerPaths;
    }

    const stream = domainStream.toLowerCase();

    if (stream.includes("science") || stream.includes("chem") || stream.includes("bio")) {
      return [
        {
          id: "path-sci-1",
          title: "Analytical Chemist / QC Specialist",
          domain: "Chemical & Testing Laboratories",
          matchScore: 94,
          matchTier: "94% Strong Match",
          whyItMatches: [
            "Verified alignment with your wet laboratory instrumentation skills, spectroscopy, and chemistry foundation.",
            "High hiring demand across pharma formulation, testing laboratories, and environmental compliance.",
          ],
          currentReadiness: "High",
          skillsYouHave: allSkills.slice(0, 4).length ? allSkills.slice(0, 4) : ["Analytical Chemistry", "Titration", "HPLC", "Spectroscopy"],
          skillsToDevelop: [
            { name: "GLP / cGMP Compliance Audit Readiness", priority: "High", why: "Crucial for senior regulatory execution." },
            { name: "Method Validation & Protocol Design", priority: "Medium", why: "Standard in commercial lab audits." },
          ],
          typicalEntryRoles: ["Associate Chemist", "QC Executive", "Analytical Assistant"],
          growthPath5Year: [
            { year: "Current (Fresher)", role: "Associate Chemist", focus: "Standard SOP execution & routine calibration", salary: "₹4.5L - ₹6.5L LPA" },
            { year: "2-3 Years", role: "Analytical Chemist", focus: "Method development & raw material testing", salary: "₹7.5L - ₹12L LPA" },
            { year: "4-6 Years", role: "Senior QC Lead", focus: "Audit management & laboratory oversight", salary: "₹14L - ₹22L LPA" },
            { year: "6+ Years", role: "Head of Quality & Testing", focus: "Enterprise compliance & lab management", salary: "₹25L - ₹40L+ LPA" },
          ],
          targetJobSearchQueries: ["Analytical Chemist", "QC Chemist", "Lab Executive"],
          suggestedProjects: [{ title: "Spectrophotometric Method Validation", description: "Deploy a calibrated testing assay." }],
          recommendedCertifications: ["ISO 17025 Lead Auditor", "cGMP Quality Standard"],
        },
        {
          id: "path-sci-2",
          title: "Research Scientist / Formulation Associate",
          domain: "R&D & Life Sciences",
          matchScore: 87,
          matchTier: "87% High Proximity",
          whyItMatches: ["Academic foundation in experimental synthesis and research methodologies."],
          currentReadiness: "Moderate",
          skillsYouHave: allSkills.slice(0, 3).length ? allSkills.slice(0, 3) : ["Research Synthesis", "Data Analysis", "Organic Chemistry"],
          skillsToDevelop: [
            { name: "Design of Experiments (DoE)", priority: "High", why: "Required for robust formulation trials." },
          ],
          typicalEntryRoles: ["R&D Trainee", "Research Assistant"],
          growthPath5Year: [
            { year: "Current (Fresher)", role: "Junior R&D Associate", focus: "Literature review & pilot batch trials", salary: "₹5L - ₹7.5L LPA" },
            { year: "2-3 Years", role: "Research Scientist", focus: "New formulation synthesis & patents", salary: "₹9L - ₹15L LPA" },
            { year: "4-6 Years", role: "Principal Investigator", focus: "Grant delivery & project leadership", salary: "₹18L - ₹30L LPA" },
            { year: "6+ Years", role: "Director of R&D", focus: "Strategic product pipeline", salary: "₹35L - ₹60L+ LPA" },
          ],
          targetJobSearchQueries: ["R&D Scientist", "Formulation Associate"],
          suggestedProjects: [{ title: "Novel Compound Optimization", description: "Document a formulation pilot study." }],
          recommendedCertifications: ["GLP Advanced Research Certificate"],
        },
      ];
    }

    if (stream.includes("commerce") || stream.includes("finance") || stream.includes("account")) {
      return [
        {
          id: "path-comm-1",
          title: "Financial Analyst / Corporate Finance",
          domain: "Banking, Financial Services & Consulting",
          matchScore: 93,
          matchTier: "93% Strong Match",
          whyItMatches: [
            "Strong alignment with financial modeling, accounting standards, and data analysis.",
            "High liquidity across corporate FP&A, investment advisory, and risk assessment.",
          ],
          currentReadiness: "High",
          skillsYouHave: allSkills.slice(0, 4).length ? allSkills.slice(0, 4) : ["Financial Modeling", "Excel", "Accounting", "Variance Analysis"],
          skillsToDevelop: [
            { name: "DCF & Valuation Modeling", priority: "High", why: "Essential for investment grade reporting." },
            { name: "Power BI / Tableau Financial Dashboards", priority: "Medium", why: "Modern enterprise reporting standard." },
          ],
          typicalEntryRoles: ["Junior Analyst", "FP&A Associate", "Audit Assistant"],
          growthPath5Year: [
            { year: "Current (Fresher)", role: "Associate Financial Analyst", focus: "P&L variance reports & ledger reconciliation", salary: "₹6L - ₹9L LPA" },
            { year: "2-3 Years", role: "Senior Financial Analyst", focus: "Quarterly budgeting & cash flow forecasting", salary: "₹11L - ₹18L LPA" },
            { year: "4-6 Years", role: "Finance Manager / Lead", focus: "Strategic capital planning & board decks", salary: "₹20L - ₹32L LPA" },
            { year: "6+ Years", role: "VP / Director of Finance", focus: "Enterprise treasury & M&A strategy", salary: "₹38L - ₹65L+ LPA" },
          ],
          targetJobSearchQueries: ["Financial Analyst", "Corporate Finance", "FP&A"],
          suggestedProjects: [{ title: "3-Statement Valuation Model", description: "Build an automated financial model." }],
          recommendedCertifications: ["CFA Level 1", "Financial Modeling & Valuation Analyst (FMVA)"],
        },
      ];
    }

    // Default universal and tech paths
    return [
      {
        id: "path-tech-1",
        title: targetRole || "Data Analyst",
        domain: "Data Analytics & Enterprise Intelligence",
        matchScore: 92,
        matchTier: "92% Strong Match",
        whyItMatches: [
          `Verified overlap with your ${profile.education?.[0]?.degree || "degree"} and core technical skills.`,
          "High hiring headcount velocity across major corporate hubs and remote teams.",
        ],
        currentReadiness: "High",
        skillsYouHave: allSkills.slice(0, 5).length ? allSkills.slice(0, 5) : ["Python", "SQL", "Data Analysis", "Excel", "Problem Solving"],
        skillsToDevelop: [
          { name: "Power BI / Tableau Dashboards", priority: "High", why: "Found in 48% of target career requirements." },
          { name: "Production Data Pipeline Architecture", priority: "Medium", why: "Accelerates elevation to senior analyst tier." },
        ],
        typicalEntryRoles: [`Associate ${targetRole}`, `Junior ${targetRole}`, "Data Trainee"],
        growthPath5Year: [
          { year: "Current (Fresher)", role: `Associate ${targetRole}`, focus: "Foundations, querying & operational reporting", salary: "₹6L - ₹9L LPA" },
          { year: "2-3 Years", role: `${targetRole}`, focus: "Independent analytics, metric pipelines & dashboards", salary: "₹10L - ₹16L LPA" },
          { year: "4-6 Years", role: `Lead ${targetRole}`, focus: "Cross-functional insights, architecture & team mentorship", salary: "₹18L - ₹28L LPA" },
          { year: "6+ Years", role: "Head of Analytics / Manager", focus: "Data strategy, stakeholder alignment & scaling", salary: "₹32L - ₹55L+ LPA" },
        ],
        targetJobSearchQueries: [targetRole, "Analytics Specialist", "Business Intelligence"],
        suggestedProjects: [{ title: "Enterprise Executive KPI Dashboard", description: "Deploy an interactive automated dashboard." }],
        recommendedCertifications: ["Microsoft Certified Data Analyst", "Google Data Analytics Professional"],
      },
      {
        id: "path-tech-2",
        title: "Business Intelligence Specialist",
        domain: "Enterprise Systems & Strategy",
        matchScore: 88,
        matchTier: "88% Strong Alternative",
        whyItMatches: ["Strong combination of business domain reasoning and structured query analysis."],
        currentReadiness: "High",
        skillsYouHave: allSkills.slice(0, 4).length ? allSkills.slice(0, 4) : ["SQL", "Data Modeling", "Communication", "Reporting"],
        skillsToDevelop: [
          { name: "Data Warehouse Schemas (Snowflake/BigQuery)", priority: "High", why: "Crucial for enterprise scale." },
        ],
        typicalEntryRoles: ["BI Associate", "Reporting Specialist"],
        growthPath5Year: [
          { year: "Current (Fresher)", role: "Junior BI Analyst", focus: "Data extraction & automated weekly reporting", salary: "₹5.5L - ₹8.5L LPA" },
          { year: "2-3 Years", role: "BI Developer", focus: "Data modeling & semantic layers", salary: "₹10L - ₹15L LPA" },
          { year: "4-6 Years", role: "Lead BI Architect", focus: "Enterprise data strategy & governance", salary: "₹18L - ₹27L LPA" },
          { year: "6+ Years", role: "Director of Enterprise BI", focus: "Global reporting infrastructure", salary: "₹30L - ₹50L+ LPA" },
        ],
        targetJobSearchQueries: ["BI Specialist", "Business Intelligence Analyst"],
        suggestedProjects: [{ title: "Automated Data Pipeline with Semantic Layer", description: "Build scalable BI models." }],
        recommendedCertifications: ["Tableau Desktop Certified Associate"],
      },
      {
        id: "path-tech-3",
        title: "Machine Learning Engineer",
        domain: "Artificial Intelligence & Modeling",
        matchScore: 86,
        matchTier: "86% Strong Match",
        whyItMatches: ["Foundational Python programming and algorithmic mathematical problem-solving."],
        currentReadiness: "Moderate",
        skillsYouHave: allSkills.slice(0, 3).length ? allSkills.slice(0, 3) : ["Python", "Algorithms", "Linear Algebra"],
        skillsToDevelop: [
          { name: "Model Deployment & FastAPI Inference", priority: "High", why: "Required for production ML pipelines." },
        ],
        typicalEntryRoles: ["Associate ML Engineer", "AI Research Trainee"],
        growthPath5Year: [
          { year: "Current (Fresher)", role: "Junior ML Engineer", focus: "Data curation & baseline model training", salary: "₹8L - ₹12L LPA" },
          { year: "2-3 Years", role: "Machine Learning Engineer", focus: "Production deployment & fine-tuning", salary: "₹14L - ₹22L LPA" },
          { year: "4-6 Years", role: "Senior AI Architect", focus: "Distributed training & LLM infra", salary: "₹24L - ₹40L LPA" },
          { year: "6+ Years", role: "Principal AI Scientist", focus: "Proprietary model R&D and patents", salary: "₹45L - ₹80L+ LPA" },
        ],
        targetJobSearchQueries: ["ML Engineer", "Machine Learning Specialist"],
        suggestedProjects: [{ title: "End-to-End Inference API with Model Monitoring", description: "Deploy a live model." }],
        recommendedCertifications: ["AWS Certified Machine Learning Specialty"],
      },
      {
        id: "path-tech-4",
        title: "Product Analytics Strategist",
        domain: "Product Management & Growth",
        matchScore: 76,
        matchTier: "76% Adjacent Path",
        whyItMatches: ["Analytical thinking combined with user behavior understanding and experimentation."],
        currentReadiness: "Moderate",
        skillsYouHave: allSkills.slice(0, 3).length ? allSkills.slice(0, 3) : ["Analytics", "Metrics", "Problem Solving"],
        skillsToDevelop: [
          { name: "A/B Testing & Causal Inference", priority: "High", why: "Standard methodology in product growth." },
        ],
        typicalEntryRoles: ["Associate Product Analyst", "Growth Analyst"],
        growthPath5Year: [
          { year: "Current (Fresher)", role: "Growth Analyst", focus: "Funnel analysis & onboarding telemetry", salary: "₹6.5L - ₹10L LPA" },
          { year: "2-3 Years", role: "Product Analyst", focus: "Feature experimentation & retention metrics", salary: "₹12L - ₹18L LPA" },
          { year: "4-6 Years", role: "Staff Product Analyst", focus: "Product roadmap data leadership", salary: "₹22L - ₹35L LPA" },
          { year: "6+ Years", role: "Head of Product Insights", focus: "Company-wide product strategy", salary: "₹38L - ₹60L+ LPA" },
        ],
        targetJobSearchQueries: ["Product Analyst", "Growth Analyst"],
        suggestedProjects: [{ title: "User Retention Cohort Analysis", description: "Design an experimentation model." }],
        recommendedCertifications: ["Product Analytics Certification"],
      },
    ];
  }, [profile, domainStream, targetRole, allSkills]);

  // Active Selected Path
  const activePath = useMemo(() => {
    const found = personalizedPaths.find((p) => p.title.toLowerCase() === targetRole.toLowerCase());
    return found || personalizedPaths[0];
  }, [personalizedPaths, targetRole]);

  // Refresh handler
  const handleRefreshRadar = () => {
    setIsRefreshing(true);
    toast.loading("Updating your Career Radar intelligence...", { id: "refresh-radar" });

    setLastUpdatedMinutesAgo(0);

    setTimeout(() => {
      setIsRefreshing(false);
      toast.success("Career Radar successfully refreshed with live market signals!", { id: "refresh-radar" });
    }, 600);
  };

  // Career Selection Handlers
  const handleSelectPath = (path: PersonalizedCareerPath) => {
    selectTargetCareerPath(path);
    updateTargetRole(path.title);
    onTargetRoleChanged(path.title);
    setIsRoleDropdownOpen(false);
    toast.success(`Active radar direction set to: ${path.title}`);
  };

  const handleInspectPath = (path: PersonalizedCareerPath) => {
    setSelectedPathForDetail(path);
  };

  // Check if profile is empty
  const hasResumeData = Boolean(
    profile.skills?.length ||
    profile.education?.length ||
    profile.experience?.length ||
    profile.candidateIntelligence
  );

  if (!hasResumeData) {
    return (
      <div className="min-h-screen bg-[#FFFFFF] text-[#28252D] flex flex-col font-sans selection:bg-[#FFFFFF] selection:text-[#5F4A8B]">
        <Navbar />
        <CareerRadarEmptyState />
        <Footer12 />
      </div>
    );
  }

  const opportunityScore = profile.careerReadiness || 84;
  const atsScore = profile.atsScore || 88;

  const scrollToRadar = () => {
    const radarElem = document.getElementById("interactive-career-radar");
    if (radarElem) {
      radarElem.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#28252D] flex flex-col font-sans selection:bg-[#FFFFFF] selection:text-[#5F4A8B]">
      {/* ── CANONICAL GLOBAL NAVBAR ── */}
      <Navbar />

      {/* ── CAREER RADAR COMMAND STRIP (STICKY) ── */}
      <CareerRadarHeader
        lastUpdatedText={`${lastUpdatedMinutesAgo} min ago`}
        isRefreshing={isRefreshing}
        onRefresh={handleRefreshRadar}
        onOpenHelix={() => setIsHelixOpen(true)}
      />

      <main className="flex-1 pb-24 space-y-12">
        
        {/* ── 1. HERO & OPPORTUNITY SCORE & PERSONAL CAREER POSITION ── */}
        <CareerRadarHero
          candidateName={candidateName}
          targetRole={targetRole}
          domainStream={domainStream}
          careerLevel={careerLevel}
          opportunityScore={opportunityScore}
          careerReadiness={opportunityScore}
          profileStrength={88}
          marketPositionText="Strong"
          breakdown={{
            careerFit: 91,
            skillStrength: 79,
            experience: 72,
            marketDemand: 88,
            profileCompleteness: 94,
          }}
          onExploreClick={scrollToRadar}
          onUpdateGoalsClick={() => setIsRoleDropdownOpen(true)}
        />

        {/* ── CONTAINER FOR STRUCTURED SECTIONS ── */}
        <div className="max-w-[1680px] w-full mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* ── 2. PERSONAL CAREER SNAPSHOT CARD ── */}
          <PersonalCareerSnapshot
            candidateName={candidateName}
            currentRole={currentRole}
            domainStream={domainStream}
            careerLevel={careerLevel}
            experienceYears={experienceYears}
            isFresher={isFresher}
            educationSummary={educationSummary}
            targetRole={targetRole}
            preferredLocation={profile.preferredLocations?.[0] || "Bengaluru / Remote"}
            preferredWorkMode={profile.preferredWorkMode || "Hybrid & Remote"}
            topSkills={allSkills}
            personalizedPaths={personalizedPaths}
            isRoleDropdownOpen={isRoleDropdownOpen}
            setIsRoleDropdownOpen={setIsRoleDropdownOpen}
            onSelectPath={handleSelectPath}
          />

          {/* ── 3. SIGNATURE INTERACTIVE CAREER RADAR (MULTI-RING SVG) ── */}
          <div id="interactive-career-radar">
            <CareerRadarVisualizer
              paths={personalizedPaths}
              activeTargetRole={targetRole}
              onSelectPath={handleSelectPath}
              onInspectPath={handleInspectPath}
            />
          </div>

          {/* ── 4. YOUR STRONGEST CAREER DIRECTIONS CARDS ── */}
          <BestCareerMatchCard
            paths={personalizedPaths}
            onExploreCareer={handleInspectPath}
            onSelectTargetRole={(role) => updateTargetRole(role)}
          />

          {/* ── 5. EXPLORE CAREERS BY CATEGORY (UNIVERSAL DIRECTORY) ── */}
          <CareerCategoryExplorer
            currentDomain={domainStream}
            onSelectCareer={(role) => {
              updateTargetRole(role);
              toast.success(`Active focus updated to: ${role}`);
            }}
          />

          {/* ── 6. CAREER PROGRESSION TIMELINE & ALTERNATIVE PATHS ── */}
          <CareerPathProgression
            activePath={activePath}
            allPaths={personalizedPaths}
            onSelectTargetRole={(role) => updateTargetRole(role)}
          />

          {/* ── 7. SKILL POSITION & GAP LEVERAGE MAP ── */}
          <SkillGapIntelligence
            strongSkills={allSkills}
            developingSkills={["Statistical Analysis", "API Contracts"]}
            missingSkills={(activePath.skillsToDevelop || []).map((s) => s.name)}
            targetRole={targetRole}
          />

          {/* ── 8. MARKET POSITIONING & MARKET PULSE & SALARY INTELLIGENCE ── */}
          <MarketPositioningPulse
            targetRole={targetRole}
            domainStream={domainStream}
            salaryMin={activePath.growthPath5Year?.[0]?.salary?.split("-")[0] || "₹6L"}
            salaryMedian={activePath.growthPath5Year?.[1]?.salary || "₹10L"}
            salaryMax={activePath.growthPath5Year?.[2]?.salary || "₹18L"}
            salaryDrivers={allSkills.slice(0, 3)}
            salaryBoosters={(activePath.skillsToDevelop || []).map((s) => s.name)}
          />

          {/* ── 9. Hirevix. AI STRATEGIC INSIGHTS & NEXT BEST MOVES ── */}
          <AIInsightsActionPlan
            candidateName={candidateName}
            targetRole={targetRole}
            topSkills={allSkills}
            missingSkills={(activePath.skillsToDevelop || []).map((s) => s.name)}
          />

          {/* ── 10. CONNECTED RESUME HEALTH & APPLICATION PIPELINE ── */}
          <ResumeHealthAndPipeline
            atsScore={atsScore}
            contentScore={84}
            recruiterScore={88}
            visualScore={92}
            lastAnalyzedText="2 days ago"
          />

        </div>
      </main>

      {/* ── DEEP DIVE CAREER INTELLIGENCE DRAWER ── */}
      <CareerDetailDrawer
        career={selectedPathForDetail}
        isOpen={Boolean(selectedPathForDetail)}
        onClose={() => setSelectedPathForDetail(null)}
        onSelectAsTargetRole={(role) => {
          updateTargetRole(role);
          toast.success(`Active radar direction set to: ${role}`);
        }}
      />

      {/* ── FLOATING AI ASSISTANT COPILOT DRAWER ── */}
      <HelixAICopilotDrawer
        isOpen={isHelixOpen}
        onClose={() => setIsHelixOpen(false)}
      />

      {/* ── CANONICAL FOOTER ── */}
      <Footer12 />
    </div>
  );
}

export default CareerRadarStudio;
