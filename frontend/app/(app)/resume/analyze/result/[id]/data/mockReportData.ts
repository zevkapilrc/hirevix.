// =======================================================================
// Hirevix. RESUME INTELLIGENCE REPORT DATA MODEL
// Complete single-page editorial report data for Kapil Sharma (AI Engineer)
// Zero em-dashes anywhere in text, diffs, or code comments
// =======================================================================

export interface HealthDimension {
  id: string;
  name: string;
  score: number;
  benchmark: string;
  description: string;
}

export interface ContentCheckItem {
  id: string;
  title: string;
  scoreDisplay: string;
  status: "success" | "warning" | "neutral";
  statusText: string;
  whatWeFound: string;
  whyItMatters: string;
  evidence: {
    location: string;
    text: string;
  };
  recommendation: string;
  potentialGain: number;
  fixAvailable: boolean;
  fixData?: {
    currentText: string;
    suggestedText: string;
    diffRemoved: string;
    diffAdded: string;
    caution: string;
  };
}

export interface ActionPlanItem {
  id: string;
  rank: string;
  title: string;
  currentSummary: string;
  potentialPoints: number;
  actionLabel: string;
  location: string;
  currentText: string;
  suggestedText: string;
  diffRemoved: string;
  diffAdded: string;
  caution: string;
  status: "open" | "applied" | "rejected";
}

export const REPORT_OVERVIEW_DATA = {
  candidateName: "Kapil Sharma",
  fileName: "Kapil_Resume.pdf",
  analyzedDate: "Oct 4, 2026",
  targetRole: "AI Engineer",
  overallScore: 87,
  scoreDelta: "+8 vs previous version",
  verdictTitle: "Strong Resume",
  verdictAssessment:
    "Your resume has a strong technical foundation and good ATS readability. The biggest opportunity is demonstrating measurable impact and strengthening evidence for several technical skills.",
  highImpactCount: 3,
  potentialTargetScore: 98,
};

export const RESUME_HEALTH_DIMENSIONS: HealthDimension[] = [
  {
    id: "dim-ats",
    name: "ATS Readability",
    score: 94,
    benchmark: "Top 8% of parsed resumes",
    description: "Evaluates text extraction reliability, section labeling, and parsing risk across major applicant tracking systems.",
  },
  {
    id: "dim-content",
    name: "Content Strength",
    score: 88,
    benchmark: "Above average technical density",
    description: "Measures vocabulary specificity, active phrasing, bullet hierarchy, and absence of generic filler words.",
  },
  {
    id: "dim-impact",
    name: "Impact",
    score: 79,
    benchmark: "Needs outcome quantification",
    description: "Assesses whether bullets demonstrate measurable outcomes, latency reductions, or verified project scale.",
  },
  {
    id: "dim-keywords",
    name: "Keyword Alignment",
    score: 84,
    benchmark: "18 of 24 target skills found",
    description: "Measures coverage against standard AI Engineer job benchmarks including core languages, ML libraries, and tooling.",
  },
  {
    id: "dim-recruiter",
    name: "Recruiter Appeal",
    score: 86,
    benchmark: "Fast 6-second scan validated",
    description: "Evaluates initial scan clarity, headline positioning, company brand recognition, and credential hierarchy.",
  },
];

export const TOP_OPPORTUNITY_DATA = {
  title: "Make your experience more outcome-driven.",
  foundSummary: "Hirevix. found 3 bullets that explain responsibilities without demonstrating measurable results.",
  potentialGain: 6,
  whyItMatters:
    "Recruiters scan experience bullets to evaluate your technical autonomy. Proving outcomes rather than daily duties increases interview invitation rates by up to 40%.",
};

