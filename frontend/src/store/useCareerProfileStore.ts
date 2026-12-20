import { create } from "zustand";
import { masterProfileClient, type MasterProfileBundle } from "@/src/lib/profile/masterProfileClient";

export const HIREVIX_COLORS = {
  BRAND: "#5F4A8B",        // Official Deep Aubergine Primary
  NAVY: "#28252D",         // Primary Ink
  DEEP_BURGUNDY: "#5F4A8B",
  DEEP_WINE: "#49376F",    // Primary Hover
  NEAR_BLACK_WINE: "#392A59", // Primary Active
  RICH_BURGUNDY: "#5F4A8B",
  BRIGHT_BURGUNDY: "#49376F",
  SOFT_BURGUNDY: "#E8DFF0", // Brand Tint
  LIGHT_BURGUNDY: "#E6E1EC", // Brand Subtle
  DARK_WINE: "#28252D",
  CAREER: "#575163",       // Secondary Text
  SKILLS: "#5F4A8B",
  SUCCESS: "#287A55",      // Official Success
  WARNING: "#B77928",      // Official Warning
  ERROR: "#B74747",        // Official Error
  INFO: "#526C96",         // Official Information
  BACKGROUND: "#FFFFFF",   // Main Background
  SURFACE: "#F7F5F2",      // Secondary Background
  SURFACE_WARM: "#E8DFF0", // Soft Surface
  TEXT: "#28252D",         // Primary Ink
  TEXT_MUTED: "#575163",   // Secondary Text
  BORDER: "#E6E1EC",       // Primary Border
};

// ── CANDIDATE INTELLIGENCE PROFILE DATA CONTRACT ──────────────────
export interface CandidateIntelligenceProfile {
  identity: {
    name?: string;
    location?: string;
    email?: string;
    phone?: string;
  };
  education: {
    degree?: string;
    field?: string;
    specialization?: string;
    institution?: string;
    highestQualification?: string;
  };
  domain: {
    stream?: string;
    primaryDomain?: string;
    secondaryDomains?: string[];
  };
  skills: {
    technical: string[];
    domain: string[];
    soft: string[];
    tools: string[];
    languages: string[];
  };
  experience: {
    years?: number;
    level?: string;
    roles?: string[];
    industries?: string[];
    isFresher?: boolean;
  };
  internships: Array<{ title: string; organization: string; domain?: string; description?: string }>;
  projects: Array<{ title: string; description: string; domain?: string; tools?: string[] }>;
  certifications: string[];
  achievements: string[];
  research: string[];
  careerSignals: {
    inferredInterests: string[];
    strengths: string[];
    preferredWorkTypes: string[];
  };
  metadata?: {
    resumeId?: string;
    analysisId?: string;
  };
}

export interface PersonalizedCareerPath {
  id: string;
  title: string;
  domain: string;
  matchScore: number;
  matchTier: string;
  whyItMatches: string[];
  currentReadiness: string;
  skillsYouHave: string[];
  skillsToDevelop: Array<{ name: string; priority: string; why: string }>;
  typicalEntryRoles: string[];
  growthPath5Year: Array<{ year: string; role: string; focus: string; salary: string }>;
  targetJobSearchQueries: string[];
  suggestedProjects: Array<{ title: string; description: string }>;
  recommendedCertifications: string[];
  qualificationStatus?: {
    is_regulated?: boolean;
    status?: string;
    badge?: string;
    license_name?: string;
    note?: string;
  };
}

// ── UNIFIED CAREER PROFILE DATA CONTRACT (SINGLE SOURCE OF TRUTH) ──
export interface CareerProfile {
  personalInfo: {
    name: string;
    email: string;
    phone: string;
    location: string;
    links: { linkedin?: string; github?: string; portfolio?: string; website?: string };
    summary?: string;
    bio?: string;
  };
  preferredName?: string;
  gender?: string;
  dob?: string;
  city?: string;
  state?: string;
  country?: string;
  profilePhoto?: string;
  domainStream?: string;
  educationLevel?: string;
  graduationYear?: string;
  currentEducationYear?: string;
  cgpaOrPercentage?: string;
  careerStatus?: string;
  lookingFor?: string;
  hasWorkExperience?: boolean;
  onboardingCompleted?: boolean;
  lastCompletedStep?: number;
  profileCompleteness?: number;
  bio?: string;
  summary?: string;
  targetRole?: string;
  degreeFamily?: string;
  degreeDiscipline?: string;

  detailedExperience?: Array<{
    title: string;
    company: string;
    industry?: string;
    startDate?: string;
    endDate?: string;
    isCurrent?: boolean;
    description?: string;
    skillsUsed?: string[];
  }>;
  detailedProjects?: Array<{
    title: string;
    description: string;
    role?: string;
    tools?: string[];
    link?: string;
  }>;
  detailedSkills?: Array<{
    name: string;
    category: "Technical" | "Domain" | "Tools" | "Languages" | "Soft Skills";
    proficiency: "Beginner" | "Intermediate" | "Advanced" | "Expert";
  }>;
  detailedPreferences?: {
    jobTypes?: string[];
    locations?: string[];
    workModes?: string[];
    salaryRange?: string;
    openToRelocation?: boolean;
    preferredIndustries?: string[];
  };

