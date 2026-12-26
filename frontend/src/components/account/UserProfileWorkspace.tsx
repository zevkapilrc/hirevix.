"use client";

import React, { useEffect, useState, useCallback, useRef } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import {
  User,
  GraduationCap,
  Briefcase,
  Code2,
  FolderGit2,
  Award,
  Target,
  Sliders,
  BookOpen,
  FileText,
  Shield,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Plus,
  Trash2,
  Download,
  Upload,
  RefreshCw,
  ArrowLeft,
  ArrowRight,
  Check,
  X,
} from "lucide-react";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import { Checkbox } from "@/src/components/ui/Checkbox";
import { ProfileMergeReviewModal } from "@/src/components/profile/ProfileMergeReviewModal";
import {
  masterProfileClient,
  type MasterProfileBundle,
  type MasterEducationRecord,
  type MasterExperienceRecord,
  type MasterProjectRecord,
  type MasterCertificationRecord,
} from "@/src/lib/profile/masterProfileClient";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";

type SectionTab =
  | "overview"
  | "personal"
  | "education"
  | "skills"
  | "experience"
  | "projects"
  | "certifications"
  | "career"
  | "preferences"
  | "learning"
  | "resumes"
  | "privacy";

const NAV_TABS: Array<{ key: SectionTab; label: string; icon: any }> = [
  { key: "overview", label: "Overview", icon: CheckCircle2 },
  { key: "personal", label: "Personal Info", icon: User },
  { key: "education", label: "Education", icon: GraduationCap },
  { key: "skills", label: "Skills", icon: Code2 },
  { key: "experience", label: "Experience", icon: Briefcase },
  { key: "projects", label: "Projects", icon: FolderGit2 },
  { key: "certifications", label: "Certifications", icon: Award },
  { key: "career", label: "Career Goals", icon: Target },
  { key: "preferences", label: "Job Preferences", icon: Sliders },
  { key: "learning", label: "Learning & Readiness", icon: BookOpen },
  { key: "resumes", label: "Resume & Documents", icon: FileText },
  { key: "privacy", label: "Privacy & Export", icon: Shield },
];

