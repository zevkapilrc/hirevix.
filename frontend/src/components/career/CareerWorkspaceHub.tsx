"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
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
} from "lucide-react";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";
import { EXTRA_CAREER_ROLES } from "@/src/data/careerRolesExtra";

export type CareerTab = "explorer" | "roadmap" | "skill-gap" | "radar" | "growth-path";

export interface RoadmapMilestoneItem {
  id: string;
  text: string;
  details?: string;
  courseId?: string;
}

export interface CareerRoadmapStage {
  id: string;
  stageNumber: string;
  name: string;
  type: string;
  description: string;
  milestones: RoadmapMilestoneItem[];
  skillsInFocus: string[];
  capstoneProject: {
    title: string;
    description: string;
    deliverable: string;
  };
  learningCourse: {
    title: string;
    provider: string;
    url: string;
    duration: string;
  };
}

export interface CareerRoleItem {
  id: string;
  title: string;
  category: string;
  level: "Entry Level" | "Associate / Mid" | "Senior (IC-4 / L5)" | "Lead / Staff";
  salaryRange: string;
  usdSalaryRange: string;
  demandRating: string;
  description: string;
  responsibilities: string[];
  requiredTechnicalSkills: string[];
  requiredProfessionalSkills: string[];
  education: string;
  experience: string;
  progression: string[];
  relatedRoles: string[];
  learningPathId: string;
  learningPathTitle: string;
  learningPathUrl: string;
  roadmapStages: CareerRoadmapStage[];
}