export const CONTENT_SECTION_CHECKS: ContentCheckItem[] = [
  {
    id: "chk-parse-rate",
    title: "ATS Parse Rate",
    scoreDisplay: "94%",
    status: "success",
    statusText: "✓ High Readability",
    whatWeFound: "94% of your resume content can be reliably extracted and interpreted without encoding artifacts.",
    whyItMatters: "If an enterprise parser drops sections or conflates lines, candidates are filtered out before recruiter review.",
    evidence: {
      location: "Whole Document : PDF Stream",
      text: "Name, Contact, Summary, Experience, Education, and Skills extracted cleanly.",
    },
    recommendation: "Maintain single-column flow. One minor multi-column project region can be simplified for 100% reliability.",
    potentialGain: 1,
    fixAvailable: false,
  },
  {
    id: "chk-quantify-impact",
    title: "Quantify Impact",
    scoreDisplay: "7 / 10",
    status: "warning",
    statusText: "⚠ Good progress",
    whatWeFound: "Most of your bullets include useful outcomes, but 3 bullets describe responsibilities without measurable results (12 / 15 bullets contain impact evidence).",
    whyItMatters: "Recruiters can see what you built, but not the result it produced or the technical throughput achieved.",
    evidence: {
      location: "Experience : Nexus AI Labs : Bullet 1",
      text: "Developed an AI recommendation system.",
    },
    recommendation: "Structure bullets with Action + Technology + Measurable Outcome.",
    potentialGain: 3,
    fixAvailable: true,
    fixData: {
      currentText: "Developed an AI recommendation system.",
      suggestedText: "Developed an AI recommendation system using Python and collaborative filtering, improving recommendation relevance by [add verified metric]%.",
      diffRemoved: "Developed an AI recommendation system.",
      diffAdded: "Developed an AI recommendation system using Python and collaborative filtering, improving recommendation relevance by [add verified metric]%.",
      caution: "Only add a metric if you can verify it from your actual test data or production logs.",
    },
  },
  {
    id: "chk-repetition",
    title: "Repetition",
    scoreDisplay: "Good",
    status: "success",
    statusText: "✓ Good job",
    whatWeFound: "No excessive repeated wording was detected across experience bullets.",
    whyItMatters: "Overusing identical action verbs makes technical contributions read as routine rather than specialized.",
    evidence: {
      location: "Verb Distribution",
      text: "Normal distribution: 'developed' (5 times across 3 projects), 'managed' (4 times).",
    },
    recommendation: "Maintain diverse active verbs such as 'Architected', 'Engineered', 'Optimized', and 'Validated'.",
    potentialGain: 0,
    fixAvailable: false,
  },
  {
    id: "chk-spelling-grammar",
    title: "Spelling & Grammar",
    scoreDisplay: "Good",
    status: "success",
    statusText: "✓ 0 critical, 1 minor",
    whatWeFound: "Document is grammatically clean with 0 critical defects and 1 minor phrasing opportunity.",
    whyItMatters: "Spelling defects in technical resumes reflect poorly on attention to detail and code quality.",
    evidence: {
      location: "Projects : Semantic Search : Line 30",
      text: "Developed machine learning model which vectorizes text.",
    },
    recommendation: "Use restrictive clause 'that' for direct technical definitions.",
    potentialGain: 1,
    fixAvailable: true,
    fixData: {
      currentText: "Developed machine learning model which vectorizes text.",
      suggestedText: "Developed a machine learning model that vectorizes text.",
      diffRemoved: "Developed machine learning model which vectorizes text.",
      diffAdded: "Developed a machine learning model that vectorizes text.",
      caution: "Minor stylistic improvement for grammatical precision.",
    },
  },
  {
    id: "chk-bullet-consistency",
    title: "Bullet Consistency",
    scoreDisplay: "91%",
    status: "success",
    statusText: "✓ Consistent",
    whatWeFound: "14 of 16 bullets follow a consistent grammatical structure, past tense framing, and terminal punctuation.",
    whyItMatters: "Typographic and structural uniformity signals rigorous engineering discipline.",
    evidence: {
      location: "Work Experience & Projects",
      text: "Standard past-tense action verbs used consistently; punctuation aligns across lines.",
    },
    recommendation: "Ensure the two remaining project sub-bullets end with standard periods.",
    potentialGain: 1,
    fixAvailable: false,
  },
];

