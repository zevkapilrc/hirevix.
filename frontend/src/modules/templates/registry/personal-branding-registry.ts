export type PersonalBrandingSubcategory =
  | "bio"
  | "career-summary"
  | "about-me"
  | "personal-statement"
  | "linkedin-banner"
  | "linkedin-copy"
  | "portfolio"
  | "brand-kit"
  | "email-signature"
  | "business-card";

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
  dimensions?: string;
  exportFormat?: string;
  isPremium?: boolean;
  bannerStyle?: {
    bgFrom: string;
    bgTo: string;
    accent: string;
    textColor: string;
    pattern: "grid" | "dots" | "waves" | "minimal";
  };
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
  },
  ...[
    ["pb-linkedin-personal-banner", "LinkedIn Personal Branding Banner", "linkedin-banner", "LinkedIn Banner (1584×396)", "1584 x 396 px", "PNG", false, "#5F4A8B", "#2D2147", "#FEF8D4", "grid", "All Professionals", "{{candidate.name}} — {{candidate.role}} | {{candidate.primarySkill}}"],
    ["pb-minimal-linkedin-banner", "Minimal LinkedIn Banner", "linkedin-banner", "LinkedIn Banner (1584×396)", "1584 x 396 px", "PNG", false, "#F7F5F2", "#E8DFF0", "#5F4A8B", "minimal", "Minimalists & Consultants", "{{candidate.name}} · {{candidate.role}} · {{candidate.location}}"],
    ["pb-corporate-linkedin-banner", "Corporate LinkedIn Banner", "linkedin-banner", "LinkedIn Banner (1584×396)", "1584 x 396 px", "PNG", true, "#28252D", "#49376F", "#FEF8D4", "grid", "Enterprise & Finance Leaders", "{{candidate.role}} · Strategic Delivery · {{candidate.experienceYears}}"],
    ["pb-software-dev-banner", "Software Developer Banner", "linkedin-banner", "LinkedIn Banner (1584×396)", "1584 x 396 px", "PNG", false, "#1E3A8A", "#28252D", "#FEF8D4", "dots", "Software Engineers", "Building scalable systems · {{candidate.skills}}"],
    ["pb-ai-engineer-banner", "AI Engineer Banner", "linkedin-banner", "LinkedIn Banner (1584×396)", "1584 x 396 px", "PNG", true, "#49376F", "#5F4A8B", "#FEF8D4", "waves", "AI & LLM Engineers", "Applied AI Systems · {{candidate.primarySkill}} · {{candidate.topProject}}"],
    ["pb-data-scientist-banner", "Data Scientist Banner", "linkedin-banner", "LinkedIn Banner (1584×396)", "1584 x 396 px", "PNG", true, "#0F766E", "#134E4A", "#FEF8D4", "dots", "Data Scientists & Analysts", "Turning noisy telemetry into product clarity · {{candidate.skills}}"],
    ["pb-designer-banner", "Designer Banner", "linkedin-banner", "LinkedIn Banner (1584×396)", "1584 x 396 px", "PNG", true, "#FEF8D4", "#E8DFF0", "#49376F", "waves", "Product & UI/UX Designers", "Crafted interfaces, design systems & user journeys · {{candidate.name}}"],
    ["pb-marketing-banner", "Marketing Professional Banner", "linkedin-banner", "LinkedIn Banner (1584×396)", "1584 x 396 px", "PNG", true, "#8F6224", "#49376F", "#FEF8D4", "minimal", "Growth & Brand Marketers", "Full-funnel demand generation & positioning · {{candidate.role}}"],
    ["pb-founder-banner", "Founder Banner", "linkedin-banner", "LinkedIn Banner (1584×396)", "1584 x 396 px", "PNG", true, "#28252D", "#5F4A8B", "#FEF8D4", "grid", "Founders & Operators", "Founder · Building {{candidate.topProject}} · Open to partnerships"],
    ["pb-student-banner", "Student Branding Banner", "linkedin-banner", "LinkedIn Banner (1584×396)", "1584 x 396 px", "PNG", false, "#174C3C", "#26382E", "#FEF8D4", "dots", "Students & Graduates", "{{candidate.degree}} @ {{candidate.college}} · Aspiring {{candidate.role}}"],
    ["pb-linkedin-headline", "Professional LinkedIn Headline", "linkedin-copy", "LinkedIn Headline", "220 chars max", "Text", false, "#5F4A8B", "#49376F", "#FEF8D4", "minimal", "Job Seekers & Professionals", "{{candidate.role}} | {{candidate.primarySkill}} | Built {{candidate.topProject}} | Exploring {{target.role}}"],
    ["pb-linkedin-about", "LinkedIn About Section", "about-me", "LinkedIn About Copy", "300-1800 chars", "Text", false, "#174C3C", "#31473A", "#FEF8D4", "minimal", "All LinkedIn Profiles", "I am a {{candidate.role}} focused on {{candidate.primarySkill}} and measurable engineering execution.\n\nHighlights:\n- Built {{candidate.topProject}} using {{candidate.skills}}\n- {{candidate.experienceYears}} shipping reliable web & backend platforms\n\nOpen to connecting on {{target.role}} opportunities: {{candidate.email}}"],
    ["pb-professional-bio", "Professional Bio", "bio", "Speaker & Website Bio", "100-140 words", "Text", false, "#334155", "#1E293B", "#FEF8D4", "minimal", "Conferences & Company Pages", "{{candidate.name}} is a {{candidate.role}} with {{candidate.experienceYears}} of experience building dependable products with {{candidate.skills}}. After graduating from {{candidate.college}}, they have focused on {{candidate.primarySkill}} and delivering impactful work such as {{candidate.topProject}}."],
    ["pb-executive-bio", "Executive Bio", "bio", "Board & Executive Bio", "160-200 words", "Text", true, "#6D2337", "#49376F", "#FEF8D4", "grid", "Executives & Directors", "{{candidate.name}} serves as a {{candidate.role}} partnering across product, engineering, and business leadership over {{candidate.experienceYears}}. Educated at {{candidate.college}} ({{candidate.degree}}), they champion high-trust execution and sustainable architecture."],
    ["pb-portfolio-intro", "Portfolio Introduction", "portfolio", "Portfolio Hero Copy", "Web Hero Block", "HTML", false, "#5F4A8B", "#7966A0", "#FEF8D4", "dots", "Developers & Designers", "Hi, I'm {{candidate.name}} — a {{candidate.role}} based in {{candidate.location}} crafting thoughtful systems with {{candidate.skills}}."],
    ["pb-personal-brand-kit", "Personal Brand Kit", "brand-kit", "Brand System Kit", "Colors + Type + Copy", "Bundle", true, "#5F4A8B", "#2D2147", "#FEF8D4", "grid", "Creators & Consultants", "Palette: #5F4A8B · #FEF8D4 · #28252D\nHeadline: {{candidate.name}} | {{candidate.role}}\nCore Pillars: {{candidate.primarySkill}}, {{candidate.skills}}"],
    ["pb-email-signature", "Professional Email Signature", "email-signature", "HTML Email Signature", "600 x 180 px HTML", "HTML", false, "#1D4ED8", "#28252D", "#FFFFFF", "minimal", "Daily Email Communication", "{{candidate.name}} | {{candidate.role}}\nE: {{candidate.email}} | P: {{candidate.phone}}\nLinkedIn: {{candidate.linkedinUrl}} | Portfolio: {{candidate.portfolioUrl}}"],
    ["pb-digital-business-card", "Digital Business Card", "business-card", "Digital Calling Card", "1050 x 600 px Card", "PNG/vCard", true, "#28252D", "#5F4A8B", "#FEF8D4", "grid", "Networking & Events", "{{candidate.name}}\n{{candidate.role}}\n{{candidate.email}} · {{candidate.phone}}\n{{candidate.location}}"],
    ["pb-portfolio-homepage", "Portfolio Homepage", "portfolio", "Portfolio Page Layout", "Multi-Section Web", "HTML", true, "#8F6224", "#28252D", "#FEF8D4", "waves", "Engineers & Designers", "Hero: {{candidate.name}} — {{candidate.role}}\nFeatured Project: {{candidate.topProject}}\nCore Stack: {{candidate.skills}}\nContact: {{candidate.email}}"],
    ["pb-personal-branding-profile", "Personal Branding Profile", "brand-kit", "Complete Identity Profile", "Full Brand Sheet", "Bundle", true, "#174C3C", "#23362F", "#FFFFFF", "minimal", "Senior ICs & Founders", "Identity: {{candidate.name}} ({{candidate.role}})\nMission: Building verified systems with {{candidate.primarySkill}}.\nFlagship Proof: {{candidate.topProject}}"],
    ["pb-professional-profile-sheet", "Professional Profile", "brand-kit", "Executive Profile Sheet", "A4 Profile Sheet", "PDF", false, "#174C3C", "#1F2937", "#FFFFFF", "minimal", "All Job Seekers", "{{candidate.name}} — {{candidate.role}}\nSummary: {{candidate.experienceYears}} focused on {{candidate.primarySkill}}.\nCore Skills: {{candidate.skills}}\nLinks: {{candidate.linkedinUrl}} · {{candidate.portfolioUrl}}"],
    ["pb-personal-brand-sheet", "Personal Brand Sheet", "brand-kit", "Brand Positioning Sheet", "A4 One-Pager", "PDF", true, "#1E3A5F", "#0F172A", "#F8FAFC", "grid", "Consultants & Senior ICs", "Tagline: Architecting reliable systems at scale.\nCore Expertise: {{candidate.primarySkill}}\nKey Highlight: {{candidate.topProject}}\nContact: {{candidate.email}}"],
    ["pb-professional-introduction", "Professional Introduction", "about-me", "Warm Intro Brief", "150-200 words", "Text/PDF", false, "#334155", "#1E293B", "#F8FAFC", "minimal", "Networking & Warm Intros", "Hello — I'm {{candidate.name}}, a {{candidate.role}} based in {{candidate.location}}.\n\nOver {{candidate.experienceYears}}, I have specialized in {{candidate.primarySkill}} and contributed to initiatives including {{candidate.topProject}}."],
    ["pb-career-portfolio-cover", "Career Portfolio Cover", "portfolio", "Portfolio Cover Sheet", "A4 Cover Sheet", "PDF", true, "#174C3C", "#112921", "#FFFFFF", "minimal", "Product, Eng & Design", "{{candidate.name}}\nSelected Case Studies & Engineering Portfolio\n\nPrimary Stack: {{candidate.skills}}\nPortfolio: {{candidate.portfolioUrl}} · {{candidate.linkedinUrl}}"],
    ["pb-linkedin-profile-sheet", "LinkedIn Profile Sheet", "linkedin-copy", "Complete LinkedIn Sheet", "Headline + About + Proof", "PDF/Text", false, "#0F766E", "#134E4A", "#FFFFFF", "minimal", "Active Job Candidates", "Headline: {{candidate.role}} | {{candidate.primarySkill}} | {{target.role}}\n\nAbout: Building dependable software across {{candidate.skills}} with verified delivery on {{candidate.topProject}}."],
    ["pb-personal-brand-statement", "Personal Brand Statement", "personal-statement", "Positioning Statement", "60-90 words", "Text/PDF", true, "#1F2937", "#111827", "#FFFFFF", "minimal", "Executives & Specialists", "I help engineering and product organizations ship resilient systems using {{candidate.primarySkill}} — uniting {{candidate.experienceYears}} of hands-on architecture with pragmatic execution."],
    ["pb-professional-one-pager", "Professional One-Pager", "brand-kit", "Executive One-Pager", "A4 Snapshot", "PDF", true, "#174C3C", "#28252D", "#FAF9F6", "grid", "Senior Engineers & Leads", "{{candidate.name}} | {{candidate.role}}\nCore Pillars: {{candidate.primarySkill}}\nSelected Outcome: {{candidate.topProject}}\nContact: {{candidate.email}} | {{candidate.location}}"],
    ["pb-career-highlights-sheet", "Career Highlights", "career-summary", "Verified Highlights Sheet", "A4 Digest", "PDF", false, "#334155", "#0F172A", "#FFFFFF", "minimal", "Interview Packets", "Career Highlights — {{candidate.name}}\n\n- Built and shipped {{candidate.topProject}}\n- Core Expertise: {{candidate.skills}}\n- Education: {{candidate.degree}}, {{candidate.college}}"],
    ["pb-professional-identity-sheet", "Professional Identity Sheet", "brand-kit", "Identity Standards Sheet", "A4 Brand Identity", "PDF", true, "#6D001A", "#28252D", "#FFFFFF", "minimal", "Founders & Advisors", "Identity Sheet: {{candidate.name}}\nRole: {{candidate.role}}\nFocus: {{candidate.primarySkill}}\nDirect Contact: {{candidate.email}} · {{candidate.linkedinUrl}}"],
  ].map(([id, name, subcategory, subcategoryLabel, dimensions, exportFormat, isPremium, bgFrom, bgTo, accent, pattern, recommendedFor, contentTemplate]): PersonalBrandingTemplate => ({
    id: id as string,
    name: name as string,
    subcategory: subcategory as PersonalBrandingSubcategory,
    subcategoryLabel: subcategoryLabel as string,
    tagline: `Editable ${subcategoryLabel} template calibrated for ${recommendedFor}.`,
    description: `Live-editable ${name} (${dimensions}) with one-click ${exportFormat} export and variable interpolation from your Hirevix profile.`,
    targetIdentity: recommendedFor as string,
    wordCountEstimate: dimensions as string,
    dimensions: dimensions as string,
    exportFormat: exportFormat as any,
    isPremium: Boolean(isPremium),
    bannerStyle: {
      bgFrom: bgFrom as string,
      bgTo: bgTo as string,
      accent: accent as string,
      textColor: ["#F7F5F2", "#FEF8D4"].includes(bgFrom as string) ? "#28252D" : "#FFFFFF",
      pattern: pattern as any,
    },
    defaultLength: "standard",
    defaultTone: isPremium ? "executive" : "professional",
    defaultTheme: "purple",
    contentTemplate: contentTemplate as string,
    recommendedFor: recommendedFor as string,
    highlights: [dimensions as string, `${exportFormat} Export`, "Live Profile Sync"],
  })),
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
  },
];
