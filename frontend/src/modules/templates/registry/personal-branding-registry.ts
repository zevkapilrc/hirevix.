export type PersonalBrandingSubcategory =
  | "bio"
  | "career-summary"
  | "about-me"
  | "personal-statement";

export type BrandingLength = "short" | "standard" | "detailed";

export interface PersonalBrandingTemplate {
  id: string;
  name: string;
  subcategory: PersonalBrandingSubcategory;
  subcategoryLabel: string;
  tagline: string;
  description: string;
  targetIdentity: string;
  wordCountEstimate: string;
  defaultLength: BrandingLength;
  defaultTone: "professional" | "confident" | "concise" | "friendly" | "technical" | "executive" | "student" | "startup";
  defaultTheme: string;
  contentTemplate: string;
  shortVariation?: string;
  detailedVariation?: string;
  recommendedFor: string;
  previewImage?: string;
  highlights: string[];
}

export const PERSONAL_BRANDING_REGISTRY: PersonalBrandingTemplate[] = [
  // ── A. PROFESSIONAL BIO ──
  {
    id: "bio-short-punchy",
    name: "Short & Punchy Bio (40 Words)",
    subcategory: "bio",
    subcategoryLabel: "Professional Bio",
    tagline: "Ultra-concise 2-3 line bio tailored for Twitter/X, speaker profiles, and LinkedIn headers.",
    description: "Captures core domain expertise, current role, and high-impact accomplishments in 40 words.",
    targetIdentity: "Engineer / Specialist",
    wordCountEstimate: "35-45 words",
    defaultLength: "short",
    defaultTone: "concise",
    defaultTheme: "burgundy",
    previewImage: "/templates/previews/bio-short-punchy.svg",
    contentTemplate: `{{candidate.name}} is a {{candidate.role}} specializing in {{candidate.primarySkill}}. With a background from {{candidate.college}}, they build high-throughput systems and developer tools. Creator of {{candidate.topProject}}, passionate about cloud architecture and open-source innovation.`,
    shortVariation: `{{candidate.name}} is a {{candidate.role}} building scalable systems with {{candidate.skills}}. Creator of {{candidate.topProject}}.`,
    detailedVariation: `{{candidate.name}} is a {{candidate.role}} with {{candidate.experienceYears}} of experience specializing in {{candidate.primarySkill}}. A graduate of {{candidate.college}} ({{candidate.degree}}), {{candidate.name}} has led architectural transformations across modern tech stacks. Best known for building {{candidate.topProject}}, they are focused on shipping resilient software that impacts millions of users globally.`,
    recommendedFor: "Social Bio, GitHub Readme, Conference Speaker Profiles",
    highlights: ["2-3 sentences", "40 words maximum", "Instant credibility"]
  },
  {
    id: "bio-professional-standard",
    name: "Standard Professional Bio (100 Words)",
    subcategory: "bio",
    subcategoryLabel: "Professional Bio",
    tagline: "The gold standard 100-word biography for portfolios, company websites, and press kits.",
    description: "Balances technical depth, career trajectory, core tools, and high-level philosophy.",
    targetIdentity: "Senior Professional / Developer",
    wordCountEstimate: "90-110 words",
    defaultLength: "standard",
    defaultTone: "professional",
    defaultTheme: "navy",
    previewImage: "/templates/previews/bio-professional-standard.svg",
    contentTemplate: `{{candidate.name}} is a {{candidate.role}} with {{candidate.experienceYears}} of experience designing and scaling high-performance digital platforms. Holding a {{candidate.degree}} from {{candidate.college}}, they specialize in {{candidate.primarySkill}} and {{candidate.skills}}.

Throughout their career, {{candidate.name}} has spearheaded mission-critical engineering initiatives, including {{candidate.topProject}}, significantly improving platform availability and developer velocity. They are passionate about clean code, distributed systems, and collaborative engineering culture. Outside of core engineering, {{candidate.name}} actively contributes to developer communities and writes about modern software architecture.`,
    recommendedFor: "Portfolio Websites, Company About Us, Team Rosters",
    highlights: ["100 words", "Education & achievements", "Balanced tone"]
  },
  {
    id: "bio-executive-authority",
    name: "Executive & Leadership Bio (180 Words)",
    subcategory: "bio",
    subcategoryLabel: "Professional Bio",
    tagline: "Authoritative bio emphasizing leadership, scale, organizational transformation, and strategy.",
    description: "Tailored for VP of Engineering, Directors, CTOs, and founders managing multi-disciplinary organizations.",
    targetIdentity: "Executive / Director / CTO",
    wordCountEstimate: "160-190 words",
    defaultLength: "detailed",
    defaultTone: "executive",
    defaultTheme: "charcoal",
    previewImage: "/templates/previews/bio-executive-authority.svg",
    contentTemplate: `{{candidate.name}} is a technology executive and {{candidate.role}} with over {{candidate.experienceYears}} of track record leading engineering organizations from inception to enterprise scale. Educated at {{candidate.college}} ({{candidate.degree}}), they combine deep architectural mastery in {{candidate.primarySkill}} with commercial strategic leadership.

In their leadership roles, {{candidate.name}} has built global engineering teams, implemented modern CI/CD and security governance, and overseen transformative product launches including {{candidate.topProject}}. They excel at bridging business objectives with technical execution, driving revenue growth while reducing infrastructure operational expenditure.

A recognized mentor and industry voice, {{candidate.name}} is committed to fostering inclusive, high-velocity engineering cultures and advising early-stage technology startups on cloud scalability.`,
    recommendedFor: "Advisory Boards, C-Suite Summaries, Investor Pitch Decks",
    highlights: ["Strategic scale metrics", "Team leadership", "Board-level presentation"]
  },

  // ── B. ABOUT ME STORIES ──
  {
    id: "story-conversational",
    name: "Developer & Builder 'About Me'",
    subcategory: "about-me",
    subcategoryLabel: "About Me Story",
    tagline: "Engaging personal narrative for developer portfolios, GitHub profiles, and personal blogs.",
    description: "Tells the story of what drives you, how you build software, and what problems you love solving.",
    targetIdentity: "Full Stack Developer / Open Source Builder",
    wordCountEstimate: "120-160 words",
    defaultLength: "standard",
    defaultTone: "friendly",
    defaultTheme: "burgundy",
    previewImage: "/templates/previews/story-conversational.svg",
    contentTemplate: `👋 Hi, I'm {{candidate.name}}!

I'm a {{candidate.role}} based in {{candidate.location}}. I love taking complex technical problems and turning them into simple, elegant digital products that people enjoy using.

My journey started at {{candidate.college}}, where I earned my {{candidate.degree}}. Since then, I've spent {{candidate.experienceYears}} working with {{candidate.skills}}, building everything from distributed backend microservices to responsive frontend user interfaces.

One project I'm particularly proud of is {{candidate.topProject}}, which pushed my understanding of performance and scalability to the next level.

When I'm not writing code, you can find me exploring open-source projects, experimenting with new developer tools, or sharing insights with the engineering community.

Let's build something remarkable together!`,
    recommendedFor: "Personal Portfolio Websites, GitHub Profile README",
    highlights: ["Conversational & authentic", "Developer story arc", "Call-to-collaborate"]
  },
  {
    id: "story-philosophy-craft",
    name: "Founder & Craft Philosophy 'About Me'",
    subcategory: "about-me",
    subcategoryLabel: "About Me Story",
    tagline: "Mission-first personal branding focusing on product vision, user empathy, and relentless execution.",
    description: "Perfect for startup founders, indie hackers, and innovation leaders.",
    targetIdentity: "Founder / Entrepreneur",
    wordCountEstimate: "130-170 words",
    defaultLength: "detailed",
    defaultTone: "confident",
    defaultTheme: "indigo",
    previewImage: "/templates/previews/story-philosophy-craft.svg",
    contentTemplate: `I believe that the best software is born out of deep empathy for the user and relentless focus on craftsmanship.

As a {{candidate.role}} and builder, I have spent the last {{candidate.experienceYears}} bridging technical architecture with user experience. Having developed {{candidate.topProject}}, I understand what it takes to take an idea from 0 to 1 and scale it to thousands of users.

My core philosophy is simple: Ship fast, listen to feedback, iterate relentlessly, and never settle for mediocre design. Whether architecting backend systems with {{candidate.skills}} or speaking directly with customers, I thrive at the intersection of technology and product strategy.

Always open to connecting with fellow founders, engineers, and curious minds.`,
    recommendedFor: "Startup Founder Profiles, Substack, Medium, AngelList",
    highlights: ["Vision & philosophy", "0-to-1 execution", "Founder charisma"]
  },

  // ── C. PERSONAL STATEMENT ──
  {
    id: "statement-grad-school",
    name: "Academic, Fellowship & Research Statement",
    subcategory: "personal-statement",
    subcategoryLabel: "Personal Statement",
    tagline: "Formal academic narrative for graduate school admissions, scholarships, and fellowships.",
    description: "Presents intellectual curiosity, research background, academic rigor, and future research vision.",
    targetIdentity: "Graduate Applicant / Scholar",
    wordCountEstimate: "200-250 words",
    defaultLength: "detailed",
    defaultTone: "student",
    defaultTheme: "forest",
    previewImage: "/templates/previews/statement-grad-school.svg",
    contentTemplate: `My academic journey in {{candidate.degree}} at {{candidate.college}} has been driven by a singular ambition: to advance the frontiers of {{candidate.primarySkill}} through rigorous computational inquiry.

Throughout my undergraduate coursework and independent research, I have cultivated strong expertise across {{candidate.skills}}. This culminated in my key research project, {{candidate.topProject}}, where I designed novel algorithms to analyze complex datasets under demanding constraints. This work revealed to me the profound impact that well-architected computational methods can have on solving real-world challenges.

I am eager to pursue advanced graduate study to deepen my theoretical foundations and contribute to cutting-edge research alongside leading faculty. I bring a disciplined work ethic, proven research curiosity, and a commitment to collaborative scholarly inquiry.`,
    recommendedFor: "Masters / Ph.D. Admissions, Scholarships, Academic Grants",
    highlights: ["Scholarly rigor", "Clear research trajectory", "Formal academic voice"]
  }
];

