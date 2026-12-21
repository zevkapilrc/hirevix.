import { NextRequest, NextResponse } from "next/server";
import { INTERVIEW_QUESTIONS_CATALOG } from "@/src/modules/interview/data/interviewQuestionsCatalog";
import type { InterviewQuestion } from "@/src/modules/interview/types";

export const dynamic = "force-dynamic";

const BACKEND_URL =
  process.env.BACKEND_API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://127.0.0.1:8000";

interface CacheEntry {
  questions: InterviewQuestion[];
  sources: Array<{ name: string; count: number; status: "live" | "cached" | "fallback"; url?: string }>;
  fetchedAt: string;
  expiresAt: number;
}

const QUESTION_CACHE = new Map<string, CacheEntry>();
const CACHE_TTL_MS = 10 * 60 * 1000;

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/\s+/g, " ")
    .trim();
}

function cleanMarkdownQuestion(raw: string): string {
  return raw
    .replace(/^#+\s*/, "")
    .replace(/^\d+[\.)]\s*/, "")
    .replace(/^[-*]\s*/, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_`]/g, "")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function inferDifficulty(text: string, fallback: "Easy" | "Medium" | "Hard" = "Medium"): "Easy" | "Medium" | "Hard" {
  const lower = text.toLowerCase();
  if (
    lower.includes("distributed") ||
    lower.includes("consensus") ||
    lower.includes("sharding") ||
    lower.includes("architecture") ||
    lower.includes("scale") ||
    lower.includes("concurrency") ||
    lower.includes("deadlock") ||
    lower.includes("throughput") ||
    lower.includes("design a")
  ) {
    return "Hard";
  }
  if (
    lower.includes("what is") ||
    lower.includes("difference between") ||
    lower.includes("explain") ||
    lower.includes("introduce")
  ) {
    return "Easy";
  }
  return fallback;
}

function inferSkillsFromQuestion(question: string, category: string): string[] {
  const lower = question.toLowerCase();
  const skills: string[] = [];
  const keywordMap: Array<[string, string]> = [
    ["react", "React Architecture"],
    ["hook", "React Hooks & Lifecycle"],
    ["state", "State Management"],
    ["closure", "Lexical Scope & Closures"],
    ["async", "Asynchronous Execution"],
    ["promise", "Promises & Event Loop"],
    ["cache", "Caching & Eviction"],
    ["redis", "Redis / In-Memory Store"],
    ["sql", "Query Optimization & Indexing"],
    ["database", "Database Partitioning"],
    ["docker", "Containers & Runtime"],
    ["kubernetes", "Orchestration & Scaling"],
    ["api", "API Contract & Rate Limiting"],
    ["rag", "Retrieval-Augmented Generation"],
    ["llm", "LLM Evaluation & Latency"],
    ["transformer", "Attention & Transformers"],
    ["conflict", "Stakeholder Alignment"],
    ["deadline", "Prioritization & Execution"],
    ["mistake", "Accountability & Post-Mortem"],
    ["team", "Cross-Functional Leadership"],
    ["design", "System Architecture & Trade-offs"],
    ["scale", "Horizontal Scaling & SLA"],
    ["security", "Auth & Security Hardening"],
    ["test", "Automated Verification"],
  ];

  for (const [needle, label] of keywordMap) {
    if (lower.includes(needle) && !skills.includes(label)) {
      skills.push(label);
    }
  }

  if (skills.length === 0) {
    if (category === "Behavioral" || category === "HR & Culture") {
      return ["STAR Structure", "Quantifiable Impact", "Ownership"];
    }
    if (category === "System Design") {
      return ["Scalability Trade-offs", "Fault Tolerance", "Capacity Planning"];
    }
    if (category === "Coding") {
      return ["Time & Space Complexity", "Data Structures", "Edge Case Coverage"];
    }
    return ["Core Fundamentals", "Practical Trade-offs", "Production Readiness"];
  }

  return skills.slice(0, 4);
}

function normalizeCategory(rawCat: string): string {
  const lower = rawCat.toLowerCase();
  if (lower.includes("system") || lower.includes("arch")) return "System Design";
  if (lower.includes("behav") || lower.includes("star")) return "Behavioral";
  if (lower.includes("hr") || lower.includes("culture") || lower.includes("lead")) return "HR & Culture";
  if (lower.includes("cod") || lower.includes("dsa") || lower.includes("algo")) return "Coding";
  if (lower.includes("ai") || lower.includes("ml") || lower.includes("gen") || lower.includes("llm")) return "AI & GenAI";
  if (lower.includes("sql") || lower.includes("data")) return "Databases & SQL";
  if (lower.includes("cloud") || lower.includes("devops") || lower.includes("docker")) return "Cloud & DevOps";
  return "Technical";
}

function mapCategoryToTags(category: string, role: string): { stackTag: string; ghSources: Array<{ url: string; category: string; topic: string; companyTags: string[]; roleTags: string[]; sourceName: string }> } {
  const catLower = category.toLowerCase();
  const roleLower = role.toLowerCase();

  const reactSource = {
    url: "https://raw.githubusercontent.com/sudheerj/reactjs-interview-questions/master/README.md",
    category: "Technical",
    topic: "React & Modern Frontend",
    companyTags: ["Meta", "Vercel", "Airbnb", "Stripe"],
    roleTags: ["Frontend Engineer", "Full Stack", "Software Engineer"],
    sourceName: "GitHub: sudheerj/reactjs-interview-questions",
  };
  const jsSource = {
    url: "https://raw.githubusercontent.com/h5bp/Front-end-Developer-Interview-Questions/main/src/questions/javascript-questions.md",
    category: "Technical",
    topic: "JavaScript Runtime & Web",
    companyTags: ["Google", "Meta", "Shopify", "Atlassian"],
    roleTags: ["Frontend Engineer", "Full Stack", "Software Engineer"],
    sourceName: "GitHub: h5bp/Front-end-Developer-Interview-Questions",
  };
  const behavioralSource = {
    url: "https://raw.githubusercontent.com/yangshun/tech-interview-handbook/main/apps/website/contents/behavioral-interview-questions.md",
    category: "Behavioral",
    topic: "STAR Leadership & Ownership",
    companyTags: ["Amazon", "Google", "Microsoft", "Stripe"],
    roleTags: ["All Roles", "Software Engineer", "AI Engineer", "Engineering Manager"],
    sourceName: "GitHub: yangshun/tech-interview-handbook",
  };
  const systemDesignSource = {
    url: "https://raw.githubusercontent.com/donnemartin/system-design-primer/master/README.md",
    category: "System Design",
    topic: "Distributed Systems & Architecture",
    companyTags: ["Google", "Amazon", "Netflix", "Uber"],
    roleTags: ["Backend Engineer", "Software Engineer", "AI Engineer", "Full Stack"],
    sourceName: "GitHub: donnemartin/system-design-primer",
  };
  const backendArchitectureSource = {
    url: "https://raw.githubusercontent.com/CheckCoder/system-design-interview/main/README.md",
    category: "System Design",
    topic: "Scalable Architecture",
    companyTags: ["Google", "Meta", "Uber", "Stripe"],
    roleTags: ["Backend Engineer", "Software Engineer", "System Architect"],
    sourceName: "GitHub: system-design-interview",
  };

  if (catLower.includes("behav") || catLower.includes("hr")) {
    return { stackTag: "software-engineering", ghSources: [behavioralSource, jsSource] };
  }
  if (catLower.includes("system")) {
    return { stackTag: "system-architecture", ghSources: [systemDesignSource, reactSource] };
  }
  if (roleLower.includes("ai") || roleLower.includes("ml") || roleLower.includes("data") || catLower.includes("ai")) {
    return { stackTag: "machine-learning", ghSources: [systemDesignSource, behavioralSource, reactSource] };
  }
  if (roleLower.includes("front") || catLower.includes("front") || catLower.includes("oop")) {
    return { stackTag: "reactjs", ghSources: [reactSource, jsSource] };
  }
  return { stackTag: "python", ghSources: [reactSource, behavioralSource, systemDesignSource, backendArchitectureSource].slice(0, 3) };
}

async function fetchGitHubMarkdownQuestions(
  source: { url: string; category: string; topic: string; companyTags: string[]; roleTags: string[]; sourceName: string },
  maxCount: number,
  fetchedAt: string
): Promise<InterviewQuestion[]> {
  try {
    const res = await fetch(source.url, {
      headers: { "User-Agent": "Hirevix-Interview-Simulator/3.0" },
      signal: AbortSignal.timeout(3500),
    });
    if (!res.ok) return [];
    const text = await res.text();
    const lines = text.split(/\r?\n/);
    const extracted: string[] = [];

    for (const rawLine of lines) {
      const trimmed = rawLine.trim();
      const isHeadingQuestion =
        /^#{2,4}\s+\d*\.*\s*.+\?$/.test(trimmed) ||
        /^-\s+.+\?$/.test(trimmed) ||
        /^\*\s+.+\?$/.test(trimmed) ||
        /^\d+\.\s+\*\*.+\?\*\*/.test(trimmed) ||
        /^#{2,4}\s+Design\s+(a|an|the)\s+.{15,}$/i.test(trimmed);

      if (!isHeadingQuestion) continue;
      let cleaned = cleanMarkdownQuestion(trimmed);
      if (/^Design\s+/i.test(cleaned) && !cleaned.endsWith("?")) {
        cleaned = `${cleaned} — walk through architecture, scale estimates, and trade-offs?`;
      }
      if (
        cleaned.length < 34 ||
        cleaned.length > 220 ||
        /back to top|table of contents|license|contribut|sponsor|translation|who is going|how are they going|how many users|what does the system do|expected read to write|belong anywhere|unlimited budget|best gift|buy one gift|would you go\?|remove from the airbnb/i.test(
          cleaned
        )
      ) {
        continue;
      }
      if (!extracted.includes(cleaned)) {
        extracted.push(cleaned);
      }
      if (extracted.length >= maxCount * 2) break;
    }

    return extracted.slice(0, maxCount).map((qText, idx) => {
      const difficulty = inferDifficulty(qText, source.category === "System Design" ? "Hard" : "Medium");
      const skills = inferSkillsFromQuestion(qText, source.category);
      const idSlug = Buffer.from(qText).toString("base64url").slice(0, 14);
      return {
        id: `gh-${idSlug}-${idx}`,
        title: qText,
        questionPrompt: qText,
        category: source.category,
        topic: source.topic,
        difficulty,
        estimatedMinutes: source.category === "System Design" ? 30 : difficulty === "Hard" ? 25 : 15,
        companyTags: source.companyTags,
        roleTags: source.roleTags,
        whyAsked: `Live synced from ${source.sourceName}. Interviewers ask this to evaluate ${skills.slice(0, 2).join(" and ").toLowerCase()}.`,
        expectedSkills: skills,
        hints: [
          `Anchor your answer around ${skills[0]} and explain concrete real-world constraints.`,
          source.category === "Behavioral"
            ? "Use the STAR framework and quantify the measurable business or engineering outcome."
            : "Call out failure modes, latency/memory bounds, and design trade-offs explicitly.",
        ],
        approach:
          source.category === "Behavioral"
            ? "Frame the Situation & stakes concisely -> clarify your personal Task -> detail key Actions & alternatives rejected -> share quantifiable Result and reflection."
            : `Define requirements & constraints -> analyze core mechanism (${skills.join(", ")}) -> evaluate complexity, edge cases, and production observability.`,
        sourceType: "online-github",
        sourceName: source.sourceName,
        sourceUrl: source.url,
        fetchedAt,
        isSolved: false,
      };
    });
  } catch {
    return [];
  }
}

async function fetchStackOverflowQuestions(
  tag: string,
  role: string,
  maxCount: number,
  fetchedAt: string
): Promise<InterviewQuestion[]> {
  try {
    const apiUrl = `https://api.stackexchange.com/2.3/questions?order=desc&sort=votes&tagged=${encodeURIComponent(
      tag
    )}&site=stackoverflow&pagesize=${Math.min(12, maxCount * 2)}`;
    const res = await fetch(apiUrl, {
      headers: { "User-Agent": "Hirevix-Interview-Simulator/3.0" },
      signal: AbortSignal.timeout(3500),
    });
    if (!res.ok) return [];
    const json = await res.json();
    const items: any[] = Array.isArray(json?.items) ? json.items : [];

    return items
      .filter((item) => typeof item?.title === "string" && item.title.length >= 20)
      .slice(0, maxCount)
      .map((item) => {
        const cleanTitle = decodeHtmlEntities(item.title);
        const prompt = cleanTitle.endsWith("?")
          ? cleanTitle
          : `How would you explain and solve: ${cleanTitle}?`;
        const tags: string[] = Array.isArray(item.tags) ? item.tags.slice(0, 3) : [tag];
        const category = tag === "system-design"
          ? "System Design"
          : tag === "machine-learning"
          ? "AI & GenAI"
          : "Technical";
        const skills = inferSkillsFromQuestion(prompt, category);

        return {
          id: `so-${item.question_id}`,
          title: prompt,
          questionPrompt: prompt,
          category,
          topic: tags.map((t: string) => t.toUpperCase()).join(" · "),
          difficulty: inferDifficulty(prompt, "Medium"),
          estimatedMinutes: 18,
          companyTags: ["Engineering Teams", "Tech Leaders"],
          roleTags: [role, "Software Engineer"],
          whyAsked: `Top-voted engineering concept from StackOverflow (${item.score || 0}+ votes) frequently tested in deep technical screens.`,
          expectedSkills: skills,
          hints: [
            `Connect core ${tags[0] || tag} mechanics to production edge cases.`,
            "Contrast naive approaches vs scalable best-practice patterns.",
          ],
          approach: `Break down root cause -> compare alternatives using ${skills.slice(0, 2).join(" & ")} -> summarize operational caveats.`,
          sourceType: "online-stackexchange",
          sourceName: "StackExchange API (Top Voted)",
          sourceUrl: item.link || "https://stackoverflow.com",
          fetchedAt,
          isSolved: false,
        };
      });
  } catch {
    return [];
  }
}

async function fetchBackendQuestions(
  category: string,
  role: string,
  difficulty: string,
  query: string,
  page: number,
  maxCount: number,
  fetchedAt: string
): Promise<{ items: InterviewQuestion[]; totalAvailable: number }> {
  try {
    const params = new URLSearchParams();
    if (query && query.trim()) params.set("query", query.trim());
    if (category && category !== "All") {
      const lower = category.toLowerCase();
      if (lower.includes("coding")) params.set("question_type", "coding");
      else if (lower.includes("behavioral")) params.set("question_type", "behavioral");
      else if (lower.includes("hr")) params.set("question_type", "hr");
      else if (lower.includes("system")) params.set("topic", "System Design");
      else params.set("topic", category);
    }
    if (difficulty && difficulty !== "All") params.set("difficulty", difficulty.toLowerCase());
    params.set("page", String(Math.max(1, page)));
    params.set("limit", String(maxCount));

    const res = await fetch(`${BACKEND_URL}/api/v1/interview/questions?${params.toString()}`, {
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) return { items: [], totalAvailable: 0 };
    const json = await res.json();
    const list: any[] = Array.isArray(json?.questions) ? json.questions : [];
    const totalAvailable = Number(json?.total || list.length || 0);
    const items = list.map((q, idx) => {
      const normalizedCat =
        q.question_type === "coding"
          ? "Coding"
          : normalizeCategory(q.category || q.topic || category || "Technical");
      const title = q.question_text || q.question || q.title || "Technical Problem";
      const diffRaw = String(q.difficulty || "medium").toLowerCase();
      const normalizedDiff = (
        diffRaw === "easy" ? "Easy" : diffRaw === "hard" || diffRaw === "expert" ? "Hard" : "Medium"
      ) as "Easy" | "Medium" | "Hard";
      const prov = q.provenance || {};
      const provenanceLabel =
        q.provenance_label ||
        prov.provenance_label ||
        (q.is_ai_generated
          ? "AI-Generated Practice Question"
          : q.source === "codeforces_api" || q.source === "dataset_import"
          ? "Publicly Sourced Question"
          : "Original Hirevix Question");

      return {
        id: q.id || q.hf_id || `be-${idx}-${Date.now()}`,
        title,
        questionPrompt: title,
        category: normalizedCat,
        topic: q.subtopic || q.topic || q.category || "Core Track",
        difficulty: normalizedDiff,
        estimatedMinutes: q.time_estimate_seconds ? Math.max(10, Math.round(q.time_estimate_seconds / 60)) : 20,
        companyTags: Array.isArray(q.company_tags) && q.company_tags.length > 0 ? q.company_tags : ["Top Tech"],
        roleTags: Array.isArray(q.role_tags) && q.role_tags.length > 0 ? q.role_tags : [role],
        whyAsked: prov.publisher
          ? `${provenanceLabel} · ${prov.publisher}`
          : `${provenanceLabel} (${q.domain || "Career Track"})`,
        expectedSkills: Array.isArray(q.expected_concepts) && q.expected_concepts.length > 0
          ? q.expected_concepts
          : inferSkillsFromQuestion(title, normalizedCat),
        hints: q.ideal_answer_hint ? [q.ideal_answer_hint] : ["Structure answer clearly with trade-offs and complexity analysis."],
        approach: q.ideal_answer_hint || "Explain fundamentals, constraints, trade-offs, and production safeguards.",
        sourceType: "backend-ai" as const,
        provenanceLabel,
        sourceName: prov.source_title || q.source || "Hirevix Question Bank",
        sourceUrl: prov.source_url || undefined,
        fetchedAt,
        isSolved: false,
      };
    });
    return { items, totalAvailable };
  } catch {
    return { items: [], totalAvailable: 0 };
  }
}

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const role = searchParams.get("role") || "Software Engineer";
  const category = searchParams.get("category") || "All";
  const difficulty = searchParams.get("difficulty") || "All";
  const company = searchParams.get("company") || "Top Tech";
  const query = searchParams.get("query") || "";
  const page = Math.max(1, Number(searchParams.get("page") || 1));
  const refresh = searchParams.get("refresh") === "1";
  const count = Math.min(100, Math.max(6, Number(searchParams.get("count") || 60)));

  const cacheKey = `${role}::${category}::${difficulty}::${company}::${query}::${page}::${count}`.toLowerCase();
  const cached = QUESTION_CACHE.get(cacheKey);
  if (!refresh && cached && cached.expiresAt > Date.now()) {
    const offset = (page - 1) * count;
    const pageSlice = cached.questions.slice(offset, offset + count);
    const sliced = pageSlice.length > 0 ? pageSlice : cached.questions.slice(0, count);
    return NextResponse.json({
      success: true,
      cached: true,
      fetchedAt: cached.fetchedAt,
      role,
      company,
      page,
      sources: cached.sources,
      total: sliced.length,
      totalAvailable: (cached as any).totalAvailable || cached.questions.length,
      questions: sliced,
    });
  }

  const fetchedAt = new Date().toISOString();
  const { stackTag, ghSources } = mapCategoryToTags(category, role);

  const [ghResultsList, soResults, backendRes] = await Promise.all([
    page === 1 && !query
      ? Promise.all(ghSources.slice(0, 2).map((src) => fetchGitHubMarkdownQuestions(src, 4, fetchedAt)))
      : Promise.resolve([]),
    page === 1 && !query ? fetchStackOverflowQuestions(stackTag, role, 4, fetchedAt) : Promise.resolve([]),
    fetchBackendQuestions(category, role, difficulty, query, page, count, fetchedAt),
  ]);

  const ghResults = ghResultsList.flat();
  const backendResults = backendRes.items;
  const backendTotal = backendRes.totalAvailable;

  // Merge deduplicated questions prioritizing live GitHub + StackOverflow + Backend + Curated fallback
  const mergedMap = new Map<string, InterviewQuestion>();
  const addQuestion = (q: InterviewQuestion) => {
    const key = q.title.toLowerCase().replace(/[^a-z0-9]+/g, "").slice(0, 48);
    if (!key || mergedMap.has(key)) return;
    mergedMap.set(key, q);
  };

  ghResults.forEach(addQuestion);
  soResults.forEach(addQuestion);
  backendResults.forEach(addQuestion);

  INTERVIEW_QUESTIONS_CATALOG.forEach((item) => {
    addQuestion({
      ...item,
      questionPrompt: item.title,
      sourceType: "curated",
      sourceName: "Hirevix Curated Bank",
      fetchedAt,
    });
  });

  let merged = Array.from(mergedMap.values());

  // Balance tracks cleanly when user asks for "All" so feed displays Technical, System Design, Behavioral, Coding & AI
  if (category === "All") {
    const buckets = new Map<string, InterviewQuestion[]>();
    for (const q of merged) {
      const cat = q.category || "Technical";
      if (!buckets.has(cat)) buckets.set(cat, []);
      buckets.get(cat)!.push(q);
    }
    const interleaved: InterviewQuestion[] = [];
    const queues = Array.from(buckets.values());
    let added = true;
    while (added) {
      added = false;
      for (const qList of queues) {
        if (qList.length > 0) {
          interleaved.push(qList.shift()!);
          added = true;
        }
      }
    }
    merged = interleaved;
  }

  if (category && category !== "All") {
    const catLower = category.toLowerCase();
    const catMatched = merged.filter(
      (q) =>
        q.category.toLowerCase().includes(catLower) ||
        catLower.includes(q.category.toLowerCase()) ||
        q.topic.toLowerCase().includes(catLower)
    );
    if (catMatched.length >= 4) {
      merged = catMatched;
    }
  }

  if (difficulty && difficulty !== "All") {
    const diffMatched = merged.filter((q) => q.difficulty.toLowerCase() === difficulty.toLowerCase());
    if (diffMatched.length >= 3) {
      merged = diffMatched;
    }
  }

  // Personalize ordering for refresh or company alignment
  if (refresh) {
    const onlineFirst = merged.filter((q) => q.sourceType !== "curated");
    const rest = merged.filter((q) => q.sourceType === "curated");
    for (let i = onlineFirst.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [onlineFirst[i], onlineFirst[j]] = [onlineFirst[j], onlineFirst[i]];
    }
    merged = [...onlineFirst, ...rest];
  }

  const sources: CacheEntry["sources"] = [
    {
      name: "GitHub Open Interview Banks",
      count: ghResults.length,
      status: ghResults.length > 0 ? "live" : "fallback",
      url: ghSources[0]?.url,
    },
    {
      name: "StackExchange Engineering API",
      count: soResults.length,
      status: soResults.length > 0 ? "live" : "fallback",
      url: "https://stackoverflow.com",
    },
    {
      name: "Hirevix AI & HF Sync",
      count: backendResults.length,
      status: backendResults.length > 0 ? "live" : "fallback",
    },
  ];

  const totalAvailable = Math.max(merged.length, backendTotal);
  QUESTION_CACHE.set(cacheKey, {
    questions: merged,
    sources,
    fetchedAt,
    expiresAt: Date.now() + CACHE_TTL_MS,
    ...( { totalAvailable } as any ),
  });

  const offset = backendTotal > 0 ? 0 : (page - 1) * count;
  const pageSlice = merged.slice(offset, offset + count);
  const sliced = pageSlice.length > 0 ? pageSlice : merged.slice(0, count);
  return NextResponse.json({
    success: true,
    cached: false,
    fetchedAt,
    role,
    company,
    page,
    sources,
    total: sliced.length,
    totalAvailable,
    questions: sliced,
  });
}
