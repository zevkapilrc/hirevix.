/**
 * UNIVERSAL CAREER TRAJECTORY & SKILL GAP ENGINE V14.0
 * Dynamically synthesizes verified resume knowledge into tailored multi-year career paths,
 * market trajectory blueprints, and actionable skill gap matrices across all domains.
 */

import { UniversalResumeKnowledgeGraph } from "../types/resumeKnowledgeGraph";
import { UNIVERSAL_DOMAINS, DomainDefinition } from "../types/universalDomainTaxonomy";

export interface CareerPathItem {
  roleTitle: string;
  matchScore: number; // 0 to 100
  type: "BEST_FIT" | "STRONG_ALTERNATIVE" | "ADJACENT_TRANSITION";
  domainCategory: string;
  marketDemand: "High Growth" | "Very High" | "Steady" | "Emerging";
  estimatedSalaryRange: string;
  whyThisMatches: string;
  criticalSkillsNeeded: string[];
}

export interface SkillGapItem {
  skillName: string;
  category: "Already Strong" | "Needs Improvement" | "Missing High-Priority";
  statusReason: string;
  timeToLearnWeeks: number;
  priority: "High" | "Medium" | "Low";
  targetRoles: string[];
}

export interface UniversalCareerTrajectoryReport {
  primaryDomain: string;
  specialization: string;
  detectedSeniority: string;
  bestFitRole: CareerPathItem;
  alternativeRoles: CareerPathItem[];
  careerProgressionLevels: {
    currentLevel: string;
    level2Year: string;
    level5Year: string;
    leadershipLevel: string;
  };
  skillGapMatrix: {
    alreadyStrong: SkillGapItem[];
    needsImprovement: SkillGapItem[];
    missingHighPriority: SkillGapItem[];
  };
  topLearningMilestones: Array<{
    title: string;
    weeks: number;
    skills: string[];
    deliverable: string;
  }>;
}

