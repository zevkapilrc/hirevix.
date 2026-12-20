"use client";

import React, { useEffect, useState, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Loader2,
  Plus,
  Trash2,
  Upload,
  AlertCircle,
  Sparkles,
  FileText,
  Briefcase,
  GraduationCap,
} from "lucide-react";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import {
  masterProfileClient,
  type MasterProfileBundle,
} from "@/src/lib/profile/masterProfileClient";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { Checkbox } from "@/src/components/ui/Checkbox";

interface StepConfig {
  id: number;
  label: string;
  shortLabel: string;
  optional: boolean;
}

const STEPS: StepConfig[] = [
  { id: 0, label: "Welcome", shortLabel: "Start", optional: false },
  { id: 1, label: "Personal Information", shortLabel: "Personal", optional: false },
  { id: 2, label: "Education", shortLabel: "Education", optional: true },
  { id: 3, label: "Career Goals", shortLabel: "Goals", optional: false },
  { id: 4, label: "Skills & Expertise", shortLabel: "Skills", optional: false },
  { id: 5, label: "Experience & Background", shortLabel: "Experience", optional: true },
  { id: 6, label: "Job Preferences", shortLabel: "Preferences", optional: true },
  { id: 7, label: "Career Readiness & Learning", shortLabel: "Readiness", optional: true },
  { id: 8, label: "Review", shortLabel: "Review", optional: false },
  { id: 9, label: "Complete", shortLabel: "Done", optional: false },
];

const SUGGESTED_ROLES = [
  "AI Engineer",
  "Machine Learning Engineer",
  "Data Scientist",
  "Data Analyst",
  "Software Developer",
  "Full Stack Developer",
  "Backend Developer",
  "Cloud Engineer",
  "DevOps Engineer",
  "Product Designer",
];

const EDUCATION_STATUSES = [
  "Currently studying",
  "Graduated",
  "Postgraduate",
  "Diploma",
  "School student",
  "Other",
];

const SKILL_CATEGORIES: Array<{ value: string; label: string }> = [
  { value: "programming_languages", label: "Programming Languages" },
  { value: "frameworks", label: "Frameworks" },
  { value: "libraries", label: "Libraries" },
  { value: "databases", label: "Databases" },
  { value: "cloud", label: "Cloud Platforms" },
  { value: "dev_tools", label: "Development Tools" },
  { value: "ai_ml", label: "AI & ML Technologies" },
  { value: "soft", label: "Professional / Soft Skills" },
];

const QUICK_SKILLS: Array<{ skill_name: string; skill_category: string }> = [
  { skill_name: "Python", skill_category: "programming_languages" },
  { skill_name: "TypeScript", skill_category: "programming_languages" },
  { skill_name: "React", skill_category: "frameworks" },
  { skill_name: "SQL", skill_category: "databases" },
  { skill_name: "AWS", skill_category: "cloud" },
  { skill_name: "Docker", skill_category: "dev_tools" },
  { skill_name: "Machine Learning", skill_category: "ai_ml" },
  { skill_name: "Communication", skill_category: "soft" },
  { skill_name: "Problem-Solving", skill_category: "soft" },
  { skill_name: "Leadership", skill_category: "soft" },
];

function isValidUrlInput(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return true;
  try {
    const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    const parsed = new URL(candidate);
    return Boolean(parsed.hostname && parsed.hostname.includes("."));
  } catch {
    return false;
  }
}

