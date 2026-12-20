// =======================================================================
// Hirevix. EDITORIAL AUDIT DATA MODEL
// Precision document-linked analysis for Kapil's AI & Data Science Resume
// Zero em-dashes anywhere in text or comments
// =======================================================================

export type SectionKey = 
  | "summary" 
  | "experience" 
  | "education" 
  | "projects" 
  | "achievements" 
  | "formatting" 
  | "ats-parsing" 
  | "keywords" 
  | "skills" 
  | "job-match";

export type CategoryGroupId = "content" | "ats" | "impact" | "skills" | "job-match";

export interface ReviewNavItem {
  id: string;
  name: string;
  sectionKey: SectionKey;
  groupId: CategoryGroupId;
  issueCount: number;
}

export interface IssueItem {
  id: string;
  sectionKey: SectionKey;
  groupId: CategoryGroupId;
  title: string;
  severity: "high" | "medium" | "low";
  pointsGain: number;
  categoryImpact: string; // e.g. "Impact +3"
  currentQuote: string;
  resumeLine: number;
  whyItMatters: string;
  betterDirection: string; // e.g. "Action -> Technology -> Result"
  suggestedText: string;
  diff: {
    removed: string;
    added: string;
  };
  cautionNote: string;
  status: "open" | "applied" | "ignored";
  isPro?: boolean;
}

export interface DimensionHealth {
  name: string;
  score: number;
  filledBars: number; // out of 10
}

export const INITIAL_DIMENSIONS: DimensionHealth[] = [
  { name: "Content", score: 86, filledBars: 8 },
  { name: "ATS", score: 91, filledBars: 9 },
  { name: "Impact", score: 74, filledBars: 7 },
  { name: "Keywords", score: 68, filledBars: 6 },
  { name: "Readability", score: 84, filledBars: 8 },
];

export const REVIEW_NAV_GROUPS = [
  {
    groupId: "content" as CategoryGroupId,
    title: "Content",
    items: [
      { id: "nav-summary", name: "Summary", sectionKey: "summary" as SectionKey, groupId: "content" as CategoryGroupId, issueCount: 0 },
      { id: "nav-exp", name: "Experience", sectionKey: "experience" as SectionKey, groupId: "content" as CategoryGroupId, issueCount: 3 },
      { id: "nav-edu", name: "Education", sectionKey: "education" as SectionKey, groupId: "content" as CategoryGroupId, issueCount: 0 },
      { id: "nav-proj", name: "Projects", sectionKey: "projects" as SectionKey, groupId: "content" as CategoryGroupId, issueCount: 1 },
      { id: "nav-achieve", name: "Achievements", sectionKey: "achievements" as SectionKey, groupId: "content" as CategoryGroupId, issueCount: 0 },
    ],
  },
  {
    groupId: "ats" as CategoryGroupId,
    title: "ATS",
    items: [
      { id: "nav-struct", name: "Structure", sectionKey: "ats-parsing" as SectionKey, groupId: "ats" as CategoryGroupId, issueCount: 0 },
      { id: "nav-parsing", name: "Parsing", sectionKey: "ats-parsing" as SectionKey, groupId: "ats" as CategoryGroupId, issueCount: 0 },
      { id: "nav-format", name: "Formatting", sectionKey: "formatting" as SectionKey, groupId: "ats" as CategoryGroupId, issueCount: 1 },
      { id: "nav-kw", name: "Keywords", sectionKey: "keywords" as SectionKey, groupId: "ats" as CategoryGroupId, issueCount: 6 },
    ],
  },
  {
    groupId: "impact" as CategoryGroupId,
    title: "Impact",
    items: [
      { id: "nav-verbs", name: "Action verbs", sectionKey: "experience" as SectionKey, groupId: "impact" as CategoryGroupId, issueCount: 1 },
      { id: "nav-metrics", name: "Metrics", sectionKey: "experience" as SectionKey, groupId: "impact" as CategoryGroupId, issueCount: 2 },
      { id: "nav-clarity", name: "Clarity", sectionKey: "projects" as SectionKey, groupId: "impact" as CategoryGroupId, issueCount: 0 },
    ],
  },
  {
    groupId: "skills" as CategoryGroupId,
    title: "Skills",
    items: [
      { id: "nav-tech-skills", name: "Technical skills", sectionKey: "skills" as SectionKey, groupId: "skills" as CategoryGroupId, issueCount: 0 },
      { id: "nav-soft-skills", name: "Soft skills", sectionKey: "skills" as SectionKey, groupId: "skills" as CategoryGroupId, issueCount: 0 },
      { id: "nav-miss-skills", name: "Missing skills", sectionKey: "skills" as SectionKey, groupId: "skills" as CategoryGroupId, issueCount: 3 },
    ],
  },
  {
    groupId: "job-match" as CategoryGroupId,
    title: "Job Match",
    items: [
      { id: "nav-jd", name: "Target Role Match", sectionKey: "job-match" as SectionKey, groupId: "job-match" as CategoryGroupId, issueCount: 3 },
    ],
  },
];

