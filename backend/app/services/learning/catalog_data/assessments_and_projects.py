"""
Topic Assessments, Capstone Projects & Canonical Career Learning Paths.
Adheres strictly to Zero-Fake-Data standards with deterministic evaluations and rubrics.
"""

from typing import Dict, List, Any

# ── 12 CANONICAL CAREER LEARNING PATHS ────────────────────────────────────

CAREER_PATHS_DATA: List[Dict[str, Any]] = [
    {
        "id": "ai-engineer",
        "title": "AI Systems & Machine Learning Engineer",
        "short_title": "AI Systems Engineer",
        "category": "Artificial Intelligence & Machine Learning",
        "difficulty": "intermediate",
        "estimated_duration": "6 months (8-10 hrs/week)",
        "target_roles": ["AI Engineer", "ML Engineer", "LLM Application Developer", "AI Research Engineer"],
        "description": "Complete roadmap to architecting, fine-tuning, and deploying production AI systems, RAG pipelines, and multi-agent workflows.",
        "skills": ["Python", "PyTorch", "Transformers", "RAG", "LangChain", "Vector Databases", "Docker"],
        "stages": [
            {
                "stage": 1,
                "title": "Python & Machine Learning Foundations",
                "duration": "4 weeks",
                "courses": ["course-py-official", "course-deeplearning-ai-ml-spec", "course-kaggle-intro-ml"]
            },
            {
                "stage": 2,
                "title": "Deep Learning & Neural Architectures",
                "duration": "6 weeks",
                "courses": ["course-deeplearning-ai-dl-spec", "course-fastai-practical-dl", "course-karpathy-nn-zero-to-hero"]
            },
            {
                "stage": 3,
                "title": "Transformers, LLMs & Retrieval Augmented Generation (RAG)",
                "duration": "6 weeks",
                "courses": ["course-huggingface-nlp", "course-prompt-eng-developers", "course-deeplearning-rag-langchain"]
            },
            {
                "stage": 4,
                "title": "Autonomous AI Agents, Fine-Tuning & Evaluation",
                "duration": "6 weeks",
                "courses": ["course-deeplearning-ai-agents", "course-deeplearning-finetuning-llms", "course-deeplearning-llm-eval"]
            }
        ],
        "capstone_project_id": "proj-rag-multimodal-agent"
    },
    {
        "id": "machine-learning-engineer",
        "title": "Machine Learning Engineer & MLOps Specialist",
        "short_title": "Machine Learning Engineer",
        "category": "Artificial Intelligence & Machine Learning",
        "difficulty": "advanced",
        "estimated_duration": "6 months (10 hrs/week)",
        "target_roles": ["Machine Learning Engineer", "MLOps Engineer", "Applied Scientist"],
        "description": "Production machine learning engineering covering feature stores, model training at scale, deployment, monitoring, and automated retraining pipelines.",
        "skills": ["Python", "PyTorch", "Scikit-Learn", "MLflow", "Docker", "Kubernetes", "Data Version Control"],
        "stages": [
            {
                "stage": 1,
                "title": "Mathematical & Statistical Modeling",
                "duration": "4 weeks",
                "courses": ["course-mit-1806-linear-algebra", "course-deeplearning-ai-ml-spec"]
            },
            {
                "stage": 2,
                "title": "Deep Neural Architectures & PyTorch",
                "duration": "6 weeks",
                "courses": ["course-deeplearning-ai-dl-spec", "course-karpathy-nn-zero-to-hero"]
            },
            {
                "stage": 3,
                "title": "Production MLOps & Model Serving",
                "duration": "6 weeks",
                "courses": ["course-docker-get-started", "course-k8s-basics"]
            }
        ],
        "capstone_project_id": "proj-churn-prediction-engine"
    },
    {
        "id": "full-stack-developer",
        "title": "Full Stack TypeScript & Cloud Systems Engineer",
        "short_title": "Full Stack Developer",
        "category": "Web & Mobile Development",
        "difficulty": "intermediate",
        "estimated_duration": "6 months (10 hrs/week)",
        "target_roles": ["Full Stack Developer", "Software Engineer", "Frontend Engineer", "Node.js Developer"],
        "description": "End-to-end full stack software development mastering React, Next.js, Node.js, TypeScript, PostgreSQL, and containerized cloud deployment.",
        "skills": ["TypeScript", "React", "Next.js", "Node.js", "PostgreSQL", "Docker", "REST APIs"],
        "stages": [
            {
                "stage": 1,
                "title": "TypeScript & Modern Frontend Foundations",
                "duration": "4 weeks",
                "courses": ["course-ts-handbook", "course-react-official", "course-tailwind-official"]
            },
            {
                "stage": 2,
                "title": "Full Stack Next.js & Server Components",
                "duration": "6 weeks",
                "courses": ["course-nextjs-learn", "course-the-odin-project"]
            },
            {
                "stage": 3,
                "title": "Backend Microservices & Relational Databases",
                "duration": "6 weeks",
                "courses": ["course-nodejs-dev-guide", "course-sql-postgres-tutorial", "course-use-the-index-luke"]
            },
            {
                "stage": 4,
                "title": "Testing, Containerization & CI/CD",
                "duration": "6 weeks",
                "courses": ["course-docker-get-started", "course-github-actions-ci-cd"]
            }
        ],
        "capstone_project_id": "proj-fullstack-saas-platform"
    },
    {
        "id": "data-scientist",
        "title": "Data Scientist & Predictive Analytics Specialist",
        "short_title": "Data Scientist",
        "category": "Data Science & Analytics",
        "difficulty": "intermediate",
        "estimated_duration": "5 months (8-10 hrs/week)",
        "target_roles": ["Data Scientist", "Applied Scientist", "Quantitative Analyst"],
        "description": "Rigorous statistical analysis, exploratory data science, predictive machine learning modeling, and experimental A/B testing.",
        "skills": ["Python", "SQL", "Pandas", "Scikit-Learn", "Statistics", "Data Visualization", "Hypothesis Testing"],
        "stages": [
            {
                "stage": 1,
                "title": "Relational SQL & Exploratory Data Analysis",
                "duration": "4 weeks",
                "courses": ["course-sqlbolt", "course-kaggle-pandas", "course-fcc-data-analysis-python"]
            },
            {
                "stage": 2,
                "title": "Statistical Inference & Mathematical Foundations",
                "duration": "4 weeks",
                "courses": ["course-khan-statistics-probability", "course-mit-1806-linear-algebra"]
            },
            {
                "stage": 3,
                "title": "Predictive Machine Learning & Feature Engineering",
                "duration": "6 weeks",
                "courses": ["course-scikit-learn-mooc", "course-kaggle-feature-engineering"]
            },
            {
                "stage": 4,
                "title": "Deep Learning & Production Deployment",
                "duration": "6 weeks",
                "courses": ["course-fastai-practical-dl"]
            }
        ],
        "capstone_project_id": "proj-churn-prediction-engine"
    },
    {
        "id": "cloud-engineer",
        "title": "Cloud Architect & Infrastructure Engineer",
        "short_title": "Cloud Architect",
        "category": "Cloud Computing & DevOps",
        "difficulty": "intermediate",
        "estimated_duration": "6 months (8 hrs/week)",
        "target_roles": ["Cloud Engineer", "Cloud Architect", "AWS Solutions Architect", "Azure Administrator"],
        "description": "Modern cloud infrastructure engineering covering AWS, Azure, GCP, multi-cloud networking, and cost optimization.",
        "skills": ["AWS", "Azure", "Cloud Architecture", "Terraform", "Docker", "Linux"],
        "stages": [
            {
                "stage": 1,
                "title": "Cloud Core & Virtualization",
                "duration": "4 weeks",
                "courses": ["course-linux-foundation-intro", "course-aws-cloud-practitioner", "course-microsoft-az900"]
            },
            {
                "stage": 2,
                "title": "Cloud Infrastructure Provisioning",
                "duration": "6 weeks",
                "courses": ["course-docker-get-started", "course-hashicorp-terraform-associate"]
            }
        ],
        "capstone_project_id": "proj-k8s-gitops-infrastructure"
    },
    {
        "id": "devops-engineer",
        "title": "DevOps Infrastructure & GitOps Engineer",
        "short_title": "DevOps Engineer",
        "category": "Cloud Computing & DevOps",
        "difficulty": "intermediate",
        "estimated_duration": "6 months (8 hrs/week)",
        "target_roles": ["DevOps Engineer", "Site Reliability Engineer (SRE)", "Platform Engineer"],
        "description": "Modern cloud-native engineering mastering Infrastructure as Code (Terraform), Kubernetes orchestration, and GitOps CI/CD.",
        "skills": ["AWS", "Docker", "Kubernetes", "Terraform", "GitHub Actions", "Prometheus", "Linux"],
        "stages": [
            {
                "stage": 1,
                "title": "Linux Systems & Cloud Foundations",
                "duration": "4 weeks",
                "courses": ["course-linux-foundation-intro", "course-aws-cloud-practitioner"]
            },
            {
                "stage": 2,
                "title": "Containers & Infrastructure as Code",
                "duration": "6 weeks",
                "courses": ["course-docker-get-started", "course-hashicorp-terraform-associate"]
            },
            {
                "stage": 3,
                "title": "Kubernetes Cluster Management & Networking",
                "duration": "6 weeks",
                "courses": ["course-kubernetes-official-tutorials", "course-istio-service-mesh"]
            },
            {
                "stage": 4,
                "title": "CI/CD GitOps & Cloud Observability",
                "duration": "6 weeks",
                "courses": ["course-github-actions-ci-cd", "course-prometheus-monitoring-official", "course-open-telemetry-observability"]
            }
        ],
        "capstone_project_id": "proj-k8s-gitops-infrastructure"
    },
    {
        "id": "cybersecurity-analyst",
        "title": "Cybersecurity Analyst & Application Security Specialist",
        "short_title": "Cybersecurity Analyst",
        "category": "Cybersecurity & Networks",
        "difficulty": "intermediate",
        "estimated_duration": "5 months (8-10 hrs/week)",
        "target_roles": ["Security Analyst", "AppSec Engineer", "SOC Analyst", "Penetration Tester"],
        "description": "Defensive security analysis, threat modeling, network traffic forensics, web application vulnerability remediation, and enterprise perimeter defenses.",
        "skills": ["Network Security", "Wireshark", "Burp Suite", "OWASP Top 10", "Linux Hardening", "Cryptography"],
        "stages": [
            {
                "stage": 1,
                "title": "Networking Protocols & Linux Shell Security",
                "duration": "4 weeks",
                "courses": ["course-computer-networking-kurose-ross", "course-overthewire-bandit", "course-tryhackme-pre-security"]
            },
            {
                "stage": 2,
                "title": "Information Security Architecture & Cryptography",
                "duration": "6 weeks",
                "courses": ["course-professor-messer-security-plus", "course-cryptohack-cryptography"]
            },
            {
                "stage": 3,
                "title": "Web Application Security & OWASP Top 10",
                "duration": "6 weeks",
                "courses": ["course-portswigger-web-security", "course-owasp-top-10"]
            },
            {
                "stage": 4,
                "title": "Network Forensics & Threat Detection",
                "duration": "4 weeks",
                "courses": ["course-wireshark-packet-analysis", "course-snort-ids-official"]
            }
        ],
        "capstone_project_id": "proj-soc-detection-pipeline"
    },
    {
        "id": "data-analyst",
        "title": "Business Intelligence & Data Analyst",
        "short_title": "Data Analyst",
        "category": "Data Science & Analytics",
        "difficulty": "beginner",
        "estimated_duration": "4 months (8 hrs/week)",
        "target_roles": ["Data Analyst", "BI Developer", "Operations Analyst"],
        "description": "Transform messy raw data into executive dashboards, statistical KPIs, and actionable insights using SQL, Excel, Tableau, and Python.",
        "skills": ["SQL", "Excel", "Data Visualization", "Tableau", "Python", "Pandas", "Statistical Analysis"],
        "stages": [
            {
                "stage": 1,
                "title": "SQL Mastery & Data Querying",
                "duration": "4 weeks",
                "courses": ["course-sqlbolt", "course-mode-analytics-sql"]
            },
            {
                "stage": 2,
                "title": "Exploratory Data Analysis with Python",
                "duration": "4 weeks",
                "courses": ["course-fcc-data-analysis-python", "course-kaggle-pandas"]
            },
            {
                "stage": 3,
                "title": "Business Intelligence & Dashboard Storytelling",
                "duration": "4 weeks",
                "courses": ["course-google-data-analytics-cert", "course-tableau-visual-analytics"]
            }
        ],
        "capstone_project_id": "proj-streaming-analytics-lakehouse"
    },
    {
        "id": "data-engineer",
        "title": "Modern Data Platform & Analytics Engineer",
        "short_title": "Data Engineer",
        "category": "Data Science & Analytics",
        "difficulty": "intermediate",
        "estimated_duration": "6 months (10 hrs/week)",
        "target_roles": ["Data Engineer", "Analytics Engineer", "Big Data Developer"],
        "description": "Architect batch and streaming data platforms using PostgreSQL, DuckDB, Apache Spark, Kafka, dbt, and cloud warehouses.",
        "skills": ["SQL", "Python", "Data Modeling", "dbt", "Docker", "Apache Kafka", "DuckDB", "PostgreSQL"],
        "stages": [
            {
                "stage": 1,
                "title": "Advanced Relational Modeling & Index Tuning",
                "duration": "4 weeks",
                "courses": ["course-sql-postgres-tutorial", "course-use-the-index-luke", "course-mode-analytics-sql"]
            },
            {
                "stage": 2,
                "title": "Analytics Engineering with dbt & DuckDB",
                "duration": "6 weeks",
                "courses": ["course-duckdb-official", "course-dbt-fundamentals"]
            },
            {
                "stage": 3,
                "title": "Distributed Pipelines & Stream Processing",
                "duration": "8 weeks",
                "courses": ["course-data-engineering-zoomcamp"]
            }
        ],
        "capstone_project_id": "proj-streaming-analytics-lakehouse"
    },
    {
        "id": "backend-developer",
        "title": "High-Throughput Backend & Distributed Systems Engineer",
        "short_title": "Backend Systems Engineer",
        "category": "Programming & Software Engineering",
        "difficulty": "advanced",
        "estimated_duration": "6 months (10 hrs/week)",
        "target_roles": ["Backend Engineer", "Distributed Systems Engineer", "API Platform Engineer"],
        "description": "Design high-performance distributed architectures handling millions of concurrent requests with low latency using Go, Rust, and Python.",
        "skills": ["Go", "Rust", "System Design", "Distributed Systems", "Concurrency", "FastAPI", "Redis"],
        "stages": [
            {
                "stage": 1,
                "title": "Algorithms & Asymptotic Complexity",
                "duration": "4 weeks",
                "courses": ["course-mit-6006", "course-neetcode-dsa"]
            },
            {
                "stage": 2,
                "title": "Concurrency & High-Performance Languages",
                "duration": "6 weeks",
                "courses": ["course-go-tour", "course-golang-effective-go", "course-rust-book", "course-tokio-rs-async"]
            },
            {
                "stage": 3,
                "title": "High-Performance APIs & Microservices",
                "duration": "6 weeks",
                "courses": ["course-fastapi-official", "course-spring-boot-official"]
            },
            {
                "stage": 4,
                "title": "Scalable Systems Architecture & Caching",
                "duration": "6 weeks",
                "courses": ["course-system-design-primer", "course-refactoring-guru-patterns"]
            }
        ],
        "capstone_project_id": "proj-distributed-kv-store"
    },
    {
        "id": "frontend-developer",
        "title": "Senior Frontend & Web Performance Architect",
        "short_title": "Frontend Architect",
        "category": "Web & Mobile Development",
        "difficulty": "intermediate",
        "estimated_duration": "5 months (8 hrs/week)",
        "target_roles": ["Frontend Engineer", "UI Architect", "Web Performance Specialist"],
        "description": "Master component architectures, state machines, accessibility, bundle splitting, and modern frameworks (React, Next.js, Vue, Svelte).",
        "skills": ["React", "TypeScript", "Tailwind CSS", "Next.js", "Accessibility", "Performance", "Web Vitals"],
        "stages": [
            {
                "stage": 1,
                "title": "Modern JavaScript, TypeScript & Web Standards",
                "duration": "4 weeks",
                "courses": ["course-mdn-web-curriculum", "course-ts-handbook"]
            },
            {
                "stage": 2,
                "title": "Deep React Patterns & State Architectures",
                "duration": "6 weeks",
                "courses": ["course-react-official", "course-tailwind-official"]
            },
            {
                "stage": 3,
                "title": "Server Components & Multi-Framework Fluency",
                "duration": "6 weeks",
                "courses": ["course-nextjs-learn", "course-vue-official-tutorial", "course-svelte-official-tutorial"]
            }
        ],
        "capstone_project_id": "proj-design-system-component-library"
    },
    {
        "id": "mobile-developer",
        "title": "Cross-Platform Mobile Engineer (Flutter & React Native)",
        "short_title": "Mobile App Developer",
        "category": "Web & Mobile Development",
        "difficulty": "intermediate",
        "estimated_duration": "5 months (8-10 hrs/week)",
        "target_roles": ["Mobile Developer", "iOS/Android Engineer", "Flutter Developer", "React Native Developer"],
        "description": "Build high-performance, native-quality mobile apps for iOS and Android using Flutter, Dart, React Native, and native device hardware APIs.",
        "skills": ["Flutter", "Dart", "React Native", "Expo", "Mobile UI", "Offline Storage"],
        "stages": [
            {
                "stage": 1,
                "title": "Cross-Platform Foundations with Flutter & Dart",
                "duration": "6 weeks",
                "courses": ["course-flutter-official"]
            },
            {
                "stage": 2,
                "title": "JavaScript-Powered Native Apps with React Native",
                "duration": "6 weeks",
                "courses": ["course-react-native-official"]
            },
            {
                "stage": 3,
                "title": "Native Platform Conventions & Apple HIG",
                "duration": "4 weeks",
                "courses": ["course-apple-human-interface-guidelines", "course-material-design-3"]
            }
        ],
        "capstone_project_id": "proj-cross-platform-mobile-app"
    },
    {
        "id": "path-uiux-designer",
        "title": "Product Designer & Design Systems Specialist",
        "short_title": "UI/UX Product Designer",
        "category": "UI/UX Design & Product",
        "difficulty": "beginner",
        "estimated_duration": "5 months (8 hrs/week)",
        "target_roles": ["Product Designer", "UI/UX Designer", "Design Systems Lead"],
        "description": "Master user experience research, heuristic evaluations, interactive prototyping in Figma, and building scalable enterprise design systems.",
        "skills": ["Figma", "Auto Layout", "Design Systems", "UX Research", "Usability Testing", "Wireframing"],
        "stages": [
            {
                "stage": 1,
                "title": "Figma Mastery & UI Craft",
                "duration": "4 weeks",
                "courses": ["course-figma-official-tutorials", "course-refactoring-ui"]
            },
            {
                "stage": 2,
                "title": "User Research, Personas & Usability Heuristics",
                "duration": "6 weeks",
                "courses": ["course-google-ux-design-cert", "course-nng-ux-fundamentals"]
            },
            {
                "stage": 3,
                "title": "Design Systems & Token Architectures",
                "duration": "6 weeks",
                "courses": ["course-material-design-3", "course-invision-design-systems", "course-apple-human-interface-guidelines"]
            }
        ],
        "capstone_project_id": "proj-fintech-design-system"
    },
    {
        "id": "path-product-manager",
        "title": "Technical Product Manager & Growth Strategist",
        "short_title": "Technical Product Manager",
        "category": "UI/UX Design & Product",
        "difficulty": "intermediate",
        "estimated_duration": "5 months (8 hrs/week)",
        "target_roles": ["Product Manager", "Technical Product Manager", "Product Lead"],
        "description": "Lead product development cycles with customer discovery, hypothesis-driven feature roadmaps, quantitative product analytics, and Agile execution.",
        "skills": ["Product Management", "AARRR Metrics", "User Stories", "A/B Testing", "Agile", "Roadmapping"],
        "stages": [
            {
                "stage": 1,
                "title": "Product Fundamentals & Hypothesis-Driven Discovery",
                "duration": "5 weeks",
                "courses": ["course-uva-digital-product-management", "course-ixdf-design-thinking", "course-ycombinator-startup-school"]
            },
            {
                "stage": 2,
                "title": "Product Strategy & Competitive Disruption",
                "duration": "5 weeks",
                "courses": ["course-hbs-disruptive-strategy", "course-mit-sloan-entrepreneurship-101"]
            },
            {
                "stage": 3,
                "title": "Agile Delivery & Customer Analytics",
                "duration": "6 weeks",
                "courses": ["course-atlassian-agile-coach", "course-wharton-business-analytics"]
            }
        ],
        "capstone_project_id": "proj-product-strategy-prd"
    },
    {
        "id": "path-agile-project-manager",
        "title": "Agile Delivery Lead & Scrum Master",
        "short_title": "Agile Project Manager",
        "category": "Business, Management & Professional Skills",
        "difficulty": "beginner",
        "estimated_duration": "4 months (6-8 hrs/week)",
        "target_roles": ["Project Manager", "Scrum Master", "Agile Coach", "Delivery Lead"],
        "description": "Master sprint ceremonies, risk mitigation, stakeholder management, Kanban flow metrics, and technical team communication.",
        "skills": ["Scrum", "Kanban", "Agile", "Jira", "Risk Management", "Technical Writing", "Negotiation"],
        "stages": [
            {
                "stage": 1,
                "title": "Project Management Foundations & Scrum Guide",
                "duration": "4 weeks",
                "courses": ["course-google-project-management-cert", "course-scrum-org-open-assessments"]
            },
            {
                "stage": 2,
                "title": "Kanban Flow Optimization & Agile Coaching",
                "duration": "5 weeks",
                "courses": ["course-atlassian-agile-coach", "course-kanban-university-foundations", "course-caltech-agile-pm"]
            },
            {
                "stage": 3,
                "title": "Stakeholder Negotiation & Clear Engineering Docs",
                "duration": "4 weeks",
                "courses": ["course-google-technical-writing", "course-harvard-negotiation"]
            }
        ],
        "capstone_project_id": "proj-agile-sprint-plan"
    }
]

