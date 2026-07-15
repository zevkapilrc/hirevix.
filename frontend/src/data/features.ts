export interface FeatureDetail {
  slug: string;
  name: string;
  shortDesc: string;
  icon: string;
  tagline: string;
  description: string;
  benefits: string[];
  workflow: { step: string; title: string; desc: string }[];
  faq: { q: string; a: string }[];
}

export const featuresData: Record<string, FeatureDetail> = {
  "resume-ai": {
    slug: "resume-ai",
    name: "Resume AI",
    icon: "📄",
    tagline: "Gemini-powered ATS resume builder & optimizer",
    shortDesc: "Automated analysis, spelling checks, dynamic impact metrics generator, and rewrite recommendations.",
    description: "Our core AI scanner evaluates formatting consistency, grammar precision, ATS keyword optimizations, missing skills, and professional terminology using Google Gemini. Upgrade your presentation layout to stand out.",
    benefits: [
      "99% accurate ATS parser compatible with common screening software",
      "One-click smart rewrite recommendations with active verb highlights",
      "Grammatical and formatting audits automatically corrected",
      "Achievement impact generator for quantified metric metrics"
    ],
    workflow: [
      { step: "01", title: "Upload Profile", desc: "Drag and drop your PDF/DOCX resume file." },
      { step: "02", title: "Deep Scan", desc: "Gemini parses every skill, project, and experience detail." },
      { step: "03", title: "Analyze & Optimize", desc: "View detailed suggestions and missing keyword metrics." },
      { step: "04", title: "Deploy Update", desc: "Generate a perfectly formatted, high-performance resume." }
    ],
    faq: [
      { q: "Is the ATS score compatible with standard screeners?", a: "Yes. Hirevix matches formatting protocols of enterprise tools like Workday, Taleo, and Greenhouse." },
      { q: "Can I download my resume as PDF?", a: "Yes, you can export your optimized profile in standard PDF format with one click." }
    ]
  },
  "interview": {
    slug: "interview",
    name: "Interview Simulator",
    icon: "🎤",
    tagline: "Realistic mock loop interview practice",
    shortDesc: "Prepare for HR, Technical, Behavioral, and Coding rounds with real-time feedback.",
    description: "Practice face-to-face loop interviews. Our Voice & Context AI registers speaking pace, keyword accuracy, structure confidence, and response context, returning detailed analysis for every session.",
    benefits: [
      "Real-time speech speed analysis (wpm)",
      "Technical accuracy checks powered by expert domain guidelines",
      "Behavioral feedback mapping response structure formats (STAR method)",
      "Session recordings with transcript analysis"
    ],
    workflow: [
      { step: "01", title: "Select Round Type", desc: "Choose Technical, Coding, HR, or Behavioral rounds." },
      { step: "02", title: "AI Prompt", desc: "Our virtual interviewer asks personalized context questions." },
      { step: "03", title: "Speak & Answer", desc: "Record your voice response through your web browser." },
      { step: "04", title: "Get Dashboard Review", desc: "Read suggestions, score, and model answers instantly." }
    ],
    faq: [
      { q: "Can I practice for specific companies?", a: "Yes. You can input company names like Apple or Vercel, and our AI adapts the interview strategy." },
      { q: "Do I need special hardware?", a: "No. Any standard laptop microphone and web browser is sufficient." }
    ]
  },
  "career-path": {
    slug: "career-path",
    name: "Career Path Predictor",
    icon: "🗺️",
    tagline: "Intelligent promotion & growth planning",
    shortDesc: "Generate linear promotion roadmaps, salary growth projections, and future role demand analysis.",
    description: "Map out your next five years. We parse market changes, role demands, and required skill trees to output detailed transition roadmaps to reach executive levels.",
    benefits: [
      "Promotion timeline estimations backed by live industry stats",
      "Future role requirements and skill gap alignment",
      "Salary progression projection models",
      "Historical pathways of professionals in target roles"
    ],
    workflow: [
      { step: "01", title: "Define Target", desc: "Input your ideal position, department, or company size." },
      { step: "02", title: "Map Current Level", desc: "AI registers your current position and competency base." },
      { step: "03", title: "Generate Timeline", desc: "See required promotion steps and intermediate roles." },
      { step: "04", title: "Follow Objectives", desc: "Receive weekly micro-goals to stay on track." }
    ],
    faq: [
      { q: "Is the data updated with current market trends?", a: "Yes, our predictions factor in modern tech shifts, remote demands, and industry standard changes." },
      { q: "Can I map paths to non-traditional roles?", a: "Yes. Our AI handles cross-disciplinary shifts, like moving from Engineering to Product." }
    ]
  },
  "skill-gap": {
    slug: "skill-gap",
    name: "Skill Gap Analysis",
    icon: "🎯",
    tagline: "Track missing keywords and targeted job prerequisites",
    shortDesc: "Pinpoint missing skill sets based on desired job descriptions and target titles.",
    description: "Upload a target job description alongside your profile. Our engine isolates essential technology and domain requirements, listing gap priorities and recommended learning modules.",
    benefits: [
      "Isolate hard and soft skill requirements instantly",
      "Priority matrix showing high-impact, easy-to-learn skills first",
      "Direct integration with learning roadmaps",
      "Track weekly learning hours and progress milestones"
    ],
    workflow: [
      { step: "01", title: "Input Target Job", desc: "Paste a target job posting or select a general path." },
      { step: "02", title: "Compare Systems", desc: "Our engine checks your resume experience against expectations." },
      { step: "03", title: "Isolate Gaps", desc: "Get a clean view of missing keywords and technologies." },
      { step: "04", title: "Start Training", desc: "Access targeted tutorials and track your progress." }
    ],
    faq: [
      { q: "How are skills prioritized?", a: "Skills are ranked by demand frequency in active job listings for your target title." },
      { q: "Can I add custom skills to track?", a: "Yes. You can add unique topics to monitor on your dashboard." }
    ]
  },
  "skill-dna": {
    slug: "skill-dna",
    name: "Skill DNA Profile",
    icon: "🧬",
    tagline: "Visual multidimensional competency map",
    shortDesc: "Generate dynamic radar charts mapping core strengths and global benchmarks.",
    description: "Model your expertise across 8 fundamental categories: Technical, Leadership, Problem Solving, Creativity, Communication, Adaptability, Teamwork, and Strategy.",
    benefits: [
      "Interactive radar chart visualization of your skill tree",
      "Compare your profile directly against elite industry benchmarks",
      "Track improvement trajectories over time",
      "Shareable graphic profile for LinkedIn or portfolio showcases"
    ],
    workflow: [
      { step: "01", title: "Import Data", desc: "Upload your resume or link active profiles." },
      { step: "02", title: "Complete Assessment", desc: "Take quick AI-generated conceptual questions." },
      { step: "03", title: "Compute Map", desc: "Generate your unique Skill DNA radar chart." },
      { step: "04", title: "Share Portfolio", desc: "Export details to add credibility to applications." }
    ],
    faq: [
      { q: "How do you calculate benchmark scores?", a: "Benchmarks are computed from normalized data of senior placements in tech enterprises." },
      { q: "Does the radar update dynamically?", a: "Yes, as you complete projects, tutorials, or interview mocks, your DNA profile shifts." }
    ]
  },
  "salary-predictor": {
    slug: "salary-predictor",
    name: "Salary Predictor",
    icon: "💰",
    tagline: "Market value estimation & negotiation strategy",
    shortDesc: "AI salary metrics filtered by location, size, and skill stack.",
    description: "Input target company details, location, experience levels, and skills to receive salary projections. Learn precisely what changes yield the highest financial return.",
    benefits: [
      "Accurate range mapping for remote, US, and international locations",
      "Company-tier metrics showing differences between FAANG, scaleups, and early startups",
      "Negotiation script suggestions powered by Gemini",
      "Calculate potential salary boost of adding key skills"
    ],
    workflow: [
      { step: "01", title: "Set Scope", desc: "Select role, experience tier, and target geography." },
      { step: "02", title: "Register Profile", desc: "AI checks your qualifications against the target scope." },
      { step: "03", title: "Compute Worth", desc: "View minimum, median, and maximum salary estimations." },
      { step: "04", title: "Review Details", desc: "Read advice explaining how to negotiate for top ranges." }
    ],
    faq: [
      { q: "Are international salaries covered?", a: "Yes. Our models handle global rates, remote contractors, and local cost-of-living adjustments." },
      { q: "Is total compensation (equity/bonuses) included?", a: "Yes, predictions detail base salary, equity metrics, and performance bonuses." }
    ]
  },
  "job-match": {
    slug: "job-match",
    name: "Job Match Engine",
    icon: "🔗",
    tagline: "Compatibility scoring for active job opportunities",
    shortDesc: "Smart recommendation feed based on qualifications and target roadmaps.",
    description: "Forget simple keyword matching. Our AI ranks jobs by formatting suitability, trajectory alignment, culture benchmarks, and compensation criteria.",
    benefits: [
      "Detailed compatibility percentage score for every listing",
      "Isolate missing keywords before applying with one click",
      "Direct application pipeline tracking and dashboard reminder systems",
      "Filter easily by Remote, Local, Internship, and Executive tiers"
    ],
    workflow: [
      { step: "01", title: "Synchronize Profile", desc: "Set target filters and upload your core resume." },
      { step: "02", title: "Search Matches", desc: "AI scans active global job listings." },
      { step: "03", title: "Review Fit", desc: "Check compatibility scores and highlighting missing terms." },
      { step: "04", title: "Apply & Track", desc: "Save applications on your kanban tracking board." }
    ],
    faq: [
      { q: "Where do listings come from?", a: "We aggregate listings from premium job sources, startup boards, and partner networks daily." },
      { q: "How accurate is the compatibility score?", a: "It models standard ATS screeners, ensuring high accuracy in forecasting screens." }
    ]
  },
  "learning-roadmap": {
    slug: "learning-roadmap",
    name: "Learning Roadmap",
    icon: "📚",
    tagline: "Tailored path to master new technologies",
    shortDesc: "Daily tasks, weekly objectives, course suggestions, and books.",
    description: "Get structured, date-aligned learning paths to close skill gaps. AI outlines precisely what resources to consume and checks off milestones as you build competence.",
    benefits: [
      "Personalized timelines tailored to your learning pace",
      "Handpicked course, video, and reference book recommendations",
      "Daily coding exercises and conceptual checklists",
      "Certificate goals aligned with target profile benchmarks"
    ],
    workflow: [
      { step: "01", title: "Select Focus", desc: "Choose a target technology (e.g. AI Engine, DevOps)." },
      { step: "02", title: "Assess Current", desc: "Our engine maps what fundamentals you already know." },
      { step: "03", title: "Generate Roadmap", desc: "Receive your weekly calendar, tasks, and resource list." },
      { step: "04", title: "Track Progress", desc: "Complete daily tasks and log study hours to update your profile." }
    ],
    faq: [
      { q: "Are resources free?", a: "We prioritize top-tier free open-source tutorials, docs, and books, along with notable certification courses." },
      { q: "Can I customize the timeline?", a: "Yes, you can configure your available hours per week to scale the roadmap duration." }
    ]
  },
  "ai-career-coach": {
    slug: "ai-career-coach",
    name: "AI Career Coach",
    icon: "🤖",
    tagline: "24/7 Google Gemini career consultant",
    shortDesc: "Get instant strategic advice on negotiations, resume edits, and interview loop tips.",
    description: "A chat space configured with your complete professional profile context. Ask strategic questions, practice verbal responses, draft cover letters, or review company offerings in real time.",
    benefits: [
      "Instant answers with deep context of your skill history",
      "Negotiation script draft generators tailored for specific offers",
      "Review interview strategies for modern tech corporations",
      "Draft personalized, high-performance cover letters"
    ],
    workflow: [
      { step: "01", title: "Open Workspace", desc: "Access the AI Chat workspace from any screen." },
      { step: "02", title: "Ask Question", desc: "Type your strategic career question or request a draft." },
      { step: "03", title: "Context Mapping", desc: "Gemini references your resume, DNA profile, and target paths." },
      { step: "04", title: "Implement Advice", desc: "Copy drafts, study negotiation scripts, or apply tactics." }
    ],
    faq: [
      { q: "Does the AI coach remember context?", a: "Yes, the conversation keeps track of your resume, target goals, and past chat milestones." },
      { q: "Can it draft emails to recruiters?", a: "Absolutely. Ask it to draft outreach notes, follow-ups, or offer responses." }
    ]
  },
  "analytics": {
    slug: "analytics",
    name: "Analytics & Reporting",
    icon: "📊",
    tagline: "Centralized placement & profile growth metrics",
    shortDesc: "Monitor your application pipeline status, callback rates, and skill growth statistics.",
    description: "Visualize conversion metrics across your applications. Understand which resume versions convert best, monitor speaking efficiency trends, and see skill increases on central charts.",
    benefits: [
      "Conversion metrics tracking from first check to placement",
      "Comparison metrics for multiple resume versions",
      "Activity heatmaps to keep learning routines structured",
      "Speech mock performance charts over time"
    ],
    workflow: [
      { step: "01", title: "Log Application", desc: "Add jobs to your tracking tool." },
      { step: "02", title: "Register Outcomes", desc: "Track replies, interviews, and rejections." },
      { step: "03", title: "Analyze Data", desc: "Review conversion rates on charts." },
      { step: "04", title: "Refine Strategy", desc: "Pivot focus based on resume and interview performance." }
    ],
    faq: [
      { q: "Can I compare multiple resumes?", a: "Yes. You can see statistics highlighting which version gets more interview callbacks." },
      { q: "Is the data exportable?", a: "Yes, you can export reports in PDF or CSV formats." }
    ]
  }
};