export const CONTENT_STRENGTH_METRICS = [
  { label: "Action Verb Strength", value: "86%", rating: "Strong" },
  { label: "Specificity", value: "82%", rating: "Good" },
  { label: "Evidence Density", value: "79%", rating: "Good" },
  { label: "Achievement vs Responsibility Ratio", value: "68%", rating: "Moderate" },
  { label: "Generic Wording", value: "Low", rating: "Optimal" },
  { label: "AI-like / Vague Language", value: "Low", rating: "Optimal" },
];

export const SECTIONS_DATA = {
  overallScore: 91,
  essentialSections: [
    { name: "Contact", present: true, status: "Verified" },
    { name: "Summary", present: true, status: "Verified" },
    { name: "Experience", present: true, status: "Verified" },
    { name: "Projects", present: true, status: "Verified" },
    { name: "Education", present: true, status: "Verified" },
    { name: "Skills", present: true, status: "Verified" },
  ],
  contactDetails: [
    { label: "Name", status: "detected", value: "Kapil Sharma" },
    { label: "Email", status: "detected", value: "kapil.sharma@email.com (Professional format)" },
    { label: "Phone", status: "detected", value: "+91 98765 43210" },
    { label: "Location", status: "detected", value: "Bengaluru, India" },
    { label: "LinkedIn", status: "detected", value: "linkedin.com/in/kapilsharma" },
    { label: "GitHub", status: "detected", value: "github.com/kapilsharma" },
    { label: "Portfolio", status: "optional", value: "Not required for early career" },
  ],
  recommendedSequence: [
    { step: 1, section: "Header & Contact" },
    { step: 2, section: "Professional Summary" },
    { step: 3, section: "Technical Skills" },
    { step: 4, section: "Work Experience" },
    { step: 5, section: "Technical Projects" },
    { step: 6, section: "Education" },
  ],
  completenessNotes: [
    "Contact information is complete with active GitHub and LinkedIn endpoints.",
    "Experience section contains 3 detailed internship bullets; 2 could feature deeper metric evidence.",
    "Section naming uses universal standards recognized by 100% of commercial parsers.",
  ],
};

export const ATS_ESSENTIALS_DATA = {
  overallScore: 96,
  fileFormat: {
    format: "PDF",
    size: "214 KB",
    extractable: true,
    note: "Your file is well within a practical resume file size and uses a commonly supported format.",
  },
  designCompatibility: {
    score: 92,
    assessment: "Your design is visually strong, but one multi-column region may affect reading order in older ATS systems.",
    columns: "Single column body with 2-column skills sub-grid",
    tablesDetected: false,
    textBoxesDetected: false,
    graphicsOverlapping: false,
  },
  emailCheck: {
    status: "valid",
    address: "kapil.sharma@email.com",
    assessment: "Valid domain and professional naming structure.",
  },
  headerLinks: [
    { platform: "LinkedIn", status: "Valid", text: "Full URL detected; recognized cleanly by ATS systems." },
    { platform: "GitHub", status: "Valid", text: "Direct repository link verified." },
  ],
  datesAndLinks: {
    consistency: "Good",
    note: "Dates follow standard Month Year notation (Jun 2023 - Present) with minor project year discrepancy normalized.",
  },
  parsingRisk: "Low Risk",
};

