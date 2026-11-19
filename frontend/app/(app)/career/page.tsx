"use client";

import React, { useState, useMemo, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Compass,
  Route,
  TrendingUp,
  Target,
  ArrowRight,
  CheckCircle2,
  Clock,
  Layers,
  ChevronRight,
  Check,
  X,
  ExternalLink,
  BookOpen,
  ShieldCheck,
  Building2,
  Search,
  Filter,
  DollarSign,
  Briefcase,
  GraduationCap,
  Code,
  FolderGit2,
  AlertCircle,
  HelpCircle,
  RefreshCw,
  SlidersHorizontal,
  Sparkles,
  Zap,
  BarChart3,
  Award,
  ChevronDown,
  ChevronUp,
  Share2,
  Eye,
  Lock,
  Unlock,
  Copy,
  Info,
} from "lucide-react";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import { HeroPatternOverlay } from "@/src/components/ui/HeroPatternOverlay";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { CareerWorkspaceHub } from "@/src/components/career/CareerWorkspaceHub";

// ── Types ─────────────────────────────────────────────────────────────────────

interface RoleCatalogItem {
  id: string;
  title: string;
  domain: string;
  category: string;
  level: string;
  salary_range: string;
  salary_note: string;
  demand_rating: string;
  description: string;
  responsibilities: string[];
  required_skills: string[];
  preferred_skills: string[];
  tools: string[];
  education: string;
  experience: string;
  progression: Array<{ level: string; role: string; timeframe: string }>;
  example_projects: Array<{ title: string; description: string }>;
  interview_competencies: string[];
}

interface PathMilestone {
  id: string;
  title: string;
  description: string;
  skills: string[];
  estimated_hours: number;
  status: "completed" | "in_progress" | "pending";
}

interface PathStage {
  id: string;
  stage_number: string;
  title: string;
  purpose: string;
  required_skills: string[];
  learning_outcomes: string[];
  prerequisites: string[];
  milestones: PathMilestone[];
  capstone_project: {
    title: string;
    description: string;
    deliverable: string;
    tech_stack: string[];
  };
  estimated_effort_hours: number;
  estimated_weeks: number;
  status: "completed" | "in_progress" | "locked";
}

interface CareerPathData {
  path_id: string;
  target_role: string;
  role_id: string;
  domain: string;
  current_level: string;
  weekly_learning_hours: number;
  total_effort_hours: number;
  estimated_completion_weeks: number;
  estimated_completion_months: number;
  overall_progress_pct: number;
  active_stage_number: string;
  stages: PathStage[];
  recommended_next_step: {
    milestone_id: string;
    title: string;
    action: string;
  };
  adaptation_audit?: {
    adapted_at: string;
    summary: string;
    preserved_milestone_count: number;
  };
}

// ── Default Fallback Role Catalog (Ground Truth) ─────────────────────────────

