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
  | "Design"
  | "Databases"
  | "Cloud Computing"
  | "DevOps & MLOps"
  | "Career & Professional Skills";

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
  "Databases",
  "Cloud Computing",
  "DevOps & MLOps",
  "Career & Professional Skills",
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

  // ── 11. JAVA ───────────────────────────────────────────────────────────
  buildSkill(
    "java",
    "Java",
    "Programming",
    "Build strongly-typed, object-oriented backend services, Android foundations, and interview-ready algorithms with modern Java.",
    [
      "Classes, interfaces, inheritance, and polymorphism",
      "Java Collections Framework (List, Set, Map) & Generics",
      "Streams API, Optional, and functional lambdas",
      "Exception handling, concurrency basics, and JVM memory model",
    ],
    ["Basic programming logic (variables, loops, conditionals)"],
    "Official Java Tutorials (dev.java)",
    "https://dev.java/learn/",
    {
      title: "Types, Classes & Object-Oriented Design",
      explanation:
        "Java programs organize behavior into strongly-typed classes and interfaces. Favor composition over deep inheritance, keep fields `private`, and expose clear constructors and methods that enforce invariants.",
      code: `public record Candidate(String name, int yearsExp) {\n  public boolean isSenior() {\n    return yearsExp >= 5;\n  }\n}`,
      lang: "java",
    },
    {
      title: "Collections, Streams & Null Safety",
      explanation:
        "Use `List`, `Set`, and `Map` via their interface types so implementations stay swappable. Combine `Stream` pipelines with `Optional` to transform data declaratively without risking unexpected `NullPointerException`s.",
      code: `List<String> seniors = candidates.stream()\n  .filter(Candidate::isSenior)\n  .map(Candidate::name)\n  .sorted()\n  .toList();`,
      lang: "java",
    },
    {
      title: "Concurrency & JVM Performance Basics",
      explanation:
        "Understand stack vs. heap allocation, garbage collection pauses, and thread safety. Use `ExecutorService` and immutable records instead of manually managing raw threads and shared mutable state.",
    },
    [
      {
        title: "Word Frequency Counter",
        difficulty: "Beginner",
        prompt: "Given a paragraph string, return a sorted map of each lowercase word and its count using `HashMap` or `Collectors.groupingBy`.",
        hint: "Split on non-word characters and skip empty tokens.",
      },
      {
        title: "Thread-Safe LRU Cache",
        difficulty: "Advanced",
        prompt: "Design a bounded cache using `LinkedHashMap` with access ordering and protect concurrent access cleanly.",
        hint: "Override `removeEldestEntry(Map.Entry<K, V> eldest)`.",
      },
    ],
    {
      title: "CLI Task & Expense Tracker",
      description: "Create a Java application storing typed tasks and expenses with CSV import/export, stream-based summaries, and JUnit tests.",
      deliverables: ["Record/class domain model", "Stream reporting methods", "Unit test suite with JUnit 5"],
    },
    [
      {
        id: "java-q1",
        question: "Which Java collection guarantees unique elements and O(1) average lookup?",
        options: ["ArrayList", "LinkedList", "HashSet", "PriorityQueue"],
        correctIndex: 2,
        explanation: "HashSet backs uniqueness with a hash table, giving O(1) average contains/add/remove.",
      },
    ],
    ["dsa", "system-design", "postgresql"],
    14
  ),

  // ── 12. C PROGRAMMING ──────────────────────────────────────────────────
  buildSkill(
    "c",
    "C Programming",
    "Programming",
    "Master pointers, stack vs. heap memory, structs, and low-level systems thinking that underpins OS kernels and compilers.",
    [
      "Data types, control flow, functions, and header files",
      "Pointers, pointer arithmetic, arrays, and C strings",
      "Dynamic memory (`malloc`, `calloc`, `realloc`, `free`) safely",
      "Structs, file I/O, bitwise operations, and compiler warnings",
    ],
    ["No prior programming experience required"],
    "cppreference — C Standard Reference",
    "https://en.cppreference.com/w/c",
    {
      title: "Variables, Arrays & Pointer Fundamentals",
      explanation:
        "In C, a pointer holds a memory address. Always initialize pointers before dereferencing, check array bounds explicitly, and remember C strings are null-terminated (`'\\0'`).",
      code: `#include <stdio.h>\nint main(void) {\n  int score = 95;\n  int *ptr = &score;\n  printf(\"Value: %d\\n\", *ptr);\n  return 0;\n}`,
      lang: "c",
    },
    {
      title: "Dynamic Memory & Structs",
      explanation:
        "Every `malloc` or `calloc` call must have a matching `free`, and you should always check for `NULL` return values. Pair `struct` definitions with init/destroy helper functions to prevent leaks.",
    },
    {
      title: "Bitwise Ops, Compilation & Debugging",
      explanation:
        "Compile with `-Wall -Wextra -Werror` and use AddressSanitizer (`-fsanitize=address`) during practice to catch buffer overflows and use-after-free bugs immediately.",
    },
    [
      {
        title: "Safe String Length & Copy",
        difficulty: "Beginner",
        prompt: "Implement your own `my_strlen` and bounded `my_strncpy` using pointer arithmetic without reading past the null terminator.",
        hint: "Always ensure the destination buffer ends with `'\\0'`.",
      },
    ],
    {
      title: "Dynamic Contact Directory (CLI)",
      description: "Build a memory-safe contact manager supporting add, search, delete, and binary file save/load with zero leaks under AddressSanitizer.",
      deliverables: ["Modular .h/.c files", "Clean Makefile", "Zero ASan/UBSan errors"],
    },
    [
      {
        id: "c-q1",
        question: "What happens if you allocate memory with `malloc` and never call `free` in a long-running C program?",
        options: ["Compile error", "Automatic garbage collection", "Memory leak", "Stack overflow"],
        correctIndex: 2,
        explanation: "Heap allocations persist until explicitly freed or the process exits, causing memory leaks.",
      },
    ],
    ["cpp", "linux", "dsa"],
    12
  ),

  // ── 13. C++ ────────────────────────────────────────────────────────────
  buildSkill(
    "cpp",
    "C++",
    "Programming",
    "Write fast, modern C++ (C++17/20) with the STL, RAII, smart pointers, and templates for competitive programming and systems roles.",
    [
      "References, const-correctness, and RAII resource safety",
      "STL containers (`vector`, `unordered_map`, `set`, `priority_queue`)",
      "Smart pointers (`unique_ptr`, `shared_ptr`) and move semantics",
      "Algorithms, lambdas, and time/space complexity discipline",
    ],
    ["Basic programming concepts (helpful to know C or Python)"],
    "cppreference — C++ Reference",
    "https://en.cppreference.com/w/",
    {
      title: "Modern C++ Basics & References",
      explanation:
        "Prefer `std::vector` and `std::string` over raw C arrays, pass large objects by `const T&` to avoid unnecessary copies, and use `auto` where types are already obvious.",
      code: `#include <vector>\n#include <algorithm>\nint maxVal(const std::vector<int>& nums) {\n  return *std::max_element(nums.begin(), nums.end());\n}`,
      lang: "cpp",
    },
    {
      title: "RAII & Smart Pointers",
      explanation:
        "Resource Acquisition Is Initialization (RAII) ties memory, files, and locks to object lifetimes. Use `std::unique_ptr` by default and reach for `std::shared_ptr` only when shared ownership is truly required.",
    },
    {
      title: "Move Semantics & STL Performance",
      explanation:
        "Understand cache locality (`std::vector` beats `std::list` for most workloads), `reserve()` to prevent reallocations, and how `std::move` transfers ownership instead of deep-copying.",
    },
    [
      {
        title: "Two-Sum with unordered_map",
        difficulty: "Beginner",
        prompt: "Solve Two-Sum in O(n) average time using `std::unordered_map<int, int>` and return the index pair.",
        hint: "Store each seen value mapped to its index as you iterate once.",
      },
    ],
    {
      title: "Expression Evaluator & Mini Benchmark",
      description: "Implement a stack-based arithmetic evaluator in modern C++20 and benchmark `vector` vs. `list` insertion/traversal.",
      deliverables: ["Zero raw `new`/`delete`", "STL-based evaluator", "Timing comparison report"],
    },
    [
      {
        id: "cpp-q1",
        question: "Which smart pointer expresses exclusive ownership of a heap-allocated object in modern C++?",
        options: ["std::auto_ptr", "std::unique_ptr", "std::weak_ptr", "Raw T*"],
        correctIndex: 1,
        explanation: "std::unique_ptr enforces unique ownership and automatically frees memory when out of scope.",
      },
    ],
    ["dsa", "system-design", "linux"],
    14
  ),

  // ── 14. HTML & CSS ─────────────────────────────────────────────────────
  buildSkill(
    "html-css",
    "HTML & CSS",
    "Web Development",
    "Build semantic, accessible, mobile-first web layouts with modern Flexbox, CSS Grid, custom properties, and responsive typography.",
    [
      "Semantic HTML5 structure, forms, and ARIA accessibility",
      "Box model, Flexbox alignment, and CSS Grid layouts",
      "CSS custom properties (tokens), fluid clamp() type, and media queries",
      "Transitions, focus-visible states, and zero horizontal overflow",
    ],
    ["No prerequisites — ideal starting point for web development"],
    "MDN Web Docs — HTML & CSS",
    "https://developer.mozilla.org/en-US/docs/Learn_web_development",
    {
      title: "Semantic HTML5 & Document Structure",
      explanation:
        "Use `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, and `<footer>` for meaning, not just appearance. Always pair form inputs with `<label>` elements and provide descriptive `alt` text on images.",
      code: `<main>\n  <article class=\"card\">\n    <h2>Frontend Roadmap</h2>\n    <p>Start with semantic HTML and responsive CSS.</p>\n  </article>\n</main>`,
      lang: "html",
    },
    {
      title: "Flexbox & CSS Grid Mastery",
      explanation:
        "Use Flexbox for one-dimensional rows/columns (navbars, button groups) and CSS Grid for two-dimensional page structures (`grid-template-columns: repeat(auto-fit, minmax(260px, 1fr))`).",
      code: `.grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));\n  gap: 1.25rem;\n}`,
      lang: "css",
    },
    {
      title: "Design Tokens & Responsive Polish",
      explanation:
        "Centralize colors, spacing, and typography inside `:root` custom properties. Respect `prefers-reduced-motion`, test down to `320px`, and avoid fixed pixel widths that trigger horizontal scrollbars.",
    },
    [
      {
        title: "Responsive 3-Column Card Grid",
        difficulty: "Beginner",
        prompt: "Build a card grid that collapses smoothly from 3 columns on desktop to 2 on tablet and 1 on mobile without overflowing.",
        hint: "Try `minmax(min(100%, 260px), 1fr)`.",
      },
    ],
    {
      title: "Accessible Personal Portfolio Page",
      description: "Create a single-page responsive portfolio using only semantic HTML5 and modern CSS with keyboard-accessible navigation.",
      deliverables: ["Valid semantic landmarks", "Mobile-first CSS Grid/Flex layout", "WCAG AA contrast check"],
    },
    [
      {
        id: "htmlcss-q1",
        question: "Which CSS layout system is best suited for two-dimensional rows and columns simultaneously?",
        options: ["Flexbox", "CSS Grid", "Floats", "Inline-block"],
        correctIndex: 1,
        explanation: "CSS Grid controls both rows and columns at once, while Flexbox is designed for one axis.",
      },
    ],
    ["javascript", "react", "ui-ux"],
    10
  ),

  // ── 15. NODE.JS ────────────────────────────────────────────────────────
  buildSkill(
    "nodejs",
    "Node.js",
    "Web Development",
    "Build fast, scalable backend APIs, CLIs, and real-time services using JavaScript/TypeScript on the Node.js event loop.",
    [
      "Event loop, non-blocking I/O, and asynchronous patterns",
      "HTTP servers, REST routing, middleware, and error handling",
      "Environment variables, validation, auth middleware, and streams",
      "Testing, structured logging, and graceful production shutdowns",
    ],
    ["Basic JavaScript fundamentals"],
    "Official Node.js Learn Docs",
    "https://nodejs.org/en/learn/getting-started/introduction-to-nodejs",
    {
      title: "The Event Loop & Non-Blocking I/O",
      explanation:
        "Node.js runs JavaScript on a single main thread while offloading I/O to the OS/libuv pool. Never block the event loop with synchronous file reads or heavy CPU loops inside request handlers.",
      code: `import { readFile } from \"node:fs/promises\";\nconst content = await readFile(\"package.json\", \"utf8\");\nconsole.log(JSON.parse(content).name);`,
      lang: "javascript",
    },
    {
      title: "REST APIs, Validation & Error Middleware",
      explanation:
        "Validate every incoming request body, query, and param with a schema library like Zod. Centralize error handling so clients receive clean JSON errors without leaked stack traces.",
    },
    {
      title: "Streams, Security & Production Readiness",
      explanation:
        "Stream large files instead of buffering everything in RAM, configure rate limiting and Helmet security headers, and listen for `SIGTERM` to close database pools cleanly on deploy.",
    },
    [
      {
        title: "Minimal JSON Health & Notes API",
        difficulty: "Intermediate",
        prompt: "Build GET/POST/DELETE endpoints for notes with input validation and proper HTTP status codes (200, 201, 400, 404).",
        hint: "Return 201 Created on POST and 400 Bad Request for missing titles.",
      },
    ],
    {
      title: "URL Shortener REST Service",
      description: "Build a Node.js API that creates short links, validates target URLs against unsafe schemes, redirects cleanly, and tracks click counts.",
      deliverables: ["Validated REST endpoints", "Automated integration tests", "Clean .env.example"],
    },
    [
      {
        id: "node-q1",
        question: "Why should you avoid synchronous `fs.readFileSync` inside a high-traffic HTTP route?",
        options: ["It corrupts JSON", "It blocks the event loop for all concurrent requests", "It disables HTTPS", "It only works on Windows"],
        correctIndex: 1,
        explanation: "Synchronous I/O stalls the single JS thread until complete, delaying every other request.",
      },
    ],
    ["typescript", "postgresql", "docker"],
    12
  ),

  // ── 16. POSTGRESQL ─────────────────────────────────────────────────────
  buildSkill(
    "postgresql",
    "PostgreSQL",
    "Databases",
    "Design reliable relational schemas, write fast indexed queries, use JSONB, and handle transactions safely in production Postgres.",
    [
      "Relational modeling, primary/foreign keys, and constraints",
      "B-Tree, GIN, and composite indexes with EXPLAIN ANALYZE",
      "Transactions, isolation levels, and row-level locking (`FOR UPDATE`)",
      "Window functions, CTEs, JSONB, and Row-Level Security (RLS)",
    ],
    ["Basic SQL (SELECT, INSERT, UPDATE, JOIN)"],
    "Official PostgreSQL Documentation",
    "https://www.postgresql.org/docs/current/tutorial.html",
    {
      title: "Strong Schemas & Constraints",
      explanation:
        "Push integrity rules into the database: `NOT NULL`, `UNIQUE`, `CHECK`, and `FOREIGN KEY` constraints stop bad data even when multiple services or scripts write concurrently.",
      code: `CREATE TABLE orders (\n  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),\n  user_id uuid NOT NULL,\n  amount_cents integer NOT NULL CHECK (amount_cents >= 0),\n  created_at timestamptz NOT NULL DEFAULT now()\n);`,
      lang: "sql",
    },
    {
      title: "Query Plans & Effective Indexing",
      explanation:
        "Always inspect slow queries with `EXPLAIN (ANALYZE, BUFFERS)`. Add composite indexes with equality columns first and range/order columns last, and index foreign keys used in joins or deletes.",
    },
    {
      title: "Transactions & Concurrency Safety",
      explanation:
        "Use `SELECT ... FOR UPDATE` inside a transaction before updating wallet balances, seats, or payment approvals so concurrent requests cannot double-spend or create race conditions.",
    },
    [
      {
        title: "Top 3 Products Per Category",
        difficulty: "Intermediate",
        prompt: "Write a query using `ROW_NUMBER() OVER (PARTITION BY category ORDER BY revenue DESC)` to return the top 3 items per category.",
        hint: "Wrap the window query in a CTE and filter `rn <= 3`.",
      },
    ],
    {
      title: "Multi-Tenant SaaS Schema",
      description: "Design a Postgres schema with organizations, members, billing records, constraints, indexes, and an EXPLAIN ANALYZE verification note.",
      deliverables: ["Normalized SQL migration", "Composite index plan", "Safe transaction example"],
    },
    [
      {
        id: "pg-q1",
        question: "Which PostgreSQL command shows both the planned and actual execution timing of a query?",
        options: ["DESCRIBE QUERY", "EXPLAIN ANALYZE", "SHOW STATUS", "AUDIT PLAN"],
        correctIndex: 1,
        explanation: "EXPLAIN ANALYZE actually executes the query and reports real row counts and timings per node.",
      },
    ],
    ["sql", "fastapi", "system-design"],
    10
  ),

  // ── 17. MONGODB ────────────────────────────────────────────────────────
  buildSkill(
    "mongodb",
    "MongoDB",
    "Databases",
    "Model flexible document data, build fast aggregation pipelines, and index collections safely in MongoDB.",
    [
      "Embedding vs. referencing patterns for document schemas",
      "CRUD operations, atomic updates (`$set`, `$inc`, `$addToSet`)",
      "Aggregation pipelines (`$match`, `$group`, `$lookup`, `$project`)",
      "Single-field, compound, and TTL indexes for query speed",
    ],
    ["Basic JSON and JavaScript familiarity"],
    "Official MongoDB Manual",
    "https://www.mongodb.com/docs/manual/",
    {
      title: "Document Modeling: Embed vs. Reference",
      explanation:
        "Embed data that is always read together and bounded in size (like an invoice's line items). Reference data that grows unboundedly or is shared across many documents (like user accounts or audit logs).",
      code: `db.orders.insertOne({\n  userId: \"u_101\",\n  status: \"paid\",\n  items: [{ sku: \"BK-1\", qty: 1, price: 499 }]\n});`,
      lang: "javascript",
    },
    {
      title: "Aggregation Pipelines",
      explanation:
        "Chain stages in order: place `$match` and `$project` as early as possible so MongoDB uses indexes and passes fewer documents to `$group` or `$sort`.",
    },
    {
      title: "Indexes, TTL & Performance Hygiene",
      explanation:
        "Use `explain(\"executionStats\")` to spot full collection scans (`COLLSCAN`). Add TTL indexes on temporary session or OTP documents so expired records clean themselves up automatically.",
    },
    [
      {
        title: "Monthly Revenue Pipeline",
        difficulty: "Intermediate",
        prompt: "Write an aggregation pipeline grouping paid orders by month and summing total revenue.",
        hint: "Start with `{ $match: { status: \"paid\" } }` before `$group`.",
      },
    ],
    {
      title: "Analytics Event Store",
      description: "Design a MongoDB collection with a 90-day TTL index, compound query index, and aggregation pipeline for daily active users.",
      deliverables: ["Schema rationale", "Index definitions", "Aggregation pipeline script"],
    },
    [
      {
        id: "mongo-q1",
        question: "Why should `$match` generally be placed at the start of a MongoDB aggregation pipeline?",
        options: ["It sorts results alphabetically", "It reduces documents early and enables index use", "It disables validation", "It is required by syntax"],
        correctIndex: 1,
        explanation: "Filtering early shrinks the working set and lets MongoDB satisfy `$match` with an index.",
      },
    ],
    ["nodejs", "redis", "system-design"],
    8
  ),

  // ── 18. REDIS ──────────────────────────────────────────────────────────
  buildSkill(
    "redis",
    "Redis",
    "Databases",
    "Speed up applications with in-memory caching, rate limiting, session stores, pub/sub, and atomic counters using Redis.",
    [
      "Core data structures: Strings, Hashes, Lists, Sets, Sorted Sets",
      "Cache-aside pattern, TTLs, and invalidation discipline",
      "Fixed/sliding window rate limiting and distributed locks",
      "Persistence trade-offs (RDB vs. AOF) and eviction policies",
    ],
    ["Basic backend API or database experience"],
    "Official Redis Documentation",
    "https://redis.io/docs/latest/",
    {
      title: "Data Structures & TTLs",
      explanation:
        "Redis keeps data in memory for sub-millisecond reads. Always attach an expiration (`EX` / `EXPIRE`) to cache keys so memory stays bounded.",
      code: `SET user:42:profile '{\"name\":\"Ada\"}' EX 300\nINCR ratelimit:ip:127.0.0.1\nEXPIRE ratelimit:ip:127.0.0.1 60`,
      lang: "bash",
    },
    {
      title: "Cache-Aside & Stampede Prevention",
      explanation:
        "Check Redis first; on a miss, query the primary DB, populate Redis with a TTL (plus small random jitter), and return the value. Invalidate keys explicitly after writes.",
    },
    {
      title: "Sorted Sets, Rate Limits & Pub/Sub",
      explanation:
        "Sorted Sets (`ZADD`, `ZRANGE`) power real-time leaderboards and sliding-window rate limiters cleanly in O(log n) time.",
    },
    [
      {
        title: "API Rate Limiter Design",
        difficulty: "Intermediate",
        prompt: "Outline a per-user 60-requests/minute limiter using `INCR` and `EXPIRE` (or a sliding-window sorted set).",
        hint: "Return HTTP 429 when the counter exceeds the threshold.",
      },
    ],
    {
      title: "Cached Leaderboard Service",
      description: "Build a small script or endpoint using Redis Sorted Sets to record scores and fetch the top 10 users with rank lookup.",
      deliverables: ["Key naming convention", "TTL strategy", "Leaderboard demo script"],
    },
    [
      {
        id: "redis-q1",
        question: "Which Redis data structure is ideal for maintaining a real-time ranked leaderboard?",
        options: ["String", "Sorted Set", "HyperLogLog", "List"],
        correctIndex: 1,
        explanation: "Sorted Sets store unique members ordered by a numeric score with fast range queries.",
      },
    ],
    ["nodejs", "fastapi", "system-design"],
    6
  ),

  // ── 19. LINUX ──────────────────────────────────────────────────────────
  buildSkill(
    "linux",
    "Linux & Shell",
    "Cloud & DevOps",
    "Navigate servers confidently with Bash commands, permissions, processes, systemd, networking checks, and SSH hygiene.",
    [
      "File system navigation, pipes, redirection, `grep`, `awk`, `find`",
      "Users, groups, `chmod`/`chown`, and least-privilege permissions",
      "Process monitoring (`ps`, `top`, `kill`), disk/RAM, and logs (`journalctl`)",
      "Networking basics (`curl`, `ss`, DNS lookup) and SSH key auth",
    ],
    ["No prior Linux experience required"],
    "Linux Command Line (linuxjourney.com)",
    "https://linuxjourney.com/",
    {
      title: "Files, Pipes & Text Processing",
      explanation:
        "Combine small single-purpose commands using pipes (`|`) to inspect logs, filter errors, and automate repetitive developer tasks.",
      code: `grep -i \"error\" app.log | tail -n 20\nfind . -name \"*.ts\" -not -path \"*/node_modules/*\" | wc -l`,
      lang: "bash",
    },
    {
      title: "Permissions & Processes",
      explanation:
        "Read permission strings (`rwxr-xr-x`) as owner/group/other. Never `chmod 777` production files—grant the minimum access needed and inspect active listeners with `ss -tulpn`.",
    },
    {
      title: "Shell Scripting & Debugging Servers",
      explanation:
        "Start scripts with `set -euo pipefail` so failures stop immediately instead of cascading. Check CPU, memory (`free -h`), disk (`df -h`), and service logs first when debugging outages.",
    },
    [
      {
        title: "Log Error Summary One-Liner",
        difficulty: "Beginner",
        prompt: "Write a pipeline that counts unique HTTP 5xx lines in an access log and prints the top 5 offenders.",
        hint: "Chain `grep`, `sort`, `uniq -c`, `sort -rn`, and `head -n 5`.",
      },
    ],
    {
      title: "Server Health Check Script",
      description: "Create a safe Bash script that reports disk usage, free RAM, listening ports, and alerts if disk usage exceeds 85%.",
      deliverables: ["Executable `.sh` script", "`set -euo pipefail` safety", "README with sample output"],
    },
    [
      {
        id: "linux-q1",
        question: "What does `set -euo pipefail` accomplish at the top of a Bash script?",
        options: ["Runs commands in parallel", "Exits on errors, unset variables, and failed pipeline stages", "Disables file permissions", "Enables root privileges"],
        correctIndex: 1,
        explanation: "It prevents silent failures by aborting on errors, undefined variables, or mid-pipe failures.",
      },
    ],
    ["docker", "kubernetes", "aws"],
    10
  ),

  // ── 20. GIT & GITHUB ───────────────────────────────────────────────────
  buildSkill(
    "git-github",
    "Git & GitHub",
    "Software Engineering",
    "Collaborate cleanly with branches, meaningful commits, pull requests, conflict resolution, and GitHub Actions basics.",
    [
      "Staging, atomic commits, diffs, and reading history (`git log`)",
      "Branching, rebasing vs. merging, and resolving merge conflicts",
      "Pull Requests, code reviews, `.gitignore`, and secret safety",
      "Recovering mistakes safely (`git restore`, `revert`, `reflog`)",
    ],
    ["No prerequisites — essential for every developer"],
    "Official Pro Git Book (Free)",
    "https://git-scm.com/book/en/v2",
    {
      title: "Clean Commits & Branching Workflow",
      explanation:
        "Make small, focused commits that explain *why* a change was made. Always work on a feature branch rather than committing directly to `main`.",
      code: `git switch -c feat/job-filter\ngit add frontend/src/components/jobs/\ngit commit -m \"Add country filter to jobs search\"\ngit push -u origin feat/job-filter`,
      lang: "bash",
    },
    {
      title: "Merging, Rebasing & Conflict Resolution",
      explanation:
        "Resolve conflicts by reading both `HEAD` and incoming blocks carefully, running tests after editing, and completing the merge/rebase. Never force-push shared branches like `main`.",
    },
    {
      title: "Safe Recovery & Secret Hygiene",
      explanation:
        "Use `git revert` to undo already-pushed commits safely. Keep `.env` files in `.gitignore` and run secret checks before pushing—removing a key in a later commit does not erase it from history.",
    },
    [
      {
        title: "Resolve a Simulated Merge Conflict",
        difficulty: "Beginner",
        prompt: "Create two branches modifying the same line of a file, merge them, resolve the conflict cleanly, and verify with `git log --graph`.",
        hint: "Remove all `<<<<<<<`, `=======`, and `>>>>>>>` markers.",
      },
    ],
    {
      title: "Open-Source PR Workflow Demo",
      description: "Create a repo with branch protection notes, a PR template, a clean `.gitignore`, and a GitHub Action running tests on every PR.",
      deliverables: ["`.gitignore` & PR template", "Feature branch PR history", "CI workflow YAML"],
    },
    [
      {
        id: "git-q1",
        question: "Which command safely undoes a commit that has already been pushed to a shared branch?",
        options: ["git reset --hard", "git revert <commit>", "git clean -fd", "git push --force"],
        correctIndex: 1,
        explanation: "git revert creates a new inverse commit without rewriting shared history.",
      },
    ],
    ["linux", "docker", "typescript"],
    6
  ),

  // ── 21. KUBERNETES ─────────────────────────────────────────────────────
  buildSkill(
    "kubernetes",
    "Kubernetes",
    "Cloud & DevOps",
    "Orchestrate containerized services with Pods, Deployments, Services, ConfigMaps, Secrets, and health probes.",
    [
      "Cluster architecture: Control Plane, Nodes, Pods, Namespaces",
      "Deployments, rolling updates, rollbacks, and resource limits",
      "Services, Ingress, ConfigMaps, and Kubernetes Secrets",
      "Readiness/liveness probes, autoscaling (HPA), and debugging",
    ],
    ["Docker container fundamentals and basic Linux CLI"],
    "Official Kubernetes Documentation",
    "https://kubernetes.io/docs/tutorials/kubernetes-basics/",
    {
      title: "Pods, Deployments & Services",
      explanation:
        "Never run lone Pods in production—manage them with a Deployment so Kubernetes restarts crashes and performs zero-downtime rolling updates behind a stable Service.",
      code: `apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: web-api\nspec:\n  replicas: 2\n  selector:\n    matchLabels: { app: web-api }`,
      lang: "yaml",
    },
    {
      title: "Probes, Requests & Limits",
      explanation:
        "Configure `readinessProbe` so traffic only reaches ready containers, `livenessProbe` to recover deadlocks, and CPU/memory `requests`/`limits` so one noisy app cannot starve the node.",
    },
    {
      title: "Debugging & Zero-Downtime Ops",
      explanation:
        "Follow the triage loop: `kubectl get pods`, `kubectl describe pod <name>`, `kubectl logs <name> --previous`. Always separate non-sensitive ConfigMaps from Secrets.",
    },
    [
      {
        title: "Write a Hardened Deployment Manifest",
        difficulty: "Intermediate",
        prompt: "Author a Deployment YAML with 2 replicas, non-root `securityContext`, resource limits, and a `/health` readiness probe.",
        hint: "Use `runAsNonRoot: true` and `readOnlyRootFilesystem: true` where possible.",
      },
    ],
    {
      title: "Two-Service App on Local Kind/Minikube",
      description: "Deploy a frontend + API with Service discovery, ConfigMap env vars, probes, and verify a rolling update with zero downtime.",
      deliverables: ["Deployment & Service YAMLs", "Health probe verification", "Rollback demo notes"],
    },
    [
      {
        id: "k8s-q1",
        question: "Which probe tells Kubernetes whether a Pod is ready to receive Service traffic?",
        options: ["startupProbe", "readinessProbe", "livenessProbe", "metricsProbe"],
        correctIndex: 1,
        explanation: "A failing readinessProbe removes the Pod from Service endpoints without restarting it.",
      },
    ],
    ["docker", "aws", "linux"],
    12
  ),

  // ── 22. AWS FUNDAMENTALS ───────────────────────────────────────────────
  buildSkill(
    "aws",
    "AWS Fundamentals",
    "Cloud Computing",
    "Understand core AWS building blocks—IAM, VPC, S3, EC2, RDS, Lambda, and CloudWatch—with cost and security best practices.",
    [
      "IAM least privilege, roles vs. access keys, and MFA hygiene",
      "Networking basics: VPC, public/private subnets, security groups",
      "Compute & storage: S3, EC2, ECS/Fargate, RDS, and Lambda",
      "Observability, backups, and billing/free-tier guardrails",
    ],
    ["Basic Linux and web application architecture"],
    "AWS Skill Builder & Docs",
    "https://docs.aws.amazon.com/",
    {
      title: "IAM & Security First",
      explanation:
        "Lock down the root account with MFA and never use root access keys. Use IAM Roles for compute services instead of embedding static credentials in code or `.env` files.",
    },
    {
      title: "S3, EC2, RDS & Serverless Choices",
      explanation:
        "Serve static assets and uploads via private S3 buckets + CloudFront. Run relational databases on managed RDS in private subnets, and choose Lambda/Fargate for elastic workloads with low ops overhead.",
    },
    {
      title: "Cost Guardrails & Observability",
      explanation:
        "Set AWS Budgets alerts on day one, tag every resource by environment, enable CloudWatch logs/alarms, and keep automated database backups enabled.",
    },
    [
      {
        title: "Design a Secure S3 Upload Flow",
        difficulty: "Intermediate",
        prompt: "Sketch how a web app uploads user PDFs directly to a private S3 bucket using short-lived pre-signed URLs.",
        hint: "Enforce file size, MIME type, and expiry on the backend before signing.",
      },
    ],
    {
      title: "Production Web Architecture Diagram",
      description: "Design a cost-aware AWS architecture for a Next.js + FastAPI + Postgres SaaS including VPC subnets, IAM roles, and billing alerts.",
      deliverables: ["Architecture diagram", "IAM least-privilege checklist", "Cost estimate notes"],
    },
    [
      {
        id: "aws-q1",
        question: "What is the safest way for an EC2 instance or container to call S3 without hardcoding secrets?",
        options: ["Put keys in GitHub", "Attach an IAM Role", "Email keys to developers", "Make the bucket public"],
        correctIndex: 1,
        explanation: "IAM Roles provide automatically rotated, temporary credentials to the compute resource.",
      },
    ],
    ["docker", "kubernetes", "system-design"],
    10
  ),

  // ── 23. FIGMA ──────────────────────────────────────────────────────────
  buildSkill(
    "figma",
    "Figma",
    "Design",
    "Design responsive UI mockups, reusable Auto Layout components, variables, and interactive prototypes ready for engineering handoff.",
    [
      "Frames, constraints, and responsive Auto Layout",
      "Components, variants, and boolean/text properties",
      "Color, spacing, and typography Variables (design tokens)",
      "Interactive prototyping and clean developer handoff",
    ],
    ["No prior design tool experience needed"],
    "Official Figma Learn Help Center",
    "https://help.figma.com/hc/en-us/categories/360002042553-Figma-Design",
    {
      title: "Auto Layout & Responsive Frames",
      explanation:
        "Auto Layout mimics CSS Flexbox inside Figma. Use `Fill container`, `Hug contents`, and consistent gap/padding tokens so cards and buttons adapt automatically when copy grows.",
    },
    {
      title: "Components, Variants & Variables",
      explanation:
        "Build one master Button or Input component with variants for `state` (default, hover, disabled) and `size` (sm, md, lg). Bind colors and spacing to Variables so themes switch effortlessly.",
    },
    {
      title: "Handoff & Accessibility Specs",
      explanation:
        "Name layers clearly, organize pages (`Foundations`, `Components`, `Screens`), annotate mobile/tablet/desktop breakpoints, and verify contrast before handing off to developers.",
    },
    [
      {
        title: "Build a Multi-State Button Component",
        difficulty: "Beginner",
        prompt: "Create an Auto Layout button component with Primary/Secondary variants and Default/Hover/Disabled states.",
        hint: "Use consistent horizontal padding and 44px minimum touch height on mobile.",
      },
    ],
    {
      title: "Mobile + Desktop Landing Page Kit",
      description: "Design a hero, feature grid, pricing table, and footer using shared Figma Variables and reusable components.",
      deliverables: ["Color & type variables", "Reusable component sheet", "Clickable prototype"],
    },
    [
      {
        id: "figma-q1",
        question: "Which Figma feature works similarly to CSS Flexbox for automatic spacing and resizing?",
        options: ["Slices", "Auto Layout", "Masks", "Union"],
        correctIndex: 1,
        explanation: "Auto Layout arranges frames horizontally or vertically with dynamic padding, gap, and sizing.",
      },
    ],
    ["ui-ux", "html-css", "react"],
    8
  ),

  // ── 24. PROFESSIONAL COMMUNICATION ─────────────────────────────────────
  buildSkill(
    "communication",
    "Professional Communication",
    "Career & Professional Skills",
    "Communicate ideas clearly in interviews, engineering standups, emails, and presentations using structured storytelling.",
    [
      "Structuring answers clearly with STAR (Situation, Task, Action, Result)",
      "Crisp written updates: BLUF (Bottom Line Up Front)",
      "Active listening, clarifying questions, and technical trade-off framing",
      "Handling feedback, disagreement, and stakeholder alignment calmly",
    ],
    ["No prerequisites — valuable for every career role"],
    "Harvard Business Review — Communication Guides",
    "https://hbr.org/topic/subject/communication",
    {
      title: "BLUF: Lead With the Point",
      explanation:
        "In busy workplaces and interviews, state your conclusion first, then support it with 2–3 concise reasons and concrete evidence. Respect your listener's time.",
    },
    {
      title: "STAR Storytelling for Behavioral Interviews",
      explanation:
        "Describe the **Situation** in one sentence, your specific **Task**, the concrete **Actions** you personally took, and the measurable **Result** (or what you learned).",
    },
    {
      title: "Explaining Technical Trade-Offs to Non-Experts",
      explanation:
        "Translate jargon into user impact, time, risk, and cost. Offer a clear recommendation alongside one realistic alternative so leaders can decide quickly.",
    },
    [
      {
        title: "Write a 60-Second Project Pitch",
        difficulty: "Beginner",
        prompt: "Draft a concise summary of one project you built covering problem, your contribution, tech used, and outcome.",
        hint: "Keep it under 150 words and read it aloud once.",
      },
    ],
    {
      title: "Personal Interview Story Bank",
      description: "Prepare 6 structured STAR stories covering ownership, conflict, debugging under pressure, learning quickly, teamwork, and failure.",
      deliverables: ["6 STAR outlines", "1-minute self-introduction", "Email follow-up template"],
    },
    [
      {
        id: "comm-q1",
        question: "What does the 'A' stand for in the STAR behavioral interview framework?",
        options: ["Assumption", "Action", "Achievement", "Authority"],
        correctIndex: 1,
        explanation: "STAR stands for Situation, Task, Action (your specific steps), and Result.",
      },
    ],
    ["interview-resume", "system-design", "ui-ux"],
    6
  ),

  // ── 25. INTERVIEW & RESUME MASTERY ─────────────────────────────────────
  buildSkill(
    "interview-resume",
    "Interview & Resume Mastery",
    "Career & Professional Skills",
    "Turn real projects and skills into an ATS-friendly resume and prepare systematically for screening, technical, and HR rounds.",
    [
      "Writing truthful, evidence-backed resume bullets with clear impact",
      "Tailoring keywords naturally to a job description without stuffing",
      "Structuring a 4-week interview prep plan across rounds",
      "Asking sharp reverse-interview questions and following up professionally",
    ],
    ["At least one project, internship, or academic experience to highlight"],
    "Hirevix Resume & ATS Guide",
    "https://hirevix.vercel.app/resume",
    {
      title: "Action + Context + Outcome Bullets",
      explanation:
        "Strong resume bullets start with a clear action verb, specify the tool or scope, and end with a verifiable outcome. Never fabricate metrics—if a number isn't known, describe the real qualitative improvement instead.",
    },
    {
      title: "ATS Readability & Keyword Alignment",
      explanation:
        "Use standard section headings (Experience, Projects, Skills, Education), single-column or clean parseable layouts, and plain text for contact details so applicant tracking systems read every line accurately.",
    },
    {
      title: "End-to-End Recruitment Round Strategy",
      explanation:
        "Map each role's interview loop: recruiter screen (story & fit), technical assessment (core skills), deep-dive/system design (trade-offs), and final round (values & growth). Debrief after every interview to close weak spots.",
    },
    [
      {
        title: "Rewrite 3 Weak Resume Bullets",
        difficulty: "Beginner",
        prompt: "Take 3 generic 'Responsible for...' bullets and rewrite them with clear action, tools used, and truthful outcomes.",
        hint: "Drop filler words and make your personal contribution unmistakable.",
      },
    ],
    {
      title: "Job-Ready Application Kit",
      description: "Assemble one tailored 1-page ATS resume, a role-specific study checklist, and 5 thoughtful questions to ask interviewers.",
      deliverables: ["1-page clean resume", "Target-role keyword map", "Post-interview debrief template"],
    },
    [
      {
        id: "ir-q1",
        question: "What makes a resume bullet both ATS-friendly and credible to a human recruiter?",
        options: ["Keyword repetition in white text", "Action verb, specific tool/scope, and truthful outcome", "Decorative rating bars for skills", "Three-page autobiography"],
        correctIndex: 1,
        explanation: "Clear, truthful action-context-outcome bullets parse cleanly and show real evidence.",
      },
    ],
    ["communication", "dsa", "system-design"],
    6
  ),
];

export function getSkillBySlug(slug: string): SkillDefinition | undefined {
  return FREE_SKILLS_CATALOG.find((s) => s.slug === slug);
}

export function getSkillsByCategory(category: SkillCategory | "All"): SkillDefinition[] {
  if (category === "All") return FREE_SKILLS_CATALOG;
  return FREE_SKILLS_CATALOG.filter((s) => s.category === category);
}