export function generateUniversalCareerTrajectory(
  graph: UniversalResumeKnowledgeGraph
): UniversalCareerTrajectoryReport {
  const domainId = graph.domainProfile.primaryDomainId;
  const domainDef = UNIVERSAL_DOMAINS[domainId] || UNIVERSAL_DOMAINS["cs_it"];

  const detectedSkillNames = new Set(
    graph.skills.categorized.map((s) => s.name.toLowerCase())
  );
  const evidenceSkillNames = new Set(
    graph.skills.skillsWithEvidence.map((s) => s.toLowerCase())
  );

  // 1. Evaluate Core Domain Skills against Candidate Skills
  const alreadyStrong: SkillGapItem[] = [];
  const needsImprovement: SkillGapItem[] = [];
  const missingHighPriority: SkillGapItem[] = [];

  domainDef.coreSkills.forEach((skill) => {
    const sLower = skill.toLowerCase();
    if (evidenceSkillNames.has(sLower)) {
      alreadyStrong.push({
        skillName: skill,
        category: "Already Strong",
        statusReason: "Demonstrated with verifiable evidence in your experience or project history.",
        timeToLearnWeeks: 0,
        priority: "Low",
        targetRoles: [domainDef.targetRoles.bestFit],
      });
    } else if (detectedSkillNames.has(sLower)) {
      needsImprovement.push({
        skillName: skill,
        category: "Needs Improvement",
        statusReason: "Mentioned in skills list but lacks deep project or experiential evidence.",
        timeToLearnWeeks: 3,
        priority: "Medium",
        targetRoles: [domainDef.targetRoles.bestFit],
      });
    } else {
      missingHighPriority.push({
        skillName: skill,
        category: "Missing High-Priority",
        statusReason: `Key industry requirement for ${domainDef.targetRoles.bestFit} roles.`,
        timeToLearnWeeks: 6,
        priority: "High",
        targetRoles: [domainDef.targetRoles.bestFit],
      });
    }
  });

  // 2. Best Fit Career Path Calculation
  const strongCount = alreadyStrong.length;
  const matchPct = Math.min(96, Math.max(78, Math.round(75 + (strongCount / Math.max(1, domainDef.coreSkills.length)) * 22)));

  const bestFitRole: CareerPathItem = {
    roleTitle: domainDef.targetRoles.bestFit,
    matchScore: matchPct,
    type: "BEST_FIT",
    domainCategory: domainDef.category,
    marketDemand: "Very High",
    estimatedSalaryRange: "$75,000 - $130,000",
    whyThisMatches: `Your verified academic background in ${graph.domainProfile.specialization || domainDef.name} directly aligns with ${strongCount} core competency requirements.`,
    criticalSkillsNeeded: missingHighPriority.slice(0, 3).map((s) => s.skillName),
  };

  // 3. Alternative & Adjacent Roles
  const alternativeRoles: CareerPathItem[] = domainDef.targetRoles.alternatives.map((altTitle, idx) => ({
    roleTitle: altTitle,
    matchScore: Math.max(68, matchPct - (idx + 1) * 5),
    type: "STRONG_ALTERNATIVE",
    domainCategory: domainDef.category,
    marketDemand: "High Growth",
    estimatedSalaryRange: "$70,000 - $120,000",
    whyThisMatches: `Strong transferable expertise from your foundational work in ${domainDef.name}.`,
    criticalSkillsNeeded: missingHighPriority.slice(idx, idx + 2).map((s) => s.skillName),
  }));

  if (domainDef.targetRoles.adjacent && domainDef.targetRoles.adjacent.length > 0) {
    domainDef.targetRoles.adjacent.slice(0, 2).forEach((adjTitle, idx) => {
      alternativeRoles.push({
        roleTitle: adjTitle,
        matchScore: Math.max(62, matchPct - 14 - idx * 4),
        type: "ADJACENT_TRANSITION",
        domainCategory: domainDef.category,
        marketDemand: "Emerging",
        estimatedSalaryRange: "$65,000 - $115,000",
        whyThisMatches: `Cross-functional career pivot utilizing your existing domain foundation.`,
        criticalSkillsNeeded: missingHighPriority.slice(0, 2).map((s) => s.skillName),
      });
    });
  }

  // 4. Multi-Year Progression Levels
  const careerProgressionLevels = {
    currentLevel: domainDef.careerProgression.entry,
    level2Year: domainDef.careerProgression.mid,
    level5Year: domainDef.careerProgression.senior,
    leadershipLevel: domainDef.careerProgression.leadership,
  };

  // 5. Actionable Learning Milestones
  const topLearningMilestones = [
    {
      title: `Phase 1: Deepen Core ${domainDef.targetRoles.bestFit} Competency`,
      weeks: 4,
      skills: missingHighPriority.slice(0, 2).map((s) => s.skillName),
      deliverable: `Build a comprehensive verified portfolio project demonstrating end-to-end ${domainDef.name} execution.`,
    },
    {
      title: "Phase 2: Production Tooling & Industry Standardization",
      weeks: 6,
      skills: missingHighPriority.slice(2, 4).map((s) => s.skillName),
      deliverable: "Achieve professional certification or publish technical case study.",
    },
    {
      title: "Phase 3: High-Impact Leadership & System Strategy",
      weeks: 8,
      skills: ["Cross-functional Leadership", "System Optimization", "Project Strategy"],
      deliverable: `Spearhead a collaborative cross-functional initiative targeting ${domainDef.careerProgression.mid} milestones.`,
    },
  ];

  return {
    primaryDomain: domainDef.name,
    specialization: graph.domainProfile.specialization || domainDef.name,
    detectedSeniority: graph.domainProfile.careerLevel,
    bestFitRole,
    alternativeRoles,
    careerProgressionLevels,
    skillGapMatrix: {
      alreadyStrong,
      needsImprovement,
      missingHighPriority,
    },
    topLearningMilestones,
  };
}