export function CareerOnboardingFlow() {
  const router = useRouter();
  const { user, loading: authLoading } = useFirebaseAuth();
  const { hydrateFromMasterProfile } = useCareerProfileStore();

  const [step, setStep] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);
  const [savingStatus, setSavingStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [bundle, setBundle] = useState<MasterProfileBundle | null>(null);

  // Step 1: Personal
  const [personal, setPersonal] = useState({
    full_name: "",
    email: "",
    country: "",
    city: "",
    phone: "",
    profile_photo_url: "",
    linkedin_url: "",
    github_url: "",
    portfolio_url: "",
    website_url: "",
  });

  // Step 2: Education
  const [educationStatus, setEducationStatus] = useState<string>("Currently studying");
  const [educationRecords, setEducationRecords] = useState<
    Array<{
      institution: string;
      degree: string;
      specialization: string;
      education_level: string;
      start_year: string;
      graduation_year: string;
      academic_status: string;
      grade: string;
    }>
  >([
    {
      institution: "",
      degree: "",
      specialization: "",
      education_level: "Bachelor's / Undergraduate",
      start_year: "",
      graduation_year: "",
      academic_status: "Currently studying",
      grade: "",
    },
  ]);

  // Step 3: Career Goals
  const [careerGoals, setCareerGoals] = useState({
    primary_career_goal: "",
    preferred_roles: [] as string[],
    secondary_roles: [] as string[],
    preferred_industries: [] as string[],
    career_level: "Entry Level",
    target_companies: [] as string[],
    short_term_goal: "",
    long_term_goal: "",
  });
  const [customRoleInput, setCustomRoleInput] = useState("");
  const [industryInput, setIndustryInput] = useState("");
  const [companyInput, setCompanyInput] = useState("");

  // Step 4: Skills
  const [skills, setSkills] = useState<
    Array<{ skill_name: string; skill_category: string; proficiency_level: string }>
  >([]);
  const [skillInput, setSkillInput] = useState("");
  const [skillCat, setSkillCat] = useState("programming_languages");
  const [skillProf, setSkillProf] = useState("intermediate");

  // Step 5: Experience & Background (Conditional)
  const [experienceLevel, setExperienceLevel] = useState<"fresher" | "experienced">("fresher");
  const [experiences, setExperiences] = useState<
    Array<{
      company_name: string;
      job_title: string;
      employment_type: string;
      start_date: string;
      end_date: string;
      currently_working: boolean;
      responsibilities: string;
      achievements: string;
    }>
  >([]);
  const [projects, setProjects] = useState<
    Array<{
      project_name: string;
      description: string;
      technologies: string;
      project_url: string;
      repository_url: string;
      project_type: string;
    }>
  >([]);
  const [certifications, setCertifications] = useState<
    Array<{
      certification_name: string;
      issuing_organization: string;
      issue_date: string;
      credential_url: string;
    }>
  >([]);

  // Step 6: Job Preferences
  const [jobPrefs, setJobPrefs] = useState({
    preferred_locations: [] as string[],
    work_modes: [] as string[],
    employment_types: [] as string[],
    salary_min: "",
    salary_max: "",
    salary_currency: "USD",
    availability: "Immediate",
    relocation_preference: false,
  });
  const [locInput, setLocInput] = useState("");

  // Step 7: Career Readiness & Learning + Optional Resume Parse
  const [readiness, setReadiness] = useState({
    career_readiness_level: "Actively Preparing",
    skills_to_develop: [] as string[],
    learning_interests: [] as string[],
    learning_formats: [] as string[],
    interview_goals: [] as string[],
    assistance_areas: [] as string[],
    career_challenges: "",
    uploaded_resume_id: null as number | null,
  });
  const [devSkillInput, setDevSkillInput] = useState("");
  const [learnTopicInput, setLearnTopicInput] = useState("");
  const [parsingResume, setParsingResume] = useState(false);
  const [resumePreview, setResumePreview] = useState<{
    uploaded_resume_id: number;
    filename: string;
    extraction_confidence: number;
    preview: {
      full_name: string;
      email: string;
      phone: string;
      skills: Array<{ skill_name: string; skill_category: string; proficiency_level: string }>;
      summary_snippet: string;
      detected_sections: string[];
    };
  } | null>(null);
  const [selectedParsedSkills, setSelectedParsedSkills] = useState<Record<string, boolean>>({});
  const autosaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const initializedRef = useRef(false);

  const hydrateStateFromBundle = useCallback(
    (b: MasterProfileBundle) => {
      setBundle(b);
      hydrateFromMasterProfile(b);
      setCompletedSteps(b.onboarding.completed_steps || []);

      const p = b.personal;
      const prefs = b.preferences;
      setPersonal({
        full_name: p.full_name || user?.displayName || "",
        email: p.email || user?.email || "",
        country: p.country || "",
        city: p.city || "",
        phone: p.phone || "",
        profile_photo_url: p.profile_photo_url || user?.photoURL || "",
        linkedin_url: p.linkedin_url || "",
        github_url: p.github_url || "",
        portfolio_url: p.portfolio_url || "",
        website_url: p.website_url || "",
      });

      if (p.education_status) setEducationStatus(p.education_status);
      if (b.education.length > 0) {
        setEducationRecords(
          b.education.map((e) => ({
            institution: e.institution,
            degree: e.degree,
            specialization: e.specialization || "",
            education_level: e.education_level || "Bachelor's / Undergraduate",
            start_year: e.start_year || "",
            graduation_year: e.graduation_year || "",
            academic_status: e.academic_status || "Currently studying",
            grade: e.grade || "",
          }))
        );
      }

      setCareerGoals({
        primary_career_goal: p.primary_career_goal || "",
        preferred_roles: prefs.preferred_roles || [],
        secondary_roles: prefs.secondary_roles || [],
        preferred_industries: prefs.preferred_industries || [],
        career_level: prefs.career_level || "Entry Level",
        target_companies: prefs.target_companies || [],
        short_term_goal: prefs.short_term_goal || "",
        long_term_goal: prefs.long_term_goal || "",
      });

      if (b.skills.length > 0) {
        setSkills(
          b.skills.map((s) => ({
            skill_name: s.skill_name,
            skill_category: s.skill_category,
            proficiency_level: s.proficiency_level,
          }))
        );
      }

      if (p.experience_level === "experienced" || p.experience_level === "fresher") {
        setExperienceLevel(p.experience_level);
      }
      if (b.experience.length > 0) {
        setExperiences(
          b.experience.map((ex) => ({
            company_name: ex.company_name,
            job_title: ex.job_title,
            employment_type: ex.employment_type || "full_time",
            start_date: ex.start_date || "",
            end_date: ex.end_date || "",
            currently_working: ex.currently_working,
            responsibilities: ex.responsibilities || "",
            achievements: ex.achievements || "",
          }))
        );
      }
      if (b.projects.length > 0) {
        setProjects(
          b.projects.map((pr) => ({
            project_name: pr.project_name,
            description: pr.description || "",
            technologies: (pr.technologies || []).join(", "),
            project_url: pr.project_url || "",
            repository_url: pr.repository_url || "",
            project_type: pr.project_type || "personal",
          }))
        );
      }
      if (b.certifications.length > 0) {
        setCertifications(
          b.certifications.map((ct) => ({
            certification_name: ct.certification_name,
            issuing_organization: ct.issuing_organization || "",
            issue_date: ct.issue_date || "",
            credential_url: ct.credential_url || "",
          }))
        );
      }

      setJobPrefs({
        preferred_locations: prefs.preferred_locations || [],
        work_modes: prefs.work_modes || [],
        employment_types: prefs.employment_types || [],
        salary_min: prefs.salary_preferences?.min ? String(prefs.salary_preferences.min) : "",
        salary_max: prefs.salary_preferences?.max ? String(prefs.salary_preferences.max) : "",
        salary_currency: prefs.salary_preferences?.currency || "USD",
        availability: prefs.availability || "Immediate",
        relocation_preference: Boolean(prefs.relocation_preference),
      });

      setReadiness({
        career_readiness_level: p.career_readiness_level || "Actively Preparing",
        skills_to_develop: prefs.skills_to_develop || [],
        learning_interests: prefs.learning_interests || [],
        learning_formats: prefs.learning_formats || [],
        interview_goals: prefs.interview_goals || [],
        assistance_areas: prefs.assistance_areas || [],
        career_challenges: prefs.career_challenges || "",
        uploaded_resume_id: prefs.uploaded_resume_id ?? null,
      });

      const savedStep = Number(b.onboarding.current_step ?? 0);
      if (b.onboarding.onboarding_status === "completed") {
        setStep(8);
      } else if (savedStep >= 0 && savedStep <= 9) {
        setStep(savedStep);
      }
    },
    [hydrateFromMasterProfile, user]
  );

  // Load saved onboarding progress on mount
  useEffect(() => {
    if (authLoading || initializedRef.current) return;
    if (!user) {
      setLoading(false);
      return;
    }
    initializedRef.current = true;
    (async () => {
      try {
        const token = await user.getIdToken();
        const b = await masterProfileClient.getFullProfile(token);
        hydrateStateFromBundle(b);
      } catch (err: any) {
        console.warn("[Onboarding] Failed to load saved progress:", err?.message);
        setPersonal((prev) => ({
          ...prev,
          full_name: prev.full_name || user.displayName || "",
          email: prev.email || user.email || "",
          profile_photo_url: prev.profile_photo_url || user.photoURL || "",
        }));
      } finally {
        setLoading(false);
      }
    })();
  }, [authLoading, user, hydrateStateFromBundle]);

  const buildStepPayload = useCallback(
    (targetStep: number): Record<string, any> => {
      switch (targetStep) {
        case 1:
          return { ...personal };
        case 2:
          return {
            education_status: educationStatus,
            records: educationRecords.filter((e) => e.institution.trim() && e.degree.trim()),
          };
        case 3:
          return { ...careerGoals };
        case 4:
          return { skills };
        case 5:
          return {
            experience_level: experienceLevel,
            experiences: experiences.filter((ex) => ex.company_name.trim() && ex.job_title.trim()),
            projects: projects
              .filter((pr) => pr.project_name.trim())
              .map((pr) => ({
                ...pr,
                technologies: pr.technologies
                  .split(",")
                  .map((s) => s.trim())
                  .filter(Boolean),
              })),
            certifications: certifications.filter((ct) => ct.certification_name.trim()),
          };
        case 6:
          return {
            preferred_roles: careerGoals.preferred_roles,
            preferred_industries: careerGoals.preferred_industries,
            preferred_locations: jobPrefs.preferred_locations,
            work_modes: jobPrefs.work_modes,
            employment_types: jobPrefs.employment_types,
            salary_preferences: {
              min: jobPrefs.salary_min || null,
              max: jobPrefs.salary_max || null,
              currency: jobPrefs.salary_currency,
            },
            availability: jobPrefs.availability,
            relocation_preference: jobPrefs.relocation_preference,
          };
        case 7:
          return { ...readiness };
        default:
          return {};
      }
    },
    [
      personal,
      educationStatus,
      educationRecords,
      careerGoals,
      skills,
      experienceLevel,
      experiences,
      projects,
      certifications,
      jobPrefs,
      readiness,
    ]
  );

  const persistStep = useCallback(
    async (
      targetStep: number,
      options: { markCompleted?: boolean; skipped?: boolean } = {}
    ): Promise<boolean> => {
      if (!user) return true;
      setSavingStatus("saving");
      try {
        const updated = await masterProfileClient.saveOnboardingStep(
          targetStep,
          buildStepPayload(targetStep),
          options
        );
        setBundle(updated);
        hydrateFromMasterProfile(updated);
        setCompletedSteps(updated.onboarding.completed_steps || []);
        setSavingStatus("saved");
        return true;
      } catch (err: any) {
        setSavingStatus("error");
        setErrorMsg(err?.message || "Failed to save step. Your draft stays in this form—retry anytime.");
        return false;
      }
    },
    [user, buildStepPayload, hydrateFromMasterProfile]
  );

  // Subtle debounced step-level autosave while typing on Steps 1..7
  useEffect(() => {
    if (loading || !user || step < 1 || step > 7) return;
    if (autosaveTimer.current) clearTimeout(autosaveTimer.current);
    autosaveTimer.current = setTimeout(() => {
      void persistStep(step, { markCompleted: false, skipped: false });
    }, 1500);
    return () => {
      if (autosaveTimer.current) clearTimeout(autosaveTimer.current);
    };
  }, [step, loading, user, personal, educationStatus, careerGoals, skills, experienceLevel, jobPrefs, readiness]); // eslint-disable-line react-hooks/exhaustive-deps

  const validateCurrentStep = (): string | null => {
    if (step === 1) {
      if (!personal.full_name.trim()) return "Please enter your full name.";
      if (!personal.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(personal.email.trim())) {
        return "Please enter a valid primary email address.";
      }
      if (!personal.country.trim()) return "Please enter your current country.";
      if (!personal.city.trim()) return "Please enter your current city or location.";
      for (const u of [
        personal.linkedin_url,
        personal.github_url,
        personal.portfolio_url,
        personal.website_url,
      ]) {
        if (u && !isValidUrlInput(u)) {
          return `Please check URL format: "${u}"`;
        }
      }
    }
    if (step === 3) {
      if (!careerGoals.primary_career_goal.trim() && careerGoals.preferred_roles.length === 0) {
        return "Please set a primary career goal or pick at least one desired job role.";
      }
    }
    if (step === 4) {
      if (skills.length === 0) {
        return "Add at least one skill (technical or professional) so Hirevix can personalize your tools.";
      }
    }
    return null;
  };

  const handleNext = async () => {
    setErrorMsg("");
    if (step === 0) {
      setStep(1);
      await persistStep(0, { markCompleted: true });
      return;
    }

    const validationError = validateCurrentStep();
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    if (step >= 1 && step <= 7) {
      const ok = await persistStep(step, { markCompleted: true, skipped: false });
      if (!ok) return;
      setStep(step + 1);
      return;
    }

    if (step === 8) {
      setSavingStatus("saving");
      try {
        // Persist any final edits across core steps before finalizing so nothing is lost
        await persistStep(7, { markCompleted: true, skipped: false });
        await persistStep(8, { markCompleted: true, skipped: false });
        const finalBundle = await masterProfileClient.completeOnboarding();
        setBundle(finalBundle);
        hydrateFromMasterProfile(finalBundle);
        setSavingStatus("saved");
        router.push("/");
      } catch (err: any) {
        setSavingStatus("error");
        setErrorMsg(err?.message || "Please fill required Step 1 personal details before completing.");
      }
    }
  };

  const handleSkipStep = async () => {
    setErrorMsg("");
    if (step >= 1 && step <= 7) {
      await persistStep(step, { markCompleted: false, skipped: true });
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    setErrorMsg("");
    if (step > 0 && step < 9) {
      setStep(step - 1);
    }
  };

  const handleResumeUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg("");
    setParsingResume(true);
    try {
      const parsed = await masterProfileClient.parseOnboardingResume(file);
      setResumePreview(parsed);
      const initialSel: Record<string, boolean> = {};
      parsed.preview.skills.forEach((s) => {
        initialSel[s.skill_name] = true;
      });
      setSelectedParsedSkills(initialSel);
      setReadiness((prev) => ({ ...prev, uploaded_resume_id: parsed.uploaded_resume_id }));
    } catch (err: any) {
      setErrorMsg(err?.message || "Could not parse the uploaded resume file.");
    } finally {
      setParsingResume(false);
    }
  };

  const applyParsedPreview = () => {
    if (!resumePreview) return;
    const { preview } = resumePreview;
    setPersonal((prev) => ({
      ...prev,
      full_name: prev.full_name || preview.full_name,
      email: prev.email || preview.email,
      phone: prev.phone || preview.phone,
    }));
    const existingNames = new Set(skills.map((s) => s.skill_name.toLowerCase()));
    const newSkills = preview.skills
      .filter((s) => selectedParsedSkills[s.skill_name] && !existingNames.has(s.skill_name.toLowerCase()))
      .map((s) => ({
        skill_name: s.skill_name,
        skill_category: s.skill_category,
        proficiency_level: s.proficiency_level || "intermediate",
      }));
    if (newSkills.length > 0) {
      setSkills((prev) => [...prev, ...newSkills]);
    }
    setResumePreview(null);
  };

  const addRole = (roleName: string) => {
    const clean = roleName.trim();
    if (!clean || careerGoals.preferred_roles.includes(clean)) return;
    setCareerGoals((prev) => ({
      ...prev,
      preferred_roles: [...prev.preferred_roles, clean],
      primary_career_goal: prev.primary_career_goal || clean,
    }));
  };

  const addCustomSkill = () => {
    const clean = skillInput.trim();
    if (!clean) return;
    if (skills.some((s) => s.skill_name.toLowerCase() === clean.toLowerCase())) {
      setSkillInput("");
      return;
    }
    setSkills((prev) => [
      ...prev,
      { skill_name: clean, skill_category: skillCat, proficiency_level: skillProf },
    ]);
    setSkillInput("");
  };

  if (loading || authLoading) {
    return (
      <div className="w-full max-w-4xl mx-auto py-16 flex flex-col items-center justify-center gap-3">
        <Loader2 className="w-7 h-7 animate-spin text-[#5F4A8B]" />
        <p className="type-body text-sm text-[#575163]">Loading your career profile…</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-5xl mx-auto" data-testid="hirevix-onboarding-workspace">
      {/* Top Horizontal Stepper Workspace Bar */}
      {step > 0 && step < 9 && (
        <div className="mb-8 rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 sm:p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2">
              <span className="type-tech-label text-[11px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#E8DFF0] text-[#5F4A8B]">
                Step {step} of 8
              </span>
              <span className="type-section-heading text-sm text-[#28252D]">
                {STEPS[step]?.label}
              </span>
              {STEPS[step]?.optional && (
                <span className="text-[11px] text-[#64748B] border border-[#E2E8F0] px-2 py-0.5 rounded-full">
                  Optional
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 text-xs">
              {savingStatus === "saving" && (
                <span className="inline-flex items-center gap-1.5 text-[#575163]">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[#5F4A8B]" /> Saving draft…
                </span>
              )}
              {savingStatus === "saved" && (
                <span className="inline-flex items-center gap-1 text-[#5F4A8B]">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Saved to Master Profile
                </span>
              )}
              {savingStatus === "error" && (
                <button
                  type="button"
                  onClick={() => void persistStep(step, { markCompleted: false })}
                  className="inline-flex items-center gap-1 text-[#B74747] underline"
                >
                  Retry Save
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
            {STEPS.slice(1, 9).map((s) => {
              const isCurrent = s.id === step;
              const isDone = completedSteps.includes(s.id) || s.id < step;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    if (s.id <= step || completedSteps.includes(s.id)) {
                      setErrorMsg("");
                      setStep(s.id);
                    }
                  }}
                  className={`flex flex-col items-start rounded-lg px-2.5 py-2 text-left transition-all border ${
                    isCurrent
                      ? "border-[#5F4A8B] bg-[#F2F7F5]"
                      : isDone
                      ? "border-[#CBD5E1] bg-white hover:border-[#5F4A8B]/50"
                      : "border-transparent bg-[#F8FAFC] opacity-70 cursor-default"
                  }`}
                >
                  <div className="flex items-center justify-between w-full mb-1">
                    <span className="type-tech-label text-[10px] text-[#575163]">
                      0{s.id}
                    </span>
                    {isDone && !isCurrent && <Check className="w-3 h-3 text-[#5F4A8B]" />}
                  </div>
                  <span className="type-nav text-[11px] text-[#28252D] truncate w-full">
                    {s.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Main Content Card */}
      <div className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 sm:p-10 shadow-sm">
        {errorMsg && (
          <div className="mb-6 rounded-xl border border-[#B74747]/30 bg-[#FEF2F2] px-4 py-3 text-sm text-[#991B1B] flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* STEP 0: WELCOME */}
        {step === 0 && (
          <div className="py-6 text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#E8DFF0] px-3.5 py-1 text-xs text-[#5F4A8B] mb-5">
              <Sparkles className="w-3.5 h-3.5" />
              <span className="type-tech-label">Centralized Hirevix Career Profile</span>
            </div>
            <h1 className="type-hero text-3xl sm:text-4xl text-[#28252D] tracking-tight">
              Let&apos;s build your career profile.
            </h1>
            <p className="type-body text-base text-[#575163] mt-4 leading-relaxed">
              Tell us a little about yourself. Hirevix will use your profile to personalize your career experience.
            </p>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
              {[
                { title: "Fill Once", desc: "Reuse details seamlessly across Resumes, Jobs, Interview, and Learning." },
                { title: "Auto-Saved Progress", desc: "Pause anytime and resume right where you left off." },
                { title: "Tailored Path", desc: "Freshers and experienced professionals get relevant steps only." },
              ].map((item) => (
                <div key={item.title} className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                  <div className="type-section-heading text-sm text-[#28252D]">{item.title}</div>
                  <p className="type-body text-xs text-[#575163] mt-1">{item.desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={handleNext}
                className="type-button h-12 px-8 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-sm inline-flex items-center gap-2 transition-colors shadow-sm"
              >
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 1: PERSONAL INFORMATION */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="type-page-heading text-2xl text-[#28252D]">Personal Information</h2>
              <p className="type-body text-sm text-[#575163] mt-1">
                Basic contact details kept private in your Master Profile to prefill resumes and career tools.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#28252D] mb-1.5">
                  Full Name <span className="text-[#B74747]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={personal.full_name}
                  onChange={(e) => setPersonal({ ...personal, full_name: e.target.value })}
                  placeholder="Enter your full name"
                  className="w-full h-10 rounded-lg border border-[#CBD5E1] px-3 text-sm text-[#28252D] focus:border-[#5F4A8B] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#28252D] mb-1.5">
                  Primary Email <span className="text-[#B74747]">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={personal.email}
                  onChange={(e) => setPersonal({ ...personal, email: e.target.value })}
                  placeholder="Enter your email address"
                  className="w-full h-10 rounded-lg border border-[#CBD5E1] px-3 text-sm text-[#28252D] focus:border-[#5F4A8B] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#28252D] mb-1.5">
                  Country <span className="text-[#B74747]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={personal.country}
                  onChange={(e) => setPersonal({ ...personal, country: e.target.value })}
                  placeholder="Enter your country"
                  className="w-full h-10 rounded-lg border border-[#CBD5E1] px-3 text-sm text-[#28252D] focus:border-[#5F4A8B] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#28252D] mb-1.5">
                  City / Location <span className="text-[#B74747]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={personal.city}
                  onChange={(e) => setPersonal({ ...personal, city: e.target.value })}
                  placeholder="Enter your city"
                  className="w-full h-10 rounded-lg border border-[#CBD5E1] px-3 text-sm text-[#28252D] focus:border-[#5F4A8B] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#575163] mb-1.5">
                  Phone Number (Optional)
                </label>
                <input
                  type="tel"
                  value={personal.phone}
                  onChange={(e) => setPersonal({ ...personal, phone: e.target.value })}
                  placeholder="+1 (555) 000-0000"
                  className="w-full h-10 rounded-lg border border-[#CBD5E1] px-3 text-sm text-[#28252D] focus:border-[#5F4A8B] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#575163] mb-1.5">
                  LinkedIn URL (Optional)
                </label>
                <input
                  type="url"
                  value={personal.linkedin_url}
                  onChange={(e) => setPersonal({ ...personal, linkedin_url: e.target.value })}
                  placeholder="https://linkedin.com/in/username"
                  className="w-full h-10 rounded-lg border border-[#CBD5E1] px-3 text-sm text-[#28252D] focus:border-[#5F4A8B] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#575163] mb-1.5">
                  GitHub URL (Optional)
                </label>
                <input
                  type="url"
                  value={personal.github_url}
                  onChange={(e) => setPersonal({ ...personal, github_url: e.target.value })}
                  placeholder="https://github.com/username"
                  className="w-full h-10 rounded-lg border border-[#CBD5E1] px-3 text-sm text-[#28252D] focus:border-[#5F4A8B] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#575163] mb-1.5">
                  Portfolio / Personal Website (Optional)
                </label>
                <input
                  type="url"
                  value={personal.portfolio_url}
                  onChange={(e) => setPersonal({ ...personal, portfolio_url: e.target.value })}
                  placeholder="https://yourportfolio.com"
                  className="w-full h-10 rounded-lg border border-[#CBD5E1] px-3 text-sm text-[#28252D] focus:border-[#5F4A8B] focus:outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: EDUCATION */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h2 className="type-page-heading text-2xl text-[#28252D]">Education & Qualifications</h2>
              <p className="type-body text-sm text-[#575163] mt-1">
                Add one or more academic qualifications, diplomas, or school credentials.
              </p>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#28252D] mb-2">
                Current Education Status
              </label>
              <div className="flex flex-wrap gap-2">
                {EDUCATION_STATUSES.map((statusOption) => (
                  <button
                    key={statusOption}
                    type="button"
                    onClick={() => setEducationStatus(statusOption)}
                    className={`px-3.5 py-2 rounded-lg text-xs border transition-colors ${
                      educationStatus === statusOption
                        ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
                        : "bg-white text-[#575163] border-[#CBD5E1] hover:border-[#5F4A8B]"
                    }`}
                  >
                    {statusOption}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {educationRecords.map((edu, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="type-tech-label text-xs text-[#5F4A8B] inline-flex items-center gap-1.5">
                      <GraduationCap className="w-3.5 h-3.5" /> Qualification #{idx + 1}
                    </span>
                    {educationRecords.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setEducationRecords(educationRecords.filter((_, i) => i !== idx))
                        }
                        className="text-xs text-[#B74747] inline-flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Remove
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={edu.institution}
                      onChange={(e) => {
                        const copy = [...educationRecords];
                        copy[idx].institution = e.target.value;
                        setEducationRecords(copy);
                      }}
                      placeholder="School / College / University"
                      className="h-9 rounded-lg border border-[#CBD5E1] bg-white px-3 text-sm"
                    />
                    <input
                      type="text"
                      value={edu.degree}
                      onChange={(e) => {
                        const copy = [...educationRecords];
                        copy[idx].degree = e.target.value;
                        setEducationRecords(copy);
                      }}
                      placeholder="Enter your degree or course name"
                      className="h-9 rounded-lg border border-[#CBD5E1] bg-white px-3 text-sm"
                    />
                    <input
                      type="text"
                      value={edu.specialization}
                      onChange={(e) => {
                        const copy = [...educationRecords];
                        copy[idx].specialization = e.target.value;
                        setEducationRecords(copy);
                      }}
                      placeholder="Specialization / Department"
                      className="h-9 rounded-lg border border-[#CBD5E1] bg-white px-3 text-sm"
                    />
                    <div className="grid grid-cols-3 gap-2">
                      <input
                        type="text"
                        value={edu.start_year}
                        onChange={(e) => {
                          const copy = [...educationRecords];
                          copy[idx].start_year = e.target.value;
                          setEducationRecords(copy);
                        }}
                        placeholder="Start Year"
                        className="h-9 rounded-lg border border-[#CBD5E1] bg-white px-2.5 text-sm"
                      />
                      <input
                        type="text"
                        value={edu.graduation_year}
                        onChange={(e) => {
                          const copy = [...educationRecords];
                          copy[idx].graduation_year = e.target.value;
                          setEducationRecords(copy);
                        }}
                        placeholder="Grad Year"
                        className="h-9 rounded-lg border border-[#CBD5E1] bg-white px-2.5 text-sm"
                      />
                      <input
                        type="text"
                        value={edu.grade}
                        onChange={(e) => {
                          const copy = [...educationRecords];
                          copy[idx].grade = e.target.value;
                          setEducationRecords(copy);
                        }}
                        placeholder="CGPA / %"
                        className="h-9 rounded-lg border border-[#CBD5E1] bg-white px-2.5 text-sm"
                      />
                    </div>
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={() =>
                  setEducationRecords([
                    ...educationRecords,
                    {
                      institution: "",
                      degree: "",
                      specialization: "",
                      education_level: "Certificate / Diploma",
                      start_year: "",
                      graduation_year: "",
                      academic_status: educationStatus,
                      grade: "",
                    },
                  ])
                }
                className="text-xs font-semibold text-[#5F4A8B] inline-flex items-center gap-1.5 hover:underline"
              >
                <Plus className="w-3.5 h-3.5" /> Add Another Qualification
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: CAREER GOALS */}
        {step === 3 && (
          <div className="space-y-6">
            <div>
              <h2 className="type-page-heading text-2xl text-[#28252D]">Career Goals</h2>
              <p className="type-body text-sm text-[#575163] mt-1">
                Choose from popular tracks or enter any custom target job role.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#28252D] mb-1.5">
                  Primary Career Objective / Target Role <span className="text-[#B74747]">*</span>
                </label>
                <input
                  type="text"
                  value={careerGoals.primary_career_goal}
                  onChange={(e) =>
                    setCareerGoals({ ...careerGoals, primary_career_goal: e.target.value })
                  }
                  placeholder="Enter your target job role"
                  className="w-full h-10 rounded-lg border border-[#CBD5E1] px-3 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#28252D] mb-1.5">
                  Career Level
                </label>
                <select
                  value={careerGoals.career_level}
                  onChange={(e) => setCareerGoals({ ...careerGoals, career_level: e.target.value })}
                  className="w-full h-10 rounded-lg border border-[#CBD5E1] px-3 text-sm bg-white"
                >
                  <option value="Student / Intern">Student / Intern</option>
                  <option value="Entry Level">Entry Level</option>
                  <option value="Mid Level">Mid Level (2-5 yrs)</option>
                  <option value="Senior / Lead">Senior / Lead (5+ yrs)</option>
                  <option value="Executive / Switcher">Career Switcher / Executive</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#28252D] mb-2">
                Desired Roles (Click to toggle or add custom role)
              </label>
              <div className="flex flex-wrap gap-2 mb-3">
                {SUGGESTED_ROLES.map((role) => {
                  const active = careerGoals.preferred_roles.includes(role);
                  return (
                    <button
                      key={role}
                      type="button"
                      onClick={() => {
                        if (active) {
                          setCareerGoals((prev) => ({
                            ...prev,
                            preferred_roles: prev.preferred_roles.filter((r) => r !== role),
                          }));
                        } else {
                          addRole(role);
                        }
                      }}
                      className={`px-3 py-1.5 rounded-full text-xs border transition-colors ${
                        active
                          ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
                          : "bg-white text-[#575163] border-[#CBD5E1] hover:border-[#5F4A8B]"
                      }`}
                    >
                      {role}
                    </button>
                  );
                })}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={customRoleInput}
                  onChange={(e) => setCustomRoleInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addRole(customRoleInput);
                      setCustomRoleInput("");
                    }
                  }}
                  placeholder="Add custom job role (e.g., Robotics Engineer, Growth PM)…"
                  className="flex-1 h-9 rounded-lg border border-[#CBD5E1] px-3 text-sm"
                />
                <button
                  type="button"
                  onClick={() => {
                    addRole(customRoleInput);
                    setCustomRoleInput("");
                  }}
                  className="type-button h-9 px-4 rounded-lg bg-[#E8DFF0] text-[#5F4A8B] text-xs"
                >
                  Add Role
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#575163] mb-1.5">
                  Preferred Industries
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={industryInput}
                    onChange={(e) => setIndustryInput(e.target.value)}
                    placeholder="Enter your target industry"
                    className="flex-1 h-9 rounded-lg border border-[#CBD5E1] px-3 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const clean = industryInput.trim();
                      if (clean && !careerGoals.preferred_industries.includes(clean)) {
                        setCareerGoals((p) => ({
                          ...p,
                          preferred_industries: [...p.preferred_industries, clean],
                        }));
                      }
                      setIndustryInput("");
                    }}
                    className="type-button h-9 px-3 rounded-lg border border-[#CBD5E1] text-xs"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {careerGoals.preferred_industries.map((ind) => (
                    <span
                      key={ind}
                      className="inline-flex items-center gap-1 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] px-2 py-0.5 text-xs"
                    >
                      {ind}
                      <button
                        type="button"
                        onClick={() =>
                          setCareerGoals((p) => ({
                            ...p,
                            preferred_industries: p.preferred_industries.filter((x) => x !== ind),
                          }))
                        }
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#575163] mb-1.5">
                  Target Companies (Optional)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={companyInput}
                    onChange={(e) => setCompanyInput(e.target.value)}
                    placeholder="Enter your target company name"
                    className="flex-1 h-9 rounded-lg border border-[#CBD5E1] px-3 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const clean = companyInput.trim();
                      if (clean && !careerGoals.target_companies.includes(clean)) {
                        setCareerGoals((p) => ({
                          ...p,
                          target_companies: [...p.target_companies, clean],
                        }));
                      }
                      setCompanyInput("");
                    }}
                    className="type-button h-9 px-3 rounded-lg border border-[#CBD5E1] text-xs"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {careerGoals.target_companies.map((c) => (
                    <span
                      key={c}
                      className="inline-flex items-center gap-1 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] px-2 py-0.5 text-xs"
                    >
                      {c}
                      <button
                        type="button"
                        onClick={() =>
                          setCareerGoals((p) => ({
                            ...p,
                            target_companies: p.target_companies.filter((x) => x !== c),
                          }))
                        }
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#575163] mb-1.5">
                  Short-Term Goal (6-12 months)
                </label>
                <textarea
                  rows={2}
                  value={careerGoals.short_term_goal}
                  onChange={(e) =>
                    setCareerGoals({ ...careerGoals, short_term_goal: e.target.value })
                  }
                  placeholder="What do you want to achieve next?"
                  className="w-full rounded-lg border border-[#CBD5E1] p-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#575163] mb-1.5">
                  Long-Term Goal (2-5 years)
                </label>
                <textarea
                  rows={2}
                  value={careerGoals.long_term_goal}
                  onChange={(e) =>
                    setCareerGoals({ ...careerGoals, long_term_goal: e.target.value })
                  }
                  placeholder="Where are you heading long-term?"
                  className="w-full rounded-lg border border-[#CBD5E1] p-2.5 text-sm"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: SKILLS & EXPERTISE */}
        {step === 4 && (
          <div className="space-y-6">
            <div>
              <h2 className="type-page-heading text-2xl text-[#28252D]">Skills & Expertise</h2>
              <p className="type-body text-sm text-[#575163] mt-1">
                Add structured technical and professional skills with your self-assessed proficiency level.
              </p>
            </div>

            <div>
              <div className="text-xs font-medium text-[#575163] mb-2">Quick-Add Common Skills</div>
              <div className="flex flex-wrap gap-2">
                {QUICK_SKILLS.map((qs) => {
                  const exists = skills.some(
                    (s) => s.skill_name.toLowerCase() === qs.skill_name.toLowerCase()
                  );
                  return (
                    <button
                      key={qs.skill_name}
                      type="button"
                      onClick={() => {
                        if (exists) {
                          setSkills(
                            skills.filter(
                              (s) => s.skill_name.toLowerCase() !== qs.skill_name.toLowerCase()
                            )
                          );
                        } else {
                          setSkills([
                            ...skills,
                            {
                              skill_name: qs.skill_name,
                              skill_category: qs.skill_category,
                              proficiency_level: "intermediate",
                            },
                          ]);
                        }
                      }}
                      className={`px-3 py-1.5 rounded-full text-xs border transition-colors ${
                        exists
                          ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
                          : "bg-white text-[#575163] border-[#CBD5E1]"
                      }`}
                    >
                      {exists ? "✓ " : "+ "}
                      {qs.skill_name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-end bg-[#F8FAFC] p-3.5 rounded-xl border border-[#E2E8F0]">
              <div className="sm:col-span-5">
                <label className="block text-[11px] text-[#575163] mb-1">Skill Name</label>
                <input
                  type="text"
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addCustomSkill();
                    }
                  }}
                  placeholder="Enter your skills"
                  className="w-full h-9 rounded-lg border border-[#CBD5E1] bg-white px-3 text-sm"
                />
              </div>
              <div className="sm:col-span-3">
                <label className="block text-[11px] text-[#575163] mb-1">Category</label>
                <select
                  value={skillCat}
                  onChange={(e) => setSkillCat(e.target.value)}
                  className="w-full h-9 rounded-lg border border-[#CBD5E1] bg-white px-2 text-xs"
                >
                  {SKILL_CATEGORIES.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-[11px] text-[#575163] mb-1">Proficiency</label>
                <select
                  value={skillProf}
                  onChange={(e) => setSkillProf(e.target.value)}
                  className="w-full h-9 rounded-lg border border-[#CBD5E1] bg-white px-2 text-xs"
                >
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                  <option value="expert">Expert</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <button
                  type="button"
                  onClick={addCustomSkill}
                  className="type-button w-full h-9 rounded-lg bg-[#5F4A8B] text-white text-xs"
                >
                  Add Skill
                </button>
              </div>
            </div>

            {skills.length > 0 && (
              <div className="space-y-2">
                <div className="text-xs font-medium text-[#28252D]">
                  Selected Skills ({skills.length})
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {skills.map((s, idx) => (
                    <div
                      key={`${s.skill_name}-${idx}`}
                      className="flex items-center justify-between gap-2 rounded-lg border border-[#E2E8F0] px-3 py-2 bg-white"
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-[#28252D] truncate">
                          {s.skill_name}
                        </div>
                        <div className="type-tech-label text-[10px] text-[#64748B]">
                          {s.skill_category}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <select
                          value={s.proficiency_level}
                          onChange={(e) => {
                            const copy = [...skills];
                            copy[idx].proficiency_level = e.target.value;
                            setSkills(copy);
                          }}
                          className="h-7 rounded border border-[#CBD5E1] px-1.5 text-xs bg-white"
                        >
                          <option value="beginner">Beginner</option>
                          <option value="intermediate">Intermediate</option>
                          <option value="advanced">Advanced</option>
                          <option value="expert">Expert</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => setSkills(skills.filter((_, i) => i !== idx))}
                          className="text-[#B74747] p-1"
                          aria-label={`Remove ${s.skill_name}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* STEP 5: EXPERIENCE & PROFESSIONAL BACKGROUND (CONDITIONAL) */}
        {step === 5 && (
          <div className="space-y-6">
            <div>
              <h2 className="type-page-heading text-2xl text-[#28252D]">
                Experience & Professional Background
              </h2>
              <p className="type-body text-sm text-[#575163] mt-1">
                Are you a fresher or do you have professional work experience?
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setExperienceLevel("fresher")}
                className={`rounded-xl border p-4 text-left transition-all ${
                  experienceLevel === "fresher"
                    ? "border-[#5F4A8B] bg-[#F2F7F5]"
                    : "border-[#E2E8F0] bg-white hover:border-[#5F4A8B]/50"
                }`}
              >
                <div className="type-section-heading text-sm text-[#28252D]">
                  Fresher / Student / Early Career
                </div>
                <p className="type-body text-xs text-[#575163] mt-1">
                  Showcase projects, internships, hackathons, freelance work, and certifications.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setExperienceLevel("experienced")}
                className={`rounded-xl border p-4 text-left transition-all ${
                  experienceLevel === "experienced"
                    ? "border-[#5F4A8B] bg-[#F2F7F5]"
                    : "border-[#E2E8F0] bg-white hover:border-[#5F4A8B]/50"
                }`}
              >
                <div className="type-section-heading text-sm text-[#28252D]">
                  Experienced Professional
                </div>
                <p className="type-body text-xs text-[#575163] mt-1">
                  Add full-time roles, responsibilities, measurable achievements, and key projects.
                </p>
              </button>
            </div>

            {/* Experienced Path: Full Employment Records (Freshers can add Internships/Freelance optionally) */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="type-section-heading text-sm text-[#28252D] inline-flex items-center gap-1.5">
                  <Briefcase className="w-4 h-4 text-[#5F4A8B]" />
                  {experienceLevel === "fresher"
                    ? "Internships & Freelance Experience (Optional)"
                    : "Work Experience"}
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    setExperiences([
                      ...experiences,
                      {
                        company_name: "",
                        job_title: "",
                        employment_type: experienceLevel === "fresher" ? "internship" : "full_time",
                        start_date: "",
                        end_date: "",
                        currently_working: false,
                        responsibilities: "",
                        achievements: "",
                      },
                    ])
                  }
                  className="text-xs font-semibold text-[#5F4A8B] inline-flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" /> Add{" "}
                  {experienceLevel === "fresher" ? "Internship / Freelance" : "Role"}
                </button>
              </div>

              {experiences.map((ex, idx) => (
                <div key={idx} className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="type-tech-label text-xs text-[#575163]">Record #{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() => setExperiences(experiences.filter((_, i) => i !== idx))}
                      className="text-xs text-[#B74747]"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={ex.company_name}
                      onChange={(e) => {
                        const copy = [...experiences];
                        copy[idx].company_name = e.target.value;
                        setExperiences(copy);
                      }}
                      placeholder="Company or Organization"
                      className="h-9 rounded-lg border border-[#CBD5E1] bg-white px-3 text-sm"
                    />
                    <input
                      type="text"
                      value={ex.job_title}
                      onChange={(e) => {
                        const copy = [...experiences];
                        copy[idx].job_title = e.target.value;
                        setExperiences(copy);
                      }}
                      placeholder="Job Title / Role"
                      className="h-9 rounded-lg border border-[#CBD5E1] bg-white px-3 text-sm"
                    />
                    <input
                      type="text"
                      value={ex.start_date}
                      onChange={(e) => {
                        const copy = [...experiences];
                        copy[idx].start_date = e.target.value;
                        setExperiences(copy);
                      }}
                      placeholder="Enter start date (MM/YYYY)"
                      className="h-9 rounded-lg border border-[#CBD5E1] bg-white px-3 text-sm"
                    />
                    <input
                      type="text"
                      value={ex.end_date}
                      disabled={ex.currently_working}
                      onChange={(e) => {
                        const copy = [...experiences];
                        copy[idx].end_date = e.target.value;
                        setExperiences(copy);
                      }}
                      placeholder={ex.currently_working ? "Present" : "End Date (e.g., Dec 2025)"}
                      className="h-9 rounded-lg border border-[#CBD5E1] bg-white px-3 text-sm disabled:opacity-50"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={ex.responsibilities}
                    onChange={(e) => {
                      const copy = [...experiences];
                      copy[idx].responsibilities = e.target.value;
                      setExperiences(copy);
                    }}
                    placeholder="Key responsibilities and measurable impact…"
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white p-2.5 text-sm"
                  />
                </div>
              ))}
            </div>

            {/* Projects Section (highlighted especially for freshers & builders) */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="type-section-heading text-sm text-[#28252D]">
                  Projects, Hackathons & Open-Source
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    setProjects([
                      ...projects,
                      {
                        project_name: "",
                        description: "",
                        technologies: "",
                        project_url: "",
                        repository_url: "",
                        project_type: experienceLevel === "fresher" ? "academic" : "personal",
                      },
                    ])
                  }
                  className="text-xs font-semibold text-[#5F4A8B] inline-flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Project
                </button>
              </div>
              {projects.map((pr, idx) => (
                <div key={idx} className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="type-tech-label text-xs text-[#575163]">Project #{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() => setProjects(projects.filter((_, i) => i !== idx))}
                      className="text-xs text-[#B74747]"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={pr.project_name}
                      onChange={(e) => {
                        const copy = [...projects];
                        copy[idx].project_name = e.target.value;
                        setProjects(copy);
                      }}
                      placeholder="Project Title"
                      className="h-9 rounded-lg border border-[#CBD5E1] bg-white px-3 text-sm"
                    />
                    <input
                      type="text"
                      value={pr.technologies}
                      onChange={(e) => {
                        const copy = [...projects];
                        copy[idx].technologies = e.target.value;
                        setProjects(copy);
                      }}
                      placeholder="Technologies (comma-separated)"
                      className="h-9 rounded-lg border border-[#CBD5E1] bg-white px-3 text-sm"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={pr.description}
                    onChange={(e) => {
                      const copy = [...projects];
                      copy[idx].description = e.target.value;
                      setProjects(copy);
                    }}
                    placeholder="What problem did this project solve?"
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white p-2.5 text-sm"
                  />
                </div>
              ))}
            </div>

            {/* Certifications */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="type-section-heading text-sm text-[#28252D]">
                  Certifications & Achievements (Optional)
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    setCertifications([
                      ...certifications,
                      {
                        certification_name: "",
                        issuing_organization: "",
                        issue_date: "",
                        credential_url: "",
                      },
                    ])
                  }
                  className="text-xs font-semibold text-[#5F4A8B] inline-flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Certification
                </button>
              </div>
              {certifications.map((ct, idx) => (
                <div key={idx} className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <input
                    type="text"
                    value={ct.certification_name}
                    onChange={(e) => {
                      const copy = [...certifications];
                      copy[idx].certification_name = e.target.value;
                      setCertifications(copy);
                    }}
                    placeholder="Certification Name"
                    className="h-9 rounded-lg border border-[#CBD5E1] bg-white px-3 text-sm"
                  />
                  <input
                    type="text"
                    value={ct.issuing_organization}
                    onChange={(e) => {
                      const copy = [...certifications];
                      copy[idx].issuing_organization = e.target.value;
                      setCertifications(copy);
                    }}
                    placeholder="Issuing Organization"
                    className="h-9 rounded-lg border border-[#CBD5E1] bg-white px-3 text-sm"
                  />
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={ct.issue_date}
                      onChange={(e) => {
                        const copy = [...certifications];
                        copy[idx].issue_date = e.target.value;
                        setCertifications(copy);
                      }}
                      placeholder="Year / Date"
                      className="flex-1 h-9 rounded-lg border border-[#CBD5E1] bg-white px-3 text-sm"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setCertifications(certifications.filter((_, i) => i !== idx))
                      }
                      className="text-xs text-[#B74747] px-2"
                    >
                      ×
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 6: CAREER & JOB PREFERENCES */}
        {step === 6 && (
          <div className="space-y-6">
            <div>
              <h2 className="type-page-heading text-2xl text-[#28252D]">Career & Job Preferences</h2>
              <p className="type-body text-sm text-[#575163] mt-1">
                Used only to personalize your Jobs feed inside Hirevix. Never shares your info or auto-applies.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-medium text-[#28252D] mb-2">Work Mode</label>
                <div className="flex flex-wrap gap-2">
                  {["Remote", "Hybrid", "On-site"].map((mode) => {
                    const active = jobPrefs.work_modes.includes(mode);
                    return (
                      <button
                        key={mode}
                        type="button"
                        onClick={() =>
                          setJobPrefs((prev) => ({
                            ...prev,
                            work_modes: active
                              ? prev.work_modes.filter((x) => x !== mode)
                              : [...prev.work_modes, mode],
                          }))
                        }
                        className={`px-3.5 py-2 rounded-lg text-xs border ${
                          active
                            ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
                            : "bg-white text-[#575163] border-[#CBD5E1]"
                        }`}
                      >
                        {mode}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#28252D] mb-2">
                  Employment Type
                </label>
                <div className="flex flex-wrap gap-2">
                  {["Full-time", "Part-time", "Internship", "Contract"].map((type) => {
                    const active = jobPrefs.employment_types.includes(type);
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() =>
                          setJobPrefs((prev) => ({
                            ...prev,
                            employment_types: active
                              ? prev.employment_types.filter((x) => x !== type)
                              : [...prev.employment_types, type],
                          }))
                        }
                        className={`px-3.5 py-2 rounded-lg text-xs border ${
                          active
                            ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
                            : "bg-white text-[#575163] border-[#CBD5E1]"
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#28252D] mb-1.5">
                Preferred Work Locations
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={locInput}
                  onChange={(e) => setLocInput(e.target.value)}
                  placeholder="Enter your preferred location"
                  className="flex-1 h-9 rounded-lg border border-[#CBD5E1] px-3 text-sm"
                />
                <button
                  type="button"
                  onClick={() => {
                    const clean = locInput.trim();
                    if (clean && !jobPrefs.preferred_locations.includes(clean)) {
                      setJobPrefs((prev) => ({
                        ...prev,
                        preferred_locations: [...prev.preferred_locations, clean],
                      }));
                    }
                    setLocInput("");
                  }}
                  className="type-button h-9 px-4 rounded-lg bg-[#E8DFF0] text-[#5F4A8B] text-xs"
                >
                  Add Location
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {jobPrefs.preferred_locations.map((loc) => (
                  <span
                    key={loc}
                    className="inline-flex items-center gap-1 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] px-2.5 py-1 text-xs"
                  >
                    {loc}
                    <button
                      type="button"
                      onClick={() =>
                        setJobPrefs((prev) => ({
                          ...prev,
                          preferred_locations: prev.preferred_locations.filter((x) => x !== loc),
                        }))
                      }
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#575163] mb-1">
                  Expected Salary Min (Optional)
                </label>
                <input
                  type="text"
                  value={jobPrefs.salary_min}
                  onChange={(e) => setJobPrefs({ ...jobPrefs, salary_min: e.target.value })}
                  placeholder="Enter expected salary"
                  className="w-full h-9 rounded-lg border border-[#CBD5E1] px-3 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#575163] mb-1">
                  Availability to Join
                </label>
                <select
                  value={jobPrefs.availability}
                  onChange={(e) => setJobPrefs({ ...jobPrefs, availability: e.target.value })}
                  className="w-full h-9 rounded-lg border border-[#CBD5E1] px-3 text-sm bg-white"
                >
                  <option value="Immediate">Immediate</option>
                  <option value="Within 15 days">Within 15 days</option>
                  <option value="1 month">1 month</option>
                  <option value="2-3 months">2-3 months</option>
                  <option value="Exploring">Just exploring</option>
                </select>
              </div>
              <div className="flex items-end pb-2">
                <Checkbox
                  checked={jobPrefs.relocation_preference}
                  onChange={(e) =>
                    setJobPrefs({ ...jobPrefs, relocation_preference: e.target.checked })
                  }
                  label={<span className="text-sm font-normal text-[#28252D]">Open to relocation</span>}
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 7: CAREER READINESS, LEARNING & OPTIONAL RESUME UPLOAD */}
        {step === 7 && (
          <div className="space-y-6">
            <div>
              <h2 className="type-page-heading text-2xl text-[#28252D]">
                Career Readiness, Learning & Optional Resume Import
              </h2>
              <p className="type-body text-sm text-[#575163] mt-1">
                Customize your Interview and Learning recommendations, or upload an existing resume to preview extracted skills.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#28252D] mb-1.5">
                  Current Career Readiness Level
                </label>
                <select
                  value={readiness.career_readiness_level}
                  onChange={(e) =>
                    setReadiness({ ...readiness, career_readiness_level: e.target.value })
                  }
                  className="w-full h-10 rounded-lg border border-[#CBD5E1] px-3 text-sm bg-white"
                >
                  <option value="Exploring Options">Exploring Options</option>
                  <option value="Building Foundation">Building Foundation</option>
                  <option value="Actively Preparing">Actively Preparing</option>
                  <option value="Interview Ready">Interview Ready</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#28252D] mb-1.5">
                  Preferred Learning Formats
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {["Video Courses", "Hands-on Projects", "Interactive Quizzes", "Reading Guides"].map(
                    (fmt) => {
                      const active = readiness.learning_formats.includes(fmt);
                      return (
                        <button
                          key={fmt}
                          type="button"
                          onClick={() =>
                            setReadiness((prev) => ({
                              ...prev,
                              learning_formats: active
                                ? prev.learning_formats.filter((x) => x !== fmt)
                                : [...prev.learning_formats, fmt],
                            }))
                          }
                          className={`px-2.5 py-1.5 rounded-lg text-xs border ${
                            active
                              ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
                              : "bg-white text-[#575163] border-[#CBD5E1]"
                          }`}
                        >
                          {fmt}
                        </button>
                      );
                    }
                  )}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#575163] mb-1.5">
                  Skills You Want to Develop
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={devSkillInput}
                    onChange={(e) => setDevSkillInput(e.target.value)}
                    placeholder="e.g., System Design, FastAPI, Docker"
                    className="flex-1 h-9 rounded-lg border border-[#CBD5E1] px-3 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const clean = devSkillInput.trim();
                      if (clean && !readiness.skills_to_develop.includes(clean)) {
                        setReadiness((p) => ({
                          ...p,
                          skills_to_develop: [...p.skills_to_develop, clean],
                        }));
                      }
                      setDevSkillInput("");
                    }}
                    className="type-button h-9 px-3 rounded-lg bg-[#E8DFF0] text-[#5F4A8B] text-xs"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {readiness.skills_to_develop.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] px-2 py-0.5 text-xs"
                    >
                      {item}
                      <button
                        type="button"
                        onClick={() =>
                          setReadiness((p) => ({
                            ...p,
                            skills_to_develop: p.skills_to_develop.filter((x) => x !== item),
                          }))
                        }
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#575163] mb-1.5">
                  Learning & Interview Prep Interests
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={learnTopicInput}
                    onChange={(e) => setLearnTopicInput(e.target.value)}
                    placeholder="e.g., Behavioral Prep, DSA, Frontend Architecture"
                    className="flex-1 h-9 rounded-lg border border-[#CBD5E1] px-3 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const clean = learnTopicInput.trim();
                      if (clean && !readiness.learning_interests.includes(clean)) {
                        setReadiness((p) => ({
                          ...p,
                          learning_interests: [...p.learning_interests, clean],
                        }));
                      }
                      setLearnTopicInput("");
                    }}
                    className="type-button h-9 px-3 rounded-lg bg-[#E8DFF0] text-[#5F4A8B] text-xs"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {readiness.learning_interests.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] px-2 py-0.5 text-xs"
                    >
                      {item}
                      <button
                        type="button"
                        onClick={() =>
                          setReadiness((p) => ({
                            ...p,
                            learning_interests: p.learning_interests.filter((x) => x !== item),
                          }))
                        }
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Optional Resume Upload + Confirmation Preview */}
            <div className="rounded-xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#E8DFF0] text-[#5F4A8B] flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="type-section-heading text-sm text-[#28252D]">
                      Upload Existing Resume (Optional)
                    </div>
                    <p className="type-body text-xs text-[#575163] mt-0.5">
                      Stored separately from generated resumes. You can review extracted fields before applying them.
                    </p>
                  </div>
                </div>

                <label className="type-button cursor-pointer h-9 px-4 rounded-lg border border-[#5F4A8B] text-[#5F4A8B] hover:bg-[#5F4A8B] hover:text-white text-xs inline-flex items-center gap-2 transition-colors">
                  {parsingResume ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Upload className="w-3.5 h-3.5" />
                  )}
                  <span>{parsingResume ? "Extracting…" : "Upload PDF / DOCX"}</span>
                  <input
                    type="file"
                    accept=".pdf,.docx,.doc,.txt,.rtf,.odt"
                    onChange={handleResumeUpload}
                    className="hidden"
                  />
                </label>
              </div>

              {resumePreview && (
                <div className="mt-4 rounded-xl border border-[#5F4A8B]/30 bg-white p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="type-section-heading text-xs text-[#5F4A8B]">
                      Review Extracted Details from {resumePreview.filename}
                    </span>
                    <span className="type-tech-label text-[11px] text-[#575163]">
                      Confidence {Math.round(resumePreview.extraction_confidence)}%
                    </span>
                  </div>
                  <div className="text-xs text-[#575163]">
                    Detected skills (select which ones to confirm into your profile):
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {resumePreview.preview.skills.map((sk) => (
                      <div
                        key={sk.skill_name}
                        className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1] px-2.5 py-1 text-xs"
                      >
                        <Checkbox
                          checked={Boolean(selectedParsedSkills[sk.skill_name])}
                          onChange={(e) =>
                            setSelectedParsedSkills((prev) => ({
                              ...prev,
                              [sk.skill_name]: e.target.checked,
                            }))
                          }
                          label={<span className="text-xs font-normal text-[#28252D]">{sk.skill_name}</span>}
                        />
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setResumePreview(null)}
                      className="text-xs text-[#64748B] px-3 py-1.5"
                    >
                      Ignore
                    </button>
                    <button
                      type="button"
                      onClick={applyParsedPreview}
                      className="type-button h-8 px-4 rounded-lg bg-[#5F4A8B] text-white text-xs"
                    >
                      Confirm & Apply Selected Info
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* STEP 8: REVIEW */}
        {step === 8 && (
          <div className="space-y-6">
            <div>
              <h2 className="type-page-heading text-2xl text-[#28252D]">Review Your Master Profile</h2>
              <p className="type-body text-sm text-[#575163] mt-1">
                Verify your details below before activating your personalized Hirevix workspace.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  title: "Personal Information",
                  editStep: 1,
                  lines: [
                    personal.full_name || "Missing name",
                    personal.email || "Missing email",
                    [personal.city, personal.country].filter(Boolean).join(", ") || "Missing location",
                  ],
                },
                {
                  title: "Career Goals",
                  editStep: 3,
                  lines: [
                    `Primary Goal: ${careerGoals.primary_career_goal || "Not set"}`,
                    `Level: ${careerGoals.career_level}`,
                    `Target Roles: ${careerGoals.preferred_roles.join(", ") || "None"}`,
                  ],
                },
                {
                  title: "Education",
                  editStep: 2,
                  lines: [
                    `Status: ${educationStatus}`,
                    educationRecords
                      .filter((e) => e.institution || e.degree)
                      .map((e) => `${e.degree} — ${e.institution}`)
                      .join(" · ") || "No formal records added",
                  ],
                },
                {
                  title: "Skills & Experience",
                  editStep: 4,
                  lines: [
                    `Skills (${skills.length}): ${skills
                      .slice(0, 6)
                      .map((s) => s.skill_name)
                      .join(", ")}`,
                    `Track: ${experienceLevel === "fresher" ? "Fresher / Early Career" : "Experienced"}`,
                    `${experiences.length} experience record(s) · ${projects.length} project(s)`,
                  ],
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 flex flex-col justify-between gap-2"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="type-section-heading text-sm text-[#28252D]">
                        {card.title}
                      </span>
                      <button
                        type="button"
                        onClick={() => setStep(card.editStep)}
                        className="text-xs font-medium text-[#5F4A8B] hover:underline"
                      >
                        Edit
                      </button>
                    </div>
                    {card.lines.map((line, idx) => (
                      <p key={idx} className="type-body text-xs text-[#575163] leading-relaxed">
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {bundle?.completion && (
              <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="type-section-heading text-[#28252D]">
                    Live Profile Completeness
                  </span>
                  <span className="type-dashboard-number text-[#5F4A8B]">
                    {Math.round(bundle.completion.percentage)}%
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-[#E2E8F0] overflow-hidden">
                  <div
                    className="h-full bg-[#5F4A8B] transition-all"
                    style={{ width: `${Math.min(100, bundle.completion.percentage)}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {/* STEP 9: COMPLETE */}
        {step === 9 && (
          <div className="py-8 text-center max-w-xl mx-auto">
            <div className="w-14 h-14 rounded-2xl bg-[#E8DFF0] text-[#5F4A8B] mx-auto flex items-center justify-center mb-5">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h1 className="type-hero text-3xl text-[#28252D]">Your career profile is ready.</h1>
            <p className="type-body text-base text-[#575163] mt-3">
              Your Hirevix workspace is now personalized with your career information.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => router.push("/")}
                className="type-button h-11 px-7 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-sm inline-flex items-center gap-2 transition-colors"
              >
                <span>Go to Home Page</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => router.push("/profile")}
                className="type-button h-11 px-5 rounded-xl border border-[#CBD5E1] text-[#28252D] hover:border-[#5F4A8B] text-sm"
              >
                Manage Master Profile
              </button>
            </div>
          </div>
        )}

        {/* Footer Controls for Steps 1..8 */}
        {step >= 1 && step <= 8 && (
          <div className="mt-8 pt-6 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleBack}
              className="type-button h-10 px-4 rounded-xl border border-[#CBD5E1] text-[#575163] hover:text-[#28252D] text-sm inline-flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>

            <div className="flex items-center gap-3">
              {STEPS[step]?.optional && (
                <button
                  type="button"
                  onClick={handleSkipStep}
                  className="type-button h-10 px-4 rounded-xl text-[#64748B] hover:text-[#28252D] text-sm"
                >
                  Skip for now
                </button>
              )}
              <button
                type="button"
                onClick={handleNext}
                disabled={savingStatus === "saving"}
                className="type-button h-10 px-6 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-sm inline-flex items-center gap-2 disabled:opacity-60 transition-colors"
              >
                {savingStatus === "saving" ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : null}
                <span>{step === 8 ? "Complete Setup" : "Continue"}</span>
                {step < 8 && <ArrowRight className="w-4 h-4" />}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CareerOnboardingFlow;
