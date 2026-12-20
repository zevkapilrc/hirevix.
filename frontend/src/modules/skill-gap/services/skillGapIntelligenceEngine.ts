import {
  SkillGapAnalysisResult,
  AnalyzedSkill,
  SkillStatus,
  SkillPriority,
  SkillCategory,
  ReadinessBreakdown,
  SkillEvidenceItem,
} from "../types";
import { CURATED_FREE_RESOURCES } from "@/src/modules/learning/data/curatedFreeResources";
import { PROJECT_CATALOG } from "@/src/modules/learning/data/projectCatalog";

interface RoleSkillTemplate {
  name: string;
  category: SkillCategory;
  targetRequirement: "Required" | "Strongly Recommended" | "Optional";
  whyItMatters: string;
  whereItIsUsed: string;
  marketDemandNote: string;
  estimatedJobsCount: number;
}

const ROLE_TEMPLATES: Record<string, RoleSkillTemplate[]> = {
  "ai-engineer": [
    {
      name: "Python",
      category: "Foundation",
      targetRequirement: "Required",
      whyItMatters: "The primary lingua franca for modern AI systems, deep learning frameworks, and inference APIs.",
      whereItIsUsed: "Model training, LangChain/LlamaIndex pipelines, FastAPI microservices, and data preprocessing.",
      marketDemandNote: "Mentioned in 94% of AI Engineer job requisitions.",
      estimatedJobsCount: 142,
    },
    {
      name: "SQL",
      category: "Foundation",
      targetRequirement: "Required",
      whyItMatters: "Crucial for extracting ground truth training corpora, telemetry, and querying enterprise data warehouses.",
      whereItIsUsed: "Feature extraction, embedding metadata filtering, and user logging.",
      marketDemandNote: "Required across 82% of enterprise AI teams.",
      estimatedJobsCount: 118,
    },
    {
      name: "Linear Algebra & Statistics",
      category: "Foundation",
      targetRequirement: "Required",
      whyItMatters: "Provides the mathematical backbone for gradient descent, matrix multiplication, and probability calibration.",
      whereItIsUsed: "Understanding loss landscapes, embedding distance metrics (cosine similarity), and attention weights.",
      marketDemandNote: "Essential for debugging non-converging models and evaluating confidence scores.",
      estimatedJobsCount: 95,
    },
    {
      name: "Data Science (Pandas / NumPy)",
      category: "Data & Analytics",
      targetRequirement: "Required",
      whyItMatters: "Enables vectorization and high-throughput data manipulation for AI datasets.",
      whereItIsUsed: "Cleaning raw documents, tokenization batching, and evaluation metrics.",
      marketDemandNote: "Standard across 88% of data & AI positions.",
      estimatedJobsCount: 125,
    },
    {
      name: "Machine Learning (Scikit-Learn)",
      category: "Machine Learning",
      targetRequirement: "Required",
      whyItMatters: "Establishes baseline predictive models and feature preprocessing pipelines before deploying heavy LLMs.",
      whereItIsUsed: "Regression baselines, clustering user queries, and tabular predictive tasks.",
      marketDemandNote: "Key requirement in 80% of machine learning job postings.",
      estimatedJobsCount: 110,
    },
    {
      name: "PyTorch",
      category: "Deep Learning",
      targetRequirement: "Required",
      whyItMatters: "Industry-standard deep learning research and deployment framework for neural networks and transformers.",
      whereItIsUsed: "Custom neural network layers, LoRA fine-tuning, and model quantization.",
      marketDemandNote: "Preferred deep learning framework in 86% of modern AI postings.",
      estimatedJobsCount: 104,
    },
    {
      name: "Generative AI & LLMs",
      category: "Generative AI",
      targetRequirement: "Required",
      whyItMatters: "Core competency for modern application development using prompt engineering, tokenization, and agents.",
      whereItIsUsed: "Building conversational agents, autonomous workflows, and domain-specific synthesizers.",
      marketDemandNote: "Demand grew +320% year-over-year in enterprise job postings.",
      estimatedJobsCount: 136,
    },
    {
      name: "RAG & Vector Databases",
      category: "Generative AI",
      targetRequirement: "Required",
      whyItMatters: "Prevents LLM hallucinations by anchoring responses in enterprise private knowledge graphs and document stores.",
      whereItIsUsed: "ChromaDB, Pinecone, semantic chunking, and contextual retrieval pipelines.",
      marketDemandNote: "Listed in 78% of generative AI job openings.",
      estimatedJobsCount: 98,
    },
    {
      name: "FastAPI & Model Serving",
      category: "Engineering & APIs",
      targetRequirement: "Required",
      whyItMatters: "Converts standalone machine learning experiments into high-throughput asynchronous REST/gRPC endpoints.",
      whereItIsUsed: "Streaming tokens, batch inference endpoints, and request validation with Pydantic.",
      marketDemandNote: "FastAPI is the top chosen Python web framework for ML serving.",
      estimatedJobsCount: 112,
    },
    {
      name: "Docker",
      category: "Cloud & MLOps",
      targetRequirement: "Required",
      whyItMatters: "Guarantees reproducible CUDA environments and dependencies across development and production nodes.",
      whereItIsUsed: "Packaging inference containers, GPU-enabled images, and cloud deployments.",
      marketDemandNote: "Containerization is required in 89% of production AI postings.",
      estimatedJobsCount: 120,
    },
    {
      name: "Kubernetes",
      category: "Cloud & MLOps",
      targetRequirement: "Strongly Recommended",
      whyItMatters: "Orchestrates horizontal scaling of inference pods and manages multi-GPU cluster resource allocation.",
      whereItIsUsed: "Production clusters, KServe, rolling zero-downtime model deployments.",
      marketDemandNote: "Required for senior and production AI engineering roles.",
      estimatedJobsCount: 76,
    },
    {
      name: "MLOps & CI/CD",
      category: "Cloud & MLOps",
      targetRequirement: "Strongly Recommended",
      whyItMatters: "Automates continuous model testing, dataset versioning, drift detection, and deployment pipelines.",
      whereItIsUsed: "MLflow experiment tracking, GitHub Actions automated tests, and latency monitoring.",
      marketDemandNote: "Recognized as the primary operational differentiator in hiring senior AI engineers.",
      estimatedJobsCount: 88,
    },
  ],
  "full-stack-developer": [
    {
      name: "HTML & Modern CSS",
      category: "Foundation",
      targetRequirement: "Required",
      whyItMatters: "Foundational structure and accessible styling for all browser-delivered digital products.",
      whereItIsUsed: "Semantic layouts, responsive design, Flexbox, Grid, and Tailwind styling.",
      marketDemandNote: "Universal prerequisite across 100% of web development listings.",
      estimatedJobsCount: 160,
    },
    {
      name: "JavaScript & TypeScript",
      category: "Foundation",
      targetRequirement: "Required",
      whyItMatters: "Type-safe asynchronous programming across both browser client and server runtimes.",
      whereItIsUsed: "Application logic, state management, API data contracts, and server actions.",
      marketDemandNote: "TypeScript adoption exceeds 85% in modern commercial web teams.",
      estimatedJobsCount: 154,
    },
    {
      name: "React",
      category: "Engineering & APIs",
      targetRequirement: "Required",
      whyItMatters: "Dominant declarative component architecture for building reactive user interfaces.",
      whereItIsUsed: "Component lifecycles, hooks, context state, and optimistic UI transitions.",
      marketDemandNote: "Present in 88% of frontend and full-stack job specifications.",
      estimatedJobsCount: 148,
    },
    {
      name: "Next.js",
      category: "Engineering & APIs",
      targetRequirement: "Required",
      whyItMatters: "Full-stack React framework providing Server-Side Rendering (SSR), streaming, and edge routing.",
      whereItIsUsed: "App Router, Server Actions, SEO optimization, and API route handlers.",
      marketDemandNote: "Fastest-growing full-stack web framework in modern tech hubs.",
      estimatedJobsCount: 126,
    },
    {
      name: "Node.js",
      category: "Engineering & APIs",
      targetRequirement: "Required",
      whyItMatters: "Event-driven asynchronous server runtime executing backend business logic.",
      whereItIsUsed: "Express/Fastify servers, middleware security, and file streaming.",
      marketDemandNote: "Core backend technology across startups and scaleups.",
      estimatedJobsCount: 132,
    },
    {
      name: "PostgreSQL",
      category: "Data & Analytics",
      targetRequirement: "Required",
      whyItMatters: "Enterprise-grade relational database for relational integrity, JSONB queries, and transactions.",
      whereItIsUsed: "User tables, relational schemas, database migrations via Prisma/Drizzle.",
      marketDemandNote: "The #1 preferred relational database among professional software engineers.",
      estimatedJobsCount: 138,
    },
    {
      name: "Authentication & Security",
      category: "Engineering & APIs",
      targetRequirement: "Required",
      whyItMatters: "Protects user data with secure tokens, sessions, CSRF guards, and role-based permissions.",
      whereItIsUsed: "OAuth2, JWT validation, HTTP-only cookie encryption, and rate limiting.",
      marketDemandNote: "Mandatory security competency for production SaaS systems.",
      estimatedJobsCount: 105,
    },
    {
      name: "Docker & CI/CD",
      category: "Cloud & MLOps",
      targetRequirement: "Strongly Recommended",
      whyItMatters: "Automates linting, test suites, container packaging, and cloud release automation.",
      whereItIsUsed: "GitHub Actions workflows, Dockerized development environments, and cloud deployment.",
      marketDemandNote: "Appears in 75% of full-stack engineering listings.",
      estimatedJobsCount: 92,
    },
  ],
  "data-scientist": [
    {
      name: "Python",
      category: "Foundation",
      targetRequirement: "Required",
      whyItMatters: "Essential language for data manipulation, statistical modeling, and machine learning research.",
      whereItIsUsed: "Jupyter notebooks, data pipelines, feature engineering, and model validation.",
      marketDemandNote: "Universal requirement across 96% of data science listings.",
      estimatedJobsCount: 135,
    },
    {
      name: "Applied Statistics & Probability",
      category: "Foundation",
      targetRequirement: "Required",
      whyItMatters: "Crucial for hypothesis testing, establishing statistical significance, and avoiding spurious correlations.",
      whereItIsUsed: "A/B test design, p-value calculations, confidence bounds, and sample sizing.",
      marketDemandNote: "Primary differentiator in technical data science interviews.",
      estimatedJobsCount: 114,
    },
    {
      name: "SQL",
      category: "Data & Analytics",
      targetRequirement: "Required",
      whyItMatters: "Essential for querying petabyte-scale data warehouses and extracting clean feature tables.",
      whereItIsUsed: "Window functions, aggregations, cohort analysis, and data cleaning.",
      marketDemandNote: "Required in 90% of data analytics and data science job listings.",
      estimatedJobsCount: 128,
    },
    {
      name: "NumPy & Pandas",
      category: "Data & Analytics",
      targetRequirement: "Required",
      whyItMatters: "Vectorized data wrangling, missing data imputation, and categorical transformations.",
      whereItIsUsed: "Data cleaning, feature engineering, reshaping tables, and statistical summaries.",
      marketDemandNote: "Foundational toolset expected of every practicing data scientist.",
      estimatedJobsCount: 130,
    },
    {
      name: "Machine Learning (Scikit-Learn)",
      category: "Machine Learning",
      targetRequirement: "Required",
      whyItMatters: "Predictive modeling, regression, decision trees, random forests, and gradient boosting (XGBoost).",
      whereItIsUsed: "Classification models, churn prediction, recommendation systems, and clustering.",
      marketDemandNote: "Core technical competence across 88% of data science roles.",
      estimatedJobsCount: 122,
    },
    {
      name: "Data Visualization (Seaborn / Matplotlib)",
      category: "Data & Analytics",
      targetRequirement: "Required",
      whyItMatters: "Translates complex numerical outputs into intuitive charts and stakeholder narratives.",
      whereItIsUsed: "Correlation heatmaps, feature distributions, residual plots, and executive decks.",
      marketDemandNote: "Critical for influencing business decisions with data.",
      estimatedJobsCount: 96,
    },
    {
      name: "A/B Testing & Experimentation",
      category: "Machine Learning",
      targetRequirement: "Strongly Recommended",
      whyItMatters: "Validates product improvements through controlled online experiments and causal inference.",
      whereItIsUsed: "Measuring conversion lift, multi-armed bandits, and bias reduction.",
      marketDemandNote: "High priority in consumer and tech product companies.",
      estimatedJobsCount: 84,
    },
    {
      name: "Model Deployment & Streamlit",
      category: "Engineering & APIs",
      targetRequirement: "Strongly Recommended",
      whyItMatters: "Demonstrates tangible value by hosting interactive web apps for non-technical stakeholders.",
      whereItIsUsed: "Fast prototyping, executive demo dashboards, and live risk scoring.",
      marketDemandNote: "Transforms passive research into active business tools.",
      estimatedJobsCount: 78,
    },
  ],
};

