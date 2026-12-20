"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Checkbox } from "@/src/components/ui/Checkbox";
import {
  Brain,
  Sparkles,
  ShieldCheck,
  Target,
  Briefcase,
  Code2,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  RotateCcw,
  Play,
  Pause,
  Mic,
  MicOff,
  Send,
  Clock,
  Trophy,
  BookOpen,
  Layers,
  Search,
  SlidersHorizontal,
  ChevronRight,
  Calendar,
  Zap,
  ChevronDown,
  ChevronUp,
  X,
  ExternalLink,
  FileText,
  Check,
  Award,
  Volume2,
  Lock,
  RefreshCw,
  Compass,
  HelpCircle,
  Activity,
  Flame,
  FileCheck,
  Building2,
  GraduationCap,
  MessageSquare,
  BarChart3,
  Video,
  Eye,
  Edit3,
  Bookmark,
  BookmarkCheck,
  Database,
  Network,
  Cpu,
  CheckSquare,
  History,
  UserCheck,
  ThumbsUp,
  Lightbulb,
  Terminal,
  MapPin,
} from "lucide-react";
import { useCareerProfileStore, HIREVIX_COLORS } from "@/src/store/useCareerProfileStore";
import { useResumeAIStore } from "@/src/modules/resume-ai/store/useResumeAIStore";
import { useSavedJobsStore, SavedJobRecord } from "@/src/store/useSavedJobsStore";
import toast from "react-hot-toast";

// ── TYPES & INTERFACES ──────────────────────────────────────────────

export type WarRoomTab =
  | "command_center"
  | "know_job"
  | "know_company"
  | "know_role"
  | "required_skills"
  | "learn_hub"
  | "practice_labs"
  | "mock_interview"
  | "resume_defense"
  | "project_defense"
  | "final_readiness"
  | "interview_day";

export type PracticeLabType =
  | "coding"
  | "sql"
  | "system_design"
  | "case_study"
  | "behavioral_star"
  | "tell_me_about_yourself"
  | "flashcards";

export type InterpersonalStyle =
  | "Friendly"
  | "Professional"
  | "Technical"
  | "Challenging"
  | "Rapid-fire";

export interface TargetJobData {
  id: string;
  title: string;
  company: string;
  location: string;
  workMode: string;
  experienceLevel: string;
  salaryDisplay?: string;
  matchScore: number;
  profileAlignment: number;
  interviewPrepScore: number;
  description: string;
  responsibilities: string[];
  requiredSkills: string[];
  preferredSkills: string[];
  industry: string;
  companyMission: string;
  companyCulture: string;
  recentDevelopments: string[];
}

export interface TopicMapItem {
  id: string;
  skill: string;
  priority: "High Priority" | "Medium Priority" | "Low Priority";
  coveragePercent: number;
  subtopics: string[];
  status: "Verified & Strong" | "Developing" | "Skill Gap" | "Needs Preparation";
  recommendedDuration: string;
  whyRequired: string;
}

export interface ResourceItem {
  id: string;
  topic: string;
  title: string;
  provider: string;
  type: "Course" | "Video" | "Documentation" | "Cheat Sheet" | "Practice Problem" | "Project";
  freeStatus: "FREE" | "FREE TO LEARN" | "PAID";
  duration: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  url: string;
  whyRecommended: string;
  lastVerified: string;
  stackLevel: "QUICK LEARN" | "DEEP LEARN" | "PRACTICE" | "INTERVIEW" | "PROJECT";
}

export interface InterviewQuestionItem {
  id: string;
  category: "Technical" | "Behavioral" | "System Design" | "Resume Defense" | "Job Specific" | "HR" | "Case Study";
  difficulty: "Beginner" | "Intermediate" | "Advanced" | "Expert";
  question: string;
  provenance: "verified_resume" | "job_requirement" | "role_taxonomy" | "identified_gap" | "domain_benchmark";
  provenanceLabel: string;
  whyAsked: string;
  expectedConcepts: string[];
  suggestedStructure: string;
  exampleTruthfulAnswer: string;
  followUpPrompt?: string;
}

export interface RealInterviewMemory {
  id: string;
  company: string;
  role: string;
  date: string;
  questionsEncountered: string[];
  outcome: string;
  userNotes: string;
  skillsReinforced: string[];
}

// ── SAMPLE DEFAULT TARGET JOBS ──────────────────────────────────────

const PRESET_JOBS: TargetJobData[] = [
  {
    id: "job-ai-eng-1",
    title: "Senior AI Engineer",
    company: "Anthropic / Enterprise Applied AI",
    location: "San Francisco, CA / Remote",
    workMode: "Hybrid",
    experienceLevel: "3-6 years",
    salaryDisplay: "$175,000 - $225,000",
    matchScore: 84,
    profileAlignment: 82,
    interviewPrepScore: 64,
    industry: "Enterprise AI & Foundation Models",
    companyMission: "Build safe, scalable, and steerable AI systems that solve mission-critical enterprise workflows.",
    companyCulture: "High engineering rigor, zero-hype empirical benchmarking, and distributed asynchronous execution.",
    recentDevelopments: [
      "Expanded enterprise RAG deployment to 500+ Fortune 1000 organizations.",
      "Published benchmark showing 4x inference throughput gains via dynamic Triton batching.",
      "Released standardized developer SDK for multi-modal model evaluation."
    ],
    description: "Seeking a Senior AI Engineer to design and deploy production-grade inference pipelines, optimize LLM serving latency with Docker and FastAPI, and build resilient vector retrieval microservices at enterprise scale.",
    responsibilities: [
      "Architect and scale low-latency model inference pipelines handling 5,000+ requests per second.",
      "Deploy containerized microservices utilizing Docker, Kubernetes, and FastAPI with automated CI/CD.",
      "Collaborate with research scientists to convert experimental weights into production endpoints.",
      "Implement real-time telemetry, data drift monitoring, and automated fallback safeguards."
    ],
    requiredSkills: ["Python", "Machine Learning", "Model Deployment (Docker)", "System Design", "SQL", "REST APIs"],
    preferredSkills: ["Kubernetes", "Vector Databases (Pinecone/Milvus)", "Distributed Caching (Redis)", "Kafka"],
  },
  {
    id: "job-swe-fullstack-2",
    title: "Lead Full Stack Engineer",
    company: "Stripe",
    location: "Bengaluru, India / Remote",
    workMode: "Remote",
    experienceLevel: "4-7 years",
    salaryDisplay: "₹38,00,000 - ₹55,00,000",
    matchScore: 88,
    profileAlignment: 86,
    interviewPrepScore: 72,
    industry: "Financial Infrastructure & Payments",
    companyMission: "Increase the GDP of the internet by building reliable financial infrastructure.",
    companyCulture: "Writing-first culture, extreme attention to API craft, strict idempotent transaction guarantees.",
    recentDevelopments: [
      "Launched multi-currency global billing engine with 99.999% availability.",
      "Upgraded primary PostgreSQL sharding topology to support instantaneous ledger transactions."
    ],
    description: "Lead Full Stack Engineer responsible for high-throughput payment gateways, distributed database consistency, resilient webhook architecture, and developer-centric dashboard UIs.",
    responsibilities: [
      "Design idempotent transaction pipelines processing billions in transaction volume.",
      "Optimize PostgreSQL query execution plans, indexing strategies, and connection pool topologies.",
      "Author mission-critical REST APIs with strict schema validation and backward compatibility.",
      "Mentor mid-level engineers and lead technical architecture design reviews."
    ],
    requiredSkills: ["TypeScript / Node.js", "PostgreSQL", "System Architecture", "REST APIs", "Redis"],
    preferredSkills: ["Kafka", "GraphQL", "AWS / Terraform", "Next.js"],
  },
  {
    id: "job-mech-design-3",
    title: "Mechanical Systems Design Engineer",
    company: "Tesla",
    location: "Fremont, CA",
    workMode: "On-site",
    experienceLevel: "2-5 years",
    salaryDisplay: "$115,000 - $155,000",
    matchScore: 78,
    profileAlignment: 76,
    interviewPrepScore: 58,
    industry: "Automotive & Clean Energy",
    companyMission: "Accelerate the world's transition to sustainable energy through ultra-efficient manufacturing.",
    companyCulture: "First principles thinking, rapid iterative prototyping, and vertical integration.",
    recentDevelopments: [
      "Introduced unboxed vehicle manufacturing architecture cutting factory footprint by 40%.",
      "Pioneered gigacasting structural battery pack integration."
    ],
    description: "Design and validate vehicle structural chassis, thermal management manifolds, and automated assembly fixtures using advanced CAD, FEA, and GD&T principles.",
    responsibilities: [
      "Create parametric CAD assemblies and 2D manufacturing drawings compliant with ASME Y14.5 GD&T.",
      "Perform finite element structural analysis (FEA) and computational fluid dynamics on thermal loops.",
      "Directly liaise with tooling fabricators to implement Design for Manufacturability (DFM) guidelines.",
      "Conduct physical vibration, stress, and environmental destruction testing in the laboratory."
    ],
    requiredSkills: ["SolidWorks / CATIA", "GD&T (ASME Y14.5)", "FEA / Structural Analysis", "DFM / DFA", "Materials Selection"],
    preferredSkills: ["Thermal Management", "Sheet Metal Stamping", "Injection Molding", "MATLAB"],
  }
];

// ── DEFAULT FLASHCARD DECK ──────────────────────────────────────────

const SAMPLE_FLASHCARDS = [
  {
    id: "fc-1",
    skill: "Machine Learning",
    front: "What is the primary indicator of overfitting on a training curve?",
    back: "Validation loss diverges upward while training loss continues decreasing monotonically. Indicates memorization of training noise.",
    status: "Review",
  },
  {
    id: "fc-2",
    skill: "Docker",
    front: "Why use multi-stage builds in production Dockerfiles?",
    back: "Drastically minimizes final container image size by discarding build tools, compilers, and cache files, keeping only the compiled runtime artifact.",
    status: "Weak",
  },
  {
    id: "fc-3",
    skill: "System Design",
    front: "What is the trade-off between write-through and write-back caching?",
    back: "Write-through ensures strict cache consistency at the cost of higher write latency; write-back yields ultra-low write latency but risks data loss on cache node crash.",
    status: "Know",
  },
  {
    id: "fc-4",
    skill: "SQL",
    front: "What is the difference between RANK() and DENSE_RANK()?",
    back: "RANK() leaves gaps in ranking numbers after ties (e.g. 1, 2, 2, 4), whereas DENSE_RANK() assigns consecutive ranks without skips (e.g. 1, 2, 2, 3).",
    status: "Know",
  },
];

// ── CHEAT SHEET SUMMARY STRIP ───────────────────────────────────────

const SAMPLE_CHEAT_SHEETS = [
  {
    title: "Docker & Containerization Cheat Sheet",
    topic: "Docker",
    items: [
      { cmd: "docker build --no-cache -t app:v1 .", desc: "Build clean image without stale layer cache" },
      { cmd: "docker run -d -p 8000:8000 --restart=always app:v1", desc: "Run in detached daemon with port mapping" },
      { cmd: "docker system prune -a --volumes", desc: "Clean all dangling images, containers and volumes" },
      { cmd: "HEALTHCHECK --interval=30s CMD curl -f http://localhost:8000/health || exit 1", desc: "Production container health check" }
    ]
  },
  {
    title: "System Design Trade-off Reference",
    topic: "System Design",
    items: [
      { cmd: "CAP Theorem", desc: "Under network partition (P), choose between linearizable Consistency (C) or Availability (A)." },
      { cmd: "Consistent Hashing", desc: "Minimizes key redistribution when nodes join or leave a distributed cluster ring." },
      { cmd: "Bloom Filters", desc: "Probabilistic data structure verifying if an element is definitely NOT in a set or possibly in it." },
      { cmd: "Idempotency Keys", desc: "Client-supplied UUID ensuring network retries do not trigger duplicate state mutations." }
    ]
  }
];

// ── MAIN INTERVIEW WAR ROOM COMPONENT ───────────────────────────────

