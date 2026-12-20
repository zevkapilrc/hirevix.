export type DiscoveryCategory =
  | "Programming Languages"
  | "Artificial Intelligence"
  | "Machine Learning"
  | "Deep Learning"
  | "Generative AI"
  | "Data Science"
  | "Data Analytics"
  | "Web Development"
  | "Frontend Development"
  | "Backend Development"
  | "Full Stack Development"
  | "Mobile Development"
  | "Cloud Computing"
  | "DevOps"
  | "MLOps"
  | "Cybersecurity"
  | "Database Management"
  | "Software Engineering"
  | "UI/UX Design"
  | "Networking"
  | "Digital Marketing"
  | "Business & Management"
  | "Communication"
  | "Career Development"
  | "Mathematics & Statistics";

export const DISCOVERY_CATEGORIES: readonly DiscoveryCategory[] = [
  "Programming Languages",
  "Artificial Intelligence",
  "Machine Learning",
  "Deep Learning",
  "Generative AI",
  "Data Science",
  "Data Analytics",
  "Web Development",
  "Frontend Development",
  "Backend Development",
  "Full Stack Development",
  "Mobile Development",
  "Cloud Computing",
  "DevOps",
  "MLOps",
  "Cybersecurity",
  "Database Management",
  "Software Engineering",
  "UI/UX Design",
  "Networking",
  "Digital Marketing",
  "Business & Management",
  "Communication",
  "Career Development",
  "Mathematics & Statistics",
] as const;

export type SkillDifficulty = "Beginner" | "Intermediate" | "Advanced";

export interface ExternalSkillResource {
  title: string;
  provider: string;
  type: "course" | "documentation" | "tutorial" | "book" | "guide";
  difficulty?: SkillDifficulty;
  url: string;
  access: "Free" | "Free with account" | "Free to audit";
  certificateNote?: string;
  description: string;
}

export interface DiscoverableSkill {
  slug: string;
  name: string;
  category: DiscoveryCategory;
  description: string;
  difficulty: SkillDifficulty;
  estimatedHours?: number;
  addedAt: string; // YYYY-MM-DD
  /** If an interactive Hirevix skill detail page also exists in freeSkillsCatalog */
  internalSlug?: string;
  resources: ExternalSkillResource[];
}

const r = (
  title: string,
  provider: string,
  url: string,
  description: string,
  opts?: Partial<Pick<ExternalSkillResource, "type" | "difficulty" | "access" | "certificateNote">>
): ExternalSkillResource => ({
  title,
  provider,
  url,
  description,
  type: opts?.type || "documentation",
  difficulty: opts?.difficulty,
  access: opts?.access || "Free",
  certificateNote: opts?.certificateNote,
});