export const INITIAL_ISSUES: IssueItem[] = [
  {
    id: "iss-1",
    sectionKey: "experience",
    groupId: "content",
    title: "Weak achievement statement",
    severity: "high",
    pointsGain: 3,
    categoryImpact: "+3 Impact",
    currentQuote: "Developed an AI-based recommendation system.",
    resumeLine: 14,
    whyItMatters: "Recruiters see the responsibility, but not the measurable outcome.",
    betterDirection: "Action -> Technology -> Result",
    suggestedText: "Developed an AI-based recommendation system using Python and collaborative filtering, improving recommendation relevance by [add verified metric]%.",
    diff: {
      removed: "Developed an AI-based recommendation system.",
      added: "Developed an AI-based recommendation system using Python and collaborative filtering, improving recommendation relevance by [add verified metric]%.",
    },
    cautionNote: "Do not add a metric unless you can verify it.",
    status: "open",
    isPro: false,
  },
  {
    id: "iss-2",
    sectionKey: "experience",
    groupId: "impact",
    title: "Missing measurable outcome",
    severity: "high",
    pointsGain: 3,
    categoryImpact: "+3 Impact",
    currentQuote: "Built automated data ingestion pipelines for machine learning models.",
    resumeLine: 16,
    whyItMatters: "Data pipelines without throughput or latency specifications appear purely administrative rather than production-grade engineering.",
    betterDirection: "Action -> Volume/Throughput -> Operational Impact",
    suggestedText: "Architected automated data ingestion pipelines in Python and SQL processing [add records/day], cutting training batch preparation time by [add verified %].",
    diff: {
      removed: "Built automated data ingestion pipelines for machine learning models.",
      added: "Architected automated data ingestion pipelines in Python and SQL processing [add records/day], cutting training batch preparation time by [add verified %].",
    },
    cautionNote: "Do not add a metric unless you can verify it.",
    status: "open",
    isPro: false,
  },
  {
    id: "iss-3",
    sectionKey: "experience",
    groupId: "content",
    title: "Passive wording in deployment statement",
    severity: "medium",
    pointsGain: 2,
    categoryImpact: "+2 Impact",
    currentQuote: "Assisted the engineering team in model testing and evaluation.",
    resumeLine: 18,
    whyItMatters: "Words like 'assisted' dilute technical ownership. State the precise benchmarking frameworks you executed.",
    betterDirection: "Action Verb -> Validation Framework -> Outcome",
    suggestedText: "Led cross-validation testing across 14 regression models using Scikit-Learn, establishing baseline latency standards before production release.",
    diff: {
      removed: "Assisted the engineering team in model testing and evaluation.",
      added: "Led cross-validation testing across 14 regression models using Scikit-Learn, establishing baseline latency standards before production release.",
    },
    cautionNote: "Ensure benchmark counts reflect your actual test suite.",
    status: "open",
    isPro: false,
  },
  {
    id: "iss-4",
    sectionKey: "formatting",
    groupId: "ats",
    title: "Inconsistent employment date normalization",
    severity: "medium",
    pointsGain: 1,
    categoryImpact: "+1 ATS",
    currentQuote: "2022-2023 in Projects versus Jun 2023 - Present in Experience",
    resumeLine: 29,
    whyItMatters: "Enterprise parsers calculate tenure incorrectly when month-year formats vary between sections.",
    betterDirection: "Normalize all dates to standard MMM YYYY notation",
    suggestedText: "Sep 2022 - May 2023",
    diff: {
      removed: "2022-2023",
      added: "Sep 2022 - May 2023",
    },
    cautionNote: "Verify that project dates align with academic semesters.",
    status: "open",
    isPro: false,
  },
  {
    id: "iss-5",
    sectionKey: "keywords",
    groupId: "skills",
    title: "Missing high-value cloud keyword: Docker",
    severity: "high",
    pointsGain: 2,
    categoryImpact: "+2 Keywords",
    currentQuote: "Mentioned nowhere in Skills or Experience bullets",
    resumeLine: 36,
    whyItMatters: "Target AI Engineer postings specify Docker containerization in 84% of job descriptions.",
    betterDirection: "Add to Skills only if you have built or deployed containers",
    suggestedText: "Tools & DevOps: Docker, Git, Linux, Jupyter, MLflow",
    diff: {
      removed: "Tools & DevOps: Git, Linux, Jupyter, MLflow",
      added: "Tools & DevOps: Docker, Git, Linux, Jupyter, MLflow",
    },
    cautionNote: "Do not add Docker unless you have hands-on container experience.",
    status: "open",
    isPro: true,
  },
  {
    id: "iss-6",
    sectionKey: "keywords",
    groupId: "skills",
    title: "Missing production framework: FastAPI",
    severity: "medium",
    pointsGain: 2,
    categoryImpact: "+2 Keywords",
    currentQuote: "Mentioned indirectly as 'REST API creation' without naming framework",
    resumeLine: 38,
    whyItMatters: "FastAPI is the modern benchmark framework for serving ML model endpoints with low latency.",
    betterDirection: "Explicitly specify FastAPI if used to serve models",
    suggestedText: "Frameworks: FastAPI, Flask, PyTorch, Scikit-Learn, Pandas, NumPy",
    diff: {
      removed: "Frameworks: Flask, PyTorch, Scikit-Learn, Pandas, NumPy",
      added: "Frameworks: FastAPI, Flask, PyTorch, Scikit-Learn, Pandas, NumPy",
    },
    cautionNote: "Only add if you have built inference APIs with FastAPI.",
    status: "open",
    isPro: true,
  },
  {
    id: "iss-7",
    sectionKey: "keywords",
    groupId: "skills",
    title: "Cloud infrastructure keyword omitted: AWS",
    severity: "high",
    pointsGain: 2,
    categoryImpact: "+2 Keywords",
    currentQuote: "No cloud infrastructure vendor detected in skills",
    resumeLine: 36,
    whyItMatters: "AWS (S3, EC2, SageMaker) is listed as an essential requirement in target postings.",
    betterDirection: "Specify AWS services utilized in projects or training",
    suggestedText: "Cloud & Storage: AWS (S3, EC2), PostgreSQL, Redis",
    diff: {
      removed: "Storage: PostgreSQL, Redis",
      added: "Cloud & Storage: AWS (S3, EC2), PostgreSQL, Redis",
    },
    cautionNote: "Only list services you have configured yourself.",
    status: "open",
    isPro: true,
  },
];

