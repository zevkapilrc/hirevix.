import { ProjectBrief } from "../types";

export const PROJECT_CATALOG: ProjectBrief[] = [
  {
    id: "proj-rag-assistant",
    title: "Domain-Specific Knowledge RAG Assistant",
    tagline: "Build a production document Q&A assistant using semantic embeddings, ChromaDB, and FastAPI.",
    difficulty: "intermediate",
    estimatedHours: 20,
    skills: ["Python", "Generative AI", "RAG & Vector DBs", "FastAPI"],
    careerPaths: ["ai-engineer"],
    objective:
      "Design an enterprise document search engine that ingests PDF/markdown files, splits them into semantic chunks, generates vector embeddings, and answers queries with cited sources.",
    requirements: [
      "Process and chunk multi-page technical PDF documents with metadata preservation.",
      "Index embeddings into a local or cloud vector store (ChromaDB or FAISS).",
      "Implement MMR (Maximal Marginal Relevance) retrieval to reduce redundancy.",
      "Build a streaming FastAPI endpoint delivering token-by-token responses with sources cited.",
      "Implement a basic evaluation script measuring answer correctness and hallucination rate.",
    ],
    suggestedArchitecture: [
      "Ingestion Layer: PyPDF / LangChain DirectoryLoader for document parsing.",
      "Embedding Model: sentence-transformers/all-MiniLM-L6-v2 or OpenAI text-embedding-3-small.",
      "Vector Database: ChromaDB vector store with persistent SQLite index.",
      "LLM Orchestrator: LangChain or LlamaIndex with prompt template grounding.",
      "API Layer: FastAPI with SSE (Server-Sent Events) streaming.",
    ],
    implementationStages: [
      {
        stage: "Stage 1: Document Processing Pipeline",
        tasks: [
          "Set up virtual environment with PyPDF, LangChain, and ChromaDB.",
          "Write recursive text chunker preserving heading metadata and page numbers.",
        ],
      },
      {
        stage: "Stage 2: Vector Indexing & Semantic Search",
        tasks: [
          "Generate embeddings and store vectors with metadata.",
          "Verify retrieval relevance scores on sample test queries.",
        ],
      },
      {
        stage: "Stage 3: LLM Generation & API Serving",
        tasks: [
          "Construct strict prompt requiring source citations and refusing to hallucinate.",
          "Expose /api/query endpoint supporting streaming text responses.",
        ],
      },
    ],
    suggestedTechStack: ["Python 3.11", "LangChain", "ChromaDB", "FastAPI", "Uvicorn"],
    learningPrerequisites: ["Python for AI Foundations", "Generative AI & LLMs"],
    relatedJobsQuery: "AI Engineer",
  },
  {
    id: "proj-fullstack-saas",
    title: "Multi-Tenant Team Productivity SaaS Platform",
    tagline: "Modern full-stack web application featuring Next.js 14 App Router, PostgreSQL, Prisma, and auth.",
    difficulty: "intermediate",
    estimatedHours: 35,
    skills: ["React & Next.js", "TypeScript", "PostgreSQL", "Node.js & Express", "Authentication"],
    careerPaths: ["full-stack-developer"],
    objective:
      "Engineer a production-ready team workspace with organization workspaces, role-based access control, task boards, real-time status updates, and a responsive Tailwind CSS interface.",
    requirements: [
      "User authentication with session tokens, magic links, and Google OAuth.",
      "Organization workspace multi-tenancy with Owner, Member, and Viewer roles.",
      "Interactive drag-and-drop task boards with optimistic UI updates.",
      "Relational schema in PostgreSQL managed via Prisma migrations with foreign key constraints.",
      "Responsive, accessible design adhering to WCAG standards.",
    ],
    suggestedArchitecture: [
      "Frontend: Next.js 14 App Router, Server Components, Tailwind CSS, Lucide icons.",
      "State & Validation: React Hook Form, Zod schemas, optimistic server actions.",
      "Database: PostgreSQL on Neon or Supabase with connection pooling.",
      "ORM: Prisma ORM with typed relational queries.",
      "Deployment: Vercel frontend with automated CI/CD pipeline.",
    ],
    implementationStages: [
      {
        stage: "Stage 1: Schema & Authentication",
        tasks: [
          "Design Prisma schema for Users, Organizations, Memberships, and Tasks.",
          "Implement NextAuth.js or Supabase Auth with protected route middleware.",
        ],
      },
      {
        stage: "Stage 2: Workspace Core Features",
        tasks: [
          "Build organization switcher and invitation system.",
          "Create task creation, editing, status change, and filtering workflows.",
        ],
      },
      {
        stage: "Stage 3: Polish & Deployment",
        tasks: [
          "Add optimistic UI feedback and toast alerts.",
          "Deploy production build to Vercel and configure custom domain.",
        ],
      },
    ],
    suggestedTechStack: ["Next.js 14", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL"],
    learningPrerequisites: ["HTML & CSS", "JavaScript & TypeScript", "React", "PostgreSQL"],
    relatedJobsQuery: "Full Stack Developer",
  },
  {
    id: "proj-customer-churn",
    title: "Predictive Customer Churn Analytics Engine",
    tagline: "End-to-end data science pipeline with exploratory analysis, feature engineering, and ML model serving.",
    difficulty: "intermediate",
    estimatedHours: 25,
    skills: ["Python", "Applied Statistics", "NumPy & Pandas", "Machine Learning", "Data Visualization"],
    careerPaths: ["data-scientist", "data-analyst"],
    objective:
      "Analyze historical subscription telecommunications data, identify primary indicators of customer turnover, train predictive classification models, and present actionable retention strategies.",
    requirements: [
      "Conduct in-depth Exploratory Data Analysis (EDA) uncovering key churn correlations.",
      "Engineer behavioral features (tenure-to-spend ratios, contract type, customer support calls).",
      "Train and compare Logistic Regression, Random Forest, and XGBoost models using cross-validation.",
      "Evaluate performance with Precision-Recall curves, F1-score, and cost-benefit threshold optimization.",
      "Build an interactive Streamlit or web dashboard allowing managers to test customer profiles.",
    ],
    suggestedArchitecture: [
      "Data Processing: Pandas and NumPy for feature wrangling and missing value imputation.",
      "Visualization: Seaborn and Matplotlib for correlation heatmaps and ROC curves.",
      "Modeling: Scikit-Learn and XGBoost for ensemble classification.",
      "Interpretation: SHAP (SHapley Additive exPlanations) for feature importance transparency.",
      "Interactive UI: Streamlit app for real-time risk scoring.",
    ],
    implementationStages: [
      {
        stage: "Stage 1: Exploratory Data Analysis",
        tasks: [
          "Load dataset, handle nulls, analyze class imbalance, and generate correlation plots.",
          "Document business hypotheses regarding reasons for churn.",
        ],
      },
      {
        stage: "Stage 2: Feature Pipelines & Modeling",
        tasks: [
          "Build Scikit-Learn ColumnTransformer for one-hot encoding and standard scaling.",
          "Train baseline model and hyperparameter tune XGBoost classifier.",
        ],
      },
      {
        stage: "Stage 3: Business Dashboard & Recommendations",
        tasks: [
          "Compute SHAP summary plots highlighting top retention risk factors.",
          "Deploy Streamlit dashboard predicting churn probability for incoming accounts.",
        ],
      },
    ],
    suggestedTechStack: ["Python 3.11", "Pandas", "Scikit-Learn", "XGBoost", "Streamlit", "SHAP"],
    learningPrerequisites: ["Python for Data Analysis", "Applied Statistics", "Supervised Machine Learning"],
    relatedJobsQuery: "Data Scientist",
  },
  {
    id: "proj-k8s-cluster",
    title: "Microservices CI/CD Deployment with Docker & Kubernetes",
    tagline: "Automated cloud-native infrastructure with containerized services, Helm charts, and GitHub Actions.",
    difficulty: "advanced",
    estimatedHours: 30,
    skills: ["Docker", "Kubernetes", "Linux & Bash", "CI/CD", "Terraform (IaC)"],
    careerPaths: ["devops-engineer"],
    objective:
      "Package a multi-tier web application into optimized Docker containers, deploy to a local/cloud Kubernetes cluster using Helm, and configure an automated GitHub Actions CI/CD pipeline.",
    requirements: [
      "Author secure, multi-stage Dockerfiles reducing final image size under 100MB.",
      "Create Kubernetes manifests for Deployments, ClusterIP Services, Ingress, and Secrets.",
      "Package Kubernetes configurations into a modular Helm chart with environment values.",
      "Configure automated GitHub Actions workflow building and testing on every pull request.",
      "Implement health probes (liveness & readiness) and resource limits (CPU/Memory).",
    ],
    suggestedArchitecture: [
      "Containerization: Docker with alpine-based multi-stage build layers.",
      "Orchestration: Kubernetes (k3s, Minikube, or EKS) managing pod lifecycles.",
      "Packaging: Helm 3 managing release revisions and parameter values.",
      "CI/CD: GitHub Actions runners executing linting, unit tests, and image push.",
      "Ingress: NGINX Ingress Controller routing host-based traffic.",
    ],
    implementationStages: [
      {
        stage: "Stage 1: Dockerization & Optimization",
        tasks: [
          "Write multi-stage Dockerfiles for frontend and backend microservices.",
          "Verify container security scanning with Trivy.",
        ],
      },
      {
        stage: "Stage 2: Kubernetes Manifests & Helm",
        tasks: [
          "Define Pod specifications, horizontal pod autoscaling (HPA), and config maps.",
          "Template values into a reusable Helm chart.",
        ],
      },
      {
        stage: "Stage 3: CI/CD Pipeline Automation",
        tasks: [
          "Build GitHub Actions workflow triggering on git push to main.",
          "Add dry-run validation and automated linting checks.",
        ],
      },
    ],
    suggestedTechStack: ["Docker", "Kubernetes", "Helm", "GitHub Actions", "Bash"],
    learningPrerequisites: ["Linux Administration", "Docker Fundamentals", "Computer Networking"],
    relatedJobsQuery: "DevOps Engineer",
  },
  {
    id: "proj-cli-expense-tracker",
    title: "Command-Line Expense & Finance Automation Tracker",
    tagline: "Build a robust CLI application with Python, SQLite, rich terminal UI, and automated monthly reporting.",
    difficulty: "beginner",
    estimatedHours: 15,
    skills: ["Python", "SQL", "SQLite"],
    careerPaths: ["python-fundamentals", "data-analyst"],
    objective:
      "Develop an intuitive terminal application that records transactions, parses CSV receipts, manages categorized expense budgets, and generates monthly summary insights.",
    requirements: [
      "Interactive command-line interface using argparse or Click with subcommands.",
      "Persistent SQLite database with relational tables for Categories and Expenses.",
      "Input validation, error recovery, and graceful handling of bad inputs.",
      "Generate monthly spend breakdown tables and category percentage distributions.",
      "Export summary reports to CSV and JSON formats.",
    ],
    suggestedArchitecture: [
      "CLI Layer: Click or Typer for subcommands, options, and help text formatting.",
      "Terminal Styling: Rich library for rendering styled tables, progress bars, and colored warnings.",
      "Database Layer: SQLite3 with Python context managers and parametrized queries.",
      "Export Module: Built-in csv and json modules for file generation.",
    ],
    implementationStages: [
      {
        stage: "Stage 1: Database Schema & CLI Commands",
        tasks: [
          "Initialize SQLite schema with foreign keys and index on expense dates.",
          "Implement `add`, `list`, and `delete` commands with validation.",
        ],
      },
      {
        stage: "Stage 2: Analytics & Budget Tracking",
        tasks: [
          "Write SQL aggregation queries for monthly spend totals by category.",
          "Add warning thresholds when budget limits are exceeded.",
        ],
      },
      {
        stage: "Stage 3: Testing & Packaging",
        tasks: [
          "Write pytest unit tests for database queries and data validation.",
          "Package script into an executable setup.py / pyproject.toml.",
        ],
      },
    ],
    suggestedTechStack: ["Python 3.11", "SQLite3", "Click", "Rich", "pytest"],
    learningPrerequisites: ["Python Basics", "Control Flow & Loops", "Data Structures"],
    relatedJobsQuery: "Python Developer",
  },
  {
    id: "proj-rest-api-crud",
    title: "High-Performance RESTful Inventory & Orders API",
    tagline: "Production REST API with JWT authentication, relational database pooling, and OpenAPI documentation.",
    difficulty: "intermediate",
    estimatedHours: 25,
    skills: ["Node.js & Express", "TypeScript", "PostgreSQL", "REST APIs", "Authentication"],
    careerPaths: ["full-stack-developer"],
    objective:
      "Architect a robust REST API service handling inventory management, product catalogs, order processing, and customer accounts with strict validation and transaction isolation.",
    requirements: [
      "RESTful API design adhering to HTTP status code conventions and pagination standards.",
      "Role-based authorization (Admin vs Customer) with JWT access & refresh tokens.",
      "ACID database transactions ensuring order stock decrements are atomic.",
      "Automated OpenAPI (Swagger) interactive documentation.",
      "Comprehensive test suite covering authentication, validation, and database edge cases.",
    ],
    suggestedArchitecture: [
      "Service Layer: Express.js or Fastify with TypeScript strict mode.",
      "Database Layer: PostgreSQL managed with Prisma ORM or Drizzle.",
      "Authentication: JWT (JSON Web Tokens) with argon2 password hashing.",
      "Validation: Zod schema parsing on all request bodies and query parameters.",
    ],
    implementationStages: [
      {
        stage: "Stage 1: Architecture & Auth",
        tasks: [
          "Set up TypeScript project with ESLint, Prettier, and Prisma client.",
          "Implement user registration, login, and JWT middleware verification.",
        ],
      },
      {
        stage: "Stage 2: CRUD & Relational Transactions",
        tasks: [
          "Create endpoints for Products, Categories, and Orders.",
          "Implement Prisma transactions for placing orders and checking stock.",
        ],
      },
      {
        stage: "Stage 3: API Docs & Tests",
        tasks: [
          "Configure Swagger UI documentation at /api/docs.",
          "Write integration tests with Supertest against a test database.",
        ],
      },
    ],
    suggestedTechStack: ["Node.js", "TypeScript", "Express / Fastify", "PostgreSQL", "Prisma", "Zod"],
    learningPrerequisites: ["JavaScript & TypeScript", "Node.js Backend", "PostgreSQL"],
    relatedJobsQuery: "Backend Engineer",
  },
  {
    id: "proj-owasp-audit",
    title: "Enterprise Web Application Security Audit & Hardening",
    tagline: "Conduct rigorous vulnerability scanning, OWASP Top 10 auditing, and implement security hardening.",
    difficulty: "intermediate",
    estimatedHours: 25,
    skills: ["Cybersecurity", "Web Security", "OWASP", "Network Security"],
    careerPaths: ["cybersecurity"],
    objective:
      "Perform a simulated black-box and white-box security review of a vulnerable web application, exploit vulnerabilities in a safe lab environment, and implement remediation code patches.",
    requirements: [
      "Identify and document 5 distinct OWASP Top 10 vulnerabilities (SQLi, XSS, CSRF, IDOR, Misconfig).",
      "Draft reproducible Proof of Concept (PoC) steps for each vulnerability.",
      "Apply defensive patches (parametrized queries, CSP headers, rate limiting, secure cookie flags).",
      "Re-test application to confirm vulnerabilities are resolved without breaking functionality.",
      "Publish an executive-ready vulnerability assessment and risk mitigation report.",
    ],
    suggestedArchitecture: [
      "Testing Target: OWASP Juice Shop or DVWA local Docker test instance.",
      "Analysis Tools: OWASP ZAP (Zed Attack Proxy), Burp Suite Community, curl.",
      "Remediation: Secure code refactoring with parameterized SQL, DOMPurify, and helmet.js.",
    ],
    implementationStages: [
      {
        stage: "Stage 1: Reconnaissance & Discovery",
        tasks: [
          "Set up local Docker target and intercept HTTP traffic with Burp Suite.",
          "Map application attack surface and catalog input fields.",
        ],
      },
      {
        stage: "Stage 2: Exploitation & Proof of Concept",
        tasks: [
          "Demonstrate SQL injection payload retrieving password hashes.",
          "Demonstrate stored XSS and session hijacking in user profile.",
        ],
      },
      {
        stage: "Stage 3: Remediation & Security Report",
        tasks: [
          "Apply security headers, input sanitation, and prepared statements.",
          "Produce a formal penetration testing report with CVSS severity ratings.",
        ],
      },
    ],
    suggestedTechStack: ["OWASP ZAP", "Burp Suite", "Docker", "Python / Bash", "Markdown"],
    learningPrerequisites: ["Linux Security Basics", "Network Protocols", "OWASP Web Security"],
    relatedJobsQuery: "Security Analyst",
  },
];