export const CAREER_ROLES_CATALOG: CareerRoleItem[] = [
  {
    id: "ai-systems-engineer",
    title: "AI Systems Engineer",
    category: "AI & Machine Learning",
    level: "Senior (IC-4 / L5)",
    salaryRange: "₹28,00,000-₹42,00,000 CTC",
    usdSalaryRange: "$140,000: $180,000 USD",
    demandRating: "Very High • 9.4/10 Hiring Velocity",
    description:
      "Architect and scale high-throughput model inference infrastructure, asynchronous feature pipelines, and distributed vector retrieval engines that serve low-latency AI responses in production.",
    responsibilities: [
      "Deploy containerized LLMs and vision models using vLLM, Triton Inference Server, and TensorRT-LLM.",
      "Architect hybrid vector search and semantic retrieval pipelines using pgvector, Qdrant, and Redis.",
      "Optimize GPU memory utilization, KV-cache quantization (AWQ/GPTQ), and batch queuing to cut p99 inference latency under 45ms.",
      "Build real-time model evaluation, telemetry drift tracking, and automated guardrail inspection pipelines.",
      "Partner with product pods to integrate LLM agent workflows through structured OpenAPI schemas.",
    ],
    requiredTechnicalSkills: [
      "Python",
      "PyTorch",
      "FastAPI",
      "Docker",
      "Kubernetes",
      "AWS EKS",
      "Ray Core",
      "Distributed Tracing",
      "Vector Databases",
    ],
    requiredProfessionalSkills: [
      "Systems Architecture Communication",
      "Cross-Functional ML/Product Alignment",
      "Production Incident Post-Mortem Rigor",
    ],
    education: "B.Tech / M.S. in Computer Science, Artificial Intelligence, or Mathematics",
    experience: "3-6 Years of production engineering experience",
    progression: [
      "Junior ML / Software Engineer",
      "AI Systems Engineer (Mid-Level)",
      "Senior AI Systems Architect",
      "Staff / Principal AI Infrastructure Engineer",
    ],
    relatedRoles: ["ML Platform Engineer", "Data Infrastructure Engineer", "Backend Systems Engineer"],
    learningPathId: "ai-engineer",
    learningPathTitle: "AI Engineer Learning Curriculum",
    learningPathUrl: "/learning?path=ai-engineer",
    roadmapStages: [
      {
        id: "ai-stage-1",
        stageNumber: "01",
        name: "Computational & Language Foundations",
        type: "Foundations",
        description: "Core asynchronous programming, vector math, linear algebra, and data manipulation.",
        milestones: [
          { id: "ai-m-1-1", text: "Master async Python, generators, and type hinting with Pydantic v2." },
          { id: "ai-m-1-2", text: "Implement matrix transformations and gradient descent vectors from scratch in NumPy." },
          { id: "ai-m-1-3", text: "Containerize Python applications with multi-stage Dockerfiles under 180MB." },
        ],
        skillsInFocus: ["Python", "NumPy", "Docker", "AsyncIO"],
        capstoneProject: {
          title: "Micro-Engine for Tensor Operations",
          description: "Build an autograd engine with reverse-mode automatic differentiation.",
          deliverable: "GitHub Repository with 90%+ unit test coverage",
        },
        learningCourse: {
          title: "Python for AI Foundations & Linear Algebra",
          provider: "MIT OpenCourseWare & Official Docs",
          url: "/learning?path=python-fundamentals",
          duration: "25 Hours",
        },
      },
      {
        id: "ai-stage-2",
        stageNumber: "02",
        name: "API Microservices & Data Modeling",
        type: "Core Skills",
        description: "Building production REST and gRPC model endpoints backed by transactional storage.",
        milestones: [
          { id: "ai-m-2-1", text: "Develop streaming server-sent events (SSE) endpoints in FastAPI." },
          { id: "ai-m-2-2", text: "Configure PostgreSQL connection pooling and JSONB indexing for model telemetry." },
          { id: "ai-m-2-3", text: "Implement rate-limiting and token bucket middleware using Redis." },
        ],
        skillsInFocus: ["FastAPI", "PostgreSQL", "Redis", "REST APIs"],
        capstoneProject: {
          title: "High-Throughput Model Gateway",
          description: "API gateway handling concurrent prompt requests with streaming token responses.",
          deliverable: "Working Docker Compose service with load test metrics",
        },
        learningCourse: {
          title: "FastAPI Production Architecture",
          provider: "Official Documentation / SWAYAM",
          url: "/learning?path=ai-engineer",
          duration: "20 Hours",
        },
      },
      {
        id: "ai-stage-3",
        stageNumber: "03",
        name: "Vector Retrieval & RAG Pipelines",
        type: "Practical Projects",
        description: "Deploying enterprise vector databases and chunking strategies with high retrieval recall.",
        milestones: [
          { id: "ai-m-3-1", text: "Implement hybrid BM25 and dense vector search in Qdrant / pgvector." },
          { id: "ai-m-3-2", text: "Build document chunking with semantic boundaries and cross-encoder re-ranking." },
          { id: "ai-m-3-3", text: "Establish RAG evaluation pipelines measuring Faithfulness and Context Relevance (Ragas)." },
        ],
        skillsInFocus: ["pgvector", "RAG Architecture", "Qdrant", "Cross-Encoders"],
        capstoneProject: {
          title: "Technical Document QA Retrieval Engine",
          description: "End-to-end vector pipeline capable of indexing 10,000 PDF pages with sub-80ms recall.",
          deliverable: "Live web application with vector indexing benchmarks",
        },
        learningCourse: {
          title: "Vector Search & Embeddings in Practice",
          provider: "Fast.ai / Kaggle Learn",
          url: "/learning?path=ai-engineer",
          duration: "30 Hours",
        },
      },
      {
        id: "ai-stage-4",
        stageNumber: "04",
        name: "High-Throughput Model Serving & Inference",
        type: "Advanced Skills",
        description: "Optimizing GPU utilization, continuous batching, and KV-cache quantization.",
        milestones: [
          { id: "ai-m-4-1", text: "Deploy open-source LLMs on vLLM with PagedAttention and continuous batching." },
          { id: "ai-m-4-2", text: "Benchmark AWQ / GPTQ 4-bit quantization versus FP16 latency and perplexity." },
          { id: "ai-m-4-3", text: "Configure GPU worker autoscaling on Kubernetes with Prometheus metrics." },
        ],
        skillsInFocus: ["vLLM", "Triton Server", "Model Quantization", "GPU Scheduling"],
        capstoneProject: {
          title: "Multi-Model Inference Cluster",
          description: "Cluster configuration serving multiple quantized models with dynamic load distribution.",
          deliverable: "Helm charts and Grafana dashboard telemetry",
        },
        learningCourse: {
          title: "Production ML Systems & Serving",
          provider: "DeepLearning.AI / NPTEL",
          url: "/learning?path=ai-engineer",
          duration: "35 Hours",
        },
      },
      {
        id: "ai-stage-5",
        stageNumber: "05",
        name: "Distributed Training & System Design",
        type: "Portfolio Development",
        description: "Designing fault-tolerant AI platforms and defending distributed systems trade-offs.",
        milestones: [
          { id: "ai-m-5-1", text: "Run parameter-efficient fine-tuning (LoRA / QLoRA) on custom domain datasets." },
          { id: "ai-m-5-2", text: "Defend distributed caching, cache stampede prevention, and vector indexing trade-offs." },
          { id: "ai-m-5-3", text: "Publish architecture breakdown with benchmark diagrams to engineering portfolio." },
        ],
        skillsInFocus: ["LoRA / QLoRA", "Distributed Systems", "Technical Writing"],
        capstoneProject: {
          title: "Production AI Systems Architectural Case Study",
          description: "Comprehensive whitepaper and working codebase defending a real-time AI platform.",
          deliverable: "Live GitHub portfolio case study",
        },
        learningCourse: {
          title: "Distributed Systems Architecture",
          provider: "MIT 6.824 OpenCourseWare",
          url: "/learning?path=devops-engineer",
          duration: "40 Hours",
        },
      },
      {
        id: "ai-stage-6",
        stageNumber: "06",
        name: "Interview Sprints & Career Readiness",
        type: "Career Readiness",
        description: "Targeted technical interviews, system design defense, and offer calibration.",
        milestones: [
          { id: "ai-m-6-1", text: "Complete 3 simulated system design rounds in Interview Arena." },
          { id: "ai-m-6-2", text: "Align resume bullets to action-context-result format using Phase 04 ATS analyzer." },
          { id: "ai-m-6-3", text: "Submit 10 verified target applications tailored against verified job descriptions." },
        ],
        skillsInFocus: ["System Design Defense", "STAR Interviewing", "Offer Calibration"],
        capstoneProject: {
          title: "Verified Candidate Presentation Package",
          description: "Complete candidate portfolio, resume, and GitHub proofs aligned with senior hiring bars.",
          deliverable: "Ready for tier-1 tech referral loops",
        },
        learningCourse: {
          title: "Technical Interview Mastery",
          provider: "Hirevix. Interview Arena",
          url: "/interview",
          duration: "15 Hours",
        },
      },
    ],
  },
  {
    id: "backend-infra-engineer",
    title: "Backend Infrastructure Engineer",
    category: "Software Engineering",
    level: "Senior (IC-4 / L5)",
    salaryRange: "₹26,00,000-₹40,00,000 CTC",
    usdSalaryRange: "$135,000: $175,000 USD",
    demandRating: "High • 9.1/10 Hiring Velocity",
    description:
      "Build high-throughput transactional backbones, asynchronous message queues, and distributed database sharding layers that sustain millions of requests daily.",
    responsibilities: [
      "Architect low-latency Go microservices handling in excess of 15,000 transactions/sec.",
      "Tune PostgreSQL query plans (EXPLAIN ANALYZE, composite indexes, lock contention, isolation levels).",
      "Manage distributed message queues with Apache Kafka to guarantee idempotency and zero data loss.",
      "Implement Redis caching topologies with atomic distributed locking and automated lease renewals.",
      "Conduct blameless incident post-mortems and maintain 99.99% availability SLAs.",
    ],
    requiredTechnicalSkills: [
      "Go (Golang)",
      "PostgreSQL",
      "Apache Kafka",
      "Redis",
      "Docker",
      "Kubernetes",
      "gRPC",
      "Distributed Locking",
    ],
    requiredProfessionalSkills: [
      "Technical RFC Documentation",
      "Junior Engineer Mentorship",
      "On-Call Escalation Leadership",
    ],
    education: "B.Tech in Computer Science, Software Engineering, or equivalent experience",
    experience: "4-7 Years in backend systems development",
    progression: [
      "Associate Software Engineer",
      "Backend Engineer (SDE-2)",
      "Senior Backend Systems Engineer",
      "Staff / Principal Infrastructure Architect",
    ],
    relatedRoles: ["Distributed Systems Engineer", "Site Reliability Engineer", "Cloud Architect"],
    learningPathId: "devops-engineer",
    learningPathTitle: "DevOps & Cloud Platform Path",
    learningPathUrl: "/learning?path=devops-engineer",
    roadmapStages: [
      {
        id: "be-stage-1",
        stageNumber: "01",
        name: "Systems Programming & Go Concurrency",
        type: "Foundations",
        description: "Go routines, channels, memory allocation, and sync primitives.",
        milestones: [
          { id: "be-m-1-1", text: "Master Go memory pointers, escape analysis, and struct memory alignment." },
          { id: "be-m-1-2", text: "Implement worker pool concurrency patterns with context cancellation." },
          { id: "be-m-1-3", text: "Write race-detector verified unit tests with sub-millisecond execution times." },
        ],
        skillsInFocus: ["Go (Golang)", "Concurrency", "Memory Profiling"],
        capstoneProject: {
          title: "Concurrent Task Scheduler in Go",
          description: "Priority task queue with worker pools, context timeouts, and graceful shutdown.",
          deliverable: "Go module with benchmark tests and pprof profiles",
        },
        learningCourse: {
          title: "Go Systems Programming",
          provider: "Official Go Tour & Documentation",
          url: "/learning?path=python-fundamentals",
          duration: "25 Hours",
        },
      },
      {
        id: "be-stage-2",
        stageNumber: "02",
        name: "Relational Database Query Optimization",
        type: "Core Skills",
        description: "PostgreSQL internals, indexing trade-offs, and ACID transaction isolation.",
        milestones: [
          { id: "be-m-2-1", text: "Analyze EXPLAIN ANALYZE plans to eliminate sequential scans on 1M+ row tables." },
          { id: "be-m-2-2", text: "Configure PostgreSQL connection pooling (PgBouncer) under high concurrency." },
          { id: "be-m-2-3", text: "Resolve transaction deadlocks and table-level lock contention in production." },
        ],
        skillsInFocus: ["PostgreSQL", "Index Tuning", "ACID Safety", "PgBouncer"],
        capstoneProject: {
          title: "Automated Query Plan Regression Test Suite",
          description: "CLI tool that analyzes database migration scripts and flags unindexed foreign keys.",
          deliverable: "Open source CLI utility with sample datasets",
        },
        learningCourse: {
          title: "High Performance Relational Databases",
          provider: "SWAYAM / NPTEL",
          url: "/learning?path=data-analyst",
          duration: "25 Hours",
        },
      },
      {
        id: "be-stage-3",
        stageNumber: "03",
        name: "Asynchronous Messaging & Event Streams",
        type: "Practical Projects",
        description: "Apache Kafka topologies, consumer groups, partition keys, and idempotency.",
        milestones: [
          { id: "be-m-3-1", text: "Build event-driven consumer groups with idempotent offset commits." },
          { id: "be-m-3-2", text: "Design transactional outbox pattern to guarantee zero message loss." },
          { id: "be-m-3-3", text: "Configure dead letter queues (DLQ) with automated exponential backoff retries." },
        ],
        skillsInFocus: ["Apache Kafka", "Transactional Outbox", "Event-Driven Architecture"],
        capstoneProject: {
          title: "Distributed Payment Webhook Broker",
          description: "Resilient webhook dispatcher sustaining 10,000 events/sec with retry tracking.",
          deliverable: "Working distributed service with Kafka and Redis",
        },
        learningCourse: {
          title: "Event Streaming with Apache Kafka",
          provider: "Official Confluent Guides",
          url: "/learning?path=devops-engineer",
          duration: "30 Hours",
        },
      },
      {
        id: "be-stage-4",
        stageNumber: "04",
        name: "Distributed Caching & Consensus",
        type: "Advanced Skills",
        description: "Redis clustering, distributed lease locking, and cache stampede prevention.",
        milestones: [
          { id: "be-m-4-1", text: "Implement Redlock distributed locking with advisory lease renewals." },
          { id: "be-m-4-2", text: "Configure single-flight request coalescing to prevent cache stampedes." },
          { id: "be-m-4-3", text: "Study and implement Raft consensus leadership election simulation." },
        ],
        skillsInFocus: ["Redis", "Distributed Locks", "Raft Consensus", "Cache Strategies"],
        capstoneProject: {
          title: "Atomic Distributed Lease Manager",
          description: "Production-ready Go library providing distributed lock leasing with heartbeat renewals.",
          deliverable: "Published Go library with comprehensive test suite",
        },
        learningCourse: {
          title: "Distributed Systems (MIT 6.824)",
          provider: "MIT OpenCourseWare",
          url: "/learning?path=devops-engineer",
          duration: "40 Hours",
        },
      },
      {
        id: "be-stage-5",
        stageNumber: "05",
        name: "Container Orchestration & Observability",
        type: "Portfolio Development",
        description: "Deploying microservices on Kubernetes with OpenTelemetry tracing and metrics.",
        milestones: [
          { id: "be-m-5-1", text: "Write declarative Kubernetes manifests with health probes and resource limits." },
          { id: "be-m-5-2", text: "Instrument distributed traces across services using OpenTelemetry and Jaeger." },
          { id: "be-m-5-3", text: "Define Prometheus alerting rules based on p99 latency SLO thresholds." },
        ],
        skillsInFocus: ["Kubernetes", "OpenTelemetry", "Prometheus", "Grafana"],
        capstoneProject: {
          title: "Production Infrastructure Observability Suite",
          description: "Multi-service Kubernetes demo with distributed tracing and automated alert routing.",
          deliverable: "Kubernetes manifests and live observability dashboard",
        },
        learningCourse: {
          title: "Kubernetes for Developers",
          provider: "CNCF / Linux Foundation",
          url: "/learning?path=devops-engineer",
          duration: "30 Hours",
        },
      },
      {
        id: "be-stage-6",
        stageNumber: "06",
        name: "Senior Technical Interview Drills",
        type: "Career Readiness",
        description: "Defending system architecture trade-offs under pressure and calibrating senior IC leveling.",
        milestones: [
          { id: "be-m-6-1", text: "Complete 4 mock system design rounds on high-scale transactional topics." },
          { id: "be-m-6-2", text: "Prepare concrete STAR examples defending engineering trade-offs." },
          { id: "be-m-6-3", text: "Audit resume using Hirevix. 28-point engine to verify deterministic parser scoring." },
        ],
        skillsInFocus: ["System Architecture Defense", "STAR Method", "Leveling Calibration"],
        capstoneProject: {
          title: "Senior Engineering Candidate Dossier",
          description: "High-signal technical portfolio showcasing verified production metrics and receipts.",
          deliverable: "Complete candidate profile ready for recruiter loops",
        },
        learningCourse: {
          title: "Senior System Design Masterclass",
          provider: "Hirevix. Interview Arena",
          url: "/interview",
          duration: "20 Hours",
        },
      },
    ],
  },
  {
    id: "fullstack-platform-architect",
    title: "Lead Frontend Platform Architect",
    category: "Software Engineering",
    level: "Lead / Staff",
    salaryRange: "₹40,00,000-₹62,00,000 CTC",
    usdSalaryRange: "$160,000: $210,000 USD",
    demandRating: "High • 8.9/10 Hiring Velocity",
    description:
      "Establish enterprise design systems, modular bundle architecture, strict WCAG 2.2 accessibility, and sub-1.2s Core Web Vitals performance across high-traffic web applications.",
    responsibilities: [
      "Architect headless design system component libraries in TypeScript with 100% WCAG 2.2 AA compliance.",
      "Optimize client bundle streaming, code-splitting, and Next.js App Router server components.",
      "Establish synthetic end-to-end testing pipelines in Playwright, preventing regression escapes.",
      "Guide 15+ frontend engineers on state orchestration and clean architectural boundaries.",
    ],
    requiredTechnicalSkills: [
      "TypeScript",
      "React 19",
      "Next.js App Router",
      "Tailwind CSS",
      "Design Systems",
      "Playwright",
      "Core Web Vitals",
      "GraphQL",
    ],
    requiredProfessionalSkills: [
      "Design System Governance",
      "Cross-Squad Architectural Alignment",
      "Developer Experience Advocacy",
    ],
    education: "B.Tech / B.S. in Computer Science or demonstrable enterprise web portfolio",
    experience: "6-9 Years in modern web development and platform architecture",
    progression: [
      "Frontend Developer",
      "Senior Full-Stack Engineer",
      "Lead Frontend Architect",
      "Director of Web Engineering",
    ],
    relatedRoles: ["Product Designer", "Full-Stack Specialist", "Developer Experience Lead"],
    learningPathId: "full-stack-developer",
    learningPathTitle: "Full-Stack Web Developer Path",
    learningPathUrl: "/learning?path=full-stack-developer",
    roadmapStages: [
      {
        id: "fe-stage-1",
        stageNumber: "01",
        name: "TypeScript Compiler Mastery & Type Systems",
        type: "Foundations",
        description: "Advanced generic constraints, conditional types, and compiler AST transformations.",
        milestones: [
          { id: "fe-m-1-1", text: "Master conditional types, template literal types, and mapped generic inference." },
          { id: "fe-m-1-2", text: "Enforce strict tsconfig flags with zero type assertions (no 'any' or unsafe 'as')." },
          { id: "fe-m-1-3", text: "Build automated type tests using tsd / expect-type." },
        ],
        skillsInFocus: ["TypeScript", "Type Systems", "Compiler Architecture"],
        capstoneProject: {
          title: "Type-Safe Schema Validator & Code Generator",
          description: "Zero-dependency schema library with compile-time type inference.",
          deliverable: "Published npm package with 100% test coverage",
        },
        learningCourse: {
          title: "Advanced TypeScript & Web Engineering",
          provider: "Official TypeScript Handbook",
          url: "/learning?path=full-stack-developer",
          duration: "25 Hours",
        },
      },
      {
        id: "fe-stage-2",
        stageNumber: "02",
        name: "Accessible Design Systems & Tokens",
        type: "Core Skills",
        description: "Headless UI primitives, keyboard accessibility, and design token synchronization.",
        milestones: [
          { id: "fe-m-2-1", text: "Build accessible dialogs, comboboxes, and menus adhering to WAI-ARIA 1.2 patterns." },
          { id: "fe-m-2-2", text: "Architect automated design token pipeline from Figma Variables to Tailwind CSS." },
          { id: "fe-m-2-3", text: "Implement automated accessibility testing with axe-core in CI/CD." },
        ],
        skillsInFocus: ["Design Systems", "WCAG 2.2 AA", "ARIA Patterns", "Tailwind CSS"],
        capstoneProject: {
          title: "Multi-Brand Design System Component Library",
          description: "Headless, accessible component system supporting dark mode and high-contrast themes.",
          deliverable: "Storybook deployment with automated axe-core audits",
        },
        learningCourse: {
          title: "Web Accessibility (WCAG 2.2 AA) in Practice",
          provider: "W3C / WebAIM",
          url: "/learning?path=full-stack-developer",
          duration: "25 Hours",
        },
      },
      {
        id: "fe-stage-3",
        stageNumber: "03",
        name: "Performance Profiling & Web Vitals",
        type: "Practical Projects",
        description: "Eliminating layout shifts, minimizing main thread blocking, and optimizing LCP.",
        milestones: [
          { id: "fe-m-3-1", text: "Audit heap memory snapshots to eliminate detached DOM node leaks." },
          { id: "fe-m-3-2", text: "Achieve sub-1.2s Largest Contentful Paint (LCP) and zero Cumulative Layout Shift (CLS)." },
          { id: "fe-m-3-3", text: "Configure webpack/turbopack bundle analyzer to eliminate redundant packages." },
        ],
        skillsInFocus: ["Core Web Vitals", "Chrome DevTools Profiling", "Bundle Optimization"],
        capstoneProject: {
          title: "Heavy Data Grid Virtualization Engine",
          description: "Virtual table capable of rendering 100,000 rows with 60 FPS scrolling and zero jank.",
          deliverable: "Interactive demo with Chrome Performance profile traces",
        },
        learningCourse: {
          title: "Browser Internals & Web Performance",
          provider: "Google Web Developers",
          url: "/learning?path=full-stack-developer",
          duration: "25 Hours",
        },
      },
      {
        id: "fe-stage-4",
        stageNumber: "04",
        name: "Server Components & Streaming Hydration",
        type: "Advanced Skills",
        description: "Next.js App Router lifecycle, suspense boundaries, and optimistic mutations.",
        milestones: [
          { id: "fe-m-4-1", text: "Architect server-rendered layouts with progressive suspense streaming." },
          { id: "fe-m-4-2", text: "Implement optimistic UI updates with automatic server rollback on errors." },
          { id: "fe-m-4-3", text: "Configure multi-zone routing and edge middleware authentication." },
        ],
        skillsInFocus: ["Next.js App Router", "Server Components", "Streaming SSR"],
        capstoneProject: {
          title: "Enterprise SaaS Application Shell",
          description: "Full-featured production workspace with real-time optimistic state updates.",
          deliverable: "Live deployed application with edge routing",
        },
        learningCourse: {
          title: "Next.js Production Architecture",
          provider: "Next.js Official Documentation",
          url: "/learning?path=full-stack-developer",
          duration: "30 Hours",
        },
      },
      {
        id: "fe-stage-5",
        stageNumber: "05",
        name: "End-to-End Test Automation & Governance",
        type: "Portfolio Development",
        description: "Playwright test matrices, visual regression testing, and monorepo governance.",
        milestones: [
          { id: "fe-m-5-1", text: "Author resilient end-to-end user flows in Playwright running across 4 browsers." },
          { id: "fe-m-5-2", text: "Implement pixel-diff visual regression testing in GitHub Actions." },
          { id: "fe-m-5-3", text: "Establish Turborepo remote caching to cut CI build times by 60%+." },
        ],
        skillsInFocus: ["Playwright", "CI/CD Automation", "Turborepo", "Visual Regression"],
        capstoneProject: {
          title: "Enterprise Monorepo Blueprint",
          description: "Complete Turborepo template with design system, web apps, and automated test gates.",
          deliverable: "Open source GitHub template repository",
        },
        learningCourse: {
          title: "Test Automation with Playwright",
          provider: "Microsoft Playwright Official Docs",
          url: "/learning?path=full-stack-developer",
          duration: "20 Hours",
        },
      },
      {
        id: "fe-stage-6",
        stageNumber: "06",
        name: "Architectural Defense & Staff IC Prep",
        type: "Career Readiness",
        description: "Defending frontend architecture trade-offs, RFC authoring, and team leadership.",
        milestones: [
          { id: "fe-m-6-1", text: "Author comprehensive RFC defending state management and bundle strategy." },
          { id: "fe-m-6-2", text: "Practice frontend system design rounds (News Feed, Collaborative Canvas)." },
          { id: "fe-m-6-3", text: "Tailor resume using Hirevix. ATS diagnostic to highlight cross-squad leverage." },
        ],
        skillsInFocus: ["Frontend System Design", "RFC Documentation", "Staff IC Leadership"],
        capstoneProject: {
          title: "Staff Frontend Architect Portfolio",
          description: "Case studies demonstrating enterprise impact across multiple product pods.",
          deliverable: "Online architectural case study portfolio",
        },
        learningCourse: {
          title: "Staff Frontend System Design",
          provider: "Hirevix. Interview Arena",
          url: "/interview",
          duration: "20 Hours",
        },
      },
    ],
  },
  {
    id: "senior-data-engineer",
    title: "Senior Data Infrastructure Engineer",
    category: "Data & Analytics",
    level: "Senior (IC-4 / L5)",
    salaryRange: "₹28,00,000-₹44,00,000 CTC",
    usdSalaryRange: "$130,00,0: $170,000 USD",
    demandRating: "High • 9.0/10 Hiring Velocity",
    description:
      "Design and maintain scalable ELT pipelines, streaming transformations, and analytical data warehouses enabling organization-wide analytics and machine learning.",
    responsibilities: [
      "Build modular dbt transformations with automated schema assertions and continuous integration tests.",
      "Deploy real-time change data capture (CDC) pipelines using Debezium, Kafka, and Snowflake.",
      "Optimize warehouse compute consumption, clustering keys, and partition pruning to cut cloud spend.",
      "Establish automated data observability and anomaly detection with Great Expectations.",
    ],
    requiredTechnicalSkills: [
      "SQL (Advanced)",
      "Python",
      "Snowflake",
      "dbt Core / Cloud",
      "Apache Airflow",
      "Apache Kafka",
      "Data Modeling (Kimball)",
    ],
    requiredProfessionalSkills: [
      "Stakeholder Requirements Gathering",
      "Data Governance Rigor",
      "Schema Documentation Clarity",
    ],
    education: "B.Tech / B.S. in Computer Science, Information Systems, or Statistics",
    experience: "4-7 Years in data engineering and analytics infrastructure",
    progression: [
      "Data Analyst",
      "Data Engineer (Mid-Level)",
      "Senior Data Infrastructure Engineer",
      "Lead Data Platform Architect",
    ],
    relatedRoles: ["Analytics Engineer", "Data Scientist", "Backend Infrastructure Engineer"],
    learningPathId: "data-analyst",
    learningPathTitle: "Data Analytics & Engineering Path",
    learningPathUrl: "/learning?path=data-analyst",
    roadmapStages: [
      {
        id: "de-stage-1",
        stageNumber: "01",
        name: "Advanced SQL & Relational Algebra",
        type: "Foundations",
        description: "Window functions, common table expressions, recursive queries, and query planning.",
        milestones: [
          { id: "de-m-1-1", text: "Master complex analytical window functions (LEAD, LAG, NTILE, DENSE_RANK)." },
          { id: "de-m-1-2", text: "Write performant recursive queries for hierarchical organizational datasets." },
          { id: "de-m-1-3", text: "Optimize table scans using partitioning, clustering keys, and search optimization." },
        ],
        skillsInFocus: ["Advanced SQL", "Query Optimization", "Window Functions"],
        capstoneProject: {
          title: "Complex Financial Ledger Query Suite",
          description: "Suite of complex analytical queries performing multi-currency reconciliation.",
          deliverable: "SQL repository with performance benchmark benchmarks",
        },
        learningCourse: {
          title: "Advanced SQL for Data Engineers",
          provider: "SWAYAM / NPTEL",
          url: "/learning?path=data-analyst",
          duration: "25 Hours",
        },
      },
      {
        id: "de-stage-2",
        stageNumber: "02",
        name: "Dimensional Modeling & dbt Architecture",
        type: "Core Skills",
        description: "Kimball star schemas, slowly changing dimensions (SCD Type 2), and dbt macros.",
        milestones: [
          { id: "de-m-2-1", text: "Model complex business facts and dimensions using Kimball methodology." },
          { id: "de-m-2-2", text: "Implement incremental dbt models with automated primary key assertions." },
          { id: "de-m-2-3", text: "Author reusable dbt macros and generic testing packages." },
        ],
        skillsInFocus: ["dbt Core", "Dimensional Modeling", "Snowflake", "Data Governance"],
        capstoneProject: {
          title: "SaaS Subscription Data Mart in dbt",
          description: "Dimensional data mart modeling ARR, MRR, churn cohorts, and net expansion.",
          deliverable: "Complete dbt repository with documentation lineage graph",
        },
        learningCourse: {
          title: "dbt Fundamentals & Dimensional Modeling",
          provider: "dbt Labs Official Training",
          url: "/learning?path=data-analyst",
          duration: "25 Hours",
        },
      },
      {
        id: "de-stage-3",
        stageNumber: "03",
        name: "Pipeline Orchestration & Airflow DAGs",
        type: "Practical Projects",
        description: "Writing maintainable Apache Airflow DAGs, custom operators, and backfill scripts.",
        milestones: [
          { id: "de-m-3-1", text: "Write dynamic Airflow DAGs with proper task dependencies and retries." },
          { id: "de-m-3-2", text: "Implement automated data backfilling scripts without locking source tables." },
          { id: "de-m-3-3", text: "Configure Airflow alerts connected to Slack and PagerDuty for SLA misses." },
        ],
        skillsInFocus: ["Apache Airflow", "Python ETL", "Data Quality", "SLA Monitoring"],
        capstoneProject: {
          title: "Production Airflow ELT Orchestrator",
          description: "Multi-stage pipeline ingesting third-party APIs into cloud storage and Snowflake.",
          deliverable: "Dockerized Airflow environment with automated DAG tests",
        },
        learningCourse: {
          title: "Apache Airflow for Modern Data Engineering",
          provider: "Astronomer / Official Docs",
          url: "/learning?path=data-analyst",
          duration: "30 Hours",
        },
      },
      {
        id: "de-stage-4",
        stageNumber: "04",
        name: "Real-Time Streaming & CDC Pipelines",
        type: "Advanced Skills",
        description: "Change data capture from production databases into analytical warehouses via Kafka.",
        milestones: [
          { id: "de-m-4-1", text: "Configure Debezium connector for PostgreSQL WAL logical replication." },
          { id: "de-m-4-2", text: "Process real-time event streams with Kafka and stream consumer applications." },
          { id: "de-m-4-3", text: "Load streaming event batches into ClickHouse / Snowflake with sub-second latency." },
        ],
        skillsInFocus: ["Debezium CDC", "Apache Kafka", "ClickHouse", "Streaming ETL"],
        capstoneProject: {
          title: "Real-Time Telemetry Ingestion Pipeline",
          description: "Streaming pipeline processing 5,000 events/sec into analytical storage.",
          deliverable: "Working pipeline with end-to-end latency benchmarks",
        },
        learningCourse: {
          title: "Real-Time Stream Processing",
          provider: "Confluent Developer Guides",
          url: "/learning?path=devops-engineer",
          duration: "35 Hours",
        },
      },
      {
        id: "de-stage-5",
        stageNumber: "05",
        name: "Data Observability & Cloud Cost Governance",
        type: "Portfolio Development",
        description: "Eliminating silent data bugs, schema drifts, and runaway warehouse compute credits.",
        milestones: [
          { id: "de-m-5-1", text: "Implement automated anomaly detection on row counts and null values." },
          { id: "de-m-5-2", text: "Analyze Snowflake warehouse query profiles and eliminate expensive spills to disk." },
          { id: "de-m-5-3", text: "Publish data architecture case study highlighting 30%+ cost reduction." },
        ],
        skillsInFocus: ["Data Observability", "Snowflake Tuning", "Cost Optimization"],
        capstoneProject: {
          title: "Enterprise Warehouse FinOps & Observability Suite",
          description: "Automated cost tracking dashboard alerting on unoptimized queries and schema drifts.",
          deliverable: "Open source analytical dashboard and case study",
        },
        learningCourse: {
          title: "Data Platform Engineering & FinOps",
          provider: "Snowflake Architecture Guides",
          url: "/learning?path=data-analyst",
          duration: "25 Hours",
        },
      },
      {
        id: "de-stage-6",
        stageNumber: "06",
        name: "Senior Data Engineering Interview Prep",
        type: "Career Readiness",
        description: "Defending pipeline architecture trade-offs, data modeling drills, and leveling calibration.",
        milestones: [
          { id: "de-m-6-1", text: "Practice live SQL coding on complex joins and windowing under time limits." },
          { id: "de-m-6-2", text: "Defend dimensional modeling and CDC architecture in system design rounds." },
          { id: "de-m-6-3", text: "Audit resume using Hirevix. ATS diagnostic to highlight verifiable business impact." },
        ],
        skillsInFocus: ["Live SQL Drills", "Data Architecture Defense", "STAR Interviewing"],
        capstoneProject: {
          title: "Senior Data Engineer Portfolio Dossier",
          description: "Verified project portfolio showcasing dbt models, Airflow DAGs, and warehouse optimization.",
          deliverable: "Complete candidate profile ready for top-tier hiring loops",
        },
        learningCourse: {
          title: "Data Engineering Interview Mastery",
          provider: "Hirevix. Interview Arena",
          url: "/interview",
          duration: "20 Hours",
        },
      },
    ],
  },
  {
    id: "cloud-devops-sre",
    title: "Cloud Infrastructure & SRE Engineer",
    category: "Cloud & DevOps",
    level: "Senior (IC-4 / L5)",
    salaryRange: "₹30,00,000-₹48,00,000 CTC",
    usdSalaryRange: "$140,000: $180,000 USD",
    demandRating: "Very High • 9.3/10 Hiring Velocity",
    description:
      "Own multi-region infrastructure reliability, automated Kubernetes deployments, zero-trust network policies, and declarative Terraform cloud environments.",
    responsibilities: [
      "Maintain multi-cluster Kubernetes infrastructure running production workloads with automated Karpenter autoscaling.",
      "Enforce Infrastructure-as-Code (IaC) with Terraform, Terragrunt, and automated GitOps (ArgoCD).",
      "Build real-time observability pipelines with OpenTelemetry, Prometheus, and Grafana to track SLOs.",
      "Conduct chaos engineering drills and disaster recovery dry-runs satisfying RPO < 1m and RTO < 15m.",
    ],
    requiredTechnicalSkills: [
      "Kubernetes",
      "AWS / GCP",
      "Terraform",
      "ArgoCD",
      "OpenTelemetry",
      "Prometheus",
      "Linux Kernel",
      "Python / Go",
    ],
    requiredProfessionalSkills: [
      "Crisis Management",
      "On-Call Escalation Leadership",
      "Blameless Post-Mortem Neutrality",
    ],
    education: "B.Tech / B.S. in Computer Science or certified cloud credentials (AWS Pro, CKA)",
    experience: "4-8 Years in production SRE and cloud platform operations",
    progression: [
      "DevOps Engineer (Junior)",
      "Site Reliability Engineer (Mid-Level)",
      "Senior SRE / Cloud Platform Architect",
      "Staff / Principal Infrastructure Architect",
    ],
    relatedRoles: ["Backend Infrastructure Engineer", "Security Operations Engineer", "Platform Architect"],
    learningPathId: "devops-engineer",
    learningPathTitle: "DevOps & Cloud Platform Path",
    learningPathUrl: "/learning?path=devops-engineer",
    roadmapStages: [
      {
        id: "sre-stage-1",
        stageNumber: "01",
        name: "Linux Systems, Networking & Containers",
        type: "Foundations",
        description: "Linux kernel namespaces, cgroups, network sockets, and container runtimes.",
        milestones: [
          { id: "sre-m-1-1", text: "Master Linux process isolation, cgroups v2, and network namespaces." },
          { id: "sre-m-1-2", text: "Troubleshoot TCP connection lifecycles, TIME_WAIT sockets, and DNS lookups." },
          { id: "sre-m-1-3", text: "Build minimal, hardened container images using distroless / scratch." },
        ],
        skillsInFocus: ["Linux Internals", "TCP/IP Networking", "Docker Security"],
        capstoneProject: {
          title: "Hardened Container Runtime & Audit Script",
          description: "Automated bash/Go audit script that inspects container security contexts and capabilities.",
          deliverable: "GitHub repository with security benchmarks",
        },
        learningCourse: {
          title: "Linux Systems & Networking Essentials",
          provider: "Linux Foundation / MIT OpenCourseWare",
          url: "/learning?path=devops-engineer",
          duration: "25 Hours",
        },
      },
      {
        id: "sre-stage-2",
        stageNumber: "02",
        name: "Declarative Infrastructure as Code (Terraform)",
        type: "Core Skills",
        description: "Modular Terraform architecture, state locking with DynamoDB, and IAM least privilege.",
        milestones: [
          { id: "sre-m-2-1", text: "Author reusable Terraform modules for VPC networking and private subnets." },
          { id: "sre-m-2-2", text: "Configure remote state locking with S3 and DynamoDB to prevent concurrency races." },
          { id: "sre-m-2-3", text: "Enforce security policies using tfsec and automated PR plan comments." },
        ],
        skillsInFocus: ["Terraform", "AWS IAM", "VPC Networking", "IaC Governance"],
        capstoneProject: {
          title: "Production Multi-AZ Cloud Foundation",
          description: "Complete Terraform repository deploying a secure multi-availability zone AWS topology.",
          deliverable: "Modular Terraform repository with automated plan tests",
        },
        learningCourse: {
          title: "HashiCorp Terraform Associate Guide",
          provider: "HashiCorp Official Training",
          url: "/learning?path=devops-engineer",
          duration: "25 Hours",
        },
      },
      {
        id: "sre-stage-3",
        stageNumber: "03",
        name: "Production Kubernetes Cluster Operations",
        type: "Practical Projects",
        description: "Deploying multi-node EKS clusters, node autoscaling with Karpenter, and ingress controllers.",
        milestones: [
          { id: "sre-m-3-1", text: "Deploy and manage Amazon EKS cluster with managed node groups and Karpenter." },
          { id: "sre-m-3-2", text: "Configure ingress controllers, cert-manager automated TLS, and external-dns." },
          { id: "sre-m-3-3", text: "Enforce Pod Security Standards (PSS) and NetworkPolicies." },
        ],
        skillsInFocus: ["Kubernetes", "Amazon EKS", "Karpenter", "Cert-Manager"],
        capstoneProject: {
          title: "Production-Grade Kubernetes Architecture",
          description: "Fully automated cluster deployment featuring Karpenter autoscaling and TLS ingress.",
          deliverable: "Terraform + Helm manifest repository",
        },
        learningCourse: {
          title: "Certified Kubernetes Administrator (CKA) Preparation",
          provider: "CNCF / Linux Foundation",
          url: "/learning?path=devops-engineer",
          duration: "40 Hours",
        },
      },
      {
        id: "sre-stage-4",
        stageNumber: "04",
        name: "GitOps Continuous Delivery with ArgoCD",
        type: "Advanced Skills",
        description: "Declarative application deployments, automated sync policies, and canary releases.",
        milestones: [
          { id: "sre-m-4-1", text: "Install and configure ArgoCD for declarative GitOps deployment workflows." },
          { id: "sre-m-4-2", text: "Implement progressive canary releases using Argo Rollouts and Prometheus metrics." },
          { id: "sre-m-4-3", text: "Automate automated rollback triggers on error rate or latency spikes." },
        ],
        skillsInFocus: ["ArgoCD", "GitOps", "Canary Deployments", "Argo Rollouts"],
        capstoneProject: {
          title: "Automated Canary Deployment Pipeline",
          description: "GitOps deployment demonstrating automated traffic shifting and rollback on simulated errors.",
          deliverable: "GitOps repository with live demo video and trace logs",
        },
        learningCourse: {
          title: "GitOps Principles with ArgoCD",
          provider: "CNCF Official Training",
          url: "/learning?path=devops-engineer",
          duration: "25 Hours",
        },
      },
      {
        id: "sre-stage-5",
        stageNumber: "05",
        name: "Observability, SLOs & Disaster Recovery",
        type: "Portfolio Development",
        description: "Thanos Prometheus clustering, OpenTelemetry tracing, and chaos engineering drills.",
        milestones: [
          { id: "sre-m-5-1", text: "Establish multi-cluster Prometheus metrics aggregation using Thanos." },
          { id: "sre-m-5-2", text: "Formulate Service Level Objectives (SLOs) and error budget burn rate alerts." },
          { id: "sre-m-5-3", text: "Execute chaos experiments (pod kills, network delay) with Chaos Mesh." },
        ],
        skillsInFocus: ["Prometheus", "Thanos", "SLO / Error Budgets", "Chaos Engineering"],
        capstoneProject: {
          title: "Enterprise Observability & SLO Dashboard Suite",
          description: "Full Grafana suite monitoring error budgets, burn rates, and pod resource consumption.",
          deliverable: "Configured Grafana dashboards and Prometheus alert rules",
        },
        learningCourse: {
          title: "Site Reliability Engineering (SRE) Principles",
          provider: "Google SRE Books / edX",
          url: "/learning?path=devops-engineer",
          duration: "30 Hours",
        },
      },
      {
        id: "sre-stage-6",
        stageNumber: "06",
        name: "SRE Interview & System Outage Defense",
        type: "Career Readiness",
        description: "Troubleshooting live outages under interview simulation and calibrating compensation.",
        milestones: [
          { id: "sre-m-6-1", text: "Complete 3 simulated live incident triage rounds (troubleshooting crashlooping pods)." },
          { id: "be-m-6-2", text: "Prepare blameless post-mortem case studies highlighting root cause discoveries." },
          { id: "be-m-6-3", text: "Benchmark compensation against verified SRE brackets across top tech firms." },
        ],
        skillsInFocus: ["Live Incident Triage", "Post-Mortem Defense", "Offer Calibration"],
        capstoneProject: {
          title: "Staff SRE Engineering Portfolio",
          description: "Demonstration of production reliability, disaster recovery dry-runs, and IaC hygiene.",
          deliverable: "Complete candidate profile ready for enterprise loops",
        },
        learningCourse: {
          title: "SRE Interview Mastery",
          provider: "Hirevix. Interview Arena",
          url: "/interview",
          duration: "20 Hours",
        },
      },
    ],
  },
  {
    id: "associate-software-engineer",
    title: "Associate Software Engineer",
    category: "Software Engineering",
    level: "Entry Level",
    salaryRange: "₹10,00,000-₹16,00,000 CTC",
    usdSalaryRange: "$65,000: $90,000 USD",
    demandRating: "Consistent • 8.9/10 Hiring Velocity",
    description:
      "Build modular, responsive UI components, write unit-tested REST API routes, and learn production engineering standards alongside senior technical mentors.",
    responsibilities: [
      "Implement pixel-perfect user interface components from Figma specifications using React and Tailwind.",
      "Write clean, unit-tested REST API endpoints in Go, Node.js, or Python.",
      "Participate actively in peer code reviews, sprint planning, and engineering architecture discussions.",
      "Investigate and resolve customer bug tickets, tracing issues through backend logs and client errors.",
    ],
    requiredTechnicalSkills: [
      "Data Structures & Algorithms",
      "TypeScript or JavaScript",
      "Python or Go",
      "Git & GitHub Workflow",
      "SQL Fundamentals",
      "HTML/CSS",
    ],
    requiredProfessionalSkills: [
      "Curiosity & Learning Velocity",
      "Clear Technical Question Asking",
      "Receptiveness to Code Review Feedback",
    ],
    education: "Bachelor's degree in Computer Science, Engineering, or demonstrable personal project portfolio",
    experience: "0-2 Years of software engineering or competitive programming experience",
    progression: [
      "Software Engineering Intern",
      "Associate Software Engineer (Junior)",
      "Software Engineer (SDE-1)",
      "Software Engineer (SDE-2)",
    ],
    relatedRoles: ["Junior Frontend Developer", "Junior Backend Developer", "Full-Stack Specialist"],
    learningPathId: "python-fundamentals",
    learningPathTitle: "Python Developer & Engineering Fundamentals",
    learningPathUrl: "/learning?path=python-fundamentals",
    roadmapStages: [
      {
        id: "ase-stage-1",
        stageNumber: "01",
        name: "Data Structures & Algorithmic Foundations",
        type: "Foundations",
        description: "Array manipulations, hashing, linked lists, binary search, and time complexity.",
        milestones: [
          { id: "ase-m-1-1", text: "Master asymptotic Big-O time and space complexity analysis." },
          { id: "ase-m-1-2", text: "Implement hash maps, queues, stacks, and binary trees from scratch." },
          { id: "ase-m-1-3", text: "Solve 50+ medium LeetCode/HackerRank algorithmic problems with clean syntax." },
        ],
        skillsInFocus: ["Data Structures", "Algorithms", "Big-O Notation"],
        capstoneProject: {
          title: "Algorithmic Complexity Visualizer",
          description: "Interactive visualizer demonstrating sorting and graph traversal algorithms in real-time.",
          deliverable: "Web application deployed on Vercel with clean code repository",
        },
        learningCourse: {
          title: "Data Structures & Algorithms (CS50 / NPTEL)",
          provider: "Harvard edX / NPTEL",
          url: "/learning?path=python-fundamentals",
          duration: "40 Hours",
        },
      },
      {
        id: "ase-stage-2",
        stageNumber: "02",
        name: "Modern Web Frontend & Component Craft",
        type: "Core Skills",
        description: "React 18 component lifecycle, state management, and modern responsive CSS.",
        milestones: [
          { id: "ase-m-2-1", text: "Build responsive user interfaces using React, TypeScript, and Tailwind CSS." },
          { id: "ase-m-2-2", text: "Manage local and asynchronous server state without unnecessary re-renders." },
          { id: "ase-m-2-3", text: "Write unit tests for UI components using React Testing Library and Jest." },
        ],
        skillsInFocus: ["React", "TypeScript", "Tailwind CSS", "Jest"],
        capstoneProject: {
          title: "Responsive Personal Engineering Portfolio",
          description: "Clean developer website showcasing verified hackathon wins, coursework, and GitHub code.",
          deliverable: "Live portfolio with Lighthouse 95+ score",
        },
        learningCourse: {
          title: "React & TypeScript Frontend Foundations",
          provider: "React Official Docs",
          url: "/learning?path=full-stack-developer",
          duration: "30 Hours",
        },
      },
      {
        id: "ase-stage-3",
        stageNumber: "03",
        name: "Backend REST APIs & Database Design",
        type: "Practical Projects",
        description: "Relational database schema modeling, RESTful routing, and user authentication.",
        milestones: [
          { id: "ase-m-3-1", text: "Design normalized database tables with foreign keys and indexes in PostgreSQL." },
          { id: "ase-m-3-2", text: "Build authenticated REST API routes with JWT sessions and password hashing." },
          { id: "ase-m-3-3", text: "Write integration tests validating HTTP status codes and error responses." },
        ],
        skillsInFocus: ["REST APIs", "PostgreSQL", "Authentication", "Node.js / Express"],
        capstoneProject: {
          title: "Task & Project Management REST API",
          description: "Complete backend service with user registration, role authorization, and search.",
          deliverable: "Documented API endpoints with Swagger / Postman collection",
        },
        learningCourse: {
          title: "Backend Web Development with Node.js & PostgreSQL",
          provider: "SWAYAM / FreeCodeCamp",
          url: "/learning?path=full-stack-developer",
          duration: "35 Hours",
        },
      },
      {
        id: "ase-stage-4",
        stageNumber: "04",
        name: "Git Workflows & Team Collaboration",
        type: "Advanced Skills",
        description: "Git branching hygiene, pull request etiquette, CI/CD automated test gates.",
        milestones: [
          { id: "ase-m-4-1", text: "Master git rebasing, interactive squash, and resolving merge conflicts." },
          { id: "ase-m-4-2", text: "Configure GitHub Actions workflows running automated linter and unit tests." },
          { id: "ase-m-4-3", text: "Contribute a bug fix or feature documentation to an open source project." },
        ],
        skillsInFocus: ["Git & GitHub", "CI/CD Actions", "Open Source Collaboration"],
        capstoneProject: {
          title: "Open Source Contribution & Automated PR Action",
          description: "Merged pull request in a recognized open source project or community developer tool.",
          deliverable: "Public GitHub PR link with code review notes",
        },
        learningCourse: {
          title: "Git & Open Source Workflow Essentials",
          provider: "GitHub Skills / Linux Foundation",
          url: "/learning?path=python-fundamentals",
          duration: "15 Hours",
        },
      },
      {
        id: "ase-stage-5",
        stageNumber: "05",
        name: "System Debugging & Production Proofs",
        type: "Portfolio Development",
        description: "Tracing production bugs through logs, profiling memory, and deploying to cloud.",
        milestones: [
          { id: "ase-m-5-1", text: "Debug asynchronous race conditions and memory leaks under simulated load." },
          { id: "ase-m-5-2", text: "Deploy full-stack project to production cloud (Vercel, Render, or Supabase)." },
          { id: "ase-m-5-3", text: "Pin 2 architectural proof projects with live demo links to your GitHub profile." },
        ],
        skillsInFocus: ["Debugging", "Cloud Deployment", "Portfolio Proofs"],
        capstoneProject: {
          title: "Production Deployed Web Application",
          description: "Full-stack application serving active users with zero unhandled runtime errors.",
          deliverable: "Live deployed URL and public GitHub repository",
        },
        learningCourse: {
          title: "Cloud Deployment & Production Best Practices",
          provider: "Official Cloud Documentation",
          url: "/learning?path=full-stack-developer",
          duration: "20 Hours",
        },
      },
      {
        id: "ase-stage-6",
        stageNumber: "06",
        name: "Campus & Fresher Placement Readiness",
        type: "Career Readiness",
        description: "Passing technical screening rounds, behavioral STAR discussions, and resume tailoring.",
        milestones: [
          { id: "ase-m-6-1", text: "Score 85%+ on technical coding assessment in Interview Arena." },
          { id: "ase-m-6-2", text: "Align resume using Hirevix. 28-point parser diagnostic (single-column format)." },
          { id: "ase-m-6-3", text: "Submit 15 verified entry-level applications matching your verified project stack." },
        ],
        skillsInFocus: ["Campus Placements", "Technical Screening", "Resume Polish"],
        capstoneProject: {
          title: "Placement-Ready Candidate Dossier",
          description: "Polished single-column ATS resume, verified GitHub projects, and STAR responses.",
          deliverable: "Ready for on-campus and off-campus recruitment rounds",
        },
        learningCourse: {
          title: "Campus & Fresher Placement Masterclass",
          provider: "Hirevix. Interview Arena",
          url: "/interview",
          duration: "15 Hours",
        },
      },
    ],
  },
  ...EXTRA_CAREER_ROLES,
];