export const WHATS_ALREADY_GOOD = [
  "Clear technical skill taxonomy organized by language, framework, and tools",
  "Strong project descriptions demonstrating end-to-end model building",
  "ATS-readable single-column hierarchical document structure",
  "Consistent font sizing and standard section margin rhythm",
  "Good education hierarchy with recognized degree and verified institution",
];

export const RESUME_DOCUMENT = {
  name: "Kapil Sharma",
  title: "AI & Data Science Engineer",
  contact: "Bengaluru, India | kapil.sharma@email.com | +91 98765 43210 | linkedin.com/in/kapilsharma | github.com/kapilsharma",
  summary: "AI & Data Science Engineer with practical experience designing machine learning pipelines, REST endpoints, and automated data workflows in Python and SQL. Passionate about productionizing predictive models and optimizing inference latency.",
  sections: [
    {
      id: "sec-exp",
      title: "Work Experience",
      lineStart: 12,
      entries: [
        {
          role: "Machine Learning Engineer Intern",
          company: "Nexus AI Labs",
          location: "Bengaluru, India",
          period: "Jun 2023 - Present",
          bullets: [
            { id: "b-1", line: 14, text: "Developed an AI-based recommendation system.", issueId: "iss-1" },
            { id: "b-2", line: 16, text: "Built automated data ingestion pipelines for machine learning models.", issueId: "iss-2" },
            { id: "b-3", line: 18, text: "Assisted the engineering team in model testing and evaluation.", issueId: "iss-3" },
          ],
        },
      ],
    },
    {
      id: "sec-edu",
      title: "Education",
      lineStart: 22,
      entries: [
        {
          degree: "B.Tech in Computer Science & Artificial Intelligence",
          institution: "National Institute of Technology",
          period: "2019 - 2023",
          gpa: "CGPA: 8.7 / 10.0",
        },
      ],
    },
    {
      id: "sec-proj",
      title: "Projects",
      lineStart: 26,
      entries: [
        {
          name: "Real-Time Semantic Search Engine",
          period: "2022-2023",
          line: 29,
          issueId: "iss-4",
          desc: "Engineered vector embedding search across 100K academic abstracts using sentence transformers and Pinecone.",
        },
        {
          name: "Customer Churn Prediction Service",
          period: "Jan 2023 - Apr 2023",
          line: 32,
          desc: "Trained gradient boosted trees achieving 0.89 AUC, exposed as a containerized REST inference service.",
        },
      ],
    },
    {
      id: "sec-skills",
      title: "Skills",
      lineStart: 35,
      entries: [
        { label: "Languages", line: 35, text: "Python, SQL, JavaScript, C++" },
        { label: "Tools & DevOps", line: 36, text: "Git, Linux, Jupyter, MLflow", issueId: "iss-5" },
        { label: "Frameworks", line: 38, text: "Flask, PyTorch, Scikit-Learn, Pandas, NumPy", issueId: "iss-6" },
        { label: "Storage", line: 40, text: "PostgreSQL, Redis", issueId: "iss-7" },
      ],
    },
  ],
};