  education: Array<{ degree: string; institution: string; year?: string; gpa?: string; field?: string }>;
  experience: Array<{ title: string; company: string; duration?: string; location?: string; bullets?: string[] }>;
  skills: string[];
  projects: Array<{ name: string; description: string; techStack: string[]; link?: string; metrics?: string[] }>;
  certifications: Array<{ name: string; issuer?: string; date?: string }>;
  achievements: string[];
  currentRole: string;
  targetRoles: string[];
  careerLevel: string;
  industries: string[];
  technicalSkills: Array<{
    name: string;
    proficiency: "Strong" | "Good" | "Developing" | "Gap";
    evidence?: string;
    score: number;
  }>;
  softSkills: Array<{ name: string; proficiency: string }>;
  missingSkills: Array<{
    name: string;
    importance: "Critical" | "High" | "Medium";
    targetRole: string;
    why: string;
    currentLevel: string;
    targetLevel: string;
    recommendedLearning: string;
    projectSuggestion: string;
    interviewRelevance: string;
    jobRelevance: string;
  }>;
  strengths: string[];
  weaknesses: string[];
  atsScore: number;
  careerReadiness: number;
  readinessBreakdown: {
    technicalSkills: number;
    experience: number;
    projects: number;
    education: number;
    communication: number;
    certifications: number;
    industryAlignment: number;
  };
  careerInterests: string[];
  preferredLocations: string[];
  preferredWorkMode: "Remote" | "Hybrid" | "Onsite" | "Flexible";
  salaryExpectation: { current?: string; target?: string; currency?: string };
  jobPreferences: { roles?: string[]; industries?: string[]; seniority?: string };

  phases: Array<{
    phaseNumber: number;
    title: string;
    goal: string;
    skills: string[];
    recommendedActions: Array<{ id: string; text: string; completed: boolean; boost: string }>;
    projects: Array<{ title: string; description: string; techStack: string[]; link?: string; strengthens: string[] }>;
    resources: Array<{ title: string; type: string; url?: string; duration?: string }>;
    completionStatus: number;
  }>;

  careerJourney: Array<{
    role: string;
    status: "current" | "next" | "future" | "target";
    typicalSkills: string[];
    requiredExperience: string;
    readiness: number;
    missingSkills: string[];
    estimatedProgression: string;
  }>;

  nextBestAction: {
    title: string;
    description: string;
    category: "Learning" | "Resume" | "Project" | "Interview" | "Job Search";
    ctaText: string;
    ctaLink: string;
    impact: string;
  };

  progressHistory: {
    resumeScore: { previous: number; current: number };
    careerReadiness: { previous: number; current: number };
    interviewReadiness: { previous: number; current: number };
    skillsProgress: Array<{ name: string; level: number; maxLevel: number; status: string }>;
  };

  jobMatches: Array<{
    id: string;
    company: string;
    companyLogo?: string;
    title: string;
    location: string;
    workMode: "Remote" | "Hybrid" | "Onsite";
    salary: string;
    matchScore: number;
    scoreBreakdown: {
      skillsMatch: number;
      experienceMatch: number;
      educationMatch: number;
      keywordMatch: number;
      roleAlignment: number;
      locationMatch: number;
    };
    matchingSkills: string[];
    missingSkills: string[];
    experienceRequired: string;
    whyYouMatch: string[];
    whatYouAreMissing: string[];
    whatToImprove: string;
    postedDate: string;
  }>;

  interviewPrep: {
    readinessScore: number;
    questionsCompleted: number;
    technicalScore: number;
    communicationScore: number;
    confidenceScore: number;
    questions: Array<{
      id: string;
      category: "Resume-Based" | "Technical" | "Behavioral" | "System Design" | "Domain";
      question: string;
      resumeSource?: string;
      difficulty: "Easy" | "Medium" | "Hard";
      idealAnswerFramework: string;
      idealKeywords: string[];
      betterAnswerExample?: string;
    }>;
  };

  candidateIntelligence?: CandidateIntelligenceProfile;
  personalizedCareerPaths?: PersonalizedCareerPath[];
  activeCareerPath?: PersonalizedCareerPath;

  analysisId?: string;
  resumeId?: string;
  lastUpdated: string;
}

// ── UNINITIALIZED CLEAN PROFILE TEMPLATE ────────────────────────────
export const EMPTY_CAREER_PROFILE: CareerProfile = {
  personalInfo: {
    name: "Candidate Profile",
    email: "",
    phone: "",
    location: "",
    links: {},
    summary: "Upload any resume to generate personalized career intelligence and career pathways."
  },
  education: [],
  experience: [],
  skills: [],
  projects: [],
  certifications: [],
  achievements: [],
  currentRole: "Candidate",
  targetRoles: [],
  careerLevel: "Analyzing...",
  industries: [],
  technicalSkills: [],
  softSkills: [],
  missingSkills: [],
  strengths: [],
  weaknesses: [],
  atsScore: 0,
  careerReadiness: 0,
  readinessBreakdown: {
    technicalSkills: 0,
    experience: 0,
    projects: 0,
    education: 0,
    communication: 0,
    certifications: 0,
    industryAlignment: 0,
  },
  careerInterests: [],
  preferredLocations: [],
  preferredWorkMode: "Hybrid",
  salaryExpectation: { current: "Market Rate", target: "Competitive Tier", currency: "INR/USD" },
  jobPreferences: {},
  phases: [],
  careerJourney: [],
  nextBestAction: {
    title: "Upload Resume",
    description: "Upload any resume to discover personalized career pathways and skills intelligence.",
    category: "Resume",
    ctaText: "Upload Resume",
    ctaLink: "/",
    impact: "+100% Career Intelligence"
  },
  progressHistory: {
    resumeScore: { previous: 0, current: 0 },
    careerReadiness: { previous: 0, current: 0 },
    interviewReadiness: { previous: 0, current: 0 },
    skillsProgress: []
  },
  jobMatches: [],
  interviewPrep: {
    readinessScore: 0,
    questionsCompleted: 0,
    technicalScore: 0,
    communicationScore: 0,
    confidenceScore: 0,
    questions: []
  },
  lastUpdated: new Date().toISOString(),
};