# ── 12 INTERACTIVE TOPIC ASSESSMENTS ──────────────────────────────────────

TOPIC_ASSESSMENTS_DATA: Dict[str, Dict[str, Any]] = {
    "quiz-python-foundations": {
        "id": "quiz-python-foundations",
        "title": "Python Foundations & Mechanics Assessment",
        "topic": "Python",
        "category": "Programming & Software Engineering",
        "difficulty": "beginner",
        "duration_minutes": 15,
        "passing_score": 70,
        "questions": [
            {
                "id": "q1",
                "question": "Which of the following data types in Python is immutable?",
                "options": ["List", "Dictionary", "Tuple", "Set"],
                "correct_index": 2,
                "explanation": "Tuples are immutable sequences; once created, their elements cannot be reassigned.",
                "skill": "Python"
            },
            {
                "id": "q2",
                "question": "What is the difference between 'is' and '==' in Python?",
                "options": [
                    "They are functionally identical in all cases",
                    "'is' checks object identity (memory address); '==' checks value equality",
                    "'==' checks identity; 'is' checks value equality",
                    "'is' works only with primitive types like integers and floats"
                ],
                "correct_index": 1,
                "explanation": "'is' determines whether both variables reference the exact same object in memory (id(a) == id(b)), while '==' invokes the __eq__ method to compare values.",
                "skill": "Python"
            },
            {
                "id": "q3",
                "question": "What will the list comprehension `[x * 2 for x in range(5) if x % 2 == 0]` evaluate to?",
                "options": [
                    "[0, 4, 8]",
                    "[0, 2, 4, 6, 8]",
                    "[2, 4]",
                    "[0, 1, 2, 3, 4]"
                ],
                "correct_index": 0,
                "explanation": "range(5) produces 0, 1, 2, 3, 4. Even numbers are 0, 2, 4. Multiplying each by 2 yields [0, 4, 8].",
                "skill": "Python"
            },
            {
                "id": "q4",
                "question": "What occurs when a default parameter in a Python function is assigned a mutable list, e.g. `def append_item(x, target=[]): target.append(x); return target`?",
                "options": [
                    "A fresh list is created every time the function is called",
                    "The same list instance persists across successive calls, accumulating appended elements",
                    "Python raises an UnboundLocalError runtime exception",
                    "The list is treated as read-only"
                ],
                "correct_index": 1,
                "explanation": "Default argument expressions are evaluated once at function definition time, so mutable defaults persist mutations across subsequent invocations.",
                "skill": "Python"
            }
        ]
    },
    "quiz-python-core": {
        "id": "quiz-python-core",
        "title": "Python Core & Object-Oriented Architecture Assessment",
        "topic": "Python",
        "category": "Programming & Software Engineering",
        "difficulty": "intermediate",
        "duration_minutes": 20,
        "passing_score": 70,
        "questions": [
            {
                "id": "py-q1",
                "question": "What is the key difference between a Python list and a tuple?",
                "options": [
                    "Lists are immutable; tuples are mutable",
                    "Lists are mutable; tuples are immutable",
                    "Tuples cannot contain nested objects",
                    "Lists have fixed size allocated at instantiation"
                ],
                "correct_index": 1,
                "explanation": "In Python, lists are mutable (can be altered via append, pop, in-place reassignments), whereas tuples are immutable once created and can serve as dictionary keys.",
                "skill": "Python"
            },
            {
                "id": "py-q2",
                "question": "In Python 3, what does the 'yield' keyword inside a function body signify?",
                "options": [
                    "It terminates execution and returns the final accumulator",
                    "It turns the function into a generator producing values lazily on iteration",
                    "It spawns an asynchronous OS thread",
                    "It forces memory garbage collection immediately"
                ],
                "correct_index": 1,
                "explanation": "'yield' pauses function execution and emits a value to the caller, resuming state on subsequent next() calls without allocating the full dataset in memory.",
                "skill": "Python"
            },
            {
                "id": "py-q3",
                "question": "Which Python dunder method is invoked when evaluating 'with context_manager:'?",
                "options": [
                    "__init__ and __del__",
                    "__enter__ and __exit__",
                    "__open__ and __close__",
                    "__start__ and __stop__"
                ],
                "correct_index": 1,
                "explanation": "The context manager protocol relies on __enter__() executed at block entry and __exit__() invoked upon block termination, handling cleanup even if exceptions occur.",
                "skill": "Python"
            },
            {
                "id": "py-q4",
                "question": "What happens if a mutable object (like a list) is used as a default parameter in a function definition?",
                "options": [
                    "A new list is instantiated on every function call",
                    "Python raises a SyntaxError at compile time",
                    "The same list instance is shared across all function calls, accumulating state",
                    "The list is automatically converted to an immutable tuple"
                ],
                "correct_index": 2,
                "explanation": "Default argument values in Python are evaluated once when the function definition is executed, so a mutable default persists modifications across calls.",
                "skill": "Python"
            },
            {
                "id": "py-q5",
                "question": "How does the Global Interpreter Lock (GIL) affect Python multi-threading?",
                "options": [
                    "It prevents threads from performing non-blocking network I/O",
                    "It allows only one OS thread to execute Python bytecode at a time in CPython",
                    "It automatically vectorizes CPU-bound mathematical operations",
                    "It restricts process memory consumption to 4GB"
                ],
                "correct_index": 1,
                "explanation": "CPython's GIL ensures thread safety by permitting only one native thread to execute Python bytecode at any moment, making multiprocessing preferable for CPU-bound tasks.",
                "skill": "Python"
            }
        ]
    },
    "quiz-react-nextjs": {
        "id": "quiz-react-nextjs",
        "title": "React 18 & Next.js App Router Architecture Assessment",
        "topic": "React & Next.js",
        "category": "Web & Mobile Development",
        "difficulty": "intermediate",
        "duration_minutes": 20,
        "passing_score": 70,
        "questions": [
            {
                "id": "rn-q1",
                "question": "In React 18, what is the default rendering behavior of React Server Components (RSC)?",
                "options": [
                    "They execute and render solely on the server without sending JS bundle code to the client",
                    "They re-render in the browser on every state change",
                    "They require 'use client' directives at the top of every file",
                    "They cannot access databases or filesystem APIs"
                ],
                "correct_index": 0,
                "explanation": "React Server Components run exclusively on the server, producing a compact virtual DOM stream without adding client-side JavaScript bundle weight.",
                "skill": "React"
            },
            {
                "id": "rn-q2",
                "question": "Which hook should be used to memoize an expensive calculation between renders?",
                "options": [
                    "useCallback",
                    "useMemo",
                    "useRef",
                    "useEffect"
                ],
                "correct_index": 1,
                "explanation": "useMemo caches the result of an expensive calculation until one of its declared dependencies changes, avoiding redundant recalculations during renders.",
                "skill": "React"
            },
            {
                "id": "rn-q3",
                "question": "What is the primary purpose of Next.js Server Actions?",
                "options": [
                    "To generate CSS stylesheets dynamically",
                    "To execute asynchronous server-side code and data mutations without manual API endpoint boilerplates",
                    "To replace Redux for client-side state",
                    "To compress static image assets"
                ],
                "correct_index": 1,
                "explanation": "Server Actions are asynchronous functions declared with 'use server' that execute on the server, enabling direct database mutations from client or server components.",
                "skill": "Next.js"
            },
            {
                "id": "rn-q4",
                "question": "Why is using array index as a 'key' prop in dynamic lists considered an anti-pattern in React?",
                "options": [
                    "It causes a fatal TypeScript compilation failure",
                    "It can lead to incorrect component state retention and visual glitches when items are reordered or deleted",
                    "It slows down network request latency",
                    "It causes memory leaks in the browser V8 engine"
                ],
                "correct_index": 1,
                "explanation": "Using indices as keys breaks React's reconciliation identity algorithm when items are added, removed, or sorted, causing input states to attach to the wrong elements.",
                "skill": "React"
            },
            {
                "id": "rn-q5",
                "question": "What Next.js file is used to wrap route segments with shared UI that persists across page transitions without losing state?",
                "options": [
                    "template.tsx",
                    "layout.tsx",
                    "page.tsx",
                    "loading.tsx"
                ],
                "correct_index": 1,
                "explanation": "layout.tsx wraps child route segments with shared UI, preserves component state, and avoids re-rendering the layout subtree during navigation.",
                "skill": "Next.js"
            }
        ]
    },
    "quiz-machine-learning": {
        "id": "quiz-machine-learning",
        "title": "Machine Learning Fundamentals & Model Evaluation Assessment",
        "topic": "Machine Learning",
        "category": "Artificial Intelligence & Machine Learning",
        "difficulty": "intermediate",
        "duration_minutes": 20,
        "passing_score": 70,
        "questions": [
            {
                "id": "ml-q1",
                "question": "A model exhibits low training error but significantly higher validation error. What problem is this indicative of?",
                "options": [
                    "Underfitting (High Bias)",
                    "Overfitting (High Variance)",
                    "Gradient exploding",
                    "Feature multicollinearity"
                ],
                "correct_index": 1,
                "explanation": "When training error is low but test/validation error is high, the model has learned the training noise rather than the underlying pattern, demonstrating high variance (overfitting).",
                "skill": "Machine Learning"
            },
            {
                "id": "ml-q2",
                "question": "Which evaluation metric is best suited for evaluating a cancer diagnosis classifier with an extreme class imbalance (99.8% benign, 0.2% malignant)?",
                "options": [
                    "Raw Accuracy",
                    "Precision-Recall AUC (PR-AUC) and Recall (Sensitivity)",
                    "Mean Squared Error (MSE)",
                    "R-squared score"
                ],
                "correct_index": 1,
                "explanation": "In severe class imbalance where false negatives are critical (e.g. cancer), raw accuracy is deceptive (a naive model predicting all-benign achieves 99.8%); PR-AUC and Recall are essential.",
                "skill": "Machine Learning"
            },
            {
                "id": "ml-q3",
                "question": "What is the primary role of L1 Regularization (Lasso) in linear models?",
                "options": [
                    "It increases training speed by doubling learning rate",
                    "It drives irrelevant feature weights precisely to zero, performing automatic feature selection",
                    "It prevents vanishing gradients in deep recurrent layers",
                    "It scales features between 0 and 1"
                ],
                "correct_index": 1,
                "explanation": "L1 regularization adds the sum of absolute coefficients to the loss function, producing sparse models by forcing non-essential weights to zero.",
                "skill": "Machine Learning"
            },
            {
                "id": "ml-q4",
                "question": "What is the fundamental difference between Bagging (e.g. Random Forest) and Boosting (e.g. XGBoost)?",
                "options": [
                    "Bagging trains trees sequentially on residual errors; Boosting trains trees in parallel independently",
                    "Bagging trains trees in parallel on bootstrapped subsets; Boosting trains trees sequentially to correct prior errors",
                    "Bagging only works on text; Boosting only works on images",
                    "Bagging uses neural networks; Boosting uses linear models"
                ],
                "correct_index": 1,
                "explanation": "Bagging builds independent models in parallel on random data subsets to reduce variance; Boosting builds trees sequentially where each tree minimizes the residual errors of preceding trees.",
                "skill": "Machine Learning"
            },
            {
                "id": "ml-q5",
                "question": "What does a ROC curve plot on its X and Y axes?",
                "options": [
                    "Precision vs Recall",
                    "False Positive Rate (X) vs True Positive Rate (Y)",
                    "Training Loss vs Validation Loss",
                    "Accuracy vs Epoch"
                ],
                "correct_index": 1,
                "explanation": "The Receiver Operating Characteristic (ROC) curve evaluates classification thresholds by plotting False Positive Rate (1 - Specificity) on the X-axis against True Positive Rate (Sensitivity) on the Y-axis.",
                "skill": "Machine Learning"
            }
        ]
    },
    "quiz-sql-databases": {
        "id": "quiz-sql-databases",
        "title": "Relational SQL & Database Indexing Assessment",
        "topic": "SQL & Databases",
        "category": "Data Science & Analytics",
        "difficulty": "intermediate",
        "duration_minutes": 20,
        "passing_score": 70,
        "questions": [
            {
                "id": "sql-q1",
                "question": "What is the key difference between WHERE and HAVING clauses in SQL?",
                "options": [
                    "WHERE filters individual rows before aggregation; HAVING filters aggregated groups after GROUP BY",
                    "WHERE only works with numerical values; HAVING works with text strings",
                    "HAVING is executed before joins; WHERE is executed after joins",
                    "There is no difference; they are aliases"
                ],
                "correct_index": 0,
                "explanation": "WHERE filters base records before grouping occurs; HAVING filters summary rows after the GROUP BY calculation has executed.",
                "skill": "SQL"
            },
            {
                "id": "sql-q2",
                "question": "Which window function would you use to assign rank numbers without leaving gaps when multiple rows have identical values?",
                "options": [
                    "ROW_NUMBER()",
                    "RANK()",
                    "DENSE_RANK()",
                    "LEAD()"
                ],
                "correct_index": 2,
                "explanation": "DENSE_RANK() assigns consecutive rank numbers (e.g., 1, 2, 2, 3) without gaps, whereas RANK() leaves gaps (e.g., 1, 2, 2, 4).",
                "skill": "SQL"
            },
            {
                "id": "sql-q3",
                "question": "Given a composite index on (tenant_id, created_at, status), which WHERE clause can fully exploit the index?",
                "options": [
                    "WHERE status = 'active'",
                    "WHERE created_at > '2026-01-01' AND status = 'active'",
                    "WHERE tenant_id = 42 AND created_at > '2026-01-01'",
                    "WHERE status = 'active' ORDER BY created_at"
                ],
                "correct_index": 2,
                "explanation": "B-tree indexes require query conditions to follow the index's leading leftmost columns (tenant_id followed by created_at).",
                "skill": "SQL"
            },
            {
                "id": "sql-q4",
                "question": "What ACID property ensures that once a database transaction commits, its modifications survive unexpected system power crashes?",
                "options": [
                    "Atomicity",
                    "Consistency",
                    "Isolation",
                    "Durability"
                ],
                "correct_index": 3,
                "explanation": "Durability guarantees that once a transaction has committed, its changes are written to persistent storage (Write-Ahead Log) and will not be lost during crashes.",
                "skill": "Databases"
            },
            {
                "id": "sql-q5",
                "question": "What is a 'covering index' (index-only scan)?",
                "options": [
                    "An index that encrypts table columns on disk",
                    "An index containing all the columns required by a query, allowing the database engine to satisfy the query without reading table heap blocks",
                    "An index applied across all tables in a schema",
                    "An index created automatically on foreign keys"
                ],
                "correct_index": 1,
                "explanation": "A covering index contains all columns requested in the SELECT and WHERE clauses, enabling an index-only scan that avoids reading the physical table heap.",
                "skill": "Databases"
            }
        ]
    },
    "quiz-cloud-devops": {
        "id": "quiz-cloud-devops",
        "title": "Cloud Architecture & Kubernetes Assessment",
        "topic": "Cloud & DevOps",
        "category": "Cloud Computing & DevOps",
        "difficulty": "intermediate",
        "duration_minutes": 20,
        "passing_score": 70,
        "questions": [
            {
                "id": "k8s-q1",
                "question": "What is the smallest deployable compute unit in a Kubernetes cluster?",
                "options": [
                    "Container",
                    "Pod",
                    "Deployment",
                    "ReplicaSet"
                ],
                "correct_index": 1,
                "explanation": "In Kubernetes, a Pod is the smallest execution unit, encapsulating one or more containers sharing network namespaces and storage volumes.",
                "skill": "Kubernetes"
            },
            {
                "id": "k8s-q2",
                "question": "What Terraform command inspects the current state, compares it to the configuration code, and outputs the proposed modifications without applying them?",
                "options": [
                    "terraform init",
                    "terraform plan",
                    "terraform validate",
                    "terraform apply -auto-approve"
                ],
                "correct_index": 1,
                "explanation": "terraform plan evaluates the execution graph, reads remote provider state, and displays the exact additions, deletions, and modifications before execution.",
                "skill": "Terraform"
            },
            {
                "id": "k8s-q3",
                "question": "In Docker, what is the primary benefit of multi-stage builds?",
                "options": [
                    "They allow containers to bypass Linux kernel namespaces",
                    "They separate build dependencies (compilers, SDKs) from the final runtime image, drastically reducing container image size and vulnerability attack surface",
                    "They automatically provision cloud load balancers",
                    "They run containers across multiple physical hosts without Kubernetes"
                ],
                "correct_index": 1,
                "explanation": "Multi-stage builds allow developers to compile artifacts in one stage and copy only the final binary or distribution files into a lean production image (e.g., distroless or alpine).",
                "skill": "Docker"
            },
            {
                "id": "k8s-q4",
                "question": "Which Kubernetes resource routes external HTTP/HTTPS traffic to internal services based on hostnames and URL path rules?",
                "options": [
                    "ClusterIP Service",
                    "ConfigMap",
                    "Ingress Controller",
                    "DaemonSet"
                ],
                "correct_index": 2,
                "explanation": "An Ingress exposes HTTP and HTTPS routes from outside the cluster to services within the cluster, handling SSL/TLS termination and path-based routing.",
                "skill": "Kubernetes"
            },
            {
                "id": "k8s-q5",
                "question": "What is the primary objective of a 'Canary Deployment' strategy?",
                "options": [
                    "To reboot all servers simultaneously at midnight",
                    "To roll out changes to a small fraction of real users (e.g. 5%), verify stability and error rates, and gradually scale traffic to 100%",
                    "To run automated unit tests on developer machines",
                    "To archive old database records into cold storage"
                ],
                "correct_index": 1,
                "explanation": "Canary deployments minimize release blast radius by routing a tiny percentage of production traffic to the new version to detect errors before wide rollout.",
                "skill": "DevOps"
            }
        ]
    },
    "quiz-cybersecurity": {
        "id": "quiz-cybersecurity",
        "title": "Application Security & Network Defense Assessment",
        "topic": "Cybersecurity",
        "category": "Cybersecurity & Networks",
        "difficulty": "intermediate",
        "duration_minutes": 20,
        "passing_score": 70,
        "questions": [
            {
                "id": "sec-q1",
                "question": "What is the primary defense against SQL Injection (SQLi) vulnerabilities in application code?",
                "options": [
                    "Client-side JavaScript form validation",
                    "Parameterized queries (Prepared Statements)",
                    "WAF (Web Application Firewall) alone",
                    "Encrypting the database passwords with MD5"
                ],
                "correct_index": 1,
                "explanation": "Prepared statements ensure the database engine treats user input strictly as data parameters rather than executable SQL command syntax.",
                "skill": "Application Security"
            },
            {
                "id": "sec-q2",
                "question": "How does the 'SameSite=Strict' cookie attribute protect against Cross-Site Request Forgery (CSRF)?",
                "options": [
                    "It ensures cookies can only be sent over unencrypted HTTP",
                    "It prevents the browser from sending the cookie in any cross-site request originating from external origins",
                    "It scrambles the cookie payload with AES-256",
                    "It restricts cookies to subdomains only"
                ],
                "correct_index": 1,
                "explanation": "SameSite=Strict ensures the browser never attaches the session cookie to cross-site requests, completely defusing unauthorized state-changing CSRF attempts.",
                "skill": "Web Security"
            },
            {
                "id": "sec-q3",
                "question": "What is the purpose of a Content Security Policy (CSP) HTTP response header?",
                "options": [
                    "To enforce HTTPS encryption on outbound calls",
                    "To restrict the domains from which scripts, styles, and media can be loaded and executed, mitigating XSS attacks",
                    "To compress HTML documents for faster delivery",
                    "To cache images on CDN edge nodes"
                ],
                "correct_index": 1,
                "explanation": "CSP is an HTTP header that allows site operators to restrict the resources (such as JavaScript, CSS, Images) that the browser is allowed to load for a given page, blocking unauthorized injected scripts.",
                "skill": "Application Security"
            },
            {
                "id": "sec-q4",
                "question": "What type of attack occurs when an attacker tricks an application into executing unauthorized commands on the server by supplying arbitrary shell syntax into input fields?",
                "options": [
                    "Cross-Site Scripting (XSS)",
                    "Command Injection",
                    "Denial of Service (DoS)",
                    "Session Hijacking"
                ],
                "correct_index": 1,
                "explanation": "Command injection occurs when untrusted input is passed directly to a system shell execution call (e.g. exec() or system()) without sanitization.",
                "skill": "Cybersecurity"
            },
            {
                "id": "sec-q5",
                "question": "In modern public key cryptography, what mathematical problem forms the foundation of Diffie-Hellman key exchange?",
                "options": [
                    "Linear regression optimization",
                    "Discrete Logarithm Problem (over finite fields or elliptic curves)",
                    "Matrix multiplication",
                    "QuickSort worst-case partitioning"
                ],
                "correct_index": 1,
                "explanation": "The security of Diffie-Hellman relies on the computational difficulty of solving the Discrete Logarithm problem in modular arithmetic or on elliptic curves.",
                "skill": "Cryptography"
            }
        ]
    }
}

