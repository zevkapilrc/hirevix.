"""
Unified Dynamic Career Role Catalog Seeder (100+ Distinct Roles Across All Major Sectors)
Populates `career_roles_catalog` with Established, Growing, Emerging, and Experimental roles
across Software Engineering, AI & Data, Cloud & Security, Product & Business, Design & Creative,
Electronics & Core Engineering, and Other Professional Domains — each with a structured
role-specific multi-stage roadmap.
"""

from typing import Any, Dict, List
from app.database import SessionLocal
from app.models.ecosystem import CareerRoleCatalog
from app.services.scheduler_service import start_task_run, finish_task_run


def _default_roadmap(title: str, req_skills: List[str], tools: List[str]) -> List[Dict[str, Any]]:
    s1 = req_skills[:2] if req_skills else ["Core Fundamentals"]
    s2 = req_skills[2:4] if len(req_skills) > 2 else req_skills[:2]
    s3 = req_skills[4:6] if len(req_skills) > 4 else req_skills[-2:]
    t1 = tools[:3] if tools else ["Industry Tools"]
    return [
        {
            "stage": 1,
            "name": "Foundations",
            "estimatedHours": 35,
            "description": f"Build core fundamentals and domain literacy required for {title}.",
            "skills": s1,
            "projects": [f"Introductory {title} exercise or case study"],
        },
        {
            "stage": 2,
            "name": "Applied Practice",
            "estimatedHours": 55,
            "description": f"Practice hands-on {title} workflows using real tools and problem sets.",
            "skills": s2 + t1[:2],
            "projects": [f"Applied intermediate {title} project"],
        },
        {
            "stage": 3,
            "name": "Production & Specialization",
            "estimatedHours": 65,
            "description": f"Develop depth in production standards, optimization, and architecture for {title}.",
            "skills": s3 + t1,
            "projects": [f"Capstone production-grade {title} portfolio artifact"],
        },
        {
            "stage": 4,
            "name": "Portfolio & Documentation",
            "estimatedHours": 25,
            "description": f"Publish clear technical/business documentation and measurable outcomes for {title}.",
            "skills": ["Technical Documentation", "Case Framing", "Peer Review"],
            "projects": ["Portfolio showcase & GitHub/case-study repository"],
        },
        {
            "stage": 5,
            "name": "Placement & Interview Readiness",
            "estimatedHours": 30,
            "description": f"Prepare for technical, domain, and behavioral interviews targeting {title}.",
            "skills": ["Role Interview Prep", "STAR Storytelling", "Resume Alignment"],
            "projects": ["Tailored resume & 3 full self-paced mock assessments"],
        },
    ]


def _r(rid: str, title: str, domain: str, category: str, status: str, desc: str, skills: List[str], tools: List[str]) -> Dict[str, Any]:
    return {
        "role_id": rid,
        "title": title,
        "domain": domain,
        "category": category,
        "market_status": status,
        "description": desc,
        "required_skills": skills,
        "tools": tools,
    }