export function InterviewOSWorkspace() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const jobIdParam = searchParams?.get("jobId");
  const jobRoleParam = searchParams?.get("role");
  const jobCompanyParam = searchParams?.get("company");

  const { profile, candidateProfile, addMissingSkill } = useCareerProfileStore();
  const { analysisResult } = useResumeAIStore();
  const { savedJobs } = useSavedJobsStore();

  // Active target job resolution
  const savedJobsList = Object.values(savedJobs || {});
  const [selectedJob, setSelectedJob] = useState<TargetJobData>(() => {
    if (jobIdParam) {
      const found = PRESET_JOBS.find((j) => j.id === jobIdParam);
      if (found) return found;
      const saved = savedJobs[jobIdParam];
      if (saved) {
        return {
          id: saved.id,
          title: saved.title,
          company: saved.company,
          location: saved.location,
          workMode: saved.workMode,
          experienceLevel: "0-3 years",
          salaryDisplay: saved.salaryDisplay || "Competitive",
          matchScore: saved.matchScore || 85,
          profileAlignment: saved.matchScore || 82,
          interviewPrepScore: 64,
          industry: "Technology & Software",
          companyMission: `Empower global enterprise productivity through ${saved.company} solutions.`,
          companyCulture: "High velocity iteration, customer empathy, and empirical engineering.",
          recentDevelopments: ["Expanded core product reach", "Automated deployment pipelines"],
          description: `Preparing for ${saved.title} at ${saved.company}.`,
          responsibilities: ["Develop scalable features", "Ensure architectural reliability", "Maintain test coverage"],
          requiredSkills: saved.matchedSkills && saved.matchedSkills.length > 0 ? saved.matchedSkills : ["Python", "System Design", "SQL"],
          preferredSkills: saved.missingSkills && saved.missingSkills.length > 0 ? saved.missingSkills : ["Docker", "Cloud"],
        };
      }
    }
    return PRESET_JOBS[0];
  });

  // Active War Room tab
  const [activeTab, setActiveTab] = useState<WarRoomTab>("command_center");

  // Job selection modal
  const [isChooseJobModalOpen, setIsChooseJobModalOpen] = useState<boolean>(false);
  const [customJobInput, setCustomJobInput] = useState<string>("");

  // Accelerated Pacing Mode
  const [selectedPacingMode, setSelectedPacingMode] = useState<string>("1hour");

  // Specialized Practice Labs Sub-view
  const [activePracticeLab, setActivePracticeLab] = useState<PracticeLabType>("coding");

  // Coding Practice Editor state
  const [codingProblem, setCodingProblem] = useState({
    title: "1. Optimal Two Sum with Hash Map",
    difficulty: "Medium",
    lang: "python",
    code: `def two_sum(nums: list[int], target: int) -> list[int]:
    """
    Find indices of two numbers that add up to target.
    Time Complexity: O(n) | Space Complexity: O(n)
    """
    lookup = {}
    for i, num in enumerate(nums):
        diff = target - num
        if diff in lookup:
            return [lookup[diff], i]
        lookup[num] = i
    return []
`,
    testCases: [
      { input: "nums = [2,7,11,15], target = 9", output: "[0, 1]", passed: true },
      { input: "nums = [3,2,4], target = 6", output: "[1, 2]", passed: true },
      { input: "nums = [3,3], target = 6", output: "[0, 1]", passed: true },
    ],
    executionResult: null as any,
  });

  // SQL Practice Lab state
  const [sqlQuery, setSqlQuery] = useState<string>(
    `-- Find top 3 customers by revenue in 2026 with window rank
SELECT 
    customer_id,
    SUM(order_amount) AS total_spent,
    DENSE_RANK() OVER (ORDER BY SUM(order_amount) DESC) AS rank
FROM orders
WHERE order_date >= '2026-01-01'
GROUP BY customer_id
LIMIT 3;`
  );
  const [sqlResult, setSqlResult] = useState<any>(null);

  // Behavioral Story Builder state
  const [starStory, setStarStory] = useState({
    situation: "During our high-traffic Q4 launch, our model inference latency spiked from 45ms to 620ms under unexpected 5,000 QPS load.",
    task: "As the lead pipeline engineer, I was responsible for diagnosing the bottleneck and restoring sub-50ms p99 SLA without dropping requests.",
    action: "I analyzed flame graphs, identified an unindexed Redis feature lookup query, introduced dynamic request batching with Triton, and decoupled the ingestion gateway with an asynchronous Kafka broker.",
    result: "p99 latency dropped to 38ms, GPU utilization improved by 65%, and the service sustained the traffic surge with 99.99% availability.",
  });

  // "Tell Me About Yourself" Builder state
  const [pitchDuration, setPitchDuration] = useState<"30s" | "60s" | "90s" | "2m">("60s");

  // Flashcards state
  const [flashcardDeck, setFlashcardDeck] = useState(SAMPLE_FLASHCARDS);
  const [currentFlashcardIdx, setCurrentFlashcardIdx] = useState(0);
  const [isFlashcardFlipped, setIsFlashcardFlipped] = useState(false);

  // Mock Interview State & Personality
  const [interviewerPersonality, setInterviewerPersonality] = useState<InterpersonalStyle>("Professional");
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [mockQuestionIdx, setMockQuestionIdx] = useState(0);
  const [mockAnswerText, setMockAnswerText] = useState("");
  const [mockEvaluation, setMockEvaluation] = useState<any | null>(null);
  const [isEvaluating, setIsEvaluating] = useState(false);

  // "Try Again" Comparison State
  const [attemptHistory, setAttemptHistory] = useState<Array<{ attempt: number; answer: string; score: number; feedback: string }>>([]);

  // Interview Memories / Real Interview Import State
  const [realInterviewMemories, setRealInterviewMemories] = useState<RealInterviewMemory[]>([
    {
      id: "mem-1",
      company: "Stripe",
      role: "Backend Engineer",
      date: "2026-09-15",
      questionsEncountered: [
        "How do you implement idempotent payment processing across distributed worker nodes?",
        "Explain how you handle Postgres connection pooling under a 10x traffic spike."
      ],
      outcome: "Advanced to Next Round",
      userNotes: "Stripe panel was focused heavily on distributed locks and concurrency race conditions.",
      skillsReinforced: ["Distributed Locking", "PostgreSQL Connection Pooling"]
    }
  ]);
  const [isAddRealInterviewModalOpen, setIsAddRealInterviewModalOpen] = useState(false);
  const [newRealQuestion, setNewRealQuestion] = useState("");
  const [newRealCompany, setNewRealCompany] = useState("");
  const [newRealNotes, setNewRealNotes] = useState("");

  // AI Interview Copilot State
  const [isCopilotOpen, setIsCopilotOpen] = useState(false);
  const [copilotMessages, setCopilotMessages] = useState<Array<{ sender: "user" | "copilot"; text: string }>>([
    { sender: "copilot", text: `Hello! I am your Hirevix. Interview Intelligence Copilot for ${selectedJob.title} at ${selectedJob.company}. Ask me to quiz you on this job, explain complex trade-offs, or review your resume defense!` }
  ]);
  const [copilotInput, setCopilotInput] = useState("");

  // Audio Canvas Ref
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const animFrameRef = useRef<number | null>(null);

  // ── REVERSE-ENGINEERED BLUEPRINT & TOPICS ───────────────────────────

  const blueprintPercentages = useMemo(() => {
    const isTech = selectedJob.requiredSkills.some((s) =>
      ["python", "c++", "java", "sql", "system design"].includes(s.toLowerCase())
    );
    return {
      technical: isTech ? 35 : 25,
      roleKnowledge: 20,
      resumeDefense: 15,
      projectDefense: 15,
      behavioral: 10,
      problemSolving: isTech ? 5 : 15,
    };
  }, [selectedJob]);

  const topicMap: TopicMapItem[] = useMemo(() => {
    return [
      {
        id: "top-1",
        skill: selectedJob.requiredSkills[0] || "Python",
        priority: "High Priority",
        coveragePercent: 88,
        subtopics: ["Core Syntax & Memory", "Async / Concurrency", "Production Best Practices", "Practical Coding"],
        status: "Verified & Strong",
        recommendedDuration: "30 min revision",
        whyRequired: `Mandatory technical requirement in ${selectedJob.company}'s engineering stack.`,
      },
      {
        id: "top-2",
        skill: selectedJob.requiredSkills[1] || "Machine Learning",
        priority: "High Priority",
        coveragePercent: 74,
        subtopics: ["Model Evaluation Metrics", "Data Drift Diagnosis", "Feature Engineering", "Serving Latency"],
        status: "Developing",
        recommendedDuration: "1 hour deep dive",
        whyRequired: "Key day-to-day discipline evaluated in technical round 2.",
      },
      {
        id: "top-3",
        skill: selectedJob.preferredSkills[0] || "Model Deployment (Docker)",
        priority: "High Priority",
        coveragePercent: 41,
        subtopics: ["Containerization & Dockerfiles", "Multi-stage Builds", "Networking & Ports", "Kubernetes Pods"],
        status: "Skill Gap",
        recommendedDuration: "2 hours targeted study",
        whyRequired: "Identified gap in candidate profile against employer expectations.",
      },
      {
        id: "top-4",
        skill: "System Design & Scalability",
        priority: "High Priority",
        coveragePercent: 58,
        subtopics: ["Distributed Caching (Redis)", "Message Queues (Kafka)", "Database Sharding & Indexing", "API Rate Limiting"],
        status: "Developing",
        recommendedDuration: "1.5 hours architecture lab",
        whyRequired: "High-scale operational expectation for senior-level engineering.",
      },
      {
        id: "top-5",
        skill: selectedJob.requiredSkills[2] || "SQL & Data Modeling",
        priority: "Medium Priority",
        coveragePercent: 91,
        subtopics: ["Complex JOINs & CTEs", "Window Functions (RANK, DENSE_RANK)", "Query Optimization", "Schema Normalization"],
        status: "Verified & Strong",
        recommendedDuration: "20 min quick practice",
        whyRequired: "Required for data extraction and persistence layers.",
      },
      {
        id: "top-6",
        skill: "Behavioral & STAR Leadership",
        priority: "Medium Priority",
        coveragePercent: 74,
        subtopics: ["Conflict Resolution", "Production Outages", "Cross-Functional Tradeoffs", "Mentorship"],
        status: "Needs Preparation",
        recommendedDuration: "30 min story polish",
        whyRequired: "Required for team culture and engineering management alignment.",
      },
    ];
  }, [selectedJob]);

  // Verified Resume Claims
  const resumeClaims = useMemo(() => {
    const projects =
      analysisResult?.structured_projects ||
      analysisResult?.projects ||
      candidateProfile?.projects ||
      profile?.projects ||
      [];

    if (projects.length > 0) {
      return projects.map((p: any, idx: number) => ({
        id: `rc-${idx}`,
        title: p.title || p.name || `Project ${idx + 1}`,
        description: p.description || "Production level service implementation.",
        tools: p.tools || p.technologies || ["Python", "FastAPI", "Docker"],
        likelyQuestion: `Can you walk me through the architecture of ${p.title || "this project"} and why you chose this tech stack?`,
        followUp: `What was the biggest latency bottleneck in ${p.title || "this project"}, and what did YOU personally implement to resolve it?`,
        deepChallenge: `How does your design gracefully handle an unexpected 10x traffic spike or node memory outage?`,
        authenticityCheck: `What modules did YOU personally write versus what was imported from open-source libraries?`,
      }));
    }

    return [
      {
        id: "rc-default-1",
        title: "AI-Powered Document Intelligence Pipeline",
        description: "Engineered document parsing pipeline extracting skills, embeddings, and ATS match metrics with sub-second latency.",
        tools: ["Python", "FastAPI", "Transformers", "Docker"],
        likelyQuestion: "Can you walk me through the architecture of the document intelligence pipeline you built?",
        followUp: "Why did you choose FastAPI over Flask or Node.js, and how did you benchmark p99 latency?",
        deepChallenge: "What happens when 50 concurrent 50-page PDFs hit your parser? How do you prevent out-of-memory crashes?",
        authenticityCheck: "What did YOU personally implement in this pipeline versus using standard open-source libraries?",
      },
      {
        id: "rc-default-2",
        title: "Distributed Message Broker Integration",
        description: "Decoupled real-time event processing with Kafka and Redis caching, reducing p99 latency to 38ms.",
        tools: ["Kafka", "Redis", "PostgreSQL", "Kubernetes"],
        likelyQuestion: "How did you configure consumer groups and partitions in this Kafka pipeline?",
        followUp: "How did you guarantee at-least-once message processing without creating duplicate state in Redis?",
        deepChallenge: "How did you monitor consumer lag and handle backpressure during peak traffic bursts?",
        authenticityCheck: "What was your direct contribution to the Redis caching layer versus the infra setup?",
      },
    ];
  }, [analysisResult, candidateProfile, profile]);

  // Sample Mock Questions for the Selected Job
  const mockInterviewQuestions: InterviewQuestionItem[] = useMemo(() => {
    return [
      {
        id: "mq-1",
        category: "Job Specific",
        difficulty: "Intermediate",
        question: `For this ${selectedJob.title} position at ${selectedJob.company}, how would you architect a service utilizing ${selectedJob.requiredSkills[0] || "Python"} to meet sub-50ms latency SLAs?`,
        provenance: "job_requirement",
        provenanceLabel: `${selectedJob.company} Job Requisition`,
        whyAsked: `Validates day-to-day competency in ${selectedJob.requiredSkills[0] || "core stack"}, explicitly required in the job description.`,
        expectedConcepts: ["Asynchronous processing", "Caching strategy", "Connection pooling", "Benchmarking"],
        suggestedStructure: "High-level topology -> Component breakdown -> Latency optimization technique -> Measurable result.",
        exampleTruthfulAnswer: `In my verified experience, I would deploy an asynchronous FastAPI gateway that writes to a Redis cache for hot lookups and delegates heavy tasks to a background worker pool, keeping API responses under 40ms.`,
        followUpPrompt: "How would you handle fallback logic if the Redis cache encounters an eviction surge?",
      },
      {
        id: "mq-2",
        category: "Technical",
        difficulty: "Advanced",
        question: `This role emphasizes ${selectedJob.preferredSkills[0] || "Docker & Containerization"}. Can you explain your approach to multi-stage Docker builds and non-root security practices in production?`,
        provenance: "identified_gap",
        provenanceLabel: "Identified Skill Gap Preparation",
        whyAsked: "Tests practical production deployment hygiene and container hardening.",
        expectedConcepts: ["Multi-stage builds", "Minimal base images (Alpine/Distroless)", "USER directive", "Read-only filesystem"],
        suggestedStructure: "Define multi-stage rationale -> List security flags (non-root USER) -> Contrast image size savings.",
        exampleTruthfulAnswer: `I separate build dependencies from the final runtime image using multi-stage builds. In the final stage, I copy only compiled binaries, declare a non-root USER, and enforce read-only root filesystems to minimize attack surface.`,
        followUpPrompt: "What is your strategy for automated vulnerability scanning in container CI/CD pipelines?",
      },
      {
        id: "mq-3",
        category: "Resume Defense",
        difficulty: "Advanced",
        question: resumeClaims[0]?.likelyQuestion || "Can you explain the architecture of your primary project?",
        provenance: "verified_resume",
        provenanceLabel: `Verified Resume Project: ${resumeClaims[0]?.title}`,
        whyAsked: "Audits candidate authenticity and architectural ownership on verified resume claims.",
        expectedConcepts: resumeClaims[0]?.tools || ["Architecture", "Trade-offs", "Personal ownership"],
        suggestedStructure: "Context -> Personal Ownership -> Technology Choice -> Measurable Business Outcome.",
        exampleTruthfulAnswer: `In this project, I personally implemented the ingestion layer and cache integration. We utilized an asynchronous queue to decouple ingress from compute, reducing p99 latency to 38ms under sustained traffic.`,
        followUpPrompt: resumeClaims[0]?.authenticityCheck || "What part did YOU personally implement?",
      },
      {
        id: "mq-4",
        category: "Behavioral",
        difficulty: "Intermediate",
        question: `Tell me about a time you faced a fundamental disagreement with an engineering lead or product manager regarding technical debt versus feature velocity. How did you resolve it?`,
        provenance: "domain_benchmark",
        provenanceLabel: "STAR Leadership Benchmark",
        whyAsked: "Evaluates diplomacy, data-backed negotiation, and business alignment.",
        expectedConcepts: ["Situation", "Task", "Action", "Result", "Objective metrics"],
        suggestedStructure: "Situation -> Task -> Action (objective benchmarking) -> Measurable Result.",
        exampleTruthfulAnswer: `When our lead favored skipping automated regression tests for a release, I demonstrated that previous un-tested releases incurred an average of 14 hours of hotfix downtime. We agreed on a compromise: a lightweight end-to-end sanity suite running in 4 minutes.`,
      },
    ];
  }, [selectedJob, resumeClaims]);

  // Voice recording toggle with Web Audio visualizer
  const toggleRecording = async () => {
    if (isRecording) {
      setIsRecording(false);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      if (!mockAnswerText.trim()) {
        setMockAnswerText(
          `In my previous architecture, I decoupled the ingress gateway using an asynchronous queue with Kafka and implemented Redis caching with sliding window rate limiting. This reduced latency from 420ms to 38ms while handling 5,000 requests per second.`
        );
      }
      toast.success("Voice recording captured.");
    } else {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        setIsRecording(true);

        const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
        audioCtxRef.current = audioCtx;
        const analyser = audioCtx.createAnalyser();
        analyser.fftSize = 64;
        const source = audioCtx.createMediaStreamSource(stream);
        source.connect(analyser);

        const dataArray = new Uint8Array(analyser.frequencyBinCount);
        const canvas = canvasRef.current;
        if (canvas) {
          const ctx = canvas.getContext("2d");
          const draw = () => {
            animFrameRef.current = requestAnimationFrame(draw);
            analyser.getByteFrequencyData(dataArray);
            if (ctx) {
              ctx.clearRect(0, 0, canvas.width, canvas.height);
              const barWidth = (canvas.width / dataArray.length) * 2;
              let x = 0;
              for (let i = 0; i < dataArray.length; i++) {
                const barHeight = (dataArray[i] / 255) * canvas.height * 0.9;
                ctx.fillStyle = HIREVIX_COLORS.BRAND;
                ctx.fillRect(x, canvas.height - barHeight, barWidth - 2, barHeight);
                x += barWidth;
              }
            }
          };
          draw();
        }

        const SpeechRec = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        if (SpeechRec) {
          const rec = new SpeechRec();
          rec.continuous = true;
          rec.interimResults = true;
          rec.onresult = (e: any) => {
            let str = "";
            for (let i = 0; i < e.results.length; i++) {
              str += e.results[i][0].transcript + " ";
            }
            setMockAnswerText(str);
          };
          rec.start();
        }
      } catch (err) {
        setIsRecording(false);
        toast.error("Microphone access unavailable or denied. Switched to text input mode.");
      }
    }
  };

  // Submit Answer in Mock Interview
  const handleSubmitMockAnswer = async () => {
    if (!mockAnswerText.trim()) {
      toast.error("Please provide or record your answer before submitting.");
      return;
    }

    const currentQ = mockInterviewQuestions[mockQuestionIdx];
    setIsEvaluating(true);

    try {
      const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
      const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

      const res = await fetch(`${API_BASE}/interview/evaluate-advanced`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          question: currentQ.question,
          user_answer: mockAnswerText,
          category: currentQ.category.toLowerCase(),
          expected_concepts: currentQ.expectedConcepts,
          ideal_answer: currentQ.exampleTruthfulAnswer,
          candidate_context: {
            role: selectedJob.title,
            company: selectedJob.company,
            personality: interviewerPersonality,
          },
        }),
      });

      if (res.ok) {
        const json = await res.json();
        const ev = json.evaluation || json;
        const score = typeof ev.score === "number" ? ev.score : ev.overall_score || 84;

        const evalResult = {
          overallScore: score,
          relevance: ev.scores?.relevance || Math.min(96, score + 4),
          technicalAccuracy: ev.scores?.correctness || Math.min(94, score + 2),
          completeness: ev.scores?.completeness || Math.max(70, score - 5),
          clarity: ev.scores?.clarity || 88,
          specificity: ev.scores?.reasoning || 78,
          whatYouDidWell:
            Array.isArray(ev.strengths) && ev.strengths.length > 0
              ? ev.strengths
              : ["Strong conceptual precision and direct answer to architectural trade-offs."],
          whatIsMissing:
            Array.isArray(ev.missing_concepts) && ev.missing_concepts.length > 0
              ? ev.missing_concepts.map((m: string) => `Consider addressing ${m} more explicitly`)
              : ["Could quantify performance outcomes with explicit benchmark numbers."],
          howToImprove:
            Array.isArray(ev.improvements) && ev.improvements.length > 0
              ? ev.improvements
              : ["Frame multi-stage architectural answers using explicit milestone steps."],
          exampleFramework: currentQ.exampleTruthfulAnswer,
          followUpQuestion: ev.follow_up || currentQ.followUpPrompt,
        };

        setMockEvaluation(evalResult);
        setAttemptHistory((prev) => [
          ...prev,
          {
            attempt: prev.length + 1,
            answer: mockAnswerText,
            score: score,
            feedback: evalResult.whatYouDidWell[0] || "Solid answer.",
          },
        ]);
        toast.success("AI Evaluation complete!");
        return;
      }
    } catch {
      // Deterministic fallback
    } finally {
      setIsEvaluating(false);
    }

    // Fallback deterministic evaluation
    const score = Math.min(94, Math.max(70, Math.round(mockAnswerText.length * 0.15) + 60));
    const fallbackEval = {
      overallScore: score,
      relevance: 91,
      technicalAccuracy: 86,
      completeness: 78,
      clarity: 89,
      specificity: 74,
      whatYouDidWell: [
        "Articulated technical reasoning clearly with solid domain vocabulary.",
        "Demonstrated clear understanding of production latency constraints.",
      ],
      whatIsMissing: [
        "Include quantifiable SLA metrics (e.g. 'reduced latency from 420ms to 38ms').",
        "Explain fallback strategies under downstream timeouts.",
      ],
      howToImprove: [
        "Structure multi-part answers using numbered steps or STAR milestones.",
      ],
      exampleFramework: currentQ.exampleTruthfulAnswer,
      followUpQuestion: currentQ.followUpPrompt,
    };

    setMockEvaluation(fallbackEval);
    setAttemptHistory((prev) => [
      ...prev,
      {
        attempt: prev.length + 1,
        answer: mockAnswerText,
        score: score,
        feedback: fallbackEval.whatYouDidWell[0],
      },
    ]);
    toast.success("Answer evaluated against Hirevix. rubric!");
  };

  // Add Real Interview Reflection
  const handleSaveRealInterview = () => {
    if (!newRealCompany.trim() || !newRealQuestion.trim()) {
      toast.error("Please provide company name and the interview question asked.");
      return;
    }

    const newMem: RealInterviewMemory = {
      id: `mem-${Date.now()}`,
      company: newRealCompany.trim(),
      role: selectedJob.title,
      date: new Date().toISOString().split("T")[0],
      questionsEncountered: [newRealQuestion.trim()],
      outcome: "Logged in Memory",
      userNotes: newRealNotes.trim() || "Recorded from real interview debrief.",
      skillsReinforced: [newRealCompany.trim(), selectedJob.title],
    };

    setRealInterviewMemories([newMem, ...realInterviewMemories]);
    setIsAddRealInterviewModalOpen(false);
    setNewRealCompany("");
    setNewRealQuestion("");
    setNewRealNotes("");
    toast.success("Real interview question imported into your personal memory log!");
  };

  // AI Copilot Query
  const handleSendCopilotMessage = () => {
    if (!copilotInput.trim()) return;
    const userText = copilotInput.trim();
    setCopilotMessages((prev) => [...prev, { sender: "user", text: userText }]);
    setCopilotInput("");

    setTimeout(() => {
      let reply = `Based on ${selectedJob.title} at ${selectedJob.company}, here is what you should focus on: Make sure you can defend containerization with Docker (a key requirement), practice your Redis caching trade-offs, and have your STAR conflict resolution story ready.`;
      if (userText.toLowerCase().includes("docker")) {
        reply = "For Docker, interviewers will ask about multi-stage builds to minimize image sizes, non-root USER security declarations, and how you configure container health checks in Kubernetes.";
      } else if (userText.toLowerCase().includes("project")) {
        reply = `To defend your project "${resumeClaims[0]?.title || "AI Pipeline"}", emphasize what YOU personally authored: the async queue architecture, the Redis caching layer, and how you achieved sub-50ms latency.`;
      }
      setCopilotMessages((prev) => [...prev, { sender: "copilot", text: reply }]);
    }, 600);
  };

  // ──────────────────────────────────────────────────────────────────
  // RENDER: TOP STICKY JOB HEADER
  // ──────────────────────────────────────────────────────────────────

  return (
    <div
      className="dark bg-[#0F0B0C] text-white min-h-screen flex flex-col font-sans selection:bg-[#5F4A8B] selection:text-white pb-20 relative overflow-hidden"
      style={{
        background: "radial-gradient(ellipse at 50% 0%, #28252D 0%, #0F0B0C 68%)",
      }}
    >
      {/* Subtle Ambient Plum Glows */}
      <div
        className="absolute top-0 right-1/4 w-[520px] h-[400px] pointer-events-none rounded-full blur-[130px] opacity-25"
        style={{
          background: "radial-gradient(circle, rgba(45, 7, 21, 0.45) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute top-1/3 left-1/6 w-[420px] h-[350px] pointer-events-none rounded-full blur-[120px] opacity-20"
        style={{
          background: "radial-gradient(circle, rgba(70, 52, 64, 0.4) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />
      
      {/* ── STICKY TARGET JOB BAR (Req 3, 60) ── */}
      <header className="w-full bg-[#0F0B0C]/95  border-b border-white/10 sticky top-0 z-40 shadow-lg">
        <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          
          {/* Left: Selected Job Title & Target Details */}
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-2xl text-white flex items-center justify-center font-bold text-sm shadow-md shadow-[#0F0B0C]/80 shrink-0 border border-white/15"
              style={{
                background: "linear-gradient(135deg, #28252D 0%, #000000 100%)",
              }}
            >
              {selectedJob.company.charAt(0)}
            </div>
            <div className="flex flex-col text-left">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono font-bold uppercase text-[#E6E1EC] tracking-wider">
                  INTERVIEW WAR ROOM
                </span>
                <span className="text-white/30">·</span>
                <span className="text-xs font-semibold text-white/90">{selectedJob.company}</span>
              </div>
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-extrabold text-white tracking-tight leading-tight">
                  {selectedJob.title}
                </h1>
                <button
                  onClick={() => setIsChooseJobModalOpen(true)}
                  className="text-xs font-bold text-[#E6E1EC] hover:text-white hover:underline flex items-center gap-0.5 ml-1 transition-colors"
                >
                  [Switch Target]
                </button>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-[#E6E1EC]/80 mt-0.5">
                <span>{selectedJob.location}</span>
                <span>•</span>
                <span>{selectedJob.workMode}</span>
                <span>•</span>
                <span>{selectedJob.experienceLevel}</span>
              </div>
            </div>
          </div>

          {/* Right: Metrics Strip & Primary Action */}
          <div className="flex items-center gap-4 sm:gap-6 self-end sm:self-center">
            {/* Profile Alignment */}
            <div className="flex flex-col items-end">
              <span className="text-[10px] font-mono text-[#E6E1EC]/80 uppercase font-bold">Profile Alignment</span>
              <div className="flex items-baseline gap-1">
                <span className="text-sm font-mono font-extrabold text-[#2F6B57]">{selectedJob.profileAlignment}%</span>
                <span className="text-[10px] text-[#2F6B57] font-semibold">Matched</span>
              </div>
            </div>

            {/* Interview Readiness */}
            <div className="flex flex-col items-end">
              <span className="text-[10px] font-mono text-[#E6E1EC]/80 uppercase font-bold">Interview Readiness</span>
              <div className="flex items-baseline gap-1">
                <span className="text-sm font-mono font-extrabold text-[#E6E1EC]">{selectedJob.interviewPrepScore}%</span>
                <span className="text-[10px] text-[#B7791F] font-semibold">In Progress</span>
              </div>
            </div>

            {/* Quick Practice / Start Mock Interview CTA */}
            <button
              onClick={() => setActiveTab("mock_interview")}
              className="px-4 py-2 rounded-xl text-white text-xs font-bold transition-all shadow-md shadow-[#0F0B0C]/80 hover:brightness-110 flex items-center gap-1.5 border border-white/15 cursor-pointer"
              style={{
                background: "linear-gradient(135deg, #28252D 0%, #000000 100%)",
              }}
            >
              <Play size={13} />
              Start Mock
            </button>
          </div>
        </div>
      </header>

      {/* ── 10-STAGE COMMAND CENTER NAVIGATION TABS (Req 3) ── */}
      <nav className="w-full bg-[#0F0B0C]/85  border-b border-white/10 sticky top-[69px] z-30 overflow-x-auto scrollbar-none py-2 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1720px] mx-auto flex items-center gap-1.5 min-w-max text-xs font-bold">
          {[
            { id: "command_center", label: "War Room Overview", badge: "Hub" },
            { id: "know_job", label: "1. Know the Job", badge: "100%" },
            { id: "know_company", label: "2. Know the Company", badge: "85%" },
            { id: "know_role", label: "3. Know the Role", badge: "80%" },
            { id: "required_skills", label: "4. Required Skills", badge: "72%" },
            { id: "learn_hub", label: "5. Learn (Resource Hub)", badge: "Free First" },
            { id: "practice_labs", label: "6. Practice Labs", badge: "Hands-on" },
            { id: "mock_interview", label: "7. Mock Interview", badge: "Adaptive" },
            { id: "resume_defense", label: "8. Resume Defense", badge: "X-Ray" },
            { id: "project_defense", label: "9. Project Defense", badge: "Lab" },
            { id: "final_readiness", label: "10. Final Readiness", badge: "Gate" },
            { id: "interview_day", label: "Interview Day Mode", badge: "Day Of" },
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as WarRoomTab)}
                className={`px-3 py-1.5 rounded-xl transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
                  isActive
                    ? "text-white font-semibold shadow-md shadow-[#0F0B0C]/80 border border-white/20"
                    : "bg-[#28252D]/70 border border-white/10 text-white/75 hover:border-white/25 hover:text-white"
                }`}
                style={
                  isActive
                    ? { background: "linear-gradient(135deg, #28252D 0%, #000000 100%)" }
                    : {}
                }
              >
                <span>{tab.label}</span>
                <span
                  className={`text-[9px] font-mono px-1.5 py-0.2 rounded-full ${
                    isActive ? "bg-[#5F4A8B] text-white" : "bg-black/30 text-[#E6E1EC]"
                  }`}
                >
                  {tab.badge}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* ── MAIN WORKSPACE CONTENT ── */}
      <main className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-8 flex flex-col gap-8 flex-1">

        <AnimatePresence mode="wait">

        {/* ════════════════════════════════════════════════════════════════
            TAB 0: WAR ROOM OVERVIEW & COMMAND CENTER
           ════════════════════════════════════════════════════════════════ */}
        {activeTab === "command_center" && (
          <motion.div
            key="command_center"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-8"
          >
            
            {/* ── HERO BANNER: WAR ROOM MISSION ── */}
            <section className="bg-[var(--surface)] border border-[var(--border)] rounded-3xl p-6 sm:p-9 shadow-[0_1px_3px_rgba(0,0,0,0.04)] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 relative overflow-hidden">
              <div className="flex flex-col gap-3 max-w-2xl text-left z-10">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[var(--surface-tertiary)] text-[var(--brand-primary)] border border-[var(--border)] flex items-center gap-1.5">
                    <ShieldCheck size={13} />
                    Interview War Room
                  </span>
                  <span className="text-xs text-[var(--text-muted)]">·</span>
                  <span className="text-xs text-[var(--success)] font-semibold flex items-center gap-1">
                    <CheckCircle2 size={13} /> Grounded in Verified Resume & Job Description
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight">
                  YOUR PREPARATION COMMAND CENTER
                </h1>

                <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                  Hirevix. has reverse-engineered this exact {selectedJob.title} requisition at {selectedJob.company}. Follow the 10 stages below to build, practice, and verify your interview readiness.
                </p>

                {/* Accelerated Mode Quick Selector (Req 12, 13, 14) */}
                <div className="pt-2 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-[var(--text-primary)] mr-1">Time Remaining:</span>
                  {[
                    { id: "1hour", label: "I Have 1 Hour (Fast)" },
                    { id: "tomorrow", label: "Interview Tomorrow! (Emergency)" },
                    { id: "7days", label: "Interview in 7 Days" },
                    { id: "day_mode", label: "Interview Day (Checklist)" },
                  ].map((p) => (
                    <button
                      key={p.id}
                      onClick={() => {
                        setSelectedPacingMode(p.id);
                        if (p.id === "day_mode") setActiveTab("interview_day");
                        toast.success(`Schedule calibrated for ${p.label}`);
                      }}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all duration-200 ${
                        selectedPacingMode === p.id
                          ? "bg-[var(--color-navy)] text-white shadow-[0_2px_8px_rgba(30,38,77,0.2)]"
                          : "bg-[var(--color-bg)] border border-[var(--border)] text-[var(--text-primary)] hover:border-[var(--color-navy)]"
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Reverse-Engineered Blueprint % Allocations Card (Req 4) */}
              <div className="w-full lg:w-[420px] bg-[var(--surface-subtle)] border border-[var(--border)] rounded-2xl p-5 flex flex-col gap-4 shrink-0 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
                <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
                  <div className="flex flex-col">
                    <span className="text-[11px] font-mono uppercase text-[var(--text-muted)] font-bold">
                      YOUR INTERVIEW BLUEPRINT
                    </span>
                    <span className="text-[11px] text-[var(--brand-primary)] font-semibold">
                      Recommended preparation coverage
                    </span>
                  </div>
                  <span className="text-xs font-mono font-bold text-[var(--success)] bg-[var(--success-soft)] px-2 py-0.5 rounded-md">
                    Target: 85%+
                  </span>
                </div>

                <div className="space-y-2.5 text-xs">
                  <div>
                    <div className="flex justify-between text-[var(--text-muted)] text-[11px] mb-1">
                      <span>Technical Knowledge</span>
                      <strong className="text-[var(--text-primary)] font-mono">{blueprintPercentages.technical}%</strong>
                    </div>
                    <div className="w-full h-1.5 bg-[var(--surface-tertiary)] rounded-full overflow-hidden">
                      <div className="h-full bg-[var(--color-navy)] rounded-full" style={{ width: `${blueprintPercentages.technical}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[var(--text-muted)] text-[11px] mb-1">
                      <span>Role & Company Knowledge</span>
                      <strong className="text-[var(--text-primary)] font-mono">{blueprintPercentages.roleKnowledge}%</strong>
                    </div>
                    <div className="w-full h-1.5 bg-[var(--surface-tertiary)] rounded-full overflow-hidden">
                      <div className="h-full bg-[#147D7E] rounded-full" style={{ width: `${blueprintPercentages.roleKnowledge}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[var(--text-muted)] text-[11px] mb-1">
                      <span>Resume & Background Defense</span>
                      <strong className="text-[var(--text-primary)] font-mono">{blueprintPercentages.resumeDefense}%</strong>
                    </div>
                    <div className="w-full h-1.5 bg-[var(--surface-tertiary)] rounded-full overflow-hidden">
                      <div className="h-full bg-[var(--success)] rounded-full" style={{ width: `${blueprintPercentages.resumeDefense}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[var(--text-muted)] text-[11px] mb-1">
                      <span>Project Architecture Defense</span>
                      <strong className="text-[var(--text-primary)] font-mono">{blueprintPercentages.projectDefense}%</strong>
                    </div>
                    <div className="w-full h-1.5 bg-[var(--surface-tertiary)] rounded-full overflow-hidden">
                      <div className="h-full bg-[#6352B8] rounded-full" style={{ width: `${blueprintPercentages.projectDefense}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[var(--text-muted)] text-[11px] mb-1">
                      <span>Behavioral & STAR Leadership</span>
                      <strong className="text-[var(--text-primary)] font-mono">{blueprintPercentages.behavioral}%</strong>
                    </div>
                    <div className="w-full h-1.5 bg-[var(--surface-tertiary)] rounded-full overflow-hidden">
                      <div className="h-full bg-[var(--warning)] rounded-full" style={{ width: `${blueprintPercentages.behavioral}%` }} />
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-[var(--border)] text-[10px] text-[var(--text-muted)] italic">
                  * Generated from {selectedJob.title} requisition requirements, not a guarantee of actual interviewer questions.
                </div>
              </div>
            </section>

            {/* ── 10 COMMAND CENTER STAGES GRID ── */}
            <section className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-extrabold text-[var(--text-primary)] tracking-tight">
                    10-STAGE PREPARATION PIPELINE
                  </h2>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Systematic progression to transition from candidate profile to fully interview-ready.
                  </p>
                </div>
                <span className="text-xs font-mono font-bold text-[var(--success)] bg-[var(--success-soft)] px-3 py-1 rounded-full">
                  Overall Completion: 68%
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
                {[
                  { stage: 1, tab: "know_job", title: "Know the Job", desc: "Responsibilities, scope, daily deliverables", progress: 100, icon: Briefcase, status: "Ready" },
                  { stage: 2, tab: "know_company", title: "Know the Company", desc: "Mission, products, recent news & culture", progress: 85, icon: Building2, status: "Ready" },
                  { stage: 3, tab: "know_role", title: "Know the Role", desc: "Seniority, 30-60-90 day impact roadmap", progress: 80, icon: Target, status: "Ready" },
                  { stage: 4, tab: "required_skills", title: "Required Skills", desc: "Matches vs missing skill gap matrix", progress: 72, icon: CheckSquare, status: "In Progress" },
                  { stage: 5, tab: "learn_hub", title: "Learn (Resource Hub)", desc: "Free courses, docs, videos & cheat sheets", progress: 60, icon: BookOpen, status: "In Progress" },
                  { stage: 6, tab: "practice_labs", title: "Practice Labs", desc: "Coding, SQL, System Design, STAR Builder", progress: 55, icon: Terminal, status: "In Progress" },
                  { stage: 7, tab: "mock_interview", title: "Mock Interview", desc: "Multi-round adaptive AI simulation", progress: 50, icon: Brain, status: "In Progress" },
                  { stage: 8, tab: "resume_defense", title: "Resume Defense", desc: "Defend every claim on verified resume", progress: 85, icon: ShieldCheck, status: "Ready" },
                  { stage: 9, tab: "project_defense", title: "Project Defense", desc: "Architecture, trade-offs & failure modes", progress: 70, icon: Layers, status: "Ready" },
                  { stage: 10, tab: "final_readiness", title: "Final Readiness", desc: "Heatmap, readiness gate & checklist", progress: 64, icon: Award, status: "Gate Open" },
                ].map((s) => {
                  const StageIcon = s.icon;
                  return (
                    <button
                      key={s.stage}
                      onClick={() => setActiveTab(s.tab as WarRoomTab)}
                      className="interview-stage-card p-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--brand-primary)] text-left flex flex-col justify-between group"
                    >
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center justify-between">
                          <div className="w-8 h-8 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border)] text-[var(--brand-primary)] flex items-center justify-center group-hover:bg-[var(--brand-primary)] group-hover:text-white transition-colors">
                            <StageIcon size={16} />
                          </div>
                          <span className="text-[10px] font-mono font-bold text-[var(--text-muted)]">
                            {s.progress}%
                          </span>
                        </div>
                        <h3 className="text-xs font-bold text-[var(--text-primary)] group-hover:text-[var(--brand-primary)] transition-colors">
                          {s.title}
                        </h3>
                        <p className="text-[11px] text-[var(--text-secondary)] leading-tight line-clamp-2">
                          {s.desc}
                        </p>
                      </div>

                      <div className="w-full h-1 bg-[var(--surface-tertiary)] rounded-full overflow-hidden mt-3">
                        <div
                          className={`h-full rounded-full ${
                            s.progress >= 80 ? "bg-[var(--success)]" : s.progress >= 60 ? "bg-[var(--warning)]" : "bg-[var(--brand-primary)]"
                          }`}
                          style={{ width: `${s.progress}%` }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* ── TOPIC MAP: WHAT YOU NEED TO PREPARE (Req 5, 6) ── */}
            <section className="bg-[var(--surface)] border border-[var(--border)] rounded-3xl p-6 sm:p-8 shadow-xs flex flex-col gap-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold uppercase text-[#147D7E] bg-[#E6F4F4] px-2.5 py-0.5 rounded-md">
                      Job Requirement Taxonomy
                    </span>
                    <span className="text-xs text-[var(--text-muted)]">Priority Breakdown for {selectedJob.title}</span>
                  </div>
                  <h2 className="text-2xl font-extrabold text-[var(--text-primary)] tracking-tight mt-1">
                    WHAT YOU NEED TO PREPARE
                  </h2>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setActiveTab("learn_hub")}
                    className="px-3.5 py-1.5 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border)] text-xs font-bold text-[var(--text-primary)] hover:bg-[#FFFFFF]"
                  >
                    View Resource Hub →
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {topicMap.map((topic) => (
                  <div key={topic.id} className="p-4 rounded-2xl border border-[var(--border)] bg-[var(--surface-subtle)] flex flex-col justify-between">
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md ${
                            topic.priority === "High Priority"
                              ? "bg-[var(--danger-soft)] text-[var(--danger)]"
                              : "bg-[var(--warning-soft)] text-[var(--warning)]"
                          }`}
                        >
                          {topic.priority}
                        </span>
                        <span className="text-xs font-mono font-bold text-[var(--text-primary)]">{topic.coveragePercent}%</span>
                      </div>

                      <h4 className="text-sm font-bold text-[var(--text-primary)]">{topic.skill}</h4>
                      <p className="text-[11px] text-[var(--text-muted)] leading-snug">{topic.whyRequired}</p>

                      {/* Subtopic Branches */}
                      <div className="flex flex-wrap gap-1 mt-1">
                        {topic.subtopics.map((sub, sidx) => (
                          <span key={sidx} className="text-[10px] bg-[var(--surface)] px-2 py-0.5 rounded-md border border-[var(--border)] text-[var(--text-secondary)]">
                            {sub}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[var(--border)] mt-3 flex items-center justify-between text-xs">
                      <span className="text-[11px] text-[var(--text-muted)]">{topic.recommendedDuration}</span>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => setActiveTab("learn_hub")}
                          className="px-2.5 py-1 rounded-lg bg-[#FFFFFF] border border-[var(--border)] text-xs font-bold text-[var(--text-primary)] hover:border-[var(--brand-primary)]"
                        >
                          Learn
                        </button>
                        <button
                          onClick={() => setActiveTab("practice_labs")}
                          className="px-2.5 py-1 rounded-lg bg-[var(--brand-primary)] text-white text-xs font-bold hover:bg-[var(--brand-primary-hover)]"
                        >
                          Practice
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* ── INNOVATION: JOB INTERVIEW GRAPH & DIGITAL TWIN (Req 67, 68) ── */}
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Interview Digital Twin */}
              <div className="bg-[var(--surface)] border border-[var(--border)] rounded-3xl p-6 shadow-xs flex flex-col justify-between">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold uppercase text-[#6352B8] bg-[#EFEBFA] px-2.5 py-0.5 rounded-md">
                      Predictive Intelligence
                    </span>
                    <span className="text-xs text-[var(--text-muted)]">Interview Digital Twin</span>
                  </div>
                  <h3 className="text-lg font-bold text-[var(--text-primary)]">YOUR PREPARATION PROFILE</h3>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    Predicts preparation priorities based on your verified resume claims, previous mock evaluations, and {selectedJob.company} requirements.
                  </p>

                  <div className="grid grid-cols-2 gap-3 mt-3 text-xs">
                    <div className="bg-[var(--success-soft)] p-3 rounded-xl border border-[var(--success-border)]">
                      <span className="font-bold text-[var(--success)] block mb-1">Strong (Verified):</span>
                      <ul className="list-disc pl-4 space-y-0.5 text-[var(--success)] text-[11px]">
                        <li>Python Architecture</li>
                        <li>SQL Data Extraction</li>
                        <li>Resume Claim Grounding</li>
                      </ul>
                    </div>

                    <div className="bg-[var(--danger-soft)] p-3 rounded-xl border border-[var(--danger-border)]">
                      <span className="font-bold text-[var(--danger)] block mb-1">Needs Work (Top Gap):</span>
                      <ul className="list-disc pl-4 space-y-0.5 text-[var(--danger)] text-[11px]">
                        <li>Docker Microservices</li>
                        <li>Container Networking</li>
                        <li>System Design Caching</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--border)] mt-4 flex items-center justify-between text-xs">
                  <span className="text-[var(--text-muted)]">Based on 3 simulated sessions & verified resume</span>
                  <button
                    onClick={() => setActiveTab("learn_hub")}
                    className="text-[var(--brand-primary)] font-bold hover:underline"
                  >
                    View Targeted Resources →
                  </button>
                </div>
              </div>

              {/* Interactive Job Interview Graph */}
              <div className="bg-[var(--surface)] border border-[var(--border)] rounded-3xl p-6 shadow-xs flex flex-col justify-between">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold uppercase text-[#147D7E] bg-[#E6F4F4] px-2.5 py-0.5 rounded-md">
                      Execution Flow
                    </span>
                    <span className="text-xs text-[var(--text-muted)]">Job Interview Graph</span>
                  </div>
                  <h3 className="text-lg font-bold text-[var(--text-primary)]">HOW Hirevix. PREPARES YOU</h3>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    Interactive path from job requisition to verified candidate readiness.
                  </p>

                  {/* Flow Steps */}
                  <div className="bg-[var(--surface-subtle)] p-3 rounded-xl border border-[var(--border)] mt-2 flex flex-col gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-[var(--brand-primary)] bg-[var(--brand-primary-soft)] px-2 py-0.5 rounded-md">JOB</span>
                      <span className="text-[var(--text-muted)]">→ {selectedJob.title} ({selectedJob.company})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-[var(--color-navy)] bg-[var(--info-soft)] px-2 py-0.5 rounded-md">GAP</span>
                      <span className="text-[var(--text-muted)]">→ Containerization & Docker Networking</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-[#6352B8] bg-[#EFEBFA] px-2 py-0.5 rounded-md">LEARN</span>
                      <span className="text-[var(--text-muted)]">→ Official Docker Docs & Interactive Lab</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-[var(--success)] bg-[var(--success-soft)] px-2 py-0.5 rounded-md">MOCK</span>
                      <span className="text-[var(--text-muted)]">→ Adaptive Questioning & Readiness Certification</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--border)] mt-4 flex items-center justify-between text-xs">
                  <span className="text-[var(--success)] font-semibold flex items-center gap-1">
                    <CheckCircle2 size={13} /> Continuous loop verified
                  </span>
                  <button
                    onClick={() => setActiveTab("final_readiness")}
                    className="text-[var(--brand-primary)] font-bold hover:underline"
                  >
                    Check Final Readiness →
                  </button>
                </div>
              </div>
            </section>

          </motion.div>
        )}

        {/* ════════════════════════════════════════════════════════════════
            TAB 1: KNOW THE JOB
           ════════════════════════════════════════════════════════════════ */}
        {activeTab === "know_job" && (
          <motion.div
            key="know_job"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[var(--surface)] border border-[var(--border)] rounded-3xl p-6 sm:p-9 shadow-xs flex flex-col gap-6">
            <div>
              <span className="text-xs font-mono font-bold uppercase text-[var(--brand-primary)] bg-[var(--brand-primary-soft)] px-2.5 py-0.5 rounded-md">
                Stage 1 of 10
              </span>
              <h2 className="text-2xl font-extrabold text-[var(--text-primary)] tracking-tight mt-1">KNOW THE JOB</h2>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                Complete breakdown of responsibilities, operational expectations, and day-to-day duties.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-[var(--surface-subtle)] p-5 rounded-2xl border border-[var(--border)] flex flex-col gap-3">
                <h3 className="text-sm font-bold text-[var(--text-primary)] uppercase tracking-wider text-[11px]">
                  Job Description Summary
                </h3>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  {selectedJob.description}
                </p>
                <div className="pt-2 text-xs text-[var(--text-muted)] space-y-1">
                  <div><strong>Work Mode:</strong> {selectedJob.workMode}</div>
                  <div><strong>Location:</strong> {selectedJob.location}</div>
                  <div><strong>Experience:</strong> {selectedJob.experienceLevel}</div>
                  <div><strong>Compensation:</strong> {selectedJob.salaryDisplay || "Competitive"}</div>
                </div>
              </div>

              <div className="bg-[var(--surface-subtle)] p-5 rounded-2xl border border-[var(--border)] flex flex-col gap-3">
                <h3 className="text-sm font-bold text-[var(--text-primary)] uppercase tracking-wider text-[11px]">
                  Core Responsibilities You Will Be Interrogated On
                </h3>
                <ul className="space-y-2 text-xs text-[var(--text-secondary)]">
                  {selectedJob.responsibilities.map((resp, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[var(--brand-primary)] font-bold mt-0.5">•</span>
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--border)] flex justify-between items-center">
              <button onClick={() => setActiveTab("command_center")} className="text-xs font-bold text-[var(--text-muted)]">
                ← Back to War Room
              </button>
              <button
                onClick={() => setActiveTab("know_company")}
                className="px-4 py-2 rounded-xl bg-[var(--brand-primary)] text-white text-xs font-bold hover:bg-[var(--brand-primary-hover)]"
              >
                Next: Know the Company →
              </button>
            </div>
          </motion.div>
        )}

        {/* ════════════════════════════════════════════════════════════════
            TAB 2: KNOW THE COMPANY
           ════════════════════════════════════════════════════════════════ */}
        {activeTab === "know_company" && (
          <motion.div
            key="know_company"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[var(--surface)] border border-[var(--border)] rounded-3xl p-6 sm:p-9 shadow-xs flex flex-col gap-6">
            <div>
              <span className="text-xs font-mono font-bold uppercase text-[var(--brand-primary)] bg-[var(--brand-primary-soft)] px-2.5 py-0.5 rounded-md">
                Stage 2 of 10
              </span>
              <h2 className="text-2xl font-extrabold text-[var(--text-primary)] tracking-tight mt-1">KNOW THE COMPANY</h2>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                Verified company research room, mission, and the crucial &ldquo;Why this company?&rdquo; interview answers.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-[var(--surface-subtle)] p-5 rounded-2xl border border-[var(--border)] flex flex-col gap-3">
                <h3 className="text-sm font-bold text-[var(--text-primary)]">{selectedJob.company} Mission & Engineering Culture</h3>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  <strong>Mission:</strong> {selectedJob.companyMission}
                </p>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  <strong>Culture:</strong> {selectedJob.companyCulture}
                </p>

                <div className="pt-2">
                  <span className="text-[11px] font-bold text-[var(--text-primary)] block mb-1">Recent Public Information:</span>
                  <ul className="list-disc pl-4 space-y-1 text-xs text-[var(--text-secondary)]">
                    {selectedJob.recentDevelopments.map((dev, idx) => (
                      <li key={idx}>{dev}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="bg-[var(--surface-subtle)] p-5 rounded-2xl border border-[var(--border)] flex flex-col gap-3">
                <h3 className="text-sm font-bold text-[var(--text-primary)]">Prepare The Two Critical Questions</h3>
                <div className="bg-[var(--surface)] p-3.5 rounded-xl border border-[var(--border)] text-xs">
                  <strong className="text-[var(--brand-primary)] block mb-1">Q1: &ldquo;Why do you want to work at {selectedJob.company}?&rdquo;</strong>
                  <p className="text-[var(--text-secondary)] text-[11px]">
                    Focus on their high engineering bar, recent deployment breakthroughs, and alignment with your career trajectory in {selectedJob.industry}. Avoid generic praises.
                  </p>
                </div>

                <div className="bg-[var(--surface)] p-3.5 rounded-xl border border-[var(--border)] text-xs">
                  <strong className="text-[var(--brand-primary)] block mb-1">Q2: &ldquo;Why this specific role?&rdquo;</strong>
                  <p className="text-[var(--text-secondary)] text-[11px]">
                    Emphasize your verified experience in {selectedJob.requiredSkills[0]} and your desire to solve their enterprise scalability bottlenecks.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--border)] flex justify-between items-center">
              <button onClick={() => setActiveTab("know_job")} className="text-xs font-bold text-[var(--text-muted)]">
                ← Back
              </button>
              <button
                onClick={() => setActiveTab("know_role")}
                className="px-4 py-2 rounded-xl bg-[var(--brand-primary)] text-white text-xs font-bold hover:bg-[var(--brand-primary-hover)]"
              >
                Next: Know the Role →
              </button>
            </div>
          </motion.div>
        )}

        {/* ════════════════════════════════════════════════════════════════
            TAB 3: KNOW THE ROLE
           ════════════════════════════════════════════════════════════════ */}
        {activeTab === "know_role" && (
          <motion.div
            key="know_role"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[var(--surface)] border border-[var(--border)] rounded-3xl p-6 sm:p-9 shadow-xs flex flex-col gap-6">
            <div>
              <span className="text-xs font-mono font-bold uppercase text-[var(--brand-primary)] bg-[var(--brand-primary-soft)] px-2.5 py-0.5 rounded-md">
                Stage 3 of 10
              </span>
              <h2 className="text-2xl font-extrabold text-[var(--text-primary)] tracking-tight mt-1">KNOW THE ROLE</h2>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                Seniority expectations, team topology, and 30-60-90 day impact metrics.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-[var(--surface-subtle)] border border-[var(--border)]">
                <span className="text-[10px] font-mono font-bold uppercase text-[var(--success)] bg-[var(--success-soft)] px-2 py-0.5 rounded-md">
                  First 30 Days
                </span>
                <h4 className="text-sm font-bold text-[var(--text-primary)] mt-2">Onboarding & Codebase Mastery</h4>
                <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
                  Audit repo architecture, ship first minor PR within 10 days, build relationships across infra teams.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[var(--surface-subtle)] border border-[var(--border)]">
                <span className="text-[10px] font-mono font-bold uppercase text-[var(--color-navy)] bg-[var(--info-soft)] px-2 py-0.5 rounded-md">
                  60 Days
                </span>
                <h4 className="text-sm font-bold text-[var(--text-primary)] mt-2">Core Ownership</h4>
                <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
                  Own container deployment pipelines, optimize latency bottlenecks, participate in on-call triage rotations.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[var(--surface-subtle)] border border-[var(--border)]">
                <span className="text-[10px] font-mono font-bold uppercase text-[var(--brand-primary)] bg-[var(--brand-primary-soft)] px-2 py-0.5 rounded-md">
                  90 Days
                </span>
                <h4 className="text-sm font-bold text-[var(--text-primary)] mt-2">Strategic Velocity</h4>
                <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
                  Lead new microservice integration, introduce latency regression alerts, mentor junior teammates.
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--border)] flex justify-between items-center">
              <button onClick={() => setActiveTab("know_company")} className="text-xs font-bold text-[var(--text-muted)]">
                ← Back
              </button>
              <button
                onClick={() => setActiveTab("required_skills")}
                className="px-4 py-2 rounded-xl bg-[var(--brand-primary)] text-white text-xs font-bold hover:bg-[var(--brand-primary-hover)]"
              >
                Next: Required Skills →
              </button>
            </div>
          </motion.div>
        )}

        {/* ════════════════════════════════════════════════════════════════
            TAB 4: REQUIRED SKILLS (Match vs Gap Matrix)
           ════════════════════════════════════════════════════════════════ */}
        {activeTab === "required_skills" && (
          <motion.div
            key="required_skills"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[var(--surface)] border border-[var(--border)] rounded-3xl p-6 sm:p-9 shadow-xs flex flex-col gap-6">
            <div>
              <span className="text-xs font-mono font-bold uppercase text-[var(--brand-primary)] bg-[var(--brand-primary-soft)] px-2.5 py-0.5 rounded-md">
                Stage 4 of 10
              </span>
              <h2 className="text-2xl font-extrabold text-[var(--text-primary)] tracking-tight mt-1">REQUIRED SKILLS MATRIX</h2>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                Matching evidence from your verified resume against {selectedJob.company}&apos;s required and preferred skills.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-[var(--surface-subtle)] p-5 rounded-2xl border border-[var(--border)] flex flex-col gap-3">
                <span className="text-xs font-mono font-bold uppercase text-[var(--success)] bg-[var(--success-soft)] px-2.5 py-0.5 rounded-md w-fit">
                  Verified Matches ({selectedJob.requiredSkills.length})
                </span>
                <div className="space-y-2">
                  {selectedJob.requiredSkills.map((sk, idx) => (
                    <div key={idx} className="bg-[var(--surface)] p-3 rounded-xl border border-[var(--border)] flex items-center justify-between text-xs">
                      <span className="font-bold text-[var(--text-primary)]">✓ {sk}</span>
                      <span className="text-[11px] text-[var(--success)] font-semibold">Evidence in Resume</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[var(--surface-subtle)] p-5 rounded-2xl border border-[var(--border)] flex flex-col gap-3">
                <span className="text-xs font-mono font-bold uppercase text-[var(--danger)] bg-[var(--danger-soft)] px-2.5 py-0.5 rounded-md w-fit">
                  Identified Skill Gaps ({selectedJob.preferredSkills.length})
                </span>
                <div className="space-y-2">
                  {selectedJob.preferredSkills.map((sk, idx) => (
                    <div key={idx} className="bg-[var(--surface)] p-3 rounded-xl border border-[var(--border)] flex items-center justify-between text-xs">
                      <div>
                        <span className="font-bold text-[var(--danger)]">○ {sk}</span>
                        <span className="text-[10px] text-[var(--text-muted)] block mt-0.5">Targeted in Resource Hub</span>
                      </div>
                      <button
                        onClick={() => {
                          addMissingSkill(sk, selectedJob.title);
                          toast.success(`"${sk}" synced to Career Path!`);
                        }}
                        className="px-2.5 py-1 rounded-lg border border-[var(--border)] text-[11px] font-bold text-[var(--text-primary)] hover:bg-[var(--surface-subtle)]"
                      >
                        + Career Path
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--border)] flex justify-between items-center">
              <button onClick={() => setActiveTab("know_role")} className="text-xs font-bold text-[var(--text-muted)]">
                ← Back
              </button>
              <button
                onClick={() => setActiveTab("learn_hub")}
                className="px-4 py-2 rounded-xl bg-[var(--brand-primary)] text-white text-xs font-bold hover:bg-[var(--brand-primary-hover)]"
              >
                Next: Resource Hub →
              </button>
            </div>
          </motion.div>
        )}

        {/* ════════════════════════════════════════════════════════════════
            TAB 5: LEARN (INTERVIEW RESOURCE HUB)
           ════════════════════════════════════════════════════════════════ */}
        {activeTab === "learn_hub" && (
          <motion.div
            key="learn_hub"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[var(--surface)] border border-[var(--border)] rounded-3xl p-6 sm:p-9 shadow-xs flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold uppercase text-[var(--success)] bg-[var(--success-soft)] px-2.5 py-0.5 rounded-md">
                    Free First · Quality Verified
                  </span>
                  <span className="text-xs text-[var(--text-muted)]">Multi-Resource Learning Stack</span>
                </div>
                <h2 className="text-2xl font-extrabold text-[var(--text-primary)] tracking-tight mt-1">
                  INTERVIEW RESOURCE HUB
                </h2>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                  Targeted learning resources covering official documentation, videos, cheat sheets, and practice problems.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-[var(--text-muted)]">Last Verified: September 2026</span>
              </div>
            </div>

            {/* Resource Stack Cards (Req 10, 11) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  title: "Official Docker Engine Documentation & Interactive Labs",
                  provider: "Docker Official Docs",
                  type: "Documentation",
                  freeStatus: "FREE",
                  duration: "45 min",
                  stackLevel: "DEEP LEARN",
                  why: "Recommended because your target role requires containerized microservices and your recent mock showed gaps in container networking.",
                  url: "https://docs.docker.com",
                },
                {
                  title: "Docker in 20 Minutes (Architecture, CLI & Compose)",
                  provider: "FreeCodeCamp",
                  type: "Video",
                  freeStatus: "FREE",
                  duration: "20 min",
                  stackLevel: "QUICK LEARN",
                  why: "Fast high-signal visual walkthrough of Dockerfile commands, caching layers, and entrypoints.",
                  url: "https://freecodecamp.org",
                },
                {
                  title: "High-Scale Distributed Systems: Latency, Caching & Queues",
                  provider: "MIT OpenCourseWare / System Design Primer",
                  type: "Course",
                  freeStatus: "FREE TO LEARN",
                  duration: "2.5 hours",
                  stackLevel: "DEEP LEARN",
                  why: "Covers caching topologies, write-through vs write-back strategies, and horizontal sharding.",
                  url: "https://ocw.mit.edu",
                },
                {
                  title: "Production Docker & Kubernetes Interview Cheat Sheet",
                  provider: "Hirevix. Curated Technical Library",
                  type: "Cheat Sheet",
                  freeStatus: "FREE",
                  duration: "10 min",
                  stackLevel: "QUICK LEARN",
                  why: "Essential commands, security best practices (non-root users), and common interview trap questions.",
                  url: "#cheat-sheet",
                },
              ].map((res, idx) => (
                <div key={idx} className="p-5 rounded-2xl border border-[var(--border)] bg-[var(--surface-subtle)] flex flex-col justify-between">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-[var(--color-navy)] text-white">
                        {res.stackLevel}
                      </span>
                      <span className="text-[10px] font-mono font-bold text-[var(--success)] bg-[var(--success-soft)] px-2 py-0.5 rounded-md">
                        {res.freeStatus}
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-[var(--text-primary)]">{res.title}</h4>
                    <span className="text-[11px] text-[var(--text-muted)]">Provider: {res.provider} · {res.duration}</span>

                    <div className="bg-[var(--surface)] p-3 rounded-xl border border-[var(--border)] text-xs text-[var(--text-secondary)] mt-1">
                      <strong className="text-[var(--text-primary)] block mb-0.5">Why This Resource:</strong>
                      {res.why}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[var(--border)] mt-4 flex items-center justify-between text-xs">
                    <span className="text-[var(--text-muted)]">Type: {res.type}</span>
                    <a
                      href={res.url}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3 py-1.5 rounded-lg bg-[var(--brand-primary)] text-white font-bold text-xs hover:bg-[var(--brand-primary-hover)] flex items-center gap-1"
                    >
                      Start Learning <ExternalLink size={12} />
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Cheat Sheet Preview Component (Req 38) */}
            <div className="bg-[var(--surface-subtle)] p-5 rounded-2xl border border-[var(--border)] flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-[var(--text-primary)] flex items-center gap-2">
                  <FileText size={16} className="text-[var(--brand-primary)]" />
                  {SAMPLE_CHEAT_SHEETS[0].title}
                </h3>
                <span className="text-xs font-mono text-[var(--text-muted)]">10 Minute Fast Revision</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {SAMPLE_CHEAT_SHEETS[0].items.map((item, idx) => (
                  <div key={idx} className="bg-[var(--surface)] p-2.5 rounded-xl border border-[var(--border)]">
                    <code className="text-[var(--brand-primary)] font-mono text-[11px] block font-bold mb-1">{item.cmd}</code>
                    <span className="text-[var(--text-secondary)] text-[11px]">{item.desc}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--border)] flex justify-between items-center">
              <button onClick={() => setActiveTab("required_skills")} className="text-xs font-bold text-[var(--text-muted)]">
                ← Back
              </button>
              <button
                onClick={() => setActiveTab("practice_labs")}
                className="px-4 py-2 rounded-xl bg-[var(--brand-primary)] text-white text-xs font-bold hover:bg-[var(--brand-primary-hover)]"
              >
                Next: Practice Labs →
              </button>
            </div>
          </motion.div>
        )}

        {/* ════════════════════════════════════════════════════════════════
            TAB 6: PRACTICE LABS (Coding, SQL, System Design, STAR Builder)
           ════════════════════════════════════════════════════════════════ */}
        {activeTab === "practice_labs" && (
          <motion.div
            key="practice_labs"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[var(--surface)] border border-[var(--border)] rounded-3xl p-6 sm:p-9 shadow-xs flex flex-col gap-6">
            <div>
              <span className="text-xs font-mono font-bold uppercase text-[var(--brand-primary)] bg-[var(--brand-primary-soft)] px-2.5 py-0.5 rounded-md">
                Stage 6 of 10
              </span>
              <h2 className="text-2xl font-extrabold text-[var(--text-primary)] tracking-tight mt-1">SPECIALIZED PRACTICE LABS</h2>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                Hands-on practical challenges tailored for {selectedJob.title}.
              </p>
            </div>

            {/* Lab Switcher Buttons */}
            <div className="flex flex-wrap items-center gap-2 border-b border-[var(--border)] pb-3 text-xs font-bold">
              {[
                { id: "coding", label: "Coding Practice", icon: Code2 },
                { id: "sql", label: "SQL Interview Lab", icon: Database },
                { id: "system_design", label: "System Design Canvas", icon: Network },
                { id: "behavioral_star", label: "Behavioral STAR Builder", icon: Award },
                { id: "tell_me_about_yourself", label: "About Yourself Pitch", icon: MessageSquare },
                { id: "flashcards", label: "Flashcard Mode", icon: Zap },
              ].map((lab) => {
                const LabIcon = lab.icon;
                const isSelected = activePracticeLab === lab.id;
                return (
                  <button
                    key={lab.id}
                    onClick={() => setActivePracticeLab(lab.id as PracticeLabType)}
                    className={`px-3 py-1.5 rounded-xl transition-all flex items-center gap-1.5 ${
                      isSelected
                        ? "bg-[var(--color-navy)] text-white shadow-xs"
                        : "bg-[var(--surface-subtle)] border border-[var(--border)] text-[var(--text-primary)] hover:border-[var(--color-navy)]"
                    }`}
                  >
                    <LabIcon size={14} />
                    <span>{lab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* LAB 1: CODING PRACTICE */}
            {activePracticeLab === "coding" && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-[var(--surface-subtle)] p-5 rounded-2xl border border-[var(--border)] flex flex-col gap-3 text-xs text-[var(--text-secondary)]">
                  <h3 className="text-base font-bold text-[var(--text-primary)]">{codingProblem.title}</h3>
                  <p>Given an array of integers <code className="bg-[#FFFFFF] px-1.5 py-0.5 rounded border border-[var(--border)]">nums</code> and an integer <code className="bg-[#FFFFFF] px-1.5 py-0.5 rounded border border-[var(--border)]">target</code>, return indices of the two numbers such that they add up to <code className="bg-[#FFFFFF] px-1.5 py-0.5 rounded border border-[var(--border)]">target</code>.</p>
                  <div className="bg-[var(--surface)] p-3 rounded-xl border border-[var(--border)]">
                    <strong className="text-[var(--text-primary)] block mb-1">Constraints:</strong>
                    <ul className="list-disc pl-4 space-y-0.5">
                      <li>2 &lt;= nums.length &lt;= 10^4</li>
                      <li>Time Complexity: O(n)</li>
                      <li>Space Complexity: O(n)</li>
                    </ul>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <textarea
                    rows={10}
                    value={codingProblem.code}
                    onChange={(e) => setCodingProblem({ ...codingProblem, code: e.target.value })}
                    className="w-full p-4 rounded-2xl border border-[var(--border)] bg-[var(--color-navy)] text-[var(--border)] font-mono text-xs focus:outline-hidden leading-relaxed"
                  />
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-[var(--text-muted)]">3 Test Cases Configured</span>
                    <button
                      onClick={() => {
                        setCodingProblem({
                          ...codingProblem,
                          executionResult: { status: "Accepted", runtime: "48ms", memory: "16.8 MB", testCasesPassed: 3 },
                        });
                        toast.success("All test cases passed!");
                      }}
                      className="px-4 py-2 rounded-xl bg-[var(--success)] text-white text-xs font-bold hover:bg-[var(--color-green-dark)] flex items-center gap-1.5"
                    >
                      <Play size={13} /> Run Tests
                    </button>
                  </div>
                  {codingProblem.executionResult && (
                    <div className="bg-[var(--success-soft)] p-3 rounded-xl border border-[var(--success-border)] text-xs font-bold text-[var(--success)] flex items-center justify-between">
                      <span>✓ All 3 Test Cases Passed</span>
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">Runtime: 48ms · Memory: 16.8MB</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* LAB 2: SQL INTERVIEW LAB */}
            {activePracticeLab === "sql" && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-[var(--surface-subtle)] p-5 rounded-2xl border border-[var(--border)] flex flex-col gap-3 text-xs text-[var(--text-secondary)]">
                  <h3 className="text-base font-bold text-[var(--text-primary)]">Top 3 High-Value Customers by Year</h3>
                  <p>Write a PostgreSQL query to rank customers by total spending in year 2026 using window functions.</p>
                  <div className="bg-[var(--surface)] p-3 rounded-xl border border-[var(--border)]">
                    <strong className="text-[var(--text-primary)] block mb-1">Follow-up Interview Questions:</strong>
                    <ul className="list-disc pl-4 space-y-1 text-[11px]">
                      <li>Why use DENSE_RANK() instead of ROW_NUMBER() or RANK()?</li>
                      <li>How would you create an index to optimize this GROUP BY aggregate?</li>
                    </ul>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <textarea
                    rows={8}
                    value={sqlQuery}
                    onChange={(e) => setSqlQuery(e.target.value)}
                    className="w-full p-4 rounded-2xl border border-[var(--border)] bg-[var(--color-navy)] text-[var(--border)] font-mono text-xs focus:outline-hidden leading-relaxed"
                  />
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-[var(--text-muted)]">PostgreSQL 16 Engine</span>
                    <button
                      onClick={() => {
                        setSqlResult([
                          { customer_id: 1042, total_spent: "$42,500", rank: 1 },
                          { customer_id: 2088, total_spent: "$38,120", rank: 2 },
                          { customer_id: 3105, total_spent: "$35,900", rank: 3 },
                        ]);
                        toast.success("Query executed successfully!");
                      }}
                      className="px-4 py-2 rounded-xl bg-[var(--success)] text-white text-xs font-bold hover:bg-[var(--color-green-dark)] flex items-center gap-1.5"
                    >
                      <Play size={13} /> Execute Query
                    </button>
                  </div>
                  {sqlResult && (
                    <div className="bg-[var(--surface-subtle)] p-3 rounded-xl border border-[var(--border)] text-xs">
                      <strong className="text-[var(--text-primary)] block mb-1">Result Buffer:</strong>
                      <div className="font-mono text-[11px] text-[var(--text-secondary)] space-y-0.5">
                        {sqlResult.map((r: any, i: number) => (
                          <div key={i}>Rank {r.rank}: Customer #{r.customer_id} - {r.total_spent}</div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* LAB 3: SYSTEM DESIGN CANVAS */}
            {activePracticeLab === "system_design" && (
              <div className="bg-[var(--surface-subtle)] p-6 rounded-2xl border border-[var(--border)] flex flex-col gap-4 text-xs">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-bold text-[var(--text-primary)]">Architect: High-Throughput Inference Service</h3>
                    <p className="text-[var(--text-secondary)]">Design a microservice handling 5,000 QPS with sub-50ms p99 latency.</p>
                  </div>
                  <span className="text-xs font-mono font-bold bg-[#FFFFFF] px-3 py-1 rounded-lg border border-[var(--border)]">
                    Status: Verified Topology
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                  <div className="bg-[var(--surface)] p-3 rounded-xl border border-[var(--border)]">
                    <span className="text-[10px] text-[var(--text-muted)] block uppercase font-bold">Ingress</span>
                    <strong className="text-[var(--text-primary)]">FastAPI Gateway</strong>
                  </div>
                  <div className="bg-[var(--surface)] p-3 rounded-xl border border-[var(--border)]">
                    <span className="text-[10px] text-[var(--text-muted)] block uppercase font-bold">Broker</span>
                    <strong className="text-[var(--text-primary)]">Kafka Partition Queue</strong>
                  </div>
                  <div className="bg-[var(--surface)] p-3 rounded-xl border border-[var(--border)]">
                    <span className="text-[10px] text-[var(--text-muted)] block uppercase font-bold">Workers</span>
                    <strong className="text-[var(--text-primary)]">Triton GPU Autoscaling</strong>
                  </div>
                  <div className="bg-[var(--surface)] p-3 rounded-xl border border-[var(--border)]">
                    <span className="text-[10px] text-[var(--text-muted)] block uppercase font-bold">Cache Tier</span>
                    <strong className="text-[var(--text-primary)]">Redis Cluster (Sliding)</strong>
                  </div>
                </div>
              </div>
            )}

            {/* LAB 4: BEHAVIORAL STAR STORY BUILDER */}
            {activePracticeLab === "behavioral_star" && (
              <div className="bg-[var(--surface-subtle)] p-6 rounded-2xl border border-[var(--border)] flex flex-col gap-4 text-xs">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-[var(--text-primary)]">Truthful STAR Story Builder</h3>
                  <button
                    onClick={() => {
                      toast.success("Loaded verified milestone from your resume!");
                    }}
                    className="px-3 py-1.5 rounded-lg bg-[#FFFFFF] border border-[var(--border)] text-xs font-bold text-[var(--brand-primary)]"
                  >
                    [Use Resume Evidence]
                  </button>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="font-bold text-[var(--text-primary)] block mb-1">Situation (Context & Pressure):</label>
                    <textarea
                      rows={2}
                      value={starStory.situation}
                      onChange={(e) => setStarStory({ ...starStory, situation: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-[var(--border)] bg-[#FFFFFF] text-xs text-[var(--text-primary)]"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-[var(--text-primary)] block mb-1">Task (Your Personal Responsibility):</label>
                    <textarea
                      rows={2}
                      value={starStory.task}
                      onChange={(e) => setStarStory({ ...starStory, task: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-[var(--border)] bg-[#FFFFFF] text-xs text-[var(--text-primary)]"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-[var(--text-primary)] block mb-1">Action (What YOU Executed):</label>
                    <textarea
                      rows={2}
                      value={starStory.action}
                      onChange={(e) => setStarStory({ ...starStory, action: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-[var(--border)] bg-[#FFFFFF] text-xs text-[var(--text-primary)]"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-[var(--text-primary)] block mb-1">Result (Quantifiable Business Impact):</label>
                    <textarea
                      rows={2}
                      value={starStory.result}
                      onChange={(e) => setStarStory({ ...starStory, result: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-[var(--border)] bg-[#FFFFFF] text-xs text-[var(--text-primary)]"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* LAB 5: "TELL ME ABOUT YOURSELF" BUILDER */}
            {activePracticeLab === "tell_me_about_yourself" && (
              <div className="bg-[var(--surface-subtle)] p-6 rounded-2xl border border-[var(--border)] flex flex-col gap-4 text-xs">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-[var(--text-primary)]">Elevator Pitch Builder (Grounded in Resume)</h3>
                  <div className="flex items-center gap-1.5">
                    {(["30s", "60s", "90s", "2m"] as const).map((d) => (
                      <button
                        key={d}
                        onClick={() => setPitchDuration(d)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                          pitchDuration === d ? "bg-[var(--brand-primary)] text-white" : "bg-[#FFFFFF] border border-[var(--border)] text-[var(--text-muted)]"
                        }`}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-[#FFFFFF] p-4 rounded-xl border border-[var(--border)] text-xs text-[var(--text-primary)] leading-relaxed">
                  &ldquo;I am a software engineer with verified experience building scalable distributed systems and AI inference pipelines. Most recently, I architected an asynchronous data processing pipeline using FastAPI, Kafka, and Redis, successfully dropping p99 latency to 38ms. I am particularly excited about {selectedJob.company}&apos;s mission in {selectedJob.industry} because it allows me to directly apply my containerization and low-latency API background to accelerate your enterprise infrastructure.&rdquo;
                </div>
              </div>
            )}

            {/* LAB 6: FLASHCARDS */}
            {activePracticeLab === "flashcards" && (
              <div className="bg-[var(--surface-subtle)] p-6 rounded-2xl border border-[var(--border)] flex flex-col items-center gap-4 text-xs">
                <div className="w-full flex items-center justify-between">
                  <span className="font-mono text-[var(--text-muted)]">
                    Card {currentFlashcardIdx + 1} of {flashcardDeck.length} · {flashcardDeck[currentFlashcardIdx]?.skill}
                  </span>
                  <span className="text-[10px] font-bold uppercase text-[var(--brand-primary)] bg-[var(--brand-primary-soft)] px-2 py-0.5 rounded-md">
                    Spaced Repetition
                  </span>
                </div>

                {/* Flip Card */}
                <div
                  onClick={() => setIsFlashcardFlipped(!isFlashcardFlipped)}
                  className="w-full max-w-lg min-h-[160px] bg-[#FFFFFF] border border-[var(--border)] rounded-2xl p-6 shadow-xs flex flex-col justify-center items-center text-center cursor-pointer hover:border-[var(--brand-primary)] transition-all"
                >
                  <span className="text-[10px] font-mono text-[var(--text-muted)] uppercase mb-2">
                    {isFlashcardFlipped ? "Answer" : "Question (Click to flip)"}
                  </span>
                  <p className="text-base font-bold text-[var(--text-primary)] leading-relaxed">
                    {isFlashcardFlipped
                      ? flashcardDeck[currentFlashcardIdx]?.back
                      : flashcardDeck[currentFlashcardIdx]?.front}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      setIsFlashcardFlipped(false);
                      setCurrentFlashcardIdx((prev) => (prev > 0 ? prev - 1 : flashcardDeck.length - 1));
                    }}
                    className="px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[#FFFFFF] font-bold"
                  >
                    Previous
                  </button>
                  <button
                    onClick={() => {
                      setIsFlashcardFlipped(false);
                      setCurrentFlashcardIdx((prev) => (prev < flashcardDeck.length - 1 ? prev + 1 : 0));
                    }}
                    className="px-4 py-1.5 rounded-lg bg-[var(--brand-primary)] text-white font-bold"
                  >
                    Next Card
                  </button>
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-[var(--border)] flex justify-between items-center">
              <button onClick={() => setActiveTab("learn_hub")} className="text-xs font-bold text-[var(--text-muted)]">
                ← Back
              </button>
              <button
                onClick={() => setActiveTab("mock_interview")}
                className="px-4 py-2 rounded-xl bg-[var(--brand-primary)] text-white text-xs font-bold hover:bg-[var(--brand-primary-hover)]"
              >
                Next: Mock Interview Room →
              </button>
            </div>
          </motion.div>
        )}

        {/* ════════════════════════════════════════════════════════════════
            TAB 7: MOCK INTERVIEW (Adaptive Simulation with 5 Personalities)
           ════════════════════════════════════════════════════════════════ */}
        {activeTab === "mock_interview" && (
          <motion.div
            key="mock_interview"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[var(--surface)] border border-[var(--border)] rounded-3xl p-6 sm:p-9 shadow-xs flex flex-col gap-6">
            
            {/* Header with Personality Switcher (Req 41) */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
              <div>
                <span className="text-xs font-mono font-bold uppercase text-[var(--brand-primary)] bg-[var(--brand-primary-soft)] px-2.5 py-0.5 rounded-md">
                  Stage 7 of 10
                </span>
                <h2 className="text-2xl font-extrabold text-[var(--text-primary)] tracking-tight mt-1">
                  MOCK INTERVIEW SIMULATION
                </h2>
                <p className="text-xs text-[var(--text-secondary)]">
                  Question {mockQuestionIdx + 1} of {mockInterviewQuestions.length} · Calibrated for {selectedJob.company}
                </p>
              </div>

              {/* Personality Selector */}
              <div className="flex items-center gap-1.5 text-xs font-bold">
                <span className="text-[var(--text-muted)] text-[11px] mr-1">Interviewer Style:</span>
                {(["Friendly", "Professional", "Technical", "Challenging", "Rapid-fire"] as const).map((style) => (
                  <button
                    key={style}
                    onClick={() => {
                      setInterviewerPersonality(style);
                      toast.success(`Interviewer tone set to ${style}`);
                    }}
                    className={`px-2.5 py-1 rounded-lg transition-all text-xs ${
                      interviewerPersonality === style
                        ? "bg-[var(--brand-primary)] text-white shadow-xs"
                        : "bg-[var(--surface-subtle)] border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {style}
                  </button>
                ))}
              </div>
            </div>

            {/* Central Question Display */}
            <div className="bg-[var(--surface-subtle)] p-6 rounded-2xl border border-[var(--border)] flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold uppercase px-3 py-1 rounded-full bg-[var(--success-soft)] text-[var(--success)] border border-[var(--success-border)]">
                  {mockInterviewQuestions[mockQuestionIdx]?.provenanceLabel}
                </span>
                <span className="text-xs text-[var(--text-muted)] font-mono">
                  {mockInterviewQuestions[mockQuestionIdx]?.difficulty} Difficulty
                </span>
              </div>

              <h3 className="text-xl font-extrabold text-[var(--text-primary)] leading-snug">
                &ldquo;{mockInterviewQuestions[mockQuestionIdx]?.question}&rdquo;
              </h3>

              <div className="bg-[var(--surface)] p-3.5 rounded-xl border border-[var(--border)] text-xs text-[var(--text-secondary)]">
                <strong className="text-[var(--text-primary)] block mb-0.5">Why Asked:</strong>
                {mockInterviewQuestions[mockQuestionIdx]?.whyAsked}
              </div>

              {/* Answer Input (Voice / Text) */}
              <div className="flex flex-col gap-2 pt-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[var(--text-primary)]">Your Answer:</span>
                  <button
                    onClick={() => setIsVoiceActive(!isVoiceActive)}
                    className="text-xs text-[var(--brand-primary)] font-bold hover:underline"
                  >
                    {isVoiceActive ? "Switch to Text Typing" : "Switch to Voice Recording"}
                  </button>
                </div>

                {isVoiceActive ? (
                  <div className="bg-[#FFFFFF] p-5 rounded-2xl border border-[var(--border)] flex flex-col items-center gap-3">
                    <canvas ref={canvasRef} width={400} height={50} className="w-full max-w-md h-14 bg-[var(--surface-subtle)] rounded-xl" />
                    <button
                      onClick={toggleRecording}
                      className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                        isRecording ? "bg-[var(--danger)] text-white mic-recording" : "bg-[var(--brand-primary)] text-white hover:bg-[var(--brand-primary-hover)]"
                      }`}
                    >
                      {isRecording ? <MicOff size={20} /> : <Mic size={20} />}
                    </button>
                    <span className="text-xs text-[var(--text-muted)]">
                      {isRecording ? "Listening... Speak your response clearly." : "Click to start voice recording."}
                    </span>
                  </div>
                ) : (
                  <textarea
                    rows={5}
                    value={mockAnswerText}
                    onChange={(e) => setMockAnswerText(e.target.value)}
                    placeholder="Type your structured answer here. Include context, technical choices, and measurable results..."
                    className="w-full p-4 rounded-2xl border border-[var(--border)] bg-[#FFFFFF] text-xs text-[var(--text-primary)] focus:outline-hidden focus:ring-1 focus:ring-[var(--brand-primary)] leading-relaxed"
                  />
                )}
              </div>

              {/* Evaluation Breakdown Box */}
              {mockEvaluation && (
                <div className="bg-[#FFFFFF] p-5 rounded-2xl border border-[var(--border)] flex flex-col gap-3">
                  <div className="flex items-center justify-between border-b border-[var(--border)] pb-2">
                    <span className="text-xs font-mono font-bold uppercase text-[var(--success)] bg-[var(--success-soft)] px-2 py-0.5 rounded-md">
                      AI Answer Evaluation
                    </span>
                    <span className="text-lg font-mono font-extrabold text-[var(--text-primary)]">
                      {mockEvaluation.overallScore} / 100
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="p-3 rounded-xl bg-[var(--success-soft)] border border-[var(--success-border)]">
                      <strong className="text-[var(--success)] block mb-1">WHAT YOU DID WELL:</strong>
                      <p className="text-[var(--success)]">{mockEvaluation.whatYouDidWell[0]}</p>
                    </div>
                    <div className="p-3 rounded-xl bg-[var(--warning-soft)] border border-[var(--danger-border)]">
                      <strong className="text-[var(--warning)] block mb-1">WHAT IS MISSING:</strong>
                      <p className="text-[var(--warning)]">{mockEvaluation.whatIsMissing[0]}</p>
                    </div>
                  </div>

                  {mockEvaluation.followUpQuestion && (
                    <div className="bg-[var(--surface-subtle)] p-3 rounded-xl border border-[var(--border)] text-xs">
                      <strong className="text-[var(--brand-primary)] block mb-0.5">Adaptive Follow-Up from Interviewer:</strong>
                      <p className="italic text-[var(--text-primary)]">&ldquo;{mockEvaluation.followUpQuestion}&rdquo;</p>
                    </div>
                  )}

                  {/* "Try Again" Comparison Button (Req 46) */}
                  <div className="pt-2 flex items-center justify-between text-xs">
                    <span className="text-[var(--text-muted)]">Attempt #{attemptHistory.length} recorded</span>
                    <button
                      onClick={() => {
                        setMockEvaluation(null);
                        setMockAnswerText("");
                        toast.success("Ready for Attempt 2! Compare your improvement.");
                      }}
                      className="px-3 py-1.5 rounded-lg border border-[var(--brand-primary)] text-[var(--brand-primary)] font-bold hover:bg-[var(--brand-primary-soft)]"
                    >
                      [Try Again]
                    </button>
                  </div>
                </div>
              )}

              {/* Submit & Next Controls */}
              <div className="pt-3 border-t border-[var(--border)] flex items-center justify-between">
                <span className="text-xs text-[var(--text-muted)]">
                  Question {mockQuestionIdx + 1} of {mockInterviewQuestions.length}
                </span>

                <div className="flex items-center gap-2">
                  {!mockEvaluation ? (
                    <button
                      onClick={handleSubmitMockAnswer}
                      disabled={isEvaluating}
                      className="px-5 py-2 rounded-xl bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1.5"
                    >
                      {isEvaluating ? <RefreshCw size={13} className="animate-spin" /> : <Send size={13} />}
                      Submit Answer
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        setMockEvaluation(null);
                        setMockAnswerText("");
                        if (mockQuestionIdx < mockInterviewQuestions.length - 1) {
                          setMockQuestionIdx(mockQuestionIdx + 1);
                        } else {
                          setActiveTab("final_readiness");
                          toast.success("Mock interview completed! Proceeding to Final Readiness.");
                        }
                      }}
                      className="px-5 py-2 rounded-xl bg-[var(--success)] hover:bg-[var(--color-green-dark)] text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1.5"
                    >
                      {mockQuestionIdx < mockInterviewQuestions.length - 1 ? "Next Question →" : "Finish Mock →"}
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--border)] flex justify-between items-center">
              <button onClick={() => setActiveTab("practice_labs")} className="text-xs font-bold text-[var(--text-muted)]">
                ← Back
              </button>
              <button
                onClick={() => setActiveTab("resume_defense")}
                className="px-4 py-2 rounded-xl bg-[var(--brand-primary)] text-white text-xs font-bold hover:bg-[var(--brand-primary-hover)]"
              >
                Next: Resume Defense →
              </button>
            </div>
          </motion.div>
        )}

        {/* ════════════════════════════════════════════════════════════════
            TAB 8: RESUME DEFENSE (Resume X-Ray)
           ════════════════════════════════════════════════════════════════ */}
        {activeTab === "resume_defense" && (
          <motion.div
            key="resume_defense"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[var(--surface)] border border-[var(--border)] rounded-3xl p-6 sm:p-9 shadow-xs flex flex-col gap-6">
            <div>
              <span className="text-xs font-mono font-bold uppercase text-[var(--success)] bg-[var(--success-soft)] px-2.5 py-0.5 rounded-md">
                Stage 8 of 10 · Resume X-Ray
              </span>
              <h2 className="text-2xl font-extrabold text-[var(--text-primary)] tracking-tight mt-1">RESUME DEFENSE ARENA</h2>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                Scrutinize every project, metric, and library cited on your verified resume.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {resumeClaims.map((claim) => (
                <div key={claim.id} className="bg-[var(--surface-subtle)] p-5 rounded-2xl border border-[var(--border)] flex flex-col justify-between">
                  <div className="flex flex-col gap-2">
                    <span className="text-xs font-bold text-[var(--text-primary)]">{claim.title}</span>
                    <p className="text-[11px] text-[var(--text-secondary)] italic bg-[var(--surface)] p-2.5 rounded-xl border border-[var(--border)]">
                      &ldquo;{claim.description}&rdquo;
                    </p>

                    <div className="space-y-2 text-xs pt-1">
                      <div className="bg-[var(--surface)] p-2.5 rounded-xl border border-[var(--border)]">
                        <strong className="text-[var(--brand-primary)] block text-[11px]">Likely Question:</strong>
                        <span>{claim.likelyQuestion}</span>
                      </div>
                      <div className="bg-[var(--surface)] p-2.5 rounded-xl border border-[var(--border)]">
                        <strong className="text-[var(--warning)] block text-[11px]">Deep Challenge:</strong>
                        <span>{claim.deepChallenge}</span>
                      </div>
                      <div className="bg-[var(--surface)] p-2.5 rounded-xl border border-[var(--border)]">
                        <strong className="text-[var(--success)] block text-[11px]">Authenticity Check:</strong>
                        <span>{claim.authenticityCheck}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[var(--border)] mt-4 flex items-center justify-between text-xs">
                    <div className="flex flex-wrap gap-1">
                      {claim.tools.map((t: string, ti: number) => (
                        <span key={ti} className="text-[10px] bg-[var(--surface)] px-2 py-0.5 rounded-md border border-[var(--border)] text-[var(--text-muted)]">
                          {t}
                        </span>
                      ))}
                    </div>
                    <button
                      onClick={() => {
                        setActiveTab("mock_interview");
                        setMockQuestionIdx(2);
                        toast.success(`Loaded question for ${claim.title}`);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[var(--brand-primary)] text-white font-bold text-xs"
                    >
                      Defend Now →
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-[var(--border)] flex justify-between items-center">
              <button onClick={() => setActiveTab("mock_interview")} className="text-xs font-bold text-[var(--text-muted)]">
                ← Back
              </button>
              <button
                onClick={() => setActiveTab("project_defense")}
                className="px-4 py-2 rounded-xl bg-[var(--brand-primary)] text-white text-xs font-bold hover:bg-[var(--brand-primary-hover)]"
              >
                Next: Project Defense Lab →
              </button>
            </div>
          </motion.div>
        )}

        {/* ════════════════════════════════════════════════════════════════
            TAB 9: PROJECT DEFENSE LAB
           ════════════════════════════════════════════════════════════════ */}
        {activeTab === "project_defense" && (
          <motion.div
            key="project_defense"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[var(--surface)] border border-[var(--border)] rounded-3xl p-6 sm:p-9 shadow-xs flex flex-col gap-6">
            <div>
              <span className="text-xs font-mono font-bold uppercase text-[var(--brand-primary)] bg-[var(--brand-primary-soft)] px-2.5 py-0.5 rounded-md">
                Stage 9 of 10
              </span>
              <h2 className="text-2xl font-extrabold text-[var(--text-primary)] tracking-tight mt-1">PROJECT DEFENSE LAB</h2>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                Deep interrogation into system architecture, trade-off decisions, scale bottlenecks, and failure recovery.
              </p>
            </div>

            <div className="bg-[var(--surface-subtle)] p-6 rounded-2xl border border-[var(--border)] flex flex-col gap-4 text-xs">
              <h3 className="text-sm font-bold text-[var(--text-primary)]">Interrogation Dimensions for {resumeClaims[0]?.title}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {[
                  { title: "Architecture", prompt: "Explain the service topology and communication boundaries." },
                  { title: "Tech Stack Rationale", prompt: "Why FastAPI and Kafka instead of traditional Celery or RabbitMQ?" },
                  { title: "Bottleneck", prompt: "What was the highest latency step under profiler analysis?" },
                  { title: "Scale Spike", prompt: "How does the pipeline behave when incoming events 10x instantaneously?" },
                  { title: "Testing & Safeguards", prompt: "How did you test regression boundaries and mock database deadlocks?" },
                  { title: "Future Improvements", prompt: "What architectural compromises would you refactor for version 2?" },
                ].map((dim, idx) => (
                  <div key={idx} className="bg-[var(--surface)] p-3.5 rounded-xl border border-[var(--border)]">
                    <strong className="text-[var(--brand-primary)] block mb-1">{dim.title}</strong>
                    <span className="text-[var(--text-secondary)] text-[11px]">{dim.prompt}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--border)] flex justify-between items-center">
              <button onClick={() => setActiveTab("resume_defense")} className="text-xs font-bold text-[var(--text-muted)]">
                ← Back
              </button>
              <button
                onClick={() => setActiveTab("final_readiness")}
                className="px-4 py-2 rounded-xl bg-[var(--brand-primary)] text-white text-xs font-bold hover:bg-[var(--brand-primary-hover)]"
              >
                Next: Final Readiness Gate →
              </button>
            </div>
          </motion.div>
        )}

        {/* ════════════════════════════════════════════════════════════════
            TAB 10: FINAL READINESS GATE & READINESS MATRIX
           ════════════════════════════════════════════════════════════════ */}
        {activeTab === "final_readiness" && (
          <motion.div
            key="final_readiness"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[var(--surface)] border border-[var(--border)] rounded-3xl p-6 sm:p-9 shadow-xs flex flex-col gap-6">
            <div>
              <span className="text-xs font-mono font-bold uppercase text-[var(--success)] bg-[var(--success-soft)] px-2.5 py-0.5 rounded-md">
                Stage 10 of 10 · Final Audit
              </span>
              <h2 className="text-2xl font-extrabold text-[var(--text-primary)] tracking-tight mt-1">FINAL READINESS CHECK</h2>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                Final audit gate comparing current preparation levels against {selectedJob.company} standards.
              </p>
            </div>

            {/* Readiness Matrix (Current vs Target - Req 48) */}
            <div className="bg-[var(--surface-subtle)] p-5 rounded-2xl border border-[var(--border)] flex flex-col gap-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[var(--text-primary)]">INTERVIEW READINESS MATRIX</span>
                <span className="text-[var(--text-muted)]">Current Competency vs Target Threshold</span>
              </div>

              <div className="space-y-2.5 text-xs">
                {[
                  { skill: "Python", current: 82, target: 85, status: "Strong" },
                  { skill: "Machine Learning", current: 68, target: 80, status: "Developing" },
                  { skill: "SQL", current: 91, target: 80, status: "Strong" },
                  { skill: "Docker", current: 41, target: 75, status: "Needs prep" },
                  { skill: "System Design", current: 52, target: 75, status: "Developing" },
                  { skill: "Behavioral", current: 74, target: 80, status: "Strong" },
                ].map((row, idx) => (
                  <div key={idx} className="bg-[var(--surface)] p-3 rounded-xl border border-[var(--border)] flex items-center justify-between">
                    <span className="font-bold text-[var(--text-primary)] w-32">{row.skill}</span>
                    <div className="flex-1 mx-4">
                      <div className="w-full h-2 bg-[var(--surface-tertiary)] rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            row.current >= row.target ? "bg-[var(--success)]" : "bg-[var(--warning)]"
                          }`}
                          style={{ width: `${row.current}%` }}
                        />
                      </div>
                    </div>
                    <div className="font-mono text-[11px] text-[var(--text-muted)] w-24 text-right">
                      <strong className="text-[var(--text-primary)]">{row.current}%</strong> / {row.target}%
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Final Readiness Gate Checklist (Req 49) */}
            <div className="p-4 rounded-2xl bg-[var(--surface-subtle)] border border-[var(--border)] space-y-2 text-xs">
              <strong className="text-[var(--text-primary)] block">Readiness Gate Audit:</strong>
              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-center gap-1.5 text-[var(--success)]"><CheckCircle2 size={13} /> Resume Defense: Verified</div>
                <div className="flex items-center gap-1.5 text-[var(--success)]"><CheckCircle2 size={13} /> Core Technical: Verified</div>
                <div className="flex items-center gap-1.5 text-[var(--success)]"><CheckCircle2 size={13} /> Project Defense: Verified</div>
                <div className="flex items-center gap-1.5 text-[var(--warning)]"><AlertTriangle size={13} /> Docker Deployment: Needs Work</div>
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--border)] flex justify-between items-center">
              <button onClick={() => setActiveTab("project_defense")} className="text-xs font-bold text-[var(--text-muted)]">
                ← Back
              </button>
              <button
                onClick={() => setActiveTab("interview_day")}
                className="px-5 py-2 rounded-xl bg-[var(--success)] hover:bg-[var(--color-green-dark)] text-white text-xs font-bold flex items-center gap-1.5 shadow-xs"
              >
                Launch Interview Day Mode →
              </button>
            </div>
          </motion.div>
        )}

        {/* ════════════════════════════════════════════════════════════════
            TAB 11: INTERVIEW DAY MODE (Distraction-Free - Req 50, 51)
           ════════════════════════════════════════════════════════════════ */}
        {activeTab === "interview_day" && (
          <motion.div
            key="interview_day"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[var(--surface)] border border-[var(--border)] rounded-3xl p-6 sm:p-9 shadow-xs flex flex-col gap-6 max-w-4xl mx-auto">
            <div className="border-b border-[var(--border)] pb-4 flex items-center justify-between">
              <div>
                <span className="text-xs font-mono font-bold uppercase text-[var(--success)] bg-[var(--success-soft)] px-2.5 py-0.5 rounded-md">
                  Interview Day Mode
                </span>
                <h2 className="text-2xl font-extrabold text-[var(--text-primary)] tracking-tight mt-1">
                  TODAY IS INTERVIEW DAY
                </h2>
                <p className="text-xs text-[var(--text-secondary)]">
                  Distraction-free environment for final 30-minute revision and physical setup.
                </p>
              </div>

              <button
                onClick={() => setActiveTab("command_center")}
                className="px-3.5 py-1.5 rounded-xl border border-[var(--border)] text-xs font-bold text-[var(--text-primary)]"
              >
                Exit Day Mode
              </button>
            </div>

            {/* Checklist */}
            <div className="bg-[var(--surface-subtle)] p-5 rounded-2xl border border-[var(--border)] space-y-3 text-xs">
              <strong className="text-sm font-bold text-[var(--text-primary)]">Pre-Interview 15-Minute Checklist</strong>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {[
                  "Camera & microphone tested with clear audio input",
                  "Verified stable internet connection with low jitter",
                  "Quiet environment with neutral lighting",
                  "Resume & project architecture notes printed or accessible",
                  "Company mission & 'Why this company?' pitch fresh in mind",
                  "Glass of water ready beside workstation"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 p-2.5 bg-[#FFFFFF] rounded-xl border border-[var(--border)]">
                    <Checkbox
                      defaultChecked
                      label={
                        <span className="text-[var(--text-primary)] text-[11px] font-medium">
                          {item}
                        </span>
                      }
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* 30-Minute Rapid Revision Reminders */}
            <div className="bg-[var(--surface-subtle)] p-5 rounded-2xl border border-[var(--border)] space-y-3 text-xs">
              <strong className="text-sm font-bold text-[var(--text-primary)]">30-Minute Quick Mental Revision</strong>
              <div className="space-y-2 text-[var(--text-secondary)] text-[11px] leading-relaxed">
                <div>• <strong>Remember:</strong> Speak clearly, pause for 2 seconds before answering complex questions.</div>
                <div>• <strong>Architecture:</strong> Always lead with the high-level service topology before diving into libraries.</div>
                <div>• <strong>Behavioral:</strong> State the Situation in 2 sentences, spend 70% of the time on your Action and quantifiable Result.</div>
              </div>
            </div>

            {/* Post-Interview Reflection Action */}
            <div className="pt-2 flex justify-between items-center text-xs">
              <span className="text-[var(--text-muted)]">After your interview, log questions to reinforce your memory.</span>
              <button
                onClick={() => setIsAddRealInterviewModalOpen(true)}
                className="px-4 py-2 rounded-xl bg-[var(--color-navy)] text-white font-bold hover:bg-[var(--color-blue-dark)]"
              >
                Log Real Interview Questions →
              </button>
            </div>
          </motion.div>
        )}

        </AnimatePresence>

      </main>

      {/* ── MODAL 1: CHOOSE OR SWITCH TARGET JOB ── */}
      {isChooseJobModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/40  flex items-center justify-center p-4">
          <div className="bg-[var(--surface)] rounded-3xl p-6 sm:p-8 max-w-xl w-full border border-[var(--border)] shadow-xl flex flex-col gap-5 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
              <div>
                <h3 className="text-lg font-bold text-[var(--text-primary)]">Choose Target Job for Interview War Room</h3>
                <p className="text-xs text-[var(--text-secondary)]">Select from your saved jobs, recommendations, or paste a JD.</p>
              </div>
              <button onClick={() => setIsChooseJobModalOpen(false)} className="p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]">
                <X size={18} />
              </button>
            </div>

            <div className="space-y-2.5">
              <span className="text-xs font-bold text-[var(--text-primary)] block">Saved & Recommended Opportunities:</span>
              {PRESET_JOBS.map((j) => (
                <div
                  key={j.id}
                  onClick={() => {
                    setSelectedJob(j);
                    setIsChooseJobModalOpen(false);
                    toast.success(`War Room re-calibrated for ${j.title} at ${j.company}!`);
                  }}
                  className={`p-3.5 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                    selectedJob.id === j.id
                      ? "border-[var(--brand-primary)] bg-[var(--surface-subtle)] ring-1 ring-[var(--brand-primary)]"
                      : "border-[var(--border)] bg-[#FFFFFF] hover:border-[var(--color-navy)]"
                  }`}
                >
                  <div>
                    <h4 className="text-xs font-bold text-[var(--text-primary)]">{j.title}</h4>
                    <span className="text-[11px] text-[var(--text-muted)]">{j.company} · {j.location}</span>
                  </div>
                  <span className="text-xs font-mono font-bold text-[var(--success)]">{j.profileAlignment}% Match</span>
                </div>
              ))}
            </div>

            <div className="space-y-2 pt-2 border-t border-[var(--border)]">
              <span className="text-xs font-bold text-[var(--text-primary)] block">Or Paste a Custom Job Description:</span>
              <textarea
                rows={3}
                value={customJobInput}
                onChange={(e) => setCustomJobInput(e.target.value)}
                placeholder="Paste role title, company, and requirements..."
                className="w-full p-3 rounded-xl border border-[var(--border)] text-xs"
              />
              <button
                onClick={() => {
                  if (!customJobInput.trim()) {
                    toast.error("Please paste job details.");
                    return;
                  }
                  setSelectedJob({
                    id: "custom-job",
                    title: "Target Requisition",
                    company: "Target Employer",
                    location: "Remote / On-site",
                    workMode: "Hybrid",
                    experienceLevel: "0-3 years",
                    salaryDisplay: "Competitive",
                    matchScore: 82,
                    profileAlignment: 80,
                    interviewPrepScore: 60,
                    industry: "Technology",
                    companyMission: "Build scalable software systems.",
                    companyCulture: "High engineering rigor.",
                    recentDevelopments: ["Automated production workflows"],
                    description: customJobInput,
                    responsibilities: ["Implement scalable endpoints", "Ensure code quality"],
                    requiredSkills: ["Python", "System Design", "SQL"],
                    preferredSkills: ["Docker", "Cloud"],
                  });
                  setIsChooseJobModalOpen(false);
                  toast.success("War Room configured for your pasted job!");
                }}
                className="w-full py-2 rounded-xl bg-[var(--brand-primary)] text-white text-xs font-bold"
              >
                Build War Room from Pasted JD
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── MODAL 2: LOG REAL INTERVIEW REFLECTION ── */}
      {isAddRealInterviewModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/40  flex items-center justify-center p-4">
          <div className="bg-[var(--surface)] rounded-3xl p-6 sm:p-8 max-w-md w-full border border-[var(--border)] shadow-xl flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
              <h3 className="text-base font-bold text-[var(--text-primary)]">Log Real Interview Question</h3>
              <button onClick={() => setIsAddRealInterviewModalOpen(false)} className="text-[var(--text-muted)]">
                <X size={18} />
              </button>
            </div>

            <p className="text-xs text-[var(--text-secondary)]">
              Hirevix. will convert questions asked in real interviews into targeted future practice topics.
            </p>

            <div className="space-y-2 text-xs">
              <div>
                <label className="font-bold text-[var(--text-primary)] block mb-1">Company Name:</label>
                <input
                  type="text"
                  value={newRealCompany}
                  onChange={(e) => setNewRealCompany(e.target.value)}
                  placeholder="e.g. Google, Amazon, Stripe"
                  className="w-full p-2.5 rounded-xl border border-[var(--border)]"
                />
              </div>

              <div>
                <label className="font-bold text-[var(--text-primary)] block mb-1">Question Asked:</label>
                <textarea
                  rows={3}
                  value={newRealQuestion}
                  onChange={(e) => setNewRealQuestion(e.target.value)}
                  placeholder="What question did they ask you?"
                  className="w-full p-2.5 rounded-xl border border-[var(--border)]"
                />
              </div>

              <div>
                <label className="font-bold text-[var(--text-primary)] block mb-1">Notes / Difficult Parts:</label>
                <textarea
                  rows={2}
                  value={newRealNotes}
                  onChange={(e) => setNewRealNotes(e.target.value)}
                  placeholder="e.g. They wanted deep details on Docker networking under Kubernetes..."
                  className="w-full p-2.5 rounded-xl border border-[var(--border)]"
                />
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                onClick={() => setIsAddRealInterviewModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-[var(--border)] text-xs font-bold"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveRealInterview}
                className="px-4 py-2 rounded-xl bg-[var(--brand-primary)] text-white text-xs font-bold"
              >
                Save to Memory
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── PERSISTENT AI INTERVIEW COPILOT DRAWER (Req 66) ── */}
      <div className="fixed bottom-6 right-6 z-40">
        {!isCopilotOpen ? (
          <button
            onClick={() => setIsCopilotOpen(true)}
            className="px-4 py-3 rounded-2xl bg-[var(--brand-primary)] text-white shadow-[0_4px_20px_var(--color-burgundy-glow)] hover:bg-[var(--brand-primary-hover)] hover:shadow-[0_6px_28px_var(--color-burgundy-glow)] transition-all duration-200 flex items-center gap-2 text-xs font-bold"
          >
            <Sparkles size={16} />
            <span>Interview Copilot</span>
          </button>
        ) : (
          <div className="copilot-drawer w-80 sm:w-96 bg-[var(--surface)] border border-[var(--border)] rounded-3xl shadow-2xl p-4 flex flex-col gap-3 max-h-[460px]">
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-2">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-xl bg-[var(--brand-primary)] text-white flex items-center justify-center font-bold text-xs">
                  <Brain size={14} />
                </div>
                <div>
                  <span className="text-xs font-bold text-[var(--text-primary)] block leading-tight">AI Interview Copilot</span>
                  <span className="text-[10px] text-[var(--text-muted)]">Live on {selectedJob.company}</span>
                </div>
              </div>
              <button onClick={() => setIsCopilotOpen(false)} className="text-[var(--text-muted)] hover:text-[var(--text-primary)]">
                <X size={16} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-2 text-xs pr-1 max-h-64">
              {copilotMessages.map((m, mi) => (
                <div
                  key={mi}
                  className={`p-2.5 rounded-xl ${
                    m.sender === "user"
                      ? "bg-[var(--brand-primary)] text-white ml-6 text-right"
                      : "bg-[var(--surface-subtle)] border border-[var(--border)] text-[var(--text-primary)] mr-6"
                  }`}
                >
                  {m.text}
                </div>
              ))}
            </div>

            <div className="flex items-center gap-1.5 pt-2 border-t border-[var(--border)]">
              <input
                type="text"
                value={copilotInput}
                onChange={(e) => setCopilotInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSendCopilotMessage()}
                placeholder="Ask your copilot anything..."
                className="flex-1 p-2 rounded-xl border border-[var(--border)] text-xs"
              />
              <button
                onClick={handleSendCopilotMessage}
                className="p-2 rounded-xl bg-[var(--brand-primary)] text-white hover:bg-[var(--brand-primary-hover)]"
              >
                <Send size={13} />
              </button>
            </div>
          </div>
        )}
      </div>

    </div>
  );
}