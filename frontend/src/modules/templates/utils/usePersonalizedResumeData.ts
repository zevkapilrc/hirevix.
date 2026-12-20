"use client";

import { useMemo } from "react";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import { useAuthStore } from "@/src/store/useAuthStore";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { useResumeAIStore } from "@/src/modules/resume-ai/store/useResumeAIStore";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";
import { ResumeData, DEFAULT_RESUME_DATA } from "../types/template-types";
import { convertAnalysisResultToResumeData } from "./resumeDataAdapter";

// â”€â”€ DIVERSE REALISTIC CANDIDATE PERSONAS FOR NON-LOGGED-IN VISITORS â”€â”€
export const DIVERSE_SAMPLE_CANDIDATES: Record<string, ResumeData> = {
  "classic-ats": {
    ...DEFAULT_RESUME_DATA,
    personalInfo: {
      fullName: "Elsa",
      professionalTitle: "Senior Strategy & Management Consultant",
      email: "david.reynolds@reynolds-advisory.com",
      phone: "+1 (617) 495-1000",
      location: "Boston, MA",
      linkedin: "linkedin.com/in/david-reynolds-ivy",
      portfolio: "reynolds-consulting.org",
    },
    summary:
      "Harvard MBA and ex-McKinsey engagement manager with 7+ years of experience leading cross-border M&A diligence, operational turnarounds, and digital transformation initiatives for Fortune 100 enterprise clients across North America and Europe.",
    experience: [
      {
        id: "exp-c1",
        company: "McKinsey & Company",
        position: "Engagement Manager - Strategy & Private Equity",
        location: "Boston, MA",
        startDate: "2021",
        endDate: "Present",
        current: true,
        description: "Directed 14 end-to-end commercial due diligence engagements across SaaS and Healthcare portfolios.",
        achievements: [
          "Identified $140M in operational synergies for a $2.4B cross-border healthcare enterprise buyout.",
          "Restructured supply chain procurement workflows, yielding 18% cost reductions in 9 months.",
          "Managed client steering committee meetings with C-level stakeholders across 6 countries.",
        ],
        technologies: ["Financial Modeling", "Due Diligence", "M&A Strategy", "Valuation", "Executive Communication"],
      },
      {
        id: "exp-c2",
        company: "Bain & Company",
        position: "Senior Associate Consultant",
        location: "New York, NY",
        startDate: "2018",
        endDate: "2021",
        current: false,
        description: "Led analytical workstreams evaluating growth equity and SaaS unit economics.",
        achievements: [
          "Developed financial pricing model boosting enterprise ARR by $22M within 12 months.",
          "Synthesized customer telemetry data across 45,000 corporate survey respondents.",
        ],
        technologies: ["SQL", "Excel LBO Models", "Competitive Intelligence", "Tableau"],
      },
    ],
    education: [
      {
        id: "edu-c1",
        institution: "Harvard Business School",
        degree: "Master of Business Administration (MBA)",
        field: "General Management & Strategy",
        location: "Boston, MA",
        startDate: "2019",
        endDate: "2021",
        honors: ["Baker Scholar (Top 5%)", "President, Private Equity Club"],
      },
      {
        id: "edu-c2",
        institution: "Yale University",
        degree: "B.A. in Economics and Political Science",
        field: "Economics",
        location: "New Haven, CT",
        startDate: "2014",
        endDate: "2018",
        grade: "3.94 GPA",
        honors: ["Summa Cum Laude", "Phi Beta Kappa"],
      },
    ],
    skills: {
      languages: ["English (Native)", "French (Professional)", "German (Conversational)"],
      frameworks: ["DCF Valuation", "LBO Modeling", "Zero-Based Budgeting", "Design Thinking"],
      tools: ["Bloomberg Terminal", "Capital IQ", "Tableau", "Excel VBA", "Salesforce"],
      soft: ["Boardroom Presentation", "Crisis Negotiation", "Cross-Functional Leadership", "Talent Mentorship"],
      technical: ["M&A Commercial Diligence", "Go-to-Market Strategy", "Cost Optimization"],
    },
  },

  "modern-pro": {
    ...DEFAULT_RESUME_DATA,
    personalInfo: {
      fullName: "Elsa",
      professionalTitle: "Staff Software Engineer - Distributed Systems",
      email: "sarah.chen@cloudscale.dev",
      phone: "+1 (415) 890-4321",
      location: "San Francisco, CA",
      linkedin: "linkedin.com/in/sarah-chen-dev",
      github: "github.com/sarahchen-core",
    },
    summary:
      "Staff Distributed Systems Engineer with 8+ years architecting multi-region Kubernetes infrastructure, high-throughput Kafka streaming, and sub-10ms stateful microservices at scale. Core contributor to open-source RPC runtimes.",
    experience: [
      {
        id: "exp-m1",
        company: "Stripe",
        position: "Staff Software Engineer - Core Infrastructure",
        location: "San Francisco, CA",
        startDate: "2022",
        endDate: "Present",
        current: true,
        description: "Leading multi-region active-active database partition architecture handling 45,000 tx/sec.",
        achievements: [
          "Engineered distributed consensus protocol reducing inter-region ledger commit latency by 42%.",
          "Cut AWS cross-AZ data transfer expenditure by $1.8M annually through intelligent message coalescing.",
          "Established zero-downtime database schema migration framework adopted by 250+ developers.",
        ],
        technologies: ["Go", "Rust", "Kubernetes", "gRPC", "Kafka", "PostgreSQL", "AWS"],
      },
      {
        id: "exp-m2",
        company: "Uber",
        position: "Senior Backend Engineer - Marketplace Dispatch",
        location: "Sunnyvale, CA",
        startDate: "2019",
        endDate: "2022",
        current: false,
        description: "Built geospatial dispatch algorithms and real-time geospatial index serving 18M trips daily.",
        achievements: [
          "Redesigned in-memory H3 spatial hexagonal index reducing dispatch loop from 120ms to 18ms.",
          "Maintained 99.999% SLA during peak New Year's Eve traffic surges with automated circuit-breakers.",
        ],
        technologies: ["Go", "Java", "Cassandra", "Redis", "Prometheus", "Docker"],
      },
    ],
    skills: {
      languages: ["Go", "Rust", "TypeScript", "Python", "C++", "SQL"],
      frameworks: ["gRPC", "Next.js", "React", "Kafka Streams", "Tokio", "FastAPI"],
      tools: ["Kubernetes", "Docker", "Terraform", "Prometheus", "Grafana", "AWS", "GCP"],
      soft: ["Architecture Review", "Technical Roadmap", "On-Call Leadership", "Mentorship"],
      technical: ["Distributed Consensus", "Event Sourcing", "Raft Protocol", "Zero-Downtime Deployments"],
    },
  },

  "corporate-ats": {
    ...DEFAULT_RESUME_DATA,
    personalInfo: {
      fullName: "Elsa",
      professionalTitle: "Graduate Software Engineer (Fresher / 2026)",
      email: "arjun.mehta@iit-alumni.ac.in",
      phone: "+91 98450 12345",
      location: "Bengaluru, India",
      linkedin: "linkedin.com/in/arjun-mehta-iit",
      github: "github.com/arjunmehta-code",
    },
    summary:
      "Computer Science graduate from IIT Bombay with strong foundations in algorithms, data structures, and full-stack cloud systems. Grand Finalist at Smart India Hackathon and competitive programmer rated 2140 on Codeforces.",
    experience: [
      {
        id: "exp-f1",
        company: "Microsoft",
        position: "Software Engineering Intern - Azure Core",
        location: "Bengaluru, India",
        startDate: "May 2025",
        endDate: "Jul 2025",
        current: false,
        description: "Engineered automated memory profiling extension for Azure Container Instances.",
        achievements: [
          "Built eBPF-based Linux kernel memory tracer identifying leaks in customer microservice instances.",
          "Reduced diagnostics overhead by 65% compared to ptrace-based alternatives.",
          "Received Full-Time Return Offer upon internship completion.",
        ],
        technologies: ["C++", "Linux eBPF", "Go", "Docker", "Azure Kubernetes Service"],
      },
      {
        id: "exp-f2",
        company: "CRED",
        position: "Product Engineering Fellow",
        location: "Bengaluru, India",
        startDate: "Dec 2024",
        endDate: "Jan 2025",
        current: false,
        description: "Developed rewards processing event queue handling 5M daily push notification interactions.",
        achievements: [
          "Optimized Redis batch pipelines boosting throughput by 3.2x under high concurrency load.",
        ],
        technologies: ["Java", "Spring Boot", "Redis", "Kafka", "MySQL"],
      },
    ],
    education: [
      {
        id: "edu-f1",
        institution: "Indian Institute of Technology (IIT Bombay)",
        degree: "B.Tech in Computer Science and Engineering",
        field: "Computer Science",
        location: "Mumbai, India",
        startDate: "2022",
        endDate: "2026",
        grade: "9.4 / 10.0 CGPA",
        honors: ["Institute Silver Medal for Academic Excellence", "AIR 48 in JEE Advanced 2022"],
      },
    ],
    skills: {
      languages: ["C++", "Java", "Python", "JavaScript", "TypeScript", "SQL"],
      frameworks: ["React.js", "Node.js", "Express", "FastAPI", "TailwindCSS"],
      tools: ["Git", "GitHub", "Docker", "Postman", "Linux/Unix", "VS Code"],
      soft: ["Problem Solving", "Rapid Prototyping", "Teamwork", "Public Speaking"],
      technical: ["Algorithms & Data Structures", "Object-Oriented Design", "DBMS", "Operating Systems"],
    },
  },

  "minimal-ats": {
    ...DEFAULT_RESUME_DATA,
    personalInfo: {
      fullName: "Elsa",
      professionalTitle: "Principal Product Manager - AI & Platform",
      email: "marcus.vance@product-ops.io",
      phone: "+1 (206) 555-7890",
      location: "Seattle, WA",
      linkedin: "linkedin.com/in/marcus-vance-pm",
      portfolio: "marcusvance.substack.com",
    },
    summary:
      "Product Leader with 9+ years taking enterprise SaaS platforms from zero to $50M ARR. Champion of developer empathy, rapid experimentation loops, and deterministic AI agents.",
    experience: [
      {
        id: "exp-p1",
        company: "Datadog",
        position: "Principal Product Manager - Cloud Security",
        location: "Seattle, WA",
        startDate: "2021",
        endDate: "Present",
        current: true,
        description: "Grew Cloud Security Posture Management product from inception to $42M ARR in 24 months.",
        achievements: [
          "Authored PRDs for agentless cloud compliance scanning, winning 320+ enterprise customer contracts.",
          "Increased product trial-to-paid conversion rate by 28% through in-app guided remediation telemetry.",
        ],
        technologies: ["Product Strategy", "B2B SaaS", "User Research", "Mixpanel", "Jira", "AWS CSPM"],
      },
    ],
    skills: {
      languages: ["Python (Scripting)", "SQL (Advanced Queries)"],
      frameworks: ["Scrum / Agile", "Product-Led Growth (PLG)", "Jobs-to-be-Done (JTBD)"],
      tools: ["Mixpanel", "Amplitude", "Figma", "Jira", "Notion", "Tableau"],
      soft: ["Executive Alignment", "Cross-Functional Synergy", "Customer Empathy", "Public Keynotes"],
      technical: ["Roadmap Architecture", "Pricing Strategy", "A/B Experimentation", "Market Segmentation"],
    },
  },

  "executive-gold": {
    ...DEFAULT_RESUME_DATA,
    personalInfo: {
      fullName: "Elsa",
      professionalTitle: "Vice President of Engineering & Technology",
      email: "elena.rostova@executive-leaders.com",
      phone: "+1 (312) 555-0199",
      location: "Chicago, IL",
      linkedin: "linkedin.com/in/elena-rostova-vp",
    },
    summary:
      "Transformational Engineering Executive overseeing 180+ global software engineers, data scientists, and DevOps architects with $35M annual operating budget. Proven track record scaling ARR from $40M to $220M.",
    experience: [
      {
        id: "exp-e1",
        company: "Salesforce",
        position: "Vice President of Software Engineering",
        location: "Chicago, IL",
        startDate: "2020",
        endDate: "Present",
        current: true,
        description: "Accountable for global core CRM workflow services and 99.995% enterprise uptime across 4 data centers.",
        achievements: [
          "Scaled engineering organization from 60 to 185 engineers across 3 geographic development hubs.",
          "Reduced annual employee turnover from 19% to 4.5% through merit-based growth ladders and mentorship.",
          "Led modernization of monolith into event-driven architecture, reducing deployment cycle times by 75%.",
        ],
        technologies: ["Engineering Leadership", "Executive P&L", "Cloud Transformation", "Enterprise Architecture"],
      },
    ],
    skills: {
      languages: ["Java", "Python", "Go", "TypeScript"],
      frameworks: ["Enterprise Architecture", "Cloud Native", "DevSecOps", "Zero Trust"],
      tools: ["AWS", "Kubernetes", "Snowflake", "Datadog", "Jira Enterprise", "Workday"],
      soft: ["Board Governance", "P&L Ownership", "Mergers & Acquisitions", "Executive Recruitment"],
      technical: ["Global Scale Architecture", "Compliance & SOC2", "Digital Transformation"],
    },
  },

  "tech-stack": {
    ...DEFAULT_RESUME_DATA,
    personalInfo: {
      fullName: "Elsa",
      professionalTitle: "Lead AI/ML Research Engineer",
      email: "priya.sharma@deeplearning.ai",
      phone: "+1 (650) 555-2468",
      location: "Palo Alto, CA",
      linkedin: "linkedin.com/in/priya-sharma-ai",
      github: "github.com/priyasharma-research",
    },
    summary:
      "Machine Learning Research Engineer specializing in Large Language Model (LLM) fine-tuning, retrieval-augmented generation (RAG), and quantization. First-author on 3 NeurIPS/ICLR papers.",
    experience: [
      {
        id: "exp-t1",
        company: "NVIDIA",
        position: "Lead AI Engineer - NeMo LLM Framework",
        location: "Santa Clara, CA",
        startDate: "2021",
        endDate: "Present",
        current: true,
        description: "Optimizing multi-GPU tensor parallelism and FP8 quantization kernels for frontier models.",
        achievements: [
          "Engineered FlashAttention custom CUDA kernel achieving 2.4x speedup on H100 GPU clusters.",
          "Trained 70B parameter domain-specific code model surpassing commercial baseline benchmarks.",
        ],
        technologies: ["PyTorch", "CUDA", "C++", "Python", "Triton", "NeMo", "Docker"],
      },
    ],
    skills: {
      languages: ["Python", "C++", "CUDA", "Rust", "SQL"],
      frameworks: ["PyTorch", "Hugging Face", "vLLM", "TensorRT-LLM", "DeepSpeed", "LangChain"],
      tools: ["Weights & Biases", "Ray", "Slurm", "Docker", "AWS SageMaker", "GCP Vertex AI"],
      soft: ["Research Collaboration", "Paper Writing", "Open-Source Community", "Mentoring"],
      technical: ["Distributed Training", "LLM Quantization", "RAG Architecture", "CUDA Kernel Optimization"],
    },
  },
};

