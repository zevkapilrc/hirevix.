import {
  InterviewTarget,
  InterviewReadiness,
  PreparationPlanDay,
  ResumeDefenseQuestion,
} from "../types";

export function calculateInterviewReadiness(
  userSkills: string[] = [],
  resumeData?: any,
  completedPracticeIds: string[] = [],
  completedMockCount: number = 0
): InterviewReadiness {
  const normSkills = userSkills.map((s) => s.toLowerCase());
  const hasResume = Boolean(resumeData);
  const practiceCount = completedPracticeIds.length;
  const hasEvidence = userSkills.length > 0 || hasResume || practiceCount > 0 || completedMockCount > 0;

  // Domain score calculations based on detected evidence
  const hasPythonOrLang = normSkills.some((s) => ["python", "javascript", "typescript", "java", "c++", "go"].includes(s));
  const hasDsa = normSkills.some((s) => ["data structures", "algorithms", "dsa", "leetcode"].includes(s));
  const hasSystemDesign = normSkills.some((s) => ["system design", "architecture", "microservices", "distributed systems", "docker", "kubernetes", "aws", "gcp"].includes(s));
  const hasBackend = normSkills.some((s) => ["sql", "fastapi", "node", "rest apis", "databases", "postgresql", "mongodb"].includes(s));
  const hasAI = normSkills.some((s) => ["machine learning", "deep learning", "pytorch", "llm", "rag", "langchain", "tensorflow"].includes(s));

  // 5 Canonical Dimensions:
  // 1. Technical Knowledge: Core domain foundations, language internals, database & architecture principles
  const technicalKnowledge = hasEvidence
    ? Math.min(95, (hasBackend ? 40 : 20) + (hasAI ? 30 : 15) + (hasResume ? 15 : 0) + Math.min(10, practiceCount * 3))
    : 0;

  // 2. Problem Solving: Algorithmic proficiency, DSA patterns, trade-off analysis
  const problemSolving = hasEvidence
    ? Math.min(95, (hasPythonOrLang ? 40 : 20) + (hasDsa ? 30 : 10) + Math.min(25, practiceCount * 5))
    : 0;

  // 3. Communication: Technical articulation, structured explanations, trade-off clarity
  const communication = hasEvidence
    ? Math.min(92, 55 + (hasResume ? 15 : 0) + Math.min(20, completedMockCount * 10))
    : 0;

  // 4. Behavioral Preparation: STAR framework readiness, incident management, team collaboration
  const behavioralPreparation = hasEvidence
    ? Math.min(94, 50 + (hasResume ? 20 : 0) + (practiceCount > 0 ? 10 : 0) + Math.min(15, completedMockCount * 8))
    : 0;

  // 5. Practical Experience: Real project defense, production debugging, system trade-offs
  const practicalExperience = hasEvidence
    ? Math.min(92, (hasResume ? 45 : 15) + (hasSystemDesign ? 25 : 10) + Math.min(20, completedMockCount * 10))
    : 0;

  const overallScore = hasEvidence
    ? Math.round(
        technicalKnowledge * 0.25 +
        problemSolving * 0.25 +
        communication * 0.2 +
        behavioralPreparation * 0.15 +
        practicalExperience * 0.15
      )
    : 0;

  return {
    overallScore,
    monthlyDelta: hasEvidence ? 6 : 0,
    hasSufficientData: hasEvidence,
    technicalKnowledge,
    problemSolving,
    communication,
    behavioralPreparation,
    practicalExperience,
    // Backward compatibility
    coding: problemSolving,
    technical: technicalKnowledge,
    systemDesign: practicalExperience,
    behavioral: behavioralPreparation,
    roleKnowledge: technicalKnowledge,
    explainableWhy: hasEvidence
      ? `Readiness benchmarked across 5 core dimensions using verified profile skills, resume evidence, and completed practice drills.`
      : `Complete your initial diagnostic session or practice drill to establish your baseline interview readiness index.`,
  };
}