export const RECRUITER_DATA = {
  credibilityScore: 91,
  credibilityNote: "Strong credibility. Most major technical claims are supported by projects or corporate internship experience.",
  interviewRisks: [
    {
      skill: "Machine Learning Evaluation",
      note: "Your resume lists advanced ML skills but provides limited evidence of evaluation metrics (e.g., F1-score, latency, AUC).",
      likelyQuestion: "How did you evaluate and benchmark your recommendation model against baseline heuristics?",
    },
    {
      skill: "Data Pipeline Volume",
      note: "Data ingestion pipeline bullet does not specify batch vs streaming or daily record count.",
      likelyQuestion: "What throughput in gigabytes or events-per-second did your automated data pipeline sustain?",
    },
  ],
  recruiterFirstImpression: {
    score: 84,
    standout: [
      "Clear technical direction focused on AI and Data Science",
      "Relevant projects demonstrating vector search and Pinecone",
      "Credible education from National Institute of Technology (8.7 CGPA)",
    ],
    unclear: [
      "Professional positioning: labeled as Student rather than Engineer",
      "Impact of experience: lacks quantified throughput and latency numbers",
    ],
    takeaway: "AI/DS candidate with strong technical project exposure, but limited evidence of measurable real-world impact.",
  },
  peerBenchmarking: {
    group: "Entry-level AI Engineer resumes",
    content: "Above average",
    ats: "Above average",
    impact: "Average",
    keywords: "Above average",
  },
  linkedInMatch: {
    score: 91,
    matches: [
      "Education credentials match NIT graduation records",
      "Skills taxonomy strongly correlates with LinkedIn profile",
    ],
    discrepancies: [
      "One academic project appears only on LinkedIn",
      "Job title on LinkedIn states 'Research Assistant' versus 'Intern'",
    ],
  },
};

export const FAIRNESS_CAREER_RISKS = {
  dateBias: {
    level: "Low",
    assessment: "Your resume contains standard education and employment dates. No unnecessary age-related information was detected.",
  },
  employmentGaps: {
    count: 0,
    assessment: "Zero unexplained employment gaps detected between graduation and internship tenure.",
  },
  personalInformation: {
    status: "Clean",
    assessment: "Zero high-risk personal details detected (No photo, marital status, DOB, or religion). Aligns with US and UK compliance standards.",
  },
};

export const CAREER_SIGNALS = {
  progression: "Strong progression from academic computer science foundations to hands-on ML engineering internship.",
  skillEvidenceSummary: {
    totalDetected: 24,
    stronglyEvidenced: 18,
    weaklyEvidenced: 4,
    notDemonstrated: 2,
  },
  leadershipSignals: {
    score: 68,
    note: "3 leadership signals detected across projects and experience (e.g., led cross-validation testing, coordinated data pipeline architecture).",
  },
  ownershipSignals: {
    activeVerbs: ["Architected", "Developed", "Led", "Engineered", "Optimized"],
    assessment: "High proportion of active engineering verbs demonstrating technical ownership.",
  },
  complexityLevel: "Demonstrates practical model training, REST API inference serving, vector embeddings, and schema query optimization.",
};

export const SKILLS_EVIDENCE_DATA = [
  {
    skill: "Python",
    level: "Strong",
    evidence: [
      "Experience : Nexus AI Labs : ML recommendation pipeline",
      "Projects : Real-Time Semantic Search Engine",
      "Projects : Customer Churn Prediction Service",
    ],
  },
  {
    skill: "SQL",
    level: "Strong",
    evidence: [
      "Experience : Data ingestion pipelines and schema optimization",
      "Skills : Listed in core language taxonomy",
    ],
  },
  {
    skill: "Machine Learning",
    level: "Strong",
    evidence: [
      "Projects : Churn prediction model evaluated with 0.89 AUC",
      "Experience : Regression model testing across 14 pipelines",
    ],
  },
  {
    skill: "REST APIs",
    level: "Strong",
    evidence: [
      "Projects : Containerized inference service exposed as REST endpoint",
    ],
  },
  {
    skill: "Docker",
    level: "Weak evidence",
    evidence: [
      "Mentioned once in project notes. No dedicated deployment bullet found.",
    ],
  },
  {
    skill: "AWS",
    level: "Not demonstrated",
    evidence: [
      "Listed in target role specifications but no AWS services (S3/EC2) cited in resume.",
    ],
  },
];

