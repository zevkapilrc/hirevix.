export type SkillLevel = "Beginner" | "Intermediate" | "Advanced";

export type SkillCategory =
  | "Programming"
  | "Web Development"
  | "AI & Machine Learning"
  | "Data Science"
  | "Backend Development"
  | "Cloud & DevOps"
  | "Software Engineering"
  | "Cybersecurity"
  | "Mobile Development"
  | "Design";

export interface SkillLesson {
  id: string;
  title: string;
  level: SkillLevel;
  durationMinutes: number;
  summary: string;
  explanation: string;
  codeExample?: string;
  codeLanguage?: string;
  resourceLabel: string;
  resourceUrl: string;
}

export interface SkillQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface SkillDefinition {
  slug: string;
  name: string;
  category: SkillCategory;
  shortDescription: string;
  whatYouWillLearn: string[];
  prerequisites: string[];
  estimatedHours: number;
  isFree: true;
  requiresPro: false;
  modules: {
    title: string;
    level: SkillLevel;
    lessons: SkillLesson[];
  }[];
  exercises: {
    title: string;
    difficulty: SkillLevel;
    prompt: string;
    hint: string;
  }[];
  project: {
    title: string;
    description: string;
    deliverables: string[];
  };
  quiz: SkillQuizQuestion[];
  nextSkills: string[];
  officialDocsUrl: string;
  officialDocsLabel: string;
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  "Programming",
  "Web Development",
  "AI & Machine Learning",
  "Data Science",
  "Backend Development",
  "Cloud & DevOps",
  "Software Engineering",
  "Cybersecurity",
  "Mobile Development",
  "Design",
];

function buildSkill(
  slug: string,
  name: string,
  category: SkillCategory,
  shortDescription: string,
  whatYouWillLearn: string[],
  prerequisites: string[],
  officialDocsLabel: string,
  officialDocsUrl: string,
  beginnerLesson: { title: string; explanation: string; code?: string; lang?: string },
  intermediateLesson: { title: string; explanation: string; code?: string; lang?: string },
  advancedLesson: { title: string; explanation: string; code?: string; lang?: string },
  exercises: SkillDefinition["exercises"],
  project: SkillDefinition["project"],
  quiz: SkillQuizQuestion[],
  nextSkills: string[],
  estimatedHours = 8
): SkillDefinition {
  return {
    slug,
    name,
    category,
    shortDescription,
    whatYouWillLearn,
    prerequisites,
    estimatedHours,
    isFree: true,
    requiresPro: false,
    modules: [
      {
        title: `${name} Foundations`,
        level: "Beginner",
        lessons: [
          {
            id: `${slug}-b1`,
            title: beginnerLesson.title,
            level: "Beginner",
            durationMinutes: 25,
            summary: `Build a solid foundation in ${name} concepts and syntax.`,
            explanation: beginnerLesson.explanation,
            codeExample: beginnerLesson.code,
            codeLanguage: beginnerLesson.lang,
            resourceLabel: officialDocsLabel,
            resourceUrl: officialDocsUrl,
          },
          {
            id: `${slug}-b2`,
            title: `Core Patterns & Common Mistakes in ${name}`,
            level: "Beginner",
            durationMinutes: 20,
            summary: `Learn how practitioners structure clean, readable ${name} work.`,
            explanation: `When starting with ${name}, focus on clarity, small testable units, and naming conventions before chasing clever optimizations. Always verify inputs, read error messages top-to-bottom, and practice reconstructing small examples from memory rather than copying blindly.`,
            resourceLabel: officialDocsLabel,
            resourceUrl: officialDocsUrl,
          },
        ],
      },
      {
        title: `Applied ${name}`,
        level: "Intermediate",
        lessons: [
          {
            id: `${slug}-i1`,
            title: intermediateLesson.title,
            level: "Intermediate",
            durationMinutes: 35,
            summary: `Apply ${name} to real-world workflows and maintainable components.`,
            explanation: intermediateLesson.explanation,
            codeExample: intermediateLesson.code,
            codeLanguage: intermediateLesson.lang,
            resourceLabel: officialDocsLabel,
            resourceUrl: officialDocsUrl,
          },
        ],
      },
      {
        title: `Production-Grade ${name}`,
        level: "Advanced",
        lessons: [
          {
            id: `${slug}-a1`,
            title: advancedLesson.title,
            level: "Advanced",
            durationMinutes: 40,
            summary: `Scale, profile, test, and harden ${name} for production teams.`,
            explanation: advancedLesson.explanation,
            codeExample: advancedLesson.code,
            codeLanguage: advancedLesson.lang,
            resourceLabel: officialDocsLabel,
            resourceUrl: officialDocsUrl,
          },
        ],
      },
    ],
    exercises,
    project,
    quiz,
    nextSkills,
    officialDocsUrl,
    officialDocsLabel,
  };
}