const DEFAULT_ROLE_CATALOG: RoleCatalogItem[] = [
  {
    id: "ai-systems-engineer",
    title: "AI Systems Engineer",
    domain: "Artificial Intelligence",
    category: "AI & Machine Learning",
    level: "Senior (IC-4 / L5)",
    salary_range: "₹28,00,000 – ₹42,00,000 CTC",
    salary_note: "Verified benchmark from top Indian tech hubs (Bengaluru, Hyderabad, Remote), Q4 2024",
    demand_rating: "Very High (9.4/10)",
    description: "Architect and scale high-throughput model inference infrastructure, asynchronous feature pipelines, and distributed vector retrieval engines that serve low-latency AI responses in production.",
    responsibilities: [
      "Deploy containerized LLMs and vision models using vLLM, Triton Inference Server, and TensorRT-LLM.",
      "Architect hybrid vector search and semantic retrieval pipelines using pgvector, Qdrant, and Redis.",
      "Engineer GPU workload scheduling, batching queues, and streaming token response protocols.",
      "Implement automated regression evaluation harnesses for model drift, hallucination, and inference latency."
    ],
    required_skills: ["Python", "FastAPI", "Docker", "PyTorch", "vLLM", "pgvector", "Kubernetes", "Redis"],
    preferred_skills: ["CUDA", "TensorRT", "Triton", "LangChain", "LlamaIndex", "Kafka"],
    tools: ["vLLM", "Docker", "Kubernetes", "Triton", "pgvector", "Prometheus", "Grafana"],
    education: "B.Tech/M.Tech in Computer Science, AI, Data Science, or equivalent engineering discipline",
    experience: "3–6 years in software engineering with at least 2 years in production ML/LLM infrastructure",
    progression: [
      {"level": "Entry", "role": "Junior ML / Backend Engineer", "timeframe": "1-2 Years"},
      {"level": "Mid", "role": "AI Systems Engineer", "timeframe": "2-4 Years"},
      {"level": "Senior", "role": "Senior AI Systems Architect", "timeframe": "4-7 Years"}
    ],
    example_projects: [
      {
        "title": "Sub-150ms High-Throughput RAG Inference Microservice",
        "description": "Engineered an asynchronous streaming RAG gateway using FastAPI, vLLM, and Redis cache handling 400 req/sec."
      }
    ],
    interview_competencies: [
      "Distributed Systems Design for AI inference",
      "Vector Database Indexing Tradeoffs (HNSW vs IVFFlat)",
      "GPU Memory Allocation & KV-Cache Management"
    ]
  },
  {
    id: "backend-infra-engineer",
    title: "Backend Infrastructure Engineer",
    domain: "Software Engineering",
    category: "Software Engineering",
    level: "Senior (IC-4 / L5)",
    salary_range: "₹24,00,000 – ₹38,00,000 CTC",
    salary_note: "Verified compensation data for high-scale microservices backend roles, 2024",
    demand_rating: "Very High (9.2/10)",
    description: "Design, build, and optimize resilient microservices, distributed transaction systems, caching architectures, and data persistence layers handling millions of requests daily.",
    responsibilities: [
      "Build zero-downtime microservices using Go, Python (FastAPI), or Java (Spring Boot).",
      "Design highly normalized and optimized PostgreSQL schemas, index strategies, and partitioning schemes.",
      "Integrate distributed message brokers (Kafka/RabbitMQ) for asynchronous decoupled event handling.",
      "Enforce strict OpenAPI contracts, telemetry, distributed tracing, and fault-tolerant retry policies."
    ],
    required_skills: ["Python", "Go", "PostgreSQL", "Redis", "Kafka", "Docker", "REST/gRPC"],
    preferred_skills: ["Kubernetes", "AWS/GCP", "GraphQL", "Elasticsearch", "Terraform"],
    tools: ["Docker", "PostgreSQL", "Kafka", "Redis", "Datadog", "Jaeger", "Git"],
    education: "Bachelor's in Computer Science, Information Technology, or equivalent experience",
    experience: "4–7 years in backend systems development with distributed databases",
    progression: [
      {"level": "Entry", "role": "Junior Backend Developer", "timeframe": "1-2 Years"},
      {"level": "Mid", "role": "Backend Engineer", "timeframe": "2-4 Years"},
      {"level": "Senior", "role": "Senior Backend Infrastructure Engineer", "timeframe": "4-7 Years"}
    ],
    example_projects: [
      {
        "title": "Financial Ledger Microservice with Idempotent Payment Webhooks",
        "description": "Constructed double-entry bookkeeping ledger processing transactions with zero race conditions via Redis locks."
      }
    ],
    interview_competencies: [
      "Database Concurrency & Isolation Levels",
      "System Design: Designing a Distributed Rate Limiter",
      "Fault Tolerance, Circuit Breakers & Backpressure"
    ]
  },
  {
    id: "senior-data-engineer",
    title: "Senior Data Infrastructure Engineer",
    domain: "Data Science",
    category: "Data & Analytics",
    level: "Senior (IC-4 / L5)",
    salary_range: "₹22,00,000 – ₹36,00,000 CTC",
    salary_note: "Industry benchmark for production data lakehouse architects, 2024",
    demand_rating: "Very High (9.1/10)",
    description: "Construct scalable batch and real-time streaming data lakes, Lakehouse schemas, and automated data quality validation frameworks.",
    responsibilities: [
      "Architect data pipelines using Apache Spark, dbt, Apache Airflow, and Snowflake/BigQuery.",
      "Model multi-dimensional Kimball star schemas and columnar Lakehouse tables (Delta Lake/Iceberg).",
      "Implement automated data quality contracts with Great Expectations and Monte Carlo alerts.",
      "Optimize high-volume ETL query cost, partition pruning, and cluster resource utilization."
    ],
    required_skills: ["Python", "SQL", "Spark", "dbt", "Airflow", "PostgreSQL", "Snowflake/BigQuery"],
    preferred_skills: ["Kafka", "Delta Lake", "Terraform", "Presto/Trino", "AWS EMR"],
    tools: ["Airflow", "dbt", "Spark", "Snowflake", "Docker", "Great Expectations", "Git"],
    education: "B.Tech/M.Tech in Computer Science, Information Science, or Applied Mathematics",
    experience: "4–6 years in production data pipeline engineering and lakehouse architectures",
    progression: [
      {"level": "Entry", "role": "Junior Data Engineer", "timeframe": "1-2 Years"},
      {"level": "Mid", "role": "Data Engineer", "timeframe": "2-4 Years"},
      {"level": "Senior", "role": "Senior Data Infrastructure Engineer", "timeframe": "4-7 Years"}
    ],
    example_projects: [
      {
        "title": "Real-Time Clickstream Ingestion Lakehouse",
        "description": "Constructed streaming ingest pipeline processing 15M daily telemetry events with Apache Iceberg and dbt."
      }
    ],
    interview_competencies: [
      "Distributed Join Strategies & Data Skew Remediation",
      "Idempotency in ETL Pipelines",
      "Batch vs Real-Time Streaming Architecture Tradeoffs"
    ]
  },
  {
    id: "cloud-devops-sre",
    title: "Cloud Infrastructure & SRE Engineer",
    domain: "Cloud and DevOps",
    category: "Cloud & DevOps",
    level: "Associate / Mid",
    salary_range: "₹15,00,000 – ₹26,00,000 CTC",
    salary_note: "Benchmark based on verified cloud infrastructure hiring in India, 2024",
    demand_rating: "Very High (9.0/10)",
    description: "Automate infrastructure provisioning via Infrastructure-as-Code (Terraform), manage production Kubernetes clusters, and establish 99.95% SLO observability monitors.",
    responsibilities: [
      "Maintain multi-region Kubernetes clusters on AWS EKS or GCP GKE.",
      "Write modular, reusable Terraform modules with automated state locking and drift detection.",
      "Build automated GitHub Actions / GitLab CI pipelines with container vulnerability scanning.",
      "Define Service Level Objectives (SLOs) and automated pager alerts via Prometheus and PagerDuty."
    ],
    required_skills: ["Linux", "Docker", "Kubernetes", "Terraform", "AWS/GCP", "CI/CD", "Prometheus"],
    preferred_skills: ["Ansible", "Helm", "Istio/Envoy", "Python/Bash", "Datadog"],
    tools: ["Kubernetes", "Terraform", "Docker", "AWS", "GitHub Actions", "Prometheus", "Grafana"],
    education: "B.Tech/BCA/B.Sc in Computer Science, IT, or equivalent systems experience",
    experience: "2–5 years supporting production cloud infrastructure and DevOps automation",
    progression: [
      {"level": "Entry", "role": "Junior DevOps Engineer", "timeframe": "1-2 Years"},
      {"level": "Mid", "role": "Cloud Infrastructure & SRE Engineer", "timeframe": "2-4 Years"},
      {"level": "Senior", "role": "Senior Site Reliability Engineer / DevOps Lead", "timeframe": "4-7 Years"}
    ],
    example_projects: [
      {
        "title": "Multi-Environment GitOps Kubernetes Deployment with ArgoCD",
        "description": "Architected zero-touch continuous deployment across dev, staging, and prod clusters with automated canary rollouts."
      }
    ],
    interview_competencies: [
      "Linux Troubleshooting Under High Load (CPU, IO, Memory, Sockets)",
      "Kubernetes Pod Scheduling, Affinity & Eviction Rules",
      "Disaster Recovery & Zero-Downtime Migration Strategies"
    ]
  },
  {
    id: "product-manager",
    title: "Technical Product Manager",
    domain: "Product Management",
    category: "Product & Strategy",
    level: "Associate / Mid",
    salary_range: "₹18,00,000 – ₹32,00,000 CTC",
    salary_note: "B2B SaaS product compensation benchmark, 2024",
    demand_rating: "High (8.7/10)",
    description: "Lead the product lifecycle from problem discovery and PRD specification to sprint execution, user testing, and measurable business metric adoption.",
    responsibilities: [
      "Author detailed Product Requirement Documents (PRDs), user stories, and acceptance criteria.",
      "Synthesize quantitative analytics (Mixpanel/Amplitude) with qualitative customer interview feedback.",
      "Prioritize sprint backlogs using RICE and Value vs Complexity frameworks.",
      "Coordinate cross-functional releases across Engineering, Design, Product Marketing, and Customer Success."
    ],
    required_skills: ["Product Strategy", "User Research", "PRD Authoring", "SQL/Data Analysis", "Agile/Scrum", "A/B Testing"],
    preferred_skills: ["API Understanding", "Figma", "Mixpanel", "Jira", "Growth Metrics"],
    tools: ["Jira", "Figma", "Mixpanel", "Linear", "Notion", "Google Analytics", "Postman"],
    education: "Bachelor's in Engineering, Business, or Computer Science; MBA is a plus",
    experience: "2–5 years in product management or technical business analysis",
    progression: [
      {"level": "Entry", "role": "Associate Product Manager (APM)", "timeframe": "1-2 Years"},
      {"level": "Mid", "role": "Product Manager / Technical PM", "timeframe": "2-4 Years"},
      {"level": "Senior", "role": "Senior PM / Group Product Manager (GPM)", "timeframe": "4-7 Years"}
    ],
    example_projects: [
      {
        "title": "Self-Serve Team Onboarding Flow Redesign",
        "description": "Spearheaded interactive onboarding flow that improved 14-day user activation from 24% to 41% across 12,000 new accounts."
      }
    ],
    interview_competencies: [
      "Product Sense: Critique and Redesign an Everyday App",
      "Data & Tradeoff Execution: Prioritizing Bug Fixes vs New Growth Features",
      "Stakeholder Conflict Resolution & Engineering Alignment"
    ]
  },
  {
    id: "ui-ux-designer",
    title: "UI/UX & Product Designer",
    domain: "Design",
    category: "Design & UX",
    level: "Associate / Mid",
    salary_range: "₹12,00,000 – ₹22,00,000 CTC",
    salary_note: "Digital product design agency & SaaS compensation surveys, 2024",
    demand_rating: "High (8.6/10)",
    description: "Create intuitive, aesthetically refined digital user interfaces, interactive Figma prototypes, design system components, and usability validation research.",
    responsibilities: [
      "Design end-to-end user journeys, information architectures, and responsive screen layouts in Figma.",
      "Maintain scalable design system component libraries with auto-layout, variants, and design tokens.",
      "Conduct moderated and unmoderated usability testing sessions to identify UX friction.",
      "Partner with frontend engineers to inspect code implementations and uphold pixel-perfect fidelity."
    ],
    required_skills: ["Figma", "UI Design", "UX Research", "Design Systems", "Prototyping", "Information Architecture"],
    preferred_skills: ["HTML/CSS Knowledge", "Micro-interactions", "Framer", "Accessibility (WCAG)", "Copywriting"],
    tools: ["Figma", "FigJam", "Framer", "Lottie", "Maze", "Zeplin"],
    education: "Degree in Design (B.Des/M.Des), Human-Computer Interaction, Fine Arts, or portfolio equivalency",
    experience: "2–4 years designing responsive web and mobile software products",
    progression: [
      {"level": "Entry", "role": "Junior Product Designer / UI Designer", "timeframe": "1-2 Years"},
      {"level": "Mid", "role": "Product Designer / UI-UX Designer", "timeframe": "2-4 Years"},
      {"level": "Senior", "role": "Senior Product Designer / UX Lead", "timeframe": "4-6 Years"}
    ],
    example_projects: [
      {
        "title": "Financial Portfolio Management Dashboard UI",
        "description": "Designed comprehensive web app with responsive data tables, dark mode, and customizable analytics widgets."
      }
    ],
    interview_competencies: [
      "Design Portfolio Walkthrough & Problem Framing",
      "Live App Critique & Usability Diagnosis",
      "Handling Feedback & Defending User-Centric Design Decisions"
    ]
  },
  {
    id: "financial-analyst",
    title: "Financial Analyst / FP&A Associate",
    domain: "Business and Finance",
    category: "Finance & Commerce",
    level: "Associate / Mid",
    salary_range: "₹10,00,000 – ₹18,00,000 CTC",
    salary_note: "Corporate finance and financial planning salary benchmark, 2024",
    demand_rating: "High (8.5/10)",
    description: "Construct quantitative financial models, forecast quarterly cash flows, perform variance analysis, and prepare executive leadership financial presentations.",
    responsibilities: [
      "Build three-statement financial models (Income, Balance Sheet, Cash Flow) in Excel/Sheets.",
      "Perform monthly and quarterly revenue variance analysis comparing actuals against budget forecasts.",
      "Prepare management reports and board presentation decks illustrating profitability margins and unit economics.",
      "Support capital expenditure evaluation (NPV, IRR) and departmental expense auditing."
    ],
    required_skills: ["Financial Modeling", "Advanced Excel", "Variance Analysis", "Financial Statements", "Corporate Finance", "Power BI / Tableau"],
    preferred_skills: ["SQL", "Python for Finance", "ERP Systems (SAP/Oracle)", "CFA Candidate", "DCF Valuation"],
    tools: ["Excel", "Power BI", "SAP", "Tableau", "PowerPoint"],
    education: "B.Com, BBA (Finance), MBA (Finance), or progress towards CFA/CA",
    experience: "2–4 years in financial planning & analysis (FP&A) or corporate accounting",
    progression: [
      {"level": "Entry", "role": "Junior Financial Analyst", "timeframe": "1-2 Years"},
      {"level": "Mid", "role": "Financial Analyst / FP&A Specialist", "timeframe": "2-4 Years"},
      {"level": "Senior", "role": "Senior FP&A Manager / Finance Director Track", "timeframe": "4-7 Years"}
    ],
    example_projects: [
      {
        "title": "5-Year SaaS Financial Projection & Unit Economics Model",
        "description": "Built dynamic forecasting model analyzing CAC, LTV, churn, and gross margins across 3 growth scenarios."
      }
    ],
    interview_competencies: [
      "Walking Through Financial Statements & Cash Flow Impact",
      "Capital Budgeting Tradeoffs (NPV vs Payback Period)",
      "Excel Modeling Test Under Time Constraints"
    ]
  },
  {
    id: "agronomist",
    title: "Agronomist / Precision Agriculture Specialist",
    domain: "Agriculture",
    category: "Agriculture & Sustainability",
    level: "Associate / Mid",
    salary_range: "₹7,50,000 – ₹14,00,000 CTC",
    salary_note: "Agri-tech platforms and sustainable crop consulting benchmark, 2024",
    demand_rating: "Growing (8.2/10)",
    description: "Analyze soil fertility data, formulate crop nutrition and pest protection regimens, and leverage satellite GIS telemetry to maximize agricultural yield sustainability.",
    responsibilities: [
      "Interpret soil laboratory chemical tests and generate customized fertilizer application regimens.",
      "Monitor crop phenology, diagnose fungal/insect infestations, and prescribe integrated pest management (IPM).",
      "Utilize GIS mapping and NDVI satellite vegetative indices to identify field stress zones.",
      "Conduct on-field training for farmer producer organizations (FPOs) on sustainable irrigation."
    ],
    required_skills: ["Soil Chemistry", "Crop Protection & IPM", "GIS/NDVI Telemetry", "Irrigation Management", "Field Trial Design", "Farmer Advisory"],
    preferred_skills: ["QGIS", "Remote Sensing", "Agri-Tech IoT Sensors", "Seed Variety Evaluation"],
    tools: ["QGIS", "Google Earth Engine", "Soil Testing Kits", "Weather Telemetry Dashboards", "Excel"],
    education: "B.Sc (Agriculture), M.Sc (Agronomy/Soil Science/Entomology), or related agricultural degree",
    experience: "2–4 years in field advisory, agricultural input companies, or agri-tech platforms",
    progression: [
      {"level": "Entry", "role": "Field Agronomist / Extension Officer", "timeframe": "1-2 Years"},
      {"level": "Mid", "role": "Agronomist / Precision Agri Specialist", "timeframe": "2-4 Years"},
      {"level": "Senior", "role": "Senior Agronomy Manager / Chief Crop Scientist", "timeframe": "4-7 Years"}
    ],
    example_projects: [
      {
        "title": "500-Acre Soil Health & Nitrogen Optimization Trial",
        "description": "Implemented precision fertigation protocol resulting in a 22% reduction in urea inputs while boosting crop yield by 14%."
      }
    ],
    interview_competencies: [
      "Diagnosing Nutrient Deficiencies from Foliar Symptoms",
      "Field Trial Statistical Design (Randomized Complete Block)",
      "Farmer Adoption Strategy for Precision Agritech Tools"
    ]
  }
];

// ── Default Personalized Career Path (Ground Truth) ──────────────────────────