export const TAILORING_DATA = {
  targetRole: "AI Engineer",
  matchScore: 84,
  breakdown: [
    { category: "Skills", match: 91 },
    { category: "Keywords", match: 86 },
    { category: "Experience", match: 78 },
    { category: "Projects", match: 89 },
    { category: "Education", match: 95 },
    { category: "Seniority", match: 82 },
  ],
  requirements: [
    { skill: "Python", status: "found" as const, evidence: "Found in Experience and 2 Projects" },
    { skill: "Machine Learning", status: "found" as const, evidence: "Demonstrated across predictive models" },
    { skill: "FastAPI", status: "weak" as const, evidence: "Mentioned indirectly as REST API without framework name" },
    { skill: "Docker", status: "missing" as const, evidence: "Not detected in Skills or Experience bullets" },
    { skill: "AWS", status: "missing" as const, evidence: "Not detected in cloud services" },
  ],
  recommendations: [
    "Reorder relevant skills to highlight PyTorch, Python, and SQL first.",
    "Strengthen project bullet 2 with verified inference latency numbers.",
    "Bring REST API development evidence higher in the technical skills hierarchy.",
    "Improve summary positioning from 'Student' to 'AI & Data Science Engineer'.",
  ],
};

export const ACTION_PLAN_ITEMS: ActionPlanItem[] = [
  {
    id: "act-1",
    rank: "01 : Highest Impact",
    title: "Quantify 3 experience bullets with outcome metrics",
    currentSummary: "3 bullets lack measurable outcomes or scale baselines.",
    potentialPoints: 6,
    actionLabel: "Review 3 Bullets",
    location: "Work Experience : Nexus AI Labs",
    currentText: "Developed an AI recommendation system.",
    suggestedText: "Developed an AI recommendation system using Python and collaborative filtering, improving recommendation relevance by [add verified metric]%.",
    diffRemoved: "Developed an AI recommendation system.",
    diffAdded: "Developed an AI recommendation system using Python and collaborative filtering, improving recommendation relevance by [add verified metric]%.",
    caution: "Only add a metric if you can verify it from your actual test data or production logs.",
    status: "open",
  },
  {
    id: "act-2",
    rank: "02",
    title: "Strengthen your professional summary headline",
    currentSummary: "Summary currently describes you as an academic student rather than a production-ready engineer.",
    potentialPoints: 3,
    actionLabel: "Improve Summary",
    location: "Professional Summary : Line 8",
    currentText: "AI & Data Science Student passionate about machine learning looking for entry level roles.",
    suggestedText: "AI & Data Science Engineer with hands-on experience developing machine learning pipelines, REST inference endpoints, and automated data workflows in Python and SQL.",
    diffRemoved: "AI & Data Science Student passionate about machine learning looking for entry level roles.",
    diffAdded: "AI & Data Science Engineer with hands-on experience developing machine learning pipelines, REST inference endpoints, and automated data workflows in Python and SQL.",
    caution: "Aligns your profile directly with industry hiring benchmarks.",
    status: "open",
  },
  {
    id: "act-3",
    rank: "03",
    title: "Add evidence for 2 high-priority technical skills (Docker & FastAPI)",
    currentSummary: "Docker and FastAPI appear in target role postings but lack explicit project citations.",
    potentialPoints: 2,
    actionLabel: "Review Skills",
    location: "Technical Skills : Frameworks & Tools",
    currentText: "Tools & DevOps: Git, Linux, Jupyter, MLflow",
    suggestedText: "Tools & DevOps: Docker, Git, Linux, Jupyter, MLflow, FastAPI",
    diffRemoved: "Tools & DevOps: Git, Linux, Jupyter, MLflow",
    diffAdded: "Tools & DevOps: Docker, Git, Linux, Jupyter, MLflow, FastAPI",
    caution: "Only include Docker and FastAPI if you have configured containers or served endpoints.",
    status: "open",
  },
];