UNIFIED_CAREER_ROLES: List[Dict[str, Any]] = [
    # ── A. SOFTWARE ENGINEERING (29 roles) ───────────────────────────────
    _r("frontend-developer", "Frontend Developer", "Software & IT", "Software Engineering", "Established",
       "Builds responsive, accessible user interfaces using modern web frameworks.", ["HTML/CSS", "JavaScript", "TypeScript", "React", "Accessibility", "State Management"], ["Next.js", "Tailwind CSS", "Vite"]),
    _r("backend-developer", "Backend Developer", "Software & IT", "Software Engineering", "Established",
       "Develops server-side APIs, business logic, databases, and scalable services.", ["Python/Node/Java", "REST APIs", "SQL", "Auth & Security", "Caching", "Testing"], ["FastAPI", "PostgreSQL", "Redis"]),
    _r("full-stack-developer", "Full Stack Developer", "Software & IT", "Software Engineering", "Established",
       "Owns end-to-end delivery across frontend interfaces, backend APIs, and databases.", ["TypeScript", "React", "APIs", "SQL", "Authentication", "Deployment"], ["Next.js", "FastAPI", "Docker"]),
    _r("software-engineer", "Software Engineer", "Software & IT", "Software Engineering", "Established",
       "Designs, implements, tests, and maintains reliable production software systems.", ["DSA", "OOP", "SQL", "System Design", "Testing", "Git"], ["Python", "Java", "Docker"]),
    _r("software-developer", "Software Developer", "Software & IT", "Software Engineering", "Established",
       "Writes, debugs, and ships application features matching user and business needs.", ["Programming", "DSA", "APIs", "Databases", "Debugging", "Git"], ["VS Code", "GitHub", "SQL"]),
    _r("application-developer", "Application Developer", "Software & IT", "Software Engineering", "Established",
       "Builds desktop, enterprise, or cloud-connected software applications.", ["OOP", "UI Frameworks", "APIs", "Databases", "Testing", "Packaging"], ["Java/C#", "SQL", "Git"]),
    _r("web-developer", "Web Developer", "Software & IT", "Software Engineering", "Established",
       "Develops interactive websites, web apps, and CMS/e-commerce experiences.", ["HTML/CSS", "JavaScript", "Responsive Design", "REST APIs", "SEO Basics", "Performance"], ["React", "Next.js", "Tailwind"]),
    _r("mobile-app-developer", "Mobile App Developer", "Software & IT", "Software Engineering", "Established",
       "Builds cross-platform mobile apps for Android and iOS devices.", ["Mobile UI", "State Management", "REST APIs", "Offline Storage", "Testing", "App Release"], ["Flutter", "React Native", "Git"]),
    _r("android-developer", "Android Developer", "Software & IT", "Software Engineering", "Established",
       "Develops native Android applications using Kotlin, Jetpack Compose, and Android SDK.", ["Kotlin", "Jetpack Compose", "MVVM", "REST APIs", "Room DB", "Testing"], ["Android Studio", "Gradle", "Firebase"]),
    _r("ios-developer", "iOS Developer", "Software & IT", "Software Engineering", "Established",
       "Creates native iOS applications with Swift, SwiftUI, and Apple platform APIs.", ["Swift", "SwiftUI", "Concurrency", "Core Data", "REST APIs", "Testing"], ["Xcode", "TestFlight", "Instruments"]),
    _r("java-developer", "Java Developer", "Software & IT", "Software Engineering", "Established",
       "Builds enterprise backend systems, microservices, and APIs on the JVM.", ["Java", "Spring Boot", "OOP", "SQL", "Concurrency", "JUnit"], ["Maven/Gradle", "PostgreSQL", "Docker"]),
    _r("python-developer", "Python Developer", "Software & IT", "Software Engineering", "Established",
       "Develops backend services, automation pipelines, APIs, and data tools in Python.", ["Python", "FastAPI/Django", "SQL", "Async Programming", "Testing", "Git"], ["pytest", "PostgreSQL", "Docker"]),
    _r("dotnet-developer", ".NET Developer", "Software & IT", "Software Engineering", "Established",
       "Builds enterprise web applications, APIs, and cloud services on C#/.NET.", ["C#", ".NET Core", "ASP.NET", "SQL Server", "Entity Framework", "Testing"], ["Visual Studio", "Azure", "Docker"]),
    _r("php-developer", "PHP Developer", "Software & IT", "Software Engineering", "Established",
       "Develops web applications, APIs, and content platforms using PHP/Laravel.", ["PHP", "Laravel", "MySQL", "REST APIs", "Security Basics", "Git"], ["Composer", "MySQL", "Nginx"]),
    _r("embedded-software-engineer", "Embedded Software Engineer", "Electronics & Hardware", "Software Engineering", "Established",
       "Writes firmware and real-time software for constrained microcontrollers and devices.", ["C", "C++", "RTOS", "Microcontrollers", "SPI/I2C/UART", "Debugging"], ["STM32", "ESP32", "GCC"]),
    _r("systems-engineer", "Systems Engineer", "Software & IT", "Software Engineering", "Established",
       "Builds low-level operating system tooling, networking, and performance-critical services.", ["C/C++/Rust", "Linux Internals", "Networking", "Concurrency", "Profiling", "Security"], ["GDB", "perf", "systemd"]),
    _r("qa-engineer", "QA Engineer", "Software & IT", "Software Engineering", "Established",
       "Plans test strategies, executes manual/automated checks, and prevents regressions.", ["Test Planning", "Bug Triage", "SQL", "API Testing", "Agile QA", "Documentation"], ["Jira", "Postman", "Playwright"]),
    _r("software-test-engineer", "Software Test Engineer", "Software & IT", "Software Engineering", "Established",
       "Designs functional, integration, and performance test suites for software releases.", ["Functional Testing", "Regression Testing", "Test Cases", "SQL", "Defect Tracking", "Automation Basics"], ["Selenium", "Postman", "TestRail"]),
    _r("automation-test-engineer", "Automation Test Engineer", "Software & IT", "Software Engineering", "Established",
       "Builds maintainable end-to-end and API test automation integrated into CI/CD.", ["UI Automation", "API Testing", "Scripting", "CI/CD", "Assertions", "Reporting"], ["Playwright", "Cypress", "pytest"]),
    _r("sdet", "SDET (Software Development Engineer in Test)", "Software & IT", "Software Engineering", "Established",
       "Engineers test frameworks, mocks, load harnesses, and quality tooling as code.", ["Programming", "DSA", "Test Frameworks", "CI/CD", "Performance Testing", "Debugging"], ["Playwright", "k6", "GitHub Actions"]),
    _r("devops-engineer", "DevOps Engineer", "Cloud & Infrastructure", "Software Engineering", "Established",
       "Automates builds, deployments, infrastructure-as-code, and observability stacks.", ["Linux", "Docker", "Kubernetes", "CI/CD", "IaC", "Networking"], ["Terraform", "GitHub Actions", "Prometheus"]),
    _r("site-reliability-engineer", "Site Reliability Engineer (SRE)", "Cloud & Infrastructure", "Software Engineering", "Established",
       "Ensures uptime, SLOs, incident response, and automated failover at scale.", ["SLOs/SLIs", "Observability", "Linux", "Distributed Systems", "Incident Response", "Scripting"], ["Prometheus", "Grafana", "Kubernetes"]),
    _r("platform-engineer", "Platform Engineer", "Cloud & Infrastructure", "Software Engineering", "Growing",
       "Builds internal developer platforms, golden paths, and self-service infrastructure.", ["Kubernetes", "IaC", "CI/CD", "APIs", "Security", "Developer Experience"], ["Backstage", "Terraform", "ArgoCD"]),
    _r("cloud-engineer", "Cloud Engineer", "Cloud & Infrastructure", "Software Engineering", "Established",
       "Provisions, secures, monitors, and optimizes workloads across cloud providers.", ["Cloud Architecture", "IAM", "Networking", "Storage", "Cost Optimization", "Linux"], ["AWS", "Azure", "GCP"]),
    _r("cloud-architect", "Cloud Architect", "Cloud & Infrastructure", "Software Engineering", "Established",
       "Designs multi-region, resilient, secure, cost-effective cloud system architectures.", ["Distributed Systems", "IAM", "Networking", "HA/DR", "FinOps", "Security"], ["AWS", "Terraform", "Kubernetes"]),
    _r("infrastructure-engineer", "Infrastructure Engineer", "Cloud & Infrastructure", "Software Engineering", "Established",
       "Manages servers, networks, storage, virtualization, and core reliability.", ["Linux", "Networking", "Virtualization", "Automation", "Monitoring", "Security"], ["Ansible", "Terraform", "VMware"]),
    _r("cybersecurity-engineer", "Cybersecurity Engineer", "Cybersecurity", "Software Engineering", "Established",
       "Hardens applications, networks, and cloud workloads against evolving threats.", ["Network Security", "AppSec", "IAM", "Threat Modeling", "SIEM", "Vulnerability Mgmt"], ["OWASP ZAP", "Burp Suite", "Splunk"]),
    _r("application-security-engineer", "Application Security Engineer", "Cybersecurity", "Software Engineering", "Established",
       "Embeds secure design, code review, SAST/DAST, and threat modeling into SDLC.", ["OWASP Top 10", "Secure Coding", "Threat Modeling", "SAST/DAST", "Auth", "APIs"], ["Semgrep", "Burp Suite", "GitHub Security"]),
    _r("network-engineer", "Network Engineer", "Cloud & Infrastructure", "Software Engineering", "Established",
       "Designs, configures, troubleshoots, and secures enterprise LAN/WAN/cloud networks.", ["TCP/IP", "Routing & Switching", "DNS/DHCP", "Firewalls", "VPNs", "Troubleshooting"], ["Cisco", "Wireshark", "VPC"]),

    # ── B. ARTIFICIAL INTELLIGENCE & DATA (19 roles) ─────────────────────
    _r("ai-engineer", "AI Engineer", "AI & Data", "AI & Data", "Growing",
       "Builds and deploys production AI products combining ML models, APIs, and evals.", ["Python", "Machine Learning", "PyTorch", "LLMs", "APIs", "Evaluation"], ["FastAPI", "Docker", "Hugging Face"]),
    _r("machine-learning-engineer", "Machine Learning Engineer", "AI & Data", "AI & Data", "Established",
       "Productionizes supervised and deep learning models with reliable pipelines.", ["Python", "Machine Learning", "Deep Learning", "SQL", "Statistics", "MLOps"], ["PyTorch", "Scikit-Learn", "MLflow"]),
    _r("deep-learning-engineer", "Deep Learning Engineer", "AI & Data", "AI & Data", "Established",
       "Trains and optimizes neural networks for vision, speech, and sequence tasks.", ["Python", "Neural Networks", "PyTorch", "CNNs/Transformers", "GPUs", "Optimization"], ["PyTorch", "CUDA", "ONNX"]),
    _r("genai-engineer", "Generative AI Engineer", "AI & Data", "AI & Data", "Growing",
       "Develops generative AI workflows using foundation models, RAG, and guardrails.", ["Python", "LLMs", "RAG", "Prompt Engineering", "Vector DBs", "Evaluation"], ["LangGraph", "pgvector", "FastAPI"]),
    _r("llm-engineer", "LLM Engineer", "AI & Data", "AI & Data", "Growing",
       "Fine-tunes, aligns, benchmarks, and optimizes inference for large language models.", ["Python", "Transformers", "Fine-Tuning", "PyTorch", "Inference Opt", "Evaluation"], ["Hugging Face", "vLLM", "LoRA/PEFT"]),
    _r("ai-research-engineer", "AI Research Engineer", "AI & Data", "AI & Data", "Established",
       "Implements, reproduces, and scales novel ML algorithms from research papers.", ["Python", "Math/Linear Algebra", "PyTorch", "Experimentation", "Distributed Training", "Reading Papers"], ["PyTorch", "JAX", "Weights & Biases"]),
    _r("nlp-engineer", "NLP Engineer", "AI & Data", "AI & Data", "Established",
       "Builds text extraction, classification, semantic search, and translation systems.", ["Python", "NLP", "Transformers", "PyTorch", "Evaluation", "APIs"], ["spaCy", "Hugging Face", "FastAPI"]),
    _r("computer-vision-engineer", "Computer Vision Engineer", "AI & Data", "AI & Data", "Established",
       "Develops object detection, segmentation, OCR, and video understanding systems.", ["Python", "OpenCV", "Deep Learning", "CNNs/ViTs", "PyTorch", "Edge Optimization"], ["OpenCV", "YOLO", "TensorRT"]),
    _r("mlops-engineer", "MLOps Engineer", "AI & Data", "AI & Data", "Growing",
       "Automates ML training, registries, serving, CI/CD, and drift monitoring.", ["Python", "Docker", "Kubernetes", "CI/CD", "Model Serving", "Monitoring"], ["MLflow", "Kubeflow", "Terraform"]),
    _r("data-scientist", "Data Scientist", "AI & Data", "AI & Data", "Established",
       "Extracts insights and builds predictive models using stats and experimentation.", ["Python", "SQL", "Statistics", "Machine Learning", "Experimentation", "Visualization"], ["Pandas", "Scikit-Learn", "Jupyter"]),
    _r("data-analyst", "Data Analyst", "AI & Data", "AI & Data", "Established",
       "Turns raw datasets into SQL queries, KPI dashboards, and business decisions.", ["SQL", "Excel", "Statistics", "Data Visualization", "Business Acumen", "Python Basics"], ["Power BI", "Tableau", "PostgreSQL"]),
    _r("bi-analyst", "Business Intelligence Analyst", "AI & Data", "AI & Data", "Established",
       "Designs executive dashboards, semantic layers, and self-service reporting.", ["SQL", "BI Modeling", "DAX/LookML", "Data Storytelling", "KPIs", "Excel"], ["Power BI", "Tableau", "Looker"]),
    _r("business-analyst", "Business Analyst", "Business & Management", "AI & Data", "Established",
       "Bridges business stakeholders and tech teams via requirements and KPI analysis.", ["Requirements Gathering", "SQL", "Process Modeling", "Excel", "Stakeholder Mgmt", "Communication"], ["Jira", "Excel", "Power BI"]),
    _r("data-engineer", "Data Engineer", "AI & Data", "AI & Data", "Established",
       "Builds scalable ETL/ELT pipelines, warehouses, and lakehouse data platforms.", ["SQL", "Python", "ETL/ELT", "Data Modeling", "Distributed Systems", "Cloud"], ["Airflow", "dbt", "Spark"]),
    _r("analytics-engineer", "Analytics Engineer", "AI & Data", "AI & Data", "Growing",
       "Transforms raw data into clean, tested, documented warehouse models for BI.", ["SQL", "dbt", "Dimensional Modeling", "Git", "Data Quality", "Python Basics"], ["dbt", "Snowflake", "BigQuery"]),
    _r("database-developer", "Database Developer", "AI & Data", "AI & Data", "Established",
       "Designs schemas, stored procedures, indexes, and tuned SQL queries.", ["SQL", "Query Tuning", "Schema Design", "Transactions", "Indexing", "Backup Basics"], ["PostgreSQL", "MySQL", "SQL Server"]),
    _r("database-administrator", "Database Administrator (DBA)", "AI & Data", "AI & Data", "Established",
       "Operates database availability, backups, replication, security, and tuning.", ["SQL", "Replication", "Backup/Recovery", "Security", "Performance Tuning", "Linux"], ["PostgreSQL", "Oracle", "MySQL"]),
    _r("data-architect", "Data Architect", "AI & Data", "AI & Data", "Established",
       "Defines enterprise data governance, modeling standards, and lakehouse strategy.", ["Data Modeling", "Cloud Warehouses", "Governance", "Streaming", "Security", "Cost Mgmt"], ["Snowflake", "Kafka", "dbt"]),
    _r("research-scientist", "Research Scientist", "Research", "AI & Data", "Established",
       "Conducts original scientific or algorithmic research and publishes validated findings.", ["Math/Stats", "Experimental Design", "Python", "Scientific Writing", "Literature Review", "Modeling"], ["PyTorch", "LaTeX", "Jupyter"]),

    # ── C. CLOUD, INFRASTRUCTURE & SECURITY (13 roles) ───────────────────
    _r("aws-cloud-engineer", "AWS Cloud Engineer", "Cloud & Infrastructure", "Cloud & Security", "Established",
       "Architects and operates workloads across AWS compute, networking, and IAM.", ["AWS EC2/Lambda", "VPC/IAM", "S3/RDS", "Terraform", "Monitoring", "Linux"], ["AWS", "CloudFormation", "Terraform"]),
    _r("azure-cloud-engineer", "Azure Cloud Engineer", "Cloud & Infrastructure", "Cloud & Security", "Established",
       "Deploys and governs enterprise infrastructure on Microsoft Azure.", ["Azure VMs/AKS", "Entra ID", "Networking", "IaC", "Security", "Cost Mgmt"], ["Azure", "Bicep", "Terraform"]),
    _r("gcp-cloud-engineer", "Google Cloud Engineer", "Cloud & Infrastructure", "Cloud & Security", "Established",
       "Builds scalable applications and data workloads on Google Cloud Platform.", ["GKE/Cloud Run", "IAM/VPC", "BigQuery", "Terraform", "Monitoring", "Linux"], ["GCP", "Terraform", "Kubernetes"]),
    _r("kubernetes-engineer", "Kubernetes Engineer", "Cloud & Infrastructure", "Cloud & Security", "Growing",
       "Designs, secures, and scales production Kubernetes clusters and operators.", ["Kubernetes", "Docker", "Helm", "Networking", "RBAC", "Observability"], ["Helm", "ArgoCD", "Prometheus"]),
    _r("devsecops-engineer", "DevSecOps Engineer", "Cybersecurity", "Cloud & Security", "Growing",
       "Automates security scanning, secrets management, and compliance inside CI/CD.", ["CI/CD", "SAST/DAST", "Container Security", "IAM", "IaC Security", "Linux"], ["Trivy", "Vault", "GitHub Actions"]),
    _r("security-analyst", "Security Analyst", "Cybersecurity", "Cloud & Security", "Established",
       "Monitors security alerts, investigates incidents, and recommends mitigations.", ["SIEM", "Log Analysis", "Networking", "Incident Triage", "Threats", "Reporting"], ["Splunk", "Wireshark", "MITRE ATT&CK"]),
    _r("soc-analyst", "SOC Analyst", "Cybersecurity", "Cloud & Security", "Established",
       "Performs real-time threat monitoring, triage, and escalation in a security center.", ["SIEM", "Alert Triage", "EDR", "Packet Analysis", "Incident Response", "Playbooks"], ["Splunk", "QRadar", "CrowdStrike"]),
    _r("penetration-tester", "Penetration Tester", "Cybersecurity", "Cloud & Security", "Established",
       "Conducts authorized security assessments to identify exploitable vulnerabilities.", ["Web/Network Pentesting", "OWASP", "Scripting", "Exploit Basics", "Reporting", "Ethics"], ["Burp Suite", "Nmap", "Metasploit"]),
    _r("security-consultant", "Security Consultant", "Cybersecurity", "Cloud & Security", "Established",
       "Advises organizations on security architecture, risk reduction, and compliance.", ["Risk Assessment", "Security Architecture", "ISO/SOC2", "Threat Modeling", "Communication", "Auditing"], ["NIST", "ISO 27001", "Cloud IAM"]),
    _r("network-security-engineer", "Network Security Engineer", "Cybersecurity", "Cloud & Security", "Established",
       "Secures network perimeters using firewalls, IDS/IPS, VPNs, and zero-trust controls.", ["Firewalls", "IDS/IPS", "Zero Trust", "TCP/IP", "VPNs", "Packet Capture"], ["Palo Alto", "Wireshark", "Snort"]),
    _r("cloud-security-engineer", "Cloud Security Engineer", "Cybersecurity", "Cloud & Security", "Growing",
       "Implements cloud IAM, CSPM, encryption, and workload security guardrails.", ["Cloud IAM", "CSPM", "VPC Security", "KMS", "Compliance", "Automation"], ["AWS/Azure/GCP", "Terraform", "OPA"]),
    _r("infosec-analyst", "Information Security Analyst", "Cybersecurity", "Cloud & Security", "Established",
       "Protects sensitive organizational data through policies, audits, and controls.", ["Data Protection", "Risk Management", "Access Control", "Incident Response", "Awareness", "Compliance"], ["GRC Tools", "SIEM", "ISO 27001"]),
    _r("digital-forensics-analyst", "Digital Forensics Analyst", "Cybersecurity", "Cloud & Security", "Established",
       "Collects, preserves, and analyzes digital evidence following security incidents.", ["Disk/Memory Forensics", "Chain of Custody", "Log Analysis", "Malware Basics", "Reporting", "Legal Basics"], ["Autopsy", "Volatility", "Wireshark"]),

    # ── D. PRODUCT, BUSINESS & MANAGEMENT (12 roles) ─────────────────────
    _r("product-manager", "Product Manager", "Business & Management", "Product & Management", "Established",
       "Defines product vision, discovery, roadmaps, KPIs, and cross-functional delivery.", ["Product Discovery", "Roadmapping", "Prioritization", "Analytics", "Writing PRDs", "Stakeholder Mgmt"], ["Jira", "Figma", "SQL"]),
    _r("associate-product-manager", "Associate Product Manager", "Business & Management", "Product & Management", "Established",
       "Supports product discovery, specs, QA, and metric tracking for product squads.", ["User Stories", "Wireframing", "SQL Basics", "Prioritization", "Communication", "Research"], ["Linear", "Figma", "Notion"]),
    _r("project-manager", "Project Manager", "Business & Management", "Product & Management", "Established",
       "Plans schedules, budgets, risks, and stakeholder communication to deliver projects.", ["Planning", "Risk Management", "Budgeting", "Agile/Waterfall", "Communication", "Reporting"], ["Jira", "MS Project", "Excel"]),
    _r("program-manager", "Program Manager", "Business & Management", "Product & Management", "Established",
       "Coordinates multiple interdependent projects aligned to strategic business goals.", ["Cross-Team Coordination", "Roadmaps", "Risk Tracking", "Executive Reporting", "Governance", "Budgeting"], ["Jira", "Smartsheet", "Power BI"]),
    _r("product-analyst", "Product Analyst", "Business & Management", "Product & Management", "Established",
       "Measures feature adoption, funnels, retention, and A/B experiments for product teams.", ["SQL", "Experimentation", "Funnel Analytics", "Statistics", "Storytelling", "Dashboards"], ["Amplitude", "SQL", "Tableau"]),
    _r("business-operations-analyst", "Business Operations Analyst", "Business & Management", "Product & Management", "Established",
       "Optimizes business processes, capacity planning, KPIs, and operational execution.", ["SQL", "Excel", "Process Design", "KPI Tracking", "Forecasting", "Communication"], ["Excel", "SQL", "Notion"]),
    _r("operations-manager", "Operations Manager", "Business & Management", "Product & Management", "Established",
       "Oversees daily workflows, SLAs, staffing, vendor management, and quality standards.", ["Process Optimization", "SLA Mgmt", "Leadership", "Budgeting", "Analytics", "Negotiation"], ["ERP", "Excel", "BI Dashboards"]),
    _r("management-consultant", "Management Consultant", "Business & Management", "Product & Management", "Established",
       "Solves strategic, operational, and growth problems for business leadership.", ["Structured Problem Solving", "Financial Modeling", "Market Research", "Presentations", "Data Analysis", "Communication"], ["Excel", "PowerPoint", "SQL"]),
    _r("strategy-analyst", "Strategy Analyst", "Business & Management", "Product & Management", "Established",
       "Evaluates market trends, competitive positioning, pricing, and expansion bets.", ["Market Sizing", "Competitive Analysis", "Modeling", "Excel", "Storytelling", "Research"], ["Excel", "BI Tools", "Slides"]),
    _r("technical-program-manager", "Technical Program Manager", "Business & Management", "Product & Management", "Established",
       "Drives complex engineering programs spanning architecture, dependencies, and launch.", ["Technical Literacy", "Program Planning", "Risk Mitigation", "Dependency Mgmt", "Communication", "Metrics"], ["Jira", "Confluence", "GitHub"]),
    _r("scrum-master", "Scrum Master", "Business & Management", "Product & Management", "Established",
       "Facilitates agile ceremonies, removes blockers, and coaches high-performing teams.", ["Scrum/Kanban", "Facilitation", "Coaching", "Metrics", "Conflict Resolution", "Agile Tools"], ["Jira", "Miro", "Confluence"]),
    _r("product-owner", "Product Owner", "Business & Management", "Product & Management", "Established",
       "Owns backlog prioritization, acceptance criteria, and value delivery in agile teams.", ["Backlog Mgmt", "User Stories", "Prioritization", "Stakeholder Alignment", "Agile", "Analytics"], ["Jira", "Linear", "Figma"]),

    # ── E. DESIGN & CREATIVE TECHNOLOGY (12 roles) ───────────────────────
    _r("ui-designer", "UI Designer", "Design", "Design & Creative", "Established",
       "Crafts polished visual interfaces, typography, color systems, and components.", ["Visual Hierarchy", "Typography", "Color Theory", "Design Systems", "Responsive UI", "Prototyping"], ["Figma", "Tokens", "Illustrator"]),
    _r("ux-designer", "UX Designer", "Design", "Design & Creative", "Established",
       "Designs intuitive user journeys through research, IA, wireframes, and usability testing.", ["User Research", "Information Architecture", "Wireframing", "Usability Testing", "Prototyping", "Accessibility"], ["Figma", "FigJam", "Maze"]),
    _r("ui-ux-designer", "UI/UX Designer", "Design", "Design & Creative", "Established",
       "Combines user experience research with crisp visual interface design.", ["UX Research", "Wireframing", "Visual Design", "Design Systems", "Prototyping", "Accessibility"], ["Figma", "FigJam", "Maze"]),
    _r("product-designer", "Product Designer", "Design", "Design & Creative", "Established",
       "Owns end-to-end product design linking user problems to measurable business goals.", ["Product Thinking", "UX/UI", "Prototyping", "Experimentation", "Design Systems", "Collaboration"], ["Figma", "Linear", "Analytics"]),
    _r("ux-researcher", "UX Researcher", "Design", "Design & Creative", "Established",
       "Conducts interviews, surveys, and usability studies to guide product decisions.", ["Qualitative Research", "Quantitative Surveys", "Usability Testing", "Synthesis", "Research Ops", "Storytelling"], ["Dovetail", "Maze", "FigJam"]),
    _r("interaction-designer", "Interaction Designer", "Design", "Design & Creative", "Established",
       "Shapes micro-interactions, flows, motion feedback, and interactive states.", ["Interaction Flows", "Prototyping", "Motion Basics", "Accessibility", "Usability", "Systems Thinking"], ["Figma", "ProtoPie", "Framer"]),
    _r("graphic-designer", "Graphic Designer", "Design", "Design & Creative", "Established",
       "Creates brand identities, marketing assets, layouts, and visual communications.", ["Typography", "Layout", "Branding", "Color Theory", "Print/Digital Specs", "Critique"], ["Photoshop", "Illustrator", "InDesign"]),
    _r("motion-designer", "Motion Designer", "Design", "Design & Creative", "Established",
       "Produces animated graphics, product explainers, and kinetic UI sequences.", ["Animation Principles", "Timing", "Storyboarding", "Typography", "Compositing", "Audio Sync"], ["After Effects", "Lottie", "Blender"]),
    _r("3d-designer", "3D Designer", "Design", "Design & Creative", "Established",
       "Models, textures, lights, and renders 3D assets for products, web, and media.", ["3D Modeling", "UV/Texturing", "Lighting", "Rendering", "Topology", "Optimization"], ["Blender", "Substance", "Unreal"]),
    _r("game-developer", "Game Developer", "Design", "Design & Creative", "Established",
       "Implements gameplay mechanics, physics, shaders, and tooling in game engines.", ["C++/C#", "Math/Vectors", "Game Physics", "AI Basics", "Optimization", "Debugging"], ["Unity", "Unreal Engine", "Git"]),
    _r("game-designer", "Game Designer", "Design", "Design & Creative", "Established",
       "Designs game rules, progression loops, levels, economy, and player experience.", ["Systems Design", "Level Design", "Balancing", "Prototyping", "Narrative", "Playtesting"], ["Unity", "Unreal", "Docs"]),
    _r("ar-vr-developer", "AR/VR Developer", "Emerging Technologies", "Design & Creative", "Emerging",
       "Builds immersive spatial computing, mixed reality, and interactive 3D experiences.", ["3D Math", "C#/C++", "Spatial UI", "Performance Tuning", "Tracking APIs", "Prototyping"], ["Unity", "Unreal", "OpenXR"]),

    # ── F. ELECTRONICS, ELECTRICAL & CORE ENGINEERING (16 roles) ─────────
    _r("electronics-engineer", "Electronics Engineer", "Electronics & Hardware", "Core Engineering", "Established",
       "Designs analog/digital circuits, tests hardware prototypes, and validates specs.", ["Circuit Design", "Analog/Digital", "Microcontrollers", "Testing", "Datasheets", "PCB Basics"], ["LTspice", "Oscilloscope", "KiCad"]),
    _r("electrical-engineer", "Electrical Engineer", "Core Engineering", "Core Engineering", "Established",
       "Designs electrical power systems, distribution, protection, and industrial controls.", ["Power Systems", "Circuit Analysis", "Electrical Codes", "CAD", "Protection", "Safety"], ["AutoCAD Electrical", "MATLAB", "ETAP"]),
    _r("vlsi-design-engineer", "VLSI Design Engineer", "Electronics & Hardware", "Core Engineering", "Established",
       "Designs, verifies, and implements digital integrated circuits using HDLs.", ["Verilog/SystemVerilog", "Digital Logic", "RTL Design", "Timing Analysis", "Synthesis", "Verification"], ["Vivado", "Synopsys", "Cadence"]),
    _r("asic-design-engineer", "ASIC Design Engineer", "Electronics & Hardware", "Core Engineering", "Established",
       "Builds custom silicon chips from RTL architecture through sign-off.", ["SystemVerilog", "Digital Architecture", "Low Power Design", "STA", "DFT Basics", "Scripting"], ["Synopsys", "Cadence", "Python/Tcl"]),
    _r("fpga-engineer", "FPGA Engineer", "Electronics & Hardware", "Core Engineering", "Established",
       "Implements high-speed digital logic, DSP, and hardware acceleration on FPGAs.", ["VHDL/Verilog", "RTL", "Timing Closure", "Simulation", "Hardware Debug", "Interfaces"], ["Vivado", "Quartus", "Modelsim"]),
    _r("pcb-design-engineer", "PCB Design Engineer", "Electronics & Hardware", "Core Engineering", "Established",
       "Creates multi-layer PCB schematics, layouts, SI/PI analysis, and BOMs.", ["Schematics", "PCB Layout", "Signal Integrity", "DFM", "EMC Basics", "BOM Mgmt"], ["Altium", "KiCad", "Eagle"]),
    _r("firmware-engineer", "Firmware Engineer", "Electronics & Hardware", "Core Engineering", "Established",
       "Writes low-level bootloaders, drivers, and RTOS software directly on hardware.", ["C", "C++", "RTOS", "Hardware Protocols", "Interrupts/DMA", "Debugging"], ["JTAG", "STM32", "Logic Analyzer"]),
    _r("robotics-engineer", "Robotics Engineer", "Core Engineering", "Core Engineering", "Growing",
       "Integrates mechanics, sensors, control theory, and software into robots.", ["C++/Python", "ROS2", "Kinematics", "Control Systems", "Sensors", "Simulation"], ["ROS2", "Gazebo", "OpenCV"]),
    _r("automation-engineer", "Automation Engineer", "Core Engineering", "Core Engineering", "Established",
       "Designs industrial PLC/SCADA or robotic automation systems for manufacturing.", ["PLC", "SCADA", "Sensors/Actuators", "Control Logic", "Troubleshooting", "Safety"], ["TIA Portal", "MATLAB", "AutoCAD"]),
    _r("control-systems-engineer", "Control Systems Engineer", "Core Engineering", "Core Engineering", "Established",
       "Models dynamic systems and designs feedback controllers for stability and precision.", ["Control Theory", "PID/State Space", "MATLAB/Simulink", "Signal Processing", "Testing", "Math"], ["MATLAB", "Simulink", "Python"]),
    _r("mechanical-design-engineer", "Mechanical Design Engineer", "Core Engineering", "Core Engineering", "Established",
       "Designs mechanical parts, assemblies, drawings, and validates strength/manufacturability.", ["CAD Modeling", "GD&T", "FEA Basics", "Materials", "DFM/DFA", "Documentation"], ["SolidWorks", "AutoCAD", "ANSYS"]),
    _r("manufacturing-engineer", "Manufacturing Engineer", "Manufacturing", "Core Engineering", "Established",
       "Improves production lines, tooling, quality control, yield, and lean operations.", ["Lean/Six Sigma", "Process Design", "Quality Control", "CAD Basics", "Root Cause Analysis", "Safety"], ["Minitab", "AutoCAD", "ERP"]),
    _r("civil-engineer", "Civil Engineer", "Core Engineering", "Core Engineering", "Established",
       "Plans, designs, and supervises infrastructure, roads, buildings, and water systems.", ["Structural Basics", "Surveying", "AutoCAD", "Materials", "Estimation", "Codes/Standards"], ["AutoCAD", "Civil 3D", "STAAD"]),
    _r("structural-engineer", "Structural Engineer", "Core Engineering", "Core Engineering", "Established",
       "Analyzes loads and designs safe, code-compliant structural frames and foundations.", ["Structural Analysis", "Concrete/Steel", "Seismic Codes", "FEA", "Drawings", "QA"], ["ETABS", "STAAD.Pro", "SAP2000"]),
    _r("automotive-engineer", "Automotive Engineer", "Core Engineering", "Core Engineering", "Established",
       "Develops vehicle subsystems, EV powertrains, chassis, testing, and safety compliance.", ["Thermodynamics/Mechanics", "CAD", "EV Systems", "Testing", "GD&T", "Standards"], ["CATIA", "MATLAB", "CANoe"]),
    _r("renewable-energy-engineer", "Renewable Energy Engineer", "Core Engineering", "Core Engineering", "Growing",
       "Designs solar, wind, battery storage, and sustainable grid integration systems.", ["Power Systems", "Solar/Wind Design", "Energy Modeling", "Economics", "Codes", "CAD"], ["PVsyst", "MATLAB", "AutoCAD"]),

    # ── G. OTHER PROFESSIONAL DOMAINS (20 roles) ─────────────────────────
    _r("finance-analyst", "Finance Analyst", "Finance", "Finance & Corporate", "Established",
       "Tracks budgets, variance, cash flow, and financial KPIs for leadership decisions.", ["Financial Statements", "Excel", "Forecasting", "Variance Analysis", "Reporting", "Accounting"], ["Excel", "Power BI", "ERP"]),
    _r("financial-analyst", "Financial Analyst", "Finance", "Finance & Corporate", "Established",
       "Performs financial modeling, valuation, budgeting, and strategic investment analysis.", ["Financial Modeling", "Valuation", "Accounting", "Excel", "Forecasting", "Reporting"], ["Excel", "SQL", "Power BI"]),
    _r("risk-analyst", "Risk Analyst", "Finance", "Finance & Corporate", "Established",
       "Quantifies credit, market, fraud, and operational risk using statistical models.", ["Risk Modeling", "Statistics", "SQL", "Excel", "Compliance", "Reporting"], ["Python", "SQL", "Excel"]),
    _r("investment-analyst", "Investment Analyst", "Finance", "Finance & Corporate", "Established",
       "Researches equities, funds, and private markets to support capital allocation.", ["Valuation (DCF/Comps)", "Financial Modeling", "Research", "Macro Basics", "Excel", "Writing"], ["Excel", "Bloomberg/Refinitiv", "Slides"]),
    _r("accountant", "Accountant", "Finance", "Finance & Corporate", "Established",
       "Maintains ledgers, reconciliations, tax filings, and financial compliance.", ["Accounting (GAAP/Ind AS)", "Reconciliation", "Taxation", "Excel", "Auditing", "Compliance"], ["Tally", "QuickBooks", "SAP"]),
    _r("hr-analyst", "HR Analyst", "Human Resources", "People & Talent", "Established",
       "Analyzes hiring funnels, retention, compensation, and workforce planning data.", ["People Analytics", "Excel", "SQL Basics", "Dashboards", "HR Metrics", "Privacy"], ["Excel", "Power BI", "HRIS"]),
    _r("talent-acquisition-specialist", "Talent Acquisition Specialist", "Human Resources", "People & Talent", "Established",
       "Manages sourcing, structured screening, candidate experience, and hiring pipelines.", ["Sourcing", "Structured Interviewing", "Employer Branding", "Negotiation", "ATS Ops", "Communication"], ["ATS", "LinkedIn Recruiter", "Sheets"]),
    _r("digital-marketing-specialist", "Digital Marketing Specialist", "Marketing", "Marketing & Growth", "Established",
       "Plans SEO, paid acquisition, content, and email campaigns measured by ROI.", ["SEO", "Paid Ads", "Content Strategy", "Analytics", "Copywriting", "Funnels"], ["GA4", "Search Console", "CRM"]),
    _r("seo-specialist", "SEO Specialist", "Marketing", "Marketing & Growth", "Established",
       "Improves organic search visibility through technical SEO, content, and keyword strategy.", ["Keyword Research", "On-Page/Tech SEO", "Analytics", "Link Strategy", "HTML Basics", "Reporting"], ["Ahrefs", "Search Console", "GA4"]),
    _r("content-strategist", "Content Strategist", "Media", "Marketing & Growth", "Established",
       "Plans editorial calendars, brand messaging, and content systems across channels.", ["Editorial Strategy", "Writing/Editing", "SEO", "Audience Research", "Analytics", "Collaboration"], ["Notion", "CMS", "GA4"]),
    _r("technical-writer", "Technical Writer", "Media", "Marketing & Growth", "Established",
       "Writes clear API docs, SDK guides, tutorials, and product documentation.", ["Technical Writing", "Information Architecture", "API Docs", "Editing", "Git Basics", "Diagrams"], ["Markdown", "OpenAPI", "Docusaurus"]),
    _r("research-analyst", "Research Analyst", "Research", "Research & Ops", "Established",
       "Conducts structured primary/secondary research and synthesizes actionable reports.", ["Research Methods", "Data Analysis", "Excel", "Synthesis", "Fact Checking", "Writing"], ["Excel", "BI Tools", "Slides"]),
    _r("supply-chain-analyst", "Supply Chain Analyst", "Supply Chain", "Research & Ops", "Established",
       "Optimizes inventory, demand forecasting, procurement, and supplier reliability.", ["Demand Forecasting", "Inventory Mgmt", "Excel", "SQL", "Analytics", "Process Mapping"], ["SAP", "Excel", "Power BI"]),
    _r("logistics-analyst", "Logistics Analyst", "Logistics", "Research & Ops", "Established",
       "Improves freight routing, warehouse throughput, delivery SLAs, and shipping cost.", ["Routing Optimization", "SQL/Excel", "KPI Tracking", "Vendor Mgmt", "Forecasting", "Reporting"], ["TMS", "Excel", "Power BI"]),
    _r("healthcare-technology-specialist", "Healthcare Technology Specialist", "Healthcare", "Specialized", "Growing",
       "Supports clinical informatics, EHR integrations, privacy compliance, and health analytics.", ["Healthcare Workflows", "Data Privacy", "SQL Basics", "EHR Systems", "Documentation", "QA"], ["HL7/FHIR", "EHR", "SQL"]),
    _r("legal-operations-analyst", "Legal Operations Analyst", "Legal", "Specialized", "Established",
       "Streamlines contract workflows, legal compliance tracking, and vendor operations.", ["Contract Lifecycle", "Compliance", "Data Privacy", "Process Design", "Reporting", "Documentation"], ["CLM Tools", "Excel", "Policy Registers"]),
    _r("customer-success-specialist", "Customer Success Specialist", "Customer Support", "Customer & Sales", "Established",
       "Guides onboarding, adoption, renewals, and customer value realization.", ["Onboarding", "Communication", "Product Knowledge", "Health Tracking", "Problem Solving", "CRM"], ["CRM", "Helpdesk", "BI"]),
    _r("technical-support-engineer", "Technical Support Engineer", "Customer Support", "Customer & Sales", "Established",
       "Troubleshoots complex customer bugs, API issues, and production escalations.", ["Debugging", "APIs/SQL", "Networking Basics", "Log Analysis", "Communication", "Documentation"], ["Postman", "Zendesk", "Logs"]),
    _r("sales-engineer", "Sales Engineer", "Sales", "Customer & Sales", "Established",
       "Runs technical demos, POCs, and solution scoping alongside account executives.", ["Solution Scoping", "Product Demos", "APIs/Cloud Basics", "Communication", "Discovery", "Objection Handling"], ["CRM", "Sandbox Demos", "Slides"]),
    _r("solutions-architect", "Solutions Architect", "Cloud & Infrastructure", "Customer & Sales", "Established",
       "Translates business needs into scalable, secure end-to-end technical architectures.", ["System Design", "Cloud", "Security", "Integration Patterns", "Stakeholder Mgmt", "Cost Mgmt"], ["AWS/Azure/GCP", "Diagrams", "APIs"]),

    # ── H. EMERGING & FUTURE ROLES (12 roles) ────────────────────────────
    _r("ai-agent-engineer", "AI Agent Engineer", "Emerging Technologies", "Emerging Roles", "Emerging",
       "Builds tool-using autonomous AI agent workflows with verification and guardrails.", ["Python", "Tool Calling", "Orchestration", "State Machines", "Evaluation", "Guardrails"], ["LangGraph", "FastAPI", "PostgreSQL"]),
    _r("ai-evaluation-engineer", "AI Evaluation Engineer", "Emerging Technologies", "Emerging Roles", "Emerging",
       "Designs golden datasets, rubrics, and regression harnesses for AI quality.", ["Python", "Statistics", "LLM Evaluation", "Dataset Design", "Error Analysis", "Rubrics"], ["pytest", "Pandas", "OpenTelemetry"]),
    _r("ai-safety-engineer", "AI Safety Engineer", "Emerging Technologies", "Emerging Roles", "Emerging",
       "Evaluates failure modes, adversarial robustness, and safety guardrails for AI.", ["ML Fundamentals", "Red Teaming", "Threat Modeling", "Evaluation", "Policy Literacy", "Python"], ["PyTorch", "Safety Benchmarks"]),
    _r("ai-governance-specialist", "AI Governance Specialist", "Emerging Technologies", "Emerging Roles", "Emerging",
       "Establishes risk controls, model documentation, and audit trails for AI systems.", ["AI Risk Frameworks", "Data Privacy", "Documentation", "Auditability", "Governance", "Stakeholders"], ["ISO 42001", "NIST AI RMF"]),
    _r("ai-red-team-engineer", "AI Red Team Engineer", "Emerging Technologies", "Emerging Roles", "Emerging",
       "Probes AI systems for prompt injection, jailbreaks, data leaks, and tool misuse.", ["AppSec", "Prompt Injection", "LLM Internals", "Threat Modeling", "Python", "Reporting"], ["OWASP LLM Top 10", "Burp Suite"]),
    _r("ai-observability-engineer", "AI Observability Engineer", "Emerging Technologies", "Emerging Roles", "Emerging",
       "Monitors latency, token cost, traces, drift, and reliability signals across AI apps.", ["Distributed Tracing", "Metrics", "Python", "LLM Pipelines", "Cost Analysis", "Alerting"], ["OpenTelemetry", "Grafana", "Prometheus"]),
    _r("synthetic-data-engineer", "Synthetic Data Engineer", "Emerging Technologies", "Emerging Roles", "Experimental",
       "Creates privacy-preserving synthetic datasets for training, edge cases, and tests.", ["Python", "Statistics", "Generative Models", "Data Quality", "Privacy Metrics", "Validation"], ["PyTorch", "Pandas"]),
    _r("edge-ai-engineer", "Edge AI Engineer", "Electronics & Hardware", "Emerging Roles", "Emerging",
       "Optimizes and deploys quantized models onto mobile, IoT, and embedded hardware.", ["C/C++", "Python", "Quantization", "Embedded Systems", "Vision", "Profiling"], ["ONNX Runtime", "TensorRT", "TFLite"]),
    _r("robotics-ai-engineer", "Robotics AI Engineer", "Core Engineering", "Emerging Roles", "Emerging",
       "Combines perception, motion planning, control, and simulation for autonomous robots.", ["C++", "Python", "Linear Algebra", "ROS2", "Perception", "Control Systems"], ["ROS2", "Gazebo", "PyTorch"]),
    _r("quantum-software-developer", "Quantum Software Developer", "Emerging Technologies", "Emerging Roles", "Experimental",
       "Develops quantum algorithms, circuit simulations, and hybrid workflows.", ["Linear Algebra", "Python", "Quantum Circuits", "Complexity Theory", "Physics Basics", "Testing"], ["Qiskit", "Cirq", "NumPy"]),
    _r("green-software-engineer", "Green Software Engineer", "Emerging Technologies", "Emerging Roles", "Emerging",
       "Reduces software energy and carbon footprint through efficiency and smart scheduling.", ["Cloud Architecture", "Performance Tuning", "Observability", "Carbon Accounting", "Linux", "APIs"], ["Kubernetes", "Profiling Tools"]),
    _r("human-ai-interaction-designer", "Human-AI Interaction Designer", "Design", "Emerging Roles", "Emerging",
       "Designs transparent, controllable, trustworthy UX flows for AI copilots and agents.", ["UX Research", "Interaction Design", "Prototyping", "Trust/Transparency", "AI Literacy", "Testing"], ["Figma", "Usability Testing"]),
]