export function CareerWorkspaceHub({
  initialTab = "explorer",
  embedded = false,
  controlledTab,
  onNavigateTab,
}: {
  initialTab?: CareerTab;
  embedded?: boolean;
  controlledTab?: "explorer" | "roadmap" | "skill-gap";
  onNavigateTab?: (
    tab: "overview" | "explorer" | "roadmap" | "skill-gap" | "twin" | "missions" | "passport"
  ) => void;
}) {
  const router = useRouter();

  // Normalize tab
  const getNormalizedTab = (tabStr: string | null): "explorer" | "roadmap" | "skill-gap" => {
    if (tabStr === "roadmap" || tabStr === "growth-path") return "roadmap";
    if (tabStr === "skill-gap") return "skill-gap";
    return "explorer"; // handles "explorer", "radar", or default
  };

  const [activeTab, setActiveTab] = useState<"explorer" | "roadmap" | "skill-gap">(
    controlledTab || getNormalizedTab(initialTab)
  );

  // Sync tab with controlledTab prop or initial URL query parameter
  useEffect(() => {
    if (controlledTab) {
      setActiveTab(controlledTab);
      return;
    }
    if (typeof window !== "undefined") {
      const param = new URLSearchParams(window.location.search).get("tab");
      if (param) {
        setActiveTab(getNormalizedTab(param));
      }
    }
  }, [controlledTab]);

  // Store connection
  const activeTargetRoleTitle = useCareerProfileStore((s) => s.activeTargetRole);
  const setActiveTargetRoleTitle = useCareerProfileStore((s) => s.setActiveTargetRole);
  const profileSkills = useCareerProfileStore((s) => s.profile.skills);

  // Persisted Milestones State
  const [completedMilestones, setCompletedMilestones] = useState<Record<string, boolean>>({});

  // Active Role selection
  const [activeRole, setActiveRole] = useState<CareerRoleItem>(() => {
    const matched = CAREER_ROLES_CATALOG.find(
      (r) => r.title.toLowerCase() === (activeTargetRoleTitle || "").toLowerCase()
    );
    return matched || CAREER_ROLES_CATALOG[0];
  });

  // Load persisted milestones from localStorage
  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      const stored = localStorage.getItem("hirevix_career_roadmap_milestones");
      if (stored) {
        setCompletedMilestones(JSON.parse(stored));
      } else {
        // Default verified baseline for the initial active role
        setCompletedMilestones({
          "ai-m-1-1": true,
          "ai-m-1-2": true,
          "ai-m-2-1": true,
          "be-m-1-1": true,
          "be-m-1-2": true,
          "fe-m-1-1": true,
          "de-m-1-1": true,
          "sre-m-1-1": true,
          "ase-m-1-1": true,
          "ase-m-1-2": true,
        });
      }
    } catch (e) {
      console.warn("Could not load persisted milestones", e);
    }
  }, []);

  // Update target role when store changes
  useEffect(() => {
    if (activeTargetRoleTitle) {
      const found = CAREER_ROLES_CATALOG.find(
        (r) => r.title.toLowerCase() === activeTargetRoleTitle.toLowerCase()
      );
      if (found) {
        setActiveRole(found);
      }
    }
  }, [activeTargetRoleTitle]);

  // Search & Filter state for Explorer
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedLevel, setSelectedLevel] = useState("all");

  // Detail Modal / Drawer state
  const [inspectingRole, setInspectingRole] = useState<CareerRoleItem | null>(null);

  // Toggle milestone completion with persistence and domain notification dispatch
  const toggleMilestone = (milestoneId: string) => {
    setCompletedMilestones((prev) => {
      const willBeDone = !prev[milestoneId];
      const updated = { ...prev, [milestoneId]: willBeDone };
      if (typeof window !== "undefined") {
        try {
          localStorage.setItem("hirevix_career_roadmap_milestones", JSON.stringify(updated));
        } catch (e) {
          console.warn("Failed saving milestone to localStorage", e);
        }
      }

      if (willBeDone) {
        // Dispatch domain notification event for verified milestone
        fetch("/api/notifications", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: "default_user",
            type: "GROWTH_PATH_UPDATE",
            title: "Career Milestone Completed!",
            message: `Milestone verified in your ${activeRole?.title || "Career"} roadmap. Keep progressing!`,
            actionUrl: "/career",
            priority: "NORMAL",
            channels: ["IN_APP", "PUSH"],
          }),
        }).catch(() => {});
      }

      return updated;
    });
  };

  // Change active target role
  const handleSelectActiveRole = (role: CareerRoleItem) => {
    setActiveRole(role);
    setActiveTargetRoleTitle(role.title);
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("hirevix_active_target_role", role.title);
      } catch (e) {
        console.warn(e);
      }
    }
  };

  // Switch tab with in-place callback when embedded or URL update standalone
  const handleTabSwitch = (tab: "explorer" | "roadmap" | "skill-gap") => {
    setActiveTab(tab);
    if (onNavigateTab) {
      onNavigateTab(tab);
      return;
    }
    router.push(`/career?tab=${tab}`);
  };

  // Candidate verified skills (from store or realistic fallback)
  const candidateSkills = useMemo(() => {
    if (profileSkills && profileSkills.length > 0) {
      return profileSkills;
    }
    // Check localStorage from analyzed resume
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem("hirevix_analyzed_resume_data");
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed.skills) && parsed.skills.length > 0) {
            return parsed.skills.map((s: any) => (typeof s === "string" ? s : s.name || "")).filter(Boolean);
          }
        }
      } catch (e) {
        // fallback
      }
    }
    return ["Python", "FastAPI", "Docker", "PostgreSQL", "SQL", "Git", "Linux", "PyTorch"];
  }, [profileSkills]);

  // Filtered Roles in Explorer
  const filteredRoles = useMemo(() => {
    return CAREER_ROLES_CATALOG.filter((role) => {
      const matchesCategory =
        selectedCategory === "all" || role.category === selectedCategory;

      const matchesLevel =
        selectedLevel === "all" ||
        (selectedLevel === "entry" && role.level === "Entry Level") ||
        (selectedLevel === "mid" && role.level === "Associate / Mid") ||
        (selectedLevel === "senior" && role.level === "Senior (IC-4 / L5)") ||
        (selectedLevel === "lead" && role.level === "Lead / Staff");

      const q = searchQuery.toLowerCase().trim();
      const matchesQuery =
        !q ||
        role.title.toLowerCase().includes(q) ||
        role.category.toLowerCase().includes(q) ||
        role.description.toLowerCase().includes(q) ||
        role.requiredTechnicalSkills.some((s) => s.toLowerCase().includes(q));

      return matchesCategory && matchesLevel && matchesQuery;
    });
  }, [searchQuery, selectedCategory, selectedLevel]);

  // Unique categories for filter pills
  const categoriesList = useMemo(() => {
    const cats = Array.from(new Set(CAREER_ROLES_CATALOG.map((r) => r.category)));
    return ["all", ...cats];
  }, []);

  // Compute stats for current active role
  const roleStats = useMemo(() => {
    const allMilestones = activeRole.roadmapStages.flatMap((s) => s.milestones);
    const totalMilestones = allMilestones.length;
    const completedCount = allMilestones.filter((m) => !!completedMilestones[m.id]).length;
    const progressPercent = totalMilestones > 0 ? Math.round((completedCount / totalMilestones) * 100) : 0;

    // Skill match
    const matched = activeRole.requiredTechnicalSkills.filter((s) =>
      candidateSkills.some((cs) => cs.toLowerCase() === s.toLowerCase())
    );
    const missing = activeRole.requiredTechnicalSkills.filter(
      (s) => !candidateSkills.some((cs) => cs.toLowerCase() === s.toLowerCase())
    );
    const skillMatchScore = Math.round((matched.length / activeRole.requiredTechnicalSkills.length) * 100);

    return {
      totalMilestones,
      completedCount,
      progressPercent,
      matchedSkills: matched,
      missingSkills: missing,
      skillMatchScore,
    };
  }, [activeRole, completedMilestones, candidateSkills]);

  const innerContent = (
      <>
      <div className="space-y-8 pb-16 text-left max-w-7xl mx-auto">
        {!embedded ? (
        /* ── 01. EDITORIAL HEADER & WORKSPACE NAVIGATION ── */
        <section className="relative isolate overflow-hidden p-6 sm:p-8 rounded-[24px] bg-surface border border-line shadow-level-1">
          <HomeHeroBackdrop />
          <div className="relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-line">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 border border-primary-200 text-primary-700 font-mono text-[11px] font-bold uppercase tracking-wider mb-3 max-w-full">
                <Compass className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">Career Intelligence Platform &bull; Professional Guidance</span>
              </div>

              <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-ink-950 tracking-tight leading-tight m-0">
                {activeTab === "explorer" && "Discover where your potential can take you."}
                {activeTab === "roadmap" && "Turn your career goal into a clear plan."}
                {activeTab === "skill-gap" && "Target Role Skill Deficiencies & Next Actions"}
              </h1>

              <p className="font-sans text-xs sm:text-sm text-ink-600 leading-relaxed mt-2 m-0 text-balance">
                {activeTab === "explorer" &&
                  "Explore professional paths, understand the skills they require and find opportunities to grow."}
                {activeTab === "roadmap" &&
                  "Step-by-step milestones, verified learning paths, and architectural deliverables toward your target position."}
                {activeTab === "skill-gap" &&
                  "Compare your verified profile capabilities directly against recruiter qualification bars."}
              </p>
            </div>

            {/* Active Target Indicator & Switcher */}
            <div className="p-4 rounded-2xl bg-[#2D2147] text-white border border-[#49376F] shadow-level-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shrink-0">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase text-[#FEF8D4] block">
                  ACTIVE TARGET GOAL
                </span>
                <strong className="text-sm font-bold text-white block mt-0.5">
                  {activeRole.title}
                </strong>
                <span className="text-[11px] font-mono text-[#E8DFF0] font-semibold">
                  {activeRole.salaryRange}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleTabSwitch("roadmap")}
                  className="px-3.5 py-1.5 rounded-lg bg-[#5F4A8B] hover:bg-[#392A59] text-white text-xs font-semibold transition-colors cursor-pointer border border-[#7966A0]/40"
                >
                  View Plan
                </button>
                <button
                  type="button"
                  onClick={() => handleTabSwitch("explorer")}
                  className="px-3 py-1.5 rounded-lg border border-white/25 hover:border-white/50 text-white text-xs font-medium bg-white/10 transition-colors cursor-pointer"
                >
                  Change Role
                </button>
              </div>
            </div>
          </div>

          {/* Tab Selector Buttons */}
          <div className="pt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="w-full md:w-auto overflow-x-auto no-scrollbar pb-1 -mx-1 px-1 sm:mx-0 sm:px-0">
              <div className="inline-flex min-w-max p-1 rounded-xl bg-surface border border-line shadow-2xs">
                <button
                  type="button"
                  onClick={() => handleTabSwitch("explorer")}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                    activeTab === "explorer"
                      ? "bg-[#5F4A8B] text-white shadow-sm font-bold"
                      : "text-ink-600 hover:text-ink-950"
                  }`}
                >
                  <Compass className="w-3.5 h-3.5 shrink-0" />
                  <span>Career Explorer ({CAREER_ROLES_CATALOG.length})</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleTabSwitch("roadmap")}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                    activeTab === "roadmap"
                      ? "bg-[#5F4A8B] text-white shadow-sm font-bold"
                      : "text-ink-600 hover:text-ink-950"
                  }`}
                >
                  <Route className="w-3.5 h-3.5 shrink-0" />
                  <span>Career Roadmap & Milestones</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleTabSwitch("skill-gap")}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                    activeTab === "skill-gap"
                      ? "bg-[#5F4A8B] text-white shadow-sm font-bold"
                      : "text-ink-600 hover:text-ink-950"
                  }`}
                >
                  <Target className="w-3.5 h-3.5 shrink-0" />
                  <span>Skill Gap Intelligence</span>
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-ink-600 flex-wrap sm:flex-nowrap">
              <ShieldCheck className="w-4 h-4 text-[#5F4A8B] shrink-0" />
              <span className="text-[11px] sm:text-xs">Grounded in verified industry competencies &bull; Zero fake stats</span>
            </div>
          </div>
          </div>
        </section>
        ) : (
        <section className="rounded-[20px] bg-white border border-[#E6E1EC] p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-2xs">
          <div className="space-y-1">
            <div className="type-tech-label font-mono text-[10px] uppercase tracking-[0.1em] text-[#5F4A8B]">
              {activeTab === "explorer" && `Role Explorer · ${CAREER_ROLES_CATALOG.length} Industry Benchmarks`}
              {activeTab === "roadmap" && `Roadmap · ${roleStats.completedCount} of ${roleStats.totalMilestones} Milestones`}
              {activeTab === "skill-gap" && `Skill Gap Parity · ${roleStats.skillMatchScore}% Core Stack Match`}
            </div>
            <h2 className="type-section-heading font-heading text-lg sm:text-xl font-semibold text-[#28252D] m-0">
              {activeTab === "explorer" && "Compare tracks, compensation bands, and qualification requirements"}
              {activeTab === "roadmap" && `${activeRole.title} execution roadmap`}
              {activeTab === "skill-gap" && `${activeRole.title} skill gap diagnostic`}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <div className="px-3 py-1.5 rounded-xl bg-[#F3EEF8] border border-[#D9CEE6] text-xs">
              <span className="text-[#7E778B] mr-1.5">Active Target:</span>
              <span className="font-semibold text-[#28252D]">{activeRole.title}</span>
            </div>
            {activeTab !== "roadmap" && (
              <button
                type="button"
                onClick={() => handleTabSwitch("roadmap")}
                className="type-button px-3.5 py-2 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs font-semibold cursor-pointer border-none transition-colors"
              >
                View Plan
              </button>
            )}
            {activeTab !== "explorer" && (
              <button
                type="button"
                onClick={() => handleTabSwitch("explorer")}
                className="type-button px-3.5 py-2 rounded-xl bg-white hover:bg-[#FAF8F5] text-[#28252D] border border-[#E6E1EC] text-xs font-semibold cursor-pointer transition-colors"
              >
                Change Role
              </button>
            )}
          </div>
        </section>
        )}

        {/* ══════════════════════════════════════════════════════════
            02. TAB: CAREER EXPLORER (DISCOVERY EXPERIENCE)
           ══════════════════════════════════════════════════════════ */}
        {activeTab === "explorer" && (
          <div className="space-y-6">
            {/* Search and Filters Bar */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              <div className="md:col-span-8 relative">
                <Search className="w-4 h-4 text-ink-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search roles by title, skill (e.g. Go, PyTorch, Kubernetes), or domain..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-line bg-surface text-xs text-ink-950 placeholder-ink-400 focus:outline-none focus:border-primary-600 focus:ring-2 focus:ring-primary-600/10"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#575163] hover:text-[#28252D]"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="md:col-span-4 flex items-center gap-2">
                <Filter className="w-4 h-4 text-[#575163] shrink-0" />
                <select
                  value={selectedLevel}
                  onChange={(e) => setSelectedLevel(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-xs text-[#28252D] focus:outline-none focus:border-[#5F4A8B] cursor-pointer"
                >
                  <option value="all">All Experience Levels</option>
                  <option value="entry">Entry Level & Internships</option>
                  <option value="mid">Associate / Mid-Level</option>
                  <option value="senior">Senior (IC-4 / L5)</option>
                  <option value="lead">Lead / Staff / Director</option>
                </select>
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
              {categoriesList.map((cat) => {
                const isActive = selectedCategory === cat;
                const label = cat === "all" ? "All Disciplines" : cat;
                const count =
                  cat === "all"
                    ? CAREER_ROLES_CATALOG.length
                    : CAREER_ROLES_CATALOG.filter((r) => r.category === cat).length;

                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all shrink-0 cursor-pointer ${
                      isActive
                        ? "bg-[#5F4A8B] text-white shadow-sm"
                        : "bg-[#F7F5F2] text-[#575163] border border-[#E6E1EC] hover:border-[#5F4A8B]/40 hover:text-[#28252D]"
                    }`}
                  >
                    <span>{label}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                        isActive ? "bg-[#5F4A8B] text-white" : "bg-[#E8DFF0] text-[#5F4A8B]"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Results counter */}
            <div className="flex items-center justify-between text-xs text-[#575163]">
              <span>
                Showing <strong>{filteredRoles.length}</strong> verified career roles
              </span>
              {(searchQuery || selectedCategory !== "all" || selectedLevel !== "all") && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("all");
                    setSelectedLevel("all");
                  }}
                  className="text-[#5F4A8B] hover:underline font-semibold cursor-pointer"
                >
                  Reset filters
                </button>
              )}
            </div>

            {/* Roles Grid */}
            {filteredRoles.length === 0 ? (
              <div className="p-12 text-center rounded-2xl bg-[#F7F5F2] border border-[#E6E1EC]">
                <Compass className="w-8 h-8 text-[#575163] mx-auto mb-3" />
                <h3 className="font-bold text-[#28252D] mb-1">No career paths match your criteria</h3>
                <p className="text-xs text-[#575163] mb-4">Try clearing your filters or searching for different keywords.</p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("all");
                    setSelectedLevel("all");
                  }}
                  className="px-4 py-2 rounded-lg bg-[#5F4A8B] text-white text-xs font-semibold cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                {filteredRoles.map((role) => {
                  const isCurrentActive = activeRole.id === role.id;
                  const matched = role.requiredTechnicalSkills.filter((s) =>
                    candidateSkills.some((cs) => cs.toLowerCase() === s.toLowerCase())
                  );
                  const missing = role.requiredTechnicalSkills.filter(
                    (s) => !candidateSkills.some((cs) => cs.toLowerCase() === s.toLowerCase())
                  );
                  const matchScore = Math.round((matched.length / role.requiredTechnicalSkills.length) * 100);

                  return (
                    <div
                      key={role.id}
                      className={`p-6 rounded-[22px] bg-[#FFFFFF] border transition-all flex flex-col justify-between group ${
                        isCurrentActive
                          ? "border-[#5F4A8B] shadow-md ring-1 ring-[#5F4A8B]/20"
                          : "border-[#E6E1EC] hover:border-[#5F4A8B]/40 hover:shadow-md"
                      }`}
                    >
                      <div>
                        {/* Header badges */}
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E6E1EC] mb-3">
                          <div className="flex items-center gap-1.5">
                            <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-full bg-[#E8DFF0] text-[#5F4A8B] border border-[#E6E1EC]">
                              {role.category}
                            </span>
                            <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-full bg-[#F7F5F2] text-[#575163] border border-[#E6E1EC]">
                              {role.level}
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className="text-[11px] font-mono font-bold text-[#10B981] bg-[#ECF5F0] px-2.5 py-0.5 rounded-full border border-[#ECFDF5]">
                              {role.salaryRange.split("-")[0]} median
                            </span>
                          </div>
                        </div>

                        {/* Title & match ring */}
                        <div className="flex items-start justify-between gap-3 mb-2">
                          <div>
                            <h2 className="text-xl font-bold text-[#28252D] group-hover:text-[#5F4A8B] transition-colors m-0">
                              {role.title}
                            </h2>
                            <p className="text-[11px] font-mono text-[#575163] mt-1 m-0">
                              {role.demandRating}
                            </p>
                          </div>

                          <div className="text-right shrink-0">
                            <div className="text-[10px] font-mono uppercase text-[#575163]">Skill Match</div>
                            <div className="text-base font-mono font-bold text-[#5F4A8B]">
                              {matchScore}%
                            </div>
                          </div>
                        </div>

                        {/* Overview snippet */}
                        <p className="text-xs text-[#575163] leading-relaxed line-clamp-2 mb-4">
                          {role.description}
                        </p>

                        {/* Skills Breakdown */}
                        <div className="space-y-2 pt-3 border-t border-[#E6E1EC] mb-4">
                          <div className="text-xs flex flex-wrap items-center gap-1">
                            <span className="text-[10px] font-mono font-bold text-[#10B981] uppercase mr-1">
                              MATCHED:
                            </span>
                            {matched.length > 0 ? (
                              matched.slice(0, 4).map((s, idx) => (
                                <span
                                  key={idx}
                                  className="text-[10.5px] font-mono px-2 py-0.5 rounded bg-[#ECF5F0] text-[#10B981] border border-[#ECFDF5]"
                                >
                                  {s}
                                </span>
                              ))
                            ) : (
                              <span className="text-[11px] text-[#575163] italic">Baseline skills to acquire</span>
                            )}
                          </div>

                          <div className="text-xs flex flex-wrap items-center gap-1">
                            <span className="text-[10px] font-mono font-bold text-[#B74747] uppercase mr-1">
                              GAPS:
                            </span>
                            {missing.slice(0, 4).map((s, idx) => (
                              <span
                                key={idx}
                                className="text-[10.5px] font-mono px-2 py-0.5 rounded bg-[#FDF0F0] text-[#B74747] border border-[#F2D2D2]/50"
                              >
                                {s}
                              </span>
                            ))}
                            {missing.length > 4 && (
                              <span className="text-[10px] font-mono text-[#575163] px-1">
                                +{missing.length - 4} more
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Card Action Footer */}
                      <div className="pt-4 border-t border-[#E6E1EC] flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => setInspectingRole(role)}
                          className="text-xs font-semibold text-[#5F4A8B] hover:text-[#28252D] inline-flex items-center gap-1 cursor-pointer"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>Explore Role Details</span>
                        </button>

                        <div className="flex items-center gap-2">
                          {isCurrentActive ? (
                            <span className="inline-flex items-center gap-1 text-xs font-mono font-bold text-[#5F4A8B] px-3 py-1.5 rounded-lg bg-[#E8DFF0]">
                              <Check className="w-3.5 h-3.5" />
                              <span>Active Goal</span>
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleSelectActiveRole(role)}
                              className="px-3.5 py-1.5 rounded-lg border border-[#E6E1EC] hover:border-[#5F4A8B] text-[#28252D] hover:text-[#5F4A8B] text-xs font-semibold transition-colors cursor-pointer"
                            >
                              Set as Target
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => {
                              handleSelectActiveRole(role);
                              handleTabSwitch("roadmap");
                            }}
                            className="px-3.5 py-1.5 rounded-lg bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-semibold inline-flex items-center gap-1 transition-all shadow-xs cursor-pointer"
                          >
                            <span>Build Plan</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════
            03. TAB: CAREER ROADMAP (MAIN WORKSPACE)
           ══════════════════════════════════════════════════════════ */}
        {activeTab === "roadmap" && (
          <div className="space-y-6 sm:space-y-8">
            {/* Active Target Banner & Progress Telemetry */}
            <div className="p-4 sm:p-6 rounded-[22px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-full bg-[#F0FDFA] text-[#0F766E] border border-[#99F6E4]">
                      {activeRole.category}
                    </span>
                    <span className="text-xs text-[#575163]">{activeRole.level}</span>
                  </div>
                  <h2 className="type-section-heading text-xl sm:text-2xl font-bold text-[#28252D] m-0">
                    {activeRole.title} Roadmap
                  </h2>
                  <p className="type-body text-xs sm:text-sm text-[#575163] m-0 max-w-xl leading-relaxed">
                    {activeRole.description}
                  </p>
                </div>

                {/* Genuine Persisted Progress Card */}
                <div className="p-3.5 sm:p-4 rounded-xl bg-[#FAF8F5] border border-[#E6E1EC] flex items-center justify-between md:justify-start gap-4 shrink-0">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase text-[#7E778B] block">
                      MILESTONE COMPLETION
                    </span>
                    <div className="type-dashboard-number text-base sm:text-lg font-bold text-[#28252D] mt-0.5">
                      {roleStats.completedCount} of {roleStats.totalMilestones} Verified
                    </div>
                    <span className="text-[11px] font-mono text-[#5F4A8B] font-semibold">
                      {roleStats.progressPercent}% curriculum complete
                    </span>
                  </div>

                  <div className="w-12 h-12 rounded-full border-4 border-[#5F4A8B]/20 bg-white flex items-center justify-center font-mono font-bold text-xs text-[#5F4A8B] shrink-0">
                    {roleStats.progressPercent}%
                  </div>
                </div>
              </div>

              {/* Horizontal Role Quick-Switcher Strip */}
              <div className="pt-3 border-t border-[#F7F5F2] flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                {CAREER_ROLES_CATALOG.map((role) => {
                  const selected = role.id === activeRole.id;
                  return (
                    <button
                      key={role.id}
                      type="button"
                      onClick={() => handleSelectActiveRole(role)}
                      className={`px-3 py-1.5 rounded-full text-[11px] font-semibold whitespace-nowrap shrink-0 cursor-pointer border transition-colors ${
                        selected
                          ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
                          : "bg-[#FAF8F5] text-[#575163] border-[#E6E1EC] hover:border-[#5F4A8B]/40"
                      }`}
                    >
                      {role.title}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Stages Timeline Feed */}
            <div className="space-y-5 sm:space-y-8 relative pl-5 sm:pl-8 before:absolute before:left-2.5 sm:before:left-3 before:top-4 before:bottom-4 before:w-0.5 before:bg-[#E6E1EC]">
              {activeRole.roadmapStages.map((stage, stageIdx) => {
                const stageColors = [
                  "bg-[#F7F5F2] text-[#5F4A8B] border-[#D9CEE6]",
                  "bg-[#F0FDFA] text-[#0F766E] border-[#99F6E4]",
                  "bg-[#EEF2FF] text-[#4F46E5] border-[#C7D2FE]",
                  "bg-[#FFFBEB] text-[#D97706] border-[#FDE68A]",
                  "bg-[#EFF6FF] text-[#2563EB] border-[#BFDBFE]",
                ];
                const stageBadgeTone = stageColors[stageIdx % stageColors.length];
                const stageMilestones = stage.milestones;
                const stageCompletedCount = stageMilestones.filter((m) => !!completedMilestones[m.id]).length;
                const isStageComplete = stageCompletedCount === stageMilestones.length;
                const isStageInProgress = stageCompletedCount > 0 && !isStageComplete;

                return (
                  <div key={stage.id} className="relative group text-left">
                    {/* Stage Number Node on Timeline */}
                    <div
                      className={`absolute -left-5 sm:-left-8 top-1 w-6 h-6 rounded-full border-2 flex items-center justify-center font-mono text-[10px] font-bold transition-all ${
                        isStageComplete
                          ? "bg-[#10B981] border-[#10B981] text-white"
                          : isStageInProgress
                          ? "bg-[#5F4A8B] border-[#5F4A8B] text-white"
                          : "bg-[#FFFFFF] border-[#E6E1EC] text-[#575163]"
                      }`}
                    >
                      {isStageComplete ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : stage.stageNumber}
                    </div>

                    {/* Stage Card */}
                    <div className="p-4 sm:p-7 rounded-[22px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs hover:border-[#5F4A8B]/40 transition-all space-y-4 sm:space-y-5">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 pb-3.5 sm:pb-4 border-b border-[#F7F5F2]">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 mb-1.5">
                            <span className={`font-mono text-[10.5px] font-bold uppercase px-2 py-0.5 rounded-full border ${stageBadgeTone}`}>
                              STAGE {stage.stageNumber} &bull; {stage.type}
                            </span>
                            <span
                              className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                                isStageComplete
                                  ? "bg-[#ECF5F0] text-[#10B981] font-bold border border-[#ECFDF5]"
                                  : isStageInProgress
                                  ? "bg-[#E8DFF0] text-[#5F4A8B] font-bold border border-[#E6E1EC]"
                                  : "bg-[#F7F5F2] text-[#575163] border border-[#E6E1EC]"
                              }`}
                            >
                              {isStageComplete ? "Completed ✓" : isStageInProgress ? "In Progress" : "Upcoming Stage"}
                            </span>
                          </div>

                          <h3 className="text-xl font-bold text-[#28252D] m-0">
                            {stage.name}
                          </h3>
                          <p className="text-xs text-[#575163] mt-1 m-0">
                            {stage.description}
                          </p>
                        </div>

                        <span className="font-mono text-xs text-[#575163] shrink-0">
                          {stageCompletedCount} / {stageMilestones.length} Tasks
                        </span>
                      </div>

                      {/* Milestone Checklists */}
                      <div className="space-y-2.5">
                        <span className="text-[10px] font-mono font-bold text-[#575163] uppercase block">
                          ACTIONABLE MILESTONES (CLICK TO VERIFY):
                        </span>
                        {stageMilestones.map((m) => {
                          const isDone = !!completedMilestones[m.id];
                          return (
                            <div
                              key={m.id}
                              onClick={() => toggleMilestone(m.id)}
                              className={`p-3 rounded-xl border flex items-start gap-3 cursor-pointer transition-all ${
                                isDone
                                  ? "bg-[#ECFDF5]/50 border-[#ECFDF5]"
                                  : "bg-[#F7F5F2] border-[#E6E1EC] hover:border-[#5F4A8B]"
                              }`}
                            >
                              <div
                                className={`w-4 h-4 rounded mt-0.5 flex items-center justify-center shrink-0 transition-colors ${
                                  isDone
                                    ? "bg-[#10B981] text-white"
                                    : "border border-[#E6E1EC] bg-[#FFFFFF] group-hover:border-[#5F4A8B]"
                                }`}
                              >
                                {isDone && <Check className="w-3 h-3 stroke-[3]" />}
                              </div>
                              <span
                                className={`text-xs leading-relaxed ${
                                  isDone ? "text-[#28252D] line-through opacity-75" : "text-[#28252D] font-medium"
                                }`}
                              >
                                {m.text}
                              </span>
                            </div>
                          );
                        })}
                      </div>

                      {/* Recommended Capstone Project & Course Bridge */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                        {/* Capstone Deliverable */}
                        <div className="p-4 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] space-y-1.5">
                          <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase text-[#5F4A8B]">
                            <FolderGit2 className="w-3.5 h-3.5" />
                            <span>RECOMMENDED CAPSTONE PROJECT:</span>
                          </div>
                          <h4 className="text-xs font-bold text-[#28252D] m-0">
                            {stage.capstoneProject.title}
                          </h4>
                          <p className="text-[11px] text-[#575163] leading-relaxed m-0">
                            {stage.capstoneProject.description}
                          </p>
                          <span className="text-[10px] font-mono text-[#10B981] block pt-1 font-semibold">
                            Deliverable: {stage.capstoneProject.deliverable}
                          </span>
                        </div>

                        {/* Learning Course Link */}
                        <div className="p-4 rounded-xl bg-[#E8DFF0]/40 border border-[#E6E1EC] flex flex-col justify-between space-y-2">
                          <div className="space-y-1">
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] font-mono font-bold uppercase text-[#5F4A8B]">
                                LEARNING CURRICULUM:
                              </span>
                              <span className="text-[10px] font-mono text-[#575163]">
                                {stage.learningCourse.duration}
                              </span>
                            </div>
                            <h4 className="text-xs font-bold text-[#28252D] m-0">
                              {stage.learningCourse.title}
                            </h4>
                            <span className="text-[11px] text-[#575163] block">
                              Provider: {stage.learningCourse.provider}
                            </span>
                          </div>

                          <Link
                            href={stage.learningCourse.url}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#5F4A8B] hover:text-[#28252D] no-underline self-start pt-1"
                          >
                            <span>Open Learning Module</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════
            04. TAB: SKILL GAP INTELLIGENCE
           ══════════════════════════════════════════════════════════ */}
        {activeTab === "skill-gap" && (
          <div className="space-y-6">
            <div className="p-6 rounded-[22px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase text-[#5F4A8B] bg-[#E8DFF0] px-2.5 py-0.5 rounded-full border border-[#E6E1EC]">
                  Target Role: {activeRole.title}
                </span>
                <h2 className="text-2xl font-bold text-[#28252D] mt-2 mb-1">
                  Required Competency Gap Analysis
                </h2>
                <p className="text-xs text-[#575163] m-0 max-w-xl">
                  Grounded in your verified resume data and technical profile. Closing these gaps bridges your candidacy to recruiter shortlist thresholds.
                </p>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] shrink-0">
                <div className="text-right">
                  <span className="text-[10px] font-mono text-[#575163] uppercase block">Current Match</span>
                  <span className="text-xl font-mono font-bold text-[#5F4A8B]">
                    {roleStats.skillMatchScore}%
                  </span>
                </div>
                <div className="w-px h-8 bg-[#E8DFF0]" />
                <div>
                  <span className="text-[10px] font-mono text-[#575163] uppercase block">Gaps to Close</span>
                  <span className="text-xl font-mono font-bold text-[#B74747]">
                    {roleStats.missingSkills.length}
                  </span>
                </div>
              </div>
            </div>

            {/* Side-by-Side Comparison Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Left Column: Verified Current Skills */}
              <div className="p-6 rounded-[22px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC]">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                    <h3 className="font-bold text-sm text-[#28252D] m-0">
                      Verified Strengths ({roleStats.matchedSkills.length})
                    </h3>
                  </div>
                  <span className="text-[11px] font-mono text-[#10B981] bg-[#ECF5F0] px-2 py-0.5 rounded border border-[#ECFDF5]">
                    Verified
                  </span>
                </div>

                <p className="text-xs text-[#575163] m-0 leading-relaxed">
                  Competencies extracted from your verified resume projects, GitHub code, or assessment scores matching the {activeRole.title} specification.
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {roleStats.matchedSkills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 rounded-lg bg-[#ECF5F0] border border-[#ECFDF5] text-xs font-mono font-semibold text-[#10B981] flex items-center gap-1.5"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>{skill}</span>
                    </span>
                  ))}
                  {roleStats.matchedSkills.length === 0 && (
                    <span className="text-xs text-[#575163] italic">No verified skills match this role yet.</span>
                  )}
                </div>
              </div>

              {/* Right Column: Required Skills to Develop */}
              <div className="p-6 rounded-[22px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC]">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-[#B74747]" />
                    <h3 className="font-bold text-sm text-[#28252D] m-0">
                      Skills Requiring Development ({roleStats.missingSkills.length})
                    </h3>
                  </div>
                  <span className="text-[11px] font-mono text-[#B74747] bg-[#FDF0F0] px-2 py-0.5 rounded border border-[#F2D2D2]/50">
                    High Priority
                  </span>
                </div>

                <p className="text-xs text-[#575163] m-0 leading-relaxed">
                  Non-negotiable production requirements where your profile currently lacks verifiable project or assessment evidence.
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {roleStats.missingSkills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 rounded-lg bg-[#FDF0F0] border border-[#F2D2D2]/50 text-xs font-mono font-semibold text-[#B74747] flex items-center gap-1.5"
                    >
                      <span>{skill}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Actionable Learning Gaps Breakdown */}
            <div className="p-6 rounded-[22px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs space-y-4">
              <h3 className="font-bold text-base text-[#28252D] m-0">
                Recommended Actions to Bridge Gaps
              </h3>
              <p className="text-xs text-[#575163] m-0">
                Direct bridges to official documentation, verified courses, and architectural deliverables.
              </p>

              <div className="space-y-3 pt-2">
                {roleStats.missingSkills.map((gap, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-[#28252D]">{gap}</span>
                        <span className="text-[10px] font-mono text-[#B74747] bg-[#FDF0F0] px-2 py-0.5 rounded border border-[#F2D2D2]/50 font-semibold">
                          Priority {idx + 1}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#575163] mt-1 m-0">
                        Essential competency for {activeRole.title} senior candidate shortlisting.
                      </p>
                    </div>

                    <Link
                      href={activeRole.learningPathUrl}
                      className="px-3.5 py-1.5 rounded-lg bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-semibold inline-flex items-center gap-1 shrink-0 no-underline shadow-xs"
                    >
                      <span>Study in Learning Hub</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>

      {/* ── 05. ROLE OVERVIEW MODAL / DRAWER ── */}
      {inspectingRole && (
        <div className="fixed inset-0 z-50 bg-[#000000]/60  flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div className="bg-[#FFFFFF] rounded-[24px] border border-[#E6E1EC] shadow-2xl max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden text-left animate-in fade-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="p-6 border-b border-[#E6E1EC] flex items-start justify-between gap-4 bg-[#F7F5F2]">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-full bg-[#E8DFF0] text-[#5F4A8B] border border-[#E6E1EC]">
                    {inspectingRole.category}
                  </span>
                  <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-full bg-[#FFFFFF] text-[#575163] border border-[#E6E1EC]">
                    {inspectingRole.level}
                  </span>
                  <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-[#ECF5F0] text-[#10B981] border border-[#ECFDF5]">
                    {inspectingRole.salaryRange}
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-[#28252D] m-0">
                  {inspectingRole.title}
                </h2>
                <div className="flex items-center gap-2 text-xs text-[#575163] mt-1">
                  <span>Experience: {inspectingRole.experience}</span>
                  <span>&bull;</span>
                  <span>{inspectingRole.demandRating}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setInspectingRole(null)}
                className="p-2 rounded-full hover:bg-[#F7F5F2] text-[#575163] hover:text-[#28252D] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-6 text-xs text-[#28252D] leading-relaxed">
              {/* Overview */}
              <div>
                <h4 className="font-mono text-[11px] font-bold text-[#5F4A8B] uppercase tracking-wider mb-2">
                  1. ROLE OVERVIEW
                </h4>
                <p className="p-4 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] leading-relaxed m-0 text-xs text-[#575163]">
                  {inspectingRole.description}
                </p>
              </div>

              {/* Responsibilities */}
              <div>
                <h4 className="font-mono text-[11px] font-bold text-[#5F4A8B] uppercase tracking-wider mb-2">
                  2. TYPICAL PRODUCTION RESPONSIBILITIES
                </h4>
                <ul className="space-y-1.5 list-none p-0 m-0">
                  {inspectingRole.responsibilities.map((r, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#5F4A8B] mt-1.5 shrink-0" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Skills (Technical & Professional) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] space-y-2">
                  <h5 className="font-mono text-[10px] font-bold uppercase text-[#28252D] m-0">
                    REQUIRED TECHNICAL SKILLS
                  </h5>
                  <div className="flex flex-wrap gap-1.5">
                    {inspectingRole.requiredTechnicalSkills.map((s, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded bg-[#FFFFFF] border border-[#E6E1EC] text-[10.5px] font-mono text-[#5F4A8B] font-semibold"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] space-y-2">
                  <h5 className="font-mono text-[10px] font-bold uppercase text-[#28252D] m-0">
                    PROFESSIONAL COMPETENCIES
                  </h5>
                  <ul className="space-y-1 list-none p-0 m-0 text-[11px] text-[#575163]">
                    {inspectingRole.requiredProfessionalSkills.map((s, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-[#5F4A8B]">&bull;</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Education & Experience */}
              <div className="p-4 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] space-y-1">
                <h5 className="font-mono text-[10px] font-bold uppercase text-[#575163] m-0">
                  EDUCATION & QUALIFICATION REQUIREMENTS:
                </h5>
                <p className="text-xs text-[#28252D] m-0 font-medium">
                  {inspectingRole.education}
                </p>
              </div>

              {/* Career Progression Ladder */}
              <div>
                <h4 className="font-mono text-[11px] font-bold text-[#5F4A8B] uppercase tracking-wider mb-2">
                  3. CAREER PROGRESSION LADDER
                </h4>
                <div className="flex items-center gap-2 overflow-x-auto pb-2">
                  {inspectingRole.progression.map((step, idx) => (
                    <React.Fragment key={idx}>
                      <div className="px-3 py-1.5 rounded-lg bg-[#F7F5F2] border border-[#E6E1EC] text-xs font-semibold text-[#28252D] shrink-0">
                        {step}
                      </div>
                      {idx < inspectingRole.progression.length - 1 && (
                        <ArrowRight className="w-3.5 h-3.5 text-[#575163] shrink-0" />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {/* Related Roles & Learning */}
              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#575163]">
                <div>
                  <span className="font-mono font-bold uppercase text-[#575163] text-[10px] block">
                    RELATED ROLES:
                  </span>
                  <span>{inspectingRole.relatedRoles.join(", ")}</span>
                </div>

                <Link
                  href={inspectingRole.learningPathUrl}
                  className="text-xs font-semibold text-[#5F4A8B] hover:underline inline-flex items-center gap-1"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{inspectingRole.learningPathTitle}</span>
                </Link>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="p-4 sm:p-6 border-t border-[#E6E1EC] bg-[#F7F5F2] flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setInspectingRole(null)}
                className="px-4 py-2 rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] text-xs font-semibold text-[#575163] hover:text-[#28252D] cursor-pointer"
              >
                Close Overview
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    handleSelectActiveRole(inspectingRole);
                    setInspectingRole(null);
                  }}
                  className="px-4 py-2 rounded-lg border border-[#5F4A8B] bg-[#FFFFFF] text-[#5F4A8B] text-xs font-semibold hover:bg-[#E8DFF0] transition-colors cursor-pointer"
                >
                  Set as Active Target
                </button>

                <button
                  type="button"
                  onClick={() => {
                    handleSelectActiveRole(inspectingRole);
                    setInspectingRole(null);
                    handleTabSwitch("roadmap");
                  }}
                  className="px-4 py-2 rounded-lg bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm cursor-pointer"
                >
                  <span>Build Roadmap for this Role</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      </>
  );

  if (embedded) {
    return innerContent;
  }

  return (
    <HirevixAppShell
      nextBestActionProps={{
        actionText: `Advance your ${activeRole.title} roadmap: Complete ${activeRole.roadmapStages[0]?.milestones[0]?.text || "next milestone"}.`,
        impactLabel: `${roleStats.completedCount} of ${roleStats.totalMilestones} Verified`,
        ctaText: "View Roadmap",
        ctaHref: "/career?tab=roadmap",
        module: "career",
      }}
    >
      {innerContent}
    </HirevixAppShell>
  );
}

export default CareerWorkspaceHub;