export function UserProfileWorkspace() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user, loading: authLoading } = useFirebaseAuth();
  const { hydrateFromMasterProfile } = useCareerProfileStore();
  const mobileTabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const initialTab = (searchParams?.get("section") as SectionTab) || "overview";
  const [activeTab, setActiveTab] = useState<SectionTab>(
    NAV_TABS.some((t) => t.key === initialTab) ? initialTab : "overview"
  );

  const handleBackOrClose = useCallback(() => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push("/dashboard");
    }
  }, [router]);

  useEffect(() => {
    const el = mobileTabRefs.current[activeTab];
    if (!el) return;
    try {
      el.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    } catch {
      // ignore in non-DOM test envs
    }
  }, [activeTab]);
  const [bundle, setBundle] = useState<MasterProfileBundle | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [banner, setBanner] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Editable Personal Draft + Cancel Reset
  const [personalForm, setPersonalForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    country: "",
    city: "",
    headline: "",
    professional_summary: "",
    linkedin_url: "",
    github_url: "",
    portfolio_url: "",
    website_url: "",
    education_status: "",
    experience_level: "fresher",
  });

  // Preferences & Career Goals Draft
  const [prefsForm, setPrefsForm] = useState({
    primary_career_goal: "",
    career_readiness_level: "",
    career_level: "",
    preferred_roles: [] as string[],
    secondary_roles: [] as string[],
    preferred_industries: [] as string[],
    target_companies: [] as string[],
    preferred_locations: [] as string[],
    work_modes: [] as string[],
    employment_types: [] as string[],
    availability: "",
    relocation_preference: false,
    short_term_goal: "",
    long_term_goal: "",
    skills_to_develop: [] as string[],
    learning_interests: [] as string[],
    learning_formats: [] as string[],
    public_profile: false,
    share_with_recruiters: false,
    allow_ai_personalization: true,
  });

  // Inline entity creation forms
  const [newEdu, setNewEdu] = useState<Partial<MasterEducationRecord>>({
    institution: "",
    degree: "",
    specialization: "",
    start_year: "",
    graduation_year: "",
    academic_status: "Currently studying",
    grade: "",
  });
  const [newSkill, setNewSkill] = useState({
    skill_name: "",
    skill_category: "technical",
    proficiency_level: "intermediate",
  });
  const [newExp, setNewExp] = useState<Partial<MasterExperienceRecord>>({
    company_name: "",
    job_title: "",
    employment_type: "full_time",
    start_date: "",
    end_date: "",
    currently_working: false,
    responsibilities: "",
  });
  const [newProject, setNewProject] = useState<Partial<MasterProjectRecord> & { techText?: string }>({
    project_name: "",
    description: "",
    techText: "",
    project_url: "",
    repository_url: "",
    project_type: "personal",
  });
  const [newCert, setNewCert] = useState<Partial<MasterCertificationRecord>>({
    certification_name: "",
    issuing_organization: "",
    issue_date: "",
    credential_url: "",
  });

  // AI Suggestions state (never auto-saved without confirmation)
  const [aiLoading, setAiLoading] = useState(false);
  const [aiData, setAiData] = useState<{
    provider: string;
    suggested_skills?: Array<{ skill_name: string; skill_category: string; reason: string }>;
    suggested_projects?: Array<{ project_name: string; description: string; technologies: string[] }>;
    suggested_learning?: string[];
    incomplete_guidance?: string;
  } | null>(null);
  const [selectedAiSkills, setSelectedAiSkills] = useState<Record<string, boolean>>({});
  const [selectedAiLearning, setSelectedAiLearning] = useState<Record<string, boolean>>({});

  // Uploaded Resume parsing inside Profile Settings
  const [uploadingResume, setUploadingResume] = useState(false);
  const [uploadConsent, setUploadConsent] = useState(true);
  const [mergeModalOpen, setMergeModalOpen] = useState(false);
  const [pendingMergeData, setPendingMergeData] = useState<Record<string, any> | null>(null);
  const [deletingAllData, setDeletingAllData] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // Sync query param switches
  useEffect(() => {
    const sec = searchParams?.get("section") as SectionTab;
    if (sec && NAV_TABS.some((t) => t.key === sec)) {
      setActiveTab(sec);
    }
  }, [searchParams]);

  const populateForms = useCallback(
    (b: MasterProfileBundle) => {
      setBundle(b);
      hydrateFromMasterProfile(b);
      const p = b.personal;
      const pr = b.preferences;
      setPersonalForm({
        full_name: p.full_name || "",
        email: p.email || "",
        phone: p.phone || "",
        country: p.country || "",
        city: p.city || "",
        headline: p.headline || "",
        professional_summary: p.professional_summary || "",
        linkedin_url: p.linkedin_url || "",
        github_url: p.github_url || "",
        portfolio_url: p.portfolio_url || "",
        website_url: p.website_url || "",
        education_status: p.education_status || "",
        experience_level: p.experience_level || "fresher",
      });
      setPrefsForm({
        primary_career_goal: p.primary_career_goal || "",
        career_readiness_level: p.career_readiness_level || "",
        career_level: pr.career_level || "",
        preferred_roles: pr.preferred_roles || [],
        secondary_roles: pr.secondary_roles || [],
        preferred_industries: pr.preferred_industries || [],
        target_companies: pr.target_companies || [],
        preferred_locations: pr.preferred_locations || [],
        work_modes: pr.work_modes || [],
        employment_types: pr.employment_types || [],
        availability: pr.availability || "",
        relocation_preference: Boolean(pr.relocation_preference),
        short_term_goal: pr.short_term_goal || "",
        long_term_goal: pr.long_term_goal || "",
        skills_to_develop: pr.skills_to_develop || [],
        learning_interests: pr.learning_interests || [],
        learning_formats: pr.learning_formats || [],
        public_profile: Boolean(pr.privacy_settings?.public_profile),
        share_with_recruiters: Boolean(pr.privacy_settings?.share_with_recruiters),
        allow_ai_personalization: pr.privacy_settings?.allow_ai_personalization ?? true,
      });
    },
    [hydrateFromMasterProfile]
  );

  const loadMasterProfile = useCallback(async () => {
    setLoading(true);
    try {
      const token = await user?.getIdToken();
      const b = await masterProfileClient.getFullProfile(token);
      populateForms(b);
    } catch (err: any) {
      setBanner({
        type: "error",
        text: err?.message || "Unable to load profile data from server.",
      });
    } finally {
      setLoading(false);
    }
  }, [user, populateForms]);

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      setLoading(false);
      return;
    }
    void loadMasterProfile();
  }, [authLoading, user, loadMasterProfile]);

  const showToast = (type: "success" | "error", text: string) => {
    setBanner({ type, text });
    if (type === "success") {
      setTimeout(() => setBanner(null), 3500);
    }
  };

  const handleSavePersonal = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const updated = await masterProfileClient.updatePersonal({
        ...personalForm,
        expected_version: bundle?.personal.version,
      });
      populateForms(updated);
      showToast("success", "Personal information saved and synced across Hirevix.");
    } catch (err: any) {
      showToast("error", err?.message || "Failed to save personal details.");
    } finally {
      setSaving(false);
    }
  };

  const handleSavePreferences = async () => {
    setSaving(true);
    try {
      const updated = await masterProfileClient.updatePreferences({
        primary_career_goal: prefsForm.primary_career_goal,
        career_readiness_level: prefsForm.career_readiness_level,
        career_level: prefsForm.career_level,
        preferred_roles: prefsForm.preferred_roles,
        secondary_roles: prefsForm.secondary_roles,
        preferred_industries: prefsForm.preferred_industries,
        target_companies: prefsForm.target_companies,
        preferred_locations: prefsForm.preferred_locations,
        work_modes: prefsForm.work_modes,
        employment_types: prefsForm.employment_types,
        availability: prefsForm.availability,
        relocation_preference: prefsForm.relocation_preference,
        short_term_goal: prefsForm.short_term_goal,
        long_term_goal: prefsForm.long_term_goal,
        skills_to_develop: prefsForm.skills_to_develop,
        learning_interests: prefsForm.learning_interests,
        learning_formats: prefsForm.learning_formats,
        privacy_settings: {
          public_profile: prefsForm.public_profile,
          share_with_recruiters: prefsForm.share_with_recruiters,
          allow_ai_personalization: prefsForm.allow_ai_personalization,
        },
      });
      populateForms(updated);
      showToast("success", "Preferences updated in your centralized Master Profile.");
    } catch (err: any) {
      showToast("error", err?.message || "Failed to save preferences.");
    } finally {
      setSaving(false);
    }
  };

  const handleFetchAiSuggestions = async () => {
    setAiLoading(true);
    try {
      const res = await masterProfileClient.generateAiSuggestions();
      setAiData({ provider: res.provider, ...res.suggestions });
      const sk: Record<string, boolean> = {};
      (res.suggestions.suggested_skills || []).forEach((s) => {
        sk[s.skill_name] = false;
      });
      setSelectedAiSkills(sk);
      const lr: Record<string, boolean> = {};
      (res.suggestions.suggested_learning || []).forEach((t) => {
        lr[t] = false;
      });
      setSelectedAiLearning(lr);
    } catch (err: any) {
      showToast("error", err?.message || "AI suggestion service unavailable right now.");
    } finally {
      setAiLoading(false);
    }
  };

  const handleConfirmAiSuggestions = async () => {
    if (!aiData) return;
    const chosenSkills = (aiData.suggested_skills || [])
      .filter((s) => selectedAiSkills[s.skill_name])
      .map((s) => ({ skill_name: s.skill_name, skill_category: s.skill_category }));
    const chosenLearning = (aiData.suggested_learning || []).filter(
      (t) => selectedAiLearning[t]
    );
    if (!chosenSkills.length && !chosenLearning.length) {
      showToast("error", "Select at least one suggestion to confirm.");
      return;
    }
    setSaving(true);
    try {
      const updated = await masterProfileClient.confirmAiSuggestions({
        skills: chosenSkills,
        learning_interests: chosenLearning,
      });
      populateForms(updated);
      setAiData(null);
      showToast("success", "Confirmed suggestions added to your Master Profile.");
    } catch (err: any) {
      showToast("error", err?.message || "Could not confirm suggestions.");
    } finally {
      setSaving(false);
    }
  };

  const handleResumeUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!uploadConsent) {
      showToast("error", "Please confirm upload consent before parsing your resume.");
      return;
    }
    setUploadingResume(true);
    try {
      const parsed = await masterProfileClient.parseOnboardingResume(file, undefined, uploadConsent);
      await masterProfileClient.updatePreferences({
        uploaded_resume_id: parsed.uploaded_resume_id,
      });
      setPendingMergeData({
        full_name: parsed.preview.full_name,
        email: parsed.preview.email,
        phone: parsed.preview.phone,
        professional_summary: parsed.preview.summary_snippet,
        skills: parsed.preview.skills,
      });
      setMergeModalOpen(true);
      await loadMasterProfile();
      showToast(
        "success",
        `Uploaded "${parsed.filename}". Review extracted fields before merging into your Career Profile.`
      );
    } catch (err: any) {
      showToast("error", err?.message || "Failed to upload resume.");
    } finally {
      setUploadingResume(false);
    }
  };

  const handleDeleteAllData = async () => {
    setDeletingAllData(true);
    try {
      const res = await masterProfileClient.deleteAllData();
      if (typeof window !== "undefined") {
        localStorage.removeItem("hirevix_analyzed_resume_data");
        localStorage.removeItem("hirevix_active_analysis_id");
      }
      setShowDeleteConfirm(false);
      await loadMasterProfile();
      showToast(
        "success",
        `Deleted your profile data, ${res.deleted_resumes} resume record(s), and ${res.deleted_files} uploaded file(s).`
      );
    } catch (err: any) {
      showToast("error", err?.message || "Failed to delete profile data.");
    } finally {
      setDeletingAllData(false);
    }
  };

  const handleDownloadExport = () => {
    if (!bundle) return;
    const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `hirevix-master-profile-${bundle.personal.user_id}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (loading || authLoading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3">
        <Loader2 className="w-7 h-7 animate-spin text-[#5F4A8B]" />
        <p className="type-body text-sm text-[#575163]">Loading Master Profile…</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-2xl mx-auto py-8 sm:py-14 px-2 sm:px-4 space-y-5" data-testid="master-profile-unauth">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleBackOrClose}
            data-testid="profile-back-btn"
            className="type-button h-9 px-3.5 rounded-xl border border-[#E6E1EC] bg-white text-xs text-[#28252D] inline-flex items-center gap-1.5 hover:border-[#5F4A8B] hover:text-[#5F4A8B] shadow-2xs transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back</span>
          </button>
          <button
            type="button"
            onClick={handleBackOrClose}
            data-testid="profile-close-btn"
            aria-label="Close profile"
            title="Close profile"
            className="w-9 h-9 rounded-xl border border-[#E6E1EC] bg-white text-[#575163] hover:text-[#28252D] hover:border-[#5F4A8B] inline-flex items-center justify-center shadow-2xs transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="rounded-[24px] border border-[#E6E1EC] bg-white p-6 sm:p-10 shadow-[0_16px_44px_-18px_rgba(95,74,139,0.18)] text-center space-y-5">
          <div className="w-12 h-12 rounded-2xl bg-[#F3EEF8] border border-[#D9CEE6] text-[#5F4A8B] flex items-center justify-center mx-auto">
            <User className="w-6 h-6" />
          </div>
          <div className="space-y-2">
            <span className="type-tech-label text-[10.5px] uppercase tracking-[0.1em] text-[#49376F] bg-[#FEF8D4] border border-[#EDE3AE] px-3 py-1 rounded-full inline-block">
              Private Career Profile
            </span>
            <h1 className="type-page-heading text-2xl sm:text-3xl text-[#28252D]">
              Sign in to manage your Master Profile
            </h1>
            <p className="type-body text-xs sm:text-sm text-[#575163] max-w-md mx-auto">
              Your centralized career profile stores education, verified skills, work history, and preferences once across every Hirevix workspace.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-left pt-1">
            {[
              { title: "Single Source of Truth", sub: "Syncs Resume, Career & Jobs" },
              { title: "Zero Fabrication", sub: "Only verified user-confirmed records" },
              { title: "Private & Exportable", sub: "Full JSON export & recruiter opt-in" },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl bg-[#FAF8F5] border border-[#E6E1EC] p-3"
              >
                <div className="text-xs font-semibold text-[#28252D]">{item.title}</div>
                <div className="text-[11px] text-[#716A6D] mt-0.5">{item.sub}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-2">
            <Link
              href="/login?redirect=/profile"
              className="type-button w-full sm:w-auto inline-flex items-center justify-center gap-2 h-10 px-6 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-sm no-underline shadow-[0_8px_20px_-6px_rgba(95,74,139,0.45)] transition-colors"
            >
              <span>Sign In to Profile</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/register?redirect=/profile"
              className="type-button w-full sm:w-auto inline-flex items-center justify-center h-10 px-6 rounded-xl border border-[#E6E1EC] bg-[#FAF8F5] hover:border-[#5F4A8B] text-[#28252D] text-sm no-underline transition-colors"
            >
              Create Account
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const completion = bundle?.completion;
  const tabCounts: Partial<Record<SectionTab, number>> = {
    education: bundle?.education?.length || 0,
    skills: bundle?.skills?.length || 0,
    experience: bundle?.experience?.length || 0,
    projects: bundle?.projects?.length || 0,
    certifications: bundle?.certifications?.length || 0,
  };
  const displayName =
    personalForm.full_name?.trim() ||
    user?.displayName?.trim() ||
    user?.email?.split("@")[0] ||
    "Hirevix Candidate";
  const initials = displayName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || "")
    .join("") || "HC";
  const completionPct = Math.round(completion?.percentage || 0);

  return (
    <div className="max-w-7xl mx-auto px-0 sm:px-2 lg:px-4 pb-8 space-y-4 sm:space-y-5" data-testid="master-profile-workspace">
      {/* Mobile & Tablet Fixed Horizontal Label Bar (replaces stacked vertical sidebar on < lg) */}
      <div className="lg:hidden" data-testid="profile-mobile-label-bar-wrapper">
        <nav
          data-testid="profile-mobile-label-bar"
          aria-label="Profile sections"
          className="fixed top-[60px] left-0 right-0 z-30 h-[52px] bg-[#F7F5F2]/95 backdrop-blur-md border-b border-[#E6E1EC] shadow-[0_6px_18px_-8px_rgba(95,74,139,0.14)]"
        >
          <div
            role="tablist"
            aria-label="Profile navigation tabs"
            className="max-w-7xl mx-auto h-full px-3 sm:px-6 flex items-center gap-1.5 overflow-x-auto no-scrollbar snap-x snap-mandatory"
          >
            {NAV_TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.key;
              const count = tabCounts[tab.key];
              return (
                <button
                  key={tab.key}
                  ref={(el) => {
                    mobileTabRefs.current[tab.key] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-testid={`profile-mobile-tab-${tab.key}`}
                  onClick={() => setActiveTab(tab.key)}
                  className={`snap-center inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 border transition-all cursor-pointer ${
                    active
                      ? "bg-[#5F4A8B] border-[#5F4A8B] text-white shadow-[0_4px_12px_-4px_rgba(95,74,139,0.45)]"
                      : "bg-white border-[#E6E1EC] text-[#575163] hover:text-[#28252D] hover:border-[#CBBCE2]"
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 shrink-0 ${active ? "text-[#FEF8D4]" : "text-[#5F4A8B]"}`} />
                  <span>{tab.label}</span>
                  {count !== undefined && count > 0 && (
                    <span
                      className={`px-1.5 py-0.5 rounded-full font-mono text-[10px] leading-none tabular-nums ${
                        active ? "bg-[#FEF8D4] text-[#49376F]" : "bg-[#F3EEF8] text-[#5F4A8B]"
                      }`}
                    >
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </nav>
        <div className="h-[52px] w-full shrink-0" aria-hidden="true" />
      </div>

      {/* Executive Profile Header Card */}
      <section className="rounded-[22px] border border-[#E6E1EC] bg-white p-4 sm:p-6 shadow-[0_10px_32px_-16px_rgba(95,74,139,0.14)] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[#F1ECEE] pb-3.5">
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={handleBackOrClose}
              data-testid="profile-back-btn"
              className="type-button h-8 px-3 rounded-xl border border-[#E6E1EC] bg-[#FAF8F5] text-xs text-[#28252D] inline-flex items-center gap-1.5 hover:border-[#5F4A8B] hover:text-[#5F4A8B] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
            <span className="type-tech-label text-[10.5px] uppercase tracking-wider text-[#49376F] bg-[#FEF8D4] border border-[#EDE3AE] px-2.5 py-0.5 rounded-full">
              Master Career Profile
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0 flex-wrap">
            {bundle?.onboarding.onboarding_status !== "completed" && (
              <Link
                href="/onboarding"
                className="type-button h-8 px-3 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs inline-flex items-center gap-1.5 no-underline transition-colors"
              >
                <span className="hidden sm:inline">Resume Onboarding</span>
                <span className="sm:hidden">Onboarding</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
            <button
              type="button"
              onClick={() => void loadMasterProfile()}
              className="type-button h-8 px-3 rounded-xl border border-[#E6E1EC] bg-white text-xs text-[#575163] inline-flex items-center gap-1.5 hover:border-[#5F4A8B] hover:text-[#28252D] cursor-pointer transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sync</span>
            </button>
            <button
              type="button"
              onClick={handleBackOrClose}
              data-testid="profile-close-btn"
              aria-label="Close profile"
              title="Close profile"
              className="w-8 h-8 rounded-xl border border-[#E6E1EC] bg-white text-[#575163] hover:text-[#28252D] hover:border-[#5F4A8B] inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            {user.photoURL ? (
              <img
                src={user.photoURL}
                alt={displayName}
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl object-cover ring-2 ring-[#E8DFF0] shrink-0"
              />
            ) : (
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#241A38] border border-[#49376F] text-[#FEF8D4] font-semibold text-base sm:text-lg flex items-center justify-center shrink-0">
                {initials}
              </div>
            )}
            <div className="min-w-0">
              <h1 className="type-page-heading text-xl sm:text-2xl text-[#28252D] truncate">
                {displayName}
              </h1>
              <p className="type-body text-xs sm:text-sm text-[#575163] truncate mt-0.5">
                {personalForm.headline?.trim() ||
                  prefsForm.primary_career_goal?.trim() ||
                  personalForm.email ||
                  user.email}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <div className="rounded-xl bg-[#FAF8F5] border border-[#E6E1EC] px-3 py-2 min-w-[130px]">
              <div className="flex items-center justify-between gap-3 text-[10px] type-tech-label uppercase text-[#716A6D]">
                <span>Completion</span>
                <span className="type-dashboard-number text-[#5F4A8B]">{completionPct}%</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-[#E6E1EC] overflow-hidden mt-1.5">
                <div
                  className="h-full bg-[#5F4A8B] transition-all"
                  style={{ width: `${Math.min(100, completionPct)}%` }}
                />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: "Skills", value: tabCounts.skills || 0 },
                { label: "Roles", value: tabCounts.experience || 0 },
                { label: "Projects", value: tabCounts.projects || 0 },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl bg-[#FAF8F5] border border-[#E6E1EC] px-2.5 py-1.5 text-center"
                >
                  <div className="type-dashboard-number text-sm text-[#28252D] tabular-nums">
                    {stat.value}
                  </div>
                  <div className="text-[10px] text-[#716A6D]">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {banner && (
        <div
          className={`rounded-xl border px-4 py-3 text-xs sm:text-sm flex items-center gap-2 ${
            banner.type === "success"
              ? "border-[#D9CEE6] bg-[#F3EEF8] text-[#49376F]"
              : "border-[#B74747]/30 bg-[#FEF2F2] text-[#991B1B]"
          }`}
        >
          {banner.type === "success" ? (
            <CheckCircle2 className="w-4 h-4 shrink-0 text-[#5F4A8B]" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0" />
          )}
          <span>{banner.text}</span>
        </div>
      )}

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
        {/* Desktop Left Navigation Rail (hidden on mobile & tablet in favor of fixed label bar) */}
        <aside className="hidden lg:block lg:col-span-3 rounded-[20px] border border-[#E6E1EC] bg-white p-2.5 space-y-1 sticky top-[84px] shadow-[0_6px_22px_-14px_rgba(95,74,139,0.14)]">
          {NAV_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.key;
            const count = tabCounts[tab.key];
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-left text-xs transition-colors cursor-pointer ${
                  active
                    ? "bg-[#5F4A8B] text-white font-semibold shadow-[0_4px_12px_-4px_rgba(95,74,139,0.4)]"
                    : "text-[#575163] hover:bg-[#FAF8F5] hover:text-[#28252D]"
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <Icon className={`w-4 h-4 shrink-0 ${active ? "text-[#FEF8D4]" : "text-[#5F4A8B]"}`} />
                  <span className="truncate">{tab.label}</span>
                </span>
                {count !== undefined && count > 0 && (
                  <span
                    className={`px-1.5 py-0.5 rounded-full font-mono text-[10px] leading-none tabular-nums ${
                      active ? "bg-[#FEF8D4] text-[#49376F]" : "bg-[#F3EEF8] text-[#5F4A8B]"
                    }`}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </aside>

        {/* Right Content Area */}
        <main className="lg:col-span-9 rounded-[22px] border border-[#E6E1EC] bg-white p-4 sm:p-6 lg:p-8 shadow-[0_8px_28px_-16px_rgba(95,74,139,0.12)] space-y-6 min-w-0">
          {/* TAB 1: OVERVIEW */}
          {activeTab === "overview" && completion && (
            <div className="space-y-6">
              <div className="rounded-2xl border border-[#E6E1EC] bg-[#FAF8F5] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="type-tech-label text-[11px] uppercase tracking-wider text-[#5F4A8B]">
                    Profile Completion Engine
                  </div>
                  <div className="type-dashboard-number text-3xl text-[#28252D] mt-1">
                    {Math.round(completion.percentage)}% Complete
                  </div>
                  <p className="type-body text-xs text-[#575163] mt-1">
                    {completion.completed_count} of {completion.total_sections} weighted sections completed.
                  </p>
                </div>
                <div className="w-full sm:w-64 h-2.5 rounded-full bg-[#E6E1EC] overflow-hidden">
                  <div
                    className="h-full bg-[#5F4A8B] transition-all"
                    style={{ width: `${Math.min(100, completion.percentage)}%` }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {completion.sections.map((sec) => (
                  <div
                    key={sec.key}
                    className="rounded-xl border border-[#E6E1EC] bg-[#FAF8F5]/60 hover:border-[#D9CEE6] p-4 flex items-center justify-between gap-3 transition-colors"
                  >
                    <div>
                      <div className="type-section-heading text-sm text-[#28252D]">
                        {sec.label}
                      </div>
                      <div className="text-xs text-[#716A6D] mt-0.5">
                        {sec.completed
                          ? `Completed (${sec.score}/${sec.weight}%)`
                          : `Missing: ${sec.missing_fields.join(", ")}`}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const mapped = sec.key === "career_goals" ? "career" : sec.key === "readiness" ? "learning" : sec.key;
                        if (NAV_TABS.some((t) => t.key === mapped)) {
                          setActiveTab(mapped as SectionTab);
                        }
                      }}
                      className="text-xs font-semibold text-[#5F4A8B] hover:underline shrink-0 cursor-pointer"
                    >
                      {sec.completed ? "Edit" : "Complete →"}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: PERSONAL INFORMATION */}
          {activeTab === "personal" && (
            <form onSubmit={handleSavePersonal} className="space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="type-section-heading text-xl text-[#28252D]">Personal Information</h2>
                <span className="type-tech-label text-[11px] text-[#64748B]">
                  v{bundle?.personal.version || 1}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { key: "full_name", label: "Full Name", type: "text" },
                  { key: "email", label: "Email Address", type: "email" },
                  { key: "phone", label: "Phone", type: "tel" },
                  { key: "country", label: "Country", type: "text" },
                  { key: "city", label: "City", type: "text" },
                  { key: "headline", label: "Professional Headline", type: "text" },
                  { key: "linkedin_url", label: "LinkedIn URL", type: "url" },
                  { key: "github_url", label: "GitHub URL", type: "url" },
                  { key: "portfolio_url", label: "Portfolio URL", type: "url" },
                  { key: "website_url", label: "Personal Website", type: "url" },
                ].map((f) => (
                  <div key={f.key}>
                    <label className="block text-xs font-medium text-[#575163] mb-1">
                      {f.label}
                    </label>
                    <input
                      type={f.type}
                      value={(personalForm as any)[f.key] || ""}
                      onChange={(e) =>
                        setPersonalForm((prev) => ({ ...prev, [f.key]: e.target.value }))
                      }
                      className="w-full h-9 rounded-xl border border-[#E6E1EC] bg-[#FAF8F5] px-3 text-sm text-[#28252D] focus:bg-white focus:border-[#5F4A8B] focus:outline-none"
                    />
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#575163] mb-1">
                    Experience Track
                  </label>
                  <select
                    value={personalForm.experience_level}
                    onChange={(e) =>
                      setPersonalForm((prev) => ({ ...prev, experience_level: e.target.value }))
                    }
                    className="w-full h-9 rounded-xl border border-[#E6E1EC] bg-[#FAF8F5] px-3 text-sm text-[#28252D] focus:bg-white focus:border-[#5F4A8B] focus:outline-none"
                  >
                    <option value="fresher">Fresher / Student</option>
                    <option value="experienced">Experienced Professional</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#575163] mb-1">
                    Education Status
                  </label>
                  <input
                    type="text"
                    value={personalForm.education_status}
                    onChange={(e) =>
                      setPersonalForm((prev) => ({ ...prev, education_status: e.target.value }))
                    }
                    className="w-full h-9 rounded-xl border border-[#E6E1EC] bg-[#FAF8F5] px-3 text-sm text-[#28252D] focus:bg-white focus:border-[#5F4A8B] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#575163] mb-1">
                  Professional Summary
                </label>
                <textarea
                  rows={3}
                  value={personalForm.professional_summary}
                  onChange={(e) =>
                    setPersonalForm((prev) => ({ ...prev, professional_summary: e.target.value }))
                  }
                  className="w-full rounded-xl border border-[#E6E1EC] bg-[#FAF8F5] p-3 text-sm text-[#28252D] focus:bg-white focus:border-[#5F4A8B] focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => bundle && populateForms(bundle)}
                  className="type-button h-9 px-4 rounded-xl border border-[#E6E1EC] bg-white hover:border-[#5F4A8B] text-xs text-[#575163] cursor-pointer"
                >
                  Cancel Changes
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="type-button h-9 px-5 rounded-xl bg-[#5F4A8B] text-white text-xs inline-flex items-center gap-1.5"
                >
                  {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Check className="w-3.5 h-3.5" />}
                  Save Changes
                </button>
              </div>
            </form>
          )}

          {/* TAB 3: EDUCATION */}
          {activeTab === "education" && (
            <div className="space-y-5">
              <h2 className="type-section-heading text-xl text-[#28252D]">Education Records</h2>
              <div className="space-y-3">
                {(bundle?.education || []).map((ed) => (
                  <div
                    key={ed.id}
                    className="rounded-xl border border-[#E6E1EC] bg-[#FAF8F5] p-4 flex items-start justify-between gap-4"
                  >
                    <div>
                      <div className="text-sm font-semibold text-[#28252D]">
                        {ed.degree} {ed.specialization ? `· ${ed.specialization}` : ""}
                      </div>
                      <div className="text-xs text-[#575163]">
                        {ed.institution} {ed.graduation_year ? `(${ed.graduation_year})` : ""}
                        {ed.grade ? ` · Grade: ${ed.grade}` : ""}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        const updated = await masterProfileClient.deleteEducation(ed.id);
                        populateForms(updated);
                      }}
                      className="text-xs text-[#B74747] inline-flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Delete
                    </button>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-[#E6E1EC] bg-white p-4 space-y-3">
                <div className="type-section-heading text-sm text-[#28252D]">Add Education</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Institution"
                    value={newEdu.institution || ""}
                    onChange={(e) => setNewEdu({ ...newEdu, institution: e.target.value })}
                    className="h-9 rounded-xl border border-[#E6E1EC] bg-[#FAF8F5] px-3 text-sm text-[#28252D] focus:bg-white focus:border-[#5F4A8B] focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Degree / Qualification"
                    value={newEdu.degree || ""}
                    onChange={(e) => setNewEdu({ ...newEdu, degree: e.target.value })}
                    className="h-9 rounded-xl border border-[#E6E1EC] bg-[#FAF8F5] px-3 text-sm text-[#28252D] focus:bg-white focus:border-[#5F4A8B] focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Specialization"
                    value={newEdu.specialization || ""}
                    onChange={(e) => setNewEdu({ ...newEdu, specialization: e.target.value })}
                    className="h-9 rounded-xl border border-[#E6E1EC] bg-[#FAF8F5] px-3 text-sm text-[#28252D] focus:bg-white focus:border-[#5F4A8B] focus:outline-none"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="Graduation Year"
                      value={newEdu.graduation_year || ""}
                      onChange={(e) => setNewEdu({ ...newEdu, graduation_year: e.target.value })}
                      className="h-9 rounded-xl border border-[#E6E1EC] bg-[#FAF8F5] px-3 text-sm text-[#28252D] focus:bg-white focus:border-[#5F4A8B] focus:outline-none"
                    />
                    <input
                      type="text"
                      placeholder="CGPA / Grade"
                      value={newEdu.grade || ""}
                      onChange={(e) => setNewEdu({ ...newEdu, grade: e.target.value })}
                      className="h-9 rounded-xl border border-[#E6E1EC] bg-[#FAF8F5] px-3 text-sm text-[#28252D] focus:bg-white focus:border-[#5F4A8B] focus:outline-none"
                    />
                  </div>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      const updated = await masterProfileClient.upsertEducation(newEdu);
                      populateForms(updated);
                      setNewEdu({
                        institution: "",
                        degree: "",
                        specialization: "",
                        start_year: "",
                        graduation_year: "",
                        academic_status: "Currently studying",
                        grade: "",
                      });
                      showToast("success", "Education added.");
                    } catch (err: any) {
                      showToast("error", err?.message || "Institution and degree are required.");
                    }
                  }}
                  className="type-button h-9 px-4 rounded-lg bg-[#5F4A8B] text-white text-xs inline-flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Record
                </button>
              </div>
            </div>
          )}

          {/* TAB 4: SKILLS + AI SUGGESTIONS WITH CONFIRMATION */}
          {activeTab === "skills" && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="type-section-heading text-xl text-[#28252D]">Skills & Expertise</h2>
                <button
                  type="button"
                  onClick={handleFetchAiSuggestions}
                  disabled={aiLoading}
                  className="type-button h-9 px-4 rounded-xl border border-[#5F4A8B] text-[#5F4A8B] hover:bg-[#5F4A8B] hover:text-white text-xs inline-flex items-center gap-1.5 transition-colors"
                >
                  {aiLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                  AI Suggest Skills & Projects
                </button>
              </div>

              {aiData && (
                <div className="rounded-xl border border-[#D9CEE6] bg-[#F3EEF8] p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="type-tech-label text-[11px] uppercase px-2 py-0.5 rounded bg-white text-[#5F4A8B]">
                      ai_suggested · Requires Confirmation ({aiData.provider})
                    </span>
                    <button
                      type="button"
                      onClick={() => setAiData(null)}
                      className="text-xs text-[#64748B]"
                    >
                      Dismiss
                    </button>
                  </div>
                  {aiData.incomplete_guidance && (
                    <p className="type-body text-xs text-[#575163]">{aiData.incomplete_guidance}</p>
                  )}
                  <div className="space-y-1.5">
                    {(aiData.suggested_skills || []).map((sk) => (
                      <div
                        key={sk.skill_name}
                        className="flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-xs"
                      >
                        <Checkbox
                          checked={Boolean(selectedAiSkills[sk.skill_name])}
                          onChange={(e) =>
                            setSelectedAiSkills((prev) => ({
                              ...prev,
                              [sk.skill_name]: e.target.checked,
                            }))
                          }
                          label={
                            <span className="text-xs font-normal text-[#64748B]">
                              <strong className="font-semibold text-[#28252D]">{sk.skill_name}</strong>{" "}
                              — {sk.reason}
                            </span>
                          }
                        />
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={handleConfirmAiSuggestions}
                      className="type-button h-8 px-4 rounded-lg bg-[#5F4A8B] text-white text-xs"
                    >
                      Confirm & Add Selected Suggestions
                    </button>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                <input
                  type="text"
                  placeholder="Skill name (e.g., PostgreSQL)"
                  value={newSkill.skill_name}
                  onChange={(e) => setNewSkill({ ...newSkill, skill_name: e.target.value })}
                  className="sm:col-span-5 h-9 rounded-xl border border-[#E6E1EC] bg-[#FAF8F5] px-3 text-sm text-[#28252D] focus:bg-white focus:border-[#5F4A8B] focus:outline-none"
                />
                <select
                  value={newSkill.skill_category}
                  onChange={(e) => setNewSkill({ ...newSkill, skill_category: e.target.value })}
                  className="sm:col-span-3 h-9 rounded-xl border border-[#E6E1EC] bg-[#FAF8F5] px-2 text-xs text-[#28252D] focus:bg-white focus:border-[#5F4A8B] focus:outline-none"
                >
                  <option value="technical">Technical</option>
                  <option value="programming_languages">Programming Languages</option>
                  <option value="frameworks">Frameworks</option>
                  <option value="databases">Databases</option>
                  <option value="cloud">Cloud</option>
                  <option value="ai_ml">AI / ML</option>
                  <option value="soft">Soft / Professional</option>
                </select>
                <select
                  value={newSkill.proficiency_level}
                  onChange={(e) => setNewSkill({ ...newSkill, proficiency_level: e.target.value })}
                  className="sm:col-span-2 h-9 rounded-xl border border-[#E6E1EC] bg-[#FAF8F5] px-2 text-xs text-[#28252D] focus:bg-white focus:border-[#5F4A8B] focus:outline-none"
                >
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                  <option value="expert">Expert</option>
                </select>
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      const updated = await masterProfileClient.upsertSkill(newSkill);
                      populateForms(updated);
                      setNewSkill({ ...newSkill, skill_name: "" });
                      showToast("success", "Skill saved.");
                    } catch (err: any) {
                      showToast("error", err?.message || "Enter a skill name.");
                    }
                  }}
                  className="sm:col-span-2 type-button h-9 rounded-lg bg-[#5F4A8B] text-white text-xs"
                >
                  Add
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {(bundle?.skills || []).map((sk) => (
                  <div
                    key={sk.id}
                    className="flex items-center justify-between rounded-xl border border-[#E6E1EC] bg-[#FAF8F5]/70 px-3 py-2"
                  >
                    <div>
                      <div className="text-sm font-medium text-[#28252D]">{sk.skill_name}</div>
                      <div className="type-tech-label text-[10px] text-[#64748B]">
                        {sk.skill_category} · {sk.proficiency_level}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        const updated = await masterProfileClient.deleteSkill(sk.id);
                        populateForms(updated);
                      }}
                      className="text-xs text-[#B74747]"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: EXPERIENCE */}
          {activeTab === "experience" && (
            <div className="space-y-5">
              <h2 className="type-section-heading text-xl text-[#28252D]">
                Work Experience & Internships
              </h2>
              <div className="space-y-3">
                {(bundle?.experience || []).map((ex) => (
                  <div
                    key={ex.id}
                    className="rounded-xl border border-[#E6E1EC] bg-[#FAF8F5] p-4 flex items-start justify-between gap-4"
                  >
                    <div>
                      <div className="text-sm font-semibold text-[#28252D]">
                        {ex.job_title} · {ex.company_name}
                      </div>
                      <div className="text-xs text-[#575163]">
                        {ex.employment_type} · {ex.start_date || ""} —{" "}
                        {ex.currently_working ? "Present" : ex.end_date || ""}
                      </div>
                      {ex.responsibilities && (
                        <p className="type-body text-xs text-[#575163] mt-1">{ex.responsibilities}</p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        const updated = await masterProfileClient.deleteExperience(ex.id);
                        populateForms(updated);
                      }}
                      className="text-xs text-[#B74747]"
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-[#E6E1EC] bg-white p-4 space-y-3">
                <div className="type-section-heading text-sm text-[#28252D]">Add Role / Internship</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Company / Organization"
                    value={newExp.company_name || ""}
                    onChange={(e) => setNewExp({ ...newExp, company_name: e.target.value })}
                    className="h-9 rounded-xl border border-[#E6E1EC] bg-[#FAF8F5] px-3 text-sm text-[#28252D] focus:bg-white focus:border-[#5F4A8B] focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Job Title"
                    value={newExp.job_title || ""}
                    onChange={(e) => setNewExp({ ...newExp, job_title: e.target.value })}
                    className="h-9 rounded-xl border border-[#E6E1EC] bg-[#FAF8F5] px-3 text-sm text-[#28252D] focus:bg-white focus:border-[#5F4A8B] focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Start Date (e.g., Jan 2024)"
                    value={newExp.start_date || ""}
                    onChange={(e) => setNewExp({ ...newExp, start_date: e.target.value })}
                    className="h-9 rounded-xl border border-[#E6E1EC] bg-[#FAF8F5] px-3 text-sm text-[#28252D] focus:bg-white focus:border-[#5F4A8B] focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="End Date (or Present)"
                    value={newExp.end_date || ""}
                    onChange={(e) => setNewExp({ ...newExp, end_date: e.target.value })}
                    className="h-9 rounded-xl border border-[#E6E1EC] bg-[#FAF8F5] px-3 text-sm text-[#28252D] focus:bg-white focus:border-[#5F4A8B] focus:outline-none"
                  />
                </div>
                <textarea
                  rows={2}
                  placeholder="Key responsibilities and achievements…"
                  value={newExp.responsibilities || ""}
                  onChange={(e) => setNewExp({ ...newExp, responsibilities: e.target.value })}
                  className="w-full rounded-xl border border-[#E6E1EC] bg-[#FAF8F5] p-2.5 text-sm text-[#28252D] focus:bg-white focus:border-[#5F4A8B] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      const updated = await masterProfileClient.upsertExperience(newExp);
                      populateForms(updated);
                      setNewExp({
                        company_name: "",
                        job_title: "",
                        employment_type: "full_time",
                        start_date: "",
                        end_date: "",
                        currently_working: false,
                        responsibilities: "",
                      });
                      showToast("success", "Experience record saved.");
                    } catch (err: any) {
                      showToast("error", err?.message || "Company name and job title required.");
                    }
                  }}
                  className="type-button h-9 px-4 rounded-lg bg-[#5F4A8B] text-white text-xs"
                >
                  Add Experience
                </button>
              </div>
            </div>
          )}

          {/* TAB 6: PROJECTS */}
          {activeTab === "projects" && (
            <div className="space-y-5">
              <h2 className="type-section-heading text-xl text-[#28252D]">Projects</h2>
              <div className="space-y-3">
                {(bundle?.projects || []).map((pr) => (
                  <div
                    key={pr.id}
                    className="rounded-xl border border-[#E6E1EC] bg-[#FAF8F5] p-4 flex items-start justify-between gap-4"
                  >
                    <div>
                      <div className="text-sm font-semibold text-[#28252D]">{pr.project_name}</div>
                      {pr.description && (
                        <p className="type-body text-xs text-[#575163] mt-1">{pr.description}</p>
                      )}
                      {pr.technologies?.length > 0 && (
                        <div className="text-[11px] text-[#64748B] mt-1">
                          Stack: {pr.technologies.join(", ")}
                        </div>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        const updated = await masterProfileClient.deleteProject(pr.id);
                        populateForms(updated);
                      }}
                      className="text-xs text-[#B74747]"
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
              <div className="rounded-xl border border-[#E6E1EC] bg-white p-4 space-y-3">
                <div className="type-section-heading text-sm text-[#28252D]">Add Project</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Project Name"
                    value={newProject.project_name || ""}
                    onChange={(e) => setNewProject({ ...newProject, project_name: e.target.value })}
                    className="h-9 rounded-xl border border-[#E6E1EC] bg-[#FAF8F5] px-3 text-sm text-[#28252D] focus:bg-white focus:border-[#5F4A8B] focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Technologies (comma-separated)"
                    value={newProject.techText || ""}
                    onChange={(e) => setNewProject({ ...newProject, techText: e.target.value })}
                    className="h-9 rounded-xl border border-[#E6E1EC] bg-[#FAF8F5] px-3 text-sm text-[#28252D] focus:bg-white focus:border-[#5F4A8B] focus:outline-none"
                  />
                </div>
                <textarea
                  rows={2}
                  placeholder="Project summary…"
                  value={newProject.description || ""}
                  onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                  className="w-full rounded-xl border border-[#E6E1EC] bg-[#FAF8F5] p-2.5 text-sm text-[#28252D] focus:bg-white focus:border-[#5F4A8B] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      const updated = await masterProfileClient.upsertProject({
                        project_name: newProject.project_name,
                        description: newProject.description,
                        technologies: (newProject.techText || "")
                          .split(",")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      });
                      populateForms(updated);
                      setNewProject({ project_name: "", description: "", techText: "" });
                      showToast("success", "Project saved.");
                    } catch (err: any) {
                      showToast("error", err?.message || "Project name is required.");
                    }
                  }}
                  className="type-button h-9 px-4 rounded-lg bg-[#5F4A8B] text-white text-xs"
                >
                  Add Project
                </button>
              </div>
            </div>
          )}

          {/* TAB 7: CERTIFICATIONS */}
          {activeTab === "certifications" && (
            <div className="space-y-5">
              <h2 className="type-section-heading text-xl text-[#28252D]">Certifications</h2>
              <div className="space-y-3">
                {(bundle?.certifications || []).map((c) => (
                  <div
                    key={c.id}
                    className="rounded-xl border border-[#E6E1EC] bg-[#FAF8F5] p-4 flex items-center justify-between gap-4"
                  >
                    <div>
                      <div className="text-sm font-semibold text-[#28252D]">{c.certification_name}</div>
                      <div className="text-xs text-[#575163]">
                        {c.issuing_organization || "Self-reported"} {c.issue_date ? `· ${c.issue_date}` : ""}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        const updated = await masterProfileClient.deleteCertification(c.id);
                        populateForms(updated);
                      }}
                      className="text-xs text-[#B74747]"
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <input
                  type="text"
                  placeholder="Certification Name"
                  value={newCert.certification_name || ""}
                  onChange={(e) => setNewCert({ ...newCert, certification_name: e.target.value })}
                  className="h-9 rounded-xl border border-[#E6E1EC] bg-[#FAF8F5] px-3 text-sm text-[#28252D] focus:bg-white focus:border-[#5F4A8B] focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Issuing Organization"
                  value={newCert.issuing_organization || ""}
                  onChange={(e) => setNewCert({ ...newCert, issuing_organization: e.target.value })}
                  className="h-9 rounded-xl border border-[#E6E1EC] bg-[#FAF8F5] px-3 text-sm text-[#28252D] focus:bg-white focus:border-[#5F4A8B] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      const updated = await masterProfileClient.upsertCertification(newCert);
                      populateForms(updated);
                      setNewCert({ certification_name: "", issuing_organization: "" });
                      showToast("success", "Certification added.");
                    } catch (err: any) {
                      showToast("error", err?.message || "Certification name required.");
                    }
                  }}
                  className="type-button h-9 rounded-lg bg-[#5F4A8B] text-white text-xs"
                >
                  Add Certification
                </button>
              </div>
            </div>
          )}

          {/* TAB 8, 9, 10: CAREER GOALS, JOB PREFERENCES, LEARNING */}
          {(activeTab === "career" || activeTab === "preferences" || activeTab === "learning") && (
            <div className="space-y-5">
              <h2 className="type-section-heading text-xl text-[#28252D]">
                {activeTab === "career"
                  ? "Career Goals & Direction"
                  : activeTab === "preferences"
                  ? "Job Search Preferences"
                  : "Career Readiness & Learning Interests"}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#575163] mb-1">
                    Primary Target Role
                  </label>
                  <input
                    type="text"
                    value={prefsForm.primary_career_goal}
                    onChange={(e) =>
                      setPrefsForm({ ...prefsForm, primary_career_goal: e.target.value })
                    }
                    className="w-full h-9 rounded-xl border border-[#E6E1EC] bg-[#FAF8F5] px-3 text-sm text-[#28252D] focus:bg-white focus:border-[#5F4A8B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#575163] mb-1">
                    Preferred Roles (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={prefsForm.preferred_roles.join(", ")}
                    onChange={(e) =>
                      setPrefsForm({
                        ...prefsForm,
                        preferred_roles: e.target.value
                          .split(",")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      })
                    }
                    className="w-full h-9 rounded-xl border border-[#E6E1EC] bg-[#FAF8F5] px-3 text-sm text-[#28252D] focus:bg-white focus:border-[#5F4A8B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#575163] mb-1">
                    Preferred Locations (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={prefsForm.preferred_locations.join(", ")}
                    onChange={(e) =>
                      setPrefsForm({
                        ...prefsForm,
                        preferred_locations: e.target.value
                          .split(",")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      })
                    }
                    className="w-full h-9 rounded-xl border border-[#E6E1EC] bg-[#FAF8F5] px-3 text-sm text-[#28252D] focus:bg-white focus:border-[#5F4A8B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#575163] mb-1">
                    Work Modes (e.g., Remote, Hybrid)
                  </label>
                  <input
                    type="text"
                    value={prefsForm.work_modes.join(", ")}
                    onChange={(e) =>
                      setPrefsForm({
                        ...prefsForm,
                        work_modes: e.target.value
                          .split(",")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      })
                    }
                    className="w-full h-9 rounded-xl border border-[#E6E1EC] bg-[#FAF8F5] px-3 text-sm text-[#28252D] focus:bg-white focus:border-[#5F4A8B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#575163] mb-1">
                    Skills to Develop (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={prefsForm.skills_to_develop.join(", ")}
                    onChange={(e) =>
                      setPrefsForm({
                        ...prefsForm,
                        skills_to_develop: e.target.value
                          .split(",")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      })
                    }
                    className="w-full h-9 rounded-xl border border-[#E6E1EC] bg-[#FAF8F5] px-3 text-sm text-[#28252D] focus:bg-white focus:border-[#5F4A8B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#575163] mb-1">
                    Learning Interests (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={prefsForm.learning_interests.join(", ")}
                    onChange={(e) =>
                      setPrefsForm({
                        ...prefsForm,
                        learning_interests: e.target.value
                          .split(",")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      })
                    }
                    className="w-full h-9 rounded-xl border border-[#E6E1EC] bg-[#FAF8F5] px-3 text-sm text-[#28252D] focus:bg-white focus:border-[#5F4A8B] focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => bundle && populateForms(bundle)}
                  className="type-button h-9 px-4 rounded-xl border border-[#E6E1EC] bg-white hover:border-[#5F4A8B] text-xs text-[#575163] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSavePreferences}
                  disabled={saving}
                  className="type-button h-9 px-5 rounded-xl bg-[#5F4A8B] text-white text-xs"
                >
                  Save Changes
                </button>
              </div>
            </div>
          )}

          {/* TAB 11: RESUME & DOCUMENTS */}
          {activeTab === "resumes" && (
            <div className="space-y-5">
              <h2 className="type-section-heading text-xl text-[#28252D]">Resume & Documents</h2>
              <p className="type-body text-sm text-[#575163]">
                Uploaded resumes are stored independently from resumes generated inside Resume Builder so your documents are never silently overwritten.
              </p>
              <div className="rounded-xl border border-dashed border-[#D9CEE6] bg-[#FAF8F5] p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="type-section-heading text-sm text-[#28252D]">
                      Linked Uploaded Resume ID:{" "}
                      <span className="type-tech-label text-[#5F4A8B]">
                        {bundle?.preferences.uploaded_resume_id || "None"}
                      </span>
                    </div>
                    <p className="text-xs text-[#716A6D] mt-1">
                      Upload PDF or DOCX (max 15MB). Parsed fields open in a review dialog so nothing is overwritten silently.
                    </p>
                  </div>
                  <label
                    className={`type-button h-9 px-4 rounded-xl text-white text-xs inline-flex items-center gap-2 transition-colors ${
                      uploadConsent
                        ? "cursor-pointer bg-[#5F4A8B] hover:bg-[#49376F]"
                        : "cursor-not-allowed bg-[#9B8FB3]"
                    }`}
                  >
                    {uploadingResume ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Upload className="w-3.5 h-3.5" />
                    )}
                    <span>{uploadingResume ? "Uploading…" : "Upload / Replace Resume"}</span>
                    <input
                      type="file"
                      accept=".pdf,.docx,.doc,.txt"
                      disabled={!uploadConsent}
                      onChange={handleResumeUpload}
                      className="hidden"
                    />
                  </label>
                </div>
                <Checkbox
                  checked={uploadConsent}
                  onChange={(e) => setUploadConsent(e.target.checked)}
                  label="I consent to Hirevix storing and parsing this resume privately for my Career Profile."
                />
              </div>

              {bundle?.field_metadata && Object.keys(bundle.field_metadata).length > 0 && (
                <div className="rounded-xl border border-[#E6E1EC] bg-white p-4 space-y-2">
                  <h3 className="type-section-heading text-xs uppercase tracking-wide text-[#575163]">
                    Field Provenance &amp; Last Updated
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                    {Object.entries(bundle.field_metadata).map(([fieldKey, meta]) => (
                      <div
                        key={fieldKey}
                        className="rounded-lg border border-[#E6E1EC] bg-[#FAF8F5]/60 px-3 py-2 text-xs flex items-center justify-between gap-2"
                      >
                        <span className="font-medium text-[#28252D] capitalize">
                          {fieldKey.replace(/_/g, " ")}
                        </span>
                        <span className="type-tech-label text-[11px] text-[#5F4A8B]">
                          {meta.source}
                          {meta.updated_at ? ` · ${new Date(meta.updated_at).toLocaleDateString()}` : ""}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 12: PRIVACY & EXPORT */}
          {activeTab === "privacy" && (
            <div className="space-y-5">
              <h2 className="type-section-heading text-xl text-[#28252D]">Privacy & Data Export</h2>
              <div className="space-y-3">
                {[
                  {
                    key: "allow_ai_personalization",
                    title: "Enable AI Career Personalization",
                    desc: "Allow Hirevix AI Core (Career, Jobs, Interview) to use non-sensitive profile goals and skills.",
                  },
                  {
                    key: "public_profile",
                    title: "Public Profile Visibility",
                    desc: "Keep off by default so your career details stay completely private.",
                  },
                  {
                    key: "share_with_recruiters",
                    title: "Share Profile with External Recruiters",
                    desc: "Explicit opt-in only. Hirevix never shares data or auto-applies without consent.",
                  },
                ].map((opt) => (
                  <div
                    key={opt.key}
                    className="flex items-start gap-3 rounded-xl border border-[#E6E1EC] bg-[#FAF8F5]/60 p-4"
                  >
                    <Checkbox
                      checked={Boolean((prefsForm as any)[opt.key])}
                      onChange={(e) =>
                        setPrefsForm((prev) => ({ ...prev, [opt.key]: e.target.checked }))
                      }
                      label={opt.title}
                      description={opt.desc}
                    />
                  </div>
                ))}
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleDownloadExport}
                  className="type-button h-9 px-4 rounded-xl border border-[#E6E1EC] bg-white hover:border-[#5F4A8B] text-xs text-[#28252D] inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Download className="w-3.5 h-3.5" /> Export Master Profile JSON
                </button>
                <button
                  type="button"
                  onClick={handleSavePreferences}
                  disabled={saving}
                  className="type-button h-9 px-5 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs cursor-pointer transition-colors"
                >
                  Save Privacy Preferences
                </button>
              </div>

              <div className="mt-4 rounded-xl border border-red-200 bg-red-50/70 p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="type-section-heading text-sm text-red-900">
                      Delete My Career Profile &amp; Uploaded Files
                    </h3>
                    <p className="text-xs text-red-700 mt-0.5">
                      Permanently deletes your Master Profile, Career Profile snapshot, parsed resume records, and stored files.
                    </p>
                  </div>
                  {!showDeleteConfirm ? (
                    <button
                      type="button"
                      data-testid="profile-delete-all-btn"
                      onClick={() => setShowDeleteConfirm(true)}
                      className="type-button h-9 px-4 rounded-xl border border-red-300 bg-white hover:bg-red-100 text-xs text-red-700 inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Delete All My Data
                    </button>
                  ) : (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        data-testid="profile-delete-all-confirm"
                        disabled={deletingAllData}
                        onClick={handleDeleteAllData}
                        className="type-button h-9 px-4 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        {deletingAllData ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Trash2 className="w-3.5 h-3.5" />}
                        <span>Confirm Permanent Delete</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowDeleteConfirm(false)}
                        className="type-button h-9 px-3 rounded-xl border border-[#E6E1EC] bg-white text-xs text-[#28252D] cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {pendingMergeData && (
        <ProfileMergeReviewModal
          open={mergeModalOpen}
          source="upload"
          incomingData={pendingMergeData}
          title="Review Uploaded Resume Fields"
          onClose={() => setMergeModalOpen(false)}
          onApplied={(updatedBundle, appliedFields) => {
            populateForms(updatedBundle);
            showToast(
              "success",
              appliedFields.length
                ? `Updated ${appliedFields.length} section(s) in your Career Profile.`
                : "No changes applied — existing profile values preserved."
            );
          }}
        />
      )}
    </div>
  );
}

export default UserProfileWorkspace;
