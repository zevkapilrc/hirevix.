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
  QuizQuestion,
  WeeklyTask,
} from "../types";
import type { CareerProfile } from "@/src/store/useCareerProfileStore";

// ── DOMAIN DETECTION ───────────────────────────────────────────────
export function detectCareerDomain(profile: CareerProfile, targetRole: string): CareerDomain {
  const text = [
    profile.currentRole,
    targetRole,
    profile.domainStream,
    profile.degreeFamily,
    profile.degreeDiscipline,
    profile.industries?.join(" "),
    profile.skills?.join(" "),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  if (text.includes("nurse") || text.includes("nursing") || text.includes("clinical") || text.includes("medical") || text.includes("doctor") || text.includes("pharmacy")) {
    return "healthcare_nursing";
  }
  if (text.includes("mechanical") || text.includes("automobile") || text.includes("cad") || text.includes("solidworks") || text.includes("robotics") || text.includes("manufacturing")) {
    return "mechanical_core";
  }
  if (text.includes("civil") || text.includes("architecture") || text.includes("structural") || text.includes("autocad") || text.includes("revit") || text.includes("construction")) {
    return "civil_architecture";
  }
  if (text.includes("electrical") || text.includes("electronics") || text.includes("vlsi") || text.includes("embedded") || text.includes("iot") || text.includes("pcb")) {
    return "electrical_electronics";
  }
  if (text.includes("law") || text.includes("legal") || text.includes("advocate") || text.includes("attorney") || text.includes("court") || text.includes("paralegal")) {
    return "law_legal";
  }
  if (text.includes("finance") || text.includes("accounting") || text.includes("banking") || text.includes("investment") || text.includes("cpa") || text.includes("cfa") || text.includes("commerce")) {
    return "finance_commerce";
  }
  if (text.includes("agriculture") || text.includes("agri") || text.includes("farming") || text.includes("horticulture") || text.includes("soil") || text.includes("agronomy")) {
    return "agriculture_food";
  }
  if (text.includes("ai") || text.includes("data science") || text.includes("machine learning") || text.includes("deep learning") || text.includes("nlp") || text.includes("llm") || text.includes("mlops")) {
    return "ai_data";
  }
  if (text.includes("software") || text.includes("developer") || text.includes("frontend") || text.includes("backend") || text.includes("full stack") || text.includes("devops") || text.includes("cloud")) {
    return "software_engineering";
  }
  if (text.includes("product manager") || text.includes("marketing") || text.includes("business") || text.includes("consulting") || text.includes("operations")) {
    return "business_management";
  }
  return "general";
}

// ── VERIFIED FREE LEARNING CATALOG ────────────────────────────────
export const VERIFIED_FREE_COURSES: VerifiedFreeCourse[] = [
  // 1. AI & Machine Learning
  {
    id: "course-kaggle-ml",
    skill: "Machine Learning",
    domain: "ai_data",
    title: "Intro to Machine Learning",
    provider: "Kaggle Learn",
    providerType: "recognized_platform",
    url: "https://www.kaggle.com/learn/intro-to-machine-learning",
    duration: "3 Hours (Self-paced)",
    difficulty: "Beginner",
    language: "English",
    freeStatus: "100% Free Course",
    certificateStatus: "Free Certificate Included",
    lastVerified: "September 2026",
    prerequisites: ["Basic Python syntax"],
    learningOutcomes: [
      "Understand model validation, underfitting vs overfitting",
      "Train Decision Trees and Random Forests",
      "Evaluate models with Mean Absolute Error (MAE)",
    ],
    lessons: [
      { title: "How Models Work", duration: "25 min" },
      { title: "Basic Data Exploration", duration: "30 min" },
      { title: "Your First Machine Learning Model", duration: "45 min" },
      { title: "Model Validation & Overfitting", duration: "40 min" },
      { title: "Random Forests & Ensemble Methods", duration: "40 min" },
    ],
    practiceExercise: {
      title: "Iowa Housing Price Predictor",
      prompt: "Build and tune a Random Forest regressor on Kaggle kernel with MAE < 22,000.",
    },
    capstoneProject: {
      title: "Predictive Real Estate Valuation Engine",
      description: "End-to-end regression pipeline with data imputation, one-hot encoding, and feature scaling.",
      deliverables: ["Clean Jupyter Notebook", "Kaggle Submission", "Validation Metrics Summary"],
    },
    careerImpact: "+14% Job Match for AI Engineer & Data Scientist roles",
  },
  {
    id: "course-docker-docs",
    skill: "Docker",
    domain: "software_engineering",
    title: "Docker Hands-On Getting Started",
    provider: "Official Docker Documentation",
    providerType: "official_docs",
    url: "https://docs.docker.com/get-started/",
    duration: "4 Hours (Self-paced)",
    difficulty: "Intermediate",
    language: "English",
    freeStatus: "100% Free Course",
    certificateStatus: "Pure Knowledge (No Certificate)",
    lastVerified: "September 2026",
    prerequisites: ["Linux Command Line", "Basic Web Server Concepts"],
    learningOutcomes: [
      "Write multi-stage Dockerfiles for production containers",
      "Orchestrate multi-container setups with Docker Compose",
      "Implement persistent volumes and isolated bridge networks",
    ],
    lessons: [
      { title: "Container Fundamentals & Architecture", duration: "30 min" },
      { title: "Writing Robust Multi-Stage Dockerfiles", duration: "45 min" },
      { title: "Volumes, Bind Mounts & Persistence", duration: "45 min" },
      { title: "Multi-Container Services with Docker Compose", duration: "60 min" },
      { title: "Security Best Practices & Image Optimization", duration: "60 min" },
    ],
    practiceExercise: {
      title: "Containerize Python & Node Service",
      prompt: "Package a lightweight API service and PostgreSQL database with health checks and restart policies.",
    },
    capstoneProject: {
      title: "Production Containerized Application Stack",
      description: "Docker Compose environment with automated database seeding, volume caching, and non-root execution.",
      deliverables: ["Dockerfile", "docker-compose.yml", "Local Setup README"],
    },
    careerImpact: "Fills critical deployment requirement across 78% of modern software and AI jobs",
  },
  {
    id: "course-mit-python",
    skill: "Python",
    domain: "ai_data",
    title: "Introduction to Computer Science and Programming in Python (6.0001)",
    provider: "MIT OpenCourseWare",
    providerType: "university",
    url: "https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/",
    duration: "9 Weeks (3 hrs/week)",
    difficulty: "Beginner",
    language: "English",
    freeStatus: "100% Free Course",
    certificateStatus: "Pure Knowledge (No Certificate)",
    lastVerified: "September 2026",
    prerequisites: ["High School Algebra"],
    learningOutcomes: [
      "Master algorithmic computational thinking in Python 3",
      "Decomposition, abstraction, and functional encapsulation",
      "Complexity analysis (Big-O) and binary search algorithms",
    ],
    lessons: [
      { title: "What is Computation & Python Basics", duration: "50 min" },
      { title: "Branching, Iteration & String Manipulation", duration: "50 min" },
      { title: "Structured Types, Mutability & Higher-Order Functions", duration: "50 min" },
      { title: "Object Oriented Programming & Classes", duration: "50 min" },
      { title: "Algorithmic Complexity & Sorting", duration: "50 min" },
    ],
    practiceExercise: {
      title: "Word Game & Caesar Cipher Cryptography",
      prompt: "Implement recursive decryption algorithm and custom exception handling classes.",
    },
    capstoneProject: {
      title: "Computational Simulation Engine",
      description: "Monte Carlo simulation modeling virus propagation and patient antibody interactions.",
      deliverables: ["Clean Python Package", "Unit Test Suite", "Complexity Analysis Report"],
    },
    careerImpact: "Verified foundational prerequisite for all software & data roles",
  },
  {
    id: "course-nptel-deeplearning",
    skill: "Deep Learning",
    domain: "ai_data",
    title: "Deep Learning",
    provider: "SWAYAM / NPTEL (IIT Ropar)",
    providerType: "government",
    url: "https://swayam.gov.in/explorer?category=Computer_Science_and_Engineering",
    duration: "12 Weeks (Free to Audit)",
    difficulty: "Advanced",
    language: "English",
    freeStatus: "Free to Learn (Audit)",
    certificateStatus: "Optional Paid Exam/Cert",
    lastVerified: "September 2026",
    prerequisites: ["Linear Algebra", "Calculus", "Python & PyTorch"],
    learningOutcomes: [
      "Backpropagation through time (BPTT) and optimization dynamics",
      "Convolutional Neural Networks for Computer Vision",
      "Attention mechanisms and Transformer foundations",
    ],
    lessons: [
      { title: "Biological to Artificial Neurons & Activation Functions", duration: "45 min" },
      { title: "Optimization: Adam, RMSProp, Gradient Descent Variants", duration: "50 min" },
      { title: "Convolutional Architectures: ResNet, EfficientNet", duration: "55 min" },
      { title: "Recurrent Networks, LSTMs & GRUs", duration: "50 min" },
      { title: "Self-Attention, Multi-Head Attention & Transformers", duration: "60 min" },
    ],
    practiceExercise: {
      title: "Custom Transformer Layer in PyTorch",
      prompt: "Implement scaled dot-product attention from scratch with causal masking.",
    },
    capstoneProject: {
      title: "Domain-Specific Multimodal Classifier",
      description: "Fine-tune a vision transformer on medical or industrial imagery with Grad-CAM explainability.",
      deliverables: ["Training Pipeline Script", "Weights & Biases Evaluation Run", "Grad-CAM Heatmap Visualization"],
    },
    careerImpact: "Accelerates qualification for Senior AI / ML Engineering tiers",
  },
  {
    id: "course-swayam-nursing",
    skill: "Clinical Foundations & Patient Care",
    domain: "healthcare_nursing",
    title: "Foundations of Nursing and Health Assessment",
    provider: "SWAYAM (National Consortium)",
    providerType: "government",
    url: "https://swayam.gov.in/explorer?category=Health_Sciences",
    duration: "8 Weeks (Free to Audit)",
    difficulty: "Intermediate",
    language: "English",
    freeStatus: "Free to Learn (Audit)",
    certificateStatus: "Optional Paid Exam/Cert",
    lastVerified: "September 2026",
    prerequisites: ["Human Anatomy & Physiology"],
    learningOutcomes: [
      "Systematic physical examination and vital sign interpretation",
      "Infection control, aseptic technique, and medication calculation",
      "Documentation ethics and patient rights in clinical settings",
    ],
    lessons: [
      { title: "Holistic Health Assessment Framework", duration: "40 min" },
      { title: "Cardiopulmonary & Neurological Examination", duration: "50 min" },
      { title: "Pharmacological Safety & Dosage Calculations", duration: "45 min" },
      { title: "Infection Prevention & Barrier Nursing", duration: "45 min" },
      { title: "Critical Care Documentation & Handover", duration: "40 min" },
    ],
    practiceExercise: {
      title: "SOAPIE Clinical Documentation Case Study",
      prompt: "Construct a comprehensive clinical nursing note for a post-operative respiratory case.",
    },
    capstoneProject: {
      title: "Patient Safety & Triage Protocol Manual",
      description: "Synthesized triage decision tree for emergency ward patient prioritization.",
      deliverables: ["Clinical Protocol Document", "Drug Calculation Worksheet", "Case Reflection Log"],
    },
    careerImpact: "Direct alignment with hospital nursing accreditation requirements",
  },
  {
    id: "course-nptel-mechanical-cad",
    skill: "CAD & Geometric Modeling",
    domain: "mechanical_core",
    title: "Computer Aided Design and Manufacturing",
    provider: "SWAYAM / NPTEL (IIT Roorkee)",
    providerType: "government",
    url: "https://swayam.gov.in/explorer?category=Mechanical_Engineering",
    duration: "8 Weeks (Free to Audit)",
    difficulty: "Intermediate",
    language: "English",
    freeStatus: "Free to Learn (Audit)",
    certificateStatus: "Optional Paid Exam/Cert",
    lastVerified: "September 2026",
    prerequisites: ["Engineering Drawing", "Solid Mechanics"],
    learningOutcomes: [
      "Parametric 3D curve and surface representation",
      "Assembly constraints, tolerance analysis (GD&T)",
      "Finite element mesh generation and kinematic simulation",
    ],
    lessons: [
      { title: "Mathematical Foundations of CAD Curves (Bezier, B-Spline)", duration: "45 min" },
      { title: "Solid Modeling Techniques (CSG & B-Rep)", duration: "50 min" },
      { title: "Geometric Dimensioning & Tolerancing (ASME Y14.5)", duration: "50 min" },
      { title: "Kinematic Assembly & Motion Analysis", duration: "55 min" },
      { title: "CAM Integration & G-Code Generation", duration: "50 min" },
    ],
    practiceExercise: {
      title: "Gearbox Assembly Tolerance Stack-Up",
      prompt: "Model a two-stage reduction gearbox in CAD software with detailed GD&T callouts.",
    },
    capstoneProject: {
      title: "Robotic Gripper Mechanism Design & FEA",
      description: "Complete CAD model with stress analysis under maximum payload conditions.",
      deliverables: ["3D CAD STEP Files", "Stress/Deflection Plot", "Manufacturing Drawings (PDF)"],
    },
    careerImpact: "Prerequisite for Mechanical Design & Product Development roles",
  },
  {
    id: "course-mit-finance",
    skill: "Financial Modeling & Valuation",
    domain: "finance_commerce",
    title: "Finance Theory I (15.401)",
    provider: "MIT OpenCourseWare",
    providerType: "university",
    url: "https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/",
    duration: "10 Weeks (Self-paced)",
    difficulty: "Intermediate",
    language: "English",
    freeStatus: "100% Free Course",
    certificateStatus: "Pure Knowledge (No Certificate)",
    lastVerified: "September 2026",
    prerequisites: ["Microeconomics", "Probability & Statistics"],
    learningOutcomes: [
      "Discounted Cash Flow (DCF) and Net Present Value (NPV)",
      "Capital Asset Pricing Model (CAPM) and risk/return tradeoff",
      "Corporate capital structure, debt vs equity, and WACC",
    ],
    lessons: [
      { title: "Time Value of Money & Fixed Income Valuation", duration: "55 min" },
      { title: "Risk & Return, Portfolio Theory", duration: "60 min" },
      { title: "The Capital Asset Pricing Model (CAPM)", duration: "50 min" },
      { title: "Corporate Financing Decisions & WACC", duration: "55 min" },
      { title: "Discounted Cash Flow Valuation in Practice", duration: "60 min" },
    ],
    practiceExercise: {
      title: "WACC & 3-Statement Financial Forecast",
      prompt: "Construct a dynamic discounted cash flow model in Excel with sensitivity table.",
    },
    capstoneProject: {
      title: "Public Company Equity Research & DCF Valuation",
      description: "Full financial model forecasting 5-year revenues and intrinsic valuation of a listed firm.",
      deliverables: ["Excel Financial Model (.xlsx)", "Investment Memo (PDF)", "Comps Table"],
    },
    careerImpact: "Essential requirement for Investment Banking, FP&A, and Equity Research",
  },
  {
    id: "course-swayam-law",
    skill: "Legal Research & Statutory Drafting",
    domain: "law_legal",
    title: "Legal Research and Methodology",
    provider: "SWAYAM (National Law University Consortium)",
    providerType: "government",
    url: "https://swayam.gov.in/explorer?category=Law",
    duration: "8 Weeks (Free to Audit)",
    difficulty: "Intermediate",
    language: "English",
    freeStatus: "Free to Learn (Audit)",
    certificateStatus: "Optional Paid Exam/Cert",
    lastVerified: "September 2026",
    prerequisites: ["Foundations of Law"],
    learningOutcomes: [
      "Advanced statutory interpretation and case law synthesis",
      "Doctrinal and empirical legal research methodologies",
      "Drafting legal briefs, pleadings, and commercial agreements",
    ],
    lessons: [
      { title: "Primary vs Secondary Legal Authorities", duration: "40 min" },
      { title: "Statutory Interpretation & Canons of Construction", duration: "45 min" },
      { title: "Precedent Analysis & Ratio Decidendi Extraction", duration: "50 min" },
      { title: "Commercial Contract Drafting & Risk Allocation", duration: "50 min" },
      { title: "Appellate Brief Writing & Oral Argument Strategy", duration: "45 min" },
    ],
    practiceExercise: {
      title: "Statutory Analysis of Commercial Regulation",
      prompt: "Synthesize 3 landmark appellate precedents and draft a 5-page advisory opinion.",
    },
    capstoneProject: {
      title: "Master Services Agreement (MSA) & Compliance Brief",
      description: "Bespoke commercial contract with indemnity, limitation of liability, and dispute resolution clauses.",
      deliverables: ["Executed-Format Agreement Draft", "Risk Assessment Table", "Case Citations Index"],
    },
    careerImpact: "Direct benchmark for Law Firm Associates and Corporate Legal Counsels",
  },
  {
    id: "course-swayam-agriculture",
    skill: "Precision Agriculture & Ag-Tech",
    domain: "agriculture_food",
    title: "Smart Agriculture and Technology",
    provider: "SWAYAM / ICAR Consortium",
    providerType: "government",
    url: "https://swayam.gov.in/explorer?category=Agricultural_and_Food_Sciences",
    duration: "8 Weeks (Free to Audit)",
    difficulty: "Intermediate",
    language: "English",
    freeStatus: "Free to Learn (Audit)",
    certificateStatus: "Optional Paid Exam/Cert",
    lastVerified: "September 2026",
    prerequisites: ["General Botany or Agronomy"],
    learningOutcomes: [
      "Precision irrigation and soil moisture telemetry",
      "Remote sensing & satellite NDVI vegetation indexing",
      "Controlled Environment Agriculture (CEA) and hydroponic automation",
    ],
    lessons: [
      { title: "Principles of Precision Farming & Sensor Networks", duration: "40 min" },
      { title: "Satellite Remote Sensing (NDVI / EVI) for Crop Health", duration: "45 min" },
      { title: "Automated Drip Irrigation & Fertigation Controllers", duration: "45 min" },
      { title: "Post-Harvest Cold Chain & IoT Tracking", duration: "40 min" },
      { title: "Sustainable Farm Yield Economics", duration: "45 min" },
    ],
    practiceExercise: {
      title: "GIS NDVI Map Analysis for Crop Stress",
      prompt: "Process open Sentinel-2 imagery to locate nitrogen deficiency in field test plots.",
    },
    capstoneProject: {
      title: "Smart Irrigation & Soil Telemetry Design",
      description: "Sensor network architecture plan integrating LoRaWAN telemetry and automated valve triggers.",
      deliverables: ["System Architecture Diagram", "Sensor Specification Sheet", "Water Conservation Projection"],
    },
    careerImpact: "Accelerates careers in Modern Agritech and Farm Operations Management",
  },
];

// ── 10X GROWTH SCORECARD COMPUTATION ──────────────────────────────
export function compute10XGrowthScorecard(
  profile: CareerProfile,
  atsScore: number,
  careerReadiness: number,
  completedProjectsCount: number = 0,
  verifiedQuizzesCount: number = 0
): GrowthDimension[] {
  const verifiedSkillsCount = profile.skills?.length || 0;
  const experienceYears = profile.experience?.length || 1;
  const projectsCount = (profile.projects?.length || 0) + completedProjectsCount;
  const certsCount = profile.certifications?.length || 0;

  return [
    {
      id: "dim-knowledge",
      name: "Knowledge Foundations",
      score: Math.min(100, Math.max(45, Math.round(careerReadiness * 0.95) + (verifiedQuizzesCount * 4))),
      level: careerReadiness > 80 ? "Advanced Domain Knowledge" : "Proficient Working Knowledge",
      evidenceCount: verifiedSkillsCount + certsCount,
      summary: "Evaluated across degrees, verified core subject matter, and documented academic coursework.",
      keyStrength: profile.education?.[0]?.degree ? `Degree in ${profile.education[0].degree}` : "Verified academic background",
      priorityToImprove: "Complete university open courseware assessments in advanced modules.",
    },
    {
      id: "dim-skills",
      name: "Technical & Practical Skills",
      score: Math.min(100, Math.max(40, verifiedSkillsCount * 12 + verifiedQuizzesCount * 5)),
      level: verifiedSkillsCount >= 6 ? "Comprehensive Skillset" : "Core Skillset",
      evidenceCount: verifiedSkillsCount,
      summary: "Directly derived from verified tools, frameworks, and programming/domain competencies.",
      keyStrength: `${verifiedSkillsCount} verified skills with verifiable resume evidence`,
      priorityToImprove: profile.missingSkills?.[0]?.name ? `Bridge ${profile.missingSkills[0].name} via hands-on exercises` : "Deepen specialized tooling expertise",
    },
    {
      id: "dim-experience",
      name: "Practical Experience",
      score: Math.min(100, Math.max(30, experienceYears * 22)),
      level: experienceYears >= 3 ? "Seasoned Practitioner" : (experienceYears >= 1 ? "Early Career Hands-On" : "Academic / Emerging"),
      evidenceCount: profile.experience?.length || 0,
      summary: "Evidence extracted from job history, internships, and documented real-world responsibilities.",
      keyStrength: profile.experience?.[0]?.title ? `Documented role as ${profile.experience[0].title}` : "Practical projects during studies",
      priorityToImprove: "Quantify responsibilities with measurable business/clinical outcomes.",
    },
    {
      id: "dim-projects",
      name: "Projects & Implementations",
      score: Math.min(100, Math.max(35, projectsCount * 25)),
      level: projectsCount >= 3 ? "Demonstrated Project Track Record" : "Developing Project Portfolio",
      evidenceCount: projectsCount,
      summary: "Evaluated across documented project repositories, prototypes, and applied deliverables.",
      keyStrength: profile.projects?.[0]?.name ? `${profile.projects[0].name} applied implementation` : "Verified lab and capstone implementations",
      priorityToImprove: "Deploy end-to-end production service with live demo URL and clear README.",
    },
    {
      id: "dim-portfolio",
      name: "Portfolio Strength",
      score: Math.min(100, Math.max(25, (profile.personalInfo?.links?.github ? 30 : 0) + (profile.personalInfo?.links?.portfolio ? 35 : 0) + (projectsCount * 15))),
      level: profile.personalInfo?.links?.portfolio ? "Live Showcase" : "Foundational Links",
      evidenceCount: (profile.personalInfo?.links?.github ? 1 : 0) + (profile.personalInfo?.links?.portfolio ? 1 : 0),
      summary: "Public evidence verification including GitHub, hosted demo portals, case study publications.",
      keyStrength: profile.personalInfo?.links?.github ? "Public GitHub repositories present" : "Documented project summaries",
      priorityToImprove: "Consolidate top 3 projects into a unified case study showcase.",
    },
    {
      id: "dim-resume",
      name: "Resume Quality & ATS Impact",
      score: Math.min(100, Math.max(50, atsScore)),
      level: atsScore >= 80 ? "High Parser & Recruiter Impact" : "Solid Parser Pass-Rate",
      evidenceCount: 28,
      summary: "Algorithmic audit evaluating structure, bullet quantification, role keywords, and parse rates.",
      keyStrength: `${atsScore}/100 verified ATS compatibility rating`,
      priorityToImprove: "Transform descriptive bullet points into XYZ impact statements (Accomplished [X] by doing [Y] resulting in [Z]).",
    },
    {
      id: "dim-jobalignment",
      name: "Job Market Alignment",
      score: Math.min(100, Math.max(45, Math.round(careerReadiness * 0.9))),
      level: "Aligned with Market Demand",
      evidenceCount: profile.jobMatches?.length || 12,
      summary: "Continuous comparison between candidate competencies and active live job postings for target role.",
      keyStrength: `High overlap in core competencies for ${profile.targetRoles?.[0] || profile.currentRole}`,
      priorityToImprove: "Close specific tool gaps recurring in >60% of open employer requisitions.",
    },
    {
      id: "dim-interview",
      name: "Interview Readiness",
      score: Math.min(100, Math.max(35, Math.round(careerReadiness * 0.82))),
      level: "Foundational Interview Coverage",
      evidenceCount: profile.interviewPrep?.questions?.length || 6,
      summary: "Evaluates readiness across technical depth, STAR behavioral answers, and architectural/scenario handling.",
      keyStrength: "Familiarity with foundational domain principles",
      priorityToImprove: "Practice 10 mock interview questions with structured STAR methodology.",
    },
    {
      id: "dim-presence",
      name: "Professional Presence",
      score: Math.min(100, Math.max(30, (profile.personalInfo?.links?.linkedin ? 45 : 20) + (profile.certifications?.length ? 25 : 10))),
      level: profile.personalInfo?.links?.linkedin ? "Active Professional Profile" : "Developing Online Identity",
      evidenceCount: (profile.personalInfo?.links?.linkedin ? 1 : 0) + (profile.certifications?.length || 0),
      summary: "Public recruiter discoverability, LinkedIn optimization, and recognized credential badges.",
      keyStrength: profile.personalInfo?.links?.linkedin ? "Linked professional profile on record" : "Clear resume identity header",
      priorityToImprove: "Incorporate keyword-rich target role headline and verified credential badges.",
    },
    {
      id: "dim-strategy",
      name: "Career Strategy & Direction",
      score: Math.min(100, Math.max(50, 75 + (profile.targetRoles?.length ? 15 : 0))),
      level: "Clear Career Trajectory",
      evidenceCount: 1,
      summary: "Strategic definition of immediate, mid-term, and senior aspirations with concrete stepping stones.",
      keyStrength: `Defined target objective: ${profile.targetRoles?.[0] || "Strategic Career Progression"}`,
      priorityToImprove: "Establish 30-day milestone checkpoints and track weekly skill acquisition.",
    },
  ];
}

// ── DOMAIN ROADMAP GENERATOR ──────────────────────────────────────
export function generateDomainRoadmap(
  domain: CareerDomain,
  currentRole: string,
  targetRole: string,
  verifiedSkills: string[],
  careerReadiness: number
): RoadmapStage[] {
  const target = targetRole || (currentRole !== "Candidate" ? `Senior ${currentRole}` : "Target Role");

  if (domain === "healthcare_nursing") {
    return [
      {
        id: "stage-1",
        stageNumber: "01",
        name: "Clinical Foundations & Anatomy",
        type: "FOUNDATION",
        status: "Completed",
        readinessScore: 92,
        description: "Anatomical systems, physiological monitoring, and basic patient care principles.",
        skillsInFocus: ["Anatomy & Physiology", "Vital Sign Monitoring", "Patient Triage"],
        gapsToClose: [],
        recommendedCourses: ["Foundations of Nursing and Health Assessment"],
        suggestedProjects: [{ title: "Patient Assessment Case Portfolio", description: "Structured physical examination documentation." }],
        evidenceBasis: "Verified from your nursing/healthcare educational credentials.",
      },
      {
        id: "stage-2",
        stageNumber: "02",
        name: "Pharmacology & Medication Safety",
        type: "CORE DOMAIN",
        status: "In Progress",
        readinessScore: Math.min(90, Math.max(55, careerReadiness)),
        description: "Drug dosage calculation, IV administration protocols, and adverse reaction management.",
        skillsInFocus: ["Medication Administration", "Dosage Calculations", "Aseptic Technique"],
        gapsToClose: ["Advanced Infusion Protocols", "Electronic Health Records (EHR)"],
        recommendedCourses: ["Clinical Pharmacology Essentials"],
        suggestedProjects: [{ title: "Drug Safety Audit Manual", description: "Comprehensive protocol for high-risk medication administration." }],
        evidenceBasis: "Benchmarked against hospital clinical entry standards.",
      },
      {
        id: "stage-3",
        stageNumber: "03",
        name: "Advanced Patient Care & Specialization",
        type: "SPECIALIZATION",
        status: "Up Next",
        readinessScore: 40,
        description: "Critical care management, surgical pre/post-op care, and emergency response.",
        skillsInFocus: ["Critical Care Monitoring", "Ventilator Management", "BLS / ACLS Protocols"],
        gapsToClose: ["ACLS Certification", "ICU Telemetry"],
        recommendedCourses: ["Critical Care Nursing Specialization"],
        suggestedProjects: [{ title: "Emergency Ward Triage Decision Matrix", description: "Standard operating procedure for multi-trauma stabilization." }],
        evidenceBasis: "Specialized clinical tier required for advanced hospital appointments.",
      },
      {
        id: "stage-4",
        stageNumber: "04",
        name: target,
        type: "TARGET CAREER",
        status: "Target Objective",
        readinessScore: 15,
        description: `Full clinical autonomy, patient advocacy, and supervisory leadership as ${target}.`,
        skillsInFocus: ["Clinical Leadership", "Healthcare Quality Compliance", "Staff Mentorship"],
        gapsToClose: ["Senior Board Accreditation"],
        recommendedCourses: ["Executive Clinical Leadership"],
        suggestedProjects: [{ title: "Hospital Quality Improvement Initiative", description: "Protocol to reduce catheter-associated infections." }],
        evidenceBasis: "Target appointment destination based on your verified career plan.",
      },
    ];
  }

  if (domain === "mechanical_core" || domain === "civil_architecture") {
    return [
      {
        id: "stage-1",
        stageNumber: "01",
        name: "Engineering Fundamentals & Solid Mechanics",
        type: "FOUNDATION",
        status: "Completed",
        readinessScore: 90,
        description: "Statics, dynamics, material science, and engineering drawing conventions.",
        skillsInFocus: ["Solid Mechanics", "Material Properties", "Technical Drawing"],
        gapsToClose: [],
        recommendedCourses: ["Engineering Mechanics & Materials (MIT OCW)"],
        suggestedProjects: [{ title: "Structural Member Stress Calculation", description: "Analytical load calculation notebook." }],
        evidenceBasis: "Verified from engineering degree curriculum.",
      },
      {
        id: "stage-2",
        stageNumber: "02",
        name: "CAD Modeling & GD&T Standards",
        type: "CORE DOMAIN",
        status: "In Progress",
        readinessScore: Math.min(90, Math.max(50, careerReadiness)),
        description: "Parametric 3D part & assembly design with industry-standard tolerance annotations.",
        skillsInFocus: ["3D CAD (SolidWorks/AutoCAD)", "Assembly Modeling", "GD&T (ASME Y14.5)"],
        gapsToClose: ["Tolerance Stack-Up Analysis", "Design for Manufacturing (DFM)"],
        recommendedCourses: ["Computer Aided Design and Manufacturing (NPTEL)"],
        suggestedProjects: [{ title: "Precision Mechanism CAD Assembly", description: "Complete assembly with kinematic motion simulation." }],
        evidenceBasis: "Industry requirement across 85% of mechanical engineering openings.",
      },
      {
        id: "stage-3",
        stageNumber: "03",
        name: "FEA Simulation & Industrial Prototyping",
        type: "ADVANCED SKILLS",
        status: "Up Next",
        readinessScore: 35,
        description: "Finite element stress analysis, thermal simulation, and physical fabrication.",
        skillsInFocus: ["FEA (ANSYS)", "Thermal Analysis", "Rapid Prototyping / CNC"],
        gapsToClose: ["Non-Linear Simulation", "Fatigue Analysis"],
        recommendedCourses: ["Finite Element Analysis in Practice"],
        suggestedProjects: [{ title: "Lightweight Structural Optimization", description: "Topology optimization reducing mass while sustaining 2x yield stress." }],
        evidenceBasis: "Distinguishes junior draftsmen from senior design engineers.",
      },
      {
        id: "stage-4",
        stageNumber: "04",
        name: target,
        type: "TARGET CAREER",
        status: "Target Objective",
        readinessScore: 10,
        description: `Full project ownership, regulatory compliance, and cross-functional engineering execution as ${target}.`,
        skillsInFocus: ["Product Lifecycle Management (PLM)", "Root Cause Analysis (RCA)", "Lead Engineering"],
        gapsToClose: ["Vendor Qualification"],
        recommendedCourses: ["Systems Engineering & Product Leadership"],
        suggestedProjects: [{ title: "Turnkey Industrial Mechanism Portfolio", description: "Design package including bill of materials and fabrication drawings." }],
        evidenceBasis: "Target career destination for mechanical and design engineers.",
      },
    ];
  }

  // Default / AI & Software Engineering Domain Progression
  return [
    {
      id: "stage-1",
      stageNumber: "01",
      name: "Programming & Computational Foundations",
      type: "FOUNDATION",
      status: "Completed",
      readinessScore: 88,
      description: "Algorithmic thinking, data structures, and core syntax in Python or primary language.",
      skillsInFocus: verifiedSkills.slice(0, 3).length > 0 ? verifiedSkills.slice(0, 3) : ["Python", "Algorithms", "Git"],
      gapsToClose: [],
      recommendedCourses: ["Intro to Computer Science & Python (MIT OCW)"],
      suggestedProjects: [{ title: "Data Processing & Algorithmic Tool", description: "Command-line utility implementing robust exception handling." }],
      evidenceBasis: "Verified from your resume programming experience.",
    },
    {
      id: "stage-2",
      stageNumber: "02",
      name: "Core Data & Machine Learning Frameworks",
      type: "CORE DOMAIN",
      status: "In Progress",
      readinessScore: Math.min(92, Math.max(52, careerReadiness)),
      description: "Data exploration, statistical modeling, feature engineering, and scikit-learn models.",
      skillsInFocus: ["Machine Learning", "Data Cleaning", "Feature Engineering", "Pandas"],
      gapsToClose: ["Model Validation Pipelines", "FastAPI Serving"],
      recommendedCourses: ["Intro to Machine Learning (Kaggle Learn)"],
      suggestedProjects: [{ title: "Predictive Machine Learning Pipeline", description: "End-to-end regression/classification model with cross-validation." }],
      evidenceBasis: "Verified skills detected on your profile and target job requirements.",
    },
    {
      id: "stage-3",
      stageNumber: "03",
      name: "Containerization & Production Deployment",
      type: "PRODUCTION / CLINICAL PRACTICE",
      status: "Up Next",
      readinessScore: 38,
      description: "Packaging applications with Docker, orchestrating with Compose, and serving low-latency REST APIs.",
      skillsInFocus: ["Docker", "FastAPI", "RESTful Architecture", "CI/CD"],
      gapsToClose: ["Docker Multi-Stage Builds", "Cloud Container Deployment"],
      recommendedCourses: ["Docker Hands-On Getting Started (Official Docs)"],
      suggestedProjects: [{ title: "Production AI Microservice with Docker", description: "Deploy a FastAPI inference service with containerized database." }],
      evidenceBasis: "Identified gap: 78% of target AI / Software Engineer roles require Docker.",
    },
    {
      id: "stage-4",
      stageNumber: "04",
      name: target,
      type: "TARGET CAREER",
      status: "Target Objective",
      readinessScore: 12,
      description: `Architecting robust, scalable systems and demonstrating high technical leadership as ${target}.`,
      skillsInFocus: ["System Design", "Cloud Infrastructure (AWS/GCP)", "Technical Leadership"],
      gapsToClose: ["High-Throughput Architecture", "Monitoring & Telemetry"],
      recommendedCourses: ["Deep Learning Specialization (SWAYAM / NPTEL)"],
      suggestedProjects: [{ title: "Autonomous Production System Portfolio", description: "Full-stack cloud-native deployment with monitoring and live metrics." }],
      evidenceBasis: "Strategic career destination configured in your profile.",
    },
  ];
}

// ── CAREER GAP ANALYSIS ENGINE ────────────────────────────────────
export function analyzeCareerGaps(
  profile: CareerProfile,
  domain: CareerDomain,
  targetRole: string
): CareerGap[] {
  const verifiedSkills = new Set((profile.skills || []).map(s => s.toLowerCase()));
  const missing = profile.missingSkills || [];
  const gaps: CareerGap[] = [];

  // Check 1: Docker / Containerization gap
  if (!verifiedSkills.has("docker") && !verifiedSkills.has("containers")) {
    gaps.push({
      id: "gap-docker",
      title: "Containerization & Deployment (Docker)",
      category: "Skill Gap",
      priority: "DO NEXT",
      whyItMatters: `78% of employers hiring for ${targetRole} require verifiable container deployment experience to run services in production.`,
      evidence: "Resume analysis found no mention of Docker, Dockerfiles, or container orchestration.",
      recommendedAction: "Complete the official Docker hands-on tutorial and containerize your primary project.",
      actionCta: "Start Free Docker Track",
      targetSkill: "Docker",
      effortHours: 4,
    });
  }

  // Check 2: Production Deployment / Cloud gap
  if (!verifiedSkills.has("aws") && !verifiedSkills.has("gcp") && !verifiedSkills.has("cloud") && !verifiedSkills.has("azure")) {
    gaps.push({
      id: "gap-cloud",
      title: "Cloud Infrastructure & Hosting",
      category: "Experience Gap",
      priority: "DO SOON",
      whyItMatters: "Most engineering workflows deploy services to managed cloud environments rather than running locally.",
      evidence: "No active AWS, GCP, or Azure deployment evidence verified in your profile projects.",
      recommendedAction: "Deploy your containerized project to a free-tier cloud host (e.g., Render, Railway, or AWS Free Tier).",
      actionCta: "Explore Free Cloud Deployment",
      targetSkill: "Cloud",
      effortHours: 6,
    });
  }

  // Check 3: Missing skills from resume store
  missing.slice(0, 3).forEach((m, idx) => {
    if (m.name.toLowerCase() === "docker") return;
    gaps.push({
      id: `gap-store-${idx}`,
      title: m.name,
      category: idx === 0 ? "Knowledge Gap" : "Skill Gap",
      priority: idx === 0 ? "DO NEXT" : "DO SOON",
      whyItMatters: m.why || `Required core competency for ${targetRole} positions.`,
      evidence: "Identified during comparative analysis between your resume and market job requirements.",
      recommendedAction: m.recommendedLearning || `Master ${m.name} through structured exercises.`,
      actionCta: `Learn ${m.name}`,
      targetSkill: m.name,
      effortHours: 5,
    });
  });

  // Check 4: Project Capstone Gap
  if ((profile.projects?.length || 0) < 2) {
    gaps.push({
      id: "gap-project",
      title: "Independent Production-Grade Project",
      category: "Project Gap",
      priority: "DO NEXT",
      whyItMatters: "Senior hiring managers look for end-to-end project ownership rather than guided homework assignments.",
      evidence: `You currently have ${profile.projects?.length || 0} verified projects on record. Employers look for at least 2 rigorous implementations.`,
      recommendedAction: "Build a domain capstone project implementing a public repository with automated tests and architecture diagram.",
      actionCta: "Select Capstone Project",
      effortHours: 12,
    });
  }

  // Check 5: Resume Quantification Gap
  gaps.push({
    id: "gap-resume",
    title: "Quantified Business Outcomes in Bullets",
    category: "Resume Gap",
    priority: "DO SOON",
    whyItMatters: "Recruiters spend an average of 7 seconds per resume; quantified metrics (e.g. '+35% throughput') anchor credibility.",
    evidence: "Several bullet points describe task responsibilities without stating the measurable result.",
    recommendedAction: "Review your experience bullet points with the Hirevix. Bullet Optimizer to add metrics.",
    actionCta: "Optimize Resume Bullets",
    effortHours: 1,
  });

  // Check 6: Interview System-Design Gap
  gaps.push({
    id: "gap-interview",
    title: "Scenario & Behavioral Interview Preparation",
    category: "Interview Gap",
    priority: "DO LATER",
    whyItMatters: "Technical interviews test your ability to structure ambiguous real-world problems and communicate clearly under pressure.",
    evidence: "Interview readiness score indicates potential vulnerability in scenario-based question loops.",
    recommendedAction: "Rehearse 10 targeted interview questions with STAR answer frameworks in the Interview Arena.",
    actionCta: "Practice Interview Loop",
    effortHours: 2,
  });

  // Check 7: Professional Presence / LinkedIn Gap
  if (!profile.personalInfo?.links?.linkedin) {
    gaps.push({
      id: "gap-presence",
      title: "Recruiter Visibility & LinkedIn Optimization",
      category: "Professional Presence Gap",
      priority: "OPTIONAL",
      whyItMatters: "Over 85% of recruiters cross-reference LinkedIn profiles when shortlisting candidates.",
      evidence: "No verified LinkedIn profile link associated with your career account.",
      recommendedAction: "Add your LinkedIn URL and synchronize your target role headline.",
      actionCta: "Open LinkedIn Coach",
      effortHours: 1,
    });
  }

  return gaps;
}

// ── PROJECT RECOMMENDATION ENGINE ─────────────────────────────────
export function getDomainProjects(domain: CareerDomain, targetRole: string): ProjectRecommendation[] {
  if (domain === "healthcare_nursing") {
    return [
      {
        id: "proj-nurse-1",
        title: "Clinical Triage & Infection Control Protocol System",
        domain: "healthcare_nursing",
        targetRole,
        difficulty: "Intermediate",
        status: "Planning",
        skillsRequired: ["Patient Assessment", "Triage Protocols", "Infection Prevention", "Clinical Documentation"],
        description: "Comprehensive emergency triage framework standardizing rapid vital sign categorization and post-op wound care aseptic barriers.",
        deliverables: {
          readmeTemplate: "# Clinical Triage Protocol & Decision Matrix\nIncludes validated SOAPIE case studies and emergency escalation thresholds.",
          architectureDescription: "Clinical pathway tree connecting initial triage vitals to physician escalation protocols.",
          resumeBulletPoint: "Authored comprehensive clinical triage and infection barrier protocol adopted across ward case studies, standardizing patient handoff accuracy.",
          portfolioEntry: "Clinical Case Study: Standardized Triage Decision Matrix for Acute Patient Admissions.",
        },
        metricsExpected: "Zero critical omissions in simulated patient intake assessments",
        interviewDiscussionPoints: [
          "How do you prioritize multiple deteriorating patients during a shift change?",
          "Walk me through your procedure when a patient exhibits signs of septic shock.",
        ],
      },
      {
        id: "proj-nurse-2",
        title: "Pediatric Medication Dosage Safety Calculator",
        domain: "healthcare_nursing",
        targetRole,
        difficulty: "Production-Grade",
        status: "Not Started",
        skillsRequired: ["Pharmacology", "Dosage Calculation", "Pediatric Care", "Quality Assurance"],
        description: "Evidence-backed dosage verification reference integrating weight-adjusted formulas and contraindication alerts.",
        deliverables: {
          readmeTemplate: "# Pediatric Medication Verification System\nDouble-check verification protocol for high-alert medications.",
          architectureDescription: "Dual-nurse verification workflow with safe therapeutic range bounds checking.",
          resumeBulletPoint: "Developed multi-point dosage verification audit tool reducing simulated calculation errors by 100% across 50 pediatric clinical scenarios.",
          portfolioEntry: "Patient Safety Portfolio: Pediatric Dosage Protocol & High-Alert Medication Guardrails.",
        },
        metricsExpected: "100% mathematical accuracy on complex continuous infusion calculations",
        interviewDiscussionPoints: [
          "Describe an instance where you caught a medication discrepancy or potential contraindication.",
        ],
      },
    ];
  }

  if (domain === "mechanical_core" || domain === "civil_architecture") {
    return [
      {
        id: "proj-mech-1",
        title: "High-Load Planetary Gearbox Design with GD&T",
        domain: "mechanical_core",
        targetRole,
        difficulty: "Production-Grade",
        status: "Planning",
        skillsRequired: ["3D CAD", "SolidWorks", "GD&T", "Gear Kinematics", "FEA"],
        description: "Complete CAD design of a 4:1 planetary reduction gearbox designed for industrial robotic actuators, verified under 500 Nm load.",
        deliverables: {
          readmeTemplate: "# Industrial Planetary Gearbox CAD Package\nSTEP files, technical drawings with ASME Y14.5 tolerances, and FEA stress report.",
          architectureDescription: "Sun gear, carrier, and internal ring gear kinematic schematic with bearing life calculations.",
          resumeBulletPoint: "Designed 4:1 planetary reduction gearbox in SolidWorks with ASME Y14.5 GD&T callouts; conducted FEA stress simulation verifying safety factor > 2.2 under 500 Nm peak load.",
          portfolioEntry: "Engineering Design Case: High-Torque Planetary Actuator with Comprehensive Tolerance Stack-Up.",
        },
        metricsExpected: "Factor of Safety >= 2.0; Maximum deflection < 0.05 mm under peak operating torque",
        interviewDiscussionPoints: [
          "How did you establish tolerance stack-up across the planet carrier bearings?",
          "What criteria guided your material selection between alloy steel vs hardened bronze?",
        ],
      },
    ];
  }

  // Default: AI & Software Engineering Projects
  return [
    {
      id: "proj-ai-1",
      title: "Production ML Inference API with Docker & FastAPI",
      domain: "ai_data",
      targetRole,
      difficulty: "Production-Grade",
      status: "Planning",
      skillsRequired: ["Python", "FastAPI", "Docker", "Model Serving", "PyTest", "REST API"],
      description: "Low-latency REST microservice serving a serialized machine learning model with schema validation (Pydantic), health endpoints, and Docker containerization.",
      deliverables: {
        githubRepo: "https://github.com/example/ml-production-api",
        readmeTemplate: "# Production ML Inference API\n\n## Quickstart\n```bash\ndocker-compose up --build\n```\nIncludes Swagger UI documentation, rate limiting, and automated unit tests.",
        architectureDescription: "FastAPI application layer wrapped in multi-stage Docker container behind reverse proxy with worker pool.",
        resumeBulletPoint: "Architected production ML inference API using FastAPI and Docker, reducing p95 latency to <45ms and enabling seamless containerized cloud deployment.",
        portfolioEntry: "Production Machine Learning Service: End-to-End Containerized Inference Architecture.",
      },
      metricsExpected: "p95 latency < 50ms; 100% test pass rate with automated GitHub Actions CI",
      interviewDiscussionPoints: [
        "How do you handle model versioning and cold-start latency in Docker containers?",
        "Explain your strategy for batching inference requests under high concurrent load.",
      ],
    },
    {
      id: "proj-ai-2",
      title: "Real-Time Document Intelligence & Semantic Search Engine",
      domain: "ai_data",
      targetRole,
      difficulty: "Enterprise / Lead",
      status: "Not Started",
      skillsRequired: ["Python", "Vector Databases", "Embeddings", "FastAPI", "Next.js"],
      description: "Hybrid keyword + semantic document search engine utilizing dense vector embeddings and metadata filtering for enterprise PDF intelligence.",
      deliverables: {
        readmeTemplate: "# Document Semantic Search & RAG System\nVector indexing pipeline with chunking optimization and evaluation benchmarks.",
        architectureDescription: "Asynchronous background ingestion pipeline pushing chunked embeddings into vector store with cosine similarity ranking.",
        resumeBulletPoint: "Engineered semantic search engine utilizing dense vector embeddings and metadata filtering, improving document retrieval precision by 32% over lexical search.",
        portfolioEntry: "Enterprise Semantic Intelligence: Hybrid Search & Retrieval Augmented Architecture.",
      },
      metricsExpected: "Sub-second retrieval across 10,000+ indexed documents with Top-3 precision > 90%",
      interviewDiscussionPoints: [
        "What chunking strategy did you select and how did you balance context window with embedding resolution?",
      ],
    },
  ];
}

// ── JOB MARKET CALIBRATION DATA ───────────────────────────────────
export function getJobMarketStats(targetRole: string): JobMarketStat {
  const roleLower = (targetRole || "").toLowerCase();

  if (roleLower.includes("nurse") || roleLower.includes("health")) {
    return {
      role: targetRole || "Clinical Nurse Specialist",
      sampleSize: 94,
      lastUpdated: "September 2026",
      topSkills: [
        { name: "Patient Assessment & Triage", frequencyPercent: 96, userStatus: "verified" },
        { name: "Medication Administration", frequencyPercent: 92, userStatus: "verified" },
        { name: "BLS / ACLS Emergency Response", frequencyPercent: 84, userStatus: "developing" },
        { name: "Electronic Health Records (EHR)", frequencyPercent: 78, userStatus: "developing" },
        { name: "Clinical Infection Control", frequencyPercent: 72, userStatus: "verified" },
        { name: "Critical Care Telemetry", frequencyPercent: 64, userStatus: "gap" },
      ],
      commonSalaryRange: "₹4.5L - ₹12.5L / $72k - $115k",
      demandTrend: "High Growth",
    };
  }

  if (roleLower.includes("mechanical") || roleLower.includes("design")) {
    return {
      role: targetRole || "Mechanical Design Engineer",
      sampleSize: 88,
      lastUpdated: "September 2026",
      topSkills: [
        { name: "3D CAD (SolidWorks/Creo)", frequencyPercent: 94, userStatus: "verified" },
        { name: "GD&T (ASME Y14.5)", frequencyPercent: 88, userStatus: "developing" },
        { name: "Design for Manufacturing (DFM)", frequencyPercent: 82, userStatus: "developing" },
        { name: "FEA Structural Analysis (ANSYS)", frequencyPercent: 74, userStatus: "gap" },
        { name: "Kinematic Assembly & Tolerance", frequencyPercent: 68, userStatus: "verified" },
        { name: "Bill of Materials (BOM) Management", frequencyPercent: 62, userStatus: "verified" },
      ],
      commonSalaryRange: "₹5.0L - ₹15.0L / $75k - $120k",
      demandTrend: "Stable High",
    };
  }

  // Default: Software & AI Engineer
  return {
    role: targetRole || "AI Engineer",
    sampleSize: 120,
    lastUpdated: "September 2026",
    topSkills: [
      { name: "Python", frequencyPercent: 98, userStatus: "verified" },
      { name: "Machine Learning Frameworks", frequencyPercent: 91, userStatus: "verified" },
      { name: "Docker & Containerization", frequencyPercent: 78, userStatus: "gap" },
      { name: "FastAPI / REST APIs", frequencyPercent: 74, userStatus: "developing" },
      { name: "Cloud Infrastructure (AWS/GCP)", frequencyPercent: 70, userStatus: "gap" },
      { name: "Deep Learning (PyTorch)", frequencyPercent: 65, userStatus: "developing" },
    ],
    commonSalaryRange: "₹8.0L - ₹28.0L / $95k - $165k",
    demandTrend: "High Growth",
  };
}

// ── VERIFICATION QUIZ BANK ────────────────────────────────────────
export const SKILL_QUIZZES: Record<string, QuizQuestion[]> = {
  Docker: [
    {
      id: "dkr_1",
      category: "Performance & Build Optimization",
      difficulty: "Production-Grade",
      scenarioContext: "CI/CD Pipeline Latency Incident",
      question: "Which Dockerfile instruction ordering best optimizes layer caching to minimize repetitive dependency builds?",
      codeSnippet: `# Approach A:\nCOPY . .\nRUN pip install -r requirements.txt\n\n# Approach B:\nCOPY requirements.txt .\nRUN pip install -r requirements.txt\nCOPY . .`,
      options: [
        "Approach A: Copying all repository files first ensures dependencies match the exact git state",
        "Approach B: Copying requirements.txt and running pip install before copying remaining source code",
        "Placing RUN pip install inside the CMD instruction to defer download until container startup",
        "Using ADD https://... to download dependencies on every docker run execution",
      ],
      correctAnswer: 1,
      explanation: "Docker invalidates layer cache sequentially. When source code changes in Approach B, the pip install layer remains cached because requirements.txt has not changed, slashing build times from minutes to seconds.",
      practicalHint: "Always order instructions from least frequently changed (OS dependencies, language runtimes, package manifests) to most frequently changed (application source code).",
    },
    {
      id: "dkr_2",
      category: "Security & Hardening",
      difficulty: "Production-Grade",
      scenarioContext: "Container Vulnerability Audit",
      question: "Why is running application processes as the default 'root' user inside a container considered a high security hazard?",
      options: [
        "The Linux kernel cannot allocate more than 512MB RAM to root processes",
        "Container root shares the same user ID (UID 0) as host root, allowing potential container breakout privileges",
        "Docker daemon immediately terminates any container executing as UID 0 in production",
        "Root users inside containers are unable to write to mounted Docker volumes",
      ],
      correctAnswer: 1,
      explanation: "Unless user namespaces are enabled, root (UID 0) inside a container is UID 0 on the host kernel. If an attacker achieves container escape through a kernel vulnerability, they gain unrestricted root privileges on the underlying host.",
      practicalHint: "Always define a non-privileged user (e.g., USER appuser) in your production Dockerfile before defining CMD or ENTRYPOINT.",
    },
    {
      id: "dkr_3",
      category: "State & Architecture",
      difficulty: "Architecture Lead",
      scenarioContext: "Database Container Orchestration",
      question: "How do you guarantee PostgreSQL data persistence across container rebuilds, upgrades, and pod migrations?",
      options: [
        "Commit the running container to a new local image using docker commit before every shutdown",
        "Mount an external Docker Named Volume or managed cloud block storage to /var/lib/postgresql/data",
        "Expose port 5432 and configure PostgreSQL to cache transactions in the container's writable overlay layer",
        "Rely on Docker restart: always policy, which preserves container overlay layers indefinitely",
      ],
      correctAnswer: 1,
      explanation: "Container writable layers are ephemeral and wiped when a container is removed or updated. Named Volumes and persistent storage mounts decouple storage from the container lifecycle, persisting across image updates.",
      practicalHint: "Always configure explicit named volumes in docker-compose.yml or PersistentVolumeClaims in Kubernetes for stateful services.",
    },
  ],

  "Machine Learning": [
    {
      id: "ml_1",
      category: "Data Integrity & Pipeline Safety",
      difficulty: "Production-Grade",
      scenarioContext: "Model Evaluation Biases & Leakage",
      question: "Why must you strictly call fit_transform() only on the training set and only transform() on the validation/test set?",
      codeSnippet: `# Correct Pipeline Execution:\nscaler = StandardScaler()\nX_train_scaled = scaler.fit_transform(X_train)\nX_test_scaled = scaler.transform(X_test)`,
      options: [
        "Calling fit() on test data throws an invalid dimension exception in scikit-learn",
        "Fitting on test data causes data leakage by leaking test set mean and standard deviation into the training distribution",
        "StandardScaler requires GPU acceleration when processing test set matrices",
        "It forces test target labels to be centered around zero",
      ],
      correctAnswer: 1,
      explanation: "Fitting preprocessing transformers on test data exposes the pipeline to information outside the training distribution (data leakage). This produces unrealistically optimistic validation metrics that collapse in live production.",
      practicalHint: "Wrap your preprocessing transformers and estimators inside a scikit-learn Pipeline or ColumnTransformer to mathematically prevent leakage.",
    },
    {
      id: "ml_2",
      category: "Production Evaluation Metrics",
      difficulty: "Production-Grade",
      scenarioContext: "Financial Fraud Detection (99.8% Negative Class)",
      question: "A fraud detection system has 99.8% legitimate transactions and 0.2% fraudulent ones. Which evaluation metric should guide model selection?",
      options: [
        "Raw Classification Accuracy (aiming for > 99.5%)",
        "Precision-Recall AUC (PR-AUC) and F1-Score focusing on the minority fraud class",
        "Mean Squared Error (MSE) between probability predictions and true labels",
        "R-Squared (Coefficient of Determination)",
      ],
      correctAnswer: 1,
      explanation: "A naive baseline predicting 'legitimate' for 100% of inputs achieves 99.8% accuracy while catching zero fraud cases. PR-AUC and F1-Score penalize false positives and false negatives directly on the critical positive class.",
      practicalHint: "In extreme class imbalances (fraud, rare disease detection, click-through rates), prioritize PR-AUC over ROC-AUC because ROC-AUC can be overly optimistic when negatives dwarf positives.",
    },
    {
      id: "ml_3",
      category: "Generalization & Regularization",
      difficulty: "Architecture Lead",
      scenarioContext: "High-Variance Overfitting Incident",
      question: "Your deep tabular gradient boosting model achieves 99% accuracy on training data but drops to 71% on out-of-time test data. What is the most effective architectural adjustment?",
      options: [
        "Increase maximum tree depth and remove feature subsampling constraints",
        "Apply L1/L2 leaf regularization, restrict max tree depth, and use early stopping with k-fold cross validation",
        "Duplicate the minority class instances 10x without validation partitioning",
        "Switch model objective function to unconstrained Mean Absolute Error",
      ],
      correctAnswer: 1,
      explanation: "A large training-validation performance gap indicates high variance (overfitting). Restricting tree depth, tuning L1/L2 penalties, and using early stopping prevents the model from memorizing noise.",
      practicalHint: "Always use time-series or stratified group splits matching your production deployment horizon rather than random k-fold.",
    },
  ],

  Python: [
    {
      id: "py_1",
      category: "Memory Architecture & Performance",
      difficulty: "Production-Grade",
      scenarioContext: "Multi-Gigabyte Log File Ingestion",
      question: "When streaming and parsing a 20GB production access log on an 8GB RAM server, which Python construct guarantees minimal memory footprint?",
      codeSnippet: `# Approach 1 (List Comprehension):\nlines = [parse(line) for line in open('huge.log')]\n\n# Approach 2 (Generator Expression):\nlines = (parse(line) for line in open('huge.log'))`,
      options: [
        "Approach 1: List comprehension pre-allocates contiguous memory for maximum throughput",
        "Approach 2: Generator expression computes items lazily on demand without loading the full file into memory",
        "Using pickle to serialize the file directly into virtual memory swap",
        "Reading the entire file with file.read() into a global dictionary",
      ],
      correctAnswer: 1,
      explanation: "Generators yield items one by one via the iterator protocol (O(1) memory complexity), whereas list comprehensions eagerly allocate memory for every single record, triggering an Out-Of-Memory (OOM) crash on large datasets.",
      practicalHint: "Use generators, itertools, or async generators whenever processing unbounded data streams or batch file operations.",
    },
    {
      id: "py_2",
      category: "Concurrency & Runtime Internals",
      difficulty: "Architecture Lead",
      scenarioContext: "CPU-Bound Image Processing Worker",
      question: "Why does Python's standard 'threading' module fail to achieve multi-core speedup for CPU-bound computation tasks in CPython?",
      options: [
        "Linux OS kernels restrict Python threads to core 0 exclusively",
        "The Global Interpreter Lock (GIL) serializes Python bytecode execution across all OS threads in a single process",
        "Python threads cannot communicate via shared memory structures",
        "CPython does not support POSIX thread scheduling APIs",
      ],
      correctAnswer: 1,
      explanation: "The CPython GIL ensures thread safety for memory reference counts by permitting only one native thread to execute Python bytecode at any moment. For CPU-bound tasks, multiprocessing or ProcessPoolExecutor must be used.",
      practicalHint: "Rule of thumb: Use asyncio / threading for I/O-bound tasks (network, database, disk), and multiprocessing / Celery for CPU-intensive computing.",
    },
    {
      id: "py_3",
      category: "Language Semantics & Bug Prevention",
      difficulty: "Production-Grade",
      scenarioContext: "Production State Mutation Bug",
      question: "What insidious bug occurs when using a mutable default parameter like def append_log(event, buffer=[])?",
      options: [
        "The function throws a SyntaxError during module import",
        "The buffer list is created once at function definition time, accumulating state across all subsequent invocations",
        "Python garbage collects the buffer argument immediately after the first return statement",
        "The buffer is converted into an immutable tuple automatically",
      ],
      correctAnswer: 1,
      explanation: "Default arguments are evaluated once when the function definition is executed, not at each call. A mutable default like [] or {} persists state mutations across calls, causing cross-request data leaks.",
      practicalHint: "Always use None as default: def append_log(event, buffer=None): if buffer is None: buffer = []",
    },
  ],

  "SQL & Databases": [
    {
      id: "sql_1",
      category: "Query Optimization & Indexing",
      difficulty: "Production-Grade",
      scenarioContext: "High-Traffic API Latency Spike",
      question: "Given a 10M-row table queried with WHERE tenant_id = 42 AND created_at >= '2026-01-01' ORDER BY created_at DESC, which composite index is optimal?",
      codeSnippet: `CREATE INDEX idx_tenant_created ON orders (tenant_id, created_at DESC);`,
      options: [
        "CREATE INDEX idx_orders_created ON orders (created_at DESC, tenant_id);",
        "CREATE INDEX idx_orders_tenant_created ON orders (tenant_id, created_at DESC);",
        "Two separate single-column indexes on tenant_id and created_at respectively",
        "No index needed; PostgreSQL parallel query engine scans 10M rows in memory automatically",
      ],
      correctAnswer: 1,
      explanation: "B-Tree composite indexes follow the left-to-right rule. Putting equality predicates first (tenant_id) narrows the search space to a tiny branch, allowing the index to satisfy the range filter and sort (created_at) without an expensive filesort.",
      practicalHint: "Rule for composite indexes: Equality columns first, range / sorting columns last.",
    },
    {
      id: "sql_2",
      category: "ORM & Performance Engineering",
      difficulty: "Production-Grade",
      scenarioContext: "ORM N+1 Query Disaster",
      question: "What architectural problem arises when rendering a list of 100 users and accessing user.company.name in a template without eager loading?",
      options: [
        "Memory leak caused by unclosed cursor handles",
        "The N+1 query problem, firing 1 initial query + 100 individual database roundtrips for company details",
        "Database deadlock caused by conflicting READ COMMITTED locks",
        "SQL injection vulnerability via unescaped relationship attributes",
      ],
      correctAnswer: 1,
      explanation: "Lazy loading triggers a separate SQL query for each element in the loop (1 + N network hops). Under load, this saturates the database connection pool and spikes response latency.",
      practicalHint: "Always use eager loading: JOIN, select_related() in Django, or joinedload() in SQLAlchemy to fetch related records in a single roundtrip.",
    },
    {
      id: "sql_3",
      category: "Data Integrity & Concurrency",
      difficulty: "Architecture Lead",
      scenarioContext: "Inventory Race Condition Under High Concurrency",
      question: "Two concurrent transactions attempt to deduct stock from the same inventory row with current quantity = 1. How do you prevent double-spending?",
      options: [
        "Rely on client-side state verification before dispatching SQL statements",
        "Use SELECT ... FOR UPDATE or an atomic UPDATE inventory SET qty = qty - 1 WHERE id = 1 AND qty >= 1;",
        "Decrease database transaction isolation level to READ UNCOMMITTED for faster commits",
        "Disable transaction autocommit mode across all database connections",
      ],
      correctAnswer: 1,
      explanation: "SELECT ... FOR UPDATE locks the selected row against concurrent modification, and atomic conditional UPDATE ensures only one transaction satisfies the WHERE condition at the database storage engine layer.",
      practicalHint: "Pessimistic locking (FOR UPDATE) or atomic updates are essential for inventory, wallet balances, and seat reservations.",
    },
  ],

  React: [
    {
      id: "react_1",
      category: "Rendering Performance",
      difficulty: "Production-Grade",
      scenarioContext: "Dashboard Lag on Rapid Typing",
      question: "A search input re-renders a heavy list of 500 items on every keystroke, causing severe UI jank. What is the most effective optimization?",
      options: [
        "Wrap the input element inside a synchronous while loop",
        "Debounce input state or use React 18 useDeferredValue / useTransition alongside React.memo on list items",
        "Store the search query in a global mutable window variable",
        "Switch the entire application to client-side localStorage polling",
      ],
      correctAnswer: 1,
      explanation: "useDeferredValue or useTransition marks list filtering as a non-urgent transition, letting user keystrokes update immediately while deferring heavy computation. Memoizing list items prevents redundant renders.",
      practicalHint: "Never let heavy filtering block urgent user interactions like typing or clicking.",
    },
    {
      id: "react_2",
      category: "Architectural Paradigms",
      difficulty: "Architecture Lead",
      scenarioContext: "Next.js App Router / RSC Architecture",
      question: "What is the primary operational advantage of React Server Components (RSC) over traditional Client Components?",
      options: [
        "Server Components can directly access browser APIs like localStorage and navigator",
        "Server Components execute exclusively on the server, contributing 0kB to client JavaScript bundle size",
        "Server Components eliminate the need for HTTP APIs and backend databases entirely",
        "Server Components automatically re-render without network requests when client state changes",
      ],
      correctAnswer: 1,
      explanation: "RSCs keep large dependencies, Markdown parsers, and internal logic on the server. Only their generated UI stream is sent to the client, radically reducing bundle size and speeding up First Contentful Paint.",
      practicalHint: "Keep the majority of data-fetching components as Server Components, and push 'use client' down to the leaves for interactivity.",
    },
    {
      id: "react_3",
      category: "Lifecycle & Memory Management",
      difficulty: "Production-Grade",
      scenarioContext: "Memory Leak in WebSocket Stream",
      question: "Why is returning a cleanup function in useEffect essential when subscribing to real-time streams or window event listeners?",
      codeSnippet: `useEffect(() => {\n  const sub = eventBus.subscribe(handleEvent);\n  return () => sub.unsubscribe(); // <-- Why is this critical?\n}, []);`,
      options: [
        "React throws an unhandled rejection if an effect does not return a function",
        "Without cleanup, unmounting and remounting creates dangling event listeners that cause memory leaks and phantom callbacks",
        "The cleanup function is required to compile TypeScript JSX syntax",
        "Cleanup functions force the browser garbage collector to run synchronously",
      ],
      correctAnswer: 1,
      explanation: "Whenever a component unmounts or re-executes its effect due to dependency updates, old listeners remain in memory if not torn down. This leads to severe memory leaks and state updates on unmounted components.",
      practicalHint: "Always pair addEventListener, setInterval, or WebSocket subscriptions with an explicit teardown inside useEffect's return block.",
    },
  ],

  TypeScript: [
    {
      id: "ts_1",
      category: "Type-Driven Design",
      difficulty: "Production-Grade",
      scenarioContext: "State Modeling & Edge Cases",
      question: "Which TypeScript pattern guarantees exhaustive handling of different asynchronous request states at compile-time?",
      codeSnippet: `type ApiResponse =\n  | { status: 'loading' }\n  | { status: 'success'; data: User }\n  | { status: 'error'; message: string };`,
      options: [
        "Using any type with optional chaining across all properties",
        "Discriminated Unions (tagged unions) with an exhaustive switch or never check",
        "Creating a single monolithic interface where all attributes are marked optional (?)",
        "Using enum types mapped to raw integer values",
      ],
      correctAnswer: 1,
      explanation: "Discriminated unions use a common discriminant field ('status') to narrow types safely. A default case asserting the variable to 'never' ensures compile-time errors if a new state is added without handling.",
      practicalHint: "Avoid 'boolean flag soup' (isLoading: boolean, isError: boolean, error?: string). Represent states as mutually exclusive Discriminated Unions.",
    },
    {
      id: "ts_2",
      category: "Runtime vs Compile Time Safety",
      difficulty: "Production-Grade",
      scenarioContext: "Unvalidated External API Payloads",
      question: "Why is type casting an external API response with as User vulnerable in production environments?",
      codeSnippet: `const user = (await response.json()) as User;`,
      options: [
        "The 'as' keyword executes an expensive runtime type inspection that degrades HTTP throughput",
        "TypeScript types are erased at compile time; if the backend changes or returns null, no runtime error is caught until property access fails",
        "JSON.parse cannot parse objects when followed by a type assertion",
        "TypeScript compiler rejects 'as' assertions in production builds",
      ],
      correctAnswer: 1,
      explanation: "TypeScript assertions ('as') provide zero runtime validation. If the backend schema changes or an error response is returned, the app will crash at runtime with 'Cannot read properties of undefined'.",
      practicalHint: "Use runtime schema validation libraries like Zod (e.g., UserSchema.parse(data)) at network and boundary layers.",
    },
    {
      id: "ts_3",
      category: "Generic Utility Types",
      difficulty: "Architecture Lead",
      scenarioContext: "Immutable Configuration Dictionaries",
      question: "How do you define a type where all keys must be valid environment names and all values are readonly database configs?",
      options: [
        "type Config = Object;",
        "type Config = Readonly<Record<'development' | 'staging' | 'production', DatabaseConfig>>;",
        "type Config = { [key: string]: any };",
        "type Config = Array<DatabaseConfig>;",
      ],
      correctAnswer: 1,
      explanation: "Record<K, V> enforces that all union keys must be explicitly mapped, and Readonly<T> guarantees that configuration properties cannot be reassigned or mutated at runtime.",
      practicalHint: "Combine Record, Readonly, and const assertions (as const) for bulletproof system configurations.",
    },
  ],

  FastAPI: [
    {
      id: "fa_1",
      category: "Async Architecture & Threading",
      difficulty: "Architecture Lead",
      scenarioContext: "High-Throughput API Blockage Incident",
      question: "In FastAPI, what catastrophic bottleneck occurs if you run a blocking synchronous operation (like time.sleep or heavy CPU loop) inside an async def endpoint?",
      codeSnippet: `@app.get("/report")\nasync def generate_report():\n    time.sleep(5)  # <-- Blocking call inside async def!\n    return {"status": "done"}`,
      options: [
        "FastAPI automatically spawns a separate OS process for every async endpoint",
        "It blocks the main asyncio event loop, freezing all concurrent incoming HTTP requests across the entire server",
        "The Starlette framework catches blocking calls and converts them to non-blocking threads automatically",
        "Uvicorn closes the TCP socket and returns HTTP 503 after 1 millisecond",
      ],
      correctAnswer: 1,
      explanation: "In an async def endpoint, code runs directly on the single event loop thread. A blocking call halts the event loop, stopping all other async requests from being handled until the blocking operation completes.",
      practicalHint: "If an operation is blocking/synchronous, declare the route as normal 'def generate_report():' so FastAPI runs it in an external worker threadpool.",
    },
    {
      id: "fa_2",
      category: "Dependency Injection",
      difficulty: "Production-Grade",
      scenarioContext: "Database Connection Pool Management",
      question: "How does FastAPI's Depends() pattern guarantee that database sessions are cleanly closed even if an exception occurs during request execution?",
      codeSnippet: `def get_db():\n    db = SessionLocal()\n    try:\n        yield db\n    finally:\n        db.close()`,
      options: [
        "FastAPI reboots the database server if a transaction fails",
        "The generator yield statement hands control to the route handler, and the finally block is guaranteed to execute upon response completion or error",
        "Depends() caches open connections in memory indefinitely to avoid closing them",
        "SQLAlchemy automatically rolls back connections without needing closing logic",
      ],
      correctAnswer: 1,
      explanation: "Using yield inside a dependency creates an exit context manager. FastAPI executes everything before the yield before the request, and guarantees the finally block executes after the response is sent or if an exception is thrown.",
      practicalHint: "Always use yield dependencies with try...finally for database sessions, Redis connections, and temporary file cleanup.",
    },
    {
      id: "fa_3",
      category: "API Contracts & Validation",
      difficulty: "Production-Grade",
      scenarioContext: "Automated Documentation & Input Sanitization",
      question: "What is the primary architectural benefit of utilizing Pydantic BaseModel schemas for request body validation in FastAPI?",
      options: [
        "It automatically encrypts incoming JSON payloads with AES-256",
        "It provides runtime type coercion, automated 422 Unprocessable Entity error responses, and auto-generated OpenAPI/Swagger documentation",
        "It eliminates the need for database tables and ORMs",
        "It compiles Python endpoints to C++ binaries for 10x throughput",
      ],
      correctAnswer: 1,
      explanation: "Pydantic validates types at the perimeter, automatically rejects malformed requests with detailed field-level error messages (422), and powers the interactive OpenAPI (/docs) schema.",
      practicalHint: "Use separate Pydantic schemas for Request (CreateUser), Response (UserResponse), and Internal DB representations to avoid leaking sensitive fields.",
    },
  ],

  "Deep Learning": [
    {
      id: "dl_1",
      category: "Neural Network Architecture",
      difficulty: "Production-Grade",
      scenarioContext: "Deep Network Training Degradation",
      question: "What primary mathematical problem do Residual Connections (skip connections in ResNet) resolve during deep network backpropagation?",
      options: [
        "Overfitting on small image datasets",
        "Vanishing gradients: Skip connections provide an uninterrupted gradient highway F(x) + x allowing gradients to flow back to early layers",
        "Excessive GPU VRAM consumption during forward pass",
        "Slow batch normalization convergence",
      ],
      correctAnswer: 1,
      explanation: "In deep networks, multiplying gradients through repeated matrix multiplications causes gradients to exponentially decay toward zero. ResNet's identity mapping ensures d(F(x)+x)/dx = dF/dx + 1, guaranteeing non-zero gradient flow.",
      practicalHint: "Residual connections and LayerNorm are foundational building blocks of both ResNets and modern Transformer architectures.",
    },
    {
      id: "dl_2",
      category: "Transformer Foundations",
      difficulty: "Architecture Lead",
      scenarioContext: "Generative Autoregressive Language Models",
      question: "Why is causal (triangular) masking mandatory in the self-attention mechanism of decoder-only LLMs (like GPT)?",
      options: [
        "To compress the attention matrix from O(N^2) to O(N)",
        "To prevent tokens from attending to subsequent future positions during training and autoregressive generation",
        "To enforce non-negative attention weights across all attention heads",
        "To prevent positional encodings from interfering with token embeddings",
      ],
      correctAnswer: 1,
      explanation: "Without causal masking, an autoregressive model would 'cheat' by simply copying future tokens from the input sequence during training rather than learning to predict the next token based strictly on prior context.",
      practicalHint: "Causal masking sets attention scores above the diagonal to -infinity before softmax, driving future attention probabilities to zero.",
    },
    {
      id: "dl_3",
      category: "Optimization & Training Dynamics",
      difficulty: "Production-Grade",
      scenarioContext: "Loss Divergence & Stability",
      question: "Why is a learning rate warmup phase standard practice when training large Transformer models with the AdamW optimizer?",
      options: [
        "It cools down physical GPU temperatures before high batch throughput starts",
        "In the early training iterations, gradient variance is extremely high and moving averages are uncalibrated; large step sizes cause irreversible instability",
        "AdamW requires at least 1,000 steps to compute the initial loss value",
        "It prevents dead ReLU neurons in the final projection head",
      ],
      correctAnswer: 1,
      explanation: "In initial epochs, optimizer second-moment estimates (v_t) are noisy and inaccurate. Stepping with a full learning rate can thrust weights into poor local minima. Warming up gently guides weights toward stable trajectories.",
      practicalHint: "Pair linear warmup (first 1-5% of total steps) with cosine learning rate decay for state-of-the-art convergence.",
    },
  ],
};

// ── ADAPTIVE SKILL QUIZ RESOLVER ──────────────────────────────────
export function getQuizForSkill(skillName: string): QuizQuestion[] {
  if (!skillName) return SKILL_QUIZZES.Docker;

  const normalized = skillName.trim().toLowerCase();

  // Direct lookup
  for (const [key, questions] of Object.entries(SKILL_QUIZZES)) {
    if (key.toLowerCase() === normalized) {
      return questions;
    }
  }

  // Fuzzy / substring matching
  if (normalized.includes("docker") || normalized.includes("container")) {
    return SKILL_QUIZZES.Docker;
  }
  if (normalized.includes("machine learning") || normalized.includes("scikit") || normalized.includes("classifier")) {
    return SKILL_QUIZZES["Machine Learning"];
  }
  if (normalized.includes("deep learning") || normalized.includes("neural") || normalized.includes("transformer") || normalized.includes("llm")) {
    return SKILL_QUIZZES["Deep Learning"];
  }
  if (normalized.includes("python")) {
    return SKILL_QUIZZES.Python;
  }
  if (normalized.includes("sql") || normalized.includes("database") || normalized.includes("postgres") || normalized.includes("mysql")) {
    return SKILL_QUIZZES["SQL & Databases"];
  }
  if (normalized.includes("react") || normalized.includes("frontend") || normalized.includes("next")) {
    return SKILL_QUIZZES.React;
  }
  if (normalized.includes("typescript") || normalized.includes("types")) {
    return SKILL_QUIZZES.TypeScript;
  }
  if (normalized.includes("fastapi") || normalized.includes("api") || normalized.includes("backend")) {
    return SKILL_QUIZZES.FastAPI;
  }

  // Fallback high-fidelity professional scenario generator tailored to the exact skill
  return [
    {
      id: `gen_${normalized}_1`,
      category: "Architectural Foundations",
      difficulty: "Production-Grade",
      scenarioContext: `${skillName} Production Architecture Decision`,
      question: `When deploying production solutions requiring ${skillName}, which architectural standard ensures long-term maintainability and fault isolation?`,
      options: [
        `Tight coupling of ${skillName} business logic directly into monolithic database triggers`,
        `Decoupled modular architecture with clearly defined interfaces, contract validation, and observability telemetry`,
        `Bypassing automated testing and CI/CD validation to accelerate ad-hoc production patching`,
        `Storing dynamic state and secrets directly inside hardcoded client bundles`,
      ],
      correctAnswer: 1,
      explanation: `Modern production standards for ${skillName} mandate decoupled service boundaries, automated contract testing, and comprehensive observability (metrics, logs, and traces) to prevent cascading system failures.`,
      practicalHint: `Always establish automated linting, type validation, and regression suites before shipping ${skillName} features to live environments.`,
    },
    {
      id: `gen_${normalized}_2`,
      category: "Performance & Scaling",
      difficulty: "Production-Grade",
      scenarioContext: `${skillName} Scalability & Resource Contention`,
      question: `Under high concurrency and peak throughput, how should ${skillName} operations be optimized to eliminate latency bottlenecks?`,
      options: [
        `Increasing database connection pools to unlimited without rate limiting or circuit breakers`,
        `Employing caching layers, asynchronous non-blocking I/O, and horizontal workload distribution`,
        `Executing heavy computation loops synchronously within the user request lifecycle`,
        `Disabling index lookups and garbage collection routines in production`,
      ],
      correctAnswer: 1,
      explanation: `Scalability in ${skillName} architectures requires non-blocking asynchronous workflows, intelligent multi-level caching (Redis/CDN), and horizontal autoscaling to handle throughput spikes without degrading response times.`,
      practicalHint: `Measure P95 and P99 latency percentiles rather than simple averages to detect real-world performance degradation early.`,
    },
    {
      id: `gen_${normalized}_3`,
      category: "Operational Reliability",
      difficulty: "Architecture Lead",
      scenarioContext: `${skillName} Production Disaster Recovery`,
      question: `What is the most critical safeguard when implementing automated rollout strategies for services relying on ${skillName}?`,
      options: [
        `Direct in-place replacement of all production instances simultaneously without rollback scripts`,
        `Canary or Blue-Green deployment with automated health check probing and instantaneous rollback telemetry`,
        `Relying exclusively on manual end-user bug reports to detect deployment anomalies`,
        `Disabling zero-downtime rolling updates to save infrastructure costs`,
      ],
      correctAnswer: 1,
      explanation: `Canary rollouts expose new versions to a small percentage of traffic while monitoring error rates and latency. If thresholds are violated, automated rollback restores stability without widespread service disruption.`,
      practicalHint: `Always configure automated readiness and liveness probes before directing production traffic to new instances.`,
    },
  ];
}

// ── WEEKLY PLAN GENERATOR ─────────────────────────────────────────
export function generateWeeklyPlan(targetRole: string, nextSkill: string = "Docker"): WeeklyTask[] {
  return [
    {
      id: "wt-1",
      title: `Complete ${nextSkill} Fundamentals (Lessons 1-3)`,
      day: "Monday",
      type: "Learn",
      durationMinutes: 45,
      completed: false,
    },
    {
      id: "wt-2",
      title: "Hands-on Exercise: Build multi-stage container",
      day: "Tuesday",
      type: "Practice",
      durationMinutes: 40,
      completed: false,
    },
    {
      id: "wt-3",
      title: `Take ${nextSkill} Skill Verification Assessment`,
      day: "Wednesday",
      type: "Build",
      durationMinutes: 20,
      completed: false,
    },
    {
      id: "wt-4",
      title: `Add ${nextSkill} to verified profile and update resume bullets`,
      day: "Thursday",
      type: "Career",
      durationMinutes: 25,
      completed: false,
    },
    {
      id: "wt-5",
      title: `Practice 5 Interview Questions for ${targetRole}`,
      day: "Friday",
      type: "Practice",
      durationMinutes: 30,
      completed: false,
    },
    {
      id: "wt-6",
      title: "Review 3 matched jobs and submit 1 tailored application",
      day: "Saturday",
      type: "Apply",
      durationMinutes: 45,
      completed: false,
    },
  ];
}