# ── 12 CAPSTONE ENGINEERING PROJECTS ─────────────────────────────────────

CAPSTONE_PROJECTS_DATA: List[Dict[str, Any]] = [
    {
        "id": "proj-rag-assistant",
        "title": "Domain-Specific Knowledge RAG Assistant",
        "category": "Artificial Intelligence & Machine Learning",
        "difficulty": "advanced",
        "estimated_hours": 35,
        "skills": ["Python", "FastAPI", "LangChain", "Vector Databases", "ChromaDB", "LLMs", "RAG"],
        "brief": "Design and build an enterprise document retrieval-augmented generation (RAG) assistant that indexes complex technical PDFs, extracts architectural diagrams, stores chunk embeddings in ChromaDB, and performs conversational QA with source attribution.",
        "deliverables": [
            "FastAPI backend with /ingest and /query endpoints",
            "Semantic chunking strategy with metadata preservation (page, chapter, section)",
            "Hybrid retrieval combining dense vector search and sparse BM25 keyword matching",
            "Re-ranking pipeline using cross-encoders for precision relevance",
            "Hallucination detection and confidence scoring rubric"
        ]
    },
    {
        "id": "proj-rag-multimodal-agent",
        "title": "Enterprise Multimodal RAG & Knowledge Agent",
        "category": "Artificial Intelligence & Machine Learning",
        "difficulty": "advanced",
        "estimated_hours": 35,
        "skills": ["Python", "FastAPI", "LangChain", "Vector Databases", "ChromaDB", "LLMs", "RAG"],
        "brief": "Design and build an enterprise document retrieval-augmented generation (RAG) assistant that indexes complex technical PDFs, extracts architectural diagrams, stores chunk embeddings in ChromaDB, and performs conversational QA with source attribution.",
        "deliverables": [
            "FastAPI backend with /ingest and /query endpoints",
            "Semantic chunking strategy with metadata preservation (page, chapter, section)",
            "Hybrid retrieval combining dense vector search and sparse BM25 keyword matching",
            "Re-ranking pipeline using cross-encoders for precision relevance",
            "Hallucination detection and confidence scoring rubric"
        ],
        "rubric": {
            "ingestion_pipeline": 25,
            "retrieval_relevance": 25,
            "citation_attribution": 25,
            "test_coverage_and_benchmarks": 25
        }
    },
    {
        "id": "proj-fullstack-saas-platform",
        "title": "Production Multi-Tenant SaaS Workspace with Next.js",
        "category": "Web & Mobile Development",
        "difficulty": "advanced",
        "estimated_hours": 40,
        "skills": ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma", "Docker", "Authentication"],
        "brief": "Develop a production-grade multi-tenant software-as-a-service application featuring user onboarding, organization workspaces, role-based access control (RBAC), subscription billing integration, and automated CI/CD deployment.",
        "deliverables": [
            "Next.js App Router frontend with responsive dashboard and dark mode",
            "Multi-tenant database schema with tenant isolation and row-level security",
            "Role-based permission guards (Owner, Admin, Member, Viewer)",
            "Automated unit and integration test suite with Jest and Cypress",
            "Docker compose setup for local development and production Dockerfile"
        ],
        "rubric": {
            "architecture_and_security": 30,
            "ui_ux_polish_and_responsiveness": 25,
            "database_modeling": 25,
            "automated_testing": 20
        }
    },
    {
        "id": "proj-churn-prediction-engine",
        "title": "Customer Churn Prediction & Model Explanability Pipeline",
        "category": "Data Science & Analytics",
        "difficulty": "intermediate",
        "estimated_hours": 25,
        "skills": ["Python", "Pandas", "Scikit-Learn", "XGBoost", "SHAP", "Model Evaluation"],
        "brief": "Build an end-to-end predictive machine learning pipeline that cleans customer transaction datasets, engineers behavioral features, trains an ensemble classifier (XGBoost/LightGBM), evaluates PR-AUC, and explains predictions using SHAP values.",
        "deliverables": [
            "Data preprocessing and leak-free feature engineering pipeline",
            "Rigorous nested cross-validation with hyperparameter optimization",
            "Model evaluation report detailing Confusion Matrix, ROC-AUC, and F1-score",
            "SHAP summary plots and individual waterfall feature attribution graphs",
            "Exportable model artifact packaged with inference script"
        ],
        "rubric": {
            "data_cleaning_and_features": 25,
            "model_tuning_and_validation": 30,
            "interpretability_and_shap": 25,
            "code_quality_and_reproducibility": 20
        }
    },
    {
        "id": "proj-k8s-gitops-infrastructure",
        "title": "Zero-Downtime Kubernetes GitOps Infrastructure",
        "category": "Cloud Computing & DevOps",
        "difficulty": "advanced",
        "estimated_hours": 30,
        "skills": ["Kubernetes", "Terraform", "GitHub Actions", "ArgoCD", "Prometheus", "Docker"],
        "brief": "Provision cloud infrastructure using Terraform and establish a declarative GitOps continuous deployment pipeline with ArgoCD, running a containerized microservice with automated rolling updates and Prometheus monitoring.",
        "deliverables": [
            "Terraform configuration provisioning VPC, subnets, and Kubernetes cluster",
            "Kubernetes manifests: Deployment, ClusterIP Service, Ingress, and HPA",
            "ArgoCD Application manifest synchronizing cluster state with Git",
            "Prometheus alerting rules for high error rate and pod restarts",
            "Chaos engineering experiment demonstrating zero-downtime during rolling updates"
        ],
        "rubric": {
            "iac_code_structure": 25,
            "gitops_automation": 30,
            "observability_and_alerts": 25,
            "disaster_recovery_testing": 20
        }
    },
    {
        "id": "proj-soc-detection-pipeline",
        "title": "Automated SOC Intrusion Detection & Threat Hunting Lab",
        "category": "Cybersecurity & Networks",
        "difficulty": "advanced",
        "estimated_hours": 28,
        "skills": ["Wireshark", "Snort", "Python", "SIEM", "Log Analysis", "Threat Hunting"],
        "brief": "Set up a virtualized security operations center (SOC) monitoring network traffic, writing custom Snort 3 detection signatures for web attack payloads (SQLi, reverse shells), and building an automated Python script that aggregates alerts.",
        "deliverables": [
            "Custom Snort 3 rule files with validated PCRE detection signatures",
            "Automated PCAP replay harness testing true positives and false positives",
            "Python script parsing EVE-JSON alert logs into structured threat incidents",
            "Incident response report detailing threat actor timeline and IOCs"
        ],
        "rubric": {
            "signature_accuracy": 35,
            "log_parsing_and_automation": 25,
            "incident_report_thoroughness": 25,
            "documentation": 15
        }
    },
    {
        "id": "proj-streaming-analytics-lakehouse",
        "title": "Real-Time Streaming Analytics Lakehouse with Kafka & DuckDB",
        "category": "Data Science & Analytics",
        "difficulty": "advanced",
        "estimated_hours": 32,
        "skills": ["Apache Kafka", "DuckDB", "Python", "Docker", "Parquet", "SQL"],
        "brief": "Design and build a real-time event streaming pipeline that consumes clickstream data from Kafka, partitions data into Parquet lakehouse storage on local S3 (MinIO), and exposes fast sub-second analytical queries using DuckDB.",
        "deliverables": [
            "Dockerized Kafka broker and schema-validated Python event generator",
            "Streaming consumer buffering events and writing columnar Parquet partitions",
            "dbt models or DuckDB SQL queries computing rolling window conversions",
            "Performance benchmark comparing row-by-row queries against DuckDB columnar scans"
        ],
        "rubric": {
            "pipeline_resilience": 30,
            "storage_partitioning": 25,
            "analytical_query_performance": 25,
            "system_monitoring": 20
        }
    }
]
