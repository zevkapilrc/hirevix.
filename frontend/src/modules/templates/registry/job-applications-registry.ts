export type JobAppSubcategory =
  | "job-email"
  | "internship"
  | "referral"
  | "recruiter-outreach"
  | "follow-up";

export interface JobApplicationTemplate {
  id: string;
  name: string;
  subcategory: JobAppSubcategory;
  subcategoryLabel: string;
  tagline: string;
  description: string;
  atsScore: number;
  isPremium: boolean;
  rating: number;
  uses: number;
  defaultTone: "professional" | "confident" | "concise" | "friendly" | "technical" | "executive" | "student" | "startup";
  defaultTheme: string;
  subjectLineTemplate: string;
  bodyTemplate: string;
  recommendedFor: string;
  previewImage?: string;
  highlights: string[];
}

export const JOB_APPLICATIONS_REGISTRY: JobApplicationTemplate[] = ([
  // ── A. JOB APPLICATION EMAIL ──
  {
    id: "app-standard-pro",
    name: "Standard Professional Application",
    subcategory: "job-email",
    subcategoryLabel: "Job Application Email",
    tagline: "The benchmark formal application format for corporate and enterprise hiring.",
    description: "Structured with a compelling opening, quantified technical achievements, resume mention, and a clear call-to-action.",
    atsScore: 100,
    isPremium: false,
    rating: 4.98,
    uses: 38200,
    defaultTone: "professional",
    defaultTheme: "burgundy",
    subjectLineTemplate: "Application for {{target.role}} - {{candidate.name}}",
    bodyTemplate: `Dear {{recruiter.name}},

I am writing to express my strong interest in the {{target.role}} position at {{target.company}}. With {{candidate.experienceYears}} of experience specializing in {{candidate.primarySkill}}, I have a proven track record of architecting scalable systems and delivering measurable product impact.

In my recent projects, such as {{candidate.topProject}}, I successfully applied {{candidate.skills}} to streamline core architecture and improve platform reliability. I have closely followed {{target.company}}'s leadership in the industry and am enthusiastic about the prospect of contributing to your team's mission.

I have attached my resume for your detailed review. I would welcome the opportunity to speak with you regarding how my technical qualifications align with the needs of {{target.company}}.

Thank you for your time and consideration.

Warm regards,

{{candidate.name}}
{{candidate.role}}
{{candidate.email}} | {{candidate.phone}}
{{candidate.linkedinUrl}}`,
    recommendedFor: "Software Engineers, Consultants, Enterprise Professionals",
    highlights: ["Formal greeting", "Quantifiable track record", "Direct resume reference", "Professional sign-off"]
  },
  {
    id: "app-fresher-grad",
    name: "Fresher & Graduate Application",
    subcategory: "job-email",
    subcategoryLabel: "Job Application Email",
    tagline: "Emphasizes foundational coursework, academic projects, and learning velocity.",
    description: "Designed for recent university graduates and entry-level candidates looking to break into the tech and corporate sector.",
    atsScore: 99,
    isPremium: false,
    rating: 4.95,
    uses: 42100,
    defaultTone: "student",
    defaultTheme: "emerald",
    subjectLineTemplate: "Application for Entry-Level {{target.role}} - {{candidate.name}} ({{candidate.degree}}, {{candidate.college}})",
    bodyTemplate: `Dear {{recruiter.name}},

I am writing to apply for the {{target.role}} role at {{target.company}}. As a recent graduate holding a {{candidate.degree}} from {{candidate.college}}, I have built strong foundations in {{candidate.skills}} and am eager to kickstart my engineering career with your team.

During my academic tenure, I led the development of {{candidate.topProject}}, where I utilized {{candidate.primarySkill}} to solve complex practical challenges. Beyond classroom coursework, I am an active open-source contributor and fast learner who thrives in collaborative development environments.

{{target.company}}'s dedication to engineering craftsmanship and innovative products makes it the ideal environment for me to contribute meaningfully from day one.

My resume and portfolio are attached for your review. I look forward to the possibility of discussing how my skills and energy can support {{target.company}}.

Sincerely,

{{candidate.name}}
{{candidate.email}} | {{candidate.phone}}
{{candidate.portfolioUrl}}`,
    recommendedFor: "New Grads, Freshers, Entry-Level Developers",
    highlights: ["Degree & university prominence", "Project showcase", "Growth mindset emphasis"]
  },
  {
    id: "app-experienced-pro",
    name: "Experienced Specialist Application",
    subcategory: "job-email",
    subcategoryLabel: "Job Application Email",
    tagline: "High-impact, metric-focused application designed for senior and staff practitioners.",
    description: "Highlights executive maturity, complex distributed systems expertise, and cross-functional leadership.",
    atsScore: 99,
    isPremium: true,
    rating: 4.97,
    uses: 29400,
    defaultTone: "executive",
    defaultTheme: "navy",
    subjectLineTemplate: "{{candidate.name}} - Senior Candidacy for {{target.role}} at {{target.company}}",
    bodyTemplate: `Dear {{recruiter.name}},

Please accept my application for the {{target.role}} position at {{target.company}}. Over the past {{candidate.experienceYears}}, I have specialized in {{candidate.primarySkill}}, driving major architectural migrations and scaling high-velocity engineering teams.

Key highlights of my background include:
• Spearheading {{candidate.topProject}}, reducing system latency and infrastructure costs while maintaining 99.99% availability.
• Deep proficiency across {{candidate.skills}}, delivering robust developer platforms and enterprise-grade solutions.
• Mentoring mid-level engineers and establishing continuous deployment best practices.

I have long respected {{target.company}}'s engineering standards and would be thrilled to bring my technical depth to your upcoming platform milestones.

My resume is attached. I look forward to an introductory discussion at your convenience.

Best regards,

{{candidate.name}}
{{candidate.role}}
{{candidate.email}} | {{candidate.phone}}
{{candidate.linkedinUrl}}`,
    recommendedFor: "Senior Engineers, Tech Leads, Staff Architects",
    highlights: ["Bulletized metrics", "Senior leadership focus", "Clear value proposition"]
  },
  {
    id: "app-startup-speed",
    name: "Startup & High-Growth Application",
    subcategory: "job-email",
    subcategoryLabel: "Job Application Email",
    tagline: "Concise, passionate pitch highlighting 0-to-1 ownership and shipping velocity.",
    description: "Tailored for early-stage to Series B venture-backed scale-ups looking for autonomous builders.",
    atsScore: 97,
    isPremium: true,
    rating: 4.93,
    uses: 19800,
    defaultTone: "startup",
    defaultTheme: "charcoal",
    subjectLineTemplate: "Product-minded {{target.role}} interested in joining {{target.company}} - {{candidate.name}}",
    bodyTemplate: `Hi {{recruiter.name}} & {{target.company}} Team,

I've been closely following {{target.company}}'s recent product launches and love your focus on speed and user experience. I'm reaching out to apply for the {{target.role}} opening.

I'm a builder with {{candidate.experienceYears}} of experience shipping products using {{candidate.skills}}. Recently, I built {{candidate.topProject}}, owning everything from architecture to UX refinement. I thrive in tight feedback loops, talk directly to users, and care deeply about shipping fast without compromising code quality.

I'd love to help accelerate your roadmap at {{target.company}}. My resume and GitHub are attached.

Are you free for a quick 10-minute chat this week?

Cheers,

{{candidate.name}}
{{candidate.portfolioUrl}} | {{candidate.email}}`,
    recommendedFor: "Founding Engineers, Product Engineers, Growth Hackers",
    highlights: ["Speed-to-value hook", "0-to-1 ownership", "Direct 10-min meeting CTA"]
  },

  // ── B. INTERNSHIP APPLICATION ──
  {
    id: "intern-tech-general",
    name: "Technical Software Internship",
    subcategory: "internship",
    subcategoryLabel: "Internship Application",
    tagline: "Highlight university coursework, coding skills, and availability for summer/fall.",
    description: "Designed for CS/engineering students applying for software engineering and developer internships.",
    atsScore: 99,
    isPremium: false,
    rating: 4.96,
    uses: 35600,
    defaultTone: "student",
    defaultTheme: "emerald",
    subjectLineTemplate: "Summer {{target.role}} Internship Application - {{candidate.name}} ({{candidate.college}})",
    bodyTemplate: `Dear {{recruiter.name}},

I am writing to apply for the {{target.role}} Internship position at {{target.company}} for the upcoming term. I am currently pursuing my {{candidate.degree}} at {{candidate.college}} with a strong focus on {{candidate.primarySkill}}.

Through hands-on coursework and independent projects like {{candidate.topProject}}, I have developed practical expertise in {{candidate.skills}}. I am excited by {{target.company}}'s technical challenges and would love the opportunity to contribute to real-world production features during my internship.

I am available full-time for a 12-16 week internship starting June 2025. Attached are my resume and GitHub profile.

Thank you for your review. I look forward to hearing from you.

Sincerely,

{{candidate.name}}
{{candidate.college}} · Class of 2026
{{candidate.email}} | {{candidate.phone}}
{{candidate.portfolioUrl}}`,
    recommendedFor: "Undergrad CS Students, Bootcamp Grads, Summer Interns",
    highlights: ["Clear start date & availability", "Coursework alignment", "GitHub & project link"]
  },
  {
    id: "intern-aiml-research",
    name: "AI / ML & Data Science Internship",
    subcategory: "internship",
    subcategoryLabel: "Internship Application",
    tagline: "Tailored for applied machine learning, neural networks, and data science research.",
    description: "Highlights model development, mathematical foundations, and ML project portfolios.",
    atsScore: 98,
    isPremium: true,
    rating: 4.94,
    uses: 22100,
    defaultTone: "technical",
    defaultTheme: "slate",
    subjectLineTemplate: "AI/ML Engineering Intern Application - {{candidate.name}} ({{candidate.college}})",
    bodyTemplate: `Dear {{recruiter.name}},

I am excited to submit my application for the {{target.role}} Internship at {{target.company}}. As a student in {{candidate.degree}} at {{candidate.college}}, my research and practical interests center around deep learning, LLM tooling, and scalable data pipelines.

Recently, I developed {{candidate.topProject}}, leveraging {{candidate.skills}} to achieve state-of-the-art benchmark results. I am particularly fascinated by {{target.company}}'s work in applied AI and would love to bring my analytical rigor to your research and engineering teams.

I have attached my resume and research write-up for your consideration. I am available for immediate interviews.

Best regards,

{{candidate.name}}
{{candidate.email}} | {{candidate.portfolioUrl}}`,
    recommendedFor: "AI/ML Students, Data Science Interns, Research Fellows",
    highlights: ["Model evaluation focus", "Research write-up reference", "Mathematical rigor"]
  },

  // ── C. REFERRAL REQUEST ──
  {
    id: "ref-linkedin-connection",
    name: "LinkedIn Warm Referral Request",
    subcategory: "referral",
    subcategoryLabel: "Referral Request",
    tagline: "Polite, friction-free message asking a 1st/2nd degree connection for a referral.",
    description: "Contains all necessary job links, background summary, and resume attachment info so the employee can refer in 60 seconds.",
    atsScore: 98,
    isPremium: false,
    rating: 4.98,
    uses: 48900,
    defaultTone: "friendly",
    defaultTheme: "indigo",
    subjectLineTemplate: "Exploring {{target.role}} opportunities at {{target.company}} / Referral Inquiry",
    bodyTemplate: `Hi {{target.referralContactName}},

I hope you're having a great week!

I came across the {{target.role}} opening at {{target.company}} and was immediately excited by the scope of the role. Given your experience at {{target.company}}, I wanted to reach out and ask if you'd be open to submitting a referral on my behalf?

A quick snapshot of my background:
• {{candidate.experienceYears}} in {{candidate.primarySkill}}, recently built {{candidate.topProject}}.
• Strong domain skills across {{candidate.skills}}.

I've attached my resume and the exact Job ID to make the submission seamless. If you have 5 minutes for a quick chat about team culture, I'd love to connect!

Thanks so much for your support,

{{candidate.name}}
{{candidate.linkedinUrl}}`,
    recommendedFor: "Job Seekers Networking with Employees & Alumni",
    highlights: ["Low friction for employee", "60-second summary", "Pre-packaged details"]
  },
  {
    id: "ref-alumni-connection",
    name: "University Alumni Referral Outreach",
    subcategory: "referral",
    subcategoryLabel: "Referral Request",
    tagline: "Leverages shared alma mater connection for high-response referral conversions.",
    description: "Builds instant rapport via university connection and asks for advice or internal routing.",
    atsScore: 99,
    isPremium: false,
    rating: 4.96,
    uses: 27800,
    defaultTone: "friendly",
    defaultTheme: "forest",
    subjectLineTemplate: "Fellow {{candidate.college}} Alum interested in {{target.company}} - {{candidate.name}}",
    bodyTemplate: `Hi {{target.referralContactName}},

I noticed on LinkedIn that we both graduated from {{candidate.college}}! It's always inspiring to see alumni doing great work at leading companies like {{target.company}}.

I'm currently looking at the {{target.role}} opening on your engineering team. Having spent the last {{candidate.experienceYears}} building systems with {{candidate.skills}}, I feel my background aligns closely with the team's tech stack.

Would you be open to sharing your perspective on the engineering culture at {{target.company}}, or potentially passing along my resume for the role?

I've attached my resume for reference. Thank you so much for your time and Go {{candidate.college}}!

Warm regards,

{{candidate.name}}
{{candidate.degree}}, {{candidate.college}}
{{candidate.linkedinUrl}}`,
    recommendedFor: "Alumni Networks, University Communities",
    highlights: ["Alumni affinity bond", "Respectful ask", "Resume pre-attached"]
  },

  // ── D. RECRUITER OUTREACH ──
  {
    id: "rec-cold-inquiry",
    name: "Recruiter Cold Outreach",
    subcategory: "recruiter-outreach",
    subcategoryLabel: "Recruiter Outreach",
    tagline: "Direct, high-conversion message to talent acquisition leads and hiring managers.",
    description: "Captures attention in under 15 seconds with a tight hook and clear match to open requisitions.",
    atsScore: 99,
    isPremium: true,
    rating: 4.95,
    uses: 36700,
    defaultTone: "concise",
    defaultTheme: "burgundy",
    subjectLineTemplate: "{{target.role}} candidate - {{candidate.name}} ({{candidate.experienceYears}} · {{candidate.primarySkill}})",
    bodyTemplate: `Hi {{recruiter.name}},

I saw that you lead talent acquisition for {{target.company}}'s engineering group. I'm reaching out to introduce myself for the {{target.role}} position.

Quick background on my qualifications:
• {{candidate.experienceYears}} delivering scalable applications in {{candidate.skills}}.
• Key project: {{candidate.topProject}}, delivering high performance and verified reliability.
• Background in {{candidate.degree}} from {{candidate.college}}.

I've attached my resume and would appreciate 10 minutes to discuss how my skill set maps to your team's current hiring goals.

Best regards,

{{candidate.name}}
{{candidate.email}} | {{candidate.phone}}
{{candidate.linkedinUrl}}`,
    recommendedFor: "Direct Messaging to In-House Recruiters & Headhunters",
    highlights: ["15-second scan layout", "Bulletized qualifications", "Easy 10-min meeting ask"]
  },

  // ── E. FOLLOW-UP / APPLICATION STATUS ──
  {
    id: "followup-post-interview",
    name: "Post-Interview Thank You & Follow-Up",
    subcategory: "follow-up",
    subcategoryLabel: "Follow-up / Application Status",
    tagline: "Reiterates excitement, references discussion points, and confirms enthusiasm.",
    description: "Sent within 24 hours of an interview to solidify candidate impression with hiring managers.",
    atsScore: 100,
    isPremium: false,
    rating: 4.99,
    uses: 51200,
    defaultTone: "professional",
    defaultTheme: "navy",
    subjectLineTemplate: "Thank you for the interview - {{target.role}} at {{target.company}} ({{candidate.name}})",
    bodyTemplate: `Dear {{recruiter.name}},

Thank you so much for taking the time to speak with me today about the {{target.role}} position at {{target.company}}. I truly enjoyed our conversation regarding your current technical roadmap and architecture goals.

Our discussion reinforced my enthusiasm for the role. I am confident that my background in {{candidate.skills}} and experience delivering projects like {{candidate.topProject}} will allow me to hit the ground running and add immediate value to your team.

Please let me know if you need any additional code samples, references, or information from my end. I look forward to hearing about next steps!

Warm regards,

{{candidate.name}}
{{candidate.email}} | {{candidate.phone}}`,
    recommendedFor: "All Candidates After Technical / Managerial Interviews",
    highlights: ["24-hour response window", "Technical reinforcement", "Warm professional closure"]
  },
  {
    id: "followup-application-status",
    name: "Application Status Check-In",
    subcategory: "follow-up",
    subcategoryLabel: "Follow-up / Application Status",
    tagline: "Polite check-in sent 7-10 days after submitting an application with zero pressure.",
    description: "Reaffirms active interest in the role while asking for an update on the hiring timeline.",
    atsScore: 100,
    isPremium: false,
    rating: 4.94,
    uses: 33400,
    defaultTone: "professional",
    defaultTheme: "charcoal",
    subjectLineTemplate: "Following Up: {{target.role}} Application - {{candidate.name}}",
    bodyTemplate: `Dear {{recruiter.name}},

I hope you are having a productive week.

I am writing to politely follow up on the status of my application for the {{target.role}} position at {{target.company}}, submitted on [Date of Submission]. 

I remain very enthusiastic about {{target.company}}'s mission and believe my expertise in {{candidate.skills}} and {{candidate.primarySkill}} makes me a strong fit for your team.

I understand you are reviewing many candidates, but I would appreciate any update on the timeline for next steps. I've re-attached my resume for convenience.

Thank you again for your time and consideration.

Sincerely,

{{candidate.name}}
{{candidate.email}} | {{candidate.phone}}`,
    recommendedFor: "Candidates Waiting for Application Updates",
    highlights: ["Respectful cadence", "Timeline inquiry", "Resume re-attached"]
  }
] as JobApplicationTemplate[]).map((tmpl: any) => ({
  ...tmpl,
  previewImage: (tmpl as any).previewImage || `/templates/previews/${tmpl.id}.svg`,
})) as JobApplicationTemplate[];