export const DEFAULT_CAREER_PROFILE: CareerProfile = EMPTY_CAREER_PROFILE;

export function computeProfileCompleteness(profile: CareerProfile): number {
  let score = 0;
  // 1. Personal Info (20%)
  if (profile.personalInfo?.name && profile.personalInfo?.email) score += 10;
  if (profile.personalInfo?.phone || profile.city || profile.personalInfo?.location) score += 10;

  // 2. Education (20%)
  if (profile.education && profile.education.length > 0 && profile.education[0].degree) score += 10;
  if (profile.education && profile.education.length > 0 && (profile.education[0].institution || profile.education[0].field)) score += 10;

  // 3. Career Goals (20%)
  if (profile.targetRoles && profile.targetRoles.length > 0 && profile.targetRoles[0]) score += 15;
  if (profile.careerStatus || profile.lookingFor || profile.careerLevel) score += 5;

  // 4. Skills (20%)
  const skillCount = (profile.skills?.length || 0) + (profile.detailedSkills?.length || 0);
  if (skillCount >= 1) score += 10;
  if (skillCount >= 3) score += 10;

  // 5. Experience / Projects (10%)
  if ((profile.experience?.length || 0) > 0 || (profile.projects?.length || 0) > 0 || (profile.detailedProjects?.length || 0) > 0 || (profile.detailedExperience?.length || 0) > 0) {
    score += 10;
  }

  // 6. Preferences (10%)
  if ((profile.preferredLocations && profile.preferredLocations.length > 0) || profile.preferredWorkMode || (profile.detailedPreferences?.jobTypes && profile.detailedPreferences.jobTypes.length > 0)) {
    score += 10;
  }

  return Math.min(100, Math.max(0, score));
}

export interface CareerProfileStore {
  profile: CareerProfile;
  candidateProfile?: CandidateIntelligenceProfile;
  targetRoles: string[];
  activeTargetRole: string;
  activeTargetCompany: string;
  selectedPhase: number;
  isLoading: boolean;
  careerDNA: any | null;
  intelligenceGraph: any | null;
  masterBundle: MasterProfileBundle | null;
  isMasterHydrated: boolean;

  setProfile: (profile: CareerProfile) => void;
  hydrateFromMasterProfile: (bundle: MasterProfileBundle) => void;
  syncFromMasterBackend: (token?: string | null) => Promise<MasterProfileBundle | null>;
  setCareerDNA: (dna: any) => void;
  fetchOrSynthesizeCareerDNA: () => Promise<any>;
  triggerCareerEvent: (eventType: string, payload: any) => Promise<any>;
  resetForNewResume: () => void;
  syncFromAnalysisResult: (analysisResult: any) => Promise<void>;
  selectTargetCareerPath: (path: PersonalizedCareerPath) => void;
  updateTargetRole: (role: string) => void;
  setActiveTargetRole: (role: string) => void;
  updateTargetCompany: (company: string) => void;
  toggleActionTask: (phaseNumber: number, taskId: string) => void;
  addMissingSkill: (skillName: string, targetRole?: string) => void;
  updateInterviewScore: (category: string, score: number) => void;

  saveOnboardingStep: (stepNumber: number, stepData: Partial<CareerProfile>) => void;
  completeOnboarding: (finalData?: Partial<CareerProfile>) => void;
  calculateCompleteness: () => number;
  updateProfileSection: (section: string, data: any) => void;
}

export const useCareerProfileStore = create<CareerProfileStore>((set, get) => ({
  profile: EMPTY_CAREER_PROFILE,
  candidateProfile: EMPTY_CAREER_PROFILE.candidateIntelligence,
  targetRoles: [],
  activeTargetRole: "",
  activeTargetCompany: "",
  selectedPhase: 1,
  isLoading: false,
  careerDNA: null,
  intelligenceGraph: null,
  masterBundle: null,
  isMasterHydrated: false,

  setCareerDNA: (dna: any) => {
    if (typeof window !== "undefined" && dna) {
      try {
        localStorage.setItem("hirevix_career_dna_active", JSON.stringify(dna));
      } catch (e) {
        console.warn("Failed to persist active Career DNA to localStorage", e);
      }
    }
    set({ careerDNA: dna });
  },

  fetchOrSynthesizeCareerDNA: async () => {
    try {
      // Check localStorage first
      if (typeof window !== "undefined") {
        const stored = localStorage.getItem("hirevix_career_dna_active");
        if (stored) {
          try {
            const parsed = JSON.parse(stored);
            set({ careerDNA: parsed });
            return parsed;
          } catch {}
        }
      }
      // Otherwise synthesize
      const prof = get().profile;
      const backendUrl =
        process.env.NEXT_PUBLIC_BACKEND_URL ||
        process.env.NEXT_PUBLIC_API_URL ||
        "http://127.0.0.1:8000";
      const { auth } = await import("@/src/lib/firebase");
      const token = await auth.currentUser?.getIdToken().catch(() => null);
      const res = await fetch(`${backendUrl}/api/v1/career-dna/synthesize`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          candidateName: prof.personalInfo?.name || "Professional",
          profileConfirmation: {
            academicDomain: prof.degreeFamily || "Engineering & Technology",
            discipline: prof.degreeDiscipline || "Computer Science",
            specialization: prof.education?.[0]?.field || "Software Systems",
            careerIntent: prof.targetRoles?.[0] || prof.currentRole || "Software Engineer",
            possibleCareerDirections: prof.targetRoles?.length ? prof.targetRoles : ["Software Engineer"],
          },
        }),
      });
      const data = await res.json();
      if (data?.success && data?.data) {
        get().setCareerDNA(data.data);
        return data.data;
      }
    } catch (err) {
      console.warn("fetchOrSynthesizeCareerDNA error:", err);
    }
    return null;
  },

  triggerCareerEvent: async (eventType: string, payload: any) => {
    try {
      const currentDna = get().careerDNA;
      const backendUrl =
        process.env.NEXT_PUBLIC_BACKEND_URL ||
        process.env.NEXT_PUBLIC_API_URL ||
        "http://127.0.0.1:8000";
      const { auth } = await import("@/src/lib/firebase");
      const token = await auth.currentUser?.getIdToken().catch(() => null);
      const res = await fetch(`${backendUrl}/api/v1/career-dna/event`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          event_type: eventType,
          payload,
          current_dna: currentDna,
        }),
      });
      const data = await res.json();
      if (data?.success && data?.data?.careerDNA) {
        const updatedDna = data.data.careerDNA;
        get().setCareerDNA(updatedDna);

        // Update profile in store
        const currentProfile = get().profile;
        set({
          profile: {
            ...currentProfile,
            careerReadiness: data.data.careerReadiness ?? currentProfile.careerReadiness,
            nextBestAction: data.data.nextBestAction ?? currentProfile.nextBestAction,
          },
        });
        return updatedDna;
      }
    } catch (err) {
      console.warn("triggerCareerEvent error:", err);
    }
    return null;
  },

  setProfile: (profile: CareerProfile) => {
    if (typeof window !== "undefined" && profile) {
      try {
        localStorage.setItem("hirevix_unified_career_profile", JSON.stringify(profile));
      } catch (e) {
        console.error("Failed to save unified career profile to localStorage", e);
      }
    }
    set({
      profile,
      candidateProfile: profile.candidateIntelligence,
      activeTargetRole: profile.targetRoles[0] || profile.currentRole || "",
    });
  },

  resetForNewResume: () => {
    if (typeof window !== "undefined") {
      try {
        localStorage.removeItem("hirevix_unified_career_profile");
        localStorage.removeItem("hirevix_analysis_latest");
        localStorage.removeItem("hirevix_analysis_history");
        localStorage.removeItem("hirevix_analyzed_resume_data");
        localStorage.removeItem("hirevix_resume_last_synced");
        localStorage.removeItem("hirevix_template_engine_v4");
      } catch (e) {
        console.warn("Storage reset error", e);
      }
    }
    set({
      profile: { ...EMPTY_CAREER_PROFILE, lastUpdated: new Date().toISOString() },
      candidateProfile: undefined,
      activeTargetRole: "",
      activeTargetCompany: "",
      selectedPhase: 1,
      isLoading: false,
      masterBundle: null,
      isMasterHydrated: false,
    });
  },

  syncFromAnalysisResult: async (analysisResult: any) => {
    if (!analysisResult) return;
    set({ isLoading: true });

    try {
      let personalizedPaths: PersonalizedCareerPath[] = [];

      // Check if backend already sent careerPaths in analysis result
      if (analysisResult.careerPaths && Array.isArray(analysisResult.careerPaths) && analysisResult.careerPaths.length > 0) {
        personalizedPaths = analysisResult.careerPaths;
      } else {
        try {
          const API_BASE = process.env.NEXT_PUBLIC_API_URL || (typeof window !== "undefined" && window.location.origin.includes("localhost") ? "http://localhost:8000" : "");
          const pathsRes = await fetch(`${API_BASE}/api/career-intelligence/paths`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ analysis_data: analysisResult }),
          });
          if (pathsRes.ok) {
            const json = await pathsRes.json();
            if (json.data && Array.isArray(json.data)) {
              personalizedPaths = json.data;
            }
          }
        } catch (err) {
          console.warn("Backend career paths query fallback:", err);
        }
      }

      const candidate = analysisResult.candidate || {};
      const contact = analysisResult.contact || {};
      const scores = analysisResult.scores || {};
      const strict = analysisResult.strict_analysis || {};
      const orig = analysisResult.originalResume || {};
      const detectedSkills: string[] =
        analysisResult.extractedSkills ||
        orig.skills?.allDetected ||
        analysisResult.skills?.all_detected ||
        (Array.isArray(analysisResult.skills) ? analysisResult.skills : []);

      const parsedProf = analysisResult.parsedProfile || {};
      const personalInfoPayload = analysisResult.personalInfo || {};

      const candidateName =
        orig.contact?.fullName?.value ||
        contact.name ||
        candidate.name ||
        parsedProf.name ||
        personalInfoPayload.name ||
        analysisResult.candidateName ||
        "Candidate";

      const candidateEmail =
        orig.contact?.email?.value ||
        contact.email ||
        parsedProf.email ||
        personalInfoPayload.email ||
        analysisResult.candidateEmail ||
        "";

      const candidatePhone =
        orig.contact?.phone?.value ||
        contact.phone ||
        parsedProf.phone ||
        personalInfoPayload.phone ||
        analysisResult.candidatePhone ||
        "";

      const candidateLocation =
        orig.contact?.location?.value ||
        contact.location ||
        contact.address ||
        candidate.location ||
        personalInfoPayload.location ||
        "";

      const candidateSummary =
        orig.summary?.value ||
        strict.candidate_summary ||
        analysisResult.summary?.optimized ||
        analysisResult.summary?.original ||
        analysisResult.executiveSummary ||
        "";

      const atsScore = Math.round(
        strict.ats_score?.overall ||
        scores.ats ||
        analysisResult.overallATSScore ||
        analysisResult.atsScore ||
        80
      );

      const overallScore = Math.round(
        strict.overall_score ||
        scores.overall ||
        analysisResult.overallScore ||
        80
      );

      const topPath = personalizedPaths[0];
      const targetRole = candidate.targetRole || topPath?.title || candidate.currentRole || analysisResult.detectedRole || "Professional";

      const strictMissing = strict.skill_gap?.missing_skills || [];
      const topPathMissing = topPath?.skillsToDevelop?.map(s => s.name) || [];
      const combinedMissing = Array.from(new Set([...topPathMissing, ...strictMissing]));

      const missingSkillsFormatted = combinedMissing.slice(0, 5).map((m: string) => ({
        name: m,
        importance: "Critical" as const,
        targetRole: targetRole,
        why: `Identified as a critical requirement for ${targetRole} positions.`,
        currentLevel: "Developing / Gap",
        targetLevel: "Proficient",
        recommendedLearning: `Master ${m} through guided projects and practice.`,
        projectSuggestion: `Build a project demonstrating ${m} application.`,
        interviewRelevance: `Commonly evaluated during ${targetRole} technical interviews.`,
        jobRelevance: `Increases job match compatibility by up to +12%.`,
      }));

      // Extract Clean Non-Hallucinated Structured Arrays
      const rawEdu = analysisResult.structured_education || orig.education || analysisResult.education || [];
      const cleanEducation = Array.isArray(rawEdu)
        ? rawEdu.map((e: any) => typeof e === "string" ? { degree: e, institution: "" } : {
            degree: e.degree || "",
            institution: e.institution || "",
            field: e.field || "",
            startDate: e.startDate || e.dates?.normalizedValue?.start || "",
            endDate: e.endDate || e.dates?.normalizedValue?.end || "",
            grade: e.grade || e.gpa || "",
          })
        : [];

      const rawExp = analysisResult.structured_experience || orig.experience || analysisResult.experience || [];
      const cleanExperience = Array.isArray(rawExp)
        ? rawExp.map((exp: any) => typeof exp === "string" ? { title: exp, company: "" } : {
            title: exp.position || exp.title || exp.role || "",
            company: exp.company || exp.employer || "",
            location: exp.location || "",
            startDate: exp.startDate || exp.dates?.normalizedValue?.start || "",
            endDate: exp.endDate || exp.dates?.normalizedValue?.end || "",
            current: exp.current || false,
            description: exp.description || (Array.isArray(exp.bullets) ? exp.bullets.map((b: any) => typeof b === "string" ? b : b.originalText).join("\n") : ""),
          })
        : [];

      const rawProj = analysisResult.structured_projects || orig.projects || analysisResult.projects?.details || analysisResult.projects || [];
      const cleanProjects = Array.isArray(rawProj)
        ? rawProj.map((p: any) => typeof p === "string" ? { name: p, description: "", techStack: [] } : {
            name: p.title || p.name || "",
            description: p.description || (Array.isArray(p.bullets) ? p.bullets.map((b: any) => typeof b === "string" ? b : b.originalText).join("\n") : ""),
            techStack: Array.isArray(p.tech || p.technologies || p.techStack) ? (p.tech || p.technologies || p.techStack) : [],
            link: p.url || p.link || p.github || "",
          })
        : [];

      const rawCerts = analysisResult.certifications || orig.certifications || [];
      const cleanCertifications = Array.isArray(rawCerts)
        ? rawCerts.map((c: any) => typeof c === "string" ? { name: c } : { name: c.name || "", issuer: c.issuer || "", date: c.date || "" })
        : [];

      const updated: CareerProfile = {
        personalInfo: {
          name: candidateName,
          email: candidateEmail,
          phone: candidatePhone,
          location: candidateLocation,
          links: {
            linkedin: orig.contact?.linkedIn?.value || contact.linkedin || parsedProf.linkedin,
            github: orig.contact?.gitHub?.value || contact.github || parsedProf.github,
            portfolio: contact.portfolio || parsedProf.portfolio,
            website: contact.website,
          },
          summary: candidateSummary,
        },
        education: cleanEducation,
        experience: cleanExperience,
        skills: detectedSkills,
        projects: cleanProjects,
        certifications: cleanCertifications,
        achievements: analysisResult.achievements || [],
        currentRole: candidate.currentRole || analysisResult.detectedRole || "Candidate",
        targetRoles: personalizedPaths.length > 0 ? personalizedPaths.map(p => p.title) : [targetRole],
        careerLevel: candidate.careerLevel || analysisResult.careerLevel || (analysisResult.years_experience > 4 ? "Senior" : (analysisResult.years_experience > 1 ? "Mid-Level" : "Fresher / Entry-Level")),
        industries: personalizedPaths.map(p => p.domain).filter(Boolean).length > 0 ? personalizedPaths.map(p => p.domain) : [candidate.industry || "General Industry"],
        technicalSkills: detectedSkills.map((s, idx) => ({
          name: s,
          proficiency: idx < 6 ? "Strong" : "Good",
          evidence: "Extracted and verified from resume content",
          score: idx < 6 ? 90 : 80,
        })),
        softSkills: [
          { name: "Domain Problem Solving", proficiency: "Strong" },
          { name: "Professional Communication", proficiency: "Strong" },
          { name: "Methodical Execution", proficiency: "Good" },
        ],
        missingSkills: missingSkillsFormatted,
        strengths: strict.key_strengths || ["Domain Aptitude", "Verified Practical Background"],
        weaknesses: strict.potential_gaps || [],
        atsScore: atsScore,
        careerReadiness: overallScore,
        readinessBreakdown: analysisResult.readiness_breakdown || {
          technicalSkills: overallScore,
          experience: Math.max(65, overallScore - 5),
          projects: overallScore,
          education: 90,
          communication: 85,
          certifications: 75,
          industryAlignment: overallScore,
        },
        careerInterests: personalizedPaths.map(p => p.domain),
        preferredLocations: [candidateLocation, "Remote", "India"],
        preferredWorkMode: "Hybrid",
        salaryExpectation: { current: "Market Median", target: "Competitive Growth Tier", currency: "INR/USD" },
        jobPreferences: {
          roles: personalizedPaths.map(p => p.title),
          industries: personalizedPaths.map(p => p.domain),
          seniority: "Appropriate to Experience"
        },
        phases: [
          {
            phaseNumber: 1,
            title: "Skill Bridging & Fundamentals",
            goal: `Close critical skill gaps required for ${targetRole}.`,
            skills: combinedMissing.slice(0, 3),
            recommendedActions: [
              { id: "p1-1", text: `Complete hands-on practice in ${combinedMissing[0] || 'core tools'}`, completed: false, boost: "+5% Match" },
              { id: "p1-2", text: "Update resume bullet points with quantified outcomes", completed: true, boost: "+3% ATS" }
            ],
            projects: topPath?.suggestedProjects?.map(p => ({
              title: p.title,
              description: p.description,
              techStack: detectedSkills.slice(0, 3),
              strengthens: ["Domain Practice"]
            })) || [],
            resources: [],
            completionStatus: 50
          }
        ],
        careerJourney: personalizedPaths.map((p, idx) => ({
          role: p.title,
          status: idx === 0 ? "target" : "future",
          typicalSkills: p.skillsYouHave,
          requiredExperience: "Entry to Mid",
          readiness: p.matchScore,
          missingSkills: p.skillsToDevelop.map(s => s.name),
          estimatedProgression: `Estimated timeline: ${p.growthPath5Year[0]?.year || '1 Year'}`
        })),
        nextBestAction: {
          title: `Bridge ${combinedMissing[0] || 'Key Domain Competency'}`,
          description: `Targeting ${targetRole}. Strengthen verified evidence in ${combinedMissing[0] || 'core skills'} to maximize job fit.`,
          category: "Learning",
          ctaText: "Start Learning",
          ctaLink: "/career-path#roadmap",
          impact: "+8 Career Readiness & +12% Job Match"
        },
        progressHistory: {
          resumeScore: { previous: Math.max(50, atsScore - 12), current: atsScore },
          careerReadiness: { previous: Math.max(50, overallScore - 15), current: overallScore },
          interviewReadiness: { previous: 65, current: overallScore },
          skillsProgress: detectedSkills.slice(0, 5).map(s => ({ name: s, level: 8, maxLevel: 10, status: "Strong" }))
        },
        jobMatches: [],
        interviewPrep: {
          readinessScore: overallScore,
          questionsCompleted: 0,
          technicalScore: overallScore,
          communicationScore: 85,
          confidenceScore: 80,
          questions: []
        },
        candidateIntelligence: analysisResult.candidateIntelligence,
        personalizedCareerPaths: personalizedPaths,
        activeCareerPath: topPath,
        analysisId: analysisResult.analysisId || `analysis_${Date.now()}`,
        lastUpdated: new Date().toISOString(),
      };

      get().setProfile(updated);
    } catch (e) {
      console.warn("Error syncing analysis into unified career profile:", e);
    } finally {
      set({ isLoading: false });
    }
  },

  selectTargetCareerPath: (path: PersonalizedCareerPath) => {
    const current = get().profile;
    const targetRole = path.title;

    const pathMissing = path.skillsToDevelop.map(s => s.name);
    const missingSkills = pathMissing.slice(0, 4).map((m: string) => ({
      name: m,
      importance: "Critical" as const,
      targetRole: targetRole,
      why: `Directly required for ${targetRole} positions.`,
      currentLevel: "Developing / Gap",
      targetLevel: "Production Proficiency",
      recommendedLearning: `Master ${m} through hands-on practice.`,
      projectSuggestion: `Build a project demonstrating ${m}.`,
      interviewRelevance: `Tested during domain interviews.`,
      jobRelevance: `Increases Match Score by up to +8%.`,
    }));

    const updated: CareerProfile = {
      ...current,
      targetRoles: [targetRole, ...current.targetRoles.filter(r => r !== targetRole)],
      activeCareerPath: path,
      missingSkills: missingSkills.length > 0 ? missingSkills : current.missingSkills,
      nextBestAction: {
        title: `Bridge ${pathMissing[0] || 'Core Domain Skills'} for ${targetRole}`,
        description: `Targeting ${targetRole}. Focus on ${pathMissing.slice(0, 2).join(", ")} to boost your match readiness.`,
        category: "Learning",
        ctaText: "View Learning Path",
        ctaLink: "/career-path#roadmap",
        impact: "+10% Job Match",
      },
    };

    get().setProfile(updated);
    set({ activeTargetRole: targetRole });
  },

  updateTargetRole: (role: string) => {
    const current = get().profile;
    const matchedPath = current.personalizedCareerPaths?.find(p => p.title.toLowerCase() === role.toLowerCase());
    
    if (matchedPath) {
      get().selectTargetCareerPath(matchedPath);
      return;
    }

    const updated: CareerProfile = {
      ...current,
      targetRoles: [role, ...current.targetRoles.filter(r => r !== role)],
      nextBestAction: {
        ...current.nextBestAction,
        description: `Targeting ${role}. Tailor your resume keywords and complete phase actions to maximize your match.`,
      },
    };
    get().setProfile(updated);
    set({ activeTargetRole: role });
  },

  setActiveTargetRole: (role: string) => {
    get().updateTargetRole(role);
  },

  updateTargetCompany: (company: string) => {
    set({ activeTargetCompany: company });
  },

  toggleActionTask: (phaseNumber: number, taskId: string) => {
    const current = get().profile;
    const updatedPhases = current.phases.map((phase) => {
      if (phase.phaseNumber === phaseNumber) {
        const updatedActions = phase.recommendedActions.map((a) =>
          a.id === taskId ? { ...a, completed: !a.completed } : a
        );
        const completedCount = updatedActions.filter(a => a.completed).length;
        const completionStatus = Math.round((completedCount / Math.max(1, updatedActions.length)) * 100);
        return { ...phase, recommendedActions: updatedActions, completionStatus };
      }
      return phase;
    });

    get().setProfile({
      ...current,
      phases: updatedPhases,
    });
  },

  addMissingSkill: (skillName: string, targetRole?: string) => {
    const current = get().profile;
    const exists = current.missingSkills.some(m => m.name.toLowerCase() === skillName.toLowerCase());
    if (exists) return;

    const newSkill = {
      name: skillName,
      importance: "High" as const,
      targetRole: targetRole || current.targetRoles[0],
      why: "Identified as a critical requirement during job matching and interview simulations.",
      currentLevel: "Gap",
      targetLevel: "Production Proficiency",
      recommendedLearning: `Learn ${skillName} fundamentals and apply in a portfolio project.`,
      projectSuggestion: `Build a project or case study showcasing ${skillName}.`,
      interviewRelevance: "Commonly tested in domain question rounds.",
      jobRelevance: "Improves match rate across target roles.",
    };

    get().setProfile({
      ...current,
      missingSkills: [newSkill, ...current.missingSkills],
      technicalSkills: [
        ...current.technicalSkills,
        { name: skillName, proficiency: "Gap", score: 35, evidence: "Flagged as missing gap" }
      ],
    });
  },

  updateInterviewScore: (category: string, score: number) => {
    const current = get().profile;
    const currentPrep = current.interviewPrep;
    const newReadiness = Math.round((currentPrep.readinessScore + score) / 2);

    get().setProfile({
      ...current,
      interviewPrep: {
        ...currentPrep,
        readinessScore: newReadiness,
        questionsCompleted: currentPrep.questionsCompleted + 1,
      },
      progressHistory: {
        ...current.progressHistory,
        interviewReadiness: {
          previous: current.progressHistory.interviewReadiness.current,
          current: newReadiness,
        }
      }
    });
  },

  saveOnboardingStep: (stepNumber: number, stepData: Partial<CareerProfile>) => {
    const current = get().profile;
    const merged: CareerProfile = {
      ...current,
      ...stepData,
      lastCompletedStep: Math.max(current.lastCompletedStep || 0, stepNumber),
      lastUpdated: new Date().toISOString(),
    };

    merged.profileCompleteness = computeProfileCompleteness(merged);
    get().setProfile(merged);
  },

  completeOnboarding: (finalData?: Partial<CareerProfile>) => {
    const current = get().profile;
    const merged: CareerProfile = {
      ...current,
      ...(finalData || {}),
      onboardingCompleted: true,
      lastCompletedStep: 7,
      lastUpdated: new Date().toISOString(),
    };

    merged.profileCompleteness = computeProfileCompleteness(merged);
    get().setProfile(merged);
  },

  calculateCompleteness: () => {
    return computeProfileCompleteness(get().profile);
  },

  updateProfileSection: (section: string, data: any) => {
    const current = get().profile;
    let updated: CareerProfile = { ...current, lastUpdated: new Date().toISOString() };

    switch (section) {
      case "personal":
        updated = {
          ...updated,
          personalInfo: { ...updated.personalInfo, ...(data.personalInfo || data) },
          preferredName: data.preferredName ?? updated.preferredName,
          gender: data.gender ?? updated.gender,
          dob: data.dob ?? updated.dob,
          city: data.city ?? updated.city,
          state: data.state ?? updated.state,
          country: data.country ?? updated.country,
        };
        break;
      case "education":
        updated = {
          ...updated,
          education: Array.isArray(data) ? data : data.education || updated.education,
          educationLevel: data.educationLevel ?? updated.educationLevel,
          graduationYear: data.graduationYear ?? updated.graduationYear,
          currentEducationYear: data.currentEducationYear ?? updated.currentEducationYear,
          cgpaOrPercentage: data.cgpaOrPercentage ?? updated.cgpaOrPercentage,
          domainStream: data.domainStream ?? updated.domainStream,
        };
        break;
      case "career":
        updated = {
          ...updated,
          careerStatus: data.careerStatus ?? updated.careerStatus,
          lookingFor: data.lookingFor ?? updated.lookingFor,
          targetRoles: data.targetRoles ?? updated.targetRoles,
          industries: data.industries ?? updated.industries,
        };
        break;
      case "skills":
        updated = {
          ...updated,
          skills: data.skills ?? updated.skills,
          detailedSkills: data.detailedSkills ?? updated.detailedSkills,
        };
        break;
      case "experience":
        updated = {
          ...updated,
          experience: data.experience ?? updated.experience,
          detailedExperience: data.detailedExperience ?? updated.detailedExperience,
          hasWorkExperience: data.hasWorkExperience ?? updated.hasWorkExperience,
        };
        break;
      case "projects":
        updated = {
          ...updated,
          projects: data.projects ?? updated.projects,
          detailedProjects: data.detailedProjects ?? updated.detailedProjects,
        };
        break;
      case "preferences":
        updated = {
          ...updated,
          preferredLocations: data.preferredLocations ?? updated.preferredLocations,
          preferredWorkMode: data.preferredWorkMode ?? updated.preferredWorkMode,
          detailedPreferences: data.detailedPreferences ?? updated.detailedPreferences,
        };
        break;
      default:
        updated = { ...updated, ...data };
    }

    updated.profileCompleteness = computeProfileCompleteness(updated);
    get().setProfile(updated);
  },

  hydrateFromMasterProfile: (bundle: MasterProfileBundle) => {
    if (!bundle || !bundle.personal) return;
    const current = get().profile;
    const p = bundle.personal;
    const prefs = bundle.preferences;
    const confirmedSkills = (bundle.skills || []).filter((s) => s.confirmed);
    const location = [p.city, p.country].filter(Boolean).join(", ");
    const targetRoles = [
      ...(p.primary_career_goal ? [p.primary_career_goal] : []),
      ...(prefs?.preferred_roles || []),
    ].filter((v, i, arr) => v && arr.indexOf(v) === i);

    const updated: CareerProfile = {
      ...current,
      personalInfo: {
        ...current.personalInfo,
        name: p.full_name || current.personalInfo.name,
        email: p.email || current.personalInfo.email,
        phone: p.phone || current.personalInfo.phone,
        location: location || current.personalInfo.location,
        summary: p.professional_summary || current.personalInfo.summary,
        links: {
          ...current.personalInfo.links,
          linkedin: p.linkedin_url || current.personalInfo.links.linkedin,
          github: p.github_url || current.personalInfo.links.github,
          portfolio: p.portfolio_url || current.personalInfo.links.portfolio,
          website: p.website_url || current.personalInfo.links.website,
        },
      },
      city: p.city || current.city,
      country: p.country || current.country,
      profilePhoto: p.profile_photo_url || current.profilePhoto,
      educationLevel: p.education_status || current.educationLevel,
      careerStatus: p.experience_level || current.careerStatus,
      currentRole: p.headline || p.primary_career_goal || current.currentRole,
      targetRoles: targetRoles.length ? targetRoles : current.targetRoles,
      industries: prefs?.preferred_industries?.length ? prefs.preferred_industries : current.industries,
      preferredLocations: prefs?.preferred_locations?.length ? prefs.preferred_locations : current.preferredLocations,
      skills: confirmedSkills.length ? confirmedSkills.map((s) => s.skill_name) : current.skills,
      detailedSkills: confirmedSkills.map((s) => {
        const rawProf = (s.proficiency_level || "intermediate").toLowerCase();
        const prof =
          rawProf === "beginner"
            ? "Beginner"
            : rawProf === "advanced"
            ? "Advanced"
            : rawProf === "expert"
            ? "Expert"
            : "Intermediate";
        const cat =
          s.skill_category === "soft"
            ? "Soft Skills"
            : s.skill_category === "dev_tools"
            ? "Tools"
            : s.skill_category === "programming_languages"
            ? "Languages"
            : "Technical";
        return {
          name: s.skill_name,
          category: cat as "Technical" | "Domain" | "Tools" | "Languages" | "Soft Skills",
          proficiency: prof as "Beginner" | "Intermediate" | "Advanced" | "Expert",
        };
      }),
      education: (bundle.education || []).map((e) => ({
        degree: e.degree,
        field: e.specialization || "",
        institution: e.institution,
        year: e.graduation_year || e.start_year || "",
        gpa: e.grade || undefined,
      })),
      experience: (bundle.experience || []).map((ex) => ({
        title: ex.job_title,
        company: ex.company_name,
        duration: [ex.start_date, ex.currently_working ? "Present" : ex.end_date].filter(Boolean).join(" - "),
        location: ex.location || undefined,
        bullets: ex.responsibilities ? [ex.responsibilities] : [],
      })),
      projects: (bundle.projects || []).map((pr) => ({
        name: pr.project_name,
        description: pr.description || "",
        techStack: pr.technologies || [],
        link: pr.project_url || pr.repository_url || undefined,
      })),
      certifications: (bundle.certifications || []).map((c) => ({
        name: c.certification_name,
        issuer: c.issuing_organization || undefined,
        date: c.issue_date || undefined,
      })),
      onboardingCompleted: bundle.onboarding?.onboarding_status === "completed",
      lastCompletedStep: bundle.onboarding?.current_step ?? current.lastCompletedStep,
      profileCompleteness: Math.round(bundle.completion?.percentage ?? 0),
      lastUpdated: new Date().toISOString(),
    };

    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("hirevix_unified_career_profile", JSON.stringify(updated));
      } catch {
        // ignore storage quota
      }
    }

    set({
      profile: updated,
      masterBundle: bundle,
      isMasterHydrated: true,
      targetRoles: updated.targetRoles,
      activeTargetRole: updated.targetRoles[0] || get().activeTargetRole,
    });
  },

  syncFromMasterBackend: async (token?: string | null) => {
    try {
      const bundle = await masterProfileClient.getFullProfile(token);
      get().hydrateFromMasterProfile(bundle);
      return bundle;
    } catch {
      return null;
    }
  },
}));
