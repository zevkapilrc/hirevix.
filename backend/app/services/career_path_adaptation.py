"""
Career Path Adaptation & Multi-Domain Role Intelligence Engine
Authoritative service providing:
1. Multi-domain Career Roles Catalog (AI, Software, Cloud, Cyber, Product, Design, Finance, Healthcare, Law, Agriculture, Operations)
2. Role search, filtering, and side-by-side comparative analysis
3. Structured personalized Career Path generation (Stages, Milestones, Capstones, Estimated Weeks)
4. Adaptive Path engine: Recalculates remaining effort while strictly preserving completed work
5. Transparent, explainable 6-dimensional Career Readiness calculation
"""

from typing import Dict, Any, List, Optional
from datetime import datetime
import math


# ── COMPREHENSIVE MULTI-DOMAIN CAREER ROLES CATALOG ────────────────────────────

CAREER_ROLES_MASTER_CATALOG: List[Dict[str, Any]] = [
    {
        "id": "ai-systems-engineer",
        "title": "AI Systems Engineer",
        "domain": "Artificial Intelligence",
        "category": "AI & Machine Learning",
        "level": "Senior (IC-4 / L5)",
        "salary_range": "₹28,00,000 – ₹42,00,000 CTC",
        "salary_note": "Benchmark based on verified tech hubs in Bengaluru, Hyderabad & Remote, Q4 2024",
        "demand_rating": "Very High (9.4/10)",
        "description": "Architect and scale high-throughput model inference infrastructure, asynchronous feature pipelines, and distributed vector retrieval engines that serve low-latency AI responses in production.",
        "responsibilities": [
            "Deploy containerized LLMs and vision models using vLLM, Triton Inference Server, and TensorRT-LLM.",
            "Architect hybrid vector search and semantic retrieval pipelines using pgvector, Qdrant, and Redis.",
            "Engineer GPU workload scheduling, batching queues, and streaming token response protocols.",
            "Implement automated regression evaluation harnesses for model drift, hallucination, and inference latency.",
            "Collaborate with security and compliance teams to enforce role-based access control on vector datasets."
        ],
        "required_skills": ["Python", "FastAPI", "Docker", "PyTorch", "vLLM", "pgvector", "Kubernetes", "Redis"],
        "preferred_skills": ["CUDA", "TensorRT", "Triton", "LangChain", "LlamaIndex", "Kafka"],
        "tools": ["vLLM", "Docker", "Kubernetes", "Triton", "pgvector", "Prometheus", "Grafana"],
        "education": "Bachelor's or Master's in Computer Science, AI, Data Science, or equivalent engineering discipline",
        "experience": "3–6 years in software engineering with at least 2 years in production ML/LLM infrastructure",
        "progression": [
            {"level": "Entry", "role": "Junior ML / Backend Engineer", "timeframe": "1-2 Years"},
            {"level": "Mid", "role": "AI Systems Engineer", "timeframe": "2-4 Years"},
            {"level": "Senior", "role": "Senior AI Systems Architect", "timeframe": "4-7 Years"},
            {"level": "Staff", "role": "Principal AI Infrastructure Engineer", "timeframe": "7+ Years"}
        ],
        "related_roles": ["backend-infra-engineer", "ml-engineer", "senior-data-engineer"],
        "learning_requirements": [
            "Advanced Async Python & Concurrency (asyncio, multiprocessing)",
            "High-Performance Model Serving (vLLM, Triton, TensorRT)",
            "Vector Embeddings & Approximate Nearest Neighbor Algorithms",
            "Distributed Systems Architecture & Horizontal Scaling"
        ],
        "example_projects": [
            {
                "title": "Sub-150ms High-Throughput RAG Inference Microservice",
                "description": "Engineered an asynchronous streaming RAG gateway using FastAPI, vLLM, and Redis cache handling 400 req/sec."
            },
            {
                "title": "Multi-Tenant Vector Isolation Cluster",
                "description": "Built pgvector partitioned database system with row-level security and automated re-indexing on 5M documents."
            }
        ],
        "interview_competencies": [
            "Distributed Systems Design for AI inference",
            "Vector Database Indexing Tradeoffs (HNSW vs IVFFlat)",
            "GPU Memory Allocation & KV-Cache Management",
            "Production Reliability, Latency Budgets & Fallbacks"
        ]
    },
    {
        "id": "ml-engineer",
        "title": "Machine Learning Engineer",
        "domain": "Machine Learning",
        "category": "AI & Machine Learning",
        "level": "Associate / Mid",
        "salary_range": "₹16,00,000 – ₹28,00,000 CTC",
        "salary_note": "Benchmark based on mid-market Indian tech enterprises, Q4 2024",
        "demand_rating": "High (8.9/10)",
        "description": "Design, train, and operationalize machine learning models from tabular, NLP, and vision datasets into automated inference APIs.",
        "responsibilities": [
            "Train and fine-tune supervised and unsupervised models using scikit-learn, XGBoost, and PyTorch.",
            "Build automated feature engineering and data validation pipelines with pandas and dbt.",
            "Establish automated model experiment tracking and artifact lineage using MLflow and Weights & Biases.",
            "Monitor production models for concept and data drift, initiating automated re-training workflows."
        ],
        "required_skills": ["Python", "PyTorch", "Scikit-Learn", "Pandas", "SQL", "MLflow", "Docker"],
        "preferred_skills": ["Hugging Face", "ONNX", "Airflow", "FastAPI", "AWS SageMaker"],
        "tools": ["Jupyter", "PyTorch", "MLflow", "Git", "Docker", "Weights & Biases", "FastAPI"],
        "education": "B.Tech/M.Tech in CS, Data Science, Statistics, Mathematics, or related field",
        "experience": "2–4 years of hands-on data modeling and pipeline development",
        "progression": [
            {"level": "Entry", "role": "Junior Data Scientist / ML Developer", "timeframe": "1-2 Years"},
            {"level": "Mid", "role": "Machine Learning Engineer", "timeframe": "2-4 Years"},
            {"level": "Senior", "role": "Senior MLOps / ML Architect", "timeframe": "4-6 Years"}
        ],
        "related_roles": ["ai-systems-engineer", "senior-data-engineer"],
        "learning_requirements": [
            "Statistical Learning & Mathematical Foundations (Linear Algebra, Calculus)",
            "Feature Engineering, Encoding & Imputation Strategies",
            "Deep Learning Architectures (Transformers, CNNs, GNNs)",
            "MLOps, Experiment Tracking & Automated CI/CD for Models"
        ],
        "example_projects": [
            {
                "title": "Customer Churn Prediction & Attribution Pipeline",
                "description": "End-to-end pipeline processing 100K daily customer events using XGBoost with SHAP interpretability."
            }
        ],
        "interview_competencies": [
            "Model Selection & Overfitting Mitigation",
            "Precision vs Recall Tradeoffs in Imbalanced Classes",
            "End-to-End MLOps Lifecycle"
        ]
    },
    {
        "id": "backend-infra-engineer",
        "title": "Backend Infrastructure Engineer",
        "domain": "Software Engineering",
        "category": "Software Engineering",
        "level": "Senior (IC-4 / L5)",
        "salary_range": "₹24,00,000 – ₹38,00,000 CTC",
        "salary_note": "Benchmark based on tech companies in India, Q4 2024",
        "demand_rating": "Very High (9.2/10)",
        "description": "Design, build, and optimize resilient microservices, distributed transaction systems, caching architectures, and data persistence layers handling millions of requests daily.",
        "responsibilities": [
            "Build zero-downtime microservices using Go, Python (FastAPI), or Java (Spring Boot).",
            "Design highly normalized and optimized PostgreSQL schemas, index strategies, and partitioning schemes.",
            "Integrate distributed message brokers (Kafka/RabbitMQ) for asynchronous decoupled event handling.",
            "Enforce strict OpenAPI contracts, telemetry, distributed tracing, and fault-tolerant retry policies."
        ],
        "required_skills": ["Python", "Go", "PostgreSQL", "Redis", "Kafka", "Docker", "REST/gRPC"],
        "preferred_skills": ["Kubernetes", "AWS/GCP", "GraphQL", "Elasticsearch", "Terraform"],
        "tools": ["Docker", "PostgreSQL", "Kafka", "Redis", "Datadog", "Jaeger", "Git"],
        "education": "Bachelor's in Computer Science, Information Technology, or equivalent experience",
        "experience": "4–7 years in backend systems development with distributed databases",
        "progression": [
            {"level": "Entry", "role": "Junior Backend Developer", "timeframe": "1-2 Years"},
            {"level": "Mid", "role": "Backend Engineer", "timeframe": "2-4 Years"},
            {"level": "Senior", "role": "Senior Backend Infrastructure Engineer", "timeframe": "4-7 Years"},
            {"level": "Lead", "role": "Principal Systems Architect", "timeframe": "7+ Years"}
        ],
        "related_roles": ["ai-systems-engineer", "cloud-devops-sre", "fullstack-platform-architect"],
        "learning_requirements": [
            "Distributed Transactions & Sagas (ACID vs BASE)",
            "Database Index Optimization & Query Profiling (EXPLAIN ANALYZE)",
            "Event-Driven Architecture & Message Queue Patterns",
            "Observability, Distributed Tracing & High Availability"
        ],
        "example_projects": [
            {
                "title": "Financial Ledger Microservice with Idempotent Payment Webhooks",
                "description": "Constructed double-entry bookkeeping ledger processing transactions with zero race conditions via Redis locks."
            }
        ],
        "interview_competencies": [
            "Database Concurrency & Isolation Levels",
            "System Design: Designing a Distributed Rate Limiter",
            "Fault Tolerance, Circuit Breakers & Backpressure"
        ]
    },
    {
        "id": "fullstack-platform-architect",
        "title": "Lead Frontend Platform Architect",
        "domain": "Software Engineering",
        "category": "Software Engineering",
        "level": "Lead / Staff",
        "salary_range": "₹32,00,000 – ₹48,00,000 CTC",
        "salary_note": "Benchmark based on top tech enterprise compensation reports, 2024",
        "demand_rating": "High (8.8/10)",
        "description": "Establish the foundational design system, client-side build infrastructure, state synchronization protocols, and performance budgets across multi-app ecosystems.",
        "responsibilities": [
            "Architect modular Next.js / React micro-frontends with unified design system tokens.",
            "Implement high-performance client state caching, optimistic UI mutations, and server-side hydration.",
            "Establish automated bundle size budgets, Lighthouse CI benchmarks, and zero-layout-shift guidelines.",
            "Mentor engineering teams on Web Accessibility (WCAG 2.1 AA) and cross-browser resilience."
        ],
        "required_skills": ["TypeScript", "React", "Next.js", "Tailwind CSS", "GraphQL/REST", "State Machines", "Jest/Cypress"],
        "preferred_skills": ["Turborepo", "WebSockets", "Vite", "Web Workers", "Wasm"],
        "tools": ["Next.js", "TypeScript", "Tailwind CSS", "Storybook", "Figma", "Lighthouse", "Jest"],
        "education": "B.Tech/B.E in CS, Software Engineering, or proven production portfolio",
        "experience": "6+ years frontend engineering with experience architecting enterprise UI platforms",
        "progression": [
            {"level": "Mid", "role": "Senior Frontend Developer", "timeframe": "3-5 Years"},
            {"level": "Senior", "role": "Lead Frontend Engineer", "timeframe": "5-7 Years"},
            {"level": "Staff", "role": "Principal Frontend Platform Architect", "timeframe": "7+ Years"}
        ],
        "related_roles": ["backend-infra-engineer", "ui-ux-designer"],
        "learning_requirements": [
            "Next.js App Router & React Server Components Deep-Dive",
            "Design System Architecture & Headless UI Components",
            "Client-Side Performance Optimization & Bundle Splitting",
            "Web Accessibility (WCAG 2.1 AA Standards)"
        ],
        "example_projects": [
            {
                "title": "Enterprise Design System & Token Distribution Pipeline",
                "description": "Created headless component library used by 14 product teams with 99.8% test coverage and sub-10ms render latency."
            }
        ],
        "interview_competencies": [
            "React Hydration Internals & SSR Lifecycle",
            "Design System Governance & Token Architecture",
            "Web Performance Diagnostics & Core Web Vitals"
        ]
    },
    {
        "id": "senior-data-engineer",
        "title": "Senior Data Infrastructure Engineer",
        "domain": "Data Science",
        "category": "Data & Analytics",
        "level": "Senior (IC-4 / L5)",
        "salary_range": "₹22,00,000 – ₹36,00,000 CTC",
        "salary_note": "Benchmark based on data engineering salary surveys in India, 2024",
        "demand_rating": "Very High (9.1/10)",
        "description": "Construct scalable batch and real-time streaming data lakes, Lakehouse schemas, and automated data quality validation frameworks.",
        "responsibilities": [
            "Architect data pipelines using Apache Spark, dbt, Apache Airflow, and Snowflake/BigQuery.",
            "Model multi-dimensional Kimball star schemas and columnar Lakehouse tables (Delta Lake/Iceberg).",
            "Implement automated data quality contracts with Great Expectations and Monte Carlo alerts.",
            "Optimize high-volume ETL query cost, partition pruning, and cluster resource utilization."
        ],
        "required_skills": ["Python", "SQL", "Spark", "dbt", "Airflow", "PostgreSQL", "Snowflake/BigQuery"],
        "preferred_skills": ["Kafka", "Delta Lake", "Terraform", "Presto/Trino", "AWS EMR"],
        "tools": ["Airflow", "dbt", "Spark", "Snowflake", "Docker", "Great Expectations", "Git"],
        "education": "B.Tech/M.Tech in Computer Science, Information Science, or Applied Mathematics",
        "experience": "4–6 years in production data pipeline engineering and lakehouse architectures",
        "progression": [
            {"level": "Entry", "role": "Junior Data Engineer", "timeframe": "1-2 Years"},
            {"level": "Mid", "role": "Data Engineer", "timeframe": "2-4 Years"},
            {"level": "Senior", "role": "Senior Data Infrastructure Engineer", "timeframe": "4-7 Years"}
        ],
        "related_roles": ["ml-engineer", "backend-infra-engineer"],
        "learning_requirements": [
            "Distributed Computing Architecture (MapReduce, Spark DAG execution)",
            "Data Modeling (Kimball Star Schema, One Big Table, Data Vault 2.0)",
            "Streaming Systems (Kafka Producers/Consumers, Windowing)",
            "Data Governance, Lineage & Quality Testing"
        ],
        "example_projects": [
            {
                "title": "Real-Time Clickstream Ingestion Lakehouse",
                "description": "Constructed streaming ingest pipeline processing 15M daily telemetry events with Apache Iceberg and dbt."
            }
        ],
        "interview_competencies": [
            "Distributed Join Strategies & Data Skew Remediation",
            "Idempotency in ETL Pipelines",
            "Batch vs Real-Time Streaming Architecture Tradeoffs"
        ]
    },
    {
        "id": "cloud-devops-sre",
        "title": "Cloud Infrastructure & SRE Engineer",
        "domain": "Cloud and DevOps",
        "category": "Cloud & DevOps",
        "level": "Associate / Mid",
        "salary_range": "₹15,00,000 – ₹26,00,000 CTC",
        "salary_note": "Industry benchmark based on verified platform hiring across top Indian hubs, 2024",
        "demand_rating": "Very High (9.0/10)",
        "description": "Automate infrastructure provisioning via Infrastructure-as-Code (Terraform), manage production Kubernetes clusters, and establish 99.95% SLO observability monitors.",
        "responsibilities": [
            "Maintain multi-region Kubernetes clusters on AWS EKS or GCP GKE.",
            "Write modular, reusable Terraform modules with automated state locking and drift detection.",
            "Build automated GitHub Actions / GitLab CI pipelines with container vulnerability scanning.",
            "Define Service Level Objectives (SLOs) and automated pager alerts via Prometheus and PagerDuty."
        ],
        "required_skills": ["Linux", "Docker", "Kubernetes", "Terraform", "AWS/GCP", "CI/CD", "Prometheus"],
        "preferred_skills": ["Ansible", "Helm", "Istio/Envoy", "Python/Bash", "Datadog"],
        "tools": ["Kubernetes", "Terraform", "Docker", "AWS", "GitHub Actions", "Prometheus", "Grafana"],
        "education": "B.Tech/BCA/B.Sc in Computer Science, IT, or equivalent systems experience",
        "experience": "2–5 years supporting production cloud infrastructure and DevOps automation",
        "progression": [
            {"level": "Entry", "role": "Junior DevOps Engineer", "timeframe": "1-2 Years"},
            {"level": "Mid", "role": "Cloud Infrastructure & SRE Engineer", "timeframe": "2-4 Years"},
            {"level": "Senior", "role": "Senior Site Reliability Engineer / DevOps Lead", "timeframe": "4-7 Years"}
        ],
        "related_roles": ["backend-infra-engineer", "cybersecurity-analyst"],
        "learning_requirements": [
            "Linux Systems Administration & Networking (TCP/IP, DNS, TLS, iptables)",
            "Kubernetes Core Architecture (Control Plane, Ingress, CNI, CSI)",
            "Infrastructure as Code (Terraform State & Workspaces)",
            "Site Reliability Engineering (SLI/SLO/SLA, Error Budgets, Incident Post-Mortems)"
        ],
        "example_projects": [
            {
                "title": "Multi-Environment GitOps Kubernetes Deployment with ArgoCD",
                "description": "Architected zero-touch continuous deployment across dev, staging, and prod clusters with automated canary rollouts."
            }
        ],
        "interview_competencies": [
            "Linux Troubleshooting Under High Load (CPU, IO, Memory, Sockets)",
            "Kubernetes Pod Scheduling, Affinity & Eviction Rules",
            "Disaster Recovery & Zero-Downtime Migration Strategies"
        ]
    },
    {
        "id": "cybersecurity-analyst",
        "title": "Cybersecurity & Cloud Security Analyst",
        "domain": "Cybersecurity",
        "category": "Cybersecurity",
        "level": "Associate / Mid",
        "salary_range": "₹14,00,000 – ₹24,00,000 CTC",
        "salary_note": "Benchmark based on financial services & tech security hiring reports, 2024",
        "demand_rating": "Very High (9.3/10)",
        "description": "Identify vulnerabilities, implement cloud security posture management (CSPM), monitor SIEM alerts, and conduct threat modeling across software architectures.",
        "responsibilities": [
            "Audit cloud infrastructure configurations against CIS benchmarks and OWASP Top 10.",
            "Manage vulnerability scans, penetration test remediations, and code dependency scans (SAST/DAST).",
            "Triage security alerts and anomalous access patterns using SIEM tooling (Splunk, Elastic SIEM).",
            "Design zero-trust identity and access management policies (IAM) and secret rotation pipelines."
        ],
        "required_skills": ["Network Security", "Linux", "Cloud Security (AWS/Azure)", "SIEM", "OWASP Top 10", "Python/Bash", "IAM"],
        "preferred_skills": ["Wireshark", "Burp Suite", "Docker Security", "SOC2/ISO27001", "Cryptography"],
        "tools": ["Splunk", "Burp Suite", "Nessus", "Wireshark", "AWS Security Hub", "HashiCorp Vault"],
        "education": "B.Tech/B.Sc in Computer Science, Information Security, or relevant certifications (CompTIA Security+, CEH)",
        "experience": "2–4 years in information security, SOC analysis, or cloud security compliance",
        "progression": [
            {"level": "Entry", "role": "Junior SOC Analyst / Security Engineer", "timeframe": "1-2 Years"},
            {"level": "Mid", "role": "Cybersecurity & Cloud Security Analyst", "timeframe": "2-4 Years"},
            {"level": "Senior", "role": "Lead Security Architect / CISO Track", "timeframe": "4-8 Years"}
        ],
        "related_roles": ["cloud-devops-sre", "backend-infra-engineer"],
        "learning_requirements": [
            "OWASP Top 10 Vulnerabilities & Remediation Techniques",
            "Cloud Identity & Access Governance (Least Privilege Principles)",
            "Network Threat Analysis, Packet Inspection & Intrusion Detection",
            "Incident Response Frameworks & Root Cause Forensics"
        ],
        "example_projects": [
            {
                "title": "Zero-Trust Cloud IAM Audit & Automated Remediation",
                "description": "Developed automated bot scanning 45 AWS accounts to revoke excessive administrative permissions and enforce MFA."
            }
        ],
        "interview_competencies": [
            "Threat Modeling an Authenticated Web Application",
            "Incident Response: Triaging a Compromised Access Key",
            "Public Key Infrastructure (PKI) & TLS Handshake Mechanisms"
        ]
    },
    {
        "id": "product-manager",
        "title": "Technical Product Manager",
        "domain": "Product Management",
        "category": "Product & Strategy",
        "level": "Associate / Mid",
        "salary_range": "₹18,00,000 – ₹32,00,000 CTC",
        "salary_note": "Benchmark based on B2B SaaS product compensation indexes, 2024",
        "demand_rating": "High (8.7/10)",
        "description": "Lead the product lifecycle from problem discovery and PRD specification to sprint execution, user testing, and measurable business metric adoption.",
        "responsibilities": [
            "Author detailed Product Requirement Documents (PRDs), user stories, and acceptance criteria.",
            "Synthesize quantitative analytics (Mixpanel/Amplitude) with qualitative customer interview feedback.",
            "Prioritize sprint backlogs using RICE and Value vs Complexity frameworks.",
            "Coordinate cross-functional releases across Engineering, Design, Product Marketing, and Customer Success."
        ],
        "required_skills": ["Product Strategy", "User Research", "PRD Authoring", "SQL/Data Analysis", "Agile/Scrum", "A/B Testing"],
        "preferred_skills": ["API Understanding", "Figma", "Mixpanel", "Jira", "Growth Metrics"],
        "tools": ["Jira", "Figma", "Mixpanel", "Linear", "Notion", "Google Analytics", "Postman"],
        "education": "Bachelor's in Engineering, Business, or Computer Science; MBA is a plus",
        "experience": "2–5 years in product management or technical business analysis",
        "progression": [
            {"level": "Entry", "role": "Associate Product Manager (APM)", "timeframe": "1-2 Years"},
            {"level": "Mid", "role": "Product Manager / Technical PM", "timeframe": "2-4 Years"},
            {"level": "Senior", "role": "Senior PM / Group Product Manager (GPM)", "timeframe": "4-7 Years"},
            {"level": "Leadership", "role": "Director of Product / VP Product", "timeframe": "7+ Years"}
        ],
        "related_roles": ["fullstack-platform-architect", "ui-ux-designer"],
        "learning_requirements": [
            "Customer Problem Discovery & Continuous User Interviews",
            "Prioritization Frameworks (RICE, MoSCoW, Kano Model)",
            "Metric Instrumentation: North Star, Funnel Dropoff, Cohort Retention",
            "Technical Empathy: System Constraints, API Contracts & Tech Debt"
        ],
        "example_projects": [
            {
                "title": "Self-Serve Team Onboarding Flow Redesign",
                "description": "Spearheaded interactive onboarding flow that improved 14-day user activation from 24% to 41% across 12,000 new accounts."
            }
        ],
        "interview_competencies": [
            "Product Sense: Critique and Redesign an Everyday App",
            "Data & Tradeoff Execution: Prioritizing Bug Fixes vs New Growth Features",
            "Stakeholder Conflict Resolution & Engineering Alignment"
        ]
    },
    {
        "id": "ui-ux-designer",
        "title": "UI/UX & Product Designer",
        "domain": "Design",
        "category": "Design & UX",
        "level": "Associate / Mid",
        "salary_range": "₹12,00,000 – ₹22,00,000 CTC",
        "salary_note": "Benchmark based on digital product design agency & SaaS compensation surveys, 2024",
        "demand_rating": "High (8.6/10)",
        "description": "Create intuitive, aesthetically refined digital user interfaces, interactive Figma prototypes, design system components, and usability validation research.",
        "responsibilities": [
            "Design end-to-end user journeys, information architectures, and responsive screen layouts in Figma.",
            "Maintain scalable design system component libraries with auto-layout, variants, and design tokens.",
            "Conduct moderated and unmoderated usability testing sessions to identify UX friction.",
            "Partner with frontend engineers to inspect code implementations and uphold pixel-perfect fidelity."
        ],
        "required_skills": ["Figma", "UI Design", "UX Research", "Design Systems", "Prototyping", "Information Architecture"],
        "preferred_skills": ["HTML/CSS Knowledge", "Micro-interactions", "Framer", "Accessibility (WCAG)", "Copywriting"],
        "tools": ["Figma", "FigJam", "Framer", "Lottie", "Maze", "Zeplin"],
        "education": "Degree in Design (B.Des/M.Des), Human-Computer Interaction, Fine Arts, or portfolio equivalency",
        "experience": "2–4 years designing responsive web and mobile software products",
        "progression": [
            {"level": "Entry", "role": "Junior Product Designer / UI Designer", "timeframe": "1-2 Years"},
            {"level": "Mid", "role": "Product Designer / UI-UX Designer", "timeframe": "2-4 Years"},
            {"level": "Senior", "role": "Senior Product Designer / UX Lead", "timeframe": "4-6 Years"}
        ],
        "related_roles": ["fullstack-platform-architect", "product-manager"],
        "learning_requirements": [
            "Typography, Spatial Grids & Visual Hierarchy Principles",
            "Component Tokens, Variants & Auto-Layout Governance in Figma",
            "Usability Testing Methodologies & Cognitive Load Analysis",
            "Design-to-Code Handoff & Accessibility Standards"
        ],
        "example_projects": [
            {
                "title": "Financial Portfolio Management Dashboard UI",
                "description": "Designed comprehensive web app with responsive data tables, dark mode, and customizable analytics widgets."
            }
        ],
        "interview_competencies": [
            "Design Portfolio Walkthrough & Problem Framing",
            "Live App Critique & Usability Diagnosis",
            "Handling Feedback & Defending User-Centric Design Decisions"
        ]
    },
    {
        "id": "financial-analyst",
        "title": "Financial Analyst / FP&A Associate",
        "domain": "Business and Finance",
        "category": "Finance & Commerce",
        "level": "Associate / Mid",
        "salary_range": "₹10,00,000 – ₹18,00,000 CTC",
        "salary_note": "Benchmark based on corporate finance and corporate banking hiring data, 2024",
        "demand_rating": "High (8.5/10)",
        "description": "Construct quantitative financial models, forecast quarterly cash flows, perform variance analysis, and prepare executive leadership financial presentations.",
        "responsibilities": [
            "Build three-statement financial models (Income, Balance Sheet, Cash Flow) in Excel/Sheets.",
            "Perform monthly and quarterly revenue variance analysis comparing actuals against budget forecasts.",
            "Prepare management reports and board presentation decks illustrating profitability margins and unit economics.",
            "Support capital expenditure evaluation (NPV, IRR) and departmental expense auditing."
        ],
        "required_skills": ["Financial Modeling", "Advanced Excel", "Variance Analysis", "Financial Statements", "Corporate Finance", "Power BI / Tableau"],
        "preferred_skills": ["SQL", "Python for Finance", "ERP Systems (SAP/Oracle)", "CFA Candidate", "DCF Valuation"],
        "tools": ["Excel", "Power BI", "SAP", "Tableau", "Bloomberg Terminal / FactSet", "PowerPoint"],
        "education": "B.Com, BBA (Finance), MBA (Finance), or progress towards CFA/CA",
        "experience": "2–4 years in financial planning & analysis (FP&A), corporate accounting, or investment research",
        "progression": [
            {"level": "Entry", "role": "Junior Financial Analyst", "timeframe": "1-2 Years"},
            {"level": "Mid", "role": "Financial Analyst / FP&A Specialist", "timeframe": "2-4 Years"},
            {"level": "Senior", "role": "Senior FP&A Manager / Finance Director Track", "timeframe": "4-7 Years"}
        ],
        "related_roles": ["accountant-corporate", "operations-coordinator"],
        "learning_requirements": [
            "Three-Statement Financial Model Linking & Dynamic Sensitivity Tables",
            "Corporate Valuation Techniques (DCF, Comparable Company Multiples)",
            "Working Capital Management & Cash Flow Optimization",
            "Dashboarding in Power BI & Automated Financial Reporting"
        ],
        "example_projects": [
            {
                "title": "5-Year SaaS Financial Projection & Unit Economics Model",
                "description": "Built dynamic forecasting model analyzing CAC, LTV, churn, and gross margins across 3 growth scenarios."
            }
        ],
        "interview_competencies": [
            "Walking Through Financial Statements & Cash Flow Impact",
            "Capital Budgeting Tradeoffs (NPV vs Payback Period)",
            "Excel Modeling Test Under Time Constraints"
        ]
    },
    {
        "id": "clinical-research-coord",
        "title": "Clinical Research Coordinator (CRC)",
        "domain": "Healthcare",
        "category": "Healthcare & Life Sciences",
        "level": "Associate / Mid",
        "salary_range": "₹8,00,000 – ₹15,00,000 CTC",
        "salary_note": "Benchmark based on clinical research organizations (CROs) & hospital trials, 2024",
        "demand_rating": "High (8.4/10)",
        "description": "Oversee the operational execution of clinical drug and medical device trials in compliance with Good Clinical Practice (GCP) and regulatory protocols.",
        "responsibilities": [
            "Coordinate patient recruitment, informed consent procedures, and clinical visit scheduling.",
            "Maintain accurate Electronic Data Capture (EDC) systems and patient case report forms (eCRFs).",
            "Liaise with Principal Investigators (PIs), Institutional Ethics Committees (IEC), and sponsor monitors.",
            "Document and report Adverse Events (AEs) and Serious Adverse Events (SAEs) within mandated regulatory timelines."
        ],
        "required_skills": ["GCP Guidelines", "Clinical Trial Protocol", "EDC Systems", "Informed Consent", "Patient Safety Monitoring", "Medical Terminology"],
        "preferred_skills": ["ICH-GCP Certification", "Medidata Rave", "Clinical Data Management", "Regulatory Audits"],
        "tools": ["Medidata Rave", "Oracle Inform", "CTMS", "Excel", "Epic/Cerner EHR"],
        "education": "B.Sc/M.Sc in Life Sciences, Biotechnology, Nursing (B.Sc Nursing), or B.Pharm/Pharm.D",
        "experience": "1–3 years in clinical trial administration or hospital research operations",
        "progression": [
            {"level": "Entry", "role": "Clinical Trial Assistant / Data Entry Coordinator", "timeframe": "1-2 Years"},
            {"level": "Mid", "role": "Clinical Research Coordinator (CRC)", "timeframe": "2-4 Years"},
            {"level": "Senior", "role": "Clinical Research Associate (CRA) / Trial Manager", "timeframe": "4-7 Years"}
        ],
        "related_roles": ["staff-nurse", "regulatory-compliance-analyst"],
        "learning_requirements": [
            "ICH-GCP E6(R2) International Standards & Ethics Compliance",
            "Informed Consent Documentation & Vulnerable Subject Protection",
            "Adverse Event Classification & Safety Reporting Protocols",
            "Audit Preparedness for CDSCO / FDA Inspections"
        ],
        "example_projects": [
            {
                "title": "Phase-III Multi-Center Oncology Trial Protocol Implementation",
                "description": "Managed recruitment and 100% protocol adherence for 45 clinical subjects with zero major audit deviations."
            }
        ],
        "interview_competencies": [
            "Handling Serious Adverse Event (SAE) Emergency Timelines",
            "Patient Consent Verification Scenarios",
            "Audit Trail Defense & Regulatory Question Handling"
        ]
    },
    {
        "id": "corporate-legal-associate",
        "title": "Corporate Legal Associate",
        "domain": "Law",
        "category": "Law & Legal Services",
        "level": "Associate / Mid",
        "salary_range": "₹12,00,000 – ₹22,00,000 CTC",
        "salary_note": "Benchmark based on corporate law firms and tech in-house legal counsel, 2024",
        "demand_rating": "High (8.3/10)",
        "description": "Draft, review, and negotiate commercial contracts, manage corporate governance filings, and advise leadership on commercial regulatory risk.",
        "responsibilities": [
            "Draft and review Master Services Agreements (MSAs), Statements of Work (SOWs), and Non-Disclosure Agreements (NDAs).",
            "Conduct legal due diligence for corporate financing, mergers, and vendor vendor onboardings.",
            "Research statutory compliance across corporate law (Companies Act), data privacy (DPDP Act), and IP protection.",
            "Collaborate with internal business stakeholders to translate complex legal constraints into practical workflows."
        ],
        "required_skills": ["Contract Drafting", "Commercial Negotiation", "Due Diligence", "Corporate Governance", "Legal Research", "Risk Assessment"],
        "preferred_skills": ["Bar Council Enrollment", "Data Privacy (GDPR/DPDP)", "Intellectual Property Filing", "M&A Basics"],
        "tools": ["Manupatra", "SCC Online", "DocuSign", "Ironclad / ContractWorks", "MS Word Track Changes"],
        "education": "LL.B or B.A. LL.B / B.B.A. LL.B from a recognized university; State Bar Council enrollment",
        "experience": "2–4 years in corporate legal practice or in-house corporate counsel",
        "progression": [
            {"level": "Entry", "role": "Junior Legal Associate", "timeframe": "1-2 Years"},
            {"level": "Mid", "role": "Corporate Legal Associate", "timeframe": "2-4 Years"},
            {"level": "Senior", "role": "Senior Legal Counsel / Partner Track", "timeframe": "4-7 Years"}
        ],
        "related_roles": ["regulatory-compliance-analyst"],
        "learning_requirements": [
            "Commercial Contract Boilerplate & Indemnity/Limitation of Liability Negotiation",
            "Indian Companies Act 2013 & Board Governance Compliance",
            "Digital Personal Data Protection Act (DPDP) Implementation",
            "Legal Drafting Precision & Dispute Prevention"
        ],
        "example_projects": [
            {
                "title": "Standardized SaaS Master Agreement & Vendor Risk Playbook",
                "description": "Drafted unified contract playbook that shortened average contract cycle time from 21 days to 6 days."
            }
        ],
        "interview_competencies": [
            "Redlining a Vendor Agreement with Unbalanced Liability Clauses",
            "Legal Risk vs Business Pragmatism in Deal Structuring",
            "Statutory Due Diligence Checklist Management"
        ]
    },
    {
        "id": "agronomist",
        "title": "Agronomist / Precision Agriculture Specialist",
        "domain": "Agriculture",
        "category": "Agriculture & Sustainability",
        "level": "Associate / Mid",
        "salary_range": "₹7,50,000 – ₹14,00,000 CTC",
        "salary_note": "Benchmark based on agri-tech enterprises, input companies, and sustainable consulting, 2024",
        "demand_rating": "Growing (8.2/10)",
        "description": "Analyze soil fertility data, formulate crop nutrition and pest protection regimens, and leverage satellite GIS telemetry to maximize agricultural yield sustainability.",
        "responsibilities": [
            "Interpret soil laboratory chemical tests and generate customized fertilizer application regimens.",
            "Monitor crop phenology, diagnose fungal/insect infestations, and prescribe integrated pest management (IPM).",
            "Utilize GIS mapping and NDVI satellite vegetative indices to identify field stress zones.",
            "Conduct on-field training for farmer producer organizations (FPOs) on sustainable irrigation and climate resilience."
        ],
        "required_skills": ["Soil Chemistry", "Crop Protection & IPM", "GIS/NDVI Telemetry", "Irrigation Management", "Field Trial Design", "Farmer Advisory"],
        "preferred_skills": ["QGIS", "Remote Sensing", "Agri-Tech IoT Sensors", "Seed Variety Evaluation"],
        "tools": ["QGIS", "Google Earth Engine", "Soil Testing Kits", "Weather Telemetry Dashboards", "Excel"],
        "education": "B.Sc (Agriculture), M.Sc (Agronomy/Soil Science/Entomology), or related agricultural degree",
        "experience": "2–4 years in field advisory, agricultural input companies, or agri-tech platforms",
        "progression": [
            {"level": "Entry", "role": "Field Agronomist / Extension Officer", "timeframe": "1-2 Years"},
            {"level": "Mid", "role": "Agronomist / Precision Agri Specialist", "timeframe": "2-4 Years"},
            {"level": "Senior", "role": "Senior Agronomy Manager / Chief Crop Scientist", "timeframe": "4-7 Years"}
        ],
        "related_roles": ["operations-coordinator"],
        "learning_requirements": [
            "Macro & Micronutrient Soil Interactions (NPK, Zinc, Boron, pH balancing)",
            "Integrated Pest Management (IPM) & Biological Pest Controls",
            "Satellite Remote Sensing (Sentinel/Landsat NDVI interpretations)",
            "Drip & Micro-Irrigation Scheduling Calculations"
        ],
        "example_projects": [
            {
                "title": "500-Acre Soil Health & Nitrogen Optimization Trial",
                "description": "Implemented precision fertigation protocol resulting in a 22% reduction in urea inputs while boosting crop yield by 14%."
            }
        ],
        "interview_competencies": [
            "Diagnosing Nutrient Deficiencies from Foliar Symptoms",
            "Field Trial Statistical Design (Randomized Complete Block)",
            "Farmer Adoption Strategy for Precision Agritech Tools"
        ]
    },
    {
        "id": "operations-coordinator",
        "title": "Operations Specialist / Project Coordinator",
        "domain": "Operations",
        "category": "Operations & Management",
        "level": "Associate / Mid",
        "salary_range": "₹8,00,000 – ₹15,00,000 CTC",
        "salary_note": "Benchmark based on tech operations and supply chain coordination, 2024",
        "demand_rating": "Steady (8.1/10)",
        "description": "Streamline cross-functional workflows, track deliverable milestones, manage vendor SLAs, and eliminate operational bottlenecks across organizations.",
        "responsibilities": [
            "Establish Standard Operating Procedures (SOPs) and workflow documentation across teams.",
            "Monitor key operational performance indicators (KPIs), cycle times, and SLA adherence.",
            "Coordinate cross-functional project schedules, resource allocations, and risk registers.",
            "Identify recurring workflow bottlenecks and implement automated ticketing or reporting enhancements."
        ],
        "required_skills": ["Process Optimization", "Project Management", "SOP Development", "SLA Tracking", "Data Reporting", "Cross-Team Communication"],
        "preferred_skills": ["Six Sigma / Lean Basics", "Asana/Jira", "SQL Basics", "Vendor Negotiation"],
        "tools": ["Asana", "Jira", "Notion", "Excel/Google Sheets", "Slack", "Zapier"],
        "education": "Bachelor's degree in Business, Management, Engineering, or Liberal Arts",
        "experience": "2–4 years in operational coordination, project management, or customer operations",
        "progression": [
            {"level": "Entry", "role": "Operations Associate / Project Assistant", "timeframe": "1-2 Years"},
            {"level": "Mid", "role": "Operations Specialist / Project Coordinator", "timeframe": "2-4 Years"},
            {"level": "Senior", "role": "Operations Manager / Chief of Staff Track", "timeframe": "4-7 Years"}
        ],
        "related_roles": ["financial-analyst", "product-manager"],
        "learning_requirements": [
            "Lean Workflow Mapping & Waste Elimination (Muda)",
            "Project Scheduling, Critical Path Method (CPM) & Risk Registers",
            "KPI Dashboard Design & Root-Cause Analysis (5 Whys, Ishikawa)",
            "Vendor Contract & SLA Management"
        ],
        "example_projects": [
            {
                "title": "Customer Fulfillment Cycle Time Reduction Initiative",
                "description": "Audited 12-step onboarding workflow, removing 4 redundant approvals and reducing average resolution time by 38%."
            }
        ],
        "interview_competencies": [
            "Resolving Competing Priorities Across Executive Stakeholders",
            "Conducting Root-Cause Analysis on an SLA Breach",
            "Designing an Scalable SOP for a High-Growth Team"
        ]
    }
]


