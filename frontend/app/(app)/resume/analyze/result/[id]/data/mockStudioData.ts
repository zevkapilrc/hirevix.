// =======================================================================
// Hirevix. RESUME INTELLIGENCE STUDIO DATA MODEL
// Comprehensive intelligence data for Kapil Sharma (AI Engineer)
// Zero em-dashes anywhere in text, diffs, or code comments
// =======================================================================

export type StudioMode = "overview" | "review" | "ats" | "job-match" | "recruiter" | "versions";

export type RoleContext = "General Review" | "AI Engineer" | "Data Scientist" | "Software Engineer" | "Custom Job";

export interface StudioInsight {
  id: string;
  category: "content" | "ats" | "impact" | "keywords" | "formatting";
  sectionKey: "summary" | "experience" | "education" | "projects" | "skills" | "formatting";
  severity: "high" | "medium" | "low";
  title: string;
  subtitle: string;
  description: string;
  locationLabel: string;
  resumeLine: number;
  currentText: string;
  suggestedText: string;
  diff: {
    removed: string;
    added: string;
  };
  reason: string;
  potentialGain: number;
  dimensionGained: string;
  requiresVerification: boolean;
  status: "open" | "applied" | "rejected";
  evidenceText: string;
}

export interface SpectrumMetric {
  name: string;
  score: number; // 0 to 100
  positionPercent: number; // 0 to 100 for dot placement
  benchmark: string;
}

export const SPECTRUM_METRICS: SpectrumMetric[] = [
  { name: "ATS", score: 96, positionPercent: 96, benchmark: "96% parse confidence across enterprise ATS" },
  { name: "Content", score: 86, positionPercent: 86, benchmark: "Strong technical vocabulary and structure" },
  { name: "Impact", score: 69, positionPercent: 69, benchmark: "Needs quantified outcome metrics in experience" },
  { name: "Keywords", score: 78, positionPercent: 78, benchmark: "18 of 24 required competencies identified" },
  { name: "Readability", score: 92, positionPercent: 92, benchmark: "Clean visual rhythm and typographic balance" },
];