export const ATS_PARSED_VIEW = {
  confidence: 94,
  sections: [
    { name: "Header & Identity", status: "success" as const, text: "KAPIL SHARMA\nAI & DATA SCIENCE ENGINEER\nBengaluru, India | kapil.sharma@email.com | +91 98765 43210" },
    { name: "Professional Summary", status: "success" as const, text: "AI & Data Science Engineer with practical experience designing machine learning pipelines..." },
    { name: "Work Experience", status: "success" as const, text: "ROLE: Machine Learning Engineer Intern\nCOMPANY: Nexus AI Labs (Jun 2023 - Present)\nBULLETS: 3 parsed cleanly" },
    { name: "Education", status: "success" as const, text: "DEGREE: B.Tech Computer Science & AI\nINSTITUTION: National Institute of Technology (2019 - 2023)" },
    { name: "Projects", status: "partial" as const, text: "Real-Time Semantic Search Engine (Date format non-standard, normalized)\nCustomer Churn Prediction Service" },
    { name: "Skills Taxonomy", status: "success" as const, text: "Python, SQL, JavaScript, Flask, PyTorch, Scikit-Learn, Pandas, NumPy, PostgreSQL, Redis" },
  ],
};

export const JOB_MATCH_DATA = {
  matchPercentage: 87,
  targetTitle: "AI Engineer",
  targetCompany: "Enterprise AI Benchmark",
  hasUserJD: true,
  strongMatches: [
    { skill: "Python", status: "found" as const, note: "Found in Skills, Experience, and Projects" },
    { skill: "SQL", status: "found" as const, note: "Found in Skills and Experience" },
    { skill: "Machine Learning", status: "found" as const, note: "Demonstrated across Work Experience" },
    { skill: "REST APIs", status: "found" as const, note: "Identified in Project inference services" },
    { skill: "PyTorch & Scikit-Learn", status: "found" as const, note: "Found in Frameworks line" },
  ],
  missingMatches: [
    { skill: "Docker", status: "missing" as const, note: "Mentioned nowhere in resume", canAdd: true },
    { skill: "AWS (S3, EC2)", status: "missing" as const, note: "Mentioned nowhere in resume", canAdd: true },
    { skill: "FastAPI", status: "weak" as const, note: "Mentioned indirectly as REST API creation", canAdd: true },
  ],
  coverage: {
    matched: 18,
    total: 24,
  },
};

export const RECRUITER_VIEW_DATA = {
  firstImpression: {
    strong: [
      { text: "Clear headline: AI & Data Science Engineer visible in primary scan line", verified: true },
      { text: "Strong project section showing modern vector embeddings and Pinecone", verified: true },
      { text: "Reputable corporate internship at Nexus AI Labs recognized immediately", verified: true },
    ],
    weak: [
      { text: "Experience impact is unclear: bullets describe duties rather than verified outcomes", verified: false },
      { text: "Skills are slightly buried: cloud infrastructure and container tools missing", verified: false },
    ],
  },
  attentionZones: [
    { zone: "Header & Title", duration: "1.2s", priority: 1, note: "Target title and contact links verified" },
    { zone: "Nexus AI Labs Role", duration: "2.4s", priority: 2, note: "Scanned for quantified model improvements" },
    { zone: "Skills & Frameworks", duration: "1.4s", priority: 3, note: "Python and PyTorch recognized; AWS looked for but missing" },
    { zone: "NIT Education", duration: "0.8s", priority: 4, note: "CS & AI degree satisfies qualification benchmark" },
    { zone: "Projects", duration: "0.6s", priority: 5, note: "Semantic search project noted" },
  ],
};

export const VERSION_COMPARISON_DATA = {
  prevVersion: "v2",
  currVersion: "v3",
  deltas: [
    { dimension: "Impact", from: 68, to: 81, label: "+13 points" },
    { dimension: "ATS", from: 87, to: 93, label: "+6 points" },
    { dimension: "Keywords", from: 12, to: 18, label: "+6 terms" },
    { dimension: "Overall Score", from: 74, to: 82, label: "+8 points" },
  ],
  notableChanges: [
    "Replaced passive duty statements with active engineering verbs",
    "Added measurable latency outcomes to data ingestion bullet",
    "Normalized project dates to standard month-year format",
  ],
};