/**
 * Returns a randomized or template-specific candidate profile for unauthenticated visitors.
 */
export function getSampleCandidateForTemplate(templateId?: string, hint?: string): ResumeData {
  if (!templateId && !hint) return DEFAULT_RESUME_DATA;

  const direct = templateId ? DIVERSE_SAMPLE_CANDIDATES[templateId] : undefined;
  if (direct) return direct;

  // Domain & keyword matching across all 55+ preset templates
  const lower = `${templateId || ""} ${hint || ""}`.toLowerCase();
  if (lower.includes("ai") || lower.includes("ml") || lower.includes("data") || lower.includes("analytics") || lower.includes("research") || lower.includes("science")) {
    return DIVERSE_SAMPLE_CANDIDATES["tech-stack"];
  }
  if (lower.includes("exec") || lower.includes("gold") || lower.includes("crest") || lower.includes("director") || lower.includes("vp") || lower.includes("lead")) {
    return DIVERSE_SAMPLE_CANDIDATES["executive-gold"];
  }
  if (lower.includes("ivy") || lower.includes("classic") || lower.includes("consult") || lower.includes("finance") || lower.includes("law") || lower.includes("bank") || lower.includes("account")) {
    return DIVERSE_SAMPLE_CANDIDATES["classic-ats"];
  }
  if (lower.includes("fresher") || lower.includes("corporate") || lower.includes("campus") || lower.includes("student") || lower.includes("grad") || lower.includes("intern") || lower.includes("entry")) {
    return DIVERSE_SAMPLE_CANDIDATES["corporate-ats"] || DEFAULT_RESUME_DATA;
  }
  if (lower.includes("product") || lower.includes("minimal") || lower.includes("market") || lower.includes("sales") || lower.includes("pm")) {
    return DIVERSE_SAMPLE_CANDIDATES["minimal-ats"];
  }
  if (lower.includes("tech") || lower.includes("modern") || lower.includes("code") || lower.includes("software") || lower.includes("stack") || lower.includes("cloud") || lower.includes("devops") || lower.includes("backend") || lower.includes("frontend")) {
    return DIVERSE_SAMPLE_CANDIDATES["modern-pro"];
  }

  return DEFAULT_RESUME_DATA;
}

