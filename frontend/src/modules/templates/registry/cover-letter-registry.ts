export interface CoverLetterTemplateMetadata {
  id: string;
  name: string;
  category: "all" | "executive" | "tech" | "corporate" | "startup" | "creative" | "academic";
  categoryLabel: string;
  tagline: string;
  description: string;
  atsScore: number;
  isPremium: boolean;
  rating: number;
  uses: number;
  defaultTheme: string;
  layoutType: "Modern Header" | "Classical Formal" | "Tech Metrics" | "Minimalist Single" | "Startup Pitch" | "Harvard Serif" | "Creative Portfolio" | "Executive Strategic";
  recommendedFor: string;
  industry: string;
  aiMatchReason: string;
  previewImage?: string;
  sampleLetter: {
    recipientName: string;
    recipientTitle: string;
    companyName: string;
    companyAddress: string;
    salutation: string;
    opening: string;
    bodyParagraph1: string;
    bodyParagraph2: string;
    bulletHighlights?: string[];
    closing: string;
    signOff: string;
  };
}

export const COVER_LETTER_TEMPLATES_REGISTRY: CoverLetterTemplateMetadata[] = ([
  {
    id: "cl-modern-executive",
    name: "Modern Executive",
    category: "executive",
    categoryLabel: "Executive & Leadership",
    tagline: "High-contrast burgundy header with structured impact paragraphs and clean contact bar.",
    description: "Designed for senior engineers, directors, and managers. Features an executive contact strip, authoritative tone, and clean spacing optimized for quick recruiter skimming.",
    atsScore: 99,
    isPremium: true,
    rating: 4.96,
    uses: 18450,
    defaultTheme: "burgundy",
    layoutType: "Modern Header",
    recommendedFor: "Engineering Managers, Tech Leads, Senior Directors",
    industry: "Technology & Software",
    aiMatchReason: "99% ATS match rate with high visual hierarchy, ideal for senior engineering leaders.",
    sampleLetter: {
      recipientName: "Hiring Team & Engineering Leadership",
      recipientTitle: "Head of Talent Acquisition",
      companyName: "Stripe",
      companyAddress: "San Francisco, CA · Remote",
      salutation: "Dear Hiring Team,",
      opening: "I am writing to express my strong interest in the Staff Software Engineer position at Stripe. Having spent the last 8+ years architecting distributed transaction pipelines and leading cloud-native migrations, I have long admired Stripe's world-class engineering culture and developer-first API craftsmanship.",
      bodyParagraph1: "In my recent role at TechCorp, I spearheaded the overhaul of our distributed transaction layer across 14 microservices. This initiative reduced p99 API latency from 180ms to 24ms and improved checkout system availability to 99.99% uptime while serving over 3.2M daily active users.",
      bodyParagraph2: "Beyond technical architecture, I take pride in fostering high-velocity engineering teams. I have directly mentored 6 junior and mid-level engineers, established automated CI/CD security scanning, and partnered cross-functionally with Product and Compliance to deliver mission-critical payments infrastructure ahead of schedule.",
      bulletHighlights: [
        "Architected real-time event streaming pipeline processing 45k events/sec with zero data loss.",
        "Championed engineering excellence and automated testing, reducing production rollback rates by 38%."
      ],
      closing: "I would welcome the opportunity to discuss how my distributed systems expertise and engineering leadership can help accelerate Stripe's infrastructure roadmap. Thank you for your time and consideration.",
      signOff: "Sincerely,"
    }
  },
  {
    id: "cl-corporate-formal",
    name: "Corporate Standard",
    category: "corporate",
    categoryLabel: "Corporate & Finance",
    tagline: "Classical enterprise letterhead with strict ATS compliance and structured bullet achievements.",
    description: "The gold standard for Fortune 500 corporations, consulting firms, and financial institutions. 100% compliant with Workday, Taleo, and Greenhouse parsers.",
    atsScore: 100,
    isPremium: false,
    rating: 4.98,
    uses: 24200,
    defaultTheme: "corporate",
    layoutType: "Classical Formal",
    recommendedFor: "Software Engineers, Consultants, Financial Analysts",
    industry: "Enterprise, Finance & Banking",
    aiMatchReason: "100% ATS readability score across all enterprise applicant tracking systems.",
    sampleLetter: {
      recipientName: "Ms. Sarah Jenkins",
      recipientTitle: "Director of Enterprise Technology",
      companyName: "Goldman Sachs",
      companyAddress: "200 West Street, New York, NY 10282",
      salutation: "Dear Ms. Jenkins,",
      opening: "Please accept this letter and accompanying resume in application for the Senior Software Engineer position within Enterprise Platforms at Goldman Sachs. With a robust background in low-latency backend systems and microservice orchestration, I am eager to contribute to your core trading platforms.",
      bodyParagraph1: "Throughout my career, I have focused on building resilient, highly compliant backend solutions. At my current organization, I led the development of a real-time risk assessment engine that processed $120M+ in daily transaction volume, reducing processing bottlenecks by 42% and achieving strict SOX compliance.",
      bodyParagraph2: "I am particularly drawn to Goldman Sachs' commitment to continuous technological modernization. My extensive background in Java, Python, Kubernetes, and event-driven architecture directly aligns with the key qualifications outlined in the job specification.",
      bulletHighlights: [
        "Delivered zero-downtime database migration handling 50TB+ of mission-critical financial records.",
        "Automated compliance audit reporting, saving 120+ engineering hours per quarter."
      ],
      closing: "I look forward to discussing how my experience delivering high-stakes software solutions aligns with the strategic priorities of your group. Thank you for your review.",
      signOff: "Respectfully,"
    }
  },
  {
    id: "cl-tech-metrics",
    name: "Tech Specialist",
    category: "tech",
    categoryLabel: "Tech & AI Specialist",
    tagline: "Metric-driven, engineering-focused cover letter highlighting quantifiable wins and stack mastery.",
    description: "Tailored for software engineers, DevOps practitioners, and AI researchers who let their technical achievements and measurable metrics speak for themselves.",
    atsScore: 98,
    isPremium: true,
    rating: 4.94,
    uses: 19800,
    defaultTheme: "slate",
    layoutType: "Tech Metrics",
    recommendedFor: "Full Stack Developers, AI/ML Engineers, Cloud Architects",
    industry: "Deep Tech & Cloud Computing",
    aiMatchReason: "Emphasizes technical stack match and quantifiable engineering impact.",
    sampleLetter: {
      recipientName: "Engineering Hiring Committee",
      recipientTitle: "AI & Platform Engineering",
      companyName: "Anthropic",
      companyAddress: "San Francisco, CA",
      salutation: "Dear Anthropic Engineering Team,",
      opening: "I am writing to apply for the Full Stack AI Engineer role at Anthropic. As a developer passionate about safe, scalable AI systems, I have spent the last 5 years building developer interfaces, real-time LLM orchestration layers, and high-throughput data processing workflows.",
      bodyParagraph1: "Recently, I designed and deployed an intelligent search and summarization pipeline using TypeScript, Python, and vector databases. The system served 500k+ monthly queries with sub-120ms response times and reduced LLM API token costs by 34% through intelligent semantic caching.",
      bodyParagraph2: "Anthropic's focus on constitutional AI and safety-grounded systems resonates deeply with my personal engineering philosophy. I am eager to apply my expertise in Next.js, FastAPI, and model evaluation tooling to enhance your developer platforms.",
      bulletHighlights: [
        "Engineered streaming inference UI handling real-time token rendering with zero UI lag.",
        "Authored open-source benchmark suite adopted by 2,000+ developers in the AI ecosystem."
      ],
      closing: "I would be thrilled to discuss how my full-stack capabilities can support your upcoming platform launches. Thank you for your time.",
      signOff: "Best regards,"
    }
  },
  {
    id: "cl-minimalist-ats",
    name: "Minimalist ATS",
    category: "corporate",
    categoryLabel: "Pure ATS Standard",
    tagline: "Ultra-clean single-column typography designed for 100% algorithmic readability.",
    description: "Zero distraction, mathematically spaced letter format that guarantees 100% parser compatibility with Workday, iCIMS, SmartRecruiters, and Greenhouse.",
    atsScore: 100,
    isPremium: false,
    rating: 4.97,
    uses: 31000,
    defaultTheme: "charcoal",
    layoutType: "Minimalist Single",
    recommendedFor: "All Industries, General Applications, High-Volume Submissions",
    industry: "Cross-Industry Universal",
    aiMatchReason: "Universal compatibility with all legacy and modern ATS scanning engines.",
    sampleLetter: {
      recipientName: "Hiring Manager",
      recipientTitle: "Talent Acquisition",
      companyName: "Amazon Web Services",
      companyAddress: "Seattle, WA",
      salutation: "Dear Hiring Manager,",
      opening: "I am writing to express my strong interest in the Software Development Engineer II position at Amazon Web Services (AWS). With comprehensive experience in distributed systems, Java, and cloud architecture, I am enthusiastic about contributing to AWS core services.",
      bodyParagraph1: "In my previous role, I designed and implemented a multi-tenant cloud storage gateway that supported 10M+ daily operations. By introducing predictive caching and connection pooling, our team reduced storage retrieval latency by 45% and lowered cloud compute costs by $140,000 annually.",
      bodyParagraph2: "I thrive in customer-obsessed environments where scalable architecture and operational excellence are paramount. My background in AWS CDK, DynamoDB, and ECS aligns closely with the technical scope described in your job posting.",
      bulletHighlights: [
        "Led incident response and root-cause analysis, improving system MTTR from 45 mins to 8 mins.",
        "Spearheaded automated unit and integration testing suite achieving 92% code coverage."
      ],
      closing: "I welcome the opportunity to speak with you regarding how my technical qualifications and operational rigor can add immediate value to AWS. Thank you for your consideration.",
      signOff: "Sincerely,"
    }
  },
  {
    id: "cl-startup-pitch",
    name: "Startup Vanguard",
    category: "startup",
    categoryLabel: "Startup & High Velocity",
    tagline: "Energetic, value-first pitch format tailored for fast-moving startups and scale-ups.",
    description: "Designed for candidates applying to Series A-C startups. Emphasizes 0-to-1 execution, ownership mentality, and rapid shipping velocity.",
    atsScore: 97,
    isPremium: true,
    rating: 4.92,
    uses: 14600,
    defaultTheme: "emerald",
    layoutType: "Startup Pitch",
    recommendedFor: "Founding Engineers, Product Engineers, Growth Leads",
    industry: "Venture-Backed Startups",
    aiMatchReason: "Highlights velocity, product ownership, and cross-functional agility.",
    sampleLetter: {
      recipientName: "Alex Vance & The Founding Team",
      recipientTitle: "CTO & Co-Founder",
      companyName: "Linear",
      companyAddress: "San Francisco, CA",
      salutation: "Hi Alex & Team,",
      opening: "I've been an avid Linear user since the early beta, and I am thrilled to apply for the Product Engineer role. I love products that obsess over speed, keyboard shortcuts, and craftsmanship, and I would be honored to help build the future of software project management.",
      bodyParagraph1: "At my current venture-backed startup, I operate as an end-to-end product engineer. I designed and shipped our real-time collaboration canvas from scratch in React, WebSockets, and Node.js in under 6 weeks, which increased 30-day user retention by 28%.",
      bodyParagraph2: "I thrive in small, autonomous teams where engineers talk directly with users, write tight specs, and ship updates daily. I don't just write code; I think deeply about UX polish, micro-interactions, and 60fps performance.",
      bulletHighlights: [
        "Built offline-first sync engine with optimistic updates and conflict resolution.",
        "Reduced initial application bundle size by 52% through code-splitting and asset optimization."
      ],
      closing: "I would love to grab 15 minutes to chat about your engineering roadmap and show you how I can hit the ground running on day one. Thanks for building such an incredible tool!",
      signOff: "Cheers,"
    }
  },
  {
    id: "cl-harvard-classical",
    name: "Harvard Classical",
    category: "academic",
    categoryLabel: "Academic & Legal",
    tagline: "Prestigious centered serif header with elegant proportions and refined academic formatting.",
    description: "Perfect for research scientists, academic fellows, legal professionals, and policy analysts. Inspired by Ivy League institutional guidelines.",
    atsScore: 100,
    isPremium: false,
    rating: 4.95,
    uses: 16700,
    defaultTheme: "forest",
    layoutType: "Harvard Serif",
    recommendedFor: "Researchers, Data Scientists, Legal & Policy Consultants",
    industry: "Academia, Research & Healthcare",
    aiMatchReason: "100% compliant with institutional and academic hiring standards.",
    sampleLetter: {
      recipientName: "Search Committee",
      recipientTitle: "Department of Biomedical Informatics",
      companyName: "Stanford University School of Medicine",
      companyAddress: "Stanford, CA 94305",
      salutation: "To the Search Committee,",
      opening: "I am writing to submit my application for the Computational Research Scientist position at the Stanford Center for Biomedical Informatics. With a Ph.D. in Computer Science and 4 years of postdoctoral research in genomic sequence modeling, I am eager to contribute to your computational biology initiatives.",
      bodyParagraph1: "My primary research focuses on applying deep learning architectures to large-scale multi-omic datasets. In my recent publication in Nature Communications, our team introduced an attention-based variant classification model that improved pathogenic variant prediction accuracy by 19% across diverse patient cohorts.",
      bodyParagraph2: "I have extensive experience collaborating with clinical oncologists, bioinformaticians, and biostatisticians to translate raw sequencing data into actionable clinical insights. I am excited by Stanford's interdisciplinary research environment.",
      bulletHighlights: [
        "Authored 8 peer-reviewed publications with over 600 academic citations.",
        "Managed high-performance compute clusters processing 200TB+ sequencing repositories."
      ],
      closing: "Thank you for your consideration of my application. I look forward to the possibility of discussing how my research background aligns with your ongoing projects.",
      signOff: "Sincerely yours,"
    }
  },
  {
    id: "cl-creative-portfolio",
    name: "Creative Vanguard",
    category: "creative",
    categoryLabel: "Design & Product",
    tagline: "Sleek left accent strip with modern typography and expressive personal branding.",
    description: "Tailored for Product Designers, UX Leads, Brand Strategists, and Creative Directors looking to make an immediate visual impression.",
    atsScore: 96,
    isPremium: true,
    rating: 4.91,
    uses: 12300,
    defaultTheme: "indigo",
    layoutType: "Creative Portfolio",
    recommendedFor: "Product Designers, UX Directors, Creative Directors",
    industry: "Design, Media & Consumer Tech",
    aiMatchReason: "Combines strong design aesthetics with verified ATS parseability.",
    sampleLetter: {
      recipientName: "Design Leadership",
      recipientTitle: "VP of Product Design",
      companyName: "Airbnb",
      companyAddress: "888 Brannan St, San Francisco, CA",
      salutation: "Hello Airbnb Design Team,",
      opening: "I am thrilled to apply for the Staff Product Designer role at Airbnb. Airbnb's devotion to thoughtful hospitality, micro-interactions, and human-centered design has deeply influenced my own career as a design leader.",
      bodyParagraph1: "Over the past 7 years, I have led product design squads across mobile and web platforms. At my previous role, I spearheaded the complete redesign of our core checkout and onboarding flows, increasing conversion rates by 22% and improving accessibility scores to WCAG AAA compliance.",
      bodyParagraph2: "I bridge the gap between high-level brand storytelling and pixel-perfect design systems. Working closely with engineering, I ensure that design tokens and component libraries are seamlessly maintained from Figma to React.",
      bulletHighlights: [
        "Created unified design system utilized by 45+ designers and 120+ software engineers.",
        "Conducted 80+ hours of user research and usability testing across 6 global markets."
      ],
      closing: "I would love the opportunity to walk through my portfolio and discuss how we can create unforgettable digital experiences together. Thank you for your time!",
      signOff: "Warmly,"
    }
  },
  {
    id: "cl-executive-director",
    name: "Executive Director",
    category: "executive",
    categoryLabel: "C-Level & Executive",
    tagline: "Commanding executive layout featuring strategic revenue metrics and board-level accomplishments.",
    description: "Crafted specifically for VP of Engineering, Chief Technology Officers, and General Managers driving enterprise transformations.",
    atsScore: 99,
    isPremium: true,
    rating: 4.99,
    uses: 11200,
    defaultTheme: "burgundy",
    layoutType: "Executive Strategic",
    recommendedFor: "VPs of Engineering, CTOs, Enterprise General Managers",
    industry: "Executive Leadership",
    aiMatchReason: "Structured for high-level strategic transformation and executive board review.",
    sampleLetter: {
      recipientName: "Board of Directors & Executive Search Committee",
      recipientTitle: "Chief Executive Officer",
      companyName: "Enterprise Cloud Dynamics",
      companyAddress: "Austin, TX",
      salutation: "Distinguished Members of the Search Committee,",
      opening: "I am submitting my candidacy for the Vice President of Engineering position at Enterprise Cloud Dynamics. With 14+ years of executive technology leadership scaling organizations from $15M to $120M in Annual Recurring Revenue, I offer proven expertise in engineering transformation.",
      bodyParagraph1: "In my tenure as VP of Engineering at CloudScale, I restructured a 180-person global engineering division across North America and Europe. Under my leadership, we accelerated feature delivery velocity by 65%, reduced annual cloud infrastructure spend by $2.4M, and maintained 99.999% platform availability.",
      bodyParagraph2: "My leadership approach aligns technical innovation directly with bottom-line enterprise growth. I have led 3 successful enterprise product launches, established patent-generating AI R&D labs, and fostered an inclusive engineering culture with a 94% retention rate over 4 consecutive years.",
      bulletHighlights: [
        "Scaled engineering organization from 45 to 180+ while maintaining top-quartile employee engagement.",
        "Partnered with Chief Revenue Officer to close $40M+ in Fortune 100 enterprise software contracts."
      ],
      closing: "I look forward to discussing how my strategic leadership, technical depth, and commercial focus will drive the next phase of exponential growth for Enterprise Cloud Dynamics.",
      signOff: "With highest regards,"
    }
  }
] as CoverLetterTemplateMetadata[]).map((tmpl: any) => ({
  ...tmpl,
  previewImage: (tmpl as any).previewImage || `/templates/previews/${tmpl.id}.svg`,
})) as CoverLetterTemplateMetadata[];