const DEFAULT_CAREER_PATH: CareerPathData = {
  path_id: "path-ai-systems-engineer-default",
  target_role: "AI Systems Engineer",
  role_id: "ai-systems-engineer",
  domain: "Artificial Intelligence",
  current_level: "Associate / Junior",
  weekly_learning_hours: 12,
  total_effort_hours: 230,
  estimated_completion_weeks: 20,
  estimated_completion_months: 4.8,
  overall_progress_pct: 28,
  active_stage_number: "01",
  recommended_next_step: {
    milestone_id: "m1-contract-apis",
    title: "API Design & Contract-First Development",
    action: "Complete technical challenge and attach code evidence to Proof-of-Skill Passport."
  },
  stages: [
    {
      id: "stage-01",
      stage_number: "01",
      title: "Foundation & Core AI Engineering Competencies",
      purpose: "Establish high-performance concurrency, asynchronous Python, and standardized API contracts.",
      required_skills: ["Python", "FastAPI", "Docker"],
      learning_outcomes: [
        "Master async event loops, coroutines, and connection pooling in Python 3.12+",
        "Build type-safe OpenAPI contracts with Pydantic v2 schemas and validation",
        "Package microservices into multi-stage container images with rootless security"
      ],
      prerequisites: ["Basic Programming Literacy"],
      milestones: [
        {
          id: "m1-async-syntax",
          title: "Async Python & Concurrency Patterns",
          description: "Demonstrate fluency in asyncio, multiprocessing, task cancellation, and memory profiling.",
          skills: ["Python", "AsyncIO"],
          estimated_hours: 24,
          status: "completed"
        },
        {
          id: "m1-contract-apis",
          title: "API Design & Contract-First Development",
          description: "Build standardized REST / OpenAPI schemas with strict validation, error schemas, and automated documentation.",
          skills: ["FastAPI", "OpenAPI"],
          estimated_hours: 20,
          status: "in_progress"
        },
        {
          id: "m1-container-basics",
          title: "Containerization & Multi-Stage Docker Builds",
          description: "Author lean production Dockerfiles with non-root user execution and health checks.",
          skills: ["Docker", "Linux"],
          estimated_hours: 16,
          status: "pending"
        }
      ],
      capstone_project: {
        title: "High-Throughput Async Inference Gateway",
        description: "Deploy an asynchronous REST service buffering batch requests with backpressure and rate limiting.",
        deliverable: "GitHub repository with passing CI pipeline, benchmark numbers, and architectural diagram.",
        tech_stack: ["Python", "FastAPI", "Docker", "pytest"]
      },
      estimated_effort_hours: 60,
      estimated_weeks: 5,
      status: "in_progress"
    },
    {
      id: "stage-02",
      stage_number: "02",
      title: "Vector Search & Retrieval Augmented Generation (RAG)",
      purpose: "Integrate vector embeddings, Approximate Nearest Neighbor indexes, and hybrid semantic retrieval.",
      required_skills: ["pgvector", "Redis", "Embeddings"],
      learning_outcomes: [
        "Index high-dimensional embeddings using HNSW and IVFFlat in pgvector",
        "Implement hybrid lexical-semantic search with Reciprocal Rank Fusion (RRF)",
        "Optimize Redis caching to achieve sub-20ms semantic cache hit latency"
      ],
      prerequisites: ["Stage 01: Foundation Competencies"],
      milestones: [
        {
          id: "m2-vector-indexing",
          title: "pgvector Index Optimization & Distance Metrics",
          description: "Construct partitioned vector tables and profile query latency with cosine and inner product metrics.",
          skills: ["pgvector", "PostgreSQL"],
          estimated_hours: 25,
          status: "pending"
        },
        {
          id: "m2-semantic-caching",
          title: "Redis Semantic Cache & Invalidation",
          description: "Build low-latency cache layer reducing repeated LLM API invocations by 60%.",
          skills: ["Redis", "Python"],
          estimated_hours: 25,
          status: "pending"
        },
        {
          id: "m2-rag-pipeline",
          title: "Hybrid Search with Reciprocal Rank Fusion",
          description: "Merge keyword BM25 results with dense vector similarity scores.",
          skills: ["Information Retrieval", "Python"],
          estimated_hours: 25,
          status: "pending"
        }
      ],
      capstone_project: {
        title: "Sub-150ms High-Throughput RAG Inference Microservice",
        description: "Engineered an asynchronous streaming RAG gateway using FastAPI, vLLM, and Redis cache handling 400 req/sec.",
        deliverable: "Live deployed staging service with Prometheus metrics dashboard and load testing report.",
        tech_stack: ["FastAPI", "pgvector", "Redis", "Docker"]
      },
      estimated_effort_hours: 75,
      estimated_weeks: 6,
      status: "locked"
    },
    {
      id: "stage-03",
      stage_number: "03",
      title: "Model Serving Engines & GPU Optimization",
      purpose: "Deploy vLLM, Triton Inference Server, and optimize KV-cache memory allocation for high concurrency.",
      required_skills: ["vLLM", "Triton", "PyTorch", "Kubernetes"],
      learning_outcomes: [
        "Deploy high-throughput inference servers utilizing PagedAttention and continuous batching",
        "Manage GPU memory allocation, tensor parallelism, and token streaming sockets",
        "Configure Kubernetes cluster auto-scaling based on queue depth and latency SLOs"
      ],
      prerequisites: ["Stage 02: Vector Search & RAG"],
      milestones: [
        {
          id: "m3-vllm-serving",
          title: "Continuous Batching & PagedAttention Deployment",
          description: "Serve open-source LLMs using vLLM with streaming token generation and Prometheus telemetry.",
          skills: ["vLLM", "Docker"],
          estimated_hours: 35,
          status: "pending"
        },
        {
          id: "m3-k8s-orchestration",
          title: "Kubernetes GPU Workload Scheduling",
          description: "Configure EKS/GKE node groups with NVIDIA device plugins and horizontal pod auto-scalers.",
          skills: ["Kubernetes", "DevOps"],
          estimated_hours: 25,
          status: "pending"
        }
      ],
      capstone_project: {
        title: "Distributed GPU Inference Cluster with Dynamic Batching",
        description: "Architect a self-healing model serving cluster handling 50 concurrent conversational sessions with sub-50ms TTFT.",
        deliverable: "Verified codebase with architecture decision records (ADRs) and load-tested benchmark graphs.",
        tech_stack: ["vLLM", "Kubernetes", "Prometheus", "Helm"]
      },
      estimated_effort_hours: 60,
      estimated_weeks: 5,
      status: "locked"
    },
    {
      id: "stage-04",
      stage_number: "04",
      title: "Production Guardrails, Capstone & Interview Mastery",
      purpose: "Implement automated evaluation harnesses, publish verified Passport proof, and master system design interviews.",
      required_skills: ["Evaluation", "System Design", "Passport Evidence"],
      learning_outcomes: [
        "Implement automated LLM evaluation harnesses checking toxicity, drift, and hallucination",
        "Publish tamper-evident Proof-of-Skill Passport with live production repository evidence",
        "Master distributed systems design interviews for high-scale AI infrastructure"
      ],
      prerequisites: ["Stage 03: Model Serving Engines"],
      milestones: [
        {
          id: "m4-eval-harness",
          title: "Model Evaluation & Guardrail Harnesses",
          description: "Build automated test suite detecting hallucination and latency regressions prior to deployment.",
          skills: ["LLM Eval", "Python"],
          estimated_hours: 20,
          status: "pending"
        },
        {
          id: "m4-mock-interviews",
          title: "AI Systems Design Mock Interview Simulations",
          description: "Complete 3 comprehensive mock interview simulations with transparent rubric evaluation.",
          skills: ["System Design", "Technical Communication"],
          estimated_hours: 15,
          status: "pending"
        }
      ],
      capstone_project: {
        title: "Flagship Production AI Operating Gateway",
        description: "Fully featured, publicly hosted system with real users, telemetry observability, and complete engineering documentation.",
        deliverable: "Public Proof-of-Skill link + GitHub repository + Video walkthrough demonstrating architecture.",
        tech_stack: ["FastAPI", "vLLM", "pgvector", "Docker", "Prometheus"]
      },
      estimated_effort_hours: 35,
      estimated_weeks: 3,
      status: "locked"
    }
  ]
};

// ── Default 6-Dimensional Transparent Readiness Model ─────────────────────────

const DEFAULT_READINESS_BREAKDOWN = {
  overall_readiness_score: 64.5,
  target_role: "AI Systems Engineer",
  confidence_level: "Medium (Grounded in verified profile data and project evidence)",
  methodology_version: "v2.0-transparent-weighted",
  calculated_at: "2024-11-19T02:00:00Z",
  dimensions: [
    {
      id: "technical_coverage",
      label: "Technical Skill Coverage",
      score: 72.0,
      weight: 0.30,
      contribution: 21.6,
      description: "Coverage of core competencies required by the AI Systems Engineer target role."
    },
    {
      id: "skill_proficiency",
      label: "Skill Proficiency & Depth",
      score: 65.0,
      weight: 0.20,
      contribution: 13.0,
      description: "Assessed depth verified through challenge submissions and code artifact evaluation."
    },
    {
      id: "project_evidence",
      label: "Practical Project Evidence",
      score: 68.0,
      weight: 0.20,
      contribution: 13.6,
      description: "Verified code repositories and live service demonstrations attached to Passport."
    },
    {
      id: "relevant_experience",
      label: "Relevant Experience & Work History",
      score: 55.0,
      weight: 0.15,
      contribution: 8.3,
      description: "Duration and engineering rigor of backend and systems engineering execution."
    },
    {
      id: "education_certifications",
      label: "Education & Certifications",
      score: 70.0,
      weight: 0.10,
      contribution: 7.0,
      description: "Accredited engineering degree and cloud architecture certificates."
    },
    {
      id: "interview_readiness",
      label: "Interview Readiness",
      score: 60.0,
      weight: 0.05,
      contribution: 3.0,
      description: "Technical articulation, system design structure, and communication."
    }
  ],
  action_recommendations: [
    {
      dimension: "Practical Project Evidence",
      impact: "+8 to +14 Readiness Points",
      action: "Attach a verified GitHub repository or live URL to your Proof-of-Skill Passport."
    },
    {
      dimension: "Skill Proficiency & Depth",
      impact: "+6 to +10 Readiness Points",
      action: "Complete the vLLM batching challenge to move from self-declared to assessment-validated."
    },
    {
      dimension: "Interview Readiness",
      impact: "+4 to +8 Readiness Points",
      action: "Take an AI mock interview tailored to AI Systems Design to validate verbal technical communication."
    }
  ]
};

// ── Default Skill Gap Matrix ──────────────────────────────────────────────────

const DEFAULT_SKILL_GAP_MATRIX = [
  { skill: "Python & Async Concurrency", required_for: "AI Systems Engineer", has_competency: true, verification_status: "evidence_verified", priority: "Maintained", recommended_action: "Verified by FastAPI repository evidence." },
  { skill: "FastAPI REST Architecture", required_for: "AI Systems Engineer", has_competency: true, verification_status: "evidence_verified", priority: "Maintained", recommended_action: "Verified by live staging deployment." },
  { skill: "Docker Containerization", required_for: "AI Systems Engineer", has_competency: true, verification_status: "resume_extracted", priority: "Recommended", recommended_action: "Submit Dockerfile audit to upgrade to assessment-validated." },
  { skill: "pgvector Index Optimization", required_for: "AI Systems Engineer", has_competency: false, verification_status: "unverified_gap", priority: "Critical", recommended_action: "Complete Stage 02 Vector Search challenge." },
  { skill: "vLLM Model Serving", required_for: "AI Systems Engineer", has_competency: false, verification_status: "unverified_gap", priority: "Critical", recommended_action: "Deploy containerized inference gateway to close gap." },
  { skill: "Kubernetes GPU Scheduling", required_for: "AI Systems Engineer", has_competency: false, verification_status: "unverified_gap", priority: "High", recommended_action: "Complete Kubernetes Helm orchestrator mission." },
  { skill: "Redis Semantic Caching", required_for: "AI Systems Engineer", has_competency: false, verification_status: "unverified_gap", priority: "High", recommended_action: "Build Redis token buffer pipeline." },
];

// ── Inner Page Component ──────────────────────────────────────────────────────

function CareerHubContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentView = searchParams.get("view");
  const tabParam = searchParams.get("tab") as any;

  // Global store
  const { profile, careerDNA } = useCareerProfileStore();

  // Local state
  const [selectedRole, setSelectedRole] = useState<RoleCatalogItem | null>(null);
  const [roleCatalog, setRoleCatalog] = useState<RoleCatalogItem[]>(DEFAULT_ROLE_CATALOG);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDomain, setSelectedDomain] = useState("all");
  const [weeklyHours, setWeeklyHours] = useState(12);
  const [careerPath, setCareerPath] = useState<CareerPathData>(DEFAULT_CAREER_PATH);
  const [activeStageAccordion, setActiveStageAccordion] = useState<string>("stage-01");
  const [shareSlug, setShareSlug] = useState("alex-chen-ai-pass");
  const [isPassportPublic, setIsPassportPublic] = useState(true);
  const [copiedLink, setCopiedLink] = useState(false);
  const [compareRoleIds, setCompareRoleIds] = useState<string[]>(["ai-systems-engineer", "backend-infra-engineer"]);
  const [showCompareModal, setShowCompareModal] = useState(false);
  const [showRoleDetailsModal, setShowRoleDetailsModal] = useState(false);
  const [activeDetailRole, setActiveDetailRole] = useState<RoleCatalogItem | null>(null);

  // Fetch live backend roles catalog on mount
  useEffect(() => {
    async function loadRoles() {
      try {
        const res = await fetch("/api/v1/career/roles");
        if (res.ok) {
          const json = await res.json();
          if (json.success && json.data && json.data.items && json.data.items.length > 0) {
            setRoleCatalog(json.data.items);
          }
        }
      } catch (e) {
        // Fallback to DEFAULT_ROLE_CATALOG
      }
    }
    loadRoles();
  }, []);

  // Filtered roles
  const filteredRoles = useMemo(() => {
    return roleCatalog.filter((r) => {
      const matchesSearch =
        searchQuery === "" ||
        r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.required_skills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesDomain =
        selectedDomain === "all" ||
        r.domain.toLowerCase().includes(selectedDomain.toLowerCase()) ||
        r.category.toLowerCase().includes(selectedDomain.toLowerCase());
      return matchesSearch && matchesDomain;
    });
  }, [roleCatalog, searchQuery, selectedDomain]);

  // Recalculate timeline when weekly hours change
  const dynamicWeeks = useMemo(() => {
    const remainingHours = careerPath.stages.reduce((acc, stage) => {
      const stageRemaining = stage.milestones
        .filter((m) => m.status !== "completed")
        .reduce((sum, m) => sum + m.estimated_hours, 0);
      return acc + stageRemaining;
    }, 0);
    return Math.ceil(remainingHours / Math.max(4, weeklyHours));
  }, [careerPath, weeklyHours]);

  // Copy shareable link
  const handleCopyLink = () => {
    const url = `${window.location.origin}/passport/${shareSlug}`;
    navigator.clipboard.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  // If user requested focused workspace mode via ?view=workspace
  if (currentView === "workspace" || tabParam) {
    return <CareerWorkspaceHub initialTab={tabParam || "explorer"} />;
  }

  const candidateDisplayName = profile?.personalInfo?.name || profile?.preferredName || "Alex Chen";
  const userTargetRole = profile?.targetRoles?.[0] || profile?.currentRole || careerPath.target_role;

  return (
    <div className="min-h-screen bg-[#FAF8FF] font-['General_Sans',sans-serif] text-[#1B1535] antialiased selection:bg-[#5B3FD9]/15 selection:text-[#5B3FD9]">
      {/* ── PRESERVED GLOBAL NAVBAR ────────────────────────────────────────── */}
      <MarketingNavbar />

      <main className="relative">
        {/* ══════════════════════════════════════════════════════════════════════
            SECTION 01 — HERO
        ══════════════════════════════════════════════════════════════════════ */}
        <section className="relative overflow-hidden pt-32 pb-24 md:pt-40 md:pb-32 border-b border-[#E7E3F5]/80">
          <HeroPatternOverlay opacity={0.16} />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
              {/* Left Column: Headline, Narrative & Dual CTAs */}
              <div className="lg:col-span-7 flex flex-col items-start text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#5B3FD9]/10 border border-[#5B3FD9]/20 text-[#5B3FD9] text-xs font-semibold uppercase tracking-wider mb-6">
                  <Sparkles className="w-3.5 h-3.5 text-[#5B3FD9]" />
                  <span>Hirevix Career Intelligence Platform</span>
                </div>

                <h1 className="font-['Satoshi',sans-serif] font-bold text-4xl sm:text-5xl lg:text-6xl text-[#1B1535] tracking-tight leading-[1.08] mb-6">
                  Build a Career That Moves With You.
                </h1>

                <p className="font-['General_Sans',sans-serif] text-lg sm:text-xl text-[#3B3558] max-w-2xl leading-relaxed mb-10">
                  Understand your strengths, discover your direction and follow an intelligent career path built around your skills, ambitions and progress.
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
                  <a
                    href="#explorer-section"
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#5B3FD9] text-white font-semibold text-base shadow-sm hover:bg-[#4A31B8] transition-all focus:outline-none focus:ring-2 focus:ring-[#5B3FD9] focus:ring-offset-2"
                  >
                    <Compass className="w-5 h-5" />
                    <span>Explore My Career</span>
                    <ArrowRight className="w-4 h-4 ml-0.5" />
                  </a>

                  <a
                    href="#path-section"
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-white text-[#1B1535] font-semibold text-base border border-[#E7E3F5] shadow-sm hover:bg-[#FAF8FF] hover:border-[#5B3FD9]/40 transition-all focus:outline-none focus:ring-2 focus:ring-[#5B3FD9]"
                  >
                    <Route className="w-5 h-5 text-[#5B3FD9]" />
                    <span>Build My Career Path</span>
                  </a>
                </div>

                {/* Subtext provenance & live badge */}
                <div className="mt-8 flex flex-wrap items-center gap-6 text-xs text-[#6B6585]">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#5B3FD9]" /> Zero hallucinated roadmaps
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#5B3FD9]" /> Proof-of-Skill validation
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <RefreshCw className="w-4 h-4 text-[#5B3FD9]" /> Dynamically adaptive milestones
                  </span>
                </div>
              </div>

              {/* Right Column: Authentic Product Showcase Visual */}
              <div className="lg:col-span-5 relative">
                <div className="relative rounded-2xl bg-white p-6 shadow-xl border border-[#E7E3F5] overflow-hidden">
                  {/* Top card bar: Live Career Profile Status */}
                  <div className="flex items-center justify-between pb-4 border-b border-[#E7E3F5] mb-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#5B3FD9]/15 flex items-center justify-center text-[#5B3FD9] font-bold text-sm">
                        {candidateDisplayName[0] || "A"}
                      </div>
                      <div>
                        <div className="font-['Satoshi',sans-serif] font-bold text-sm text-[#1B1535]">
                          {candidateDisplayName}
                        </div>
                        <div className="text-xs text-[#6B6585] flex items-center gap-1.5">
                          <span className="inline-block w-2 h-2 rounded-full bg-emerald-500"></span>
                          Career Profile Active
                        </div>
                      </div>
                    </div>
                    <span className="font-mono text-[11px] bg-[#FAF8FF] border border-[#E7E3F5] text-[#5B3FD9] px-2.5 py-1 rounded-md font-semibold">
                      IC-4 / L5 Track
                    </span>
                  </div>

                  {/* Primary Target Role Pill */}
                  <div className="p-4 rounded-xl bg-[#FAF8FF] border border-[#E7E3F5] mb-5">
                    <div className="flex items-center justify-between text-xs text-[#6B6585] mb-1.5">
                      <span>PRIMARY TARGET ROLE</span>
                      <span className="font-semibold text-emerald-600">High Velocity</span>
                    </div>
                    <div className="font-['Satoshi',sans-serif] font-bold text-lg text-[#1B1535]">
                      {userTargetRole}
                    </div>
                    <div className="text-xs text-[#3B3558] mt-1 flex items-center gap-2">
                      <span>{careerPath.domain}</span>
                      <span>•</span>
                      <span className="font-mono text-emerald-700 font-medium">₹28L – ₹42L CTC</span>
                    </div>
                  </div>

                  {/* Career Path Progression Bar */}
                  <div className="mb-5">
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="font-medium text-[#1B1535]">Career Path Progression</span>
                      <span className="font-mono text-xs font-bold text-[#5B3FD9]">
                        Stage {careerPath.active_stage_number} of 04 ({careerPath.overall_progress_pct}%)
                      </span>
                    </div>
                    <div className="w-full bg-[#E7E3F5] h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-[#5B3FD9] h-full rounded-full transition-all duration-500"
                        style={{ width: `${careerPath.overall_progress_pct}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Skill Gap Matrix Mini-Preview */}
                  <div className="p-3.5 rounded-xl border border-[#E7E3F5] bg-white mb-5">
                    <div className="text-xs font-semibold text-[#1B1535] mb-2.5 flex items-center justify-between">
                      <span>Skill Diagnostic</span>
                      <span className="font-mono text-[11px] text-[#6B6585]">4 / 7 Verified</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded border border-emerald-200">
                        <Check className="w-3 h-3" /> Python
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded border border-emerald-200">
                        <Check className="w-3 h-3" /> FastAPI
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded border border-emerald-200">
                        <Check className="w-3 h-3" /> Docker
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium bg-amber-50 text-amber-700 px-2 py-0.5 rounded border border-amber-200">
                        <Clock className="w-3 h-3" /> pgvector
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium bg-red-50 text-red-700 px-2 py-0.5 rounded border border-red-200">
                        <AlertCircle className="w-3 h-3" /> vLLM
                      </span>
                    </div>
                  </div>

                  {/* Upcoming Milestone Card */}
                  <div className="p-3.5 rounded-xl bg-purple-50/60 border border-[#5B3FD9]/20 flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-[#5B3FD9] text-white">
                      <Target className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                      <div className="text-[11px] font-bold text-[#5B3FD9] uppercase tracking-wider">
                        Next Recommended Milestone
                      </div>
                      <div className="font-['Satoshi',sans-serif] font-bold text-xs text-[#1B1535] mt-0.5">
                        {careerPath.recommended_next_step.title}
                      </div>
                      <div className="text-[11px] text-[#3B3558] mt-1">
                        Est. Effort: 20 Hours • Attaches verified proof to Passport
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════════════
            SECTION 02 — CAREER OVERVIEW
        ══════════════════════════════════════════════════════════════════════ */}
        <section id="overview-section" className="py-20 bg-white border-b border-[#E7E3F5]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#5B3FD9]">
                  02 — Executive Summary
                </span>
                <h2 className="font-['Satoshi',sans-serif] font-bold text-3xl sm:text-4xl text-[#1B1535] mt-2 tracking-tight">
                  Your Career Intelligence
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[#6B6585] max-w-md mt-4 md:mt-0">
                A living record of your capabilities, active trajectories, and highest-leverage developmental moves.
              </p>
            </div>

            {/* 4 Overview Grid Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Card 1: Target Goal & Role */}
              <div className="p-6 rounded-2xl bg-[#FAF8FF] border border-[#E7E3F5] hover:border-[#5B3FD9]/40 transition-all">
                <div className="w-10 h-10 rounded-xl bg-[#5B3FD9]/10 text-[#5B3FD9] flex items-center justify-center mb-4">
                  <Target className="w-5 h-5" />
                </div>
                <div className="text-xs font-mono uppercase text-[#6B6585] tracking-wider">Target Trajectory</div>
                <div className="font-['Satoshi',sans-serif] font-bold text-xl text-[#1B1535] mt-1 truncate">
                  {careerPath.target_role}
                </div>
                <div className="text-xs text-[#3B3558] mt-2 flex items-center gap-1.5">
                  <span className="font-medium text-emerald-600">Active</span> • {careerPath.domain}
                </div>
              </div>

              {/* Card 2: Skill Inventory */}
              <div className="p-6 rounded-2xl bg-[#FAF8FF] border border-[#E7E3F5] hover:border-[#5B3FD9]/40 transition-all">
                <div className="w-10 h-10 rounded-xl bg-[#5B3FD9]/10 text-[#5B3FD9] flex items-center justify-center mb-4">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div className="text-xs font-mono uppercase text-[#6B6585] tracking-wider">Verified Competencies</div>
                <div className="font-['Satoshi',sans-serif] font-bold text-xl text-[#1B1535] mt-1">
                  4 Verified • 3 In Progress
                </div>
                <div className="text-xs text-[#3B3558] mt-2 flex items-center gap-1.5">
                  <span>High Trust:</span> <span className="font-mono text-[#5B3FD9]">Passport Grounded</span>
                </div>
              </div>

              {/* Card 3: Active Milestone */}
              <div className="p-6 rounded-2xl bg-[#FAF8FF] border border-[#E7E3F5] hover:border-[#5B3FD9]/40 transition-all">
                <div className="w-10 h-10 rounded-xl bg-[#5B3FD9]/10 text-[#5B3FD9] flex items-center justify-center mb-4">
                  <Route className="w-5 h-5" />
                </div>
                <div className="text-xs font-mono uppercase text-[#6B6585] tracking-wider">Active Milestone</div>
                <div className="font-['Satoshi',sans-serif] font-bold text-xl text-[#1B1535] mt-1 truncate">
                  Stage 01: Core Lab
                </div>
                <div className="text-xs text-[#3B3558] mt-2 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#6B6585]" />
                  <span>20 Hours Remaining in Stage</span>
                </div>
              </div>

              {/* Card 4: Transparent Readiness */}
              <div className="p-6 rounded-2xl bg-[#FAF8FF] border border-[#E7E3F5] hover:border-[#5B3FD9]/40 transition-all">
                <div className="w-10 h-10 rounded-xl bg-[#5B3FD9]/10 text-[#5B3FD9] flex items-center justify-center mb-4">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <div className="text-xs font-mono uppercase text-[#6B6585] tracking-wider">Readiness Diagnostic</div>
                <div className="font-['Satoshi',sans-serif] font-bold text-xl text-[#1B1535] mt-1 flex items-baseline gap-2">
                  <span>{DEFAULT_READINESS_BREAKDOWN.overall_readiness_score}%</span>
                  <span className="text-xs font-normal text-[#6B6585]">Weighted</span>
                </div>
                <div className="text-xs text-[#3B3558] mt-2 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  <span>Explainable 6-D Model</span>
                </div>
              </div>
            </div>

            {/* Onboarding State Callout for Visitors */}
            <div className="mt-8 p-6 rounded-2xl bg-gradient-to-r from-purple-50/80 via-white to-purple-50/80 border border-[#5B3FD9]/20 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div>
                <div className="font-['Satoshi',sans-serif] font-bold text-base text-[#1B1535]">
                  Your career journey starts here.
                </div>
                <div className="text-xs sm:text-sm text-[#3B3558] mt-1">
                  Discover roles aligned with your background, validate existing skills, and unlock an adaptive roadmap.
                </div>
              </div>
              <a
                href="#explorer-section"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#5B3FD9] text-white font-semibold text-xs sm:text-sm hover:bg-[#4A31B8] transition-all whitespace-nowrap shadow-sm"
              >
                <span>Discover Your Career Direction</span>
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════════════
            SECTION 03 — CAREER INTELLIGENCE TOOLS
        ══════════════════════════════════════════════════════════════════════ */}
        <section id="tools-section" className="py-24 bg-[#FAF8FF] border-b border-[#E7E3F5]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#5B3FD9]">
                03 — Integrated Modules
              </span>
              <h2 className="font-['Satoshi',sans-serif] font-bold text-3xl sm:text-4xl text-[#1B1535] mt-2 tracking-tight">
                Career Intelligence Tools
              </h2>
              <p className="text-sm sm:text-base text-[#3B3558] mt-4 leading-relaxed">
                Eight specialized engines working together as a connected career operating system — from multi-domain exploration to proof verification.
              </p>
            </div>

            {/* 8 Product Tool Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Tool 1: Career Explorer */}
              <div className="p-6 rounded-2xl bg-white border border-[#E7E3F5] hover:border-[#5B3FD9] hover:shadow-lg transition-all flex flex-col justify-between group">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-purple-50 text-[#5B3FD9] flex items-center justify-center mb-5 group-hover:bg-[#5B3FD9] group-hover:text-white transition-colors">
                    <Compass className="w-6 h-6" />
                  </div>
                  <h3 className="font-['Satoshi',sans-serif] font-bold text-lg text-[#1B1535] mb-2">
                    Career Explorer
                  </h3>
                  <p className="text-xs sm:text-sm text-[#3B3558] leading-relaxed mb-4">
                    Discover multi-domain roles across AI, Engineering, Product, Design, Finance, Healthcare, Law, and Agriculture with authentic compensation benchmarks.
                  </p>
                </div>
                <Link
                  href="/career/explorer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5B3FD9] group-hover:text-[#4A31B8] pt-4 border-t border-[#E7E3F5]"
                >
                  <span>Launch Explorer</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>

              {/* Tool 2: AI Career Path */}
              <div className="p-6 rounded-2xl bg-white border border-[#E7E3F5] hover:border-[#5B3FD9] hover:shadow-lg transition-all flex flex-col justify-between group">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-purple-50 text-[#5B3FD9] flex items-center justify-center mb-5 group-hover:bg-[#5B3FD9] group-hover:text-white transition-colors">
                    <Route className="w-6 h-6" />
                  </div>
                  <h3 className="font-['Satoshi',sans-serif] font-bold text-lg text-[#1B1535] mb-2">
                    AI Career Path
                  </h3>
                  <p className="text-xs sm:text-sm text-[#3B3558] leading-relaxed mb-4">
                    Personalized 4-stage roadmaps with verified milestones, practical capstone projects, and timeline estimates calibrated to your weekly hours.
                  </p>
                </div>
                <a
                  href="#path-section"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5B3FD9] group-hover:text-[#4A31B8] pt-4 border-t border-[#E7E3F5]"
                >
                  <span>View Adaptive Path</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </a>
              </div>

              {/* Tool 3: Skill Gap Intelligence */}
              <div className="p-6 rounded-2xl bg-white border border-[#E7E3F5] hover:border-[#5B3FD9] hover:shadow-lg transition-all flex flex-col justify-between group">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-purple-50 text-[#5B3FD9] flex items-center justify-center mb-5 group-hover:bg-[#5B3FD9] group-hover:text-white transition-colors">
                    <Target className="w-6 h-6" />
                  </div>
                  <h3 className="font-['Satoshi',sans-serif] font-bold text-lg text-[#1B1535] mb-2">
                    Skill Gap Intelligence
                  </h3>
                  <p className="text-xs sm:text-sm text-[#3B3558] leading-relaxed mb-4">
                    Transparent comparison between verified competencies and target role demands, categorizing skills from self-declared to evidence-verified.
                  </p>
                </div>
                <a
                  href="#skill-gap-section"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5B3FD9] group-hover:text-[#4A31B8] pt-4 border-t border-[#E7E3F5]"
                >
                  <span>Inspect Skill Matrix</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </a>
              </div>

              {/* Tool 4: Career Twin */}
              <div className="p-6 rounded-2xl bg-white border border-[#E7E3F5] hover:border-[#5B3FD9] hover:shadow-lg transition-all flex flex-col justify-between group">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-purple-50 text-[#5B3FD9] flex items-center justify-center mb-5 group-hover:bg-[#5B3FD9] group-hover:text-white transition-colors">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <h3 className="font-['Satoshi',sans-serif] font-bold text-lg text-[#1B1535] mb-2">
                    Career Twin
                  </h3>
                  <p className="text-xs sm:text-sm text-[#3B3558] leading-relaxed mb-4">
                    Your living digital career model aggregating authorized education, experience, verified projects, strengths, and capability bottleneck alerts.
                  </p>
                </div>
                <Link
                  href="/career/twin"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5B3FD9] group-hover:text-[#4A31B8] pt-4 border-t border-[#E7E3F5]"
                >
                  <span>Open Career Twin</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>

              {/* Tool 5: Proof of Skill Passport */}
              <div className="p-6 rounded-2xl bg-white border border-[#E7E3F5] hover:border-[#5B3FD9] hover:shadow-lg transition-all flex flex-col justify-between group">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-purple-50 text-[#5B3FD9] flex items-center justify-center mb-5 group-hover:bg-[#5B3FD9] group-hover:text-white transition-colors">
                    <Award className="w-6 h-6" />
                  </div>
                  <h3 className="font-['Satoshi',sans-serif] font-bold text-lg text-[#1B1535] mb-2">
                    Proof of Skill Passport
                  </h3>
                  <p className="text-xs sm:text-sm text-[#3B3558] leading-relaxed mb-4">
                    Tamper-evident portfolio replacing unsubstantiated resume bullets with verified code repos, demo links, and revocable public sharing.
                  </p>
                </div>
                <Link
                  href="/career/skill-passport"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5B3FD9] group-hover:text-[#4A31B8] pt-4 border-t border-[#E7E3F5]"
                >
                  <span>Manage Passport</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>

              {/* Tool 6: Adaptive Career Missions */}
              <div className="p-6 rounded-2xl bg-white border border-[#E7E3F5] hover:border-[#5B3FD9] hover:shadow-lg transition-all flex flex-col justify-between group">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-purple-50 text-[#5B3FD9] flex items-center justify-center mb-5 group-hover:bg-[#5B3FD9] group-hover:text-white transition-colors">
                    <Zap className="w-6 h-6" />
                  </div>
                  <h3 className="font-['Satoshi',sans-serif] font-bold text-lg text-[#1B1535] mb-2">
                    Adaptive Missions
                  </h3>
                  <p className="text-xs sm:text-sm text-[#3B3558] leading-relaxed mb-4">
                    Practical challenges derived from your exact skill bottlenecks. Completion requires tangible evidence submission to auto-verify competencies.
                  </p>
                </div>
                <Link
                  href="/career/missions"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5B3FD9] group-hover:text-[#4A31B8] pt-4 border-t border-[#E7E3F5]"
                >
                  <span>View Active Missions</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>

              {/* Tool 7: Career Readiness */}
              <div className="p-6 rounded-2xl bg-white border border-[#E7E3F5] hover:border-[#5B3FD9] hover:shadow-lg transition-all flex flex-col justify-between group">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-purple-50 text-[#5B3FD9] flex items-center justify-center mb-5 group-hover:bg-[#5B3FD9] group-hover:text-white transition-colors">
                    <BarChart3 className="w-6 h-6" />
                  </div>
                  <h3 className="font-['Satoshi',sans-serif] font-bold text-lg text-[#1B1535] mb-2">
                    Career Readiness
                  </h3>
                  <p className="text-xs sm:text-sm text-[#3B3558] leading-relaxed mb-4">
                    Documented 6-dimensional evaluation model with explicit weights across technical skills, practical projects, experience, and interview readiness.
                  </p>
                </div>
                <a
                  href="#readiness-section"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5B3FD9] group-hover:text-[#4A31B8] pt-4 border-t border-[#E7E3F5]"
                >
                  <span>Audit Readiness</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </a>
              </div>

              {/* Tool 8: Opportunity Intelligence */}
              <div className="p-6 rounded-2xl bg-white border border-[#E7E3F5] hover:border-[#5B3FD9] hover:shadow-lg transition-all flex flex-col justify-between group">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-purple-50 text-[#5B3FD9] flex items-center justify-center mb-5 group-hover:bg-[#5B3FD9] group-hover:text-white transition-colors">
                    <Briefcase className="w-6 h-6" />
                  </div>
                  <h3 className="font-['Satoshi',sans-serif] font-bold text-lg text-[#1B1535] mb-2">
                    Opportunity Intelligence
                  </h3>
                  <p className="text-xs sm:text-sm text-[#3B3558] leading-relaxed mb-4">
                    Grounded market intelligence matching verified capabilities to live job descriptions and surfacing preparation checklists for upcoming interviews.
                  </p>
                </div>
                <Link
                  href="/jobs"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5B3FD9] group-hover:text-[#4A31B8] pt-4 border-t border-[#E7E3F5]"
                >
                  <span>Explore Matched Roles</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════════════
            SECTION 04 — PERSONALIZED CAREER PATH (CORE SHOWCASE)
        ══════════════════════════════════════════════════════════════════════ */}
        <section id="path-section" className="py-24 bg-white border-b border-[#E7E3F5]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#5B3FD9]">
                  04 — Personalized Career Path
                </span>
                <h2 className="font-['Satoshi',sans-serif] font-bold text-3xl sm:text-4xl text-[#1B1535] mt-2 tracking-tight">
                  A Career Path Built Around You.
                </h2>
                <p className="text-sm sm:text-base text-[#3B3558] mt-3 max-w-xl">
                  Your goals, current skills and learning progress determine what comes next. Calibrate effort dynamically.
                </p>
              </div>

              {/* Dynamic Weekly Hours Selector */}
              <div className="mt-6 lg:mt-0 p-4 rounded-xl bg-[#FAF8FF] border border-[#E7E3F5] flex flex-col sm:flex-row items-center gap-4">
                <div className="text-xs font-medium text-[#1B1535] whitespace-nowrap">
                  Commitment: <span className="font-bold text-[#5B3FD9]">{weeklyHours} Hours / Week</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white p-1 rounded-lg border border-[#E7E3F5]">
                  {[8, 12, 16, 20].map((h) => (
                    <button
                      key={h}
                      onClick={() => setWeeklyHours(h)}
                      className={`px-3 py-1 rounded text-xs font-mono font-semibold transition-all ${
                        weeklyHours === h
                          ? "bg-[#5B3FD9] text-white"
                          : "text-[#6B6585] hover:text-[#1B1535] hover:bg-[#FAF8FF]"
                      }`}
                    >
                      {h}h
                    </button>
                  ))}
                </div>
                <div className="text-xs text-[#6B6585] font-mono whitespace-nowrap">
                  Est. Completion: <span className="font-bold text-emerald-600">{dynamicWeeks} Weeks</span>
                </div>
              </div>
            </div>

            {/* Stages Showcase (4 Accordion Stages) */}
            <div className="space-y-4">
              {careerPath.stages.map((stage) => {
                const isOpen = activeStageAccordion === stage.id;
                const isCompleted = stage.status === "completed";
                const isInProgress = stage.status === "in_progress";

                return (
                  <div
                    key={stage.id}
                    className={`rounded-2xl border transition-all ${
                      isOpen
                        ? "bg-[#FAF8FF] border-[#5B3FD9]/40 shadow-sm"
                        : "bg-white border-[#E7E3F5] hover:border-[#5B3FD9]/30"
                    }`}
                  >
                    {/* Stage Header */}
                    <button
                      onClick={() => setActiveStageAccordion(isOpen ? "" : stage.id)}
                      className="w-full p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center font-mono font-bold text-sm ${
                            isCompleted
                              ? "bg-emerald-100 text-emerald-700"
                              : isInProgress
                              ? "bg-[#5B3FD9] text-white"
                              : "bg-[#E7E3F5] text-[#6B6585]"
                          }`}
                        >
                          {isCompleted ? <Check className="w-5 h-5" /> : stage.stage_number}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-['Satoshi',sans-serif] font-bold text-lg text-[#1B1535]">
                              {stage.title}
                            </span>
                            <span
                              className={`text-[11px] font-mono px-2 py-0.5 rounded font-medium ${
                                isCompleted
                                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                  : isInProgress
                                  ? "bg-purple-50 text-[#5B3FD9] border border-[#5B3FD9]/20 font-bold"
                                  : "bg-gray-100 text-gray-500"
                              }`}
                            >
                              {isCompleted ? "COMPLETED" : isInProgress ? "ACTIVE STAGE" : "LOCKED"}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-[#6B6585] mt-0.5 max-w-2xl">{stage.purpose}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <span className="hidden sm:inline-block font-mono text-xs text-[#6B6585]">
                          {stage.estimated_effort_hours}h effort • ~{Math.ceil(stage.estimated_effort_hours / Math.max(4, weeklyHours))} wks
                        </span>
                        {isOpen ? (
                          <ChevronUp className="w-5 h-5 text-[#5B3FD9]" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-[#6B6585]" />
                        )}
                      </div>
                    </button>

                    {/* Stage Expanded Details */}
                    {isOpen && (
                      <div className="px-6 pb-6 pt-2 border-t border-[#E7E3F5]/80 grid grid-cols-1 lg:grid-cols-12 gap-8">
                        {/* Milestones List */}
                        <div className="lg:col-span-7 space-y-3">
                          <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#5B3FD9] mb-3">
                            Stage Milestones ({stage.milestones.length})
                          </div>
                          {stage.milestones.map((m) => (
                            <div
                              key={m.id}
                              className="p-4 rounded-xl bg-white border border-[#E7E3F5] flex items-start justify-between gap-3"
                            >
                              <div className="flex items-start gap-3">
                                <div
                                  className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center text-xs ${
                                    m.status === "completed"
                                      ? "bg-emerald-500 text-white"
                                      : m.status === "in_progress"
                                      ? "border-2 border-[#5B3FD9] text-[#5B3FD9]"
                                      : "border border-gray-300 text-gray-300"
                                  }`}
                                >
                                  {m.status === "completed" ? <Check className="w-3.5 h-3.5" /> : null}
                                </div>
                                <div>
                                  <div className="font-['Satoshi',sans-serif] font-bold text-sm text-[#1B1535]">
                                    {m.title}
                                  </div>
                                  <div className="text-xs text-[#3B3558] mt-0.5">{m.description}</div>
                                  <div className="flex items-center gap-2 mt-2">
                                    {m.skills.map((s) => (
                                      <span
                                        key={s}
                                        className="font-mono text-[10px] bg-[#FAF8FF] border border-[#E7E3F5] text-[#5B3FD9] px-1.5 py-0.5 rounded"
                                      >
                                        {s}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              </div>
                              <span className="font-mono text-xs text-[#6B6585] whitespace-nowrap">
                                {m.estimated_hours}h
                              </span>
                            </div>
                          ))}
                        </div>

                        {/* Practical Capstone Lab Project */}
                        <div className="lg:col-span-5 p-5 rounded-xl bg-white border border-[#E7E3F5] flex flex-col justify-between">
                          <div>
                            <div className="flex items-center justify-between text-xs font-mono uppercase text-[#5B3FD9] font-bold mb-2">
                              <span>Practical Capstone Lab</span>
                              <span className="text-emerald-600">Verification Requirement</span>
                            </div>
                            <h4 className="font-['Satoshi',sans-serif] font-bold text-base text-[#1B1535] mb-1.5">
                              {stage.capstone_project.title}
                            </h4>
                            <p className="text-xs text-[#3B3558] leading-relaxed mb-4">
                              {stage.capstone_project.description}
                            </p>
                            <div className="p-3 rounded-lg bg-[#FAF8FF] border border-[#E7E3F5] text-xs text-[#3B3558] mb-4">
                              <span className="font-semibold text-[#1B1535]">Deliverable: </span>
                              {stage.capstone_project.deliverable}
                            </div>
                          </div>

                          <div className="pt-3 border-t border-[#E7E3F5] flex items-center justify-between">
                            <div className="flex flex-wrap gap-1">
                              {stage.capstone_project.tech_stack.map((t) => (
                                <span
                                  key={t}
                                  className="font-mono text-[10px] bg-purple-50 text-[#5B3FD9] px-2 py-0.5 rounded"
                                >
                                  {t}
                                </span>
                              ))}
                            </div>
                            <Link
                              href="/career/missions"
                              className="text-xs font-bold text-[#5B3FD9] hover:underline whitespace-nowrap ml-2"
                            >
                              Start Capstone Lab →
                            </Link>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Path Actions Footer */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 p-6 rounded-2xl bg-[#FAF8FF] border border-[#E7E3F5]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#5B3FD9]/15 text-[#5B3FD9] flex items-center justify-center">
                  <RefreshCw className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-['Satoshi',sans-serif] font-bold text-sm text-[#1B1535]">
                    Continuous Path Adaptation
                  </div>
                  <div className="text-xs text-[#6B6585]">
                    Your path updates whenever missions are submitted or skills verified — preserving 100% of completed work.
                  </div>
                </div>
              </div>
              <Link
                href="/career/roadmap"
                className="px-6 py-3 rounded-xl bg-[#5B3FD9] text-white font-semibold text-xs sm:text-sm hover:bg-[#4A31B8] transition-all whitespace-nowrap shadow-sm"
              >
                Open Full Roadmap Workspace
              </Link>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════════════
            SECTION 05 — SKILL GAP INTELLIGENCE
        ══════════════════════════════════════════════════════════════════════ */}
        <section id="skill-gap-section" className="py-24 bg-[#FAF8FF] border-b border-[#E7E3F5]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#5B3FD9]">
                05 — Competency Matrix
              </span>
              <h2 className="font-['Satoshi',sans-serif] font-bold text-3xl sm:text-4xl text-[#1B1535] mt-2 tracking-tight">
                Know What Stands Between You and Your Goal.
              </h2>
              <p className="text-sm sm:text-base text-[#3B3558] mt-3 leading-relaxed">
                Objective comparison between your verified competencies and target role demands. We distinguish self-declared claims from tamper-evident proof.
              </p>
            </div>

            {/* Skill Matrix Table */}
            <div className="rounded-2xl bg-white border border-[#E7E3F5] overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-[#FAF8FF] border-b border-[#E7E3F5] font-mono text-[11px] text-[#6B6585] uppercase tracking-wider">
                    <tr>
                      <th className="py-3.5 px-6 font-semibold">Competency / Skill</th>
                      <th className="py-3.5 px-6 font-semibold">Target Requirement</th>
                      <th className="py-3.5 px-6 font-semibold">Verification Tier</th>
                      <th className="py-3.5 px-6 font-semibold">Priority</th>
                      <th className="py-3.5 px-6 font-semibold">Recommended Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E7E3F5]">
                    {DEFAULT_SKILL_GAP_MATRIX.map((item, idx) => (
                      <tr key={idx} className="hover:bg-[#FAF8FF]/60 transition-colors">
                        <td className="py-4 px-6 font-semibold text-[#1B1535]">
                          {item.skill}
                        </td>
                        <td className="py-4 px-6 text-[#6B6585] text-xs">
                          {item.required_for}
                        </td>
                        <td className="py-4 px-6">
                          {item.verification_status === "evidence_verified" ? (
                            <span className="inline-flex items-center gap-1 font-mono text-[11px] bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full border border-emerald-200 font-medium">
                              <ShieldCheck className="w-3.5 h-3.5" /> Evidence Verified
                            </span>
                          ) : item.verification_status === "resume_extracted" ? (
                            <span className="inline-flex items-center gap-1 font-mono text-[11px] bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full border border-blue-200 font-medium">
                              <FileCheckIcon className="w-3.5 h-3.5" /> Resume Extracted
                            </span>
                          ) : item.verification_status === "assessment_completed" ? (
                            <span className="inline-flex items-center gap-1 font-mono text-[11px] bg-purple-50 text-[#5B3FD9] px-2.5 py-1 rounded-full border border-[#5B3FD9]/20 font-medium">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Assessment Validated
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 font-mono text-[11px] bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full font-medium">
                              <AlertCircle className="w-3.5 h-3.5 text-amber-500" /> Unverified Gap
                            </span>
                          )}
                        </td>
                        <td className="py-4 px-6">
                          <span
                            className={`font-mono text-xs px-2 py-0.5 rounded font-semibold ${
                              item.priority === "Critical"
                                ? "bg-red-50 text-red-700 border border-red-200"
                                : item.priority === "High"
                                ? "bg-amber-50 text-amber-700 border border-amber-200"
                                : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            }`}
                          >
                            {item.priority}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-xs text-[#3B3558]">
                          {item.recommended_action}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════════════
            SECTION 06 — CAREER TWIN
        ══════════════════════════════════════════════════════════════════════ */}
        <section id="twin-section" className="py-24 bg-white border-b border-[#E7E3F5]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#5B3FD9]">
                  06 — Living Profile Model
                </span>
                <h2 className="font-['Satoshi',sans-serif] font-bold text-3xl sm:text-4xl text-[#1B1535] mt-2 tracking-tight">
                  Your Professional Identity, Continuously Evolving.
                </h2>
                <p className="text-sm sm:text-base text-[#3B3558] mt-4 leading-relaxed mb-6">
                  The Career Twin is a structured, real-time snapshot of your skills, credentials, projects, and career preferences. It updates automatically as you complete missions and add verifiable evidence.
                </p>

                <div className="space-y-3.5 mb-8">
                  <div className="flex items-start gap-3">
                    <div className="mt-1 w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <div className="font-semibold text-sm text-[#1B1535]">Multi-Target Role Support</div>
                      <div className="text-xs text-[#6B6585]">Track readiness for primary and secondary career directions without data collisions.</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="mt-1 w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <div className="font-semibold text-sm text-[#1B1535]">Bottleneck Diagnostics</div>
                      <div className="text-xs text-[#6B6585]">Isolates whether your primary blocker is project evidence, skill depth, or interview articulation.</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="mt-1 w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <div className="font-semibold text-sm text-[#1B1535]">Strict Provenance & Ownership</div>
                      <div className="text-xs text-[#6B6585]">Zero hallucinated experience or ungrounded qualifications. You retain total editing control.</div>
                    </div>
                  </div>
                </div>

                <Link
                  href="/career/twin"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#5B3FD9] text-white font-semibold text-sm hover:bg-[#4A31B8] transition-all shadow-sm"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Launch Career Twin Workspace</span>
                </Link>
              </div>

              {/* Right Twin Snapshot Preview Card */}
              <div className="lg:col-span-6 p-6 sm:p-8 rounded-2xl bg-[#FAF8FF] border border-[#E7E3F5] shadow-sm">
                <div className="flex items-center justify-between pb-4 border-b border-[#E7E3F5] mb-6">
                  <div>
                    <div className="text-xs font-mono uppercase text-[#6B6585]">CAREER TWIN SNAPSHOT</div>
                    <div className="font-['Satoshi',sans-serif] font-bold text-lg text-[#1B1535]">
                      {candidateDisplayName} • Twin v3.2
                    </div>
                  </div>
                  <span className="font-mono text-xs bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-1 rounded-md font-semibold">
                    SYNCED
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-white border border-[#E7E3F5]">
                    <div className="text-xs font-semibold text-[#6B6585] mb-1">HIGHEST-LEVERAGE ACTION</div>
                    <div className="font-['Satoshi',sans-serif] font-bold text-sm text-[#1B1535]">
                      Deploy vLLM batching microservice with GPU benchmarks
                    </div>
                    <div className="text-xs text-[#3B3558] mt-1">
                      Expected Impact: <span className="font-mono font-bold text-emerald-600">+12 Readiness Points</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-white border border-[#E7E3F5]">
                    <div className="text-xs font-semibold text-[#6B6585] mb-1">DETECTED BOTTLENECK</div>
                    <div className="font-['Satoshi',sans-serif] font-bold text-sm text-amber-700">
                      Practical Project Evidence in Vector Retrieval
                    </div>
                    <div className="text-xs text-[#3B3558] mt-1">
                      3 required competencies currently lack public repository proof.
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-white border border-[#E7E3F5]">
                    <div className="text-xs font-semibold text-[#6B6585] mb-1">ACTIVE TARGET ROLE ALIGNMENT</div>
                    <div className="flex items-center justify-between mt-1">
                      <span className="font-['Satoshi',sans-serif] font-bold text-sm text-[#1B1535]">
                        AI Systems Engineer
                      </span>
                      <span className="font-mono text-sm font-bold text-[#5B3FD9]">64.5% Readiness</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════════════
            SECTION 07 — PROOF OF SKILL PASSPORT
        ══════════════════════════════════════════════════════════════════════ */}
        <section id="passport-section" className="py-24 bg-[#FAF8FF] border-b border-[#E7E3F5]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#5B3FD9]">
                  07 — Verifiable Proof Portfolio
                </span>
                <h2 className="font-['Satoshi',sans-serif] font-bold text-3xl sm:text-4xl text-[#1B1535] mt-2 tracking-tight">
                  Let Your Skills Speak With Evidence.
                </h2>
                <p className="text-sm sm:text-base text-[#3B3558] mt-3 max-w-xl">
                  Replace unsubstantiated resume bullets with tamper-evident proof records — code repositories, staging URLs, and challenge validations.
                </p>
              </div>

              {/* Share Controls Pill */}
              <div className="mt-6 lg:mt-0 p-3.5 rounded-xl bg-white border border-[#E7E3F5] flex items-center gap-3 shadow-sm">
                <button
                  onClick={() => setIsPassportPublic(!isPassportPublic)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all ${
                    isPassportPublic
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      : "bg-gray-100 text-gray-600 border border-gray-200"
                  }`}
                >
                  {isPassportPublic ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                  <span>{isPassportPublic ? "PUBLIC SHARING ON" : "PRIVATE"}</span>
                </button>

                <button
                  onClick={handleCopyLink}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#5B3FD9] text-white text-xs font-semibold hover:bg-[#4A31B8] transition-all"
                >
                  {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedLink ? "Link Copied!" : "Copy Public Link"}</span>
                </button>
              </div>
            </div>

            {/* Evidence Items Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-white border border-[#E7E3F5] shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs text-[#6B6585] mb-3">
                    <span className="font-mono text-[11px] bg-purple-50 text-[#5B3FD9] px-2 py-0.5 rounded font-semibold">
                      CODE REPOSITORY
                    </span>
                    <span className="text-emerald-600 font-medium">Verified</span>
                  </div>
                  <h4 className="font-['Satoshi',sans-serif] font-bold text-base text-[#1B1535] mb-2">
                    FastAPI Async Streaming RAG Gateway
                  </h4>
                  <p className="text-xs text-[#3B3558] leading-relaxed mb-4">
                    Production ASGI microservice supporting chunked streaming responses, Redis semantic caching, and connection pooling.
                  </p>
                </div>
                <div className="pt-4 border-t border-[#E7E3F5] flex items-center justify-between text-xs">
                  <span className="font-mono text-[#6B6585]">github.com/chen/rag-gateway</span>
                  <ExternalLink className="w-4 h-4 text-[#5B3FD9]" />
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-[#E7E3F5] shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs text-[#6B6585] mb-3">
                    <span className="font-mono text-[11px] bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded font-semibold">
                      LIVE DEPLOYMENT
                    </span>
                    <span className="text-emerald-600 font-medium">Verified</span>
                  </div>
                  <h4 className="font-['Satoshi',sans-serif] font-bold text-base text-[#1B1535] mb-2">
                    pgvector Semantic Search Cluster
                  </h4>
                  <p className="text-xs text-[#3B3558] leading-relaxed mb-4">
                    Live hosted microservice demonstrating sub-30ms approximate nearest neighbor query latency on 250,000 document vectors.
                  </p>
                </div>
                <div className="pt-4 border-t border-[#E7E3F5] flex items-center justify-between text-xs">
                  <span className="font-mono text-[#6B6585]">rag-demo.hirevix.app</span>
                  <ExternalLink className="w-4 h-4 text-[#5B3FD9]" />
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-[#E7E3F5] shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs text-[#6B6585] mb-3">
                    <span className="font-mono text-[11px] bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded font-semibold">
                      ASSESSMENT EVIDENCE
                    </span>
                    <span className="text-emerald-600 font-medium">Verified</span>
                  </div>
                  <h4 className="font-['Satoshi',sans-serif] font-bold text-base text-[#1B1535] mb-2">
                    Docker Multi-Stage Build & Security Audit
                  </h4>
                  <p className="text-xs text-[#3B3558] leading-relaxed mb-4">
                    Automated challenge submission verifying rootless containerization, CVE scanning, and minimal image footprint.
                  </p>
                </div>
                <div className="pt-4 border-t border-[#E7E3F5] flex items-center justify-between text-xs">
                  <span className="font-mono text-[#6B6585]">Score: 94 / 100 • Hirevix Eval</span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════════════
            SECTION 08 — ADAPTIVE CAREER MISSIONS
        ══════════════════════════════════════════════════════════════════════ */}
        <section id="missions-section" className="py-24 bg-white border-b border-[#E7E3F5]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#5B3FD9]">
                08 — Actionable Development
              </span>
              <h2 className="font-['Satoshi',sans-serif] font-bold text-3xl sm:text-4xl text-[#1B1535] mt-2 tracking-tight">
                Turn Career Goals Into Real Progress.
              </h2>
              <p className="text-sm sm:text-base text-[#3B3558] mt-3 leading-relaxed">
                Adaptive missions are practical development challenges derived from your exact skill bottlenecks. Completion requires tangible evidence submission to auto-verify competencies.
              </p>
            </div>

            {/* 3 Active Missions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-[#FAF8FF] border border-[#E7E3F5] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs mb-3">
                    <span className="font-mono text-[11px] bg-red-50 text-red-700 px-2.5 py-0.5 rounded font-bold">
                      CRITICAL PRIORITY
                    </span>
                    <span className="text-[#6B6585] font-mono">4.0 Hours</span>
                  </div>
                  <h4 className="font-['Satoshi',sans-serif] font-bold text-base text-[#1B1535] mb-2">
                    Build a Partitioned pgvector Search Lab
                  </h4>
                  <p className="text-xs text-[#3B3558] leading-relaxed mb-4">
                    Create a PostgreSQL table with 10,000 vectors using HNSW indexing and compare latency against flat cosine scans.
                  </p>
                  <div className="p-3 rounded-lg bg-white border border-[#E7E3F5] text-[11px] text-[#3B3558] mb-4">
                    <span className="font-semibold text-[#1B1535]">Criteria: </span>
                    Submit GitHub repo containing SQL schema, Python test harness, and benchmark report.
                  </div>
                </div>
                <Link
                  href="/career/missions"
                  className="w-full py-2.5 rounded-xl bg-[#5B3FD9] text-white font-semibold text-xs text-center hover:bg-[#4A31B8] transition-all"
                >
                  Start Mission →
                </Link>
              </div>

              <div className="p-6 rounded-2xl bg-[#FAF8FF] border border-[#E7E3F5] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs mb-3">
                    <span className="font-mono text-[11px] bg-amber-50 text-amber-700 px-2.5 py-0.5 rounded font-bold">
                      HIGH PRIORITY
                    </span>
                    <span className="text-[#6B6585] font-mono">3.5 Hours</span>
                  </div>
                  <h4 className="font-['Satoshi',sans-serif] font-bold text-base text-[#1B1535] mb-2">
                    Deploy Redis Semantic Cache Gateway
                  </h4>
                  <p className="text-xs text-[#3B3558] leading-relaxed mb-4">
                    Build a reverse proxy that queries Redis vector cache before dispatching expensive LLM completions.
                  </p>
                  <div className="p-3 rounded-lg bg-white border border-[#E7E3F5] text-[11px] text-[#3B3558] mb-4">
                    <span className="font-semibold text-[#1B1535]">Criteria: </span>
                    Provide test script verifying sub-25ms response time on identical semantic queries.
                  </div>
                </div>
                <Link
                  href="/career/missions"
                  className="w-full py-2.5 rounded-xl bg-[#5B3FD9] text-white font-semibold text-xs text-center hover:bg-[#4A31B8] transition-all"
                >
                  Start Mission →
                </Link>
              </div>

              <div className="p-6 rounded-2xl bg-[#FAF8FF] border border-[#E7E3F5] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs mb-3">
                    <span className="font-mono text-[11px] bg-purple-50 text-[#5B3FD9] px-2.5 py-0.5 rounded font-bold">
                      INTERVIEW READINESS
                    </span>
                    <span className="text-[#6B6585] font-mono">2.0 Hours</span>
                  </div>
                  <h4 className="font-['Satoshi',sans-serif] font-bold text-base text-[#1B1535] mb-2">
                    Simulate Distributed AI System Design
                  </h4>
                  <p className="text-xs text-[#3B3558] leading-relaxed mb-4">
                    Complete 45-minute interactive AI simulation addressing KV-cache sizing and GPU memory bottlenecking.
                  </p>
                  <div className="p-3 rounded-lg bg-white border border-[#E7E3F5] text-[11px] text-[#3B3558] mb-4">
                    <span className="font-semibold text-[#1B1535]">Criteria: </span>
                    Earn &gt;75% across technical depth, architectural structure, and communication.
                  </div>
                </div>
                <Link
                  href="/interview"
                  className="w-full py-2.5 rounded-xl bg-[#5B3FD9] text-white font-semibold text-xs text-center hover:bg-[#4A31B8] transition-all"
                >
                  Launch Simulation →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════════════
            SECTION 09 — CAREER READINESS INTELLIGENCE
        ══════════════════════════════════════════════════════════════════════ */}
        <section id="readiness-section" className="py-24 bg-[#FAF8FF] border-b border-[#E7E3F5]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#5B3FD9]">
                09 — Transparent Evaluation
              </span>
              <h2 className="font-['Satoshi',sans-serif] font-bold text-3xl sm:text-4xl text-[#1B1535] mt-2 tracking-tight">
                Measure Your Progress Toward Your Next Role.
              </h2>
              <p className="text-sm sm:text-base text-[#3B3558] mt-3 leading-relaxed">
                A documented, explainable calculation model with zero arbitrary numbers. Every dimension has explicit weights grounded in your profile and verified proof.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: 6 Dimensional Breakdown Bars */}
              <div className="lg:col-span-7 rounded-2xl bg-white p-6 sm:p-8 border border-[#E7E3F5] shadow-sm">
                <div className="flex items-center justify-between pb-4 border-b border-[#E7E3F5] mb-6">
                  <div className="font-['Satoshi',sans-serif] font-bold text-base text-[#1B1535]">
                    6-Dimensional Evaluation Weights
                  </div>
                  <span className="font-mono text-xs text-[#6B6585]">
                    Sum of Weights = 1.0 (100%)
                  </span>
                </div>

                <div className="space-y-6">
                  {DEFAULT_READINESS_BREAKDOWN.dimensions.map((dim) => (
                    <div key={dim.id}>
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <span className="font-semibold text-[#1B1535]">
                          {dim.label} <span className="font-mono text-[#6B6585]">({Math.round(dim.weight * 100)}% Weight)</span>
                        </span>
                        <span className="font-mono font-bold text-[#5B3FD9]">
                          {dim.score}% → +{dim.contribution} pts
                        </span>
                      </div>
                      <div className="w-full bg-[#FAF8FF] border border-[#E7E3F5] h-2.5 rounded-full overflow-hidden">
                        <div
                          className="bg-[#5B3FD9] h-full rounded-full transition-all duration-500"
                          style={{ width: `${dim.score}%` }}
                        ></div>
                      </div>
                      <p className="text-[11px] text-[#6B6585] mt-1">{dim.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Composite Score & Action Recommendations */}
              <div className="lg:col-span-5 space-y-6">
                <div className="p-6 rounded-2xl bg-white border border-[#E7E3F5] shadow-sm">
                  <div className="text-xs font-mono uppercase text-[#6B6585] mb-1">COMPOSITE READINESS SCORE</div>
                  <div className="flex items-baseline gap-3">
                    <span className="font-['Satoshi',sans-serif] font-bold text-5xl text-[#1B1535]">
                      {DEFAULT_READINESS_BREAKDOWN.overall_readiness_score}
                    </span>
                    <span className="text-sm font-semibold text-[#6B6585]">/ 100 Readiness Points</span>
                  </div>
                  <div className="mt-4 p-3 rounded-xl bg-purple-50/70 border border-[#5B3FD9]/20 text-xs text-[#3B3558]">
                    <div className="font-bold text-[#5B3FD9] mb-1">Confidence Indicator:</div>
                    {DEFAULT_READINESS_BREAKDOWN.confidence_level}
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-white border border-[#E7E3F5] shadow-sm">
                  <div className="font-['Satoshi',sans-serif] font-bold text-sm text-[#1B1535] mb-4">
                    Targeted Actions to Move Score Forward
                  </div>
                  <div className="space-y-3">
                    {DEFAULT_READINESS_BREAKDOWN.action_recommendations.map((rec, i) => (
                      <div key={i} className="p-3 rounded-xl bg-[#FAF8FF] border border-[#E7E3F5] text-xs">
                        <div className="flex items-center justify-between font-bold text-[#1B1535] mb-1">
                          <span>{rec.dimension}</span>
                          <span className="font-mono text-emerald-600">{rec.impact}</span>
                        </div>
                        <div className="text-[#3B3558]">{rec.action}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════════════
            SECTION 10 — OPPORTUNITY INTELLIGENCE
        ══════════════════════════════════════════════════════════════════════ */}
        <section id="opportunity-section" className="py-24 bg-white border-b border-[#E7E3F5]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#5B3FD9]">
                10 — Opportunity Alignment
              </span>
              <h2 className="font-['Satoshi',sans-serif] font-bold text-3xl sm:text-4xl text-[#1B1535] mt-2 tracking-tight">
                Connect Your Development to Real Opportunities.
              </h2>
              <p className="text-sm sm:text-base text-[#3B3558] mt-3 leading-relaxed">
                Grounded role alignment connecting your verified progress to target career opportunities, with explicit gap checklists for technical interviews.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-[#FAF8FF] border border-[#E7E3F5] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs mb-3">
                    <span className="font-mono text-[11px] bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded font-bold">
                      78% FIT OVERLAP
                    </span>
                    <span className="text-[#6B6585]">Bengaluru / Hybrid</span>
                  </div>
                  <h4 className="font-['Satoshi',sans-serif] font-bold text-base text-[#1B1535] mb-1">
                    AI Systems Engineer (Inference)
                  </h4>
                  <div className="text-xs text-[#6B6585] mb-3">Top Enterprise Tech Co. • ₹32L – ₹40L CTC</div>
                  <div className="text-xs text-[#3B3558] space-y-1.5 mb-4">
                    <div className="flex items-center gap-1.5 text-emerald-700">
                      <Check className="w-3.5 h-3.5" /> Python, FastAPI, Docker overlap verified
                    </div>
                    <div className="flex items-center gap-1.5 text-amber-700">
                      <Clock className="w-3.5 h-3.5" /> vLLM & pgvector remaining prerequisites
                    </div>
                  </div>
                </div>
                <Link
                  href="/jobs"
                  className="w-full py-2.5 rounded-xl bg-white border border-[#E7E3F5] hover:border-[#5B3FD9] text-xs font-semibold text-[#1B1535] text-center transition-all"
                >
                  View Role Intelligence →
                </Link>
              </div>

              <div className="p-6 rounded-2xl bg-[#FAF8FF] border border-[#E7E3F5] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs mb-3">
                    <span className="font-mono text-[11px] bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded font-bold">
                      85% FIT OVERLAP
                    </span>
                    <span className="text-[#6B6585]">Hyderabad / Remote</span>
                  </div>
                  <h4 className="font-['Satoshi',sans-serif] font-bold text-base text-[#1B1535] mb-1">
                    Backend Infrastructure Engineer
                  </h4>
                  <div className="text-xs text-[#6B6585] mb-3">High-Growth Fintech • ₹26L – ₹34L CTC</div>
                  <div className="text-xs text-[#3B3558] space-y-1.5 mb-4">
                    <div className="flex items-center gap-1.5 text-emerald-700">
                      <Check className="w-3.5 h-3.5" /> PostgreSQL, Redis, Docker overlap verified
                    </div>
                    <div className="flex items-center gap-1.5 text-amber-700">
                      <Clock className="w-3.5 h-3.5" /> Distributed Kafka pipelines in progress
                    </div>
                  </div>
                </div>
                <Link
                  href="/jobs"
                  className="w-full py-2.5 rounded-xl bg-white border border-[#E7E3F5] hover:border-[#5B3FD9] text-xs font-semibold text-[#1B1535] text-center transition-all"
                >
                  View Role Intelligence →
                </Link>
              </div>

              <div className="p-6 rounded-2xl bg-[#FAF8FF] border border-[#E7E3F5] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs mb-3">
                    <span className="font-mono text-[11px] bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded font-bold">
                      72% FIT OVERLAP
                    </span>
                    <span className="text-[#6B6585]">Remote (India/US)</span>
                  </div>
                  <h4 className="font-['Satoshi',sans-serif] font-bold text-base text-[#1B1535] mb-1">
                    MLOps & Pipeline Engineer
                  </h4>
                  <div className="text-xs text-[#6B6585] mb-3">AI Platform Co. • ₹24L – ₹35L CTC</div>
                  <div className="text-xs text-[#3B3558] space-y-1.5 mb-4">
                    <div className="flex items-center gap-1.5 text-emerald-700">
                      <Check className="w-3.5 h-3.5" /> Python, PyTorch, Docker verified
                    </div>
                    <div className="flex items-center gap-1.5 text-amber-700">
                      <Clock className="w-3.5 h-3.5" /> Kubernetes cluster auto-scaling gap
                    </div>
                  </div>
                </div>
                <Link
                  href="/jobs"
                  className="w-full py-2.5 rounded-xl bg-white border border-[#E7E3F5] hover:border-[#5B3FD9] text-xs font-semibold text-[#1B1535] text-center transition-all"
                >
                  View Role Intelligence →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════════════
            SECTION 11 — CAREER DEVELOPMENT WORKFLOW
        ══════════════════════════════════════════════════════════════════════ */}
        <section className="py-24 bg-[#FAF8FF] border-b border-[#E7E3F5]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#5B3FD9]">
                11 — Continuous Lifecycle
              </span>
              <h2 className="font-['Satoshi',sans-serif] font-bold text-3xl sm:text-4xl text-[#1B1535] mt-2 tracking-tight">
                Your Journey From Potential to Progress.
              </h2>
              <p className="text-sm sm:text-base text-[#3B3558] mt-4 leading-relaxed">
                A continuous 7-step operating cycle designed to adapt alongside your ambitions and real evidence.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-4">
              {[
                { step: "01", title: "Discover", desc: "Explore multi-domain roles and benchmark market compensation." },
                { step: "02", title: "Assess", desc: "Extract current baseline competencies without cross-contamination." },
                { step: "03", title: "Plan", desc: "Generate a personalized 4-stage path calibrated to weekly hours." },
                { step: "04", title: "Learn", desc: "Execute focused learning modules targeting critical skill bottlenecks." },
                { step: "05", title: "Build", desc: "Author practical capstone labs and publish reproducible code repos." },
                { step: "06", title: "Validate", desc: "Attach tamper-evident proof to your Proof-of-Skill Passport." },
                { step: "07", title: "Progress", desc: "Demonstrate verified readiness to recruiters and hiring managers." }
              ].map((item, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-white border border-[#E7E3F5] flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-xs font-bold text-[#5B3FD9]">{item.step}</span>
                    <h3 className="font-['Satoshi',sans-serif] font-bold text-base text-[#1B1535] mt-2 mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#6B6585] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════════════
            SECTION 12 — FINAL CTA
        ══════════════════════════════════════════════════════════════════════ */}
        <section className="py-24 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="p-10 sm:p-16 rounded-3xl bg-gradient-to-br from-[#1B1535] via-[#2A1F52] to-[#1B1535] text-white text-center relative overflow-hidden shadow-2xl">
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>

              <div className="relative max-w-2xl mx-auto">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-purple-300">
                  12 — Get Started
                </span>
                <h2 className="font-['Satoshi',sans-serif] font-bold text-3xl sm:text-5xl text-white mt-3 mb-4 tracking-tight">
                  Your Future Career Starts With a Clear Direction.
                </h2>
                <p className="text-base sm:text-lg text-purple-100/90 leading-relaxed mb-8">
                  Discover your potential, build the right skills and move forward with a career path that evolves with you.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <a
                    href="#path-section"
                    className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white text-[#1B1535] font-semibold text-base hover:bg-purple-50 transition-all shadow-md focus:outline-none"
                  >
                    Build My Career Path
                  </a>
                  <a
                    href="#explorer-section"
                    className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white/10 text-white font-semibold text-base border border-white/20 hover:bg-white/20 transition-all focus:outline-none"
                  >
                    Explore Career Roles
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ── PRESERVED GLOBAL FOOTER ────────────────────────────────────────── */}
      <HirevixFooter />
    </div>
  );
}

// ── FileCheck Icon Helper ─────────────────────────────────────────────────────

function FileCheckIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
      <polyline points="14 2 14 8 20 8" />
      <path d="m9 15 2 2 4-4" />
    </svg>
  );
}

// ── Root Page Export with Suspense ───────────────────────────────────────────

export default function CareerPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FAF8FF] flex items-center justify-center font-mono text-xs text-[#6B6585]">
          Loading Career Intelligence Hub...
        </div>
      }
    >
      <CareerHubContent />
    </Suspense>
  );
}
