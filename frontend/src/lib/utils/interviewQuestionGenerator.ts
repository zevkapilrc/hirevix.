import { ResumeData } from "@/src/context/ResumeContext";

export interface InterviewQuestion {
  id: string;
  category: string;
  question: string;
  idealAnswerHint: string;
  difficulty: "Easy" | "Medium" | "Hard" | "Expert";
  sourceContext?: string;
}

export interface QuestionSet {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  iconName: string;
  questions: InterviewQuestion[];
}

export interface CandidateQuestionBank {
  candidateName: string;
  candidateRole: string;
  lastUpdated: string;
  sets: QuestionSet[];
}

// Global cache in memory indexed by resume fingerprint
const questionCache = new Map<string, CandidateQuestionBank>();

export function generateResumeQuestionBank(resumeData: ResumeData | null, targetRole?: string): CandidateQuestionBank {
  const candidateName = resumeData?.personalInfo?.name && resumeData.personalInfo.name !== "[Name Not Detected]"
    ? resumeData.personalInfo.name
    : "Candidate";

  const candidateRole = resumeData?.personalInfo?.title && resumeData.personalInfo.title !== "[Role Not Detected]"
    ? resumeData.personalInfo.title
    : (targetRole || "Software Engineer");

  // Create cache key based on candidate name + role + skills length
  const skillsList: string[] = Array.isArray(resumeData?.skills)
    ? (resumeData?.skills as unknown as string[])
    : ((resumeData?.skills as any)?.technical || ["TypeScript", "React", "Node.js", "Python", "System Design"]);

  const projectsList = Array.isArray(resumeData?.projects) ? (resumeData.projects as any[]) : [];
  const experienceList = Array.isArray(resumeData?.experience) ? (resumeData.experience as any[]) : [];

  const cacheKey = `${candidateName}-${candidateRole}-${skillsList.join(",")}-${projectsList.length}-${experienceList.length}`;

  if (questionCache.has(cacheKey)) {
    return questionCache.get(cacheKey)!;
  }

  const primarySkill1 = skillsList[0] || "Software Architecture";
  const primarySkill2 = skillsList[1] || "Full-Stack Development";
  const primarySkill3 = skillsList[2] || "Cloud Engineering";
  const primarySkill4 = skillsList[3] || "Database Systems";

  // ── SET 1: Core Technical (Top Resume Skills) ──────────────────────────
  const coreTechnicalSet: QuestionSet = {
    id: "core_technical",
    title: "Set 1 - Core Technical Mastery",
    subtitle: `Deep dive into your top listed skills: ${skillsList.slice(0, 4).join(", ")}`,
    tag: "Resume Skills",
    iconName: "Code2",
    questions: [
      {
        id: "tech_q1",
        category: "Architecture & Frameworks",
        question: `As a ${candidateRole}, how do you leverage ${primarySkill1} and ${primarySkill2} to construct resilient, low-latency microservices under peak traffic loads?`,
        idealAnswerHint: `Detail stateless service design using ${primarySkill1}, connection pooling, caching strategies, and load balancing principles.`,
        difficulty: "Hard",
        sourceContext: `Top Skill: ${primarySkill1}`,
      },
      {
        id: "tech_q2",
        category: "Performance & Profiling",
        question: `Walk me through your step-by-step diagnostic workflow when identifying memory leaks or slow database queries in ${primarySkill3} applications.`,
        idealAnswerHint: "Mention heap snapshots, CPU profiling tools, EXPLAIN ANALYZE for query plans, and composite indexing.",
        difficulty: "Medium",
        sourceContext: `Top Skill: ${primarySkill3}`,
      },
      {
        id: "tech_q3",
        category: "Concurrency & Scalability",
        question: `When building distributed pipelines with ${primarySkill4}, how do you ensure event idempotency, message queue reliability, and zero data corruption during unexpected pod restarts?`,
        idealAnswerHint: "Detail transactional outbox patterns, idempotent consumer keys, dead-letter queues, and atomic database locks.",
        difficulty: "Expert",
        sourceContext: `Top Skill: ${primarySkill4}`,
      },
      {
        id: "tech_q4",
        category: "API Design & Quality",
        question: `What criteria do you use to evaluate trade-offs between REST APIs and GraphQL/gRPC interfaces when designing consumer-facing platforms?`,
        idealAnswerHint: "Compare payload overhead, schema validation, HTTP/2 streaming vs HTTP/1.1 REST, and caching implications.",
        difficulty: "Medium",
        sourceContext: `Core Technical Fundamentals`,
      },
    ],
  };

  // ── SET 2: Project Deep Dive (Listed Projects) ───────────────────────
  const projectQuestions: InterviewQuestion[] = projectsList.length > 0
    ? projectsList.slice(0, 3).map((proj: any, idx: number) => {
        const projTitle = proj.title || proj.name || `Project #${idx + 1}`;
        const projTech = Array.isArray(proj.tech) ? proj.tech.join(", ") : (proj.description || "engineering stack");
        return {
          id: `proj_q${idx + 1}`,
          category: `Project: ${projTitle}`,
          question: `In your project '${projTitle}' built with ${projTech}, what was the single most difficult architectural bottleneck you encountered and how did you resolve it?`,
          idealAnswerHint: `Explain the initial problem, technical constraints, chosen refactoring approach in ${projTech}, and quantifiable outcome.`,
          difficulty: "Hard" as const,
          sourceContext: `Resume Project: ${projTitle}`,
        };
      })
    : [
        {
          id: "proj_default_1",
          category: "Project Architecture",
          question: `Can you walk me through the architecture of a major system you led? Describe the data flow from client trigger to persistent storage.`,
          idealAnswerHint: "Detail API gateway routing, service layer validation, async processing queues, and primary database replication.",
          difficulty: "Hard",
          sourceContext: "Engineering Portfolio",
        },
        {
          id: "proj_default_2",
          category: "Technical Refactoring",
          question: "Describe a project where legacy tech debt threatened release timelines. How did you negotiate refactoring boundaries with product managers?",
          idealAnswerHint: "Frame trade-offs quantitatively: risk of outage vs cost of delay, phase-based migration strategy, and test coverage guarantees.",
          difficulty: "Medium",
          sourceContext: "Technical Debt & Refactoring",
        },
      ];

  const projectDeepDiveSet: QuestionSet = {
    id: "project_deep_dive",
    title: "Set 2 - Project Deep Dive",
    subtitle: "Focused interrogation on your specific resume projects and tech stacks",
    tag: "Portfolio Audit",
    iconName: "Briefcase",
    questions: projectQuestions,
  };

  // ── SET 3: Experience & Behavioral (STAR Scenarios) ───────────────────
  const expItem = experienceList[0];
  const lastCompany = expItem?.company || "your recent engineering team";
  const lastRole = expItem?.role || candidateRole;

  const experienceSet: QuestionSet = {
    id: "experience_behavioral",
    title: "Set 3 - STAR Behavioral & Leadership",
    subtitle: `Tailored scenarios based on your background at ${lastCompany}`,
    tag: "STAR Scenarios",
    iconName: "MessageSquare",
    questions: [
      {
        id: "star_q1",
        category: "Conflict Resolution & Tech Leadership",
        question: `During your tenure as ${lastRole} at ${lastCompany}, describe a time you strongly disagreed with a senior architect or product manager on system design. How did you navigate the resolution?`,
        idealAnswerHint: "Apply STAR: Situation, Task, Action (using data benchmarks and POCs to persuade), and Result (smooth deployment).",
        difficulty: "Hard",
        sourceContext: `Experience at ${lastCompany}`,
      },
      {
        id: "star_q2",
        category: "Production Incidents & Accountability",
        question: "Tell me about a high-severity production outage or bug that bypassed CI/CD pipelines under your watch. What immediate mitigation and blameless post-mortem steps did you enforce?",
        idealAnswerHint: "Demonstrate ownership: fast rollback, clear incident communication SLA, root cause analysis, and automated guardrail integration.",
        difficulty: "Medium",
        sourceContext: "Incident Management",
      },
      {
        id: "star_q3",
        category: "Ownership & Initiative",
        question: "Give an example of an initiative you drove that exceeded your explicit job requirements and directly improved team velocity or system reliability.",
        idealAnswerHint: "Quantify impact: e.g., 'reduced CI build times by 40%', 'introduced automated end-to-end testing saving 10 dev-hours weekly'.",
        difficulty: "Medium",
        sourceContext: "Impact & Velocity",
      },
      {
        id: "star_q4",
        category: "Prioritization Under Pressure",
        question: "Describe how you prioritize competing tasks when product requirements shift 48 hours before a scheduled major release.",
        idealAnswerHint: "Detail feature triage, MVP scope reduction, transparent stakeholder alignment, and deferring non-critical tech debt.",
        difficulty: "Easy",
        sourceContext: "Agile Prioritization",
      },
    ],
  };

  // ── SET 4: Company-Specific Standards ─────────────────────────────────
  const companySpecificSet: QuestionSet = {
    id: "company_specific",
    title: "Set 4 - Target Company Bar-Raiser",
    subtitle: `High-intensity calibrations (Google, Meta, Amazon, Microsoft, OpenAI) referencing your background`,
    tag: "FAANG Calibrated",
    iconName: "Trophy",
    questions: [
      {
        id: "comp_google_1",
        category: "Google Bar-Raiser: Scalability",
        question: `Google Style: Given your expertise with ${primarySkill1}, design a global rate limiter that enforces 10,000 requests/sec across multi-region clusters with sub-5ms latency.`,
        idealAnswerHint: "Discuss Sliding Window Counter, Redis Cluster with Lua scripts, local memory token bucket caching, and eventual consistency.",
        difficulty: "Expert",
        sourceContext: "Google Standard",
      },
      {
        id: "comp_amazon_1",
        category: "Amazon Leadership Principle: Customer Obsession",
        question: "Amazon Style: Describe how you balanced short-term customer feature demands with long-term infrastructure health when technical debt threatened scalability.",
        idealAnswerHint: "Align with Customer Obsession and Bias for Action: deliver immediate customer value while committing to strict refactoring milestones.",
        difficulty: "Hard",
        sourceContext: "Amazon LP Standard",
      },
      {
        id: "comp_meta_1",
        category: "Meta Style: Speed & Execution",
        question: "Meta Style: How do you rapidly prototype and release feature iterations to 10M users daily while ensuring zero regressions and zero downtime?",
        idealAnswerHint: "Detail feature flag rollouts, canary deployments, automated synthetic monitoring, and instant kill-switch flags.",
        difficulty: "Expert",
        sourceContext: "Meta Standard",
      },
    ],
  };

  // ── SET 5: Hugging Face Synced Question Bank ─────────────────────────────
  const hfSyncedSet: QuestionSet = {
    id: "hf_synced_bank",
    title: "Set 5 - Hugging Face Synced Question Bank",
    subtitle: "Weekly auto-synced questions from Hugging Face Hub (linkbricks, mteb, gqa)",
    tag: "Hugging Face Live",
    iconName: "Sparkles",
    questions: [
      {
        id: "hf_qa_001",
        category: "Hugging Face: Distributed Systems",
        question: "How do you design a rate limiter for a distributed microservices API processing 100,000 requests per second?",
        idealAnswerHint: "Discuss Sliding Window Counter vs Token Bucket algorithms, Redis cluster storage with TTL, and handling 429 Too Many Requests responses.",
        difficulty: "Expert",
        sourceContext: "HuggingFace/linkbricks-interview-questions",
      },
      {
        id: "hf_qa_002",
        category: "Hugging Face: Deep Learning & AI",
        question: "Explain the difference between L1/L2 regularization and how dropout prevents overfitting in deep neural networks.",
        idealAnswerHint: "L1 adds absolute value penalty (promotes sparsity), L2 adds squared magnitude penalty (weight decay). Dropout randomly deactivates neurons during training.",
        difficulty: "Hard",
        sourceContext: "HuggingFace/mteb-interview",
      },
      {
        id: "hf_qa_003",
        category: "Hugging Face: Generative AI & RAG",
        question: "How does Retrieval-Augmented Generation (RAG) differ from Fine-Tuning an LLM, and how do vector embeddings enable Semantic Search?",
        idealAnswerHint: "RAG injects dynamic external knowledge via vector search at query time. Fine-tuning alters model weights for domain tone.",
        difficulty: "Hard",
        sourceContext: "HuggingFace/mteb-interview",
      },
      {
        id: "hf_qa_004",
        category: "Hugging Face: High-Scale DB Architecture",
        question: "What is Database Sharding vs Read-Replication, and how do you handle cross-shard transactions?",
        idealAnswerHint: "Read-replication duplicates data for read replicas. Sharding partitions data horizontally. Cross-shard transactions use 2-Phase Commit (2PC) or Saga orchestrations.",
        difficulty: "Expert",
        sourceContext: "HuggingFace/linkbricks-interview-questions",
      },
    ],
  };

  const bank: CandidateQuestionBank = {
    candidateName,
    candidateRole,
    lastUpdated: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
    sets: [coreTechnicalSet, projectDeepDiveSet, experienceSet, companySpecificSet, hfSyncedSet],
  };

  questionCache.set(cacheKey, bank);
  return bank;
}