export const SKILL_DISCOVERY_CATALOG: DiscoverableSkill[] = [
  // ── 1. PROGRAMMING LANGUAGES ───────────────────────────────────────────
  {
    slug: "python",
    name: "Python",
    category: "Programming Languages",
    description: "Versatile high-level language for backend APIs, automation, data science, and AI engineering.",
    difficulty: "Beginner",
    estimatedHours: 20,
    addedAt: "2026-11-01",
    internalSlug: "python",
    resources: [
      r("The Official Python Tutorial", "Python.org", "https://docs.python.org/3/tutorial/", "Official step-by-step tutorial covering Python syntax, data structures, modules, and errors.", { difficulty: "Beginner" }),
      r("CS50's Introduction to Programming with Python", "Harvard CS50", "https://cs50.harvard.edu/python/2022/", "Free university course covering functions, loops, tests, regex, and OOP.", { type: "course", difficulty: "Beginner", certificateNote: "Free courseware; optional verified certificate is paid." }),
      r("Scientific Computing with Python", "freeCodeCamp", "https://www.freecodecamp.org/learn/scientific-computing-with-python/", "Project-based free Python curriculum with a free verified certification.", { type: "course", difficulty: "Beginner", access: "Free with account", certificateNote: "Free certificate after completing required projects." }),
      r("Kaggle Learn — Python", "Kaggle", "https://www.kaggle.com/learn/python", "Hands-on interactive Python exercises tailored for data workflows.", { type: "course", difficulty: "Beginner", access: "Free with account", certificateNote: "Free Kaggle course certificate upon completion." }),
    ],
  },
  {
    slug: "java",
    name: "Java",
    category: "Programming Languages",
    description: "Strongly typed, object-oriented language powering enterprise backends and Android systems.",
    difficulty: "Beginner",
    estimatedHours: 24,
    addedAt: "2026-11-05",
    internalSlug: "java",
    resources: [
      r("Learn Java (Official Tutorials)", "dev.java / Oracle", "https://dev.java/learn/", "Official modern Java language tutorials covering OOP, records, streams, and concurrency.", { type: "tutorial", difficulty: "Beginner" }),
    ],
  },
  {
    slug: "javascript",
    name: "JavaScript",
    category: "Programming Languages",
    description: "The language of the web for interactive UIs, Node.js servers, and full-stack applications.",
    difficulty: "Beginner",
    estimatedHours: 22,
    addedAt: "2026-11-01",
    internalSlug: "javascript",
    resources: [
      r("MDN JavaScript Guide", "MDN Web Docs", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide", "Authoritative guide covering closures, promises, async/await, and DOM APIs.", { difficulty: "Beginner" }),
      r("The Odin Project — JavaScript Path", "The Odin Project", "https://www.theodinproject.com/paths/full-stack-javascript", "Free project-driven open-source web curriculum.", { type: "course", difficulty: "Beginner" }),
    ],
  },
  {
    slug: "typescript",
    name: "TypeScript",
    category: "Programming Languages",
    description: "Typed superset of JavaScript that prevents runtime bugs and scales large codebases.",
    difficulty: "Intermediate",
    estimatedHours: 14,
    addedAt: "2026-11-02",
    internalSlug: "typescript",
    resources: [
      r("TypeScript Handbook", "Microsoft / TypeScript", "https://www.typescriptlang.org/docs/handbook/intro.html", "Official handbook covering types, generics, narrowing, and utility types.", { difficulty: "Intermediate" }),
    ],
  },
  {
    slug: "c",
    name: "C",
    category: "Programming Languages",
    description: "Foundational systems language for pointers, manual memory management, and OS internals.",
    difficulty: "Intermediate",
    estimatedHours: 20,
    addedAt: "2026-11-06",
    internalSlug: "c",
    resources: [
      r("Beej's Guide to C Programming", "Brian Hall", "https://beej.us/guide/bgc/", "Clear free book teaching C syntax, pointers, structs, and memory safely.", { type: "book", difficulty: "Beginner" }),
      r("C Reference", "cppreference", "https://en.cppreference.com/w/c", "Comprehensive standard C library and language reference.", { difficulty: "Intermediate" }),
    ],
  },
  {
    slug: "cpp",
    name: "C++",
    category: "Programming Languages",
    description: "High-performance language with STL, RAII, and templates for systems and competitive coding.",
    difficulty: "Intermediate",
    estimatedHours: 26,
    addedAt: "2026-11-06",
    internalSlug: "cpp",
    resources: [
      r("Learn C++", "LearnCpp.com", "https://www.learncpp.com/", "Widely praised free tutorial series covering modern C++ from scratch.", { type: "tutorial", difficulty: "Beginner" }),
      r("C++ Reference", "cppreference", "https://en.cppreference.com/w/", "Authoritative C++17/20/23 language and STL reference.", { difficulty: "Intermediate" }),
    ],
  },
  {
    slug: "go",
    name: "Go",
    category: "Programming Languages",
    description: "Simple, fast compiled language designed for cloud infrastructure, CLIs, and microservices.",
    difficulty: "Intermediate",
    estimatedHours: 14,
    addedAt: "2026-11-10",
    resources: [
      r("A Tour of Go", "The Go Authors", "https://go.dev/tour/welcome/1", "Official interactive introduction with runnable Go exercises.", { type: "tutorial", difficulty: "Beginner" }),
    ],
  },
  {
    slug: "rust",
    name: "Rust",
    category: "Programming Languages",
    description: "Memory-safe systems language eliminating data races without a garbage collector.",
    difficulty: "Advanced",
    estimatedHours: 28,
    addedAt: "2026-11-10",
    resources: [
      r("The Rust Programming Language", "The Rust Project", "https://doc.rust-lang.org/book/", "Official free book covering ownership, borrowing, traits, and concurrency.", { type: "book", difficulty: "Intermediate" }),
    ],
  },
  {
    slug: "kotlin",
    name: "Kotlin",
    category: "Programming Languages",
    description: "Modern concise JVM language and Google's preferred language for Android development.",
    difficulty: "Beginner",
    estimatedHours: 14,
    addedAt: "2026-11-12",
    resources: [
      r("Official Kotlin Tour", "JetBrains / Kotlin", "https://kotlinlang.org/docs/kotlin-tour-welcome.html", "Interactive official walkthrough covering null safety, lambdas, and classes.", { type: "tutorial", difficulty: "Beginner" }),
    ],
  },
  {
    slug: "swift",
    name: "Swift",
    category: "Programming Languages",
    description: "Apple's safe, expressive language for building iOS, iPadOS, and macOS applications.",
    difficulty: "Beginner",
    estimatedHours: 16,
    addedAt: "2026-11-12",
    resources: [
      r("The Swift Programming Language", "Swift.org / Apple", "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/", "Official free Swift book covering fundamentals through concurrency.", { type: "book", difficulty: "Beginner" }),
    ],
  },
  {
    slug: "php",
    name: "PHP",
    category: "Programming Languages",
    description: "Server-side scripting language powering web backends, CMS platforms, and Laravel apps.",
    difficulty: "Beginner",
    estimatedHours: 14,
    addedAt: "2026-12-01",
    resources: [
      r("PHP Official Manual — Getting Started", "PHP.net", "https://www.php.net/manual/en/getting-started.php", "Official free PHP language reference and beginner guide.", { difficulty: "Beginner" }),
    ],
  },
  {
    slug: "ruby",
    name: "Ruby",
    category: "Programming Languages",
    description: "Developer-friendly dynamic language known for clean syntax and Ruby on Rails.",
    difficulty: "Beginner",
    estimatedHours: 14,
    addedAt: "2026-12-01",
    resources: [
      r("Ruby in Twenty Minutes", "Ruby-Lang.org", "https://www.ruby-lang.org/en/documentation/quickstart/", "Official quickstart introducing Ruby classes, methods, and blocks.", { type: "tutorial", difficulty: "Beginner" }),
    ],
  },
  {
    slug: "sql",
    name: "SQL",
    category: "Programming Languages",
    description: "Standard language for querying, joining, aggregating, and modeling relational databases.",
    difficulty: "Beginner",
    estimatedHours: 12,
    addedAt: "2026-11-01",
    internalSlug: "sql",
    resources: [
      r("SQLBolt Interactive Lessons", "SQLBolt", "https://sqlbolt.com/", "Interactive browser-based SQL lessons and exercises.", { type: "tutorial", difficulty: "Beginner" }),
      r("Kaggle Learn — Intro to SQL", "Kaggle", "https://www.kaggle.com/learn/intro-to-sql", "Hands-on SQL course with free certificate on BigQuery notebooks.", { type: "course", difficulty: "Beginner", access: "Free with account", certificateNote: "Free Kaggle course certificate upon completion." }),
    ],
  },

  // ── 2. ARTIFICIAL INTELLIGENCE ─────────────────────────────────────────
  {
    slug: "artificial-intelligence",
    name: "Artificial Intelligence",
    category: "Artificial Intelligence",
    description: "Core AI concepts including search, reasoning, knowledge representation, and modern agents.",
    difficulty: "Beginner",
    estimatedHours: 16,
    addedAt: "2026-11-08",
    resources: [
      r("CS50's Introduction to AI with Python", "Harvard CS50", "https://cs50.harvard.edu/ai/2024/", "Free university course covering graph search, optimization, ML, and neural networks.", { type: "course", difficulty: "Intermediate", certificateNote: "Free courseware; optional verified certificate is paid." }),
    ],
  },

  // ── 3. MACHINE LEARNING ────────────────────────────────────────────────
  {
    slug: "machine-learning",
    name: "Machine Learning",
    category: "Machine Learning",
    description: "Build supervised and unsupervised models that learn patterns reliably from real data.",
    difficulty: "Intermediate",
    estimatedHours: 24,
    addedAt: "2026-11-03",
    internalSlug: "machine-learning",
    resources: [
      r("Google Machine Learning Crash Course", "Google Developers", "https://developers.google.com/machine-learning/crash-course", "Interactive ML introduction with Colab exercises and real case studies.", { type: "course", difficulty: "Beginner" }),
      r("Kaggle Intro to Machine Learning", "Kaggle", "https://www.kaggle.com/learn/intro-to-machine-learning", "Build your first ML model with validation and random forests.", { type: "course", difficulty: "Beginner", access: "Free with account", certificateNote: "Free Kaggle course certificate." }),
    ],
  },
  {
    slug: "scikit-learn",
    name: "Scikit-learn",
    category: "Machine Learning",
    description: "Standard Python library for classification, regression, clustering, and ML pipelines.",
    difficulty: "Intermediate",
    estimatedHours: 10,
    addedAt: "2026-11-15",
    resources: [
      r("scikit-learn Getting Started", "scikit-learn", "https://scikit-learn.org/stable/getting_started.html", "Official guide to estimators, pipelines, preprocessing, and cross-validation.", { difficulty: "Intermediate" }),
    ],
  },
  {
    slug: "feature-engineering",
    name: "Feature Engineering",
    category: "Machine Learning",
    description: "Transform raw columns into high-signal features that boost model accuracy and generalization.",
    difficulty: "Intermediate",
    estimatedHours: 6,
    addedAt: "2026-11-15",
    resources: [
      r("Kaggle Feature Engineering", "Kaggle", "https://www.kaggle.com/learn/feature-engineering", "Practical course on mutual information, PCA, clustering, and target encoding.", { type: "course", difficulty: "Intermediate", access: "Free with account", certificateNote: "Free Kaggle course certificate." }),
    ],
  },
  {
    slug: "model-evaluation",
    name: "Model Evaluation",
    category: "Machine Learning",
    description: "Measure precision, recall, ROC-AUC, cross-validation, and prevent data leakage.",
    difficulty: "Intermediate",
    estimatedHours: 6,
    addedAt: "2026-11-15",
    resources: [
      r("Kaggle Intermediate Machine Learning", "Kaggle", "https://www.kaggle.com/learn/intermediate-machine-learning", "Hands-on cross-validation, missing data, pipelines, and leakage avoidance.", { type: "course", difficulty: "Intermediate", access: "Free with account", certificateNote: "Free Kaggle course certificate." }),
    ],
  },
  {
    slug: "xgboost",
    name: "XGBoost",
    category: "Machine Learning",
    description: "Gradient-boosted decision trees framework dominating structured tabular ML workloads.",
    difficulty: "Intermediate",
    estimatedHours: 8,
    addedAt: "2026-11-16",
    resources: [
      r("XGBoost Tutorials & Docs", "XGBoost", "https://xgboost.readthedocs.io/en/stable/tutorials/index.html", "Official documentation and examples for gradient boosting.", { difficulty: "Intermediate" }),
    ],
  },
  {
    slug: "reinforcement-learning",
    name: "Reinforcement Learning",
    category: "Machine Learning",
    description: "Train agents to maximize cumulative reward through trial, error, and policy optimization.",
    difficulty: "Advanced",
    estimatedHours: 18,
    addedAt: "2026-12-05",
    resources: [
      r("Hugging Face Deep RL Course", "Hugging Face", "https://huggingface.co/learn/deep-rl-course/unit0/introduction", "Free hands-on RL course covering Q-learning, PPO, and Gymnasium environments.", { type: "course", difficulty: "Advanced", certificateNote: "Free certificate upon meeting course requirements." }),
    ],
  },

  // ── 4. DEEP LEARNING ───────────────────────────────────────────────────
  {
    slug: "deep-learning",
    name: "Deep Learning",
    category: "Deep Learning",
    description: "Train multi-layer neural networks using backpropagation, regularization, and GPUs.",
    difficulty: "Intermediate",
    estimatedHours: 24,
    addedAt: "2026-11-10",
    resources: [
      r("Practical Deep Learning for Coders", "fast.ai", "https://course.fast.ai/", "World-renowned free top-down deep learning course.", { type: "course", difficulty: "Intermediate" }),
      r("Kaggle Intro to Deep Learning", "Kaggle", "https://www.kaggle.com/learn/intro-to-deep-learning", "Interactive neural networks course using TensorFlow and Keras.", { type: "course", difficulty: "Intermediate", access: "Free with account", certificateNote: "Free Kaggle course certificate." }),
    ],
  },
  {
    slug: "pytorch",
    name: "PyTorch",
    category: "Deep Learning",
    description: "Flexible Python deep learning framework preferred for research, NLP, and vision.",
    difficulty: "Intermediate",
    estimatedHours: 16,
    addedAt: "2026-11-10",
    resources: [
      r("Official PyTorch Tutorials", "PyTorch", "https://pytorch.org/tutorials/", "Official runnable tutorials covering tensors, autograd, and training loops.", { type: "tutorial", difficulty: "Intermediate" }),
    ],
  },
  {
    slug: "tensorflow",
    name: "TensorFlow",
    category: "Deep Learning",
    description: "End-to-end machine learning ecosystem with Keras for training and production serving.",
    difficulty: "Intermediate",
    estimatedHours: 16,
    addedAt: "2026-11-10",
    resources: [
      r("Official TensorFlow Tutorials", "TensorFlow", "https://www.tensorflow.org/tutorials", "Official interactive Colab notebooks covering beginner to advanced models.", { type: "tutorial", difficulty: "Beginner" }),
    ],
  },
  {
    slug: "nlp",
    name: "NLP",
    category: "Deep Learning",
    description: "Process, classify, translate, and summarize human language using neural models.",
    difficulty: "Intermediate",
    estimatedHours: 18,
    addedAt: "2026-11-14",
    resources: [
      r("Hugging Face NLP Course", "Hugging Face", "https://huggingface.co/learn/nlp-course/", "Free practical course covering tokenization, fine-tuning, and Transformers.", { type: "course", difficulty: "Intermediate" }),
    ],
  },
  {
    slug: "computer-vision",
    name: "Computer Vision",
    category: "Deep Learning",
    description: "Image classification, object detection, segmentation, and vision transformers.",
    difficulty: "Intermediate",
    estimatedHours: 18,
    addedAt: "2026-11-14",
    resources: [
      r("Hugging Face Computer Vision Course", "Hugging Face", "https://huggingface.co/learn/computer-vision-course/unit0/welcome/welcome", "Free community-authored course covering CNNs, ViTs, and multimodal vision.", { type: "course", difficulty: "Intermediate" }),
    ],
  },
  {
    slug: "transformers",
    name: "Transformers",
    category: "Deep Learning",
    description: "Self-attention architecture powering modern LLMs, encoders, and multimodal systems.",
    difficulty: "Advanced",
    estimatedHours: 14,
    addedAt: "2026-12-05",
    resources: [
      r("Hugging Face LLM & Transformers Course", "Hugging Face", "https://huggingface.co/learn/llm-course/chapter1/1", "Official free guide to how transformer models work and how to fine-tune them.", { type: "course", difficulty: "Intermediate" }),
    ],
  },

  // ── 5. GENERATIVE AI ───────────────────────────────────────────────────
  {
    slug: "generative-ai",
    name: "Generative AI",
    category: "Generative AI",
    description: "Fundamentals of foundation models, diffusion, multimodal generation, and safe deployment.",
    difficulty: "Beginner",
    estimatedHours: 8,
    addedAt: "2026-11-09",
    resources: [
      r("Introduction to Generative AI", "Google Cloud Skills Boost", "https://www.cloudskillsboost.google/course_templates/536", "Free introductory micro-course with digital completion badge.", { type: "course", difficulty: "Beginner", access: "Free with account", certificateNote: "Free digital badge on completion." }),
    ],
  },
  {
    slug: "llms",
    name: "LLMs",
    category: "Generative AI",
    description: "Build, evaluate, and fine-tune large language model applications reliably.",
    difficulty: "Intermediate",
    estimatedHours: 14,
    addedAt: "2026-11-18",
    resources: [
      r("Hugging Face LLM Course", "Hugging Face", "https://huggingface.co/learn/llm-course/chapter1/1", "Comprehensive free hands-on curriculum for modern LLMs.", { type: "course", difficulty: "Intermediate" }),
    ],
  },
  {
    slug: "prompt-engineering",
    name: "Prompt Engineering",
    category: "Generative AI",
    description: "Craft structured, grounded, testable prompts with schemas and evaluation rubrics.",
    difficulty: "Beginner",
    estimatedHours: 6,
    addedAt: "2026-11-04",
    internalSlug: "prompt-engineering",
    resources: [
      r("OpenAI Prompt Engineering Guide", "OpenAI", "https://platform.openai.com/docs/guides/prompt-engineering", "Official strategies for reliable, verifiable LLM outputs.", { type: "guide", difficulty: "Beginner" }),
      r("Anthropic Prompt Engineering Overview", "Anthropic", "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview", "Practical documentation covering XML structuring, few-shot examples, and evals.", { type: "guide", difficulty: "Beginner" }),
    ],
  },
  {
    slug: "ai-agents",
    name: "AI Agents",
    category: "Generative AI",
    description: "Design tool-calling, multi-step autonomous workflows with strict guardrails and evals.",
    difficulty: "Intermediate",
    estimatedHours: 12,
    addedAt: "2026-12-08",
    resources: [
      r("Hugging Face AI Agents Course", "Hugging Face", "https://huggingface.co/learn/agents-course/unit0/introduction", "Free hands-on course covering tool calling, reasoning loops, and agent evaluation.", { type: "course", difficulty: "Intermediate", certificateNote: "Free certificate available upon completing requirements." }),
    ],
  },
  {
    slug: "rag",
    name: "RAG (Retrieval-Augmented Generation)",
    category: "Generative AI",
    description: "Ground LLM responses in verified documents using embeddings, vector search, and citations.",
    difficulty: "Intermediate",
    estimatedHours: 10,
    addedAt: "2026-11-22",
    resources: [
      r("LangChain RAG Tutorial", "LangChain", "https://python.langchain.com/docs/tutorials/rag/", "Step-by-step official tutorial for document indexing, retrieval, and generation.", { type: "tutorial", difficulty: "Intermediate" }),
    ],
  },

  // ── 6. DATA SCIENCE ────────────────────────────────────────────────────
  {
    slug: "data-science",
    name: "Data Science",
    category: "Data Science",
    description: "Turn messy datasets into validated insights, predictive models, and clear recommendations.",
    difficulty: "Beginner",
    estimatedHours: 22,
    addedAt: "2026-11-05",
    resources: [
      r("freeCodeCamp Data Analysis with Python", "freeCodeCamp", "https://www.freecodecamp.org/learn/data-analysis-with-python/", "Project-based curriculum covering NumPy, Pandas, Matplotlib, and Seaborn.", { type: "course", difficulty: "Intermediate", access: "Free with account", certificateNote: "Free verified certification." }),
    ],
  },
  {
    slug: "numpy",
    name: "NumPy",
    category: "Data Science",
    description: "Fast vectorized N-dimensional arrays and numerical computation in Python.",
    difficulty: "Beginner",
    estimatedHours: 6,
    addedAt: "2026-11-11",
    resources: [
      r("NumPy Absolute Basics", "NumPy", "https://numpy.org/doc/stable/user/absolute_beginners.html", "Official quickstart guide to arrays, broadcasting, and indexing.", { difficulty: "Beginner" }),
    ],
  },
  {
    slug: "pandas",
    name: "Pandas",
    category: "Data Science",
    description: "Load, clean, group, join, and analyze tabular datasets with DataFrames.",
    difficulty: "Beginner",
    estimatedHours: 8,
    addedAt: "2026-11-11",
    resources: [
      r("Kaggle Learn — Pandas", "Kaggle", "https://www.kaggle.com/learn/pandas", "Interactive Pandas exercises covering grouping, indexing, and cleaning.", { type: "course", difficulty: "Beginner", access: "Free with account", certificateNote: "Free Kaggle course certificate." }),
    ],
  },
  {
    slug: "matplotlib",
    name: "Matplotlib",
    category: "Data Science",
    description: "Customizable publication-grade charts, subplots, and figures in Python.",
    difficulty: "Beginner",
    estimatedHours: 5,
    addedAt: "2026-11-18",
    resources: [
      r("Matplotlib Official Tutorials", "Matplotlib", "https://matplotlib.org/stable/tutorials/index.html", "Official beginner-to-intermediate visualization tutorials.", { type: "tutorial", difficulty: "Beginner" }),
    ],
  },
  {
    slug: "seaborn",
    name: "Seaborn",
    category: "Data Science",
    description: "High-level statistical visualization library built on top of Matplotlib.",
    difficulty: "Beginner",
    estimatedHours: 4,
    addedAt: "2026-11-18",
    resources: [
      r("Seaborn Introduction & Tutorials", "Seaborn", "https://seaborn.pydata.org/tutorial/introduction.html", "Official guide to distributions, heatmaps, and categorical plots.", { type: "tutorial", difficulty: "Beginner" }),
    ],
  },
  {
    slug: "apache-spark",
    name: "Apache Spark",
    category: "Data Science",
    description: "Distributed compute engine for large-scale batch and streaming data pipelines.",
    difficulty: "Advanced",
    estimatedHours: 16,
    addedAt: "2026-12-08",
    resources: [
      r("Apache Spark Official Quick Start", "Apache Spark", "https://spark.apache.org/docs/latest/quick-start.html", "Official interactive quickstart with PySpark and Scala examples.", { difficulty: "Intermediate" }),
    ],
  },
  {
    slug: "data-engineering-etl",
    name: "Data Engineering & ETL",
    category: "Data Science",
    description: "Design reliable extract-transform-load pipelines, schemas, and data quality checks.",
    difficulty: "Intermediate",
    estimatedHours: 16,
    addedAt: "2026-12-09",
    resources: [
      r("dbt Learn — Analytics Engineering Docs", "dbt Labs", "https://docs.getdbt.com/docs/introduction", "Official guide to modern SQL transformation, testing, and lineage.", { difficulty: "Intermediate" }),
    ],
  },

  // ── 7. DATA ANALYTICS ──────────────────────────────────────────────────
  {
    slug: "data-analytics",
    name: "Data Analytics",
    category: "Data Analytics",
    description: "Answer real business questions through SQL, exploration, KPIs, and storytelling.",
    difficulty: "Beginner",
    estimatedHours: 14,
    addedAt: "2026-11-12",
    resources: [
      r("Kaggle Data Visualization", "Kaggle", "https://www.kaggle.com/learn/data-visualization", "Hands-on chart selection and visual storytelling with real datasets.", { type: "course", difficulty: "Beginner", access: "Free with account", certificateNote: "Free Kaggle course certificate." }),
    ],
  },
  {
    slug: "power-bi",
    name: "Power BI",
    category: "Data Analytics",
    description: "Build interactive executive dashboards, DAX measures, and connected BI reports.",
    difficulty: "Beginner",
    estimatedHours: 12,
    addedAt: "2026-11-14",
    resources: [
      r("Prepare & Visualize Data with Power BI", "Microsoft Learn", "https://learn.microsoft.com/training/paths/prepare-visualize-data-power-bi/", "Free official Microsoft learning path with hands-on modules.", { type: "course", difficulty: "Beginner", access: "Free with account" }),
    ],
  },
  {
    slug: "tableau",
    name: "Tableau",
    category: "Data Analytics",
    description: "Visual analytics platform for exploring trends and sharing interactive dashboards.",
    difficulty: "Beginner",
    estimatedHours: 10,
    addedAt: "2026-11-14",
    resources: [
      r("Tableau Free Training Videos", "Tableau", "https://www.tableau.com/learn/get-started", "Official free getting-started training resources and sample workbooks.", { type: "tutorial", difficulty: "Beginner" }),
    ],
  },

  // ── 8. WEB DEVELOPMENT ─────────────────────────────────────────────────
  {
    slug: "html-css",
    name: "HTML & CSS",
    category: "Web Development",
    description: "Build semantic, accessible, mobile-first web layouts with Flexbox and CSS Grid.",
    difficulty: "Beginner",
    estimatedHours: 12,
    addedAt: "2026-11-01",
    internalSlug: "html-css",
    resources: [
      r("freeCodeCamp Responsive Web Design", "freeCodeCamp", "https://www.freecodecamp.org/learn/2022/responsive-web-design/", "Hands-on HTML5 and CSS curriculum with free verified certification.", { type: "course", difficulty: "Beginner", access: "Free with account", certificateNote: "Free certificate after 5 projects." }),
      r("MDN Learn Web Development", "MDN Web Docs", "https://developer.mozilla.org/en-US/docs/Learn_web_development", "Authoritative Mozilla web standards learning pathway.", { difficulty: "Beginner" }),
    ],
  },

  // ── 9. FRONTEND DEVELOPMENT ────────────────────────────────────────────
  {
    slug: "react",
    name: "React",
    category: "Frontend Development",
    description: "Component-based UI library for declarative state management and interactive web apps.",
    difficulty: "Intermediate",
    estimatedHours: 16,
    addedAt: "2026-11-02",
    internalSlug: "react",
    resources: [
      r("Official React Learn Docs", "React.dev", "https://react.dev/learn", "Interactive official documentation teaching hooks, state, and effects.", { difficulty: "Beginner" }),
    ],
  },
  {
    slug: "nextjs",
    name: "Next.js",
    category: "Frontend Development",
    description: "React framework for App Router SSR, static generation, API routes, and fast SEO.",
    difficulty: "Intermediate",
    estimatedHours: 12,
    addedAt: "2026-11-02",
    internalSlug: "nextjs",
    resources: [
      r("Official Next.js Learn Course", "Vercel", "https://nextjs.org/learn", "Free project-based interactive course building a full-stack Next.js app.", { type: "course", difficulty: "Intermediate" }),
    ],
  },
  {
    slug: "angular",
    name: "Angular",
    category: "Frontend Development",
    description: "Opinionated TypeScript framework for scalable enterprise single-page applications.",
    difficulty: "Intermediate",
    estimatedHours: 18,
    addedAt: "2026-12-06",
    resources: [
      r("Official Angular Tutorials", "Angular.dev", "https://angular.dev/tutorials", "Interactive in-browser official Angular tutorials and signals guide.", { type: "tutorial", difficulty: "Intermediate" }),
    ],
  },
  {
    slug: "vuejs",
    name: "Vue.js",
    category: "Frontend Development",
    description: "Progressive, approachable JavaScript framework with reactive components.",
    difficulty: "Beginner",
    estimatedHours: 12,
    addedAt: "2026-12-06",
    resources: [
      r("Official Vue.js Tutorial", "Vue.js", "https://vuejs.org/tutorial/", "Hands-on interactive official guide covering reactivity and composition API.", { type: "tutorial", difficulty: "Beginner" }),
    ],
  },

  // ── 10. BACKEND DEVELOPMENT ────────────────────────────────────────────
  {
    slug: "nodejs",
    name: "Node.js",
    category: "Backend Development",
    description: "Event-driven JavaScript runtime for fast APIs, CLIs, and real-time services.",
    difficulty: "Intermediate",
    estimatedHours: 14,
    addedAt: "2026-11-03",
    internalSlug: "nodejs",
    resources: [
      r("Official Node.js Learn Guide", "OpenJS Foundation", "https://nodejs.org/en/learn/getting-started/introduction-to-nodejs", "Official introduction covering async I/O, event loop, and modules.", { difficulty: "Beginner" }),
    ],
  },
  {
    slug: "express",
    name: "Express.js",
    category: "Backend Development",
    description: "Minimalist web framework for routing, middleware, and REST APIs on Node.js.",
    difficulty: "Beginner",
    estimatedHours: 8,
    addedAt: "2026-11-16",
    resources: [
      r("Express.js Getting Started", "Express.js", "https://expressjs.com/en/starter/installing/", "Official setup, routing, and middleware documentation.", { difficulty: "Beginner" }),
    ],
  },
  {
    slug: "fastapi",
    name: "FastAPI",
    category: "Backend Development",
    description: "High-speed Python API framework with type hints, Pydantic validation, and OpenAPI.",
    difficulty: "Intermediate",
    estimatedHours: 10,
    addedAt: "2026-11-03",
    internalSlug: "fastapi",
    resources: [
      r("FastAPI Official Tutorial", "FastAPI", "https://fastapi.tiangolo.com/tutorial/", "Clear, runnable official user guide covering REST, auth, and deployment.", { difficulty: "Intermediate" }),
    ],
  },
  {
    slug: "django",
    name: "Django",
    category: "Backend Development",
    description: "Batteries-included Python framework with ORM, auth, migrations, and admin built in.",
    difficulty: "Intermediate",
    estimatedHours: 16,
    addedAt: "2026-11-16",
    resources: [
      r("Django Official Tutorial", "Django Project", "https://docs.djangoproject.com/en/stable/intro/tutorial01/", "Step-by-step official tutorial building a database-backed web app.", { type: "tutorial", difficulty: "Beginner" }),
    ],
  },
  {
    slug: "flask",
    name: "Flask",
    category: "Backend Development",
    description: "Lightweight Python micro-framework ideal for focused APIs and prototypes.",
    difficulty: "Beginner",
    estimatedHours: 8,
    addedAt: "2026-12-06",
    resources: [
      r("Flask Official Quickstart", "Pallets / Flask", "https://flask.palletsprojects.com/en/stable/quickstart/", "Official guide covering routing, templates, requests, and errors.", { difficulty: "Beginner" }),
    ],
  },
  {
    slug: "rest-apis",
    name: "REST APIs",
    category: "Backend Development",
    description: "Design clean HTTP resources, status codes, pagination, versioning, and auth.",
    difficulty: "Beginner",
    estimatedHours: 8,
    addedAt: "2026-11-20",
    resources: [
      r("MDN Overview of HTTP", "MDN Web Docs", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview", "Authoritative guide to HTTP verbs, headers, CORS, caching, and status codes.", { difficulty: "Beginner" }),
    ],
  },
  {
    slug: "graphql",
    name: "GraphQL",
    category: "Backend Development",
    description: "Typed API query language letting clients request the exact fields they need.",
    difficulty: "Intermediate",
    estimatedHours: 8,
    addedAt: "2026-12-06",
    resources: [
      r("Official GraphQL Learn Guide", "GraphQL Foundation", "https://graphql.org/learn/", "Official introduction to schemas, resolvers, queries, and mutations.", { difficulty: "Intermediate" }),
    ],
  },
  {
    slug: "websockets",
    name: "WebSockets",
    category: "Backend Development",
    description: "Bi-directional persistent connections for live chat, notifications, and streaming UIs.",
    difficulty: "Intermediate",
    estimatedHours: 6,
    addedAt: "2026-12-06",
    resources: [
      r("MDN WebSockets API Guide", "MDN Web Docs", "https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API", "Official documentation and examples for browser WebSocket connections.", { difficulty: "Intermediate" }),
    ],
  },

  // ── 11. FULL STACK DEVELOPMENT ─────────────────────────────────────────
  {
    slug: "full-stack",
    name: "Full Stack Development",
    category: "Full Stack Development",
    description: "Connect frontend UIs, backend APIs, auth, databases, and deployments end to end.",
    difficulty: "Intermediate",
    estimatedHours: 40,
    addedAt: "2026-11-04",
    resources: [
      r("Full Stack Open", "University of Helsinki", "https://fullstackopen.com/en/", "Free university-level deep dive into React, Node.js, GraphQL, and TypeScript.", { type: "course", difficulty: "Intermediate" }),
    ],
  },

  // ── 12. MOBILE DEVELOPMENT ─────────────────────────────────────────────
  {
    slug: "android",
    name: "Android Development",
    category: "Mobile Development",
    description: "Build native Android apps using Kotlin, Jetpack Compose, and Material 3.",
    difficulty: "Beginner",
    estimatedHours: 24,
    addedAt: "2026-11-15",
    resources: [
      r("Android Basics with Compose", "Google Developers", "https://developer.android.com/courses/android-basics-compose/course", "Official free Google Android course with hands-on codelabs.", { type: "course", difficulty: "Beginner" }),
    ],
  },
  {
    slug: "flutter",
    name: "Flutter",
    category: "Mobile Development",
    description: "Cross-platform UI toolkit building iOS, Android, and web apps from one Dart codebase.",
    difficulty: "Intermediate",
    estimatedHours: 16,
    addedAt: "2026-11-05",
    internalSlug: "flutter",
    resources: [
      r("Flutter Official First App Codelab", "Google / Flutter", "https://docs.flutter.dev/get-started/codelab", "Official guided hands-on codelab introducing widgets and state.", { type: "tutorial", difficulty: "Beginner" }),
    ],
  },
  {
    slug: "react-native",
    name: "React Native",
    category: "Mobile Development",
    description: "Build native iOS and Android apps using React components and TypeScript.",
    difficulty: "Intermediate",
    estimatedHours: 16,
    addedAt: "2026-11-15",
    resources: [
      r("React Native Official Tutorial", "Meta / React Native", "https://reactnative.dev/docs/tutorial", "Official guide covering native components, navigation, and styling.", { type: "tutorial", difficulty: "Intermediate" }),
    ],
  },

  // ── 13. CLOUD COMPUTING ────────────────────────────────────────────────
  {
    slug: "aws",
    name: "AWS",
    category: "Cloud Computing",
    description: "Core cloud services including IAM, S3, EC2, RDS, Lambda, and CloudWatch.",
    difficulty: "Beginner",
    estimatedHours: 18,
    addedAt: "2026-11-06",
    internalSlug: "aws",
    resources: [
      r("AWS Cloud Practitioner Essentials", "AWS Skill Builder", "https://aws.amazon.com/training/learn-about/cloud-practitioner/", "Free foundational training for AWS cloud concepts and security.", { type: "course", difficulty: "Beginner", access: "Free with account" }),
      r("AWS Digital Training Catalog", "AWS", "https://aws.amazon.com/training/digital/", "Free self-paced digital courses across cloud services.", { type: "course", difficulty: "Beginner", access: "Free with account" }),
    ],
  },
  {
    slug: "azure",
    name: "Microsoft Azure",
    category: "Cloud Computing",
    description: "Cloud compute, app services, serverless functions, and identity on Azure.",
    difficulty: "Beginner",
    estimatedHours: 16,
    addedAt: "2026-11-14",
    resources: [
      r("Microsoft Learn — Azure Training", "Microsoft Learn", "https://learn.microsoft.com/learn/azure", "Free official learning paths, sandboxes, and architecture guides.", { type: "course", difficulty: "Beginner" }),
    ],
  },
  {
    slug: "google-cloud",
    name: "Google Cloud",
    category: "Cloud Computing",
    description: "Run scalable apps, data warehouses, and AI workloads on GCP.",
    difficulty: "Beginner",
    estimatedHours: 16,
    addedAt: "2026-11-14",
    resources: [
      r("Google Cloud — Get Started", "Google Cloud", "https://docs.cloud.google.com/docs/get-started", "Official getting-started guides across compute, storage, and IAM.", { difficulty: "Beginner" }),
    ],
  },
  {
    slug: "serverless",
    name: "Serverless Computing",
    category: "Cloud Computing",
    description: "Deploy event-driven functions and APIs that scale automatically with zero server ops.",
    difficulty: "Intermediate",
    estimatedHours: 8,
    addedAt: "2026-12-09",
    resources: [
      r("AWS Lambda Developer Guide", "Amazon Web Services", "https://docs.aws.amazon.com/lambda/latest/dg/welcome.html", "Official guide to event-driven serverless functions and IAM security.", { difficulty: "Intermediate" }),
      r("Azure Functions Overview", "Microsoft Learn", "https://learn.microsoft.com/en-us/azure/azure-functions/functions-overview", "Official serverless triggers, bindings, and scaling guide.", { difficulty: "Intermediate" }),
    ],
  },

  // ── 14. DEVOPS ─────────────────────────────────────────────────────────
  {
    slug: "linux",
    name: "Linux",
    category: "DevOps",
    description: "Command line, permissions, processes, logs, and SSH administration for servers.",
    difficulty: "Beginner",
    estimatedHours: 14,
    addedAt: "2026-11-04",
    internalSlug: "linux",
    resources: [
      r("Introduction to Linux (LFS101)", "The Linux Foundation", "https://training.linuxfoundation.org/training/introduction-to-linux/", "Free foundational Linux course; optional certificate is paid on edX.", { type: "course", difficulty: "Beginner", access: "Free to audit", certificateNote: "Free audit; verified certificate is optional and paid." }),
      r("Linux Journey", "Linux Journey", "https://linuxjourney.com/", "Bite-sized interactive free lessons for Linux CLI mastery.", { type: "tutorial", difficulty: "Beginner" }),
    ],
  },
  {
    slug: "git-github",
    name: "Git & GitHub",
    category: "DevOps",
    description: "Version control, branching, pull requests, code reviews, and conflict resolution.",
    difficulty: "Beginner",
    estimatedHours: 8,
    addedAt: "2026-11-02",
    internalSlug: "git-github",
    resources: [
      r("GitHub Skills — Introduction to GitHub", "GitHub", "https://github.com/skills/introduction-to-github", "Official interactive repository course on branching and PRs.", { type: "course", difficulty: "Beginner", access: "Free with account" }),
      r("Pro Git Book (Free Official Edition)", "Git-SCM", "https://git-scm.com/book/en/v2", "Complete free reference book covering every Git workflow.", { type: "book", difficulty: "Beginner" }),
    ],
  },
  {
    slug: "docker",
    name: "Docker",
    category: "DevOps",
    description: "Package apps and dependencies into reproducible, portable containers.",
    difficulty: "Intermediate",
    estimatedHours: 10,
    addedAt: "2026-11-04",
    internalSlug: "docker",
    resources: [
      r("Docker Official Get Started", "Docker", "https://docs.docker.com/get-started/", "Official tutorial covering images, containers, volumes, and Compose.", { type: "tutorial", difficulty: "Beginner" }),
    ],
  },
  {
    slug: "kubernetes",
    name: "Kubernetes",
    category: "DevOps",
    description: "Orchestrate containerized workloads with Deployments, Services, probes, and scaling.",
    difficulty: "Advanced",
    estimatedHours: 18,
    addedAt: "2026-11-07",
    internalSlug: "kubernetes",
    resources: [
      r("Kubernetes Official Basics Tutorial", "Kubernetes", "https://kubernetes.io/docs/tutorials/kubernetes-basics/", "Official interactive walkthrough of clusters, Pods, and rollouts.", { type: "tutorial", difficulty: "Intermediate" }),
      r("Introduction to Kubernetes (LFS158)", "Linux Foundation / CNCF", "https://training.linuxfoundation.org/training/introduction-to-kubernetes/", "Free introductory course; verified certificate is optional and paid.", { type: "course", difficulty: "Intermediate", access: "Free to audit", certificateNote: "Free audit; verified certificate is paid." }),
    ],
  },
  {
    slug: "github-actions-cicd",
    name: "CI/CD & GitHub Actions",
    category: "DevOps",
    description: "Automate testing, linting, security scans, and deployments on every pull request.",
    difficulty: "Intermediate",
    estimatedHours: 8,
    addedAt: "2026-11-18",
    resources: [
      r("GitHub Actions Official Docs", "GitHub", "https://docs.github.com/en/actions/get-started/understand-github-actions", "Official guide to workflows, jobs, runners, and secrets.", { difficulty: "Intermediate" }),
    ],
  },
  {
    slug: "jenkins",
    name: "Jenkins",
    category: "DevOps",
    description: "Open-source automation server for building and delivering enterprise CI/CD pipelines.",
    difficulty: "Intermediate",
    estimatedHours: 10,
    addedAt: "2026-11-19",
    resources: [
      r("Jenkins Official Tutorials", "Jenkins", "https://www.jenkins.io/doc/tutorials/", "Official guides for declarative pipelines and Docker builds.", { type: "tutorial", difficulty: "Intermediate" }),
    ],
  },
  {
    slug: "terraform",
    name: "Terraform",
    category: "DevOps",
    description: "Infrastructure as Code (IaC) to provision cloud environments repeatably and safely.",
    difficulty: "Intermediate",
    estimatedHours: 12,
    addedAt: "2026-11-19",
    resources: [
      r("HashiCorp Terraform Tutorials", "HashiCorp", "https://developer.hashicorp.com/terraform/tutorials", "Official free hands-on tutorials for state, modules, and providers.", { type: "tutorial", difficulty: "Intermediate" }),
    ],
  },
  {
    slug: "ansible",
    name: "Ansible",
    category: "DevOps",
    description: "Agentless configuration management and server automation with YAML playbooks.",
    difficulty: "Intermediate",
    estimatedHours: 10,
    addedAt: "2026-12-09",
    resources: [
      r("Ansible Official Getting Started", "Red Hat / Ansible", "https://docs.ansible.com/ansible/latest/getting_started/index.html", "Official documentation for inventories, playbooks, and modules.", { difficulty: "Intermediate" }),
    ],
  },

  // ── 15. MLOPS ──────────────────────────────────────────────────────────
  {
    slug: "mlflow",
    name: "MLflow",
    category: "MLOps",
    description: "Track ML experiments, model artifacts, metrics, and production registries.",
    difficulty: "Intermediate",
    estimatedHours: 8,
    addedAt: "2026-11-20",
    resources: [
      r("MLflow Getting Started Guide", "MLflow", "https://mlflow.org/docs/latest/getting-started/", "Official quickstarts for tracking experiments, models, and LLMs.", { type: "tutorial", difficulty: "Intermediate" }),
    ],
  },
  {
    slug: "monitoring-observability",
    name: "Monitoring & Observability",
    category: "MLOps",
    description: "Collect metrics, structured logs, traces, and alerts for reliable production apps.",
    difficulty: "Intermediate",
    estimatedHours: 8,
    addedAt: "2026-12-09",
    resources: [
      r("Prometheus Official Getting Started", "Prometheus / CNCF", "https://prometheus.io/docs/prometheus/latest/getting_started/", "Official guide to time-series monitoring and alerting.", { difficulty: "Intermediate" }),
    ],
  },

  // ── 16. CYBERSECURITY ──────────────────────────────────────────────────
  {
    slug: "cybersecurity-fundamentals",
    name: "Cybersecurity Fundamentals",
    category: "Cybersecurity",
    description: "Understand threats, defense-in-depth, least privilege, and incident fundamentals.",
    difficulty: "Beginner",
    estimatedHours: 10,
    addedAt: "2026-11-12",
    resources: [
      r("Introduction to Cybersecurity", "Cisco Networking Academy", "https://www.netacad.com/courses/introduction-to-cybersecurity", "Free introductory course with completion badge.", { type: "course", difficulty: "Beginner", access: "Free with account", certificateNote: "Free Cisco digital badge upon completion." }),
    ],
  },
  {
    slug: "owasp-security",
    name: "Web Security & OWASP",
    category: "Cybersecurity",
    description: "Prevent injection, broken access control, XSS, CSRF, and SSRF in web apps.",
    difficulty: "Intermediate",
    estimatedHours: 12,
    addedAt: "2026-11-04",
    internalSlug: "owasp-security",
    resources: [
      r("OWASP Top 10", "OWASP Foundation", "https://owasp.org/www-project-top-ten/", "Standard open-source reference for critical web security risks.", { difficulty: "Beginner" }),
      r("PortSwigger Web Security Academy", "PortSwigger", "https://portswigger.net/web-security", "Free hands-on security labs covering real vulnerability classes.", { type: "course", difficulty: "Intermediate", access: "Free with account" }),
    ],
  },
  {
    slug: "ethical-hacking-basics",
    name: "Ethical Hacking Fundamentals",
    category: "Cybersecurity",
    description: "Practice authorized reconnaissance, Linux wargames, and defensive thinking safely.",
    difficulty: "Intermediate",
    estimatedHours: 14,
    addedAt: "2026-11-22",
    resources: [
      r("OverTheWire Bandit Wargame", "OverTheWire", "https://overthewire.org/wargames/bandit/", "Free progressive SSH security challenges for beginners.", { type: "tutorial", difficulty: "Beginner" }),
    ],
  },

  // ── 17. DATABASE MANAGEMENT ────────────────────────────────────────────
  {
    slug: "postgresql",
    name: "PostgreSQL",
    category: "Database Management",
    description: "Production relational database with strong constraints, JSONB, indexing, and RLS.",
    difficulty: "Intermediate",
    estimatedHours: 12,
    addedAt: "2026-11-06",
    internalSlug: "postgresql",
    resources: [
      r("PostgreSQL Official Tutorial", "PostgreSQL", "https://www.postgresql.org/docs/current/tutorial.html", "Official SQL tutorial covering schemas, joins, views, and transactions.", { difficulty: "Beginner" }),
    ],
  },
  {
    slug: "mysql",
    name: "MySQL",
    category: "Database Management",
    description: "Widely deployed open-source relational database for web applications.",
    difficulty: "Beginner",
    estimatedHours: 10,
    addedAt: "2026-11-18",
    resources: [
      r("MySQL Official Tutorial", "Oracle / MySQL", "https://dev.mysql.com/doc/refman/en/tutorial.html", "Official step-by-step guide to creating and querying MySQL tables.", { difficulty: "Beginner" }),
    ],
  },
  {
    slug: "mongodb",
    name: "MongoDB",
    category: "Database Management",
    description: "Flexible document database supporting aggregation pipelines and TTL indexes.",
    difficulty: "Intermediate",
    estimatedHours: 10,
    addedAt: "2026-11-06",
    internalSlug: "mongodb",
    resources: [
      r("MongoDB University Free Catalog", "MongoDB", "https://learn.mongodb.com/catalog?labels=%5B%22Free%2FPaid%22%5D&values=%5B%22Free%22%5D", "Official free courses on document modeling, CRUD, and aggregation.", { type: "course", difficulty: "Beginner", access: "Free with account" }),
    ],
  },
  {
    slug: "redis",
    name: "Redis",
    category: "Database Management",
    description: "In-memory data store for caching, rate limiting, sessions, and real-time leaderboards.",
    difficulty: "Intermediate",
    estimatedHours: 6,
    addedAt: "2026-11-06",
    internalSlug: "redis",
    resources: [
      r("Redis University — Get Started", "Redis", "https://redis.io/tutorials/university/", "Official free hands-on Redis courses and data-structure tutorials.", { type: "course", difficulty: "Beginner", access: "Free with account" }),
    ],
  },
  {
    slug: "sql-optimization",
    name: "Database Optimization & Indexing",
    category: "Database Management",
    description: "Master B-Tree indexes, composite keys, and query execution plans.",
    difficulty: "Intermediate",
    estimatedHours: 8,
    addedAt: "2026-11-22",
    resources: [
      r("Use The Index, Luke", "Markus Winand", "https://use-the-index-luke.com/", "Renowned free guide to SQL indexing and query performance.", { type: "book", difficulty: "Intermediate" }),
    ],
  },

  // ── 18. SOFTWARE ENGINEERING ───────────────────────────────────────────
  {
    slug: "dsa",
    name: "DSA & Algorithms",
    category: "Software Engineering",
    description: "Arrays, trees, graphs, dynamic programming, and complexity analysis for interviews.",
    difficulty: "Intermediate",
    estimatedHours: 40,
    addedAt: "2026-11-01",
    internalSlug: "dsa",
    resources: [
      r("MIT 6.006 — Introduction to Algorithms", "MIT OpenCourseWare", "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/", "Full free MIT lectures, notes, and problem sets.", { type: "course", difficulty: "Intermediate" }),
      r("NeetCode Roadmap", "NeetCode", "https://neetcode.io/roadmap", "Structured free practice roadmap organized by algorithmic pattern.", { type: "guide", difficulty: "Intermediate" }),
    ],
  },
  {
    slug: "system-design",
    name: "System Design",
    category: "Software Engineering",
    description: "Architect scalable systems with caching, queues, load balancers, and fault tolerance.",
    difficulty: "Advanced",
    estimatedHours: 20,
    addedAt: "2026-11-03",
    internalSlug: "system-design",
    resources: [
      r("System Design Primer", "GitHub / Donne Martin", "https://github.com/donnemartin/system-design-primer", "Open-source guide to large-scale distributed system design.", { type: "book", difficulty: "Intermediate" }),
    ],
  },
  {
    slug: "design-patterns",
    name: "Design Patterns",
    category: "Software Engineering",
    description: "Reusable creational, structural, and behavioral patterns for maintainable software.",
    difficulty: "Intermediate",
    estimatedHours: 10,
    addedAt: "2026-11-24",
    resources: [
      r("Refactoring.Guru Design Patterns", "Refactoring.Guru", "https://refactoring.guru/design-patterns", "Clear visual explanations of all 22 classic design patterns.", { type: "guide", difficulty: "Intermediate" }),
    ],
  },
  {
    slug: "clean-code",
    name: "Clean Code & Code Review",
    category: "Software Engineering",
    description: "Write readable, testable code and run constructive engineering code reviews.",
    difficulty: "Intermediate",
    estimatedHours: 6,
    addedAt: "2026-11-24",
    resources: [
      r("Google Engineering Practices", "Google", "https://google.github.io/eng-practices/", "Official public guide to high-signal code reviews and clean CLs.", { type: "guide", difficulty: "Intermediate" }),
    ],
  },

  // ── 19. UI/UX DESIGN ───────────────────────────────────────────────────
  {
    slug: "ui-ux",
    name: "UI/UX & Design Systems",
    category: "UI/UX Design",
    description: "Design clear, accessible interfaces with strong typography, tokens, and grid rhythm.",
    difficulty: "Beginner",
    estimatedHours: 12,
    addedAt: "2026-11-05",
    internalSlug: "ui-ux",
    resources: [
      r("Material Design 3", "Google Design", "https://m3.material.io/", "Official design system guidelines for tokens, color, type, and layout.", { type: "guide", difficulty: "Beginner" }),
      r("Nielsen Norman Group Articles", "NN/g", "https://www.nngroup.com/articles/", "Evidence-based free UX research articles and usability heuristics.", { type: "guide", difficulty: "Beginner" }),
    ],
  },
  {
    slug: "figma",
    name: "Figma",
    category: "UI/UX Design",
    description: "Wireframing, Auto Layout, reusable components, variables, and developer handoff.",
    difficulty: "Beginner",
    estimatedHours: 8,
    addedAt: "2026-11-08",
    internalSlug: "figma",
    resources: [
      r("Introduction to Design Systems", "Figma Learn", "https://help.figma.com/hc/en-us/sections/14548397990423-Course-Introduction-to-design-systems", "Official beginner course covering components, tokens, and libraries.", { type: "course", difficulty: "Beginner", access: "Free with account" }),
    ],
  },
  {
    slug: "accessibility",
    name: "Web Accessibility (WCAG)",
    category: "UI/UX Design",
    description: "Ensure keyboard navigation, contrast, screen readers, and inclusive UX.",
    difficulty: "Beginner",
    estimatedHours: 6,
    addedAt: "2026-11-20",
    resources: [
      r("W3C Digital Accessibility Foundations", "W3C / WAI", "https://www.w3.org/WAI/courses/foundations-course/", "Official free introductory accessibility course.", { type: "course", difficulty: "Beginner", access: "Free to audit" }),
    ],
  },

  // ── 20. NETWORKING ─────────────────────────────────────────────────────
  {
    slug: "networking",
    name: "Computer Networking",
    category: "Networking",
    description: "IP addressing, DNS, TCP/UDP, TLS, routers, and diagnosing connection issues.",
    difficulty: "Beginner",
    estimatedHours: 12,
    addedAt: "2026-11-18",
    resources: [
      r("Cisco Networking Basics", "Cisco Networking Academy", "https://www.netacad.com/courses/networking-basics", "Free foundational networking course with completion badge.", { type: "course", difficulty: "Beginner", access: "Free with account", certificateNote: "Free Cisco completion badge." }),
    ],
  },

  // ── 21. DIGITAL MARKETING ──────────────────────────────────────────────
  {
    slug: "digital-marketing",
    name: "Digital Marketing & SEO",
    category: "Digital Marketing",
    description: "Search engine optimization, content strategy, analytics, and audience growth.",
    difficulty: "Beginner",
    estimatedHours: 10,
    addedAt: "2026-12-10",
    resources: [
      r("Google Search Central — SEO Starter Guide", "Google", "https://developers.google.com/search/docs/fundamentals/seo-starter-guide", "Official free Google guide to crawlability, content, and search visibility.", { type: "guide", difficulty: "Beginner" }),
    ],
  },

  // ── 22. BUSINESS & MANAGEMENT ──────────────────────────────────────────
  {
    slug: "project-management",
    name: "Project Management",
    category: "Business & Management",
    description: "Scope work, sequence milestones, manage risks, and deliver projects on schedule.",
    difficulty: "Beginner",
    estimatedHours: 6,
    addedAt: "2026-11-20",
    resources: [
      r("PMI Kickoff — Free Project Management Course", "PMI", "https://www.pmi.org/Kickoff", "Free short interactive course covering Agile and Waterfall fundamentals.", { type: "course", difficulty: "Beginner", access: "Free with account" }),
    ],
  },
  {
    slug: "leadership",
    name: "Leadership & Ownership",
    category: "Business & Management",
    description: "Guide teams clearly, align stakeholders, and build trust through accountability.",
    difficulty: "Intermediate",
    estimatedHours: 8,
    addedAt: "2026-11-20",
    resources: [
      r("Leadership and Followership", "OpenLearn / Open University", "https://www.open.edu/openlearn/education-development/learning/leadership-and-followership", "Free university-level leadership course with digital badge.", { type: "course", difficulty: "Beginner", access: "Free with account", certificateNote: "Free digital badge on completion." }),
    ],
  },

  // ── 23. COMMUNICATION ──────────────────────────────────────────────────
  {
    slug: "communication",
    name: "Professional Communication",
    category: "Communication",
    description: "Present ideas clearly in standups, interviews, emails, and technical docs.",
    difficulty: "Beginner",
    estimatedHours: 6,
    addedAt: "2026-11-08",
    internalSlug: "communication",
    resources: [
      r("Effective Communication in the Workplace", "OpenLearn / Open University", "https://www.open.edu/openlearn/money-business/effective-communication-the-workplace", "Free structured course covering listening, clarity, and workplace writing.", { type: "course", difficulty: "Beginner", access: "Free with account", certificateNote: "Free statement of participation / badge." }),
    ],
  },

  // ── 24. CAREER DEVELOPMENT ─────────────────────────────────────────────
  {
    slug: "interview-preparation",
    name: "Interview Preparation & Resume",
    category: "Career Development",
    description: "Prepare ATS-friendly resumes, STAR stories, and structured technical interview plans.",
    difficulty: "Beginner",
    estimatedHours: 8,
    addedAt: "2026-11-08",
    internalSlug: "interview-resume",
    resources: [
      r("CareerOneStop Interview Guides", "U.S. Dept. of Labor", "https://www.careeronestop.org/JobSearch/Interview/get-ready.aspx", "Free public guides covering interview readiness and follow-ups.", { type: "guide", difficulty: "Beginner" }),
    ],
  },

  // ── 25. MATHEMATICS & STATISTICS ───────────────────────────────────────
  {
    slug: "statistics",
    name: "Statistics & Probability",
    category: "Mathematics & Statistics",
    description: "Distributions, hypothesis testing, confidence intervals, and regression foundations.",
    difficulty: "Beginner",
    estimatedHours: 16,
    addedAt: "2026-11-16",
    resources: [
      r("OpenIntro Statistics (Free Textbook)", "OpenIntro", "https://www.openintro.org/book/os/", "Complete free university-grade statistics textbook.", { type: "book", difficulty: "Beginner" }),
    ],
  },
];

export function getDiscoverableSkillBySlug(slug: string): DiscoverableSkill | undefined {
  return SKILL_DISCOVERY_CATALOG.find((s) => s.slug === slug);
}
