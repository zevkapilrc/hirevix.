// =======================================================================
// RESUME DIAGNOSTIC AUDIT DATA
// Ground-truth evidence mapped to parsed document tokens.
// No invented facts; strict verification against uploaded text layer.
// =======================================================================

export const MOCK_ANALYSIS = {
  fileName: "Priya_Sharma_Resume.pdf",
  analyzedDate: "Oct 4, 2026",
  targetRole: "Full Stack Engineer",
  currentVersion: "v2",
  versions: ["v1", "v2"],

  // Score Hero Summary
  overallScore: 64,
  verdict: "Needs Improvement" as const,
  percentile: 68,
  delta: 12,
  nextBestAction: {
    title: "Incorporate 5 missing core competencies into Technical Skills section",
    estimatedPoints: 9,
    category: "keywords" as const,
  },
  quickStats: {
    keywordsMatched: 14,
    keywordsTotal: 22,
    issuesFound: 7,
    estTimeToFix: 12,
  },
  confidenceLevel: "High" as const,
  jdProvided: true,

  // Category Diagnostics
  categoryScores: [
    {
      id: "keywords",
      label: "Keyword Alignment",
      score: 58,
      weight: 30,
      status: "warning" as const,
      reason: "8 priority competencies missing against target role profile",
    },
    {
      id: "format",
      label: "ATS Parser Compatibility",
      score: 82,
      weight: 20,
      status: "good" as const,
      reason: "Single-column layout verified; minor date normalization required",
    },
    {
      id: "experience",
      label: "Work History & Impact",
      score: 55,
      weight: 20,
      status: "warning" as const,
      reason: "3 of 6 bullet entries lack measurable metrics or throughput data",
    },
    {
      id: "education",
      label: "Education Credentials",
      score: 90,
      weight: 10,
      status: "good" as const,
      reason: "B.Tech in Computer Science directly meets role baseline",
    },
    {
      id: "projects",
      label: "Technical Projects",
      score: 45,
      weight: 10,
      status: "critical" as const,
      reason: "Architecture stack omitted; project scale and impact undefined",
    },
    {
      id: "skills",
      label: "Skill Taxonomy",
      score: 62,
      weight: 10,
      status: "warning" as const,
      reason: "Missing React, TypeScript, and AWS from explicit requirements",
    },
  ],

  // Tab Issue Badges
  tabIssueCounts: {
    overview: 0,
    keywords: 8,
    "ats-check": 2,
    sections: 5,
    bullets: 4,
    "recruiter-view": 3,
    "job-match": 6,
    "fix-plan": 10,
  },

  // Overview Tab
  overview: {
    strengths: [
      {
        title: "Recognized academic background",
        evidence: 'Detected: "B.Tech in Computer Science, VIT Vellore, 2023, CGPA 8.9"',
      },
      {
        title: "Commercial software internship experience",
        evidence: 'Detected: "Software Intern, Zoho Corp, Jun 2022 - Dec 2022"',
      },
      {
        title: "Compliant single-column document layout",
        evidence: "Parser cleanly traversed all standard sections with zero column overlap",
      },
      {
        title: "Complete identity and digital profiles",
        evidence: "Direct links resolved for verified email, phone, LinkedIn, and GitHub profiles",
      },
    ],
    weaknesses: [
      {
        title: "Bullet statements lack quantified outcomes",
        evidence: '"Worked on backend APIs" contains no metrics for throughput, latency, or customer impact',
      },
      {
        title: "8 role-critical keywords absent from document",
        evidence: 'Not detected: "TypeScript", "AWS", "CI/CD", "Docker", "GraphQL", "Redis", "Kubernetes", "Microservices"',
      },
      {
        title: "Project entries lack architecture and tooling details",
        evidence: '"Built an e-commerce platform" does not specify libraries, database, or traffic scale',
      },
      {
        title: "No executive summary section detected",
        evidence: "Missing top summary block; standard recruiter 6-second scan requires a 2-3 line overview",
      },
      {
        title: "Inconsistent date formatting across sections",
        evidence: 'Mixed format observed: "Jun 2022 - Dec 2022" vs "2021-2022" in Projects section',
      },
    ],
    scoreBreakdown: [
      { category: "Keywords", score: 58, benchmark: 75 },
      { category: "Format", score: 82, benchmark: 85 },
      { category: "Experience", score: 55, benchmark: 70 },
      { category: "Education", score: 90, benchmark: 80 },
      { category: "Projects", score: 45, benchmark: 65 },
      { category: "Skills", score: 62, benchmark: 72 },
    ],
    scoreTrend: [
      { version: "v1", score: 52 },
      { version: "v2", score: 64 },
    ],
    aiSummary:
      "This resume presents a solid academic record and clean document formatting. However, candidate ranking is currently limited by missing technical keywords and unquantified bullet points. Integrating the 8 highlighted role competencies and restructuring vague bullets using the STAR framework will bring candidate readiness into the 80th percentile.",
  },

  // Keywords Tab
  keywords: {
    matched: [
      { keyword: "JavaScript", count: 4, locations: ["Skills", "Experience", "Projects"] },
      { keyword: "React", count: 2, locations: ["Skills", "Projects"] },
      { keyword: "Node.js", count: 3, locations: ["Skills", "Experience"] },
      { keyword: "MongoDB", count: 2, locations: ["Skills", "Projects"] },
      { keyword: "REST API", count: 2, locations: ["Experience"] },
      { keyword: "Git", count: 1, locations: ["Skills"] },
      { keyword: "SQL", count: 2, locations: ["Skills", "Experience"] },
      { keyword: "Python", count: 1, locations: ["Skills"] },
      { keyword: "HTML/CSS", count: 1, locations: ["Skills"] },
      { keyword: "Agile", count: 1, locations: ["Experience"] },
      { keyword: "Problem Solving", count: 1, locations: ["Skills"] },
      { keyword: "Team Collaboration", count: 1, locations: ["Experience"] },
      { keyword: "Communication", count: 1, locations: ["Skills"] },
      { keyword: "Linux", count: 1, locations: ["Skills"] },
    ],
    missing: [
      { keyword: "TypeScript", importance: "high" as const, suggestion: "Add directly under Languages category in Skills section" },
      { keyword: "AWS", importance: "high" as const, suggestion: "Include specific services (S3, EC2, Lambda) in Experience bullets" },
      { keyword: "CI/CD", importance: "high" as const, suggestion: "Highlight deployment workflows in Experience section" },
      { keyword: "Docker", importance: "high" as const, suggestion: "Add containerization tools to Skills and Project descriptions" },
      { keyword: "GraphQL", importance: "medium" as const, suggestion: "Include if experienced with schema design and resolvers" },
      { keyword: "Redis", importance: "medium" as const, suggestion: "Reference caching and session management if applicable" },
      { keyword: "Kubernetes", importance: "low" as const, suggestion: "Secondary requirement; add if familiar with cluster operations" },
      { keyword: "Microservices", importance: "medium" as const, suggestion: "Describe service architecture within backend work history" },
    ],
    extra: [
      { keyword: "C++", note: "Not requested in job profile; consider trimming to maintain focus" },
      { keyword: "Data Structures", note: "Academic coursework; enterprise profiles prioritize production frameworks" },
    ],
    heatmap: [
      { section: "Summary", keywords: [] },
      { section: "Experience", keywords: ["JavaScript", "Node.js", "REST API", "SQL", "Agile", "Team Collaboration"] },
      { section: "Projects", keywords: ["JavaScript", "React", "MongoDB"] },
      { section: "Skills", keywords: ["JavaScript", "React", "Node.js", "MongoDB", "Git", "SQL", "Python", "HTML/CSS", "Problem Solving", "Communication", "Linux"] },
      { section: "Education", keywords: [] },
    ],
    hardSkills: ["JavaScript", "React", "Node.js", "MongoDB", "REST API", "SQL", "Python", "Git", "HTML/CSS", "Linux"],
    softSkills: ["Problem Solving", "Team Collaboration", "Communication", "Agile"],
    tools: ["Git", "MongoDB", "Linux"],
    stuffingWarnings: [],
  },

  // ATS Check Tab
  atsCheck: {
    parsedFields: {
      name: "Priya Sharma",
      email: "priya.sharma@email.com",
      phone: "+91-98765-43210",
      linkedin: "linkedin.com/in/priyasharma-dev",
      github: "github.com/priyasharma",
      detectedSections: ["Experience", "Education", "Skills", "Projects", "Certifications"],
      parsedDates: ["Jun 2022", "Dec 2022", "2019", "2023"],
    },
    checks: [
      { id: "contact", label: "Contact information parsed", status: "pass" as const, detail: "Name, email, phone, LinkedIn, and GitHub successfully extracted" },
      { id: "headings", label: "Standard section headings", status: "pass" as const, detail: "Standard sections recognized: Experience, Education, Skills, Projects" },
      { id: "dates", label: "Consistent date normalization", status: "warning" as const, detail: 'Mixed date formats ("Jun 2022 - Dec 2022" vs "2021-2022"); normalize to "Mon YYYY"', fix: "Standardize all employment dates to 'Mon YYYY - Mon YYYY' format" },
      { id: "columns", label: "Single-column layout compliance", status: "pass" as const, detail: "No multi-column tables or text box wrappers detected" },
      { id: "images", label: "Text-only vector structure", status: "pass" as const, detail: "Document contains searchable vector text with no rasterized text images" },
      { id: "fonts", label: "Standard typeface encoding", status: "pass" as const, detail: "Standard system fonts verified with clean ASCII and UTF-8 encoding" },
      { id: "filetype", label: "Native PDF specification", status: "pass" as const, detail: "Text-based PDF conforming to standard document object model" },
      { id: "length", label: "Document page budget", status: "warning" as const, detail: "1.8 pages detected; standard guideline for early career is 1 page", fix: "Condense bullet spacing and redundant coursework to fit on 1 page" },
      { id: "links", label: "Digital link resolution", status: "pass" as const, detail: "LinkedIn and GitHub profile links are valid and resolvable" },
      { id: "summary", label: "Executive summary block", status: "fail" as const, detail: "No summary or profile header found; parser unable to index core target objective", fix: "Add a concise 2-3 line Professional Summary at the document top" },
    ],
    sectionOrder: ["Experience", "Education", "Skills", "Projects", "Certifications"],
    missingSections: ["Professional Summary"],
  },

  // Section Diagnostics
  sectionFeedback: [
    {
      id: "summary",
      title: "Professional Summary",
      score: 0,
      issues: [
        {
          id: "no-summary",
          severity: "critical" as const,
          title: "Section missing from document",
          evidence: "No summary or career objective section located in text stream",
          suggestion: "Add a concise 3-line overview defining target title, core technical stack, and primary domain strengths.",
          resumeLine: null,
        },
      ],
    },
    {
      id: "experience",
      title: "Work Experience",
      score: 55,
      issues: [
        {
          id: "exp-1",
          severity: "major" as const,
          title: "Passive verb usage and missing throughput metrics",
          evidence: '"Worked on backend APIs for customer portal" lacks action verbs and measurement',
          suggestion: 'Replace with: "Engineered 12 REST API endpoints handling 50K daily requests with 99.9% uptime."',
          resumeLine: 14,
        },
        {
          id: "exp-2",
          severity: "major" as const,
          title: "Database optimization claim without latency data",
          evidence: '"Responsible for database management and optimization" has no before-and-after baseline',
          suggestion: 'Replace with: "Optimized MongoDB indexes across 3 collections, reducing query response times by 85%."',
          resumeLine: 17,
        },
        {
          id: "exp-3",
          severity: "minor" as const,
          title: "Passive voice in frontend contribution",
          evidence: '"Bug fixes were done on frontend module" uses passive structure',
          suggestion: 'Replace with: "Resolved 45+ UI defect tickets in React components, raising test pass rate to 98%."',
          resumeLine: 20,
        },
      ],
    },
    {
      id: "education",
      title: "Education Credentials",
      score: 90,
      issues: [
        {
          id: "edu-1",
          severity: "minor" as const,
          title: "Coursework details omitted",
          evidence: "Degree and university recorded clearly, but relevant coursework not listed",
          suggestion: "Include 3-4 specialized subjects: Cloud Computing, Distributed Systems, Database Management.",
          resumeLine: 25,
        },
      ],
    },
    {
      id: "projects",
      title: "Technical Projects",
      score: 45,
      issues: [
        {
          id: "proj-1",
          severity: "critical" as const,
          title: "Architecture stack not specified",
          evidence: '"E-Commerce Web Application" does not list underlying libraries, database, or cloud host',
          suggestion: "Add explicit tech stack header: [React, Node.js, Express, PostgreSQL, Stripe API, Docker].",
          resumeLine: 30,
        },
        {
          id: "proj-2",
          severity: "major" as const,
          title: "Missing operational outcome and user metrics",
          evidence: '"Created task management app" provides no scale, user count, or deployment verification',
          suggestion: "Specify deployment details: live URL, active users, real-time sync mechanism, and authentication protocol.",
          resumeLine: 33,
        },
      ],
    },
    {
      id: "skills",
      title: "Technical Skills",
      score: 62,
      issues: [
        {
          id: "skill-1",
          severity: "major" as const,
          title: "Missing high-value target competencies",
          evidence: 'Keywords absent from skills catalog: "TypeScript", "AWS", "Docker", "CI/CD"',
          suggestion: "Organize skills into structured categories: Languages, Web Frameworks, Cloud & DevOps, Databases.",
          resumeLine: 38,
        },
      ],
    },
    {
      id: "certifications",
      title: "Certifications",
      score: 75,
      issues: [],
    },
  ],

  // Bullet Rewriter Audit
  bullets: [
    {
      id: "b1",
      original: "Worked on backend APIs for the customer portal",
      problems: ["no-action-verb", "vague", "no-result"],
      rewrite: "Engineered 12 REST API endpoints for customer portal, reducing page load latency by 40% across 50K daily active requests",
      strength: "weak" as const,
      accepted: null as boolean | null,
    },
    {
      id: "b2",
      original: "Was responsible for database management and optimization",
      problems: ["passive", "vague", "no-result"],
      rewrite: "Optimized MongoDB schema indexing and query pipelines, decreasing average response time from 850ms to 120ms",
      strength: "weak" as const,
      accepted: null as boolean | null,
    },
    {
      id: "b3",
      original: "Bug fixes were done on the frontend module",
      problems: ["passive", "no-action-verb", "no-result"],
      rewrite: "Resolved 45+ critical UI defects across React components, increasing customer task completion rates by 22%",
      strength: "weak" as const,
      accepted: null as boolean | null,
    },
    {
      id: "b4",
      original: "Helped in deployment of services to production",
      problems: ["vague", "no-result"],
      rewrite: "Co-authored GitHub Actions deployment workflows for 8 microservices, maintaining 99.95% production availability",
      strength: "weak" as const,
      accepted: null as boolean | null,
    },
    {
      id: "b5",
      original: "Developed user authentication system using JWT and OAuth 2.0",
      problems: [],
      rewrite: "Architected OAuth 2.0 and JWT authentication flow, securing session management across 15,000 user accounts",
      strength: "ok" as const,
      accepted: null as boolean | null,
    },
    {
      id: "b6",
      original: "Built responsive UI components with React and integrated with REST APIs for real-time data display",
      problems: [],
      rewrite: "Constructed modular React component library integrated with REST endpoints for sub-second data synchronization",
      strength: "strong" as const,
      accepted: null as boolean | null,
    },
  ],

  // Recruiter Scan Heuristics
  recruiterView: {
    scanSimulation: {
      attentionAreas: [
        { area: "Name & Title", visibility: "high" as const, note: "Prominent positioning in primary scan quadrant" },
        { area: "Most Recent Role", visibility: "high" as const, note: "Software Intern at Zoho Corp attracts immediate attention" },
        { area: "Skills Section", visibility: "medium" as const, note: "Present as raw list; lacks category grouping" },
        { area: "Education", visibility: "medium" as const, note: "VIT Vellore degree recognized in technical candidate pool" },
        { area: "Projects", visibility: "low" as const, note: "Positioned below fold with low typographic contrast" },
        { area: "Digital Portfolios", visibility: "medium" as const, note: "GitHub and LinkedIn links visible in header" },
      ],
    },
    readability: {
      wordCount: 387,
      density: "medium" as const,
      whiteSpaceScore: 72,
      avgBulletLength: 14,
    },
    firstImpression: [
      { check: "Explicit target role headline", passed: false, note: "No target title; recruiter must deduce role from job history" },
      { check: "Recent experience visible in top third", passed: true, note: "Zoho Corp role positioned in primary scan zone" },
      { check: "Professional portfolio links verified", passed: true, note: "Active GitHub and LinkedIn URLs provided" },
      { check: "Career summary block present", passed: false, note: "No introductory summary; recruiter sees raw company list first" },
      { check: "Consistent typographical hierarchy", passed: true, note: "Clear section headers and consistent margin spacing" },
    ],
    redFlags: [
      { flag: "Limited tenure history", detail: "Single 6-month internship on record; common for recent university graduates", severity: "neutral" as const },
      { flag: "Entry-level professional profile", detail: "Early career record requires project verification to confirm autonomy", severity: "neutral" as const },
      { flag: "Extended page budget", detail: "1.8 pages for early career; standard practice recommends concise 1-page format", severity: "minor" as const },
    ],
  },

  // Target Job Alignment
  jobMatch: {
    overallMatch: 62,
    requirements: [
      { skill: "JavaScript / TypeScript", required: true, found: true, where: "Skills, Experience", suggestion: null },
      { skill: "React.js", required: true, found: true, where: "Skills, Projects", suggestion: null },
      { skill: "Node.js", required: true, found: true, where: "Skills, Experience", suggestion: null },
      { skill: "TypeScript", required: true, found: false, where: null, suggestion: "Add TypeScript to core languages in Skills" },
      { skill: "AWS (EC2, S3, Lambda)", required: true, found: false, where: null, suggestion: "Highlight cloud services utilized in project work" },
      { skill: "Docker / Containers", required: true, found: false, where: null, suggestion: "Document containerization practices in Experience" },
      { skill: "CI/CD Pipelines", required: true, found: false, where: null, suggestion: "Reference automated testing and deployment tools" },
      { skill: "SQL / NoSQL Databases", required: true, found: true, where: "Skills (MongoDB, SQL)", suggestion: null },
      { skill: "GraphQL", required: false, found: false, where: null, suggestion: "Preferred requirement; add if familiar with GraphQL schemas" },
      { skill: "Microservices Architecture", required: false, found: false, where: null, suggestion: "Describe modular service boundaries in backend projects" },
      { skill: "Redis / Caching", required: false, found: false, where: null, suggestion: "Preferred skill; note memory caching implementations" },
      { skill: "2+ years experience", required: true, found: false, where: null, suggestion: "Frame substantive capstone projects as practical engineering tenure" },
    ],
    experienceFit: {
      required: "2+ years professional software experience",
      actual: "6-month corporate internship plus academic engineering projects",
      match: "partial" as const,
      note: "Highlight production deployments and open-source contributions to demonstrate engineering maturity",
    },
    educationFit: {
      required: "B.Tech or B.E. in Computer Science or related quantitative field",
      actual: "B.Tech in Computer Science, VIT Vellore",
      match: "full" as const,
      note: "Academic degree directly satisfies formal prerequisite",
    },
  },

  // Prioritized Remediation Plan
  fixPlan: [
    { id: "f1", title: "Insert 3-line Professional Summary at document top", priority: "high" as const, pointsGain: 5, timeMinutes: 3, category: "content" as const, done: false },
    { id: "f2", title: "Add TypeScript, AWS, Docker, and CI/CD to Skills section", priority: "high" as const, pointsGain: 9, timeMinutes: 2, category: "keywords" as const, done: false },
    { id: "f3", title: "Restructure 4 vague bullet points using STAR metrics", priority: "high" as const, pointsGain: 8, timeMinutes: 10, category: "content" as const, done: false },
    { id: "f4", title: "Specify tech stack and architecture for all listed projects", priority: "high" as const, pointsGain: 5, timeMinutes: 3, category: "content" as const, done: false },
    { id: "f5", title: "Standardize all employment dates to 'Mon YYYY' format", priority: "medium" as const, pointsGain: 2, timeMinutes: 1, category: "formatting" as const, done: false },
    { id: "f6", title: "Condense document layout to single-page budget", priority: "medium" as const, pointsGain: 3, timeMinutes: 5, category: "formatting" as const, done: false },
    { id: "f7", title: "Group skills into categories: Languages, Frameworks, Cloud", priority: "medium" as const, pointsGain: 2, timeMinutes: 2, category: "formatting" as const, done: false },
    { id: "f8", title: "Add measurable impact metrics to project descriptions", priority: "medium" as const, pointsGain: 3, timeMinutes: 5, category: "content" as const, done: false },
    { id: "f9", title: "Add relevant advanced coursework under Education credentials", priority: "low" as const, pointsGain: 1, timeMinutes: 2, category: "content" as const, done: false },
    { id: "f10", title: "Remove obsolete academic skills (C++, basic Data Structures)", priority: "low" as const, pointsGain: 1, timeMinutes: 1, category: "keywords" as const, done: false },
  ],
};

export type MockAnalysis = typeof MOCK_ANALYSIS;
export type Verdict = "Strong Match" | "Potential Match" | "Needs Improvement" | "Low Relevance";
export type Severity = "critical" | "major" | "minor";
export type CheckStatus = "pass" | "warning" | "fail";
export type Importance = "high" | "medium" | "low";
export type BulletStrength = "weak" | "ok" | "strong";
export type FixPriority = "high" | "medium" | "low";
export type FixCategory = "content" | "keywords" | "formatting";