export const FREE_SKILLS_CATALOG: SkillDefinition[] = [
  // ── 1. PROGRAMMING ─────────────────────────────────────────────────────
  buildSkill(
    "python",
    "Python",
    "Programming",
    "Master Python from variables and data structures to OOP, file handling, async workflows, and production APIs.",
    [
      "Variables, data types, loops, conditionals, and functions",
      "Lists, dicts, sets, tuples, and list comprehensions",
      "Object-Oriented Programming, modules, and virtual environments",
      "File I/O, exception handling, typing, and pytest unit testing",
    ],
    ["No prior programming experience required"],
    "Official Python 3 Documentation",
    "https://docs.python.org/3/tutorial/",
    {
      title: "Variables, Collections & Functions",
      explanation:
        "Python uses dynamic typing and readable indentation to define blocks. Prefer descriptive snake_case names, use built-in collections (`list` for ordered mutable items, `dict` for key-value lookups, `set` for fast uniqueness checks), and encapsulate repeatable logic inside small pure functions.",
      lang: "python",
      code: `def summarize_scores(scores: list[int]) -> dict[str, float]:\n    if not scores:\n        return {"count": 0, "average": 0.0}\n    return {\n        "count": len(scores),\n        "average": round(sum(scores) / len(scores), 2),\n    }\n\nprint(summarize_scores([82, 91, 88, 95]))`,
    },
    {
      title: "OOP, Context Managers & File Handling",
      explanation:
        "Use `with open(...)` context managers so file handles always close cleanly even if an exception occurs. Group state and behavior into classes or `@dataclass` records for cleaner domain modeling and explicit type hints.",
      lang: "python",
      code: `from dataclasses import dataclass\nfrom pathlib import Path\n\n@dataclass\nclass Expense:\n    label: str\n    amount: float\n\ndef read_csv_lines(path: str) -> list[str]:\n    with Path(path).open("r", encoding="utf-8") as f:\n        return [line.strip() for line in f if line.strip()]`,
    },
    {
      title: "Generators, Asyncio & Testing with Pytest",
      explanation:
        "Generators (`yield`) process large datasets lazily in constant memory. Use `asyncio` for I/O-bound concurrency (API calls, DB queries) and write deterministic `pytest` assertions to catch regressions early.",
      lang: "python",
      code: `def stream_matching(lines, keyword: str):\n    for line in lines:\n        if keyword.lower() in line.lower():\n            yield line\n\ndef test_stream_matching():\n    out = list(stream_matching(["Error: timeout", "Info: ok"], "error"))\n    assert out == ["Error: timeout"]`,
    },
    [
      {
        title: "Word Frequency Counter",
        difficulty: "Beginner",
        prompt: "Write a function that counts word occurrences in a sentence ignoring case and punctuation.",
        hint: "Normalize with `.lower()`, split on whitespace, and use `collections.Counter`.",
      },
      {
        title: "CSV Expense Aggregator",
        difficulty: "Intermediate",
        prompt: "Read a CSV of expenses (date, category, amount) and return total spend per category.",
        hint: "Use the built-in `csv.DictReader` inside a `with` block and accumulate totals in a dict.",
      },
    ],
    {
      title: "CLI Task Manager with JSON Persistence",
      description: "Build a command-line task tracker supporting add, list, complete, delete, and persistent JSON storage with unit tests.",
      deliverables: [
        "Clean module structure using dataclasses and pathlib",
        "Graceful error handling for missing/corrupt JSON files",
        "At least 6 passing pytest unit tests",
      ],
    },
    [
      {
        id: "py-q1",
        question: "Which Python structure provides O(1) average-time membership checks?",
        options: ["list", "tuple", "set", "str"],
        correctIndex: 2,
        explanation: "Sets are hash-table backed, giving O(1) average-time lookup vs O(n) for lists/tuples.",
      },
      {
        id: "py-q2",
        question: "Why should file operations use a `with` statement?",
        options: [
          "It compiles Python to C",
          "It guarantees the file handle is closed safely on exit or error",
          "It bypasses operating system permissions",
          "It automatically encrypts file contents",
        ],
        correctIndex: 1,
        explanation: "Context managers invoke `__exit__`, closing the file deterministically even when exceptions occur.",
      },
    ],
    ["sql", "fastapi", "pandas", "dsa"],
    14
  ),

  buildSkill(
    "javascript",
    "JavaScript",
    "Programming",
    "Build interactive browser and server logic with ES6+, DOM manipulation, promises, async/await, and REST APIs.",
    [
      "let/const, arrow functions, destructuring, and array methods",
      "DOM selection, events, and state updates without memory leaks",
      "Promises, async/await, fetch API, and error handling",
      "Closures, event loop, modules, and clean TypeScript readiness",
    ],
    ["Basic HTML & CSS familiarity recommended"],
    "MDN JavaScript Guide",
    "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide",
    {
      title: "Modern ES6+ Syntax & Array Transforms",
      explanation:
        "Prefer `const` by default and `let` only when reassigning. Chain `.filter()`, `.map()`, and `.reduce()` to transform data without mutating source arrays, keeping UI state predictable and easy to debug.",
      lang: "javascript",
      code: `const orders = [\n  { id: 1, total: 120, paid: true },\n  { id: 2, total: 80, paid: false },\n  { id: 3, total: 200, paid: true },\n];\n\nconst paidTotal = orders\n  .filter((o) => o.paid)\n  .reduce((sum, o) => sum + o.total, 0);\nconsole.log(paidTotal); // 320`,
    },
    {
      title: "Async Programming, Fetch & Resilient Error Handling",
      explanation:
        "Always check `response.ok` when calling `fetch()` because HTTP 404/500 responses do NOT reject the promise automatically. Use `AbortController` to cancel stale requests during rapid typing or navigation.",
      lang: "javascript",
      code: `async function fetchProfile(url, signal) {\n  const res = await fetch(url, { signal });\n  if (!res.ok) {\n    throw new Error(\`HTTP \${res.status}: request failed\`);\n  }\n  return res.json();\n}`,
    },
    {
      title: "Closures, Event Loop & Debouncing",
      explanation:
        "JavaScript runs on a single call stack paired with microtask (Promises) and macrotask (timers) queues. Closures retain lexical scope, enabling clean debounce/throttle utilities that protect APIs from excessive calls.",
      lang: "javascript",
      code: `function debounce(fn, delayMs = 250) {\n  let timer;\n  return (...args) => {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), delayMs);\n  };\n}`,
    },
    [
      {
        title: "Interactive Todo Filter",
        difficulty: "Beginner",
        prompt: "Implement All / Active / Completed filtering over an array of task objects without mutating the original list.",
        hint: "Use `.filter()` inside a pure selector function.",
      },
      {
        title: "Debounced Search Utility",
        difficulty: "Intermediate",
        prompt: "Write a search handler that waits 300ms after the user stops typing and cancels prior in-flight requests.",
        hint: "Combine `clearTimeout` with `AbortController`.",
      },
    ],
    {
      title: "Public API Dashboard",
      description: "Build a responsive browser app that fetches live public JSON data with loading, error/retry, and search filtering.",
      deliverables: [
        "Zero innerHTML XSS sinks (use textContent or safe rendering)",
        "Proper handling for slow networks and failed HTTP responses",
        "Responsive CSS grid layout",
      ],
    },
    [
      {
        id: "js-q1",
        question: "What happens when `fetch()` receives an HTTP 404 status?",
        options: [
          "The promise rejects automatically",
          "The promise resolves with `res.ok === false`",
          "It retries 3 times automatically",
          "It returns `null`",
        ],
        correctIndex: 1,
        explanation: "`fetch()` only rejects on network failures or aborts; always check `res.ok`.",
      },
    ],
    ["typescript", "react", "nodejs", "nextjs"],
    12
  ),

  buildSkill(
    "typescript",
    "TypeScript",
    "Programming",
    "Add rock-solid static types, interfaces, generics, and discriminated unions to JavaScript applications.",
    [
      "Primitives, interfaces, type aliases, and strict null checks",
      "Discriminated unions and exhaustive type narrowing",
      "Generics, utility types (Partial, Pick, Omit, Record)",
      "Typing async API responses safely at runtime boundaries",
    ],
    ["JavaScript fundamentals"],
    "TypeScript Handbook",
    "https://www.typescriptlang.org/docs/handbook/intro.html",
    {
      title: "Interfaces, Unions & Strict Null Checks",
      explanation:
        "Enable `\"strict\": true` in `tsconfig.json`. Replace loose `any` types with explicit interfaces and union states so TypeScript catches missing checks at compile time instead of production runtime.",
      lang: "typescript",
      code: `type RequestState<T> =\n  | { status: "idle" }\n  | { status: "loading" }\n  | { status: "success"; data: T }\n  | { status: "error"; message: string };\n\nfunction describeState<T>(s: RequestState<T>): string {\n  switch (s.status) {\n    case "idle": return "Ready";\n    case "loading": return "Loading...";\n    case "success": return "Loaded";\n    case "error": return s.message;\n  }\n}`,
    },
    {
      title: "Generics & Built-in Utility Types",
      explanation:
        "Generics preserve exact caller types inside reusable helpers, while `Pick`, `Omit`, and `Partial` prevent duplicating interface fields across create/update/read payloads.",
      lang: "typescript",
      code: `interface UserProfile {\n  id: string;\n  name: string;\n  email: string;\n}\n\ntype UpdateProfilePayload = Partial<Omit<UserProfile, "id">>;`,
    },
    {
      title: "Runtime Boundary Validation with Type Guards",
      explanation:
        "TypeScript types vanish at runtime. Always narrow `unknown` API JSON with custom type predicates (`value is T`) or schema validators (like Zod) before trusting external data.",
      lang: "typescript",
      code: `function isUser(val: unknown): val is { id: string; email: string } {\n  return (\n    typeof val === "object" &&\n    val !== null &&\n    typeof (val as Record<string, unknown>).id === "string" &&\n    typeof (val as Record<string, unknown>).email === "string"\n  );\n}`,
    },
    [
      {
        title: "Eliminate `any` from API Helper",
        difficulty: "Intermediate",
        prompt: "Convert a JS `fetchJson(url)` helper into a generic `fetchJson<T>(url, guard)` function.",
        hint: "Pass a validator `(raw: unknown) => raw is T` and throw on invalid payloads.",
      },
    ],
    {
      title: "Type-Safe Form & State Library",
      description: "Build a zero-`any` reducer and validation layer for a multi-step registration wizard.",
      deliverables: ["Strict tsconfig with zero errors", "Discriminated union actions", "Typed error map per field"],
    },
    [
      {
        id: "ts-q1",
        question: "Which type is safer than `any` for unvalidated external JSON?",
        options: ["object", "never", "unknown", "Function"],
        correctIndex: 2,
        explanation: "`unknown` forces you to narrow or validate the value before accessing properties.",
      },
    ],
    ["react", "nextjs", "nodejs"],
    8
  ),

  // ── 2. WEB DEVELOPMENT ─────────────────────────────────────────────────
  buildSkill(
    "react",
    "React",
    "Web Development",
    "Build fast, accessible, component-driven interfaces with hooks, state composition, and clean rendering patterns.",
    [
      "Components, props, conditional rendering, and keyed lists",
      "useState, useEffect cleanup, useMemo, and custom hooks",
      "Controlled forms, error states, and accessible dialogs",
      "Performance tuning, avoiding stale closures, and composition",
    ],
    ["JavaScript ES6+ and HTML/CSS"],
    "Official React Documentation",
    "https://react.dev/learn",
    {
      title: "Components, Props & Immutable State",
      explanation:
        "Think of UI as a pure function of state. Never mutate state objects or arrays directly — return a new copy so React detects the reference change and updates only the affected DOM nodes.",
      lang: "tsx",
      code: `import { useState } from "react";\n\nexport function Counter() {\n  const [count, setCount] = useState(0);\n  return (\n    <button onClick={() => setCount((c) => c + 1)}>\n      Clicked {count} times\n    </button>\n  );\n}`,
    },
    {
      title: "Effects with Cleanup & Custom Hooks",
      explanation:
        "Always return cleanup functions from `useEffect` when subscribing to timers, resize events, or async fetches. Extract reusable logic into `use*` hooks so components stay concise and readable.",
      lang: "tsx",
      code: `import { useEffect, useState } from "react";\n\nexport function useDebounce<T>(value: T, ms = 250): T {\n  const [debounced, setDebounced] = useState(value);\n  useEffect(() => {\n    const t = setTimeout(() => setDebounced(value), ms);\n    return () => clearTimeout(t);\n  }, [value, ms]);\n  return debounced;\n}`,
    },
    {
      title: "Accessible Modals & Render Performance",
      explanation:
        "Avoid premature memoization; profile first. Ensure dialogs support `Escape`, focus management, `aria-modal`, and background scroll lock without scrollbar-width layout shift.",
      lang: "tsx",
      code: `// Use stable keys (never array index for reorderable lists)\n{items.map((item) => (\n  <li key={item.id}>{item.label}</li>\n))}`,
    },
    [
      {
        title: "Searchable Filterable Catalog",
        difficulty: "Beginner",
        prompt: "Create a component with live search input, category pills, and empty state using `useState` and `useMemo`.",
        hint: "Derive filtered items instead of duplicating them in separate state.",
      },
    ],
    {
      title: "Interactive Kanban Board",
      description: "Build a 3-column task board (Todo / In Progress / Done) with localStorage persistence and accessible keyboard controls.",
      deliverables: ["Reusable Card & Column components", "Zero stale closures", "Responsive mobile stacking"],
    },
    [
      {
        id: "react-q1",
        question: "Why should you avoid array index as `key` for dynamic/reorderable lists?",
        options: [
          "React throws a syntax error",
          "It breaks reconciliation and can attach wrong state to rows",
          "CSS flexbox stops working",
          "It disables TypeScript",
        ],
        correctIndex: 1,
        explanation: "Stable unique IDs ensure React preserves component state with the right item across reorders/deletions.",
      },
    ],
    ["nextjs", "typescript", "ui-ux"],
    12
  ),

  buildSkill(
    "nextjs",
    "Next.js",
    "Web Development",
    "Build full-stack React applications with App Router, Server Components, route handlers, SEO metadata, and fast builds.",
    [
      "App Router file-based routing, layouts, loading, and error boundaries",
      "Server Components vs Client Components (`\"use client\"`)",
      "API Route Handlers, server-side secret isolation, and redirects",
      "Image/font optimization, caching, and production builds",
    ],
    ["React and TypeScript fundamentals"],
    "Next.js App Router Docs",
    "https://nextjs.org/docs/app",
    {
      title: "Server vs Client Components",
      explanation:
        "Keep components as Server Components by default so they ship zero client JavaScript and can access server secrets safely. Add `\"use client\"` only on interactive leaf components needing hooks or browser events.",
      lang: "tsx",
      code: `// app/api/health/route.ts\nimport { NextResponse } from "next/server";\n\nexport async function GET() {\n  return NextResponse.json({ status: "ok" });\n}`,
    },
    {
      title: "Dynamic Routes, Metadata & Error Boundaries",
      explanation:
        "Place `loading.tsx`, `error.tsx`, and `not-found.tsx` alongside routes for instant graceful UX. Export `metadata` objects from server layouts/pages for clean SEO and Open Graph tags.",
    },
    {
      title: "Production Build & Bundle Discipline",
      explanation:
        "Always verify `next build` with no running dev server sharing `.next/`. Avoid importing heavy browser-only libraries into shared layout bundles and keep private env vars strictly free of `NEXT_PUBLIC_`.",
    },
    [
      {
        title: "Dynamic Blog or Skill Route",
        difficulty: "Intermediate",
        prompt: "Create an App Router dynamic page `/items/[slug]` with `notFound()` fallback and dynamic `<title>` metadata.",
        hint: "Use `generateMetadata({ params })` in a Server Component.",
      },
    ],
    {
      title: "Full-Stack Portfolio & Project Tracker",
      description: "Ship a multi-route Next.js App Router site with API routes, loading skeletons, SEO metadata, and clean mobile nav.",
      deliverables: ["Passing `npm run build`", "Server-only secrets", "Accessible responsive layout"],
    },
    [
      {
        id: "next-q1",
        question: "Which environment variables are exposed to the browser bundle in Next.js?",
        options: [
          "All variables in `.env.local`",
          "Only variables prefixed with `NEXT_PUBLIC_`",
          "Only variables ending in `_KEY`",
          "None of them",
        ],
        correctIndex: 1,
        explanation: "Only `NEXT_PUBLIC_*` variables are inlined into client JavaScript bundles.",
      },
    ],
    ["react", "typescript", "postgresql", "docker"],
    10
  ),

  // ── 3. DATA SCIENCE ────────────────────────────────────────────────────
  buildSkill(
    "sql",
    "SQL",
    "Data Science",
    "Query relational databases confidently with SELECT, JOINs, aggregations, CTEs, window functions, and indexes.",
    [
      "SELECT, WHERE, ORDER BY, LIMIT, and parameterized safety",
      "INNER/LEFT JOINs, GROUP BY, HAVING, and aggregate metrics",
      "CTEs (`WITH`), subqueries, and window functions (`ROW_NUMBER`, `RANK`)",
      "Index fundamentals, EXPLAIN plans, and transaction safety",
    ],
    ["No prior database experience required"],
    "PostgreSQL SQL Tutorial",
    "https://www.postgresql.org/docs/current/tutorial.html",
    {
      title: "Filtering, Joins & Aggregations",
      explanation:
        "Use `LEFT JOIN` when you want to keep unmatched parent rows (e.g., users with zero orders). Filter raw rows in `WHERE` and filter grouped aggregates in `HAVING`.",
      lang: "sql",
      code: `SELECT u.id, u.name, COUNT(o.id) AS order_count\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nGROUP BY u.id, u.name\nHAVING COUNT(o.id) >= 1\nORDER BY order_count DESC\nLIMIT 20;`,
    },
    {
      title: "CTEs & Window Functions",
      explanation:
        "Window functions (`OVER (PARTITION BY ... ORDER BY ...)`) compute rankings or running totals without collapsing rows like `GROUP BY` does.",
      lang: "sql",
      code: `SELECT user_id, created_at, amount,\n  SUM(amount) OVER (PARTITION BY user_id ORDER BY created_at) AS running_total\nFROM payments\nWHERE status = 'verified';`,
    },
    {
      title: "Indexes, Locks & Transaction Safety",
      explanation:
        "Index foreign keys and high-selectivity `WHERE` columns. For financial state transitions, wrap checks and updates inside an atomic transaction with `SELECT ... FOR UPDATE` on PostgreSQL to prevent race conditions.",
    },
    [
      {
        title: "Top 3 Earners per Department",
        difficulty: "Intermediate",
        prompt: "Use a CTE with `DENSE_RANK()` to return the top 3 salaries in every department.",
        hint: "Partition by `department_id` and order by `salary DESC`.",
      },
    ],
    {
      title: "E-Commerce Analytics Query Pack",
      description: "Write 8 verified SQL queries answering retention, revenue-by-month, cohort, and top-product questions.",
      deliverables: ["Zero string-interpolated SQL", "Uses CTEs and window functions", "Includes EXPLAIN summary"],
    },
    [
      {
        id: "sql-q1",
        question: "Which clause filters rows AFTER `GROUP BY` aggregation?",
        options: ["WHERE", "HAVING", "ORDER BY", "DISTINCT"],
        correctIndex: 1,
        explanation: "`WHERE` filters rows before grouping; `HAVING` filters groups after aggregation.",
      },
    ],
    ["postgresql", "python", "pandas", "power-bi"],
    10
  ),

  // ── 4. BACKEND DEVELOPMENT ─────────────────────────────────────────────
  buildSkill(
    "fastapi",
    "FastAPI",
    "Backend Development",
    "Build high-performance, type-safe REST APIs in Python with Pydantic validation, dependency injection, and OpenAPI docs.",
    [
      "Path/query parameters, Pydantic schemas, and status codes",
      "Dependency injection for DB sessions and auth verification",
      "Rate limiting, CORS allowlists, and clean error handling",
      "Async handlers, background tasks, and pytest TestClient suites",
    ],
    ["Python fundamentals and basic HTTP concepts"],
    "Official FastAPI Tutorial",
    "https://fastapi.tiangolo.com/tutorial/",
    {
      title: "Typed Routes & Pydantic Validation",
      explanation:
        "FastAPI automatically validates request JSON against Pydantic models, converts types, returns clean `422` errors, and generates interactive Swagger docs at `/docs`.",
      lang: "python",
      code: `from fastapi import FastAPI\nfrom pydantic import BaseModel, Field\n\napp = FastAPI()\n\nclass SkillPayload(BaseModel):\n    name: str = Field(..., min_length=2, max_length=80)\n    level: str = "Beginner"\n\n@app.post("/skills", status_code=201)\ndef create_skill(payload: SkillPayload):\n    return {"created": payload.model_dump()}`,
    },
    {
      title: "Auth Dependencies & DB Isolation",
      explanation:
        "Never trust `user_id` supplied from a query parameter for private resources. Resolve the authenticated identity inside a FastAPI `Depends()` guard and scope every query to that user.",
    },
    {
      title: "Concurrency, Rate Limits & Lifespan Events",
      explanation:
        "Never leak raw exception tracebacks in HTTP responses. Use explicit `HTTPException` messages, rate-limit expensive endpoints, and migrate startup hooks to FastAPI's modern `lifespan` context manager.",
    },
    [
      {
        title: "CRUD Notes API with Auth Guard",
        difficulty: "Intermediate",
        prompt: "Build GET/POST/DELETE endpoints where each user can only read or delete their own notes.",
        hint: "Filter SQLAlchemy queries by `owner_id == current_user.id`.",
      },
    ],
    {
      title: "Job Tracker REST API",
      description: "Build a validated FastAPI service with SQLAlchemy models, pagination, filtering, and passing pytest TestClient tests.",
      deliverables: ["Isolated test DB fixture", "Proper 401/403/404 status codes", "Auto-generated OpenAPI schema"],
    },
    [
      {
        id: "fa-q1",
        question: "What HTTP status code does FastAPI return automatically on invalid Pydantic input?",
        options: ["200", "401", "422", "500"],
        correctIndex: 2,
        explanation: "FastAPI returns `422 Unprocessable Entity` with structured field-level validation errors.",
      },
    ],
    ["postgresql", "docker", "system-design"],
    10
  ),

  // ── 5. AI & MACHINE LEARNING ───────────────────────────────────────────
  buildSkill(
    "machine-learning",
    "Machine Learning",
    "AI & Machine Learning",
    "Understand supervised & unsupervised learning, feature engineering, train/val/test splits, evaluation metrics, and overfitting control.",
    [
      "Regression vs classification vs clustering workflows",
      "Train/validation/test splitting without data leakage",
      "Feature scaling, encoding, and baseline model comparison",
      "Precision, recall, F1, ROC-AUC, and regularization",
    ],
    ["Python basics and introductory statistics"],
    "Scikit-Learn User Guide",
    "https://scikit-learn.org/stable/user_guide.html",
    {
      title: "Clean Data Splits & Avoiding Leakage",
      explanation:
        "Always split into train and test sets BEFORE fitting scalers, encoders, or imputers. Wrapping preprocessing inside a scikit-learn `Pipeline` guarantees zero target/data leakage.",
      lang: "python",
      code: `from sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\n\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)\npipe = make_pipeline(StandardScaler(), LogisticRegression())\npipe.fit(X_train, y_train)\nprint("Accuracy:", pipe.score(X_test, y_test))`,
    },
    {
      title: "Choosing the Right Evaluation Metric",
      explanation:
        "Accuracy misleads on imbalanced classes (e.g., fraud detection). Inspect precision (false-positive cost), recall (false-negative cost), F1-score, and confusion matrices before deploying.",
    },
    {
      title: "Cross-Validation & Error Analysis",
      explanation:
        "Use stratified k-fold cross-validation for reliable estimates and inspect misclassified examples manually — data quality improvements usually outperform hyperparameter tweaks.",
    },
    [
      {
        title: "Baseline Classifier Pipeline",
        difficulty: "Intermediate",
        prompt: "Train a LogisticRegression pipeline on a public CSV dataset and report precision, recall, and F1.",
        hint: "Use `sklearn.metrics.classification_report`.",
      },
    ],
    {
      title: "Customer Churn Predictor",
      description: "Build an end-to-end reproducible ML pipeline with leakage-free preprocessing, cross-validation, and clear metric trade-off writeup.",
      deliverables: ["Saved scikit-learn Pipeline", "Leakage-free train/test split", "Error analysis notebook"],
    },
    [
      {
        id: "ml-q1",
        question: "Why must a StandardScaler be fit ONLY on training data?",
        options: [
          "To make training faster",
          "To prevent test-set data leakage into preprocessing statistics",
          "Because test data has no mean",
          "To increase overfitting",
        ],
        correctIndex: 1,
        explanation: "Fitting on test data leaks future distribution information into evaluation metrics.",
      },
    ],
    ["generative-ai", "prompt-engineering", "sql"],
    16
  ),

  buildSkill(
    "prompt-engineering",
    "Prompt Engineering",
    "AI & Machine Learning",
    "Design reliable, grounded, structured prompts for LLMs with schema validation, abstention rules, and injection defense.",
    [
      "Clear role, task, constraint, and output format structuring",
      "Evidence grounding and honest abstention to cut hallucinations",
      "Few-shot examples and JSON schema verification",
      "Prompt-injection boundaries separating instructions from user data",
    ],
    ["Basic familiarity with modern LLMs"],
    "Google Prompting Guide",
    "https://ai.google.dev/gemini-api/docs/prompting-strategies",
    {
      title: "Structured Instructions & Clear Constraints",
      explanation:
        "Separate system instructions, context evidence, and output schema clearly. Tell the model explicitly what to do when required evidence is missing (abstain rather than guess).",
    },
    {
      title: "Strict JSON Outputs & Validation",
      explanation:
        "Never trust raw LLM text directly inside application logic. Request strict JSON schemas, parse safely, and validate types/keys server-side with deterministic fallbacks.",
    },
    {
      title: "Prompt Injection Defense & Eval Suites",
      explanation:
        "Treat user uploads, emails, and scraped pages as untrusted data delimited clearly from system rules. Maintain a regression eval set checking accuracy, formatting, and safety.",
    },
    [
      {
        title: "Grounded Resume Extractor",
        difficulty: "Intermediate",
        prompt: "Write a prompt that extracts only explicitly stated skills and returns `null` for missing years of experience.",
        hint: "Include a clear negative constraint: 'Never infer unstated skills or dates.'",
      },
    ],
    {
      title: "Prompt Evaluation Harness",
      description: "Build a 15-case test set comparing two prompt versions on JSON validity, accuracy, and hallucination rate.",
      deliverables: ["Documented test cases", "Automated schema assertions", "Latency/token comparison"],
    },
    [
      {
        id: "pe-q1",
        question: "What is the best defense against hallucinated facts in RAG/document tasks?",
        options: [
          "Raising temperature to 1.5",
          "Explicit evidence grounding + instructing the model to abstain when missing",
          "Removing system instructions",
          "Asking the model to be more creative",
        ],
        correctIndex: 1,
        explanation: "Grounding answers to source evidence and allowing abstention sharply lowers fabrication.",
      },
    ],
    ["machine-learning", "fastapi", "python"],
    6
  ),

  // ── 6. CLOUD & DEVOPS ──────────────────────────────────────────────────
  buildSkill(
    "docker",
    "Docker",
    "Cloud & DevOps",
    "Package apps reproducibly with Dockerfiles, multi-stage builds, Compose stacks, non-root security, and layer caching.",
    [
      "Images vs containers, layers, and `.dockerignore` hygiene",
      "Multi-stage builds for tiny, fast production images",
      "Docker Compose for multi-service local stacks (App + DB + Redis)",
      "Non-root users, health checks, and secret-free images",
    ],
    ["Basic Linux/terminal commands"],
    "Official Docker Get Started",
    "https://docs.docker.com/get-started/",
    {
      title: "Clean Dockerfiles & Layer Caching",
      explanation:
        "Copy dependency manifests (`package.json` / `requirements.txt`) BEFORE source code so Docker reuses cached install layers whenever only application code changes.",
      lang: "dockerfile",
      code: `FROM python:3.12-slim\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\nCOPY app ./app\nUSER 1000\nCMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]`,
    },
    {
      title: "Multi-Stage Builds for Minimal Attack Surface",
      explanation:
        "Compile assets in a builder stage and copy only runtime artifacts into a slim final image — reducing size, CI pull time, and CVEs.",
    },
    {
      title: "Hardening, Healthchecks & Zero Baked Secrets",
      explanation:
        "Never `COPY .env` into an image. Inject secrets at runtime via environment variables or secret managers and run processes as a non-root user.",
    },
    [
      {
        title: "Containerize a FastAPI or Next.js App",
        difficulty: "Intermediate",
        prompt: "Write a `.dockerignore` and multi-stage `Dockerfile` running as a non-root user.",
        hint: "Exclude `node_modules`, `.venv`, `.env*`, and `.git`.",
      },
    ],
    {
      title: "Local Full-Stack Compose Setup",
      description: "Orchestrate a FastAPI backend, PostgreSQL database with healthcheck, and Next.js frontend using Docker Compose.",
      deliverables: ["Healthy `docker compose up`", "Named volume for DB persistence", "Zero secrets committed"],
    },
    [
      {
        id: "dk-q1",
        question: "Why copy `requirements.txt` before copying `app/` source files?",
        options: [
          "To reduce Python memory usage",
          "To preserve Docker layer caching when only code changes",
          "To bypass SSL certificates",
          "Docker requires alphabetical order",
        ],
        correctIndex: 1,
        explanation: "Unchanged manifest layers stay cached, avoiding slow reinstalls on every code edit.",
      },
    ],
    ["linux", "aws", "system-design"],
    8
  ),

  // ── 7. SOFTWARE ENGINEERING ────────────────────────────────────────────
  buildSkill(
    "dsa",
    "Data Structures & Algorithms",
    "Software Engineering",
    "Build interview-ready problem-solving intuition across arrays, hash maps, trees, graphs, heaps, and dynamic programming.",
    [
      "Big-O time/space complexity analysis",
      "Two pointers, sliding window, and hash map patterns",
      "Stacks, queues, binary search, trees, BFS/DFS, and heaps",
      "Dynamic programming state transitions and memoization",
    ],
    ["Proficiency in Python, Java, C++, or JavaScript"],
    "NeetCode / Open DSA Reference",
    "https://cp-algorithms.com/",
    {
      title: "Arrays, Hash Maps & Two Pointers",
      explanation:
        "Most interview problems trade a small amount of memory (a hash map/set) to eliminate nested O(n²) loops down to linear O(n) time.",
      lang: "python",
      code: `def two_sum(nums: list[int], target: int) -> tuple[int, int] | None:\n    seen: dict[int, int] = {}\n    for i, n in enumerate(nums):\n        need = target - n\n        if need in seen:\n            return (seen[need], i)\n        seen[n] = i\n    return None`,
    },
    {
      title: "Binary Search & Tree/Graph Traversals",
      explanation:
        "Use BFS (queue) for shortest unweighted path and level-order traversal; use DFS (recursion/stack) for connectivity, cycle detection, and backtracking.",
    },
    {
      title: "Dynamic Programming & Trade-Offs",
      explanation:
        "Identify overlapping subproblems and optimal substructure. Start with top-down memoization (`@lru_cache`), then convert to bottom-up iteration if stack depth or memory matters.",
    },
    [
      {
        title: "Valid Parentheses & Sliding Window",
        difficulty: "Beginner",
        prompt: "Solve Valid Parentheses using a stack and Longest Substring Without Repeating Characters using a sliding window.",
        hint: "Track last-seen character index inside a dictionary.",
      },
    ],
    {
      title: "Pattern Mastery Log (30 Core Problems)",
      description: "Implement and annotate time/space complexity for 30 classic problems grouped across 6 core patterns.",
      deliverables: ["Complexity analysis per problem", "Edge-case unit tests", "Clean readable solutions"],
    },
    [
      {
        id: "dsa-q1",
        question: "Which traversal naturally finds the shortest path in an unweighted graph?",
        options: ["DFS", "BFS", "In-order traversal", "Topological sort"],
        correctIndex: 1,
        explanation: "BFS explores vertices in non-decreasing order of edge distance from the source.",
      },
    ],
    ["system-design", "python", "sql"],
    20
  ),

  buildSkill(
    "system-design",
    "System Design",
    "Software Engineering",
    "Architect reliable, scalable distributed systems with caching, queues, load balancers, sharding, and observability.",
    [
      "Requirements gathering, throughput & storage estimation",
      "Load balancing, stateless services, CDN, and caching strategies",
      "Database indexing, replication, sharding, and CAP trade-offs",
      "Async queues, idempotency, rate limiting, and failure recovery",
    ],
    ["Backend fundamentals and SQL knowledge"],
    "System Design Primer (GitHub)",
    "https://github.com/donnemartin/system-design-primer",
    {
      title: "From Monolith to Stateless Horizontal Scale",
      explanation:
        "Keep application servers stateless so traffic can scale behind a load balancer. Store sessions, files, and jobs in durable external stores (Redis, PostgreSQL, object storage).",
    },
    {
      title: "Caching, Queues & Idempotency",
      explanation:
        "Cache hot read paths carefully with TTLs and invalidation rules. Offload slow work (emails, PDFs, AI scans) to background queues with idempotent retry keys.",
    },
    {
      title: "Reliability, Rate Limiting & Observability",
      explanation:
        "Design for partial failures using timeouts, circuit breakers, structured logs, health probes, and clear SLA metrics (p95/p99 latency, error rate).",
    },
    [
      {
        title: "Design a URL Shortener",
        difficulty: "Intermediate",
        prompt: "Sketch the API, DB schema, redirect caching layer, and collision handling for 10M redirects/day.",
        hint: "Read-heavy ratio favors cache-aside Redis + unique indexed short code.",
      },
    ],
    {
      title: "Production Architecture RFC",
      description: "Write a 2-page technical design doc for a notification & email delivery system with failure modes and rollback plan.",
      deliverables: ["Architecture diagram", "Data model & API contract", "Failure & rate-limit strategy"],
    },
    [
      {
        id: "sd-q1",
        question: "Why must webhook handlers be idempotent?",
        options: [
          "To make JSON smaller",
          "Because providers retry deliveries and duplicates must not double-charge or double-activate",
          "To bypass HTTPS",
          "To disable logging",
        ],
        correctIndex: 1,
        explanation: "At-least-once delivery means the same event can arrive multiple times; idempotency ensures safe replay.",
      },
    ],
    ["fastapi", "docker", "postgresql"],
    14
  ),

  // ── 8. CYBERSECURITY ───────────────────────────────────────────────────
  buildSkill(
    "owasp-security",
    "Web Security & OWASP",
    "Cybersecurity",
    "Protect web applications against XSS, SQL injection, IDOR, CSRF, SSRF, broken auth, and secret leakage.",
    [
      "OWASP Top 10 risks and practical code-level defenses",
      "Strict server-side RBAC, ownership checks, and IDOR prevention",
      "Safe URL validation, open-redirect defense, and CORS allowlists",
      "Rate limiting, secure headers, and secret hygiene",
    ],
    ["Basic web/HTTP and backend understanding"],
    "OWASP Top 10 Official Guide",
    "https://owasp.org/www-project-top-ten/",
    {
      title: "Injection, XSS & Output Encoding",
      explanation:
        "Use parameterized SQL queries or ORMs everywhere. Escape untrusted HTML, validate URL schemes strictly (`http:` / `https:` only before `window.open`), and set security headers (`X-Content-Type-Options`, `X-Frame-Options`).",
    },
    {
      title: "Broken Access Control & IDOR Prevention",
      explanation:
        "Never trust `user_id` or `role` supplied by the client. Enforce authentication and resource ownership inside every backend route handler.",
    },
    {
      title: "Concurrency, Secrets & SSRF Hardening",
      explanation:
        "Use row-level locks (`FOR UPDATE`) on financial transitions, compare secrets with constant-time `hmac.compare_digest()`, and block private/loopback IP ranges when fetching user-supplied URLs.",
    },
    [
      {
        title: "Security Code Review Checklist",
        difficulty: "Intermediate",
        prompt: "Audit a sample REST endpoint for IDOR, missing auth, error-trace leaks, and unvalidated URL redirects.",
        hint: "Verify who owns the record and what happens with a missing/invalid Bearer token.",
      },
    ],
    {
      title: "API Threat Model & Hardening Audit",
      description: "Document threats, severity (P0–P3), and verified mitigations for a multi-user SaaS API.",
      deliverables: ["Threat checklist", "Verified auth/RBAC tests", "Safe error responses"],
    },
    [
      {
        id: "sec-q1",
        question: "Why should webhook secrets be compared using `hmac.compare_digest`?",
        options: [
          "It hashes the payload twice",
          "It prevents timing side-channel attacks",
          "It works without importing libraries",
          "It encrypts the HTTP header",
        ],
        correctIndex: 1,
        explanation: "Constant-time comparison avoids leaking prefix match length via response timing.",
      },
    ],
    ["fastapi", "system-design", "docker"],
    10
  ),

  // ── 9. MOBILE DEVELOPMENT ──────────────────────────────────────────────
  buildSkill(
    "flutter",
    "Flutter",
    "Mobile Development",
    "Craft smooth cross-platform iOS, Android, and web apps from one Dart codebase with responsive widgets and state management.",
    [
      "Widget trees, Stateless vs Stateful widgets, and Material 3",
      "Responsive layout constraints (`LayoutBuilder`, `Expanded`, `Flexible`)",
      "Navigation, async HTTP calls, and error/loading states",
      "Clean state management and safe-area handling",
    ],
    ["Basic OOP programming familiarity"],
    "Official Flutter Docs",
    "https://docs.flutter.dev/",
    {
      title: "Widgets, Layout & SafeArea",
      explanation:
        "Everything in Flutter is a widget. Wrap top-level screens in `SafeArea` to avoid notches and gesture bars, and use `Expanded` / `Flexible` inside rows/columns to eliminate overflow errors.",
    },
    {
      title: "Async Data & Error States",
      explanation:
        "Pair `FutureBuilder` or state controllers with explicit loading, empty, and retry states so mobile apps remain resilient on flaky networks.",
    },
    {
      title: "Performance & Release Readiness",
      explanation:
        "Use `const` constructors aggressively, build long lists lazily with `ListView.builder`, and test across small phones (320–360px) before store submission.",
    },
    [
      {
        title: "Responsive Profile & Feed Screen",
        difficulty: "Beginner",
        prompt: "Build a scrollable card feed with a bottom navigation bar that respects SafeArea insets.",
        hint: "Use `ListView.builder` and `BottomNavigationBar`.",
      },
    ],
    {
      title: "Personal Habit Tracker App",
      description: "Create a cross-platform mobile tracker with daily streak state, completion toggles, and local persistence.",
      deliverables: ["Zero overflow warnings", "Clean Material 3 theme", "Tested on small viewport"],
    },
    [
      {
        id: "fl-q1",
        question: "Why use `ListView.builder` instead of `ListView(children: ...)` for long lists?",
        options: [
          "It adds animations automatically",
          "It lazily builds only visible items, saving memory and frame time",
          "It disables scrolling",
          "It requires fewer imports",
        ],
        correctIndex: 1,
        explanation: "Lazy rendering keeps memory low and scrolling smooth at 60/120fps.",
      },
    ],
    ["ui-ux", "javascript", "typescript"],
    12
  ),

  // ── 10. DESIGN ─────────────────────────────────────────────────────────
  buildSkill(
    "ui-ux",
    "UI/UX & Design Systems",
    "Design",
    "Design clean, accessible, high-converting SaaS interfaces with typography hierarchy, spacing grids, and reusable tokens.",
    [
      "Visual hierarchy, typography scales, and whitespace rhythm",
      "Color contrast (WCAG AA), semantic tokens, and restraint",
      "Responsive breakpoints (320px → 1920px) and mobile-first UX",
      "Design systems, states (loading/empty/error), and Figma handoff",
    ],
    ["No prior design experience required"],
    "Material Design 3 & WCAG Guidelines",
    "https://www.w3.org/WAI/WCAG22/quickref/",
    {
      title: "Hierarchy, Grid Rhythm & Restrained Color",
      explanation:
        "Great interfaces feel effortless because every element earns its space. Pair one expressive heading typeface with a highly readable body font, keep an 8pt spacing rhythm, and reserve strong brand color for primary actions.",
    },
    {
      title: "Design Tokens & Component States",
      explanation:
        "Design every interactive component for all states: default, hover, active, focus-visible, disabled, loading, empty, and error. Store colors/radii/type in shared CSS tokens rather than scattered hex codes.",
    },
    {
      title: "Accessibility & Mobile Ergonomics",
      explanation:
        "Keep touch targets at least 44px, maintain ≥ 4.5:1 text contrast, respect `prefers-reduced-motion`, and lock background scroll without layout shift on modals.",
    },
    [
      {
        title: "Audit a Mobile Screen",
        difficulty: "Beginner",
        prompt: "Review any landing page at 375px width and list 5 hierarchy, contrast, or tap-target improvements.",
        hint: "Check headline wrapping, button sizes, and sticky/fixed element overlap.",
      },
    ],
    {
      title: "Mini SaaS Design System",
      description: "Define typography, color, spacing, button, input, card, and modal specs ready for React/Tailwind implementation.",
      deliverables: ["Token table", "WCAG contrast verification", "Mobile & desktop breakpoints"],
    },
    [
      {
        id: "ux-q1",
        question: "What is the minimum WCAG AA contrast ratio for normal body text?",
        options: ["2.0:1", "3.0:1", "4.5:1", "10.0:1"],
        correctIndex: 2,
        explanation: "WCAG AA requires at least 4.5:1 contrast for normal body text (3:1 for large text).",
      },
    ],
    ["react", "nextjs", "flutter"],
    8
  ),
];

export function getSkillBySlug(slug: string): SkillDefinition | undefined {
  return FREE_SKILLS_CATALOG.find((s) => s.slug === slug);
}

export function getSkillsByCategory(category: SkillCategory | "All"): SkillDefinition[] {
  if (category === "All") return FREE_SKILLS_CATALOG;
  return FREE_SKILLS_CATALOG.filter((s) => s.category === category);
}