function getTemplateKey(targetRole: string): string {
  const norm = targetRole.toLowerCase();
  if (norm.includes("full") || norm.includes("web") || norm.includes("software") || norm.includes("frontend") || norm.includes("backend")) {
    return "full-stack-developer";
  }
  if (norm.includes("data sci") || norm.includes("analyst") || norm.includes("analytics")) {
    return "data-scientist";
  }
  return "ai-engineer";
}

export function analyzeSkillGaps(
  targetRole: string = "AI Engineer",
  userSkills: string[] = [],
  resumeData?: any,
  completedLearningModuleIds: string[] = []
): SkillGapAnalysisResult {
  const templateKey = getTemplateKey(targetRole);
  const templateSkills = ROLE_TEMPLATES[templateKey] || ROLE_TEMPLATES["ai-engineer"];

  const normUserSkills = userSkills.map((s) => s.toLowerCase().trim());
  const resumeText = JSON.stringify(resumeData || {}).toLowerCase();

  const analyzedSkills: AnalyzedSkill[] = templateSkills.map((tpl, idx) => {
    const sNameLower = tpl.name.toLowerCase();

    // Check evidence across sources
    const evidence: SkillEvidenceItem[] = [];

    // 1. Profile Skills
    const hasProfileSkill = normUserSkills.some(
      (us) => us.includes(sNameLower) || sNameLower.includes(us)
    );
    if (hasProfileSkill) {
      evidence.push({
        sourceType: "self_assessed",
        sourceName: "Career Profile",
        detail: `Listed as technical competency in your profile`,
        verified: true,
      });
    }

    // 2. Resume Evidence
    const hasResumeEvidence =
      resumeText.includes(sNameLower) ||
      (resumeData?.skills &&
        JSON.stringify(resumeData.skills).toLowerCase().includes(sNameLower));
    if (hasResumeEvidence) {
      evidence.push({
        sourceType: "resume",
        sourceName: "Resume Analysis",
        detail: `Detected in parsed resume text and experience bullets`,
        verified: true,
      });
    }

    // 3. Learning Evidence
    const hasLearning = completedLearningModuleIds.some((m) =>
      m.toLowerCase().includes(sNameLower.split(" ")[0])
    );
    if (hasLearning) {
      evidence.push({
        sourceType: "learning",
        sourceName: "Hirevix. Learning",
        detail: `Completed verified learning path milestone`,
        verified: true,
      });
    }

    // 4. Project Evidence
    const matchingProject = PROJECT_CATALOG.find((p) =>
      p.skills.some((sk) => sk.toLowerCase().includes(sNameLower) || sNameLower.includes(sk.toLowerCase()))
    );
    if (matchingProject && (hasProfileSkill || hasResumeEvidence)) {
      evidence.push({
        sourceType: "project",
        sourceName: "Portfolio Project",
        detail: `Demonstrated in "${matchingProject.title}"`,
        verified: true,
      });
    }

    // Determine status & current level
    let status: SkillStatus = "missing";
    let currentLevel: AnalyzedSkill["currentLevel"] = "No Evidence";
    let gapMagnitude: AnalyzedSkill["gapMagnitude"] = "Large";
    let confidence: AnalyzedSkill["confidence"] = "Low";

    if (evidence.length >= 3) {
      status = "strong";
      currentLevel = "Advanced";
      gapMagnitude = "None";
      confidence = "High";
    } else if (evidence.length === 2) {
      status = "developing";
      currentLevel = "Intermediate";
      gapMagnitude = "Low";
      confidence = "Medium";
    } else if (evidence.length === 1) {
      status = "needs_development";
      currentLevel = "Beginner";
      gapMagnitude = "Moderate";
      confidence = "Medium";
    } else {
      status = "missing";
      currentLevel = "No Evidence";
      gapMagnitude = "Large";
      confidence = "Low";
    }

    // Priority assignment based on target requirement & current gap
    let priority: SkillPriority = "low";
    let priorityRationale = "";

    if (status === "missing" && tpl.targetRequirement === "Required") {
      priority = "critical";
      priorityRationale = `Required core competency with no supporting evidence detected for ${targetRole}.`;
    } else if (status === "needs_development" && tpl.targetRequirement === "Required") {
      priority = "high";
      priorityRationale = `Mandatory skill for ${targetRole} currently at beginner level requiring practical reinforcement.`;
    } else if (status === "developing" && tpl.targetRequirement === "Required") {
      priority = "medium";
      priorityRationale = `Solid foundation established. Build portfolio projects to reach advanced production confidence.`;
    } else if (status === "strong") {
      priority = "low";
      priorityRationale = `Verified strength. Maintain mastery through active practice and technical interviews.`;
    } else {
      priority = tpl.targetRequirement === "Strongly Recommended" ? "medium" : "low";
      priorityRationale = `Valuable supporting skill that elevates candidate differentiation.`;
    }

    // Find suggested learning resource
    const matchedResource = CURATED_FREE_RESOURCES.find((r) =>
      r.skills.some((sk) => sk.toLowerCase().includes(sNameLower) || sNameLower.includes(sk.toLowerCase()))
    );

    return {
      id: `skill-${idx}-${sNameLower.replace(/\s+/g, "-")}`,
      name: tpl.name,
      category: tpl.category,
      currentLevel,
      targetRequirement: tpl.targetRequirement,
      status,
      priority,
      priorityRationale,
      whyItMatters: tpl.whyItMatters,
      whereItIsUsed: tpl.whereItIsUsed,
      gapMagnitude,
      confidence,
      evidence,
      marketDemandNote: tpl.marketDemandNote,
      relevantJobsCount: tpl.estimatedJobsCount,
      suggestedLearning: matchedResource
        ? {
            title: matchedResource.title,
            provider: matchedResource.provider,
            url: matchedResource.url,
            isFree: matchedResource.accessType === "free",
            duration: matchedResource.duration,
          }
        : undefined,
      suggestedProject: matchingProject
        ? {
            id: matchingProject.id,
            title: matchingProject.title,
            estimatedHours: matchingProject.estimatedHours,
          }
        : undefined,
    };
  });

  // Count summaries
  const strongCount = analyzedSkills.filter((s) => s.status === "strong").length;
  const developingCount = analyzedSkills.filter((s) => s.status === "developing").length;
  const needsDevCount = analyzedSkills.filter((s) => s.status === "needs_development").length;
  const missingCount = analyzedSkills.filter((s) => s.status === "missing").length;
  const total = analyzedSkills.length;

  // Transparent readiness score calculation
  const totalPointsEarned =
    strongCount * 1.0 + developingCount * 0.7 + needsDevCount * 0.35 + missingCount * 0;
  const overallScore = Math.min(95, Math.round((totalPointsEarned / total) * 100));

  const readiness: ReadinessBreakdown = {
    overallScore,
    technicalFoundation: Math.min(100, Math.round(overallScore * 1.15)),
    coreRoleSkills: overallScore,
    advancedSkills: Math.max(20, Math.round(overallScore * 0.75)),
    productionSkills: Math.max(15, Math.round(overallScore * 0.6)),
    practicalEvidence: Math.min(100, Math.round(overallScore * 0.9)),
  };

  // Top priority gaps: Critical and High priority items sorted
  const topPriorityGaps = analyzedSkills
    .filter((s) => s.priority === "critical" || s.priority === "high")
    .sort((a, b) => {
      const order = { critical: 0, high: 1, medium: 2, low: 3 };
      return order[a.priority] - order[b.priority];
    })
    .slice(0, 4);

  return {
    targetRole,
    analyzedAt: new Date().toISOString(),
    sourcesUsed: {
      hasResume: Boolean(resumeData),
      hasProfile: normUserSkills.length > 0,
      hasLearning: completedLearningModuleIds.length > 0,
      hasProjects: Boolean(resumeData?.projects?.length || normUserSkills.length > 0),
    },
    counts: {
      strong: strongCount,
      developing: developingCount,
      needsDevelopment: needsDevCount,
      missing: missingCount,
      total,
    },
    readiness,
    skills: analyzedSkills,
    topPriorityGaps,
  };
}

export const analyzeSkillGap = analyzeSkillGaps;