/**
 * Guarantees every template thumbnail/preview renders as a rich, prefilled
 * resume by merging any populated user sections with a complete domain sample.
 */
export function buildPrefilledResumeData(
  userData: Partial<ResumeData> | null | undefined,
  templateId?: string,
  hint?: string
): ResumeData {
  const sample = getSampleCandidateForTemplate(templateId, hint);
  if (!userData) return sample;

  const pickStr = (val: string | undefined, fallback: string) =>
    val && val.trim().length > 0 ? val : fallback;

  const userPersonal = userData.personalInfo;
  const userExp = Array.isArray(userData.experience)
    ? userData.experience.filter(
        (e) =>
          Boolean(
            e?.company?.trim() ||
              e?.position?.trim() ||
              e?.description?.trim() ||
              (e?.achievements && e.achievements.some((a) => a.trim().length > 0))
          )
      )
    : [];
  const userEdu = Array.isArray(userData.education)
    ? userData.education.filter((e) => Boolean(e?.institution?.trim() || e?.degree?.trim()))
    : [];
  const userProjects = Array.isArray(userData.projects)
    ? userData.projects.filter((p) => Boolean(p?.name?.trim() || p?.description?.trim()))
    : [];
  const userCerts = Array.isArray(userData.certifications)
    ? userData.certifications.filter((c) => Boolean(c?.name?.trim() || c?.issuer?.trim()))
    : [];
  const userAchievements = Array.isArray(userData.achievements)
    ? userData.achievements.filter((a) => Boolean(a?.title?.trim() || a?.description?.trim()))
    : [];
  const userLanguages = Array.isArray(userData.languages)
    ? userData.languages.filter((l) => Boolean(l?.trim()))
    : [];
  const userSkills = userData.skills;
  const hasUserSkills = Boolean(
    userSkills &&
      Object.values(userSkills).some((arr) => Array.isArray(arr) && arr.length > 0)
  );

  return {
    ...sample,
    ...userData,
    personalInfo: {
      ...sample.personalInfo,
      fullName: pickStr(userPersonal?.fullName, sample.personalInfo.fullName),
      professionalTitle: pickStr(
        userPersonal?.professionalTitle,
        sample.personalInfo.professionalTitle
      ),
      email: pickStr(userPersonal?.email, sample.personalInfo.email),
      phone: pickStr(userPersonal?.phone, sample.personalInfo.phone),
      location: pickStr(userPersonal?.location, sample.personalInfo.location),
      linkedin: pickStr(userPersonal?.linkedin, sample.personalInfo.linkedin || ""),
      github: pickStr(userPersonal?.github, sample.personalInfo.github || ""),
      portfolio: pickStr(userPersonal?.portfolio, sample.personalInfo.portfolio || ""),
      profileImage: pickStr(userPersonal?.profileImage, sample.personalInfo.profileImage || ""),
    },
    summary:
      userData.summary && userData.summary.trim().length >= 15
        ? userData.summary
        : sample.summary,
    objective:
      userData.objective && userData.objective.trim().length >= 15
        ? userData.objective
        : sample.objective,
    experience: userExp.length > 0 ? userExp : sample.experience,
    education: userEdu.length > 0 ? userEdu : sample.education,
    skills: hasUserSkills && userSkills ? userSkills : sample.skills,
    projects: userProjects.length > 0 ? userProjects : sample.projects,
    certifications: userCerts.length > 0 ? userCerts : sample.certifications,
    achievements: userAchievements.length > 0 ? userAchievements : sample.achievements,
    languages: userLanguages.length > 0 ? userLanguages : sample.languages,
  };
}

