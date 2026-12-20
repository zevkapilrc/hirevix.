export type JobDescriptionCategory =
  | "technology"
  | "data"
  | "marketing"
  | "design"
  | "business"
  | "finance"
  | "operations"
  | "entry-level";

export interface EvaluationCriterion {
  stage: string;
  criteria: string;
  weightPercent: number;
}

export interface JobDescriptionTemplate {
  id: string;
  title: string;
  category: JobDescriptionCategory;
  categoryLabel: string;
  level: "Entry Level" | "Associate / Mid" | "Senior (IC-4 / L5)" | "Lead / Staff" | "Director / Principal";
  department: string;
  employmentType?: "Full-Time" | "Internship" | "Contract";
  isPremium?: boolean;
  locationPolicy: "Remote (Global / India)" | "Hybrid (2 Days Onsite)" | "Onsite";
  location: string;
  experienceRange: string;
  salaryBenchmark: {
    inr: string;
    usd: string;
  };
  summary: string;
  responsibilities: string[];
  hardSkills: string[];
  softSkills: string[];
  minimumQualifications: string[];
  preferredQualifications: string[];
  benefits?: string[];
  applicationInstructions?: string;
  evaluationRubric: EvaluationCriterion[];
  atsKeywords: string[];
  recruiterScreeners: string[];
}