export const PROFESSIONAL_SUMMARIES_REGISTRY: PersonalBrandingTemplate[] = [
  {
    id: "summary-tech-specialist",
    name: "Software & Systems Career Summary",
    subcategory: "career-summary",
    subcategoryLabel: "Career Summary",
    tagline: "ATS-optimized 3-4 line opening statement highlighting languages, stack, and business impact.",
    description: "Designed for resume tops and LinkedIn summaries to hook technical recruiters in 6 seconds.",
    targetIdentity: "Software Engineer / Backend Dev",
    wordCountEstimate: "50-70 words",
    defaultLength: "standard",
    defaultTone: "technical",
    defaultTheme: "slate",
    previewImage: "/templates/previews/summary-tech-specialist.svg",
    contentTemplate: `Results-driven {{candidate.role}} with {{candidate.experienceYears}} of experience architecting resilient distributed systems using {{candidate.skills}}. Proven track record delivering complex solutions like {{candidate.topProject}}, boosting performance and reliability. Dedicated to engineering excellence, automated testing, and developer velocity.`,
    recommendedFor: "Resume Header, LinkedIn Summary, Fast-Track Applications",
    highlights: ["Keyword-rich", "ATS scanner friendly", "Quantified wins"]
  },
  {
    id: "summary-ai-specialist",
    name: "AI / ML & Data Science Career Summary",
    subcategory: "career-summary",
    subcategoryLabel: "Career Summary",
    tagline: "Highlights machine learning model architectures, mathematical depth, and production pipelines.",
    description: "Tailored for AI Engineers, ML Scientists, and Data Practitioners.",
    targetIdentity: "AI/ML Engineer / Data Scientist",
    wordCountEstimate: "60-80 words",
    defaultLength: "standard",
    defaultTone: "technical",
    defaultTheme: "emerald",
    previewImage: "/templates/previews/summary-ai-specialist.svg",
    contentTemplate: `AI & Machine Learning specialist with {{candidate.experienceYears}} in developing neural architectures, NLP pipelines, and data systems. Holds a {{candidate.degree}} from {{candidate.college}}. Adept in {{candidate.skills}}, with notable success engineering {{candidate.topProject}}. Focused on deploying robust, production-grade AI solutions that drive measurable business outcomes.`,
    recommendedFor: "AI/ML Resumes, Data Science Portfolios, Research Profiles",
    highlights: ["Model deployment focus", "Academic grounding", "Algorithmic depth"]
  },
  {
    id: "summary-executive-csuite",
    name: "Executive Leadership & Strategy Summary",
    subcategory: "career-summary",
    subcategoryLabel: "Executive Summary",
    tagline: "Boardroom-level career summary emphasizing P&L growth, engineering organization scale, and digital transformation.",
    description: "Tailored for VP of Engineering, Directors, and CTO candidates.",
    targetIdentity: "Executive Leader / Director",
    wordCountEstimate: "60-80 words",
    defaultLength: "standard",
    defaultTone: "executive",
    defaultTheme: "charcoal",
    previewImage: "/templates/previews/summary-executive-csuite.svg",
    contentTemplate: `Accomplished technology executive and {{candidate.role}} with {{candidate.experienceYears}} leading engineering divisions from growth phase to enterprise scale. Demonstrated track record delivering $40M+ in business value, scaling teams to 140+ engineers, and pioneering AI transformation roadmaps.`,
    recommendedFor: "Executive Resumes, Board Biographies, C-Suite Portals",
    highlights: ["Revenue & scale metrics", "Executive presence", "Strategic alignment"]
  },
  {
    id: "summary-early-career",
    name: "Early-Career & Campus Graduate Objective",
    subcategory: "career-summary",
    subcategoryLabel: "Career Objective",
    tagline: "Sharp, ambitious career objective designed for campus graduates and junior software engineers.",
    description: "Accentuates academic credentials, foundational technical coursework, and strong learning velocity.",
    targetIdentity: "Fresher / Junior Developer",
    wordCountEstimate: "45-60 words",
    defaultLength: "short",
    defaultTone: "student",
    defaultTheme: "forest",
    previewImage: "/templates/previews/summary-early-career.svg",
    contentTemplate: `Ambitious {{candidate.degree}} graduate in Computer Science from {{candidate.college}} with foundational proficiency in {{candidate.skills}}. Eager to leverage project experience from {{candidate.topProject}} to contribute to high-velocity software engineering squads at {{target.company}}.`,
    recommendedFor: "Campus Placements, Entry-Level Resumes, Internships",
    highlights: ["Clear ambition", "Educational grounding", "High enthusiasm"]
  }
];
