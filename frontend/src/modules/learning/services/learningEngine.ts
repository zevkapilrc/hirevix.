import {
  CareerLearningPath,
  LearningResource,
  ProjectBrief,
  PracticeDrill,
  StudyPlan,
  StudyPlanWeek,
} from "../types";
import { CAREER_LEARNING_PATHS } from "../data/careerLearningPaths";
import { CURATED_FREE_RESOURCES } from "../data/curatedFreeResources";
import { PROJECT_CATALOG } from "../data/projectCatalog";
import { PRACTICE_CATALOG } from "../data/practiceCatalog";

export function getRecommendedPath(targetRole: string = "AI Engineer"): CareerLearningPath {
  const norm = targetRole.toLowerCase();
  const found = CAREER_LEARNING_PATHS.find((p) => {
    return (
      p.targetRoles.some((tr) => tr.toLowerCase().includes(norm) || norm.includes(tr.toLowerCase())) ||
      p.title.toLowerCase().includes(norm) ||
      p.shortTitle.toLowerCase().includes(norm)
    );
  });
  return found || CAREER_LEARNING_PATHS[0];
}

export function getRecommendedNextSkill(
  path: CareerLearningPath,
  userSkills: string[] = [],
  completedModuleIds: string[] = []
): { skill: string; reason: string; stepNumber: number; estimatedHours: number } {
  const normUserSkills = userSkills.map((s) => s.toLowerCase());

  // Look for first step whose skill is not in userSkills and not in completedModuleIds
  for (const step of path.steps) {
    const isCompleted = completedModuleIds.includes(step.moduleId);
    const hasSkill = normUserSkills.some((s) => s.includes(step.skill.toLowerCase()) || step.skill.toLowerCase().includes(s));

    if (!isCompleted && !hasSkill) {
      const prereqNotice = step.prerequisiteSkill
        ? `Prerequisite ${step.prerequisiteSkill} verified. `
        : "";
      return {
        skill: step.skill,
        reason: `${prereqNotice}Essential step #${step.stepNumber} toward your target ${path.shortTitle} career path.`,
        stepNumber: step.stepNumber,
        estimatedHours: step.estimatedHours,
      };
    }
  }

  // Fallback to highest level or project step
  const lastStep = path.steps[path.steps.length - 1];
  return {
    skill: lastStep.skill,
    reason: `You've achieved foundational mastery. Focus on production capstones and portfolio proof-of-work.`,
    stepNumber: lastStep.stepNumber,
    estimatedHours: lastStep.estimatedHours,
  };
}

export function generateStudyPlan(
  careerGoal: string = "AI Engineer",
  hoursPerWeek: number = 10,
  targetWeeks: number = 8
): StudyPlan {
  const path = getRecommendedPath(careerGoal);
  const weeks: StudyPlanWeek[] = [];

  const availableSteps = path.steps.slice(0, targetWeeks);

  availableSteps.forEach((step, idx) => {
    weeks.push({
      week: idx + 1,
      focusSkill: step.skill,
      objective: step.description,
      suggestedModules: [step.title],
      estimatedHours: Math.min(step.estimatedHours, hoursPerWeek),
    });
  });

  return {
    careerGoal: path.shortTitle,
    targetHoursPerWeek: hoursPerWeek,
    targetWeeks,
    createdAt: new Date().toISOString(),
    weeks,
  };
}

export interface CategorizedSearchResults {
  skills: string[];
  paths: CareerLearningPath[];
  resources: LearningResource[];
  projects: ProjectBrief[];
  practice: PracticeDrill[];
}

export function searchLearningContent(query: string): CategorizedSearchResults {
  const q = query.trim().toLowerCase();
  if (!q) {
    return {
      skills: ["Python", "Machine Learning", "SQL", "React", "Docker", "FastAPI"],
      paths: CAREER_LEARNING_PATHS.slice(0, 3),
      resources: CURATED_FREE_RESOURCES.slice(0, 4),
      projects: PROJECT_CATALOG.slice(0, 2),
      practice: PRACTICE_CATALOG.slice(0, 2),
    };
  }

  // Matching Skills
  const allSkills = new Set<string>();
  CAREER_LEARNING_PATHS.forEach((p) => p.skillsCovered.forEach((s) => allSkills.add(s)));
  CURATED_FREE_RESOURCES.forEach((r) => r.skills.forEach((s) => allSkills.add(s)));

  const matchedSkills = Array.from(allSkills)
    .filter((s) => s.toLowerCase().includes(q))
    .slice(0, 5);

  // Matching Paths
  const matchedPaths = CAREER_LEARNING_PATHS.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.shortTitle.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.skillsCovered.some((s) => s.toLowerCase().includes(q))
  );

  // Matching Resources
  const matchedResources = CURATED_FREE_RESOURCES.filter(
    (r) =>
      r.title.toLowerCase().includes(q) ||
      r.description.toLowerCase().includes(q) ||
      r.provider.toLowerCase().includes(q) ||
      r.skills.some((s) => s.toLowerCase().includes(q))
  );

  // Matching Projects
  const matchedProjects = PROJECT_CATALOG.filter(
    (proj) =>
      proj.title.toLowerCase().includes(q) ||
      proj.tagline.toLowerCase().includes(q) ||
      proj.skills.some((s) => s.toLowerCase().includes(q)) ||
      proj.suggestedTechStack.some((t) => t.toLowerCase().includes(q))
  );

  // Matching Practice
  const matchedPractice = PRACTICE_CATALOG.filter(
    (prac) =>
      prac.title.toLowerCase().includes(q) ||
      prac.skill.toLowerCase().includes(q) ||
      prac.category.toLowerCase().includes(q) ||
      prac.problemStatement.toLowerCase().includes(q)
  );

  return {
    skills: matchedSkills,
    paths: matchedPaths,
    resources: matchedResources,
    projects: matchedProjects,
    practice: matchedPractice,
  };
}

export function calculatePathProgress(
  path: CareerLearningPath,
  completedModuleIds: string[] = []
): number {
  if (!path.steps || path.steps.length === 0) return 0;
  const completed = path.steps.filter((st) => completedModuleIds.includes(st.moduleId)).length;
  return Math.round((completed / path.steps.length) * 100);
}