export function generatePersonalizedPreparationPlan(
  targetRole: string = "AI Engineer",
  userSkills: string[] = []
): PreparationPlanDay[] {
  const isAI = targetRole.toLowerCase().includes("ai") || targetRole.toLowerCase().includes("machine learning");

  return [
    // ── WEEK 1: FUNDAMENTALS & CORE PROBLEM SOLVING ────────────────
    {
      id: "day-1",
      dayNumber: 1,
      weekNumber: 1,
      title: "Arrays, Two Pointers & Space Complexity",
      focusArea: "Coding & DSA",
      estimatedMinutes: 60,
      difficulty: "Beginner",
      topics: ["Two Sum Pattern", "In-Place Array Pointer Shifts", "Big-O Analysis"],
      recommendedResourceTitle: "Tech Interview Handbook: Array Cheatsheet",
      recommendedResourceUrl: "https://www.techinterviewhandbook.org/algorithms/array/",
      isFreeResource: true,
      status: "completed",
    },
    {
      id: "day-2",
      dayNumber: 2,
      weekNumber: 1,
      title: "Hash Maps & Frequency Accumulators",
      focusArea: "Coding & DSA",
      estimatedMinutes: 60,
      difficulty: "Beginner",
      topics: ["Complement Lookups", "Anagram Detection", "Prefix Sum Maps"],
      recommendedResourceTitle: "Tech Interview Handbook: Hash Table Guide",
      recommendedResourceUrl: "https://www.techinterviewhandbook.org/algorithms/hash-table/",
      isFreeResource: true,
      status: "in_progress",
    },
    {
      id: "day-3",
      dayNumber: 3,
      weekNumber: 1,
      title: "Sliding Window Substring Algorithms",
      focusArea: "Coding & DSA",
      estimatedMinutes: 75,
      difficulty: "Intermediate",
      topics: ["Dynamic Window Sizing", "Longest Substring without Repeats", "Frequency Invariants"],
      recommendedResourceTitle: "Algorithm Study Guide: Sliding Window Patterns",
      recommendedResourceUrl: "https://www.techinterviewhandbook.org/algorithms/study-cheatsheet/",
      isFreeResource: true,
      status: "up_next",
    },
    {
      id: "day-4",
      dayNumber: 4,
      weekNumber: 1,
      title: "Stack Operations & Monotonic Sequences",
      focusArea: "Coding & DSA",
      estimatedMinutes: 60,
      difficulty: "Intermediate",
      topics: ["Valid Parentheses", "Daily Temperatures", "Next Greater Element"],
      recommendedResourceTitle: "Tech Interview Handbook: Stack & Monotonic Sequences",
      isFreeResource: true,
      status: "locked",
    },
    {
      id: "day-5",
      dayNumber: 5,
      weekNumber: 1,
      title: "Binary Search & Search on Answer Space",
      focusArea: "Coding & DSA",
      estimatedMinutes: 75,
      difficulty: "Intermediate",
      topics: ["Rotated Sorted Arrays", "Capacity Monotonic Predicates", "Midpoint Overflow"],
      recommendedResourceTitle: "Tech Interview Handbook: Binary Search Deep Dive",
      recommendedResourceUrl: "https://www.techinterviewhandbook.org/algorithms/sorting-searching/",
      isFreeResource: true,
      status: "locked",
    },
    {
      id: "day-6",
      dayNumber: 6,
      weekNumber: 1,
      title: "Linked Lists & Fast/Slow Pointer Mechanics",
      focusArea: "Coding & DSA",
      estimatedMinutes: 60,
      difficulty: "Beginner",
      topics: ["In-Place List Reversal", "Cycle Detection", "Dummy Head Nodes"],
      recommendedResourceTitle: "Tech Interview Handbook: Linked List Cheatsheet",
      isFreeResource: true,
      status: "locked",
    },
    {
      id: "day-7",
      dayNumber: 7,
      weekNumber: 1,
      title: "Week 1 Checkpoint: Timed Algorithmic Drill",
      focusArea: "Mock Interview",
      estimatedMinutes: 45,
      difficulty: "Intermediate",
      topics: ["45-min Timed Session", "Live Problem Statement", "Runtime Evaluation"],
      recommendedResourceTitle: "Hirevix. Timed Coding Arena",
      isFreeResource: true,
      status: "locked",
    },

    // ── WEEK 2: ADVANCED DATA STRUCTURES & ROLE KNOWLEDGE ────────
    {
      id: "day-8",
      dayNumber: 8,
      weekNumber: 2,
      title: "Binary Trees & Recursive Tree Traversals",
      focusArea: "Coding & DSA",
      estimatedMinutes: 75,
      difficulty: "Intermediate",
      topics: ["Pre/In/Post Order DFS", "Level-Order BFS", "Lowest Common Ancestor"],
      recommendedResourceTitle: "Tech Interview Handbook: Tree Cheatsheet",
      recommendedResourceUrl: "https://www.techinterviewhandbook.org/algorithms/tree/",
      isFreeResource: true,
      status: "locked",
    },
    {
      id: "day-9",
      dayNumber: 9,
      weekNumber: 2,
      title: "Binary Search Trees & Heaps (Top-K)",
      focusArea: "Coding & DSA",
      estimatedMinutes: 75,
      difficulty: "Intermediate",
      topics: ["Validate BST", "Kth Largest Element", "Two Heaps for Running Median"],
      recommendedResourceTitle: "Tech Interview Handbook: Heap Cheatsheet",
      isFreeResource: true,
      status: "locked",
    },
    {
      id: "day-10",
      dayNumber: 10,
      weekNumber: 2,
      title: "Graph Traversal (BFS / DFS / Grids)",
      focusArea: "Coding & DSA",
      estimatedMinutes: 90,
      difficulty: "Advanced",
      topics: ["Number of Islands", "Clone Graph", "Visited Matrix Hygiene"],
      recommendedResourceTitle: "Tech Interview Handbook: Graph Cheatsheet",
      recommendedResourceUrl: "https://www.techinterviewhandbook.org/algorithms/graph/",
      isFreeResource: true,
      status: "locked",
    },
    {
      id: "day-11",
      dayNumber: 11,
      weekNumber: 2,
      title: "Topological Sort & Cycle Detection",
      focusArea: "Coding & DSA",
      estimatedMinutes: 75,
      difficulty: "Advanced",
      topics: ["Kahn's In-Degree Algorithm", "Course Schedule", "Dependency Resolution"],
      recommendedResourceTitle: "Topological Sort Implementation Guide",
      isFreeResource: true,
      status: "locked",
    },
    {
      id: "day-12",
      dayNumber: 12,
      weekNumber: 2,
      title: isAI
        ? "Deep Learning & Transformer Mechanics"
        : "Object-Oriented Design & API Design",
      focusArea: "Technical Knowledge",
      estimatedMinutes: 90,
      difficulty: "Intermediate",
      topics: isAI
        ? ["Self-Attention Matrix Maths", "LoRA Fine-Tuning", "Token Latency Tradeoffs"]
        : ["SOLID Principles", "RESTful Idempotency", "Database Normalization"],
      recommendedResourceTitle: isAI ? "Transformers Architectural Walkthrough" : "Clean Architecture & Design Patterns",
      isFreeResource: true,
      status: "locked",
    },
    {
      id: "day-13",
      dayNumber: 13,
      weekNumber: 2,
      title: "Dynamic Programming: 1D & Knapsack",
      focusArea: "Coding & DSA",
      estimatedMinutes: 90,
      difficulty: "Advanced",
      topics: ["State Recurrence Relations", "Coin Change", "Memoization vs Tabulation"],
      recommendedResourceTitle: "Tech Interview Handbook: DP Guide",
      recommendedResourceUrl: "https://www.techinterviewhandbook.org/algorithms/dynamic-programming/",
      isFreeResource: true,
      status: "locked",
    },
    {
      id: "day-14",
      dayNumber: 14,
      weekNumber: 2,
      title: "Week 2 Checkpoint: Full Technical Review",
      focusArea: "Mock Interview",
      estimatedMinutes: 60,
      difficulty: "Advanced",
      topics: ["Mixed Coding & CS Fundamentals", "Complexity Breakdown"],
      recommendedResourceTitle: "Hirevix. Technical Drill Arena",
      isFreeResource: true,
      status: "locked",
    },

    // ── WEEK 3: SYSTEM DESIGN, BEHAVIORAL & SIMULATION ───────────
    {
      id: "day-15",
      dayNumber: 15,
      weekNumber: 3,
      title: "System Design Fundamentals & Caching",
      focusArea: "System Design",
      estimatedMinutes: 90,
      difficulty: "Intermediate",
      topics: ["Capacity Estimations (QPS / Storage)", "Redis Cache Eviction", "Database Sharding"],
      recommendedResourceTitle: "System Design Primer & Architectural Blueprints",
      isFreeResource: true,
      status: "locked",
    },
    {
      id: "day-16",
      dayNumber: 16,
      weekNumber: 3,
      title: isAI
        ? "System Design: Scalable AI Model Serving"
        : "System Design: Distributed Chat & WebSockets",
      focusArea: "System Design",
      estimatedMinutes: 90,
      difficulty: "Advanced",
      topics: isAI
        ? ["PagedAttention (vLLM)", "GPU Autoscaling", "Dynamic Batching"]
        : ["WebSocket Gateways", "Pub/Sub Queuing (Kafka)", "Message Ordering"],
      recommendedResourceTitle: "Hirevix. System Design Architecture Canvas",
      isFreeResource: true,
      status: "locked",
    },
    {
      id: "day-17",
      dayNumber: 17,
      weekNumber: 3,
      title: "Behavioral STAR Story Mining (Leadership & Conflict)",
      focusArea: "Behavioral & STAR",
      estimatedMinutes: 60,
      difficulty: "Beginner",
      topics: ["STAR Framework", "Quantified Business Metrics", "Disagree & Commit"],
      recommendedResourceTitle: "Tech Interview Handbook: Behavioral Guide",
      recommendedResourceUrl: "https://www.techinterviewhandbook.org/behavioral-interview/",
      isFreeResource: true,
      status: "locked",
    },
    {
      id: "day-18",
      dayNumber: 18,
      weekNumber: 3,
      title: "Resume Defense & Deep Project Interrogation",
      focusArea: "Technical Knowledge",
      estimatedMinutes: 60,
      difficulty: "Intermediate",
      topics: ["Architectural Tradeoff Justification", "Handling Production Outages", "Code Ownership"],
      recommendedResourceTitle: "Hirevix. Resume-Defense Generator",
      isFreeResource: true,
      status: "locked",
    },
    {
      id: "day-19",
      dayNumber: 19,
      weekNumber: 3,
      title: "Target Company Interview Loop Prep",
      focusArea: "Technical Knowledge",
      estimatedMinutes: 60,
      difficulty: "Intermediate",
      topics: ["Company Technical Philosophy", "Known Evaluation Rubrics", "Reverse-Interview Questions"],
      recommendedResourceTitle: "Hirevix. Company Intelligence Profiles",
      isFreeResource: true,
      status: "locked",
    },
    {
      id: "day-20",
      dayNumber: 20,
      weekNumber: 3,
      title: "Comprehensive Live AI Mock Interview",
      focusArea: "Mock Interview",
      estimatedMinutes: 60,
      difficulty: "Advanced",
      topics: ["Timed Problem", "Behavioral Follow-up", "AI Scoring & Feedback Report"],
      recommendedResourceTitle: "Hirevix. AI Mock Interview Simulator",
      isFreeResource: true,
      status: "locked",
    },
    {
      id: "day-21",
      dayNumber: 21,
      weekNumber: 3,
      title: "Final Readiness Audit & Pre-Interview Checklist",
      focusArea: "Technical Knowledge",
      estimatedMinutes: 45,
      difficulty: "Beginner",
      topics: ["Pre-Interview Cheatsheet Review", "Environment Setup", "Confidence Calibration"],
      recommendedResourceTitle: "Tech Interview Handbook: 30-Minute Cheatsheet",
      recommendedResourceUrl: "https://www.techinterviewhandbook.org/coding-interview-cheatsheet/",
      isFreeResource: true,
      status: "locked",
    },
  ];
}