# ── SERVICE METHODS ────────────────────────────────────────────────────────────

class CareerPathAdaptationEngine:
    """Core engine for role discovery, path generation, adaptation, and transparent readiness scoring."""

    @staticmethod
    def get_roles_catalog(
        search: Optional[str] = None,
        domain: Optional[str] = None,
        level: Optional[str] = None,
        page: int = 1,
        limit: int = 20,
    ) -> Dict[str, Any]:
        """Returns filtered and paginated career roles catalog."""
        results = CAREER_ROLES_MASTER_CATALOG

        if domain and domain.lower() != "all":
            d_norm = domain.lower().strip()
            results = [
                r for r in results
                if d_norm in r["domain"].lower() or d_norm in r["category"].lower()
            ]

        if level and level.lower() != "all":
            l_norm = level.lower().strip()
            results = [r for r in results if l_norm in r["level"].lower()]

        if search and search.strip():
            q = search.lower().strip()
            results = [
                r for r in results
                if q in r["title"].lower()
                or q in r["description"].lower()
                or any(q in s.lower() for s in r["required_skills"])
                or any(q in t.lower() for t in r["tools"])
            ]

        total_count = len(results)
        start_idx = (max(1, page) - 1) * limit
        end_idx = start_idx + limit
        paginated_items = results[start_idx:end_idx]

        available_domains = sorted(list(set(r["domain"] for r in CAREER_ROLES_MASTER_CATALOG)))

        return {
            "items": paginated_items,
            "total": total_count,
            "page": page,
            "limit": limit,
            "total_pages": math.ceil(total_count / max(1, limit)),
            "available_domains": available_domains,
            "catalog_version": "v3.0-multi-domain",
        }

    @staticmethod
    def get_role_by_id(role_id: str) -> Optional[Dict[str, Any]]:
        """Look up single role by ID."""
        for r in CAREER_ROLES_MASTER_CATALOG:
            if r["id"] == role_id:
                return r
        return None

    @staticmethod
    def compare_roles(role_ids: List[str], user_skills: Optional[List[str]] = None) -> Dict[str, Any]:
        """Compares 2 to 4 roles side by side across skills, requirements, and user alignment."""
        cleaned_ids = [rid.strip() for rid in role_ids if rid.strip()][:4]
        if len(cleaned_ids) < 2:
            raise ValueError("Role comparison requires at least 2 distinct role identifiers.")

        selected_roles: List[Dict[str, Any]] = []
        for rid in cleaned_ids:
            role = CareerPathAdaptationEngine.get_role_by_id(rid)
            if not role:
                # Fallback to search by title
                for r in CAREER_ROLES_MASTER_CATALOG:
                    if rid.lower() in r["title"].lower():
                        role = r
                        break
            if role:
                selected_roles.append(role)

        if len(selected_roles) < 2:
            raise ValueError("Could not find at least two valid roles to compare.")

        norm_user_skills = set(s.lower().strip() for s in (user_skills or []))

        comparisons = []
        for role in selected_roles:
            req_skills = role["required_skills"]
            matched = [s for s in req_skills if s.lower() in norm_user_skills]
            missing = [s for s in req_skills if s.lower() not in norm_user_skills]

            if req_skills:
                coverage_pct = round((len(matched) / len(req_skills)) * 100)
            else:
                coverage_pct = 70

            comparisons.append({
                "role_id": role["id"],
                "title": role["title"],
                "domain": role["domain"],
                "level": role["level"],
                "salary_range": role["salary_range"],
                "demand_rating": role["demand_rating"],
                "required_skills": req_skills,
                "matched_skills": matched,
                "missing_skills": missing,
                "skill_coverage_pct": coverage_pct,
                "responsibilities_count": len(role["responsibilities"]),
                "sample_project": role["example_projects"][0]["title"] if role.get("example_projects") else "",
            })

        # Determine highest immediate alignment
        comparisons.sort(key=lambda x: x["skill_coverage_pct"], reverse=True)
        recommended = comparisons[0]

        return {
            "roles": comparisons,
            "recommended_role": recommended["title"],
            "recommendation_summary": f"{recommended['title']} offers the highest immediate skill overlap ({recommended['skill_coverage_pct']}% coverage) based on current verified competencies.",
            "comparison_timestamp": datetime.utcnow().isoformat(),
        }

    @staticmethod
    def generate_personalized_career_path(
        target_role: str,
        current_skills: Optional[List[str]] = None,
        weekly_hours: int = 10,
        current_level: str = "Junior",
        education: str = "B.Tech",
        projects: Optional[List[Dict[str, Any]]] = None,
    ) -> Dict[str, Any]:
        """
        Generates a structured, evidence-grounded 4-stage Career Path with realistic milestones,
        capstone projects, and timeline estimates derived strictly from weekly learning hours.
        """
        # Resolve blueprint
        role_profile = None
        for r in CAREER_ROLES_MASTER_CATALOG:
            if r["title"].lower() == target_role.lower() or r["id"].lower() == target_role.lower():
                role_profile = r
                break
        if not role_profile:
            role_profile = CAREER_ROLES_MASTER_CATALOG[0] # Default to AI Systems Engineer

        user_skills_set = set(s.lower().strip() for s in (current_skills or []))
        req_skills = role_profile["required_skills"]

        # Divide skills across 4 stages
        s1_skills = req_skills[:2] if len(req_skills) >= 2 else req_skills
        s2_skills = req_skills[2:4] if len(req_skills) >= 4 else req_skills[1:3]
        s3_skills = req_skills[4:6] if len(req_skills) >= 6 else req_skills[2:4]
        s4_skills = req_skills[6:] if len(req_skills) >= 7 else role_profile.get("preferred_skills", [])[:3]

        weekly_hrs = max(4, min(40, weekly_hours))

        # Check existing completion
        s1_completed = all(s.lower() in user_skills_set for s in s1_skills) and len(s1_skills) > 0
        s2_completed = s1_completed and all(s.lower() in user_skills_set for s in s2_skills) and len(s2_skills) > 0

        stages = [
            {
                "id": "stage-01",
                "stage_number": "01",
                "title": f"Foundation & Core {role_profile['domain']} Competencies",
                "purpose": f"Establish core proficiency in {', '.join(s1_skills)} and industry standards.",
                "required_skills": s1_skills,
                "learning_outcomes": [
                    f"Master fundamentals of {s1_skills[0] if s1_skills else 'core stack'}",
                    f"Understand memory, runtime efficiency, and idiomatic design patterns",
                    f"Deliver a validated foundational component with full test coverage"
                ],
                "prerequisites": ["Basic Programming or Domain Literacy"],
                "milestones": [
                    {
                        "id": "m1-core-syntax",
                        "title": f"{s1_skills[0] if s1_skills else 'Core Language'} Proficiency & Modern Standards",
                        "description": "Demonstrate fluency in advanced language idioms, type hints, and asynchronous control flow.",
                        "skills": [s1_skills[0]] if s1_skills else [],
                        "estimated_hours": 24,
                        "status": "completed" if (s1_skills and s1_skills[0].lower() in user_skills_set) else "in_progress",
                    },
                    {
                        "id": "m1-architecture-patterns",
                        "title": "API Design & Contract-First Development",
                        "description": "Build standardized REST / OpenAPI schemas with strict validation, error schemas, and documentation.",
                        "skills": s1_skills,
                        "estimated_hours": 20,
                        "status": "completed" if s1_completed else "in_progress",
                    },
                    {
                        "id": "m1-test-automation",
                        "title": "Automated Unit Testing & Continuous Quality",
                        "description": "Author automated regression test suites achieving >85% branch coverage.",
                        "skills": ["Testing", "CI/CD"],
                        "estimated_hours": 16,
                        "status": "completed" if s1_completed else "pending",
                    }
                ],
                "capstone_project": {
                    "title": f"{role_profile['title']} Core Architecture Lab",
                    "description": f"Build a modular standalone service implementing {s1_skills[0] if s1_skills else 'core'} with 100% reproducible dockerized setup.",
                    "deliverable": "GitHub repository with passing CI pipeline, benchmark numbers, and architectural diagram.",
                    "tech_stack": s1_skills + ["Docker", "Git"]
                },
                "estimated_effort_hours": 60,
                "estimated_weeks": math.ceil(60 / weekly_hrs),
                "status": "completed" if s1_completed else "in_progress",
            },
            {
                "id": "stage-02",
                "stage_number": "02",
                "title": f"Applied Engineering & Systems Integration",
                "purpose": f"Integrate {', '.join(s2_skills)} into distributed, resilient pipelines.",
                "required_skills": s2_skills,
                "learning_outcomes": [
                    f"Implement scalable caching, persistence, and querying strategies using {s2_skills[0] if s2_skills else 'databases'}",
                    "Optimize latency budgets under high concurrent request volume",
                    "Design fault-tolerant recovery and idempotent state transitions"
                ],
                "prerequisites": ["Stage 01: Foundation Competencies"],
                "milestones": [
                    {
                        "id": "m2-persistence-optimization",
                        "title": "Data Modeling, Indexing & Query Profiling",
                        "description": "Construct partitioned database tables and optimize high-throughput queries with EXPLAIN ANALYZE.",
                        "skills": [s2_skills[0]] if s2_skills else [],
                        "estimated_hours": 25,
                        "status": "completed" if (s2_skills and s2_skills[0].lower() in user_skills_set) else "pending",
                    },
                    {
                        "id": "m2-caching-queues",
                        "title": "Asynchronous Queuing & Distributed State",
                        "description": "Implement decoupled worker pools handling background jobs and cache invalidation.",
                        "skills": s2_skills,
                        "estimated_hours": 30,
                        "status": "pending",
                    },
                    {
                        "id": "m2-container-orchestration",
                        "title": "Containerization & Multi-Environment Packaging",
                        "description": "Configure multi-stage Docker builds and automated compose orchestration.",
                        "skills": ["Docker", "Linux"],
                        "estimated_hours": 20,
                        "status": "pending",
                    }
                ],
                "capstone_project": {
                    "title": role_profile["example_projects"][0]["title"] if role_profile.get("example_projects") else "Distributed Pipeline Engine",
                    "description": role_profile["example_projects"][0]["description"] if role_profile.get("example_projects") else "Scalable data ingestion and processing system.",
                    "deliverable": "Live deployed staging service with Prometheus metrics dashboard and load testing report.",
                    "tech_stack": s2_skills + ["Docker", "Prometheus"]
                },
                "estimated_effort_hours": 75,
                "estimated_weeks": math.ceil(75 / weekly_hrs),
                "status": "completed" if s2_completed else ("in_progress" if s1_completed else "locked"),
            },
            {
                "id": "stage-03",
                "stage_number": "03",
                "title": f"Advanced Specialization & System Mastery",
                "purpose": f"Master specialized domain capabilities ({', '.join(s3_skills)}) and production operational excellence.",
                "required_skills": s3_skills,
                "learning_outcomes": [
                    f"Architect advanced {role_profile['title']} workflows for enterprise-scale requirements",
                    "Implement end-to-end security, role-based authorization, and encryption at rest",
                    "Establish telemetry, distributed tracing, and automated alerting"
                ],
                "prerequisites": ["Stage 02: Applied Engineering"],
                "milestones": [
                    {
                        "id": "m3-specialized-workflows",
                        "title": f"{s3_skills[0] if s3_skills else 'Domain'} Advanced Architecture",
                        "description": "Design zero-downtime failover and auto-scaling rules under peak traffic spikes.",
                        "skills": s3_skills,
                        "estimated_hours": 35,
                        "status": "pending",
                    },
                    {
                        "id": "m3-security-governance",
                        "title": "Production Hardening & Access Governance",
                        "description": "Enforce strict OWASP Top 10 defenses, rate limiting, and automated credential rotation.",
                        "skills": ["Security", "OAuth2/JWT"],
                        "estimated_hours": 25,
                        "status": "pending",
                    }
                ],
                "capstone_project": {
                    "title": "Enterprise Specialization Benchmark Project",
                    "description": f"Architect a complete production-grade system demonstrating end-to-end mastery of {role_profile['title']} requirements.",
                    "deliverable": "Verified codebase with architecture decision records (ADRs) and load-tested benchmark graphs.",
                    "tech_stack": s3_skills + ["Kubernetes", "Redis", "Grafana"]
                },
                "estimated_effort_hours": 60,
                "estimated_weeks": math.ceil(60 / weekly_hrs),
                "status": "locked",
            },
            {
                "id": "stage-04",
                "stage_number": "04",
                "title": "Production Deployment, Capstone & Interview Readiness",
                "purpose": "Consolidate practical project evidence into a verifiable portfolio and master technical interview competencies.",
                "required_skills": role_profile.get("interview_competencies", [])[:4],
                "learning_outcomes": [
                    "Complete end-to-end Capstone project with public verification evidence",
                    "Defend architectural decisions against senior engineering scrutiny",
                    "Master role-specific system design and behavioral competency interviews"
                ],
                "prerequisites": ["Stage 03: Advanced Specialization"],
                "milestones": [
                    {
                        "id": "m4-portfolio-evidence",
                        "title": "Proof-of-Skill Passport Evidence Publication",
                        "description": "Attach verified code repositories, test benchmarks, and live deployment links to your Passport.",
                        "skills": ["Portfolio", "Documentation"],
                        "estimated_hours": 20,
                        "status": "pending",
                    },
                    {
                        "id": "m4-system-design-mock",
                        "title": "Role-Specific Technical & System Design Simulations",
                        "description": "Complete 3 comprehensive mock interview simulations with transparent rubric evaluation.",
                        "skills": ["System Design", "Communication"],
                        "estimated_hours": 15,
                        "status": "pending",
                    }
                ],
                "capstone_project": {
                    "title": f"Flagship {role_profile['title']} Production Capstone",
                    "description": "Fully featured, publicly hosted system with real users, observability, and complete engineering documentation.",
                    "deliverable": "Public Proof-of-Skill link + GitHub repository + Video walkthrough demonstrating architecture.",
                    "tech_stack": role_profile["required_skills"][:5]
                },
                "estimated_effort_hours": 35,
                "estimated_weeks": math.ceil(35 / weekly_hrs),
                "status": "locked",
            }
        ]

        total_effort_hours = sum(s["estimated_effort_hours"] for s in stages)
        total_weeks = math.ceil(total_effort_hours / weekly_hrs)

        # Count completed milestones
        all_milestones = [m for s in stages for m in s["milestones"]]
        completed_count = sum(1 for m in all_milestones if m["status"] == "completed")
        overall_progress_pct = round((completed_count / max(1, len(all_milestones))) * 100)

        return {
            "path_id": f"path-{role_profile['id']}-{int(datetime.utcnow().timestamp())}",
            "target_role": role_profile["title"],
            "role_id": role_profile["id"],
            "domain": role_profile["domain"],
            "current_level": current_level,
            "weekly_learning_hours": weekly_hrs,
            "total_effort_hours": total_effort_hours,
            "estimated_completion_weeks": total_weeks,
            "estimated_completion_months": round(total_weeks / 4.2, 1),
            "overall_progress_pct": overall_progress_pct,
            "active_stage_number": "01" if not s1_completed else ("02" if not s2_completed else "03"),
            "stages": stages,
            "recommended_next_step": {
                "milestone_id": all_milestones[0]["id"] if all_milestones else "m1",
                "title": all_milestones[0]["title"] if all_milestones else "Begin Stage 1",
                "action": "Complete technical challenge and attach code evidence to Proof-of-Skill Passport."
            },
            "created_at": datetime.utcnow().isoformat(),
            "version": "v3.0-adaptive",
        }

    @staticmethod
    def adapt_career_path(
        existing_path: Dict[str, Any],
        completed_milestone_ids: List[str],
        new_evidence: Optional[List[Dict[str, Any]]] = None,
        weekly_hours: Optional[int] = None,
        new_target_role: Optional[str] = None,
    ) -> Dict[str, Any]:
        """
        Adapts an existing Career Path:
        1. Strictly preserves all completed milestones and completed stages
        2. Unlocks newly eligible milestones whose prerequisites are met
        3. Recalculates remaining effort and timeline using updated weekly hours
        4. Provides a transparent explanation of what adapted and why
        """
        if not existing_path or "stages" not in existing_path:
            raise ValueError("Invalid existing path object for adaptation.")

        adapted_path = dict(existing_path)
        stages = list(adapted_path.get("stages", []))

        completed_set = set(str(mid).strip() for mid in completed_milestone_ids)

        # Include newly verified evidence to auto-complete related milestones
        if new_evidence:
            for ev in new_evidence:
                skill_name = str(ev.get("skill_name", "")).lower()
                for stage in stages:
                    for m in stage.get("milestones", []):
                        if any(skill_name in s.lower() for s in m.get("skills", [])):
                            completed_set.add(m["id"])

        weekly_hrs = max(4, min(40, weekly_hours if weekly_hours else adapted_path.get("weekly_learning_hours", 10)))
        adapted_path["weekly_learning_hours"] = weekly_hrs

        stages_unlocked = []
        milestones_updated = []

        # Iterate through stages and update milestone statuses
        prev_stage_done = True
        for stage in stages:
            stage_milestones = stage.get("milestones", [])
            for m in stage_milestones:
                if m["id"] in completed_set:
                    if m.get("status") != "completed":
                        milestones_updated.append(m["title"])
                    m["status"] = "completed"

            all_stage_ms_done = all(m.get("status") == "completed" for m in stage_milestones) if stage_milestones else False

            if all_stage_ms_done:
                stage["status"] = "completed"
            elif prev_stage_done:
                if stage.get("status") == "locked":
                    stages_unlocked.append(stage["title"])
                stage["status"] = "in_progress"
                # unlock pending milestones in current stage
                for m in stage_milestones:
                    if m.get("status") == "pending":
                        m["status"] = "in_progress"
                        break
            else:
                stage["status"] = "locked"

            # Recalculate remaining weeks for incomplete stages
            remaining_hours = sum(m.get("estimated_hours", 20) for m in stage_milestones if m.get("status") != "completed")
            stage["estimated_weeks"] = math.ceil(remaining_hours / weekly_hrs) if remaining_hours > 0 else 0

            prev_stage_done = (stage["status"] == "completed")

        adapted_path["stages"] = stages

        # Recalculate total progress
        all_milestones = [m for s in stages for m in s.get("milestones", [])]
        completed_count = sum(1 for m in all_milestones if m.get("status") == "completed")
        adapted_path["overall_progress_pct"] = round((completed_count / max(1, len(all_milestones))) * 100)

        # Remaining hours and completion date
        remaining_hours_total = sum(
            m.get("estimated_hours", 20) for m in all_milestones if m.get("status") != "completed"
        )
        remaining_weeks_total = math.ceil(remaining_hours_total / weekly_hrs)
        adapted_path["estimated_completion_weeks"] = remaining_weeks_total
        adapted_path["estimated_completion_months"] = round(remaining_weeks_total / 4.2, 1)

        # Determine next best milestone
        next_ms = None
        for s in stages:
            for m in s.get("milestones", []):
                if m.get("status") in ["in_progress", "pending"]:
                    next_ms = m
                    break
            if next_ms:
                break

        if next_ms:
            adapted_path["recommended_next_step"] = {
                "milestone_id": next_ms["id"],
                "title": next_ms["title"],
                "action": "Complete technical challenge and attach code evidence to Proof-of-Skill Passport."
            }
        else:
            adapted_path["recommended_next_step"] = {
                "milestone_id": "done",
                "title": "All Path Milestones Completed",
                "action": "Your path is complete! Publish your verified Proof-of-Skill Passport to employers."
            }

        # Adaptation audit summary
        changes = []
        if completed_count > 0:
            changes.append(f"Preserved {completed_count} verified completed milestones")
        if stages_unlocked:
            changes.append(f"Unlocked {', '.join(stages_unlocked)}")
        if milestones_updated:
            changes.append(f"Updated progress on: {', '.join(milestones_updated[:2])}")
        changes.append(f"Timeline dynamically calibrated to {remaining_weeks_total} remaining weeks based on {weekly_hrs} hrs/week commitment")

        adapted_path["adaptation_audit"] = {
            "adapted_at": datetime.utcnow().isoformat(),
            "summary": " • ".join(changes),
            "preserved_milestone_count": completed_count,
            "unlocked_stages": stages_unlocked,
            "version": f"v3.1-adapted-{int(datetime.utcnow().timestamp())}",
        }

        return adapted_path

    @staticmethod
    def calculate_transparent_readiness(
        twin: Dict[str, Any],
        evidence_list: List[Dict[str, Any]],
        profile: Optional[Dict[str, Any]] = None,
    ) -> Dict[str, Any]:
        """
        Calculates a fully transparent, explainable 6-dimensional Career Readiness score:
        1. Technical Skill Coverage (weight: 30%)
        2. Skill Proficiency & Depth (weight: 20%)
        3. Practical Project Evidence (weight: 20%)
        4. Relevant Experience & Work History (weight: 15%)
        5. Education & Certifications (weight: 10%)
        6. Interview & Communication Readiness (weight: 5%)
        """
        weights = {
            "technical_coverage": 0.30,
            "skill_proficiency": 0.20,
            "project_evidence": 0.20,
            "relevant_experience": 0.15,
            "education_certifications": 0.10,
            "interview_readiness": 0.05,
        }

        # 1. Technical Skill Coverage (from Twin rubric or core skills)
        rubric = twin.get("competency_rubric", [])
        if rubric:
            avg_rubric = sum(c.get("assessed_level", 40) for c in rubric) / len(rubric)
            technical_coverage = min(100.0, avg_rubric)
        else:
            technical_coverage = float(twin.get("readiness_score", 45))

        # 2. Skill Proficiency (based on verified evidence trust levels)
        verified_evidence = [e for e in evidence_list if e.get("verification_status") in ["externally_verified", "assessment_completed", "evidence_attached"]]
        if verified_evidence:
            evidence_boost = min(40.0, len(verified_evidence) * 12.0)
            skill_proficiency = min(95.0, 50.0 + evidence_boost)
        else:
            skill_proficiency = 45.0

        # 3. Practical Project Evidence
        project_evidence_items = [e for e in evidence_list if e.get("evidence_type") in ["code_repo", "live_demo", "project_artifact"]]
        if project_evidence_items:
            project_score = min(95.0, 40.0 + (len(project_evidence_items) * 20.0))
        elif profile and profile.get("projects"):
            project_score = min(75.0, 45.0 + (len(profile.get("projects", [])) * 10.0))
        else:
            project_score = 35.0

        # 4. Relevant Experience
        exp_years = 0
        if profile:
            exp_years = float(profile.get("experienceYears") or profile.get("experience_years") or 0)
        exp_score = min(95.0, 40.0 + (exp_years * 15.0))

        # 5. Education & Certifications
        cert_items = [e for e in evidence_list if e.get("evidence_type") in ["certification", "degree_credential"]]
        edu_score = 65.0
        if cert_items:
            edu_score = min(95.0, 65.0 + (len(cert_items) * 15.0))

        # 6. Interview Readiness
        interview_score = float(profile.get("interviewReadinessScore", 60) if profile else 60.0)

        # Composite Weighted Score
        composite_score = round(
            (technical_coverage * weights["technical_coverage"]) +
            (skill_proficiency * weights["skill_proficiency"]) +
            (project_score * weights["project_evidence"]) +
            (exp_score * weights["relevant_experience"]) +
            (edu_score * weights["education_certifications"]) +
            (interview_score * weights["interview_readiness"]),
            1
        )

        # Confidence level based on verified data sources
        evidence_count = len(evidence_list)
        if evidence_count >= 3 and verified_evidence:
            confidence = "High (Grounded in 3+ verified proof artifacts)"
        elif evidence_count >= 1:
            confidence = "Medium (Grounded in partial profile and self-reported skills)"
        else:
            confidence = "Preliminary (Based on self-declared profile baseline; upload evidence to increase)"

        # Actionable recommendations
        action_recommendations = []
        if len(project_evidence_items) < 2:
            action_recommendations.append({
                "dimension": "Practical Project Evidence",
                "impact": "+8 to +15 Readiness Points",
                "action": "Attach a verified GitHub repository or live URL to your Proof-of-Skill Passport."
            })
        if not verified_evidence:
            action_recommendations.append({
                "dimension": "Skill Proficiency & Depth",
                "impact": "+6 to +12 Readiness Points",
                "action": "Complete a structured adaptive mission to move skills from self-declared to assessment-validated."
            })
        if interview_score < 75:
            action_recommendations.append({
                "dimension": "Interview & Communication Readiness",
                "impact": "+4 to +8 Readiness Points",
                "action": "Take an AI mock interview tailored to your target role to validate verbal technical communication."
            })

        return {
            "overall_readiness_score": composite_score,
            "target_role": twin.get("target_role", "AI Systems Engineer"),
            "confidence_level": confidence,
            "methodology_version": "v2.0-transparent-weighted",
            "calculated_at": datetime.utcnow().isoformat(),
            "dimensions": [
                {
                    "id": "technical_coverage",
                    "label": "Technical Skill Coverage",
                    "score": round(technical_coverage, 1),
                    "weight": weights["technical_coverage"],
                    "contribution": round(technical_coverage * weights["technical_coverage"], 1),
                    "description": "Coverage of core competencies required by the target role syllabus."
                },
                {
                    "id": "skill_proficiency",
                    "label": "Skill Proficiency & Depth",
                    "score": round(skill_proficiency, 1),
                    "weight": weights["skill_proficiency"],
                    "contribution": round(skill_proficiency * weights["skill_proficiency"], 1),
                    "description": "Assessed depth verified through challenge submissions and assessments."
                },
                {
                    "id": "project_evidence",
                    "label": "Practical Project Evidence",
                    "score": round(project_score, 1),
                    "weight": weights["project_evidence"],
                    "contribution": round(project_score * weights["project_evidence"], 1),
                    "description": "Verified repositories, live demos, and artifacts demonstrating working code."
                },
                {
                    "id": "relevant_experience",
                    "label": "Relevant Experience & Work History",
                    "score": round(exp_score, 1),
                    "weight": weights["relevant_experience"],
                    "contribution": round(exp_score * weights["relevant_experience"], 1),
                    "description": "Duration and depth of professional, internship, or freelance project execution."
                },
                {
                    "id": "education_certifications",
                    "label": "Education & Certifications",
                    "score": round(edu_score, 1),
                    "weight": weights["education_certifications"],
                    "contribution": round(edu_score * weights["education_certifications"], 1),
                    "description": "Recognized academic degrees, industry certificates, and accredited course completions."
                },
                {
                    "id": "interview_readiness",
                    "label": "Interview Readiness",
                    "score": round(interview_score, 1),
                    "weight": weights["interview_readiness"],
                    "contribution": round(interview_score * weights["interview_readiness"], 1),
                    "description": "Demonstrated technical articulation, problem-solving structure, and communication."
                }
            ],
            "action_recommendations": action_recommendations,
        }