def seed_career_roles_to_db() -> Dict[str, Any]:
    """Idempotently seed all 100+ unified career roles (each with 5-stage roadmaps) into `career_roles_catalog`."""
    task_id = start_task_run("career_roles_sync", trigger="manual", next_interval_hours=168)
    db = SessionLocal()
    added = 0
    updated = 0
    try:
        existing_map = {r.role_id: r for r in db.query(CareerRoleCatalog).all()}
        seen_ids = set()
        for spec in UNIFIED_CAREER_ROLES:
            rid = spec["role_id"]
            if rid in seen_ids:
                continue
            seen_ids.add(rid)
            roadmap = _default_roadmap(spec["title"], spec["required_skills"], spec["tools"])
            existing = existing_map.get(rid)
            if existing:
                existing.title = spec["title"]
                existing.domain = spec["domain"]
                existing.category = spec["category"]
                existing.market_status = spec["market_status"]
                existing.description = spec["description"]
                existing.required_skills = spec["required_skills"]
                existing.tools_and_technologies = spec["tools"]
                existing.roadmap_stages = roadmap
                existing.interview_topics = spec["required_skills"][:5]
                existing.learning_paths = [spec["domain"], spec["title"]]
                existing.is_active = True
                updated += 1
            else:
                row = CareerRoleCatalog(
                    role_id=rid,
                    title=spec["title"],
                    domain=spec["domain"],
                    category=spec["category"],
                    market_status=spec["market_status"],
                    description=spec["description"],
                    responsibilities=[
                        f"Deliver core {spec['title']} outcomes aligned to measurable goals",
                        f"Collaborate across teams using {', '.join(spec['tools'][:3])}",
                        "Document decisions, quality checks, and measurable trade-offs",
                    ],
                    required_skills=spec["required_skills"],
                    preferred_skills=spec["tools"][:3],
                    tools_and_technologies=spec["tools"],
                    experience_levels=["Entry-Level", "Mid-Level", "Senior"],
                    related_roles=[],
                    career_progression=["Associate", spec["title"], f"Senior {spec['title']}", f"Lead / Principal {spec['title']}"],
                    learning_paths=[spec["domain"], spec["title"]],
                    interview_topics=spec["required_skills"][:5],
                    roadmap_stages=roadmap,
                    source_info="Hirevix Unified Career Taxonomy (curated, non-speculative)",
                    is_active=True,
                )
                db.add(row)
                existing_map[rid] = row
                added += 1

        db.commit()
        total = db.query(CareerRoleCatalog).filter(CareerRoleCatalog.is_active == True).count()  # noqa: E712
        finish_task_run(
            task_id,
            status="completed",
            discovered=len(UNIFIED_CAREER_ROLES),
            added=added,
            updated=updated,
            meta={"totalActiveRolesInDb": total},
        )
        return {"total": total, "added": added, "updated": updated}
    except Exception as exc:
        db.rollback()
        finish_task_run(task_id, status="failed", errors=[str(exc)[:200]])
        return {"total": 0, "added": 0, "updated": 0, "error": str(exc)}
    finally:
        db.close()