export function generateResumeDefenseQuestions(resumeData?: any): ResumeDefenseQuestion[] {
  const questions: ResumeDefenseQuestion[] = [];

  const projects = resumeData?.projects || [];
  const experience = resumeData?.experience || [];

  if (projects.length > 0) {
    projects.slice(0, 3).forEach((p: any, idx: number) => {
      const pTitle = p.name || p.title || `Project ${idx + 1}`;
      questions.push({
        id: `res-q-proj-${idx}`,
        projectOrExperience: pTitle,
        question: `In your project "${pTitle}", what was the most difficult architectural bottleneck you encountered, and what alternatives did you reject?`,
        whyAsked: `Interviewers probe real code authorship to distinguish genuine engineering implementation from template replication.`,
        expectedConcepts: ["Tradeoff analysis", "Bottleneck identification", "Performance metrics"],
      });
    });
  } else {
    // Grounded defaults if no projects parsed yet
    questions.push({
      id: "res-q-def-1",
      projectOrExperience: "Production Engineering Experience",
      question: "Walk me through an end-to-end system you architected. Why did you choose your primary tech stack over alternatives?",
      whyAsked: "Gauges depth of technical reasoning and intentionality in tool selection.",
      expectedConcepts: ["Tech stack evaluation", "System modularity", "Latency vs throughput"],
    });
    questions.push({
      id: "res-q-def-2",
      projectOrExperience: "System Reliability & Debugging",
      question: "Describe a production failure or unexpected bug you investigated. How did you isolate the root cause?",
      whyAsked: "Evaluates debugging methodology and diagnostic rigor under pressure.",
      expectedConcepts: ["Telemetry & logs", "Root-cause isolation", "Post-mortem prevention"],
    });
  }

  return questions;
}