export const JOB_DESCRIPTIONS_REGISTRY: JobDescriptionTemplate[] = [
  // ── 1. TECHNOLOGY ──
  {
    id: "tech-sr-backend",
    title: "Senior Distributed Systems Engineer (Backend)",
    category: "technology",
    categoryLabel: "Technology",
    level: "Senior (IC-4 / L5)",
    department: "Platform & Core Transaction Infrastructure",
    locationPolicy: "Hybrid (2 Days Onsite)",
    location: "Bengaluru, KA / Remote Available",
    experienceRange: "4–7 Years",
    salaryBenchmark: {
      inr: "₹34,00,000 – ₹52,00,000 CTC",
      usd: "$140,000 – $180,000 USD",
    },
    summary:
      "We are seeking a Senior Distributed Systems Engineer to scale our core transactional processing platform. You will own the architecture and execution of low-latency API gateways, event streaming pipelines, and transactional databases that process millions of mission-critical requests daily with strict four-nines (99.99%) availability SLAs.",
    responsibilities: [
      "Architect and maintain high-throughput Go and Node.js microservices handling in excess of 15,000 transactions/sec.",
      "Design database isolation levels, sharding schemas, and composite indexes in PostgreSQL to keep p99 query latency under 18ms.",
      "Manage distributed message queues with Apache Kafka to guarantee idempotency, ordering, and zero data loss across services.",
      "Implement Redis caching topologies with atomic distributed locking and automated TTL lease renewals.",
      "Participate in on-call escalation rotations, conduct blameless incident post-mortems, and eliminate recurring systemic bottlenecks.",
    ],
    hardSkills: ["Go (Golang)", "PostgreSQL", "Apache Kafka", "Redis", "Docker", "Kubernetes", "gRPC", "Distributed Locking", "Prometheus / Grafana"],
    softSkills: ["Systems Architecture Communication", "Blameless Post-Mortem Culture", "Junior Engineer Mentorship"],
    minimumQualifications: [
      "4+ years of professional software engineering experience designing high-scale backend services in production.",
      "Demonstrated mastery of relational database query planning (EXPLAIN ANALYZE, composite indexing, lock contention).",
      "Hands-on expertise with asynchronous messaging, distributed event queues, and eventual consistency patterns.",
      "Proven track record deploying containerized workloads to Kubernetes in AWS, GCP, or Azure.",
    ],
    preferredQualifications: [
      "Experience within high-volume fintech, payments processing, or high-frequency trading platforms.",
      "Track record contributing to open-source distributed systems tooling or database drivers.",
      "Deep familiarity with Linux kernel network socket tuning and eBPF observability.",
    ],
    evaluationRubric: [
      { stage: "System Architecture Round", criteria: "Distributed consensus, caching trade-offs & database sharding", weightPercent: 35 },
      { stage: "Data & Concurrency Coding", criteria: "Go/Rust concurrency primitives, deadlock prevention & ACID safety", weightPercent: 30 },
      { stage: "Production Debugging", criteria: "Troubleshooting p99 latency spikes and memory leaks under simulated load", weightPercent: 20 },
      { stage: "Cross-Functional Collaboration", criteria: "Technical RFC documentation clarity & engineering mentorship", weightPercent: 15 },
    ],
    atsKeywords: [
      "Go",
      "Distributed Systems",
      "PostgreSQL",
      "Apache Kafka",
      "Redis",
      "Kubernetes",
      "p99 Latency",
      "Microservices",
      "ACID Transactions",
      "gRPC",
    ],
    recruiterScreeners: [
      "Describe the most complex database lock contention or latency degradation issue you have resolved in production.",
      "How do you ensure exactly-once or idempotent message delivery across distributed microservices during network splits?",
    ],
  },
  {
    id: "tech-frontend-architect",
    title: "Lead Frontend Platform Architect",
    category: "technology",
    categoryLabel: "Technology",
    level: "Lead / Staff",
    department: "User Experience & Web Infrastructure",
    locationPolicy: "Remote (Global / India)",
    location: "Remote / Hyderabad / Bengaluru",
    experienceRange: "6–9 Years",
    salaryBenchmark: {
      inr: "₹42,00,000 – ₹65,00,000 CTC",
      usd: "$160,000 – $210,000 USD",
    },
    summary:
      "We are looking for a Lead Frontend Architect to establish the technical foundation for our Next.js web application ecosystem. You will drive enterprise design systems, modular bundle architecture, strict WCAG 2.2 accessibility, and Core Web Vitals performance across multiple product pods.",
    responsibilities: [
      "Define frontend engineering standards, TypeScript compiler guidelines, and automated component testing matrices.",
      "Architect a multi-brand headless design system component library achieving 100% WCAG 2.2 AA accessibility compliance.",
      "Optimize client-side bundle performance, tree-shaking, and streaming SSR to maintain sub-1.2s Largest Contentful Paint (LCP).",
      "Establish end-to-end synthetic testing pipelines in Playwright, eliminating regression escapes to production.",
      "Mentor 16+ frontend engineers across product pods on state management, memoization trade-offs, and clean architectural boundaries.",
    ],
    hardSkills: ["React 19", "Next.js App Router", "TypeScript", "Tailwind CSS", "Playwright", "Web Vitals Optimization", "Design Systems", "GraphQL"],
    softSkills: ["Design System Governance", "Cross-Squad Architecture Alignment", "Developer Experience Advocacy"],
    minimumQualifications: [
      "6+ years building and maintaining complex, high-traffic consumer or enterprise web platforms.",
      "Deep understanding of React reconciliation internals, Next.js Server Components (RSC), and hydration lifecycle.",
      "Proven track record creating or maintaining shared design system component libraries in TypeScript.",
      "Expert knowledge of browser rendering performance, memory profiling, and automated bundle analysis.",
    ],
    preferredQualifications: [
      "Prior experience leading large-scale monorepo migrations (Turborepo, Nx).",
      "Direct contributions to open-source UI libraries, headless UI primitives, or Web Accessibility initiatives.",
    ],
    evaluationRubric: [
      { stage: "Architecture & Systems Design", criteria: "State orchestration, bundle streaming & micro-frontend boundaries", weightPercent: 35 },
      { stage: "Component Craft & Accessibility", criteria: "Semantic HTML, keyboard navigation, focus trap & ARIA attributes", weightPercent: 30 },
      { stage: "Performance Deep Dive", criteria: "Profiling heap snapshots, layout thrashing & Core Web Vitals optimization", weightPercent: 20 },
      { stage: "Leadership & Code Review", criteria: "Constructive feedback cadence and technical RFC evangelism", weightPercent: 15 },
    ],
    atsKeywords: [
      "Next.js",
      "TypeScript",
      "React",
      "Design Systems",
      "WCAG 2.2 AA",
      "Core Web Vitals",
      "Playwright",
      "Tailwind CSS",
      "Monorepo",
      "Server Components",
    ],
    recruiterScreeners: [
      "How do you measure and prevent layout thrashing and unnecessary re-renders in heavy client-side data grids?",
      "Walk me through your process for maintaining accessibility compliance across 50+ reusable design components.",
    ],
  },
  {
    id: "tech-devops-sre",
    title: "Staff Site Reliability & Cloud Infrastructure Engineer",
    category: "technology",
    categoryLabel: "Technology",
    level: "Lead / Staff",
    department: "Cloud Operations & Security",
    locationPolicy: "Remote (Global / India)",
    location: "Remote / Pune / Bengaluru",
    experienceRange: "6–10 Years",
    salaryBenchmark: {
      inr: "₹40,00,000 – ₹60,00,000 CTC",
      usd: "$150,00,0 – $195,000 USD",
    },
    summary:
      "We are seeking a Staff SRE to own multi-region infrastructure resilience, automated disaster recovery, zero-trust network boundaries, and Terraform-managed cloud environments across AWS and GCP.",
    responsibilities: [
      "Maintain multi-cluster Kubernetes infrastructure running production workloads with automatic node autoscaling (Karpenter).",
      "Design and enforce Infrastructure-as-Code (IaC) governance with Terraform, Terragrunt, and automated GitOps workflows (ArgoCD).",
      "Build real-time observability pipelines with OpenTelemetry, Prometheus, Thanos, and Grafana to track Service Level Objectives (SLOs).",
      "Conduct chaos engineering drills and disaster recovery dry-runs to validate RPO under 1 minute and RTO under 15 minutes.",
    ],
    hardSkills: ["Kubernetes", "AWS / GCP", "Terraform", "ArgoCD", "OpenTelemetry", "Prometheus", "Linux Kernel", "Docker", "Python / Go"],
    softSkills: ["Crisis Management", "On-Call Leadership", "Post-Mortem Neutrality"],
    minimumQualifications: [
      "6+ years managing production infrastructure operating at 99.95%+ uptime SLAs.",
      "Deep expertise in Kubernetes cluster operations, networking plugins (Calico/Cilium), and service mesh architecture.",
      "Advanced proficiency in declarative IaC (Terraform) and immutable cloud infrastructure.",
    ],
    preferredQualifications: [
      "Certified Kubernetes Administrator (CKA) or AWS Solutions Architect Professional certification.",
      "Experience with SOC2 Type II, ISO 27001, and PCI-DSS compliance audits.",
    ],
    evaluationRubric: [
      { stage: "Infrastructure Architecture", criteria: "Multi-region disaster recovery, VPC peering & IAM least-privilege", weightPercent: 35 },
      { stage: "Live Troubleshooting Drill", criteria: "Kernel-level diagnosis, pod crashloop investigation & network latency", weightPercent: 35 },
      { stage: "Terraform & Automation", criteria: "Modular IaC hygiene, state locking & CI/CD release safety", weightPercent: 20 },
      { stage: "Culture & SRE Principles", criteria: "SLI/SLO formulation and blameless incident culture", weightPercent: 10 },
    ],
    atsKeywords: ["Kubernetes", "Terraform", "AWS", "ArgoCD", "SRE", "Observability", "Prometheus", "Docker", "SLO", "GitOps"],
    recruiterScreeners: [
      "How do you design a zero-downtime database failover across multiple availability zones?",
      "Walk us through how you established actionable SLI/SLO metrics to prevent alert fatigue.",
    ],
  },

  // ── 2. DATA & ANALYTICS ──
  {
    id: "data-sr-engineer",
    title: "Senior Data Infrastructure Engineer",
    category: "data",
    categoryLabel: "Data & Analytics",
    level: "Senior (IC-4 / L5)",
    department: "Data Platform & Engineering",
    locationPolicy: "Hybrid (2 Days Onsite)",
    location: "Bengaluru, KA / Hyderabad",
    experienceRange: "5–8 Years",
    salaryBenchmark: {
      inr: "₹32,00,000 – ₹48,00,000 CTC",
      usd: "$135,000 – $175,000 USD",
    },
    summary:
      "Join our Data Platform team to build streaming and batch pipelines that ingest, normalize, and distribute hundreds of gigabytes of analytical telemetry daily into Snowflake and ClickHouse.",
    responsibilities: [
      "Design and maintain scalable ELT pipelines using dbt, Apache Airflow, and Snowflake for downstream machine learning and reporting.",
      "Build real-time change data capture (CDC) pipelines using Debezium and Kafka from operational PostgreSQL databases.",
      "Implement automated data quality testing with Great Expectations and Monte Carlo data observability.",
      "Optimize data warehouse query performance, clustering keys, and compute credit consumption by 30%+.",
    ],
    hardSkills: ["SQL (Advanced)", "Python", "Snowflake", "ClickHouse", "dbt", "Apache Airflow", "Kafka", "Data Modeling (Kimball)"],
    softSkills: ["Stakeholder Requirements Gathering", "Data Governance Rigor", "Documentation Hygiene"],
    minimumQualifications: [
      "5+ years of data engineering experience building resilient pipelines in cloud warehouses (Snowflake, BigQuery, or Databricks).",
      "Advanced mastery of dimensional data modeling (star/snowflake schemas, SCD Type 2).",
      "Strong Python development skills for custom Airflow operators and ETL orchestration.",
    ],
    preferredQualifications: [
      "Experience with ClickHouse or Apache Pinot for sub-second user-facing customer analytics.",
      "Familiarity with data mesh architecture and domain-driven data ownership.",
    ],
    evaluationRubric: [
      { stage: "Data Modeling & Architecture", criteria: "Dimensional modeling, CDC pipeline design & query optimization", weightPercent: 40 },
      { stage: "SQL & Python Live Challenge", criteria: "Complex window functions, partition pruning & clean Pythonic code", weightPercent: 30 },
      { stage: "Data Quality & Observability", criteria: "Schema evolution handling, anomaly detection & backfill strategies", weightPercent: 20 },
      { stage: "Communication & Collaboration", criteria: "Translating business reporting needs into technical data schemas", weightPercent: 10 },
    ],
    atsKeywords: ["Snowflake", "dbt", "Airflow", "Python", "SQL", "Kafka", "ETL", "Dimensional Modeling", "Data Warehouse", "CDC"],
    recruiterScreeners: [
      "How do you handle schema drifts and late-arriving records in mission-critical streaming pipelines?",
      "What concrete strategies have you implemented to curb uncontrolled cloud warehouse compute expenses?",
    ],
  },
  {
    id: "data-analytics-engineer",
    title: "Lead Analytics Engineer (Semantic Layer)",
    category: "data",
    categoryLabel: "Data & Analytics",
    level: "Lead / Staff",
    department: "Business Intelligence & Commercial Analytics",
    locationPolicy: "Remote (Global / India)",
    location: "Remote / Mumbai / Bengaluru",
    experienceRange: "5–8 Years",
    salaryBenchmark: {
      inr: "₹28,00,000 – ₹42,00,000 CTC",
      usd: "$125,000 – $165,000 USD",
    },
    summary:
      "We are looking for a Lead Analytics Engineer to bridge raw data engineering and executive business decisions. You will establish our company-wide semantic layer in dbt and govern reporting datasets across Product, Finance, and Go-To-Market teams.",
    responsibilities: [
      "Own the centralized dbt repository, creating modular, version-controlled transformations with comprehensive documentation.",
      "Formulate standardized company-wide business metrics (ARR, NDR, CAC, churn, gross margin) with mathematical precision.",
      "Partner with Product and Marketing leaders to construct self-serve reporting dashboards in Looker and Metabase.",
      "Establish automated continuous integration checks for dbt tests, eliminating downstream dashboard breakages.",
    ],
    hardSkills: ["SQL (Expert)", "dbt Core / Cloud", "Snowflake", "Looker", "Git", "Python", "Metric Trees", "Data Governance"],
    softSkills: ["Executive Storytelling", "Cross-Department Translation", "Metrics Calibration"],
    minimumQualifications: [
      "5+ years in analytics engineering or business intelligence roles at high-growth tech companies.",
      "Expert knowledge of dbt best practices (macros, incremental models, packages, documentation).",
      "Demonstrated ability to model complex business logic into intuitive metric layers.",
    ],
    preferredQualifications: [
      "Experience with Cube.js or dbt Semantic Layer integrations.",
      "Track record standardizing SaaS subscription cohort analytics.",
    ],
    evaluationRubric: [
      { stage: "Data Modeling & dbt Architecture", criteria: "DAG optimization, incremental materialization & modularity", weightPercent: 40 },
      { stage: "Business Case & Metric Synthesis", criteria: "Unpacking ambiguous business questions into precise metric definitions", weightPercent: 35 },
      { stage: "Semantic Layer Governance", criteria: "Access controls, documentation completeness & CI test automation", weightPercent: 15 },
      { stage: "Cross-Functional Polish", criteria: "Presenting insights clearly to non-technical executive stakeholders", weightPercent: 10 },
    ],
    atsKeywords: ["dbt", "Analytics Engineer", "SQL", "Looker", "Semantic Layer", "Data Modeling", "Business Intelligence", "SaaS Metrics"],
    recruiterScreeners: [
      "How do you resolve disagreements between Sales and Finance when their definition of active revenue diverges?",
      "Walk us through your strategy for structuring dbt models to minimize redundant table scans and build times.",
    ],
  },

  // ── 3. MARKETING ──
  {
    id: "mktg-sr-pmm",
    title: "Senior Product Marketing Manager (B2B SaaS)",
    category: "marketing",
    categoryLabel: "Marketing",
    level: "Senior (IC-4 / L5)",
    department: "Product Marketing & GTM Strategy",
    locationPolicy: "Remote (Global / India)",
    location: "Remote / Bengaluru / Delhi NCR",
    experienceRange: "5–8 Years",
    salaryBenchmark: {
      inr: "₹26,00,000 – ₹40,00,000 CTC",
      usd: "$130,000 – $170,000 USD",
    },
    summary:
      "We are seeking a high-signal Product Marketing Manager to own market positioning, messaging frameworks, competitive intelligence, and launch orchestration for our core enterprise developer and career intelligence products.",
    responsibilities: [
      "Develop resonant product messaging and value propositions based on qualitative user interviews and buyer persona research.",
      "Orchestrate cross-functional Tier-1 feature launches across Product, Sales, Content, and Growth teams.",
      "Equip enterprise sales teams with high-converting pitch decks, competitive battlecards, and ROI qualification calculators.",
      "Conduct in-depth win/loss interviews to synthesize market trends and influence the product engineering roadmap.",
    ],
    hardSkills: ["Product Positioning", "GTM Launch Management", "Competitive Intelligence", "Buyer Persona Research", "Sales Enablement", "HubSpot", "Copywriting"],
    softSkills: ["Empathetic Storytelling", "Executive Alignment", "Cross-Functional Influence"],
    minimumQualifications: [
      "5+ years of product marketing experience in B2B SaaS, developer tooling, or enterprise software.",
      "Proven portfolio of successful product launches from initial positioning through post-launch revenue attribution.",
      "Exceptional written communication skills with the ability to explain complex technical products in clear, compelling language.",
    ],
    preferredQualifications: [
      "Technical background or prior experience marketing directly to engineering and technical hiring managers.",
      "Hands-on expertise in product-led growth (PLG) freemium conversion strategies.",
    ],
    evaluationRubric: [
      { stage: "Messaging & Positioning Case", criteria: "Clear differentiated value proposition against tier-1 competitors", weightPercent: 40 },
      { stage: "GTM Orchestration Playbook", criteria: "Launch sequencing, KPI setting & sales enablement asset planning", weightPercent: 30 },
      { stage: "Customer Empathy & Research", criteria: "Synthesizing qualitative user feedback into actionable insights", weightPercent: 20 },
      { stage: "Presentation & Polish", criteria: "Delivery confidence and executive narrative command", weightPercent: 10 },
    ],
    atsKeywords: ["Product Marketing", "GTM", "Positioning", "B2B SaaS", "Sales Enablement", "Competitive Analysis", "Product Launches", "User Research"],
    recruiterScreeners: [
      "Share an example of a product launch where initial customer reception fell short—how did you pivot positioning?",
      "How do you ensure sales reps actually adopt and use your battlecards during enterprise deal cycles?",
    ],
  },
  {
    id: "mktg-growth-lead",
    title: "Lead Growth & Demand Generation Strategist",
    category: "marketing",
    categoryLabel: "Marketing",
    level: "Lead / Staff",
    department: "Growth & Performance Marketing",
    locationPolicy: "Hybrid (2 Days Onsite)",
    location: "Bengaluru, KA / Mumbai",
    experienceRange: "5–8 Years",
    salaryBenchmark: {
      inr: "₹28,00,000 – ₹44,00,000 CTC",
      usd: "$120,000 – $160,000 USD",
    },
    summary:
      "We need a data-driven Growth Lead to manage multi-channel acquisition funnels, paid performance marketing, SEO compounding loops, and signup activation rates across both individual candidates and corporate recruiters.",
    responsibilities: [
      "Manage and optimize a ₹50L+ monthly paid performance budget across LinkedIn, Google Ads, and programmatic networks.",
      "Formulate rapid A/B testing hypotheses on landing page conversion, onboarding funnels, and pricing tiers.",
      "Build organic SEO content loops targeting high-intent long-tail career keywords.",
      "Analyze full-funnel CAC, payback periods, and LTV cohort dynamics to guide marketing capital allocation.",
    ],
    hardSkills: ["Performance Marketing", "Google Ads / LinkedIn Ads", "Conversion Rate Optimization (CRO)", "SQL", "Google Analytics 4", "Mixpanel", "A/B Testing"],
    softSkills: ["Scientific Rigor", "Hypothesis-Driven Mindset", "Budget Discipline"],
    minimumQualifications: [
      "5+ years scaling acquisition funnels in venture-backed B2B or consumer subscription platforms.",
      "Proven ability to manage paid acquisition budgets with strict target payback and CAC benchmarks.",
      "Deep understanding of attribution modeling, server-side tracking, and conversion rate optimization.",
    ],
    preferredQualifications: [
      "Experience running growth experiments in two-sided marketplace platforms.",
      "Familiarity with programmatic SEO architecture and dynamic landing page generation.",
    ],
    evaluationRubric: [
      { stage: "Growth Model & Unit Economics", criteria: "CAC/LTV sensitivity modeling, attribution modeling & channel mix", weightPercent: 40 },
      { stage: "CRO & Experimentation Drill", criteria: "Formulating testable hypotheses, sample size sizing & statistical validity", weightPercent: 30 },
      { stage: "Technical Analytics Proficiency", criteria: "SQL querying, tracking setup & conversion event debugging", weightPercent: 20 },
      { stage: "Leadership & Agency Management", criteria: "Vendor oversight and cross-pod collaboration with engineering", weightPercent: 10 },
    ],
    atsKeywords: ["Growth Marketing", "Demand Generation", "CAC", "LTV", "CRO", "A/B Testing", "Performance Marketing", "Funnel Optimization", "SQL"],
    recruiterScreeners: [
      "Walk us through an experiment you designed that fundamentally altered your CAC or signup conversion curve.",
      "How do you isolate the real impact of organic brand lift versus paid search attribution?",
    ],
  },

  // ── 4. DESIGN ──
  {
    id: "design-sr-product",
    title: "Senior Product Designer (Design Systems & Enterprise UX)",
    category: "design",
    categoryLabel: "Design",
    level: "Senior (IC-4 / L5)",
    department: "Product Design & Design Systems",
    locationPolicy: "Remote (Global / India)",
    location: "Remote / Bengaluru / Pune",
    experienceRange: "5–8 Years",
    salaryBenchmark: {
      inr: "₹30,00,000 – ₹46,00,000 CTC",
      usd: "$130,000 – $170,000 USD",
    },
    summary:
      "We are seeking a Senior Product Designer with obsessive attention to craftsmanship, typography, and interaction ergonomics to lead design systems and heavy data-dense workflows across our career operating platform.",
    responsibilities: [
      "Architect and govern our Figma component library, design tokens, and documentation in lockstep with engineering.",
      "Design complex, information-dense interfaces including live document editors, resume analyzers, and job matchmaking matrices.",
      "Conduct evaluative usability sessions with working professionals, translating qualitative friction points into clean interaction patterns.",
      "Enforce strict WCAG 2.2 AA accessibility standards across color contrast, keyboard navigation, and screen reader announcements.",
    ],
    hardSkills: ["Figma (Variables, Auto-Layout)", "Design Systems Architecture", "Information Architecture", "WCAG 2.2 AA Accessibility", "Prototyping", "User Research"],
    softSkills: ["Design Critique Culture", "Developer Collaboration", "Obsession with Typography & Spacing"],
    minimumQualifications: [
      "5+ years of digital product design experience shipping enterprise SaaS, productivity software, or developer tools.",
      "Compelling portfolio demonstrating systems-level thinking, clean typography, and mastery of interaction design.",
      "Hands-on experience maintaining design systems consumed by multiple cross-functional frontend teams.",
    ],
    preferredQualifications: [
      "Basic understanding of HTML/CSS/Tailwind and how modern component code relates to Figma tokens.",
      "Experience designing complex desktop-first creative or document editing software.",
    ],
    evaluationRubric: [
      { stage: "Portfolio Walkthrough", criteria: "Depth of craft, problem framing, edge-case consideration & production outcomes", weightPercent: 40 },
      { stage: "Live Design Systems Challenge", criteria: "Component tokenization, variant hierarchy & responsive constraints", weightPercent: 35 },
      { stage: "Usability & Accessibility Audit", criteria: "Identifying friction in dense workflows & accessibility remediation", weightPercent: 15 },
      { stage: "Cross-Functional Collaboration", criteria: "Working alongside frontend engineers and product managers", weightPercent: 10 },
    ],
    atsKeywords: ["Product Design", "Design Systems", "Figma", "UI/UX", "User Research", "WCAG", "Prototyping", "Design Tokens", "Information Architecture"],
    recruiterScreeners: [
      "How do you balance aesthetic elegance with extreme information density in complex analytical tools?",
      "Can you describe a scenario where you convinced an engineering squad to refactor UI to honor design system tokens?",
    ],
  },

  // ── 5. BUSINESS ──
  {
    id: "biz-technical-pm",
    title: "Technical Product Manager (Core Platform & APIs)",
    category: "business",
    categoryLabel: "Business",
    level: "Lead / Staff",
    department: "Product Management",
    locationPolicy: "Hybrid (2 Days Onsite)",
    location: "Bengaluru, KA / Hyderabad",
    experienceRange: "5–9 Years",
    salaryBenchmark: {
      inr: "₹34,00,000 – ₹54,00,000 CTC",
      usd: "$140,000 – $185,000 USD",
    },
    summary:
      "We are looking for an experienced Technical Product Manager to own our foundational platform services, third-party ATS integrations, parsing engine algorithms, and public developer APIs.",
    responsibilities: [
      "Define multi-quarter product roadmaps grounded in customer feedback, competitive benchmarking, and telemetry analysis.",
      "Author rigorous Product Requirement Documents (PRDs) containing detailed data models, edge-case state machines, and API schemas.",
      "Partner daily with Engineering Leads, Data Scientists, and Designers to deliver high-velocity release cycles.",
      "Establish north-star feature adoption and efficiency metrics, reviewing telemetry weekly to validate feature ROI.",
    ],
    hardSkills: ["PRD Authoring", "API Specification (OpenAPI)", "Agile Sprint Delivery", "SQL / Product Analytics", "ATS Ecosystem Knowledge", "User Journey Mapping"],
    softSkills: ["Ruthless Prioritization", "Executive Stakeholder Management", "Clear Written Communication"],
    minimumQualifications: [
      "5+ years of product management experience building platform, developer, or enterprise SaaS products.",
      "Technical foundation capable of evaluating architecture trade-offs with senior staff software engineers.",
      "Demonstrated history of driving products from initial discovery to measurable commercial adoption.",
    ],
    preferredQualifications: [
      "Prior software engineering background or Computer Science degree.",
      "Experience with recruitment technology, ATS systems (Workday, Greenhouse, Taleo), or HR tech APIs.",
    ],
    evaluationRubric: [
      { stage: "Product Architecture & PRD Deep Dive", criteria: "Edge case handling, schema clarity & trade-off prioritization", weightPercent: 40 },
      { stage: "Strategy & Metric Calibration", criteria: "North-star metrics formulation, user value definition & roadmapping", weightPercent: 30 },
      { stage: "Technical Dialogue with Engineers", criteria: "Communicating latency, consistency & scalability requirements", weightPercent: 20 },
      { stage: "Executive Presence", criteria: "Persuasive presentation of strategic business proposals", weightPercent: 10 },
    ],
    atsKeywords: ["Product Manager", "Technical PM", "PRD", "API", "Roadmap", "Agile", "Product Strategy", "User Stories", "Analytics"],
    recruiterScreeners: [
      "How do you determine what to cut when engineering estimates indicate a critical release will miss its target deadline?",
      "Walk us through how you define success metrics for backend platform infrastructure that doesn't have direct customer-facing screens.",
    ],
  },

  // ── 6. FINANCE ──
  {
    id: "fin-sr-fpa",
    title: "Senior Corporate FP&A & Strategy Analyst",
    category: "finance",
    categoryLabel: "Finance",
    level: "Senior (IC-4 / L5)",
    department: "Finance & Strategic Planning",
    locationPolicy: "Hybrid (2 Days Onsite)",
    location: "Bengaluru, KA / Mumbai",
    experienceRange: "4–7 Years",
    salaryBenchmark: {
      inr: "₹24,00,000 – ₹36,00,000 CTC",
      usd: "$110,000 – $145,000 USD",
    },
    summary:
      "We are seeking a rigorous Senior FP&A Analyst to build dynamic 3-statement financial models, forecast SaaS subscription revenues, monitor budget variance, and prepare executive board reporting materials.",
    responsibilities: [
      "Maintain and enhance long-range corporate financial models, headcount forecasts, and unit economics projections.",
      "Track and report key SaaS performance indicators: ARR, Net Retention Rate (NDR), Gross Margins, and Magic Number.",
      "Partner with departmental leaders (Engineering, Marketing, Sales) to identify budget efficiencies and monitor operating variance.",
      "Prepare quarterly board presentations, investor reporting packs, and scenario analysis for strategic capital planning.",
    ],
    hardSkills: ["Financial Modeling", "SaaS Metrics (ARR/NDR)", "3-Statement Models", "Advanced Excel / Google Sheets", "SQL", "Budget Variance Analysis"],
    softSkills: ["Analytical Precision", "Executive Discretion", "Deadline Reliability"],
    minimumQualifications: [
      "4+ years of FP&A, investment banking, private equity, or corporate finance experience in high-growth companies.",
      "Mastery of financial modeling, DCF valuations, and SaaS revenue recognition principles.",
      "Bachelor's degree in Finance, Economics, Accounting, or professional certification (CA, CFA, CPA).",
    ],
    preferredQualifications: [
      "Experience with financial planning software (Anaplan, Adaptive Planning, Pigment).",
      "Familiarity with SQL for direct data extraction from data warehouses.",
    ],
    evaluationRubric: [
      { stage: "Financial Modeling Test", criteria: "Dynamic Excel modeling speed, formula integrity & scenario toggles", weightPercent: 45 },
      { stage: "SaaS Economics & Metric Mastery", criteria: "Deconstructing churn, customer cohorts & runway implications", weightPercent: 30 },
      { stage: "Executive Presentation", criteria: "Distilling complex balance sheet movements into concise leadership summaries", weightPercent: 15 },
      { stage: "Integrity & Attention to Detail", criteria: "Error-free reconciliation across multiple accounting feeds", weightPercent: 10 },
    ],
    atsKeywords: ["FP&A", "Financial Modeling", "Corporate Finance", "SaaS Metrics", "ARR", "Variance Analysis", "Forecasting", "Excel", "Budgeting"],
    recruiterScreeners: [
      "How do you model revenue recognition when deals involve multi-year upfront discounts versus annual renewals?",
      "Describe a situation where your financial modeling surfaced an operational inefficiency that saved meaningful capital.",
    ],
  },

  // ── 7. OPERATIONS ──
  {
    id: "ops-tech-lead",
    title: "Technical Operations & Release Governance Manager",
    category: "operations",
    categoryLabel: "Operations",
    level: "Lead / Staff",
    department: "Business Operations & Technical Governance",
    locationPolicy: "Hybrid (2 Days Onsite)",
    location: "Bengaluru, KA / Pune",
    experienceRange: "5–8 Years",
    salaryBenchmark: {
      inr: "₹25,00,000 – ₹38,00,000 CTC",
      usd: "$115,000 – $150,000 USD",
    },
    summary:
      "We are seeking a Technical Operations Manager to orchestrate production release schedules, coordinate cross-squad incident resolution, manage vendor SLAs, and ensure compliance with internal security standards.",
    responsibilities: [
      "Establish and govern release management pipelines, ensuring code deployments satisfy testing and rollback criteria.",
      "Facilitate major incident response procedures, coordinating rapid communication across engineering and customer support.",
      "Manage contracts, API usage tiers, and licensing for external SaaS and infrastructure vendors.",
      "Continuously refine standard operating procedures (SOPs) to reduce operational friction across 100+ team members.",
    ],
    hardSkills: ["Release Management", "ITIL / ITSM Frameworks", "Incident Response Coordination", "Vendor SLA Management", "Jira / Confluence", "Compliance Governance"],
    softSkills: ["Calm Under Pressure", "Diplomatic Communication", "Process Simplification"],
    minimumQualifications: [
      "5+ years in technical operations, release coordination, or IT service management within tech organizations.",
      "Experience driving incident triage, escalation protocols, and root-cause analysis sessions.",
      "Strong command of software development life cycles (SDLC) and release gate requirements.",
    ],
    preferredQualifications: [
      "ITIL v4 certification or Scrum Master credentials.",
      "Direct experience working within ISO 27001 or SOC2 compliance controls.",
    ],
    evaluationRubric: [
      { stage: "Incident Simulation & Triage", criteria: "Prioritization speed, cross-pod communication & mitigation governance", weightPercent: 40 },
      { stage: "Release Governance & Process Design", criteria: "Structuring automated release gates without throttling developer velocity", weightPercent: 30 },
      { stage: "Vendor & SLA Negotiation", criteria: "Cost containment and vendor accountability frameworks", weightPercent: 20 },
      { stage: "Leadership Demeanor", criteria: "Maintaining structure and clarity during high-pressure outages", weightPercent: 10 },
    ],
    atsKeywords: ["Technical Operations", "Release Management", "Incident Response", "ITIL", "Vendor Management", "SOP", "Governance", "SDLC"],
    recruiterScreeners: [
      "How do you resolve conflicts between an engineering team pushing for an urgent deployment and release compliance gates?",
      "Walk us through how you conduct a post-incident review that focuses on systemic fixes rather than finger-pointing.",
    ],
  },

  // ── 8. ENTRY LEVEL ──
  {
    id: "entry-software-intern",
    title: "Software Engineering Intern (Full Stack / Systems)",
    category: "entry-level",
    categoryLabel: "Entry Level",
    level: "Entry Level",
    department: "Engineering Development Academy",
    locationPolicy: "Hybrid (2 Days Onsite)",
    location: "Bengaluru, KA / Remote Available",
    experienceRange: "0–1 Years (Final Year Students & Recent Grads)",
    salaryBenchmark: {
      inr: "₹45,000 – ₹70,000 / month Stipend (PPO: ₹14L – ₹22L CTC)",
      usd: "$3,500 – $5,000 / month",
    },
    summary:
      "Join our core engineering organization as an intern to build production features alongside senior staff engineers. You will receive dedicated mentorship while contributing directly to customer-facing web services, backend APIs, and automated test suites.",
    responsibilities: [
      "Build modular, responsive UI components using React, TypeScript, and modern CSS frameworks.",
      "Write clean, unit-tested REST API endpoints in Go or Node.js adhering to documented specifications.",
      "Participate actively in peer code reviews, sprint planning, and engineering architecture discussions.",
      "Investigate and resolve customer bug tickets, tracing issues through backend logs and client errors.",
    ],
    hardSkills: ["Data Structures & Algorithms", "TypeScript or JavaScript", "Python or Go", "Git & GitHub Workflow", "SQL Fundamentals", "HTML/CSS"],
    softSkills: ["Curiosity & Learning Velocity", "Clear Question Asking", "Humility & Receptiveness to Feedback"],
    minimumQualifications: [
      "Pursuing or recently graduated with a Bachelor's or Master's degree in Computer Science, Engineering, or related technical discipline.",
      "Strong understanding of core computer science fundamentals (data structures, algorithmic complexity, object-oriented concepts).",
      "Demonstrated coding projects (personal projects, open source, hackathons, or academic capstones) accessible on GitHub.",
    ],
    preferredQualifications: [
      "Participation in competitive programming (LeetCode, Codeforces) or open source software contributions.",
      "Familiarity with modern web frameworks (React, Next.js, Express, Fastify).",
    ],
    evaluationRubric: [
      { stage: "CS Fundamentals & Problem Solving", criteria: "Data structures, time complexity reasoning & clean syntax", weightPercent: 40 },
      { stage: "Code Hygiene & Debugging", criteria: "Readable variable naming, modular structure & boundary edge-case handling", weightPercent: 30 },
      { stage: "Project Showcase & Passion", criteria: "Depth of understanding in projects listed on resume/GitHub", weightPercent: 20 },
      { stage: "Learning Velocity & Receptiveness", criteria: "How candidate takes a hint during coding discussion", weightPercent: 10 },
    ],
    atsKeywords: ["Software Engineer Intern", "Computer Science", "Algorithms", "TypeScript", "Python", "React", "Git", "SQL", "Data Structures"],
    recruiterScreeners: [
      "Tell us about a personal software project you built outside of class—what architectural challenge surprised you?",
      "When you encounter a bug in an unfamiliar codebase, what is your step-by-step process for debugging it?",
    ],
  },
  {
    id: "entry-junior-frontend",
    title: "Associate Frontend Developer (Junior IC)",
    category: "entry-level",
    categoryLabel: "Entry Level",
    level: "Entry Level",
    department: "Web Experience Pod",
    locationPolicy: "Remote (Global / India)",
    location: "Remote / Bengaluru / Delhi NCR",
    experienceRange: "0–2 Years",
    salaryBenchmark: {
      inr: "₹10,00,000 – ₹16,00,000 CTC",
      usd: "$65,000 – $90,000 USD",
    },
    summary:
      "We are seeking an enthusiastic Associate Frontend Developer to join our web team. You will build user-facing pages, refine responsive layouts, and integrate REST and GraphQL endpoints under the guidance of senior technical mentors.",
    responsibilities: [
      "Implement pixel-perfect user interface components from Figma specifications using React 18 and Tailwind CSS.",
      "Ensure cross-browser compatibility and responsive performance across modern mobile, tablet, and desktop viewports.",
      "Write automated unit and component tests with Jest and React Testing Library.",
      "Collaborate with backend engineers to integrate API responses and gracefully handle loading and error states.",
    ],
    hardSkills: ["React", "JavaScript (ES6+)", "TypeScript Basics", "Tailwind CSS", "Git", "REST APIs", "Jest"],
    softSkills: ["Attention to Visual Detail", "Eagerness to Learn", "Reliable Communication"],
    minimumQualifications: [
      "0–2 years of frontend engineering experience or significant project portfolio demonstrating React proficiency.",
      "Strong command of modern CSS layouts (Flexbox, Grid, container queries) and semantic HTML5.",
      "Familiarity with version control workflows (Git branches, pull requests, merge conflict resolution).",
    ],
    preferredQualifications: [
      "Experience with Next.js or TypeScript in personal or commercial projects.",
      "Familiarity with accessibility best practices (semantic elements, alt text, focus management).",
    ],
    evaluationRubric: [
      { stage: "Frontend Coding Practical", criteria: "Component composition, state management & clean CSS implementation", weightPercent: 45 },
      { stage: "JavaScript Fundamentals", criteria: "Async/await, array manipulations, scope & closure principles", weightPercent: 30 },
      { stage: "Figma to Code Accuracy", criteria: "Eye for typography, padding, color tokens & responsive states", weightPercent: 15 },
      { stage: "Enthusiasm & Growth Potential", criteria: "Clarity of learning trajectory and self-driven curiosity", weightPercent: 10 },
    ],
    atsKeywords: ["Frontend Developer", "Junior", "React", "TypeScript", "Tailwind CSS", "JavaScript", "HTML5", "CSS3", "REST API", "Figma"],
    recruiterScreeners: [
      "How do you ensure an interface remains responsive and usable across different screen sizes?",
      "Walk us through how you manage component state when multiple sibling components need to react to user input.",
    ],
  },
  ...[
    ["jd-ai-engineer", "AI Engineer", "technology", "Technology", "Senior (IC-4 / L5)", "Applied AI & Agents", "Full-Time", false, "3-6 Years", "₹28L - ₹48L CTC", "$130K - $180K USD", ["Python", "LLMs", "RAG", "FastAPI", "PyTorch", "Vector DBs", "Eval Pipelines"]],
    ["jd-ml-engineer", "Machine Learning Engineer", "technology", "Technology", "Senior (IC-4 / L5)", "ML Systems & Training", "Full-Time", true, "3-6 Years", "₹26L - ₹45L CTC", "$125K - $175K USD", ["PyTorch", "scikit-learn", "Feature Stores", "Kubernetes", "CUDA", "MLflow", "SQL"]],
    ["jd-data-scientist", "Data Scientist", "data", "Data & Analytics", "Associate / Mid", "Experimentation & Modeling", "Full-Time", true, "2-5 Years", "₹20L - ₹36L CTC", "$110K - $155K USD", ["Python", "SQL", "A/B Testing", "Causal Inference", "Pandas", "XGBoost", "Tableau"]],
    ["jd-data-analyst", "Data Analyst", "data", "Data & Analytics", "Entry Level", "Business Intelligence", "Full-Time", false, "1-3 Years", "₹10L - ₹18L CTC", "$70K - $105K USD", ["SQL", "Excel", "Power BI", "Looker", "Python", "Data Modeling", "Cohort Analysis"]],
    ["jd-software-engineer", "Software Engineer", "technology", "Technology", "Associate / Mid", "Core Product Engineering", "Full-Time", false, "2-4 Years", "₹16L - ₹28L CTC", "$100K - $145K USD", ["TypeScript", "Python", "PostgreSQL", "REST APIs", "Docker", "Automated Testing"]],
    ["jd-full-stack-developer", "Full Stack Developer", "technology", "Technology", "Associate / Mid", "Web Platform", "Full-Time", false, "2-5 Years", "₹15L - ₹28L CTC", "$95K - $140K USD", ["React", "Next.js", "Node.js", "TypeScript", "PostgreSQL", "Tailwind CSS"]],
    ["jd-backend-developer", "Backend Developer", "technology", "Technology", "Senior (IC-4 / L5)", "Distributed APIs", "Full-Time", false, "3-6 Years", "₹22L - ₹38L CTC", "$120K - $165K USD", ["Go", "Python", "PostgreSQL", "Redis", "Kafka", "Kubernetes", "Observability"]],
    ["jd-frontend-developer", "Frontend Developer", "technology", "Technology", "Associate / Mid", "Design Systems & Web", "Full-Time", false, "2-4 Years", "₹14L - ₹26L CTC", "$90K - $135K USD", ["React", "Next.js", "TypeScript", "CSS Grid", "Accessibility (WCAG)", "Playwright"]],
    ["jd-devops-engineer", "DevOps Engineer", "technology", "Cloud & Infrastructure", "Senior (IC-4 / L5)", "CI/CD & Infrastructure", "Full-Time", true, "3-6 Years", "₹22L - ₹38L CTC", "$120K - $165K USD", ["Terraform", "Kubernetes", "GitHub Actions", "AWS", "Linux", "Prometheus"]],
    ["jd-cloud-engineer", "Cloud Engineer", "technology", "Cloud & Infrastructure", "Senior (IC-4 / L5)", "Multi-Cloud Architecture", "Full-Time", true, "3-6 Years", "₹24L - ₹40L CTC", "$125K - $170K USD", ["AWS", "GCP", "IAM Security", "Terraform", "VPC Networking", "FinOps"]],
    ["jd-mlops-engineer", "MLOps Engineer", "technology", "AI & Infrastructure", "Senior (IC-4 / L5)", "Model Serving & Pipelines", "Full-Time", true, "3-5 Years", "₹24L - ₹42L CTC", "$130K - $175K USD", ["Kubernetes", "Ray", "vLLM", "Airflow", "Docker", "Model Monitoring"]],
    ["jd-cybersecurity-analyst", "Cybersecurity Analyst", "operations", "Security Operations", "Associate / Mid", "InfoSec & Compliance", "Full-Time", true, "2-5 Years", "₹14L - ₹26L CTC", "$90K - $135K USD", ["SIEM", "SOC2", "OWASP", "Threat Hunting", "IAM", "Incident Response"]],
    ["jd-ui-ux-designer", "UI/UX Designer", "design", "Design", "Associate / Mid", "Product Design", "Full-Time", false, "2-4 Years", "₹14L - ₹24L CTC", "$85K - $125K USD", ["Figma", "Design Systems", "Wireframing", "Usability Testing", "Prototyping"]],
    ["jd-product-designer", "Product Designer", "design", "Design", "Senior (IC-4 / L5)", "End-to-End UX Systems", "Full-Time", true, "4-7 Years", "₹24L - ₹38L CTC", "$120K - $160K USD", ["Product Thinking", "Figma Tokens", "User Research", "Interaction Design", "Design QA"]],
    ["jd-product-manager", "Product Manager", "business", "Product Management", "Senior (IC-4 / L5)", "Product Strategy", "Full-Time", true, "4-7 Years", "₹28L - ₹46L CTC", "$130K - $175K USD", ["Roadmapping", "SQL Analytics", "PRDs", "A/B Experimentation", "Pricing Strategy"]],
    ["jd-project-manager", "Project Manager", "operations", "Operations & PMO", "Associate / Mid", "Program Delivery", "Full-Time", false, "3-6 Years", "₹15L - ₹25L CTC", "$85K - $120K USD", ["Agile / Scrum", "Risk Register", "Jira", "Stakeholder Alignment", "Budget Tracking"]],
    ["jd-business-analyst", "Business Analyst", "business", "Business & Strategy", "Associate / Mid", "Strategy & Requirements", "Full-Time", false, "2-4 Years", "₹12L - ₹20L CTC", "$75K - $110K USD", ["BPMN", "SQL", "Requirements Gathering", "User Stories", "ROI Modeling"]],
    ["jd-digital-marketing-specialist", "Digital Marketing Specialist", "marketing", "Marketing & Growth", "Associate / Mid", "Demand Generation", "Full-Time", false, "2-4 Years", "₹10L - ₹18L CTC", "$65K - $95K USD", ["Google Ads", "Meta Ads", "HubSpot", "GA4", "Conversion Optimization", "Copywriting"]],
    ["jd-seo-specialist", "SEO Specialist", "marketing", "Marketing & Growth", "Entry Level", "Organic Growth", "Full-Time", false, "1-3 Years", "₹8L - ₹14L CTC", "$55K - $85K USD", ["Technical SEO", "Search Console", "Ahrefs", "Schema Markup", "Core Web Vitals"]],
    ["jd-hr-executive", "HR Executive", "operations", "People Operations", "Entry Level", "People & Talent Ops", "Full-Time", false, "1-3 Years", "₹7L - ₹12L CTC", "$50K - $75K USD", ["HRIS", "Full-Cycle Recruiting", "Onboarding", "Labor Compliance", "Employee Relations"]],
    ["jd-financial-analyst", "Financial Analyst", "finance", "Finance & FP&A", "Associate / Mid", "FP&A & Valuation", "Full-Time", true, "2-5 Years", "₹14L - ₹24L CTC", "$80K - $120K USD", ["3-Statement Modeling", "Excel / VBA", "SaaS Cohort Metrics", "Budgeting", "Variance Analysis"]],
    ["jd-business-development-executive", "Business Development Executive", "business", "Business & Growth", "Associate / Mid", "Partnerships & Growth", "Full-Time", false, "1-4 Years", "₹8L - ₹16L CTC", "$60K - $95K USD", ["Outbound Pipeline", "CRM (Salesforce/HubSpot)", "Partner Negotiation", "Account Mapping"]],
    ["jd-sales-executive", "Sales Executive", "business", "Revenue & Sales", "Associate / Mid", "Enterprise Revenue", "Full-Time", true, "2-5 Years", "₹14L - ₹28L OTE", "$90K - $140K OTE", ["MEDDIC", "B2B Demo Delivery", "Contract Closing", "Forecasting", "Executive Pitching"]],
    ["jd-research-assistant", "Research Assistant", "data", "Research & Academia", "Entry Level", "R&D & Applied Studies", "Full-Time", false, "0-2 Years", "₹6L - ₹11L CTC", "$45K - $70K USD", ["Literature Review", "Python / R", "Statistical Analysis", "LaTeX", "Reproducible Experiments"]],
    ["jd-software-engineering-intern", "Software Engineering Intern", "entry-level", "Campus & Internships", "Entry Level", "University Engineering Program", "Internship", false, "0-1 Years", "₹45K - ₹90K / mo Stipend", "$35 - $55 / hr", ["Data Structures", "Git", "Python or TypeScript", "REST APIs", "Unit Testing"]],
  ].map(([id, title, category, categoryLabel, level, department, employmentType, isPremium, experienceRange, inr, usd, skills]): JobDescriptionTemplate => ({
    id: id as string,
    title: title as string,
    category: category as JobDescriptionCategory,
    categoryLabel: categoryLabel as string,
    level: level as JobDescriptionTemplate["level"],
    department: department as string,
    employmentType: employmentType as any,
    isPremium: Boolean(isPremium),
    locationPolicy: "Hybrid (2 Days Onsite)",
    location: "Bengaluru / Remote Flexible",
    experienceRange: experienceRange as string,
    salaryBenchmark: { inr: inr as string, usd: usd as string },
    summary: `We are hiring a dedicated ${title} inside our ${department} group (${employmentType}) to own high-leverage execution, collaborate cross-functionally, and deliver measurable outcomes.`,
    responsibilities: [
      `Own end-to-end deliverables for the ${title} charter inside ${department}.`,
      `Collaborate with product, engineering, and business stakeholders on clearly scoped milestones.`,
      `Maintain reproducible documentation, testing hygiene, and quality benchmarks across releases.`,
      `Participate constructively in design reviews, sprint retrospectives, and continuous improvement.`,
    ],
    hardSkills: skills as string[],
    softSkills: ["Written Technical Clarity", "Cross-Functional Ownership", "Structured Problem Solving"],
    minimumQualifications: [
      `${experienceRange} relevant experience or demonstrated project portfolio in ${title}.`,
      `Hands-on proficiency across core tools including ${(skills as string[]).slice(0, 3).join(", ")}.`,
      `Ability to translate ambiguous requirements into verifiable milestones.`,
    ],
    preferredQualifications: [
      `Experience working in agile, metrics-driven product or research environments.`,
      `Track record documenting architecture, playbooks, or customer impact cleanly.`,
    ],
    benefits: [
      "Comprehensive health & wellness coverage",
      "Learning & certification annual budget",
      "Flexible hybrid / remote collaboration policy",
      "Transparent growth rubric & quarterly feedback cycles",
    ],
    applicationInstructions: `Submit your ATS-readable resume (plus GitHub/portfolio link where relevant) via the official application portal referencing ${department}.`,
    evaluationRubric: [
      { stage: "Core Craft Assessment", criteria: `Practical proficiency in ${(skills as string[]).slice(0, 2).join(" & ")}`, weightPercent: 45 },
      { stage: "Problem Solving & Architecture", criteria: "Structured reasoning and trade-off awareness", weightPercent: 35 },
      { stage: "Team Collaboration", criteria: "Communication clarity & stakeholder alignment", weightPercent: 20 },
    ],
    atsKeywords: [title as string, department as string, ...(skills as string[]).slice(0, 6)],
    recruiterScreeners: [
      `Tell us about a challenging deliverable you owned relevant to ${title} and how you measured quality.`,
      `Which tools from ${(skills as string[]).slice(0, 3).join(", ")} have you used most recently in production or capstone work?`,
    ],
  })),
];