export const STUDIO_INSIGHTS: StudioInsight[] = [
  {
    id: "ins-1",
    category: "impact",
    sectionKey: "experience",
    severity: "high",
    title: "Show the result",
    subtitle: "Your first project bullet describes the implementation but not the outcome.",
    description: "Recruiters see the technical stack (collaborative filtering in Python), but cannot determine whether recommendation accuracy or user retention improved.",
    locationLabel: "Experience : Bullet 1",
    resumeLine: 14,
    currentText: "Developed an AI-based recommendation system.",
    suggestedText: "Developed an AI-based recommendation system using Python and collaborative filtering, improving recommendation relevance by [add verified metric]%.",
    diff: {
      removed: "Developed an AI-based recommendation system.",
      added: "Developed an AI-based recommendation system using Python and collaborative filtering, improving recommendation relevance by [add verified metric]%.",
    },
    reason: "Recruiters typically scan experience bullets for Action + Technology + Measurable Outcome. Your bullet currently provides the first two but omits the result.",
    potentialGain: 3,
    dimensionGained: "+3 Impact",
    requiresVerification: true,
    status: "open",
    evidenceText: "Worked on recommendation module at Nexus AI Labs",
  },
  {
    id: "ins-2",
    category: "content",
    sectionKey: "summary",
    severity: "medium",
    title: "Strengthen your summary",
    subtitle: "Your summary doesn't clearly communicate your target role and core engineering scope.",
    description: "Framing yourself as an academic student rather than a production-ready AI Engineer reduces recruiter inbound inquiries.",
    locationLabel: "Summary : Line 8",
    resumeLine: 8,
    currentText: "AI & Data Science Student passionate about machine learning and software development looking for entry level roles.",
    suggestedText: "AI & Data Science Engineer with hands-on experience developing machine learning pipelines, REST inference endpoints, and automated data workflows in Python and SQL.",
    diff: {
      removed: "AI & Data Science Student passionate about machine learning and software development looking for entry level roles.",
      added: "AI & Data Science Engineer with hands-on experience developing machine learning pipelines, REST inference endpoints, and automated data workflows in Python and SQL.",
    },
    reason: "A headline that explicitly states your engineering identity anchors the recruiter's mental model within the first 3 seconds of review.",
    potentialGain: 2,
    dimensionGained: "+2 Content",
    requiresVerification: false,
    status: "open",
    evidenceText: "NIT academic background and Nexus AI Labs internship",
  },
  {
    id: "ins-3",
    category: "keywords",
    sectionKey: "skills",
    severity: "high",
    title: "Improve keyword alignment",
    subtitle: "Docker appears in the target role benchmark but isn't detected in your skills.",
    description: "Target AI Engineer positions list containerization in 84% of job postings. If you have built Docker images for model deployment, include it explicitly.",
    locationLabel: "Skills : Tools & DevOps",
    resumeLine: 36,
    currentText: "Tools & DevOps: Git, Linux, Jupyter, MLflow",
    suggestedText: "Tools & DevOps: Docker, Git, Linux, Jupyter, MLflow",
    diff: {
      removed: "Tools & DevOps: Git, Linux, Jupyter, MLflow",
      added: "Tools & DevOps: Docker, Git, Linux, Jupyter, MLflow",
    },
    reason: "Automated search algorithms filter candidate pools using exact keyword tokens. Missing 'Docker' drops your ranking in semantic candidate filtering.",
    potentialGain: 2,
    dimensionGained: "+2 Keywords",
    requiresVerification: true,
    status: "open",
    evidenceText: "Inference container referenced in Churn Prediction project",
  },
  {
    id: "ins-4",
    category: "impact",
    sectionKey: "experience",
    severity: "high",
    title: "Quantify pipeline ingestion volume",
    subtitle: "Pipeline description lacks data scale and operational latency baselines.",
    description: "Stating data ingestion without mentioning volume (records per day or gigabytes processed) sounds like a student exercise rather than enterprise infrastructure.",
    locationLabel: "Experience : Bullet 2",
    resumeLine: 16,
    currentText: "Built automated data ingestion pipelines for machine learning models.",
    suggestedText: "Architected automated data ingestion pipelines in Python and SQL processing [add records/day], cutting training batch preparation time by [add verified %].",
    diff: {
      removed: "Built automated data ingestion pipelines for machine learning models.",
      added: "Architected automated data ingestion pipelines in Python and SQL processing [add records/day], cutting training batch preparation time by [add verified %].",
    },
    reason: "Enterprise hiring managers assess technical autonomy through volume, scale, and operational efficiency gains.",
    potentialGain: 2,
    dimensionGained: "+2 Impact",
    requiresVerification: true,
    status: "open",
    evidenceText: "ETL pipeline for Nexus AI customer analytics",
  },
  {
    id: "ins-5",
    category: "formatting",
    sectionKey: "formatting",
    severity: "medium",
    title: "Standardize project date formats",
    subtitle: "Date format in Projects differs from Experience notation.",
    description: "Projects section lists '2022-2023' while Experience uses 'Jun 2023 - Present'. This discrepancy can trigger parser timeline ambiguities.",
    locationLabel: "Projects : Line 29",
    resumeLine: 29,
    currentText: "2022-2023",
    suggestedText: "Sep 2022 - May 2023",
    diff: {
      removed: "2022-2023",
      added: "Sep 2022 - May 2023",
    },
    reason: "Standardizing on Month Year format across all sections prevents algorithmic tenure calculation flags in Taleo and Greenhouse.",
    potentialGain: 1,
    dimensionGained: "+1 Formatting",
    requiresVerification: false,
    status: "open",
    evidenceText: "Academic project timeline at NIT",
  },
];

export const PROFILE_UNDERSTANDING = {
  targetRole: "AI Engineer",
  experienceLevel: "Student / Entry Level (1 year practical exposure)",
  primarySkills: ["Python", "SQL", "Machine Learning", "PyTorch", "Scikit-Learn", "REST APIs"],
  careerDirection: "AI / ML Engineering & Intelligent Systems",
  strongEvidence: [
    "Published semantic search engine with vector embeddings and Pinecone",
    "Customer churn prediction model evaluated with 0.89 AUC benchmark",
    "Recognized academic credentials: B.Tech in CS & AI from NIT with 8.7 CGPA",
    "Corporate engineering internship tenure at Nexus AI Labs",
  ],
  needsStrongerEvidence: [
    "Production containerization and deployment pipelines",
    "Cloud infrastructure architecture (AWS or GCP services)",
    "Quantified business metrics showing latency reductions or user throughput",
  ],
};

export const RESUME_STORY = {
  currentStory: "AI & DS student with academic and project exposure.",
  strongerStory: "Emerging AI Engineer building practical machine-learning and GenAI solutions with validated production pipelines.",
  evidenceFound: [
    "Hands-on Python and PyTorch model development",
    "Vector embedding retrieval across 100K academic abstracts",
    "Internship experience with automated ingestion pipelines",
    "Direct inference serving via REST APIs",
  ],
};

