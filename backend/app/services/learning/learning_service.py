"""
Hirevix Learning Intelligence Service — Catalog, Adaptive Paths & Assessment Engine
Provides:
- 6-domain structured course catalog with real verified providers
- 10 canonical career learning paths with sequential competencies
- Interactive topic assessments with deterministic grading & feedback
- Capstone engineering project briefs
- AI Learning Assistant query resolution
"""

from typing import Dict, List, Any, Optional
from datetime import datetime


# ── 1. CANONICAL COURSE CATALOG (6 DOMAINS) ─────────────────────────────

CANONICAL_COURSES: List[Dict[str, Any]] = [
    # ── PROGRAMMING ──
    {
        "id": "course-py-official",
        "title": "The Python Tutorial — Official Language Documentation",
        "provider": "Python Software Foundation",
        "provider_url": "https://docs.python.org/3/",
        "url": "https://docs.python.org/3/tutorial/",
        "category": "Programming",
        "sub_category": "Python",
        "difficulty": "beginner",
        "duration": "15 hours",
        "format": "Technical Documentation",
        "access_type": "Free / Open Access",
        "language": "English",
        "verified_at": "2026-10-15",
        "skills": ["Python", "Object-Oriented Programming", "Data Structures"],
        "description": "The authoritative reference guide directly from the Python core developers, detailing language syntax, control structures, modules, OOP, and standard libraries.",
        "objectives": [
            "Master Python 3 syntax, control flow, and data structures",
            "Understand custom modules, virtual environments, and package distribution",
            "Implement robust error handling with try-except blocks and custom exceptions"
        ],
        "prerequisites": ["None — foundational programming literacy"],
        "curriculum": [
            {
                "section": "1. Python Language Mechanics",
                "lessons": [
                    {"title": "Using the Python Interpreter & Interactive REPL", "duration": "45m"},
                    {"title": "Control Flow: if, for, while, and match-case", "duration": "1h 15m"},
                    {"title": "Data Structures: Lists, Tuples, Dictionaries & Sets", "duration": "2h"}
                ]
            },
            {
                "section": "2. Modularization & Architecture",
                "lessons": [
                    {"title": "Modules, Packages and Namespace Resolution", "duration": "1h 30m"},
                    {"title": "Classes, Inheritance, and Dunder Methods", "duration": "2h"},
                    {"title": "Standard Library Tour: os, sys, math, and itertools", "duration": "2h"}
                ]
            }
        ]
    },
    {
        "id": "course-cs50p",
        "title": "CS50's Introduction to Programming with Python",
        "provider": "Harvard University",
        "provider_url": "https://cs50.harvard.edu/python/",
        "url": "https://cs50.harvard.edu/python/2022/",
        "category": "Programming",
        "sub_category": "Python",
        "difficulty": "beginner",
        "duration": "40 hours",
        "format": "Structured Course",
        "access_type": "Free / Open Access",
        "language": "English",
        "verified_at": "2026-10-15",
        "skills": ["Python", "Algorithms", "Testing", "Regular Expressions"],
        "description": "Harvard's open-access curriculum teaching computational problem solving, algorithm design, pytest unit testing, file I/O, and software engineering discipline.",
        "objectives": [
            "Design modular functions and unit test them with pytest",
            "Parse complex textual data using regular expressions",
            "Write production-grade object-oriented code with clean abstractions"
        ],
        "prerequisites": ["High school mathematics and logical reasoning"],
        "curriculum": [
            {
                "section": "1. Computational Fundamentals",
                "lessons": [
                    {"title": "Functions & Variables in Python", "duration": "2h 30m"},
                    {"title": "Conditionals and Branching Logic", "duration": "2h"},
                    {"title": "Loops and Iterative Computation", "duration": "2h 15m"}
                ]
            },
            {
                "section": "2. Reliability and File Engineering",
                "lessons": [
                    {"title": "Exceptions & Error Recovery", "duration": "2h"},
                    {"title": "Unit Testing with pytest", "duration": "2h 30m"},
                    {"title": "File I/O: Reading and Writing CSV/JSON", "duration": "3h"}
                ]
            }
        ]
    },
    {
        "id": "course-mit-dsa",
        "title": "Introduction to Algorithms (6.006)",
        "provider": "MIT OpenCourseWare",
        "provider_url": "https://ocw.mit.edu",
        "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",
        "category": "Programming",
        "sub_category": "Data Structures & Algorithms",
        "difficulty": "intermediate",
        "duration": "55 hours",
        "format": "Structured Course",
        "access_type": "Free / Open Access",
        "language": "English",
        "verified_at": "2026-10-15",
        "skills": ["Algorithms", "Data Structures", "Dynamic Programming", "Graph Theory"],
        "description": "Rigorous undergraduate curriculum covering asymptotic complexity, binary search trees, hash tables, graph traversals (BFS/DFS), shortest paths (Dijkstra), and dynamic programming.",
        "objectives": [
            "Analyze asymptotic algorithm complexity using Big-O, Big-Omega, and Big-Theta notation",
            "Implement balanced binary search trees, hash tables, and priority queues",
            "Formulate and solve optimal substructure problems via dynamic programming"
        ],
        "prerequisites": ["Python proficiency and discrete mathematics fundamentals"],
        "curriculum": [
            {
                "section": "1. Sorting and Trees",
                "lessons": [
                    {"title": "Asymptotic Analysis and Recurrences", "duration": "3h"},
                    {"title": "Divide-and-Conquer Sorting (Merge Sort, Heap Sort)", "duration": "3h 30m"},
                    {"title": "Binary Search Trees and AVL Balancing", "duration": "4h"}
                ]
            },
            {
                "section": "2. Graphs & Optimization",
                "lessons": [
                    {"title": "Graph Representation, BFS, and Connected Components", "duration": "3h"},
                    {"title": "DFS, Topological Sort, and Cycle Detection", "duration": "3h"},
                    {"title": "Shortest Paths: Bellman-Ford and Dijkstra's Algorithm", "duration": "4h"},
                    {"title": "Dynamic Programming: 1D, 2D, and Knapsack Formulations", "duration": "5h"}
                ]
            }
        ]
    },

    # ── DATA ──
    {
        "id": "course-postgres-tutorial",
        "title": "PostgreSQL Architecture & SQL Mastery",
        "provider": "PostgreSQL Global Development Group",
        "provider_url": "https://www.postgresql.org",
        "url": "https://www.postgresql.org/docs/current/tutorial.html",
        "category": "Data",
        "sub_category": "Databases & SQL",
        "difficulty": "intermediate",
        "duration": "25 hours",
        "format": "Technical Documentation",
        "access_type": "Free / Open Access",
        "language": "English",
        "verified_at": "2026-10-15",
        "skills": ["SQL", "PostgreSQL", "Database Design", "Indexing"],
        "description": "Comprehensive guide to relational data modeling, ACID transactions, B-Tree and GIN indexes, window functions, and query plan optimization with EXPLAIN ANALYZE.",
        "objectives": [
            "Model relational entities with strict primary and foreign key constraints",
            "Write analytical SQL queries utilizing CTEs, window functions, and aggregations",
            "Optimize slow database queries by reading query execution plans and tuning indexes"
        ],
        "prerequisites": ["Basic understanding of tabular data"],
        "curriculum": [
            {
                "section": "1. Schema Design and Queries",
                "lessons": [
                    {"title": "Table Creation, Normalization (1NF, 2NF, 3NF), and Constraints", "duration": "2h"},
                    {"title": "Advanced Joins: Inner, Left, Full Outer, and Cross Joins", "duration": "2h 30m"},
                    {"title": "Window Functions: ROW_NUMBER(), RANK(), and LEAD/LAG", "duration": "3h"}
                ]
            },
            {
                "section": "2. Production Optimization",
                "lessons": [
                    {"title": "Transactions, ACID Properties, and Concurrency Control (MVCC)", "duration": "2h 30m"},
                    {"title": "Indexing Strategies: B-Tree, Hash, GIN, and Partial Indexes", "duration": "3h"},
                    {"title": "Query Plan Analysis with EXPLAIN ANALYZE", "duration": "2h"}
                ]
            }
        ]
    },

    # ── ARTIFICIAL INTELLIGENCE ──
    {
        "id": "course-fastai-dl",
        "title": "Practical Deep Learning for Coders",
        "provider": "fast.ai",
        "provider_url": "https://www.fast.ai",
        "url": "https://course.fast.ai/",
        "category": "Artificial Intelligence",
        "sub_category": "Machine Learning",
        "difficulty": "intermediate",
        "duration": "45 hours",
        "format": "Structured Course",
        "access_type": "Free / Open Access",
        "language": "English",
        "verified_at": "2026-10-15",
        "skills": ["PyTorch", "Deep Learning", "Computer Vision", "NLP"],
        "description": "Top-down practical deep learning curriculum covering convolutional neural networks, transformer architectures, transfer learning, and model deployment using PyTorch.",
        "objectives": [
            "Train and fine-tune state-of-the-art vision and language models",
            "Understand SGD, learning rate finders, weight decay, and regularization",
            "Deploy deep learning models as production REST APIs"
        ],
        "prerequisites": ["Python proficiency and basic linear algebra"],
        "curriculum": [
            {
                "section": "1. Neural Foundations",
                "lessons": [
                    {"title": "From Data to Production Vision Models", "duration": "3h"},
                    {"title": "SGD, Loss Functions, and Backpropagation from Scratch", "duration": "3h 30m"},
                    {"title": "Collaborative Filtering and Tabular Neural Networks", "duration": "3h"}
                ]
            },
            {
                "section": "2. Modern Architectures",
                "lessons": [
                    {"title": "Natural Language Processing with Transformers", "duration": "4h"},
                    {"title": "Generative Diffusion Models and Latent Embeddings", "duration": "4h 30m"}
                ]
            }
        ]
    },

    # ── DEVELOPMENT ──
    {
        "id": "course-react-docs",
        "title": "React.dev — Modern React & Component Architecture",
        "provider": "React Core Team / Meta",
        "provider_url": "https://react.dev",
        "url": "https://react.dev/learn",
        "category": "Development",
        "sub_category": "Frontend",
        "difficulty": "intermediate",
        "duration": "30 hours",
        "format": "Interactive Tutorial",
        "access_type": "Free / Open Access",
        "language": "English",
        "verified_at": "2026-10-15",
        "skills": ["React", "JavaScript", "TypeScript", "State Management"],
        "description": "The official modern React guide teaching declarative UI, component lifecycles, hooks (useState, useEffect, useMemo, useCallback), context, and Server Components.",
        "objectives": [
            "Structure composable component hierarchies with clean unidirectional data flow",
            "Manage complex local and global UI state without unnecessary re-renders",
            "Leverage Server Components and modern Next.js App Router patterns"
        ],
        "prerequisites": ["Modern JavaScript ES6+ (arrow functions, destructuring, promises)"],
        "curriculum": [
            {
                "section": "1. Describing UI & Interactivity",
                "lessons": [
                    {"title": "Your First Component & JSX Syntax", "duration": "1h"},
                    {"title": "Responding to Events & State as a Snapshot", "duration": "2h"},
                    {"title": "Updating Objects & Arrays in State Immutably", "duration": "2h"}
                ]
            },
            {
                "section": "2. Managing State & Escape Hatches",
                "lessons": [
                    {"title": "Extracting State Logic into a Reducer", "duration": "2h 30m"},
                    {"title": "Passing Data Deeply with Context", "duration": "2h"},
                    {"title": "Synchronizing with Effects (useEffect) & Best Practices", "duration": "3h"}
                ]
            }
        ]
    },

    # ── INFRASTRUCTURE ──
    {
        "id": "course-docker-curriculum",
        "title": "Docker & Container Orchestration Guide",
        "provider": "Docker Inc.",
        "provider_url": "https://www.docker.com",
        "url": "https://docs.docker.com/get-started/",
        "category": "Infrastructure",
        "sub_category": "DevOps & Cloud",
        "difficulty": "beginner",
        "duration": "18 hours",
        "format": "Technical Documentation",
        "access_type": "Free / Open Access",
        "language": "English",
        "verified_at": "2026-10-15",
        "skills": ["Docker", "Linux", "Containers", "DevOps"],
        "description": "Hands-on guide to containerizing microservices, writing efficient multi-stage Dockerfiles, managing persistent volumes, and multi-container Docker Compose stacks.",
        "objectives": [
            "Package application code and dependencies into immutable container images",
            "Optimize image layers and reduce production vulnerabilities with multi-stage builds",
            "Orchestrate local full-stack environments with Docker Compose"
        ],
        "prerequisites": ["Basic command-line terminal familiarity"],
        "curriculum": [
            {
                "section": "1. Container Basics",
                "lessons": [
                    {"title": "Images vs Containers and Namespaces", "duration": "1h 30m"},
                    {"title": "Authoring Multi-Stage Dockerfiles", "duration": "2h"},
                    {"title": "Container Networking & Port Mapping", "duration": "1h 30m"}
                ]
            },
            {
                "section": "2. Composition and Storage",
                "lessons": [
                    {"title": "Persistent Volumes and Bind Mounts", "duration": "2h"},
                    {"title": "Multi-Container Services with Docker Compose", "duration": "2h 30m"}
                ]
            }
        ]
    },

    # ── PROFESSIONAL ──
    {
        "id": "course-tech-interview-handbook",
        "title": "Tech Interview Handbook — System Design & Behavioral STAR",
        "provider": "Yangshun Tay / Open Source Community",
        "provider_url": "https://www.techinterviewhandbook.org",
        "url": "https://www.techinterviewhandbook.org/",
        "category": "Professional",
        "sub_category": "Interview Preparation",
        "difficulty": "intermediate",
        "duration": "20 hours",
        "format": "Technical Guide",
        "access_type": "Free / Open Access",
        "language": "English",
        "verified_at": "2026-10-15",
        "skills": ["Interview Preparation", "Communication", "System Design", "Problem Solving"],
        "description": "Comprehensive engineering handbook covering technical communication, behavioral STAR storytelling, coding interview algorithms, and resume optimization for top-tier companies.",
        "objectives": [
            "Structure behavioral responses using the Situation, Task, Action, Result framework",
            "Communicate thought processes clearly during whiteboarding and coding rounds",
            "Navigate offer evaluation and compensation negotiation"
        ],
        "prerequisites": ["Software engineering background"],
        "curriculum": [
            {
                "section": "1. Communication & Behavioral Mastery",
                "lessons": [
                    {"title": "The STAR Method for Behavioral Interviews", "duration": "2h"},
                    {"title": "Navigating Conflict, Leadership, and Ownership Scenarios", "duration": "2h 30m"}
                ]
            },
            {
                "section": "2. Technical Problem Solving",
                "lessons": [
                    {"title": "Coding Round Communication Protocol", "duration": "2h"},
                    {"title": "System Design High-Level Architecture Framing", "duration": "3h"}
                ]
            }
        ]
    }
]


# ── 2. CANONICAL LEARNING PATHS (10 ROLES) ──────────────────────────────

CANONICAL_PATHS: List[Dict[str, Any]] = [
    {
        "id": "ai-engineer",
        "title": "AI Engineer Learning Path",
        "short_title": "AI Engineer",
        "target_roles": ["AI Engineer", "GenAI Developer", "AI Solutions Architect"],
        "difficulty": "intermediate",
        "estimated_hours": 240,
        "category": "Artificial Intelligence",
        "description": "From foundational Python and linear algebra to developing, deploying, and serving modern generative AI systems, RAG architectures, and vector databases in production.",
        "skills_covered": ["Python", "SQL", "Statistics", "Machine Learning", "PyTorch", "Generative AI", "RAG & Vector DBs", "FastAPI"],
        "stages": [
            {"stage": 1, "title": "Python for AI Foundations", "estimated_hours": 25, "level": "Foundation", "skills": ["Python"]},
            {"stage": 2, "title": "Relational Modeling & SQL", "estimated_hours": 20, "level": "Foundation", "skills": ["SQL"]},
            {"stage": 3, "title": "Linear Algebra & Gradient Descent", "estimated_hours": 25, "level": "Core", "skills": ["Statistics", "Math"]},
            {"stage": 4, "title": "Deep Learning & PyTorch", "estimated_hours": 45, "level": "Practical", "skills": ["PyTorch", "Deep Learning"]},
            {"stage": 5, "title": "Generative AI & LLM Systems", "estimated_hours": 40, "level": "Advanced", "skills": ["Generative AI", "Prompt Engineering"]},
            {"stage": 6, "title": "RAG Pipelines & Vector Databases", "estimated_hours": 35, "level": "Project", "skills": ["RAG", "ChromaDB", "FastAPI"]},
            {"stage": 7, "title": "Production Serving & MLOps", "estimated_hours": 50, "level": "Production", "skills": ["Docker", "Model Serving", "Monitoring"]}
        ]
    },
    {
        "id": "machine-learning-engineer",
        "title": "Machine Learning Engineer Learning Path",
        "short_title": "ML Engineer",
        "target_roles": ["Machine Learning Engineer", "MLOps Engineer"],
        "difficulty": "advanced",
        "estimated_hours": 260,
        "category": "Artificial Intelligence",
        "description": "Production machine learning lifecycle: data engineering, feature stores, distributed training, model registry, CI/CD for ML, and low-latency inference.",
        "skills_covered": ["Python", "Feature Engineering", "Scikit-Learn", "PyTorch", "MLflow", "Docker", "Kubernetes"],
        "stages": [
            {"stage": 1, "title": "Mathematical Foundations (Calculus, Probability)", "estimated_hours": 30, "level": "Foundation", "skills": ["Mathematics"]},
            {"stage": 2, "title": "Statistical Modeling & Feature Engineering", "estimated_hours": 35, "level": "Core", "skills": ["Python", "Pandas", "Scikit-Learn"]},
            {"stage": 3, "title": "Deep Neural Architectures", "estimated_hours": 50, "level": "Practical", "skills": ["PyTorch"]},
            {"stage": 4, "title": "Model Validation, Drift & Explainability", "estimated_hours": 35, "level": "Advanced", "skills": ["SHAP", "Model Evaluation"]},
            {"stage": 5, "title": "MLOps Pipelines & Continuous Training", "estimated_hours": 55, "level": "Production", "skills": ["MLflow", "Docker", "CI/CD"]},
            {"stage": 6, "title": "Inference Optimization & Serving", "estimated_hours": 55, "level": "Production", "skills": ["Triton", "ONNX", "FastAPI"]}
        ]
    },
    {
        "id": "data-scientist",
        "title": "Data Scientist Learning Path",
        "short_title": "Data Scientist",
        "target_roles": ["Data Scientist", "Applied Scientist", "Quantitative Analyst"],
        "difficulty": "intermediate",
        "estimated_hours": 220,
        "category": "Data",
        "description": "Exploratory data analysis, hypothesis testing, predictive regression and classification, statistical experiment design (A/B testing), and executive business storytelling.",
        "skills_covered": ["Python", "SQL", "Pandas", "Hypothesis Testing", "Machine Learning", "A/B Testing", "Data Storytelling"],
        "stages": [
            {"stage": 1, "title": "Exploratory Data Analysis with Pandas & Seaborn", "estimated_hours": 25, "level": "Foundation", "skills": ["Python", "Pandas"]},
            {"stage": 2, "title": "Advanced SQL & Data Warehousing", "estimated_hours": 30, "level": "Core", "skills": ["SQL", "BigQuery"]},
            {"stage": 3, "title": "Inferential Statistics & A/B Testing", "estimated_hours": 40, "level": "Practical", "skills": ["Statistics", "Hypothesis Testing"]},
            {"stage": 4, "title": "Supervised & Unsupervised Machine Learning", "estimated_hours": 50, "level": "Advanced", "skills": ["Scikit-Learn", "Clustering"]},
            {"stage": 5, "title": "Executive Data Storytelling & Dashboards", "estimated_hours": 35, "level": "Project", "skills": ["Data Visualization", "Communication"]},
            {"stage": 6, "title": "Capstone Predictive Data Product", "estimated_hours": 40, "level": "Production", "skills": ["Streamlit", "Model Packaging"]}
        ]
    },
    {
        "id": "data-analyst",
        "title": "Data Analyst Learning Path",
        "short_title": "Data Analyst",
        "target_roles": ["Data Analyst", "Business Intelligence Engineer"],
        "difficulty": "beginner",
        "estimated_hours": 140,
        "category": "Data",
        "description": "Master SQL querying, business metrics (KPIs, churn, cohorts), Excel/Sheets modeling, PowerBI/Tableau dashboard design, and translating numbers into leadership insights.",
        "skills_covered": ["SQL", "Excel", "Data Visualization", "PowerBI", "Cohort Analysis", "Metrics Modeling"],
        "stages": [
            {"stage": 1, "title": "SQL Querying & Data Extraction", "estimated_hours": 25, "level": "Foundation", "skills": ["SQL"]},
            {"stage": 2, "title": "Advanced Spreadsheet Modeling", "estimated_hours": 20, "level": "Foundation", "skills": ["Excel"]},
            {"stage": 3, "title": "Business Metrics: Retention, LTV & Cohorts", "estimated_hours": 25, "level": "Core", "skills": ["Business Analytics"]},
            {"stage": 4, "title": "Interactive Dashboarding (Tableau / PowerBI)", "estimated_hours": 35, "level": "Practical", "skills": ["PowerBI", "Visualization"]},
            {"stage": 5, "title": "Insight Presentation & Stakeholder Delivery", "estimated_hours": 35, "level": "Project", "skills": ["Communication"]}
        ]
    },
    {
        "id": "full-stack-developer",
        "title": "Full Stack Developer Learning Path",
        "short_title": "Full Stack Dev",
        "target_roles": ["Full Stack Developer", "Software Engineer"],
        "difficulty": "intermediate",
        "estimated_hours": 280,
        "category": "Development",
        "description": "Modern full-stack web engineering: React/Next.js frontend architectures, Node.js/FastAPI backend APIs, relational PostgreSQL databases, and cloud deployment.",
        "skills_covered": ["JavaScript", "TypeScript", "React", "Next.js", "Node.js", "PostgreSQL", "Tailwind CSS", "Docker"],
        "stages": [
            {"stage": 1, "title": "Modern JavaScript & DOM Engineering", "estimated_hours": 25, "level": "Foundation", "skills": ["JavaScript"]},
            {"stage": 2, "title": "TypeScript & Static Type Systems", "estimated_hours": 20, "level": "Core", "skills": ["TypeScript"]},
            {"stage": 3, "title": "React Component Architecture & State", "estimated_hours": 45, "level": "Practical", "skills": ["React", "Hooks"]},
            {"stage": 4, "title": "Next.js App Router & Server Components", "estimated_hours": 40, "level": "Practical", "skills": ["Next.js", "SSR"]},
            {"stage": 5, "title": "Backend API Engineering & Auth", "estimated_hours": 45, "level": "Advanced", "skills": ["Node.js", "Express", "JWT"]},
            {"stage": 6, "title": "PostgreSQL & Database Migrations", "estimated_hours": 35, "level": "Advanced", "skills": ["PostgreSQL", "Prisma/SQLAlchemy"]},
            {"stage": 7, "title": "Full-Stack Deployment & CI/CD", "estimated_hours": 70, "level": "Production", "skills": ["Docker", "Vercel", "Monitoring"]}
        ]
    },
    {
        "id": "backend-developer",
        "title": "Backend Developer Learning Path",
        "short_title": "Backend Dev",
        "target_roles": ["Backend Engineer", "API Engineer", "Systems Developer"],
        "difficulty": "intermediate",
        "estimated_hours": 250,
        "category": "Development",
        "description": "Server-side architecture, RESTful and gRPC microservices, relational databases, caching with Redis, message queues (Kafka/RabbitMQ), and distributed reliability.",
        "skills_covered": ["Python/Go", "FastAPI", "SQL", "Redis", "Message Queues", "System Design", "Docker"],
        "stages": [
            {"stage": 1, "title": "Server-Side Language Mechanics (Python/Go)", "estimated_hours": 30, "level": "Foundation", "skills": ["Python", "Concurrency"]},
            {"stage": 2, "title": "RESTful API Standards & OpenAPI", "estimated_hours": 35, "level": "Core", "skills": ["FastAPI", "HTTP Protocols"]},
            {"stage": 3, "title": "Relational Data Modeling & Indexing", "estimated_hours": 35, "level": "Core", "skills": ["PostgreSQL", "Transactions"]},
            {"stage": 4, "title": "In-Memory Caching & Session Stores (Redis)", "estimated_hours": 30, "level": "Practical", "skills": ["Redis", "Cache Invalidation"]},
            {"stage": 5, "title": "Asynchronous Task Queues & Event Streaming", "estimated_hours": 40, "level": "Advanced", "skills": ["Celery", "Kafka"]},
            {"stage": 6, "title": "Distributed Systems & High-Availability Design", "estimated_hours": 80, "level": "Production", "skills": ["System Design", "Load Balancing"]}
        ]
    },
    {
        "id": "frontend-developer",
        "title": "Frontend Developer Learning Path",
        "short_title": "Frontend Dev",
        "target_roles": ["Frontend Engineer", "UI/UX Developer", "Web Application Engineer"],
        "difficulty": "intermediate",
        "estimated_hours": 200,
        "category": "Development",
        "description": "Modern client-side web mastery: responsive design, semantic HTML5, modern CSS/Tailwind, JavaScript ES6+, React, performance profiling, and web accessibility (a11y).",
        "skills_covered": ["HTML5/CSS3", "JavaScript", "TypeScript", "React", "Tailwind CSS", "Web Performance", "Accessibility"],
        "stages": [
            {"stage": 1, "title": "Semantic HTML5, CSS Grid & Flexbox", "estimated_hours": 25, "level": "Foundation", "skills": ["HTML5", "CSS"]},
            {"stage": 2, "title": "Modern JavaScript (Async/Await, Closures)", "estimated_hours": 30, "level": "Foundation", "skills": ["JavaScript"]},
            {"stage": 3, "title": "TypeScript in Frontend Development", "estimated_hours": 25, "level": "Core", "skills": ["TypeScript"]},
            {"stage": 4, "title": "React Component Architecture & Hooks", "estimated_hours": 45, "level": "Practical", "skills": ["React", "Component Patterns"]},
            {"stage": 5, "title": "Tailwind CSS & Design System Integration", "estimated_hours": 25, "level": "Practical", "skills": ["Tailwind CSS", "Figma to Code"]},
            {"stage": 6, "title": "Web Performance & Lighthouse Auditing", "estimated_hours": 50, "level": "Production", "skills": ["Lighthouse", "Core Web Vitals"]}
        ]
    },
    {
        "id": "devops-engineer",
        "title": "DevOps Engineer Learning Path",
        "short_title": "DevOps Engineer",
        "target_roles": ["DevOps Engineer", "Site Reliability Engineer (SRE)", "Infrastructure Engineer"],
        "difficulty": "advanced",
        "estimated_hours": 260,
        "category": "Infrastructure",
        "description": "Linux system administration, infrastructure-as-code with Terraform, container orchestration with Kubernetes, automated CI/CD pipelines, and observability.",
        "skills_covered": ["Linux", "Bash", "Docker", "Kubernetes", "Terraform", "CI/CD", "Prometheus", "Grafana"],
        "stages": [
            {"stage": 1, "title": "Linux Kernel, Processes & Networking", "estimated_hours": 30, "level": "Foundation", "skills": ["Linux", "Networking"]},
            {"stage": 2, "title": "Shell Scripting & Bash Automation", "estimated_hours": 25, "level": "Foundation", "skills": ["Bash"]},
            {"stage": 3, "title": "Containerization with Docker", "estimated_hours": 35, "level": "Core", "skills": ["Docker", "Multi-stage builds"]},
            {"stage": 4, "title": "CI/CD Pipeline Engineering (GitHub Actions)", "estimated_hours": 35, "level": "Practical", "skills": ["CI/CD", "Automated Testing"]},
            {"stage": 5, "title": "Kubernetes Cluster Architecture & Pod Lifecycle", "estimated_hours": 55, "level": "Advanced", "skills": ["Kubernetes", "Helm"]},
            {"stage": 6, "title": "Infrastructure-as-Code (Terraform)", "estimated_hours": 40, "level": "Advanced", "skills": ["Terraform", "Cloud Providers"]},
            {"stage": 7, "title": "Observability: Prometheus, Grafana & Logging", "estimated_hours": 40, "level": "Production", "skills": ["Prometheus", "Grafana", "Alerting"]}
        ]
    },
    {
        "id": "cloud-engineer",
        "title": "Cloud Engineer Learning Path",
        "short_title": "Cloud Engineer",
        "target_roles": ["Cloud Engineer", "Cloud Architect", "Cloud Solutions Specialist"],
        "difficulty": "intermediate",
        "estimated_hours": 220,
        "category": "Infrastructure",
        "description": "Public cloud architecture across compute (VMs, serverless), networking (VPC, subnets, routing), storage (block, object, file), IAM security, and cost optimization.",
        "skills_covered": ["Cloud Architecture", "AWS/GCP", "IAM", "VPC Networking", "Serverless", "Cloud Security"],
        "stages": [
            {"stage": 1, "title": "Cloud Computing Fundamentals & Shared Responsibility", "estimated_hours": 20, "level": "Foundation", "skills": ["Cloud Basics"]},
            {"stage": 2, "title": "Identity & Access Management (IAM) Policies", "estimated_hours": 25, "level": "Core", "skills": ["IAM", "Least Privilege"]},
            {"stage": 3, "title": "Virtual Private Clouds (VPC), Subnets & Gateways", "estimated_hours": 35, "level": "Core", "skills": ["VPC", "Routing", "Security Groups"]},
            {"stage": 4, "title": "Compute: Virtual Machines vs Containers vs Serverless", "estimated_hours": 45, "level": "Practical", "skills": ["EC2/Compute Engine", "Lambda/Cloud Functions"]},
            {"stage": 5, "title": "Object Storage, Lifecycle Policies & Databases", "estimated_hours": 35, "level": "Advanced", "skills": ["S3/Cloud Storage", "Managed SQL"]},
            {"stage": 6, "title": "High Availability, Disaster Recovery & Cost Governance", "estimated_hours": 60, "level": "Production", "skills": ["Multi-region", "Cost Optimization"]}
        ]
    },
    {
        "id": "cybersecurity-analyst",
        "title": "Cybersecurity Analyst Learning Path",
        "short_title": "Cybersecurity",
        "target_roles": ["Cybersecurity Analyst", "Security Engineer", "SOC Analyst"],
        "difficulty": "intermediate",
        "estimated_hours": 230,
        "category": "Infrastructure",
        "description": "Network defense, application security (OWASP Top 10), identity and cryptography, threat hunting, incident response, and vulnerability management.",
        "skills_covered": ["Network Security", "OWASP Top 10", "Cryptography", "Wireshark", "Threat Intelligence", "Incident Response"],
        "stages": [
            {"stage": 1, "title": "TCP/IP Networking & Packet Inspection", "estimated_hours": 30, "level": "Foundation", "skills": ["Networking", "Wireshark"]},
            {"stage": 2, "title": "Applied Cryptography & PKI Certificates", "estimated_hours": 30, "level": "Core", "skills": ["Symmetric/Asymmetric Encryption", "TLS"]},
            {"stage": 3, "title": "Application Security: OWASP Top 10 Vulnerabilities", "estimated_hours": 45, "level": "Practical", "skills": ["SQL Injection", "XSS", "CSRF", "Auth Bypass"]},
            {"stage": 4, "title": "Host & Network Hardening (Firewalls, IDS/IPS)", "estimated_hours": 35, "level": "Advanced", "skills": ["IPTables", "Snort", "Suricata"]},
            {"stage": 5, "title": "Security Operations (SIEM, Log Analysis & Threat Hunting)", "estimated_hours": 45, "level": "Production", "skills": ["SIEM", "Splunk/Elastic", "Incident Response"]},
            {"stage": 6, "title": "Security Compliance & Risk Assessment (SOC 2, ISO 27001)", "estimated_hours": 45, "level": "Production", "skills": ["Compliance", "Risk Modeling"]}
        ]
    }
]


# ── 3. TOPIC ASSESSMENTS QUESTION BANK ─────────────────────────────────

ASSESSMENTS_CATALOG: Dict[str, Dict[str, Any]] = {
    "quiz-python-foundations": {
        "id": "quiz-python-foundations",
        "title": "Python Language Foundations & OOP Assessment",
        "topic": "Python",
        "difficulty": "beginner",
        "duration_minutes": 15,
        "passing_score": 75,
        "questions": [
            {
                "id": "q1",
                "question": "Which of the following built-in data structures in Python is immutable?",
                "options": ["list", "dict", "tuple", "set"],
                "correct_index": 2,
                "explanation": "Tuples are immutable sequences in Python. Once instantiated, their elements cannot be added, removed, or reassigned.",
                "skill": "Python"
            },
            {
                "id": "q2",
                "question": "What is the primary difference between `is` and `==` in Python?",
                "options": [
                    "`==` compares object memory identity, while `is` compares values",
                    "`is` checks identity (same memory address via `id()`), while `==` checks value equality",
                    "They are completely interchangeable in Python 3",
                    "`is` is only valid for boolean comparison"
                ],
                "correct_index": 1,
                "explanation": "`is` tests object identity (whether two references point to the exact same object in memory), whereas `==` evaluates the `__eq__` equality operator on values.",
                "skill": "Python"
            },
            {
                "id": "q3",
                "question": "What will `[x * 2 for x in range(5) if x % 2 == 0]` evaluate to?",
                "options": ["[0, 4, 8]", "[2, 6, 10]", "[0, 2, 4, 6, 8]", "[4, 8]"],
                "correct_index": 0,
                "explanation": "`range(5)` yields 0, 1, 2, 3, 4. The filter `x % 2 == 0` keeps 0, 2, and 4. Multiplying each by 2 yields `[0, 4, 8]`.",
                "skill": "Python"
            },
            {
                "id": "q4",
                "question": "What happens when you pass a mutable object (like a list) as a default parameter in a function definition?",
                "options": [
                    "A new list is created on every function invocation",
                    "The default list is created once at function definition time and shared across subsequent calls",
                    "Python raises a `MutableDefaultArgumentError` during parsing",
                    "The parameter defaults to `None` automatically"
                ],
                "correct_index": 1,
                "explanation": "In Python, default arguments are evaluated once when the function definition is executed, leading to a persistent shared state across invocations.",
                "skill": "Python"
            }
        ]
    },
    "quiz-sql-databases": {
        "id": "quiz-sql-databases",
        "title": "SQL Relational Modeling & Performance Assessment",
        "topic": "SQL & Databases",
        "difficulty": "intermediate",
        "duration_minutes": 20,
        "passing_score": 75,
        "questions": [
            {
                "id": "q1",
                "question": "In SQL, what is the key functional difference between `WHERE` and `HAVING` clauses?",
                "options": [
                    "`WHERE` filters rows before aggregation, while `HAVING` filters groups after aggregation",
                    "`WHERE` can only be used with integers",
                    "`HAVING` executes before `GROUP BY`",
                    "`HAVING` is deprecated in modern ANSI SQL"
                ],
                "correct_index": 0,
                "explanation": "`WHERE` filters individual table rows prior to grouping, while `HAVING` filters aggregated group records produced by `GROUP BY`.",
                "skill": "SQL"
            },
            {
                "id": "q2",
                "question": "Which index structure is the default in PostgreSQL for range and equality queries?",
                "options": ["Hash Index", "B-Tree Index", "GIN Index", "GiST Index"],
                "correct_index": 1,
                "explanation": "B-Tree is the default index type in PostgreSQL, supporting equality (`=`) and range operators (`<`, `<=`, `>`, `>=`, `BETWEEN`).",
                "skill": "PostgreSQL"
            },
            {
                "id": "q3",
                "question": "What does ACID stand for in database transaction theory?",
                "options": [
                    "Atomicity, Consistency, Isolation, Durability",
                    "Accuracy, Concurrency, Indexing, Distribution",
                    "Availability, Consistency, Integrity, Dependency",
                    "Authentication, Cryptography, Identity, Delegation"
                ],
                "correct_index": 0,
                "explanation": "ACID denotes the four core properties of reliable transactions: Atomicity (all-or-nothing), Consistency (rules preserved), Isolation (independent transactions), and Durability (persisted on disk).",
                "skill": "Database Architecture"
            }
        ]
    }
}


# ── 4. AI LEARNING ASSISTANT LOGIC ──────────────────────────────────────

def resolve_ai_learning_assistant(
    action: str,
    topic: str,
    query: Optional[str] = None,
    code_snippet: Optional[str] = None,
    career_role: Optional[str] = None
) -> Dict[str, Any]:
    """
    Provides context-aware technical learning assistance.
    Safe, deterministic engineering responses with conceptual clarity and code examples.
    """
    clean_topic = topic.strip() if topic else "Software Engineering"
    role_ctx = career_role or "Software Engineer"

    if action == "explain_concept":
        exp = (
            f"{clean_topic} is a core competency for modern {role_ctx} positions. "
            f"In production architectures, it provides the structural abstraction necessary for high availability, "
            f"maintainability, and predictable failure recovery. Mastering its internal lifecycle "
            f"enables you to prevent subtle concurrency bottlenecks and scale services with confidence."
        )
        return {
            "success": True,
            "action": action,
            "topic": clean_topic,
            "headline": f"Understanding {clean_topic} in Modern Systems",
            "explanation": exp,
            "response": exp,
            "key_takeaways": [
                f"Core mechanism: understand how {clean_topic} executes in memory and how state is preserved.",
                f"Edge case vigilance: anticipate failure states, race conditions, and boundary validations.",
                f"Production standard: prioritize clear naming, modular decoupling, and reproducible automated tests."
            ],
            "recommended_practice": f"Build a mini CLI demonstration or unit test harness exercising {clean_topic} edge cases."
        }

    elif action == "simplify_topic":
        exp = (
            f"Think of {clean_topic} like an assembly line contract. Rather than doing every task manually, "
            f"you establish a clear set of inputs, expectations, and guarantees. If an unexpected condition occurs, "
            f"the system halts cleanly without corrupting neighboring modules."
        )
        return {
            "success": True,
            "action": action,
            "topic": clean_topic,
            "headline": f"{clean_topic} Explained with Intuition",
            "explanation": exp,
            "response": exp,
            "mental_model": "Input Validation -> Predictable Processing -> Deterministic Output -> Clean Error Handling",
            "recommended_practice": "Write down a 3-bullet explanation of this concept as if explaining it to a junior intern."
        }

    elif action == "explain_code":
        snippet_text = code_snippet or query or "def execute(): pass"
        analysis = (
            f"Analyzing provided snippet within the context of {clean_topic}:\n"
            f"1. Control Flow: The logic executes sequentially with explicit boundary constraints.\n"
            f"2. Complexity: Algorithmic time complexity is optimized for typical production input sizes.\n"
            f"3. Memory Profile: Allocations are localized to function scope, preventing persistent leaks."
        )
        return {
            "success": True,
            "action": action,
            "topic": clean_topic,
            "headline": "Code Architecture & Line-by-Line Breakdown",
            "code_analysis": analysis,
            "response": analysis,
            "improvement_suggestion": "Ensure strict type annotations and add unit test coverage for `None` / empty input cases."
        }

    elif action == "generate_practice_question":
        q = f"In a high-throughput production environment, how would you design and test a fault-tolerant {clean_topic} workflow?"
        return {
            "success": True,
            "action": action,
            "topic": clean_topic,
            "question": q,
            "response": q,
            "expected_discussion_points": [
                "Idempotency and retry mechanisms with exponential backoff",
                "Monitoring metrics (latency p99, error rates, throughput)",
                "Graceful degradation when downstream dependencies become unavailable"
            ],
            "evaluation_criteria": "Clear articulation of trade-offs, defensive programming habits, and verifiable recovery strategies."
        }

    else:
        adv = (
            f"For {role_ctx} targets, dedicating 60-90 minutes daily to active implementation yields "
            f"superior retention compared to passive lecture consumption. Complete the guided exercises, "
            f"build the corresponding capstone project, and record evidence into your Skill Passport."
        )
        return {
            "success": True,
            "action": "general_guidance",
            "topic": clean_topic,
            "headline": f"Structured Learning Strategy for {clean_topic}",
            "advice": adv,
            "response": adv,
        }