/**
 * Master hook for retrieving either the user's real personalized resume or a realistic sample.
 */
export function usePersonalizedResumeData(templateId?: string) {
  // 1. Check Authentication state
  const authCtx = useFirebaseAuth();
  const authStoreUser = useAuthStore((s) => s.user);
  const authStoreIsAuth = useAuthStore((s) => s.isAuthenticated);
  const careerProfile = useCareerProfileStore((s) => s.profile);
  const analysisResult = useResumeAIStore((s) => s.analysisResult);
  const storeResumeData = useTemplateEngineStore((s) => s.resumeData);

  const currentUser = authCtx?.user || authStoreUser;
  const isLoggedIn = Boolean(authCtx?.user || authStoreIsAuth || authStoreUser);

  // 2. Resolve Personalized User Resume Data
  const { isPersonalized, personalizedData, candidateName } = useMemo(() => {
    if (!isLoggedIn) {
      return {
        isPersonalized: false,
        personalizedData: null,
        candidateName: "",
      };
    }

    // PRIORITY 1: Converted Analysis Result (User uploaded/analyzed a resume)
    if (analysisResult) {
      const converted = convertAnalysisResultToResumeData(analysisResult);
      if (converted?.personalInfo?.fullName) {
        return {
          isPersonalized: true,
          personalizedData: converted,
          candidateName: converted.personalInfo.fullName,
        };
      }
    }

    // PRIORITY 2: Store Resume Data (User customized in builder)
    if (
      storeResumeData?.personalInfo?.fullName &&
      storeResumeData.personalInfo.fullName !== "Elsa" &&
      storeResumeData.personalInfo.fullName !== "Alex Rivera"
    ) {
      return {
        isPersonalized: true,
        personalizedData: storeResumeData,
        candidateName: storeResumeData.personalInfo.fullName,
      };
    }

    // PRIORITY 3: Career Profile Store data
    const ci = careerProfile?.candidateIntelligence;
    const pi = careerProfile?.personalInfo;
    const profileName = ci?.identity?.name || pi?.name || "";
    if (profileName && profileName !== "Candidate Profile") {
      const profileRole =
        careerProfile?.currentRole ||
        careerProfile?.targetRoles?.[0] ||
        ci?.domain?.primaryDomain ||
        "Professional Specialist";
      const profileEmail =
        ci?.identity?.email ||
        pi?.email ||
        currentUser?.email ||
        "";

      const userSynthData: ResumeData = {
        ...DEFAULT_RESUME_DATA,
        personalInfo: {
          ...DEFAULT_RESUME_DATA.personalInfo,
          fullName: profileName,
          professionalTitle: profileRole,
          email: profileEmail,
          location: ci?.identity?.location || pi?.location || "India",
        },
        summary:
          pi?.summary ||
          `Results-driven ${profileRole} with proven competency across modern industry workflows and scalable platform standards.`,
      };

      const rawTech = ci?.skills?.technical || careerProfile?.technicalSkills || [];
      const techSkills: string[] = rawTech.map((s: any) => (typeof s === "string" ? s : s?.name || "")).filter(Boolean);
      const rawSoft = ci?.skills?.soft || careerProfile?.softSkills || [];
      const softSkills: string[] = rawSoft.map((s: any) => (typeof s === "string" ? s : s?.name || "")).filter(Boolean);

      if (techSkills.length > 0) {
        userSynthData.skills = {
          ...userSynthData.skills,
          technical: techSkills,
          languages: ci?.skills?.languages || [],
          tools: ci?.skills?.tools || [],
          soft: softSkills,
        };
      }

      return {
        isPersonalized: true,
        personalizedData: userSynthData,
        candidateName: profileName,
      };
    }

    // PRIORITY 4: Authenticated User (Account Name / Email)
    const displayName =
      (currentUser as any)?.displayName ||
      authStoreUser?.name ||
      currentUser?.email?.split("@")[0] ||
      "Candidate";

    const userBaseData: ResumeData = {
      ...DEFAULT_RESUME_DATA,
      personalInfo: {
        ...DEFAULT_RESUME_DATA.personalInfo,
        fullName: displayName,
        email: currentUser?.email || DEFAULT_RESUME_DATA.personalInfo.email,
        professionalTitle: "Software & Technology Professional",
      },
    };

    return {
      isPersonalized: true,
      personalizedData: userBaseData,
      candidateName: displayName,
    };
  }, [isLoggedIn, analysisResult, storeResumeData, careerProfile, currentUser, authStoreUser]);

  // 3. Fallback for non-logged-in visitors & backfill empty sections so previews are never blank
  const sampleData = useMemo(() => {
    return getSampleCandidateForTemplate(templateId);
  }, [templateId]);

  const effectiveResumeData = useMemo(() => {
    if (isPersonalized && personalizedData) {
      return buildPrefilledResumeData(personalizedData, templateId);
    }
    return sampleData;
  }, [isPersonalized, personalizedData, sampleData, templateId]);

  return {
    isLoggedIn,
    isPersonalized,
    candidateName,
    resumeData: effectiveResumeData,
  };
}