export const ATS_INTERPRETATION_DATA = {
  confidence: 96,
  summary: "Hirevix. can correctly identify all primary sections, chronology, and technical skills in this resume.",
  blocks: [
    { label: "NAME", parsedText: "KAPIL SHARMA", status: "success" as const, note: "Correctly parsed from top typographic header" },
    { label: "ROLE", parsedText: "AI & Data Science Student", status: "success" as const, note: "Extracted from subtitle" },
    { label: "SUMMARY", parsedText: "AI & Data Science Student passionate about machine learning...", status: "success" as const, note: "Correctly extracted paragraph" },
    { label: "EXPERIENCE", parsedText: "ROLE: Machine Learning Engineer Intern\nCOMPANY: Nexus AI Labs (Jun 2023 - Present)\nBULLETS: 3 parsed cleanly", status: "success" as const, note: "Corporate tenure parsed accurately" },
    { label: "EDUCATION", parsedText: "DEGREE: B.Tech in Computer Science & Artificial Intelligence\nINSTITUTION: National Institute of Technology (2019 - 2023)", status: "warning" as const, note: "Date separator and degree hierarchy slightly ambiguous in older parser rules" },
    { label: "SKILLS", parsedText: "Python, SQL, JavaScript, C++, Git, Linux, Jupyter, MLflow, Flask, PyTorch, Scikit-Learn, Pandas, NumPy, PostgreSQL, Redis", status: "success" as const, note: "All 15 tokens mapped to skills ontology" },
  ],
};

export const JOB_MATCH_STUDIO_DATA = {
  overallMatch: 87,
  explanation: "87% based on skills, experience, keywords and role alignment against AI Engineer benchmark.",
  strongAlignment: [
    { skill: "Python", status: "verified" as const, proof: "Found across Skills, Experience, and both Project entries" },
    { skill: "SQL", status: "verified" as const, proof: "Found in Data Ingestion pipeline bullet and Skills" },
    { skill: "Machine Learning", status: "verified" as const, proof: "Demonstrated through Churn Prediction and Recommender systems" },
    { skill: "REST APIs", status: "verified" as const, proof: "Containerized inference REST service in Project 2" },
  ],
  opportunities: [
    { skill: "Docker", status: "not-detected" as const, note: "Not detected in Skills or Experience bullets", actionText: "Add to Skills if you have built containers" },
    { skill: "AWS", status: "not-detected" as const, note: "Not detected in cloud services", actionText: "Specify S3 or EC2 if used for model training" },
    { skill: "FastAPI", status: "not-demonstrated" as const, note: "Mentioned indirectly as REST API without framework", actionText: "State FastAPI explicitly if used for endpoints" },
  ],
  rolePriorities: [
    { priority: "1. Python", evidenceLevel: "Strong", note: "Core language used across all projects" },
    { priority: "2. Machine Learning", evidenceLevel: "Strong", note: "Regression, classification, and embeddings proven" },
    { priority: "3. API development", evidenceLevel: "Moderate", note: "Endpoints built but framework details sparse" },
    { priority: "4. Cloud", evidenceLevel: "Weak", note: "No specific hyperscaler vendor (AWS/GCP) cited" },
    { priority: "5. Deployment", evidenceLevel: "Not demonstrated", note: "CI/CD or production orchestration missing" },
  ],
  positioning: {
    current: "AI & Data Science Student",
    recommendation: "Aspiring AI Engineer | Machine Learning | GenAI | Python",
    justification: "Supported by proven vector search, embeddings, and corporate internship work.",
  },
};

export const RECRUITER_STUDIO_DATA = {
  standoutPoints: [
    "Technical profile: Python, PyTorch, and SQL skills immediately apparent",
    "Relevant projects: Semantic Search with Pinecone demonstrates modern GenAI exposure",
    "Clear education: Recognized B.Tech in CS & AI from NIT provides strong credentials",
  ],
  unclearPoints: [
    "Professional positioning: Candidate currently labels self as 'Student' rather than 'Engineer'",
    "Impact of experience: Nexus AI Labs bullets describe tasks without measurable outcomes",
  ],
  recruiterTakeaway: "Technically capable AI candidate with strong project exposure, but professional impact and operational scale could be communicated more clearly.",
};

export const RESUME_EVOLUTION_TIMELINE = [
  { version: "v1", score: 68, date: "Sep 28, 2026", note: "Initial upload: generic bullets, unformatted dates" },
  { version: "v2", score: 74, date: "Oct 1, 2026", note: "Added semantic search project and skills taxonomy" },
  { version: "v3", score: 81, date: "Oct 3, 2026", note: "Normalized typography, resolved passive wording" },
  { version: "v4", score: 84, date: "Current Studio Session", note: "Active document: 5 precision opportunities identified" },
];

export const VERSION_COMPARISON_DELTAS = [
  { metric: "Impact", previous: 69, current: 81, delta: "+12 pts" },
  { metric: "Keywords", previous: 14, current: 19, delta: "+5 terms" },
  { metric: "ATS Parsing", previous: 88, current: 95, delta: "+7 pts" },
  { metric: "Overall Score", previous: 74, current: 84, delta: "+10 pts" },
];

export const SCORE_SIMULATION_STEPS = [
  { id: "sim-1", action: "Improve 3 experience bullets with outcome metrics", gain: 4 },
  { id: "sim-2", action: "Strengthen summary headline for AI Engineer", gain: 2 },
  { id: "sim-3", action: "Add verified technical skills (Docker, FastAPI)", gain: 1 },
];
