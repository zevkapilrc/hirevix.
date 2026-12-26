"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  X,
  Upload,
  FilePlus2,
  ArrowLeft,
  ArrowRight,
  Check,
  Sparkles,
  UserCheck,
  Loader2,
  Briefcase,
  Target,
  FileText,
} from "lucide-react";
import { RESUME_TEMPLATES_REGISTRY } from "@/src/modules/templates/registry/template-registry";
import { ResumeTemplateRenderer } from "@/src/modules/templates/components/ResumeTemplateRenderer";
import { getSampleCandidateForTemplate } from "@/src/modules/templates/utils/usePersonalizedResumeData";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";
import { auth } from "@/src/lib/firebase";
import { masterProfileClient } from "@/src/lib/profile/masterProfileClient";

interface ResumeOnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUploadFile: (file: File) => Promise<void>;
  onStartBlank: (targetRole?: string) => void;
  onApplyTargetRole: (targetRole: string) => void;
  onSyncProfile?: () => Promise<void>;
}

const STEPS = [
  { id: 1, label: "Resume?" },
  { id: 2, label: "Experience" },
  { id: 3, label: "Goal" },
  { id: 4, label: "Template" },
  { id: 5, label: "Import" },
  { id: 6, label: "Editor" },
];

const EXPERIENCE_LEVELS = [
  { id: "fresher", label: "Student / Fresher", desc: "0–1 years, internships & projects" },
  { id: "mid", label: "Mid-Level", desc: "2–5 years, growing ownership" },
  { id: "senior", label: "Senior", desc: "5–10 years, system/team leadership" },
  { id: "executive", label: "Executive / Lead", desc: "10+ years, org & strategy impact" },
] as const;

const GOALS = [
  { id: "recruiters", label: "Impress Recruiters", desc: "Crisp visual hierarchy & 6-second skim clarity" },
  { id: "ats", label: "Pass ATS Screening", desc: "Single-column linear reading & keyword accuracy" },
  { id: "both", label: "Balanced (Both)", desc: "Clean layout optimized for humans & parsers" },
] as const;

export function ResumeOnboardingModal({
  isOpen,
  onClose,
  onUploadFile,
  onStartBlank,
  onApplyTargetRole,
  onSyncProfile,
}: ResumeOnboardingModalProps) {
  const { templateId, setTemplateId, setAtsSafeMode, resumeData } = useTemplateEngineStore();
  const [step, setStep] = useState(1);
  const [hasExisting, setHasExisting] = useState<"yes" | "no" | null>(null);
  const [experienceLevel, setExperienceLevel] = useState<string>("mid");
  const [goal, setGoal] = useState<string>("both");
  const [targetRole, setTargetRole] = useState(
    () => resumeData.personalInfo?.professionalTitle || ""
  );
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [importedName, setImportedName] = useState<string | null>(null);
  const [profileAvailable, setProfileAvailable] = useState<boolean | null>(null);
  const [isSyncingProfile, setIsSyncingProfile] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const linkedinFileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;
    (async () => {
      try {
        const token = await auth.currentUser?.getIdToken();
        if (!token) {
          if (!cancelled) setProfileAvailable(false);
          return;
        }
        const status = await masterProfileClient.getOnboardingStatus(token);
        if (!cancelled) {
          setProfileAvailable(Boolean(status?.is_completed));
        }
      } catch {
        if (!cancelled) setProfileAvailable(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const featuredTemplates = RESUME_TEMPLATES_REGISTRY.slice(0, 6);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError("");
    setIsUploading(true);
    try {
      await onUploadFile(file);
      setHasExisting("yes");
      setImportedName(file.name);
      setStep(6);
    } catch (err: unknown) {
      setUploadError(
        err instanceof Error ? err.message : "Could not extract that file."
      );
    } finally {
      setIsUploading(false);
      e.target.value = "";
    }
  };

  const handleFinish = async (importProfile: boolean) => {
    if (goal === "ats") {
      setAtsSafeMode(true);
    }
    if (hasExisting === "no" && !importedName) {
      onStartBlank(targetRole.trim() || undefined);
    } else if (targetRole.trim()) {
      onApplyTargetRole(targetRole.trim());
    }
    if (importProfile && onSyncProfile) {
      setIsSyncingProfile(true);
      try {
        await onSyncProfile();
      } finally {
        setIsSyncingProfile(false);
      }
    }
    onClose();
  };

  return (
    <div
      data-testid="resume-onboarding-modal"
      role="dialog"
      aria-modal="true"
      aria-label="Resume Guided Setup"
      className="fixed inset-0 z-[120] bg-[#000000]/45 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-4"
    >
      <div className="w-full max-w-2xl bg-white rounded-2xl border border-[#E4E4E7] shadow-2xl overflow-hidden flex flex-col max-h-[90dvh]">
        {/* Header + 6-Step Stepper */}
        <div className="px-5 py-4 border-b border-[#E4E4E7] flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-base font-semibold text-[#18181B] m-0">
              Set up your resume
            </h2>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 mt-2">
              {STEPS.map((s) => (
                <div key={s.id} className="flex items-center gap-1">
                  <span
                    className={`w-5 h-5 rounded-full text-[11px] font-semibold flex items-center justify-center ${
                      step === s.id
                        ? "bg-[#6D28D9] text-white"
                        : step > s.id
                          ? "bg-[#ECFDF5] text-[#047857]"
                          : "bg-[#F4F4F5] text-[#71717A]"
                    }`}
                  >
                    {step > s.id ? <Check className="w-3 h-3" /> : s.id}
                  </span>
                  <span
                    className={`text-[11px] hidden sm:inline ${
                      step === s.id ? "font-semibold text-[#18181B]" : "text-[#71717A]"
                    }`}
                  >
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close setup"
            className="w-9 h-9 rounded-lg text-[#71717A] hover:text-[#18181B] hover:bg-[#F4F4F5] border-none bg-transparent cursor-pointer inline-flex items-center justify-center shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto flex-1 space-y-4">
          {/* Step 1: Existing resume? */}
          {step === 1 && (
            <div className="space-y-4">
              <p className="text-sm text-[#52525B] m-0">
                Do you already have an existing resume?
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  data-testid="onboarding-existing-yes"
                  onClick={() => {
                    setHasExisting("yes");
                    setStep(2);
                  }}
                  className={`p-4 rounded-xl border text-left space-y-2 cursor-pointer transition-colors bg-white ${
                    hasExisting === "yes"
                      ? "border-[#6D28D9] bg-[#F5F3FF]/40"
                      : "border-[#E4E4E7] hover:border-[#6D28D9]"
                  }`}
                >
                  <div className="w-9 h-9 rounded-lg bg-[#F5F3FF] text-[#6D28D9] flex items-center justify-center">
                    <Upload className="w-4 h-4" />
                  </div>
                  <div className="text-sm font-semibold text-[#18181B]">
                    Yes, I have a resume
                  </div>
                  <p className="text-xs text-[#52525B] m-0">
                    Import PDF, DOCX, or LinkedIn PDF and keep your facts intact.
                  </p>
                </button>

                <button
                  type="button"
                  data-testid="onboarding-blank-btn"
                  onClick={() => {
                    setHasExisting("no");
                    setStep(2);
                  }}
                  className={`p-4 rounded-xl border text-left space-y-2 cursor-pointer transition-colors bg-white ${
                    hasExisting === "no"
                      ? "border-[#6D28D9] bg-[#F5F3FF]/40"
                      : "border-[#E4E4E7] hover:border-[#6D28D9]"
                  }`}
                >
                  <div className="w-9 h-9 rounded-lg bg-[#F4F4F5] text-[#18181B] flex items-center justify-center">
                    <FilePlus2 className="w-4 h-4" />
                  </div>
                  <div className="text-sm font-semibold text-[#18181B]">
                    No, start fresh
                  </div>
                  <p className="text-xs text-[#52525B] m-0">
                    Build cleanly section by section in Hirevix Studio.
                  </p>
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Experience level */}
          {step === 2 && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#18181B]">
                <Briefcase className="w-4 h-4 text-[#6D28D9]" />
                <span>What is your experience level?</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {EXPERIENCE_LEVELS.map((lvl) => {
                  const selected = experienceLevel === lvl.id;
                  return (
                    <button
                      key={lvl.id}
                      type="button"
                      data-testid={`onboarding-exp-${lvl.id}`}
                      onClick={() => setExperienceLevel(lvl.id)}
                      className={`p-3.5 rounded-xl border text-left cursor-pointer transition-colors bg-white ${
                        selected
                          ? "border-[#6D28D9] bg-[#F5F3FF]/40 ring-1 ring-[#6D28D9]"
                          : "border-[#E4E4E7] hover:border-[#6D28D9]/50"
                      }`}
                    >
                      <div className="text-sm font-semibold text-[#18181B]">{lvl.label}</div>
                      <div className="text-xs text-[#52525B] mt-0.5">{lvl.desc}</div>
                    </button>
                  );
                })}
              </div>
              <div className="pt-2">
                <label className="block text-xs font-medium text-[#52525B] mb-1">
                  Target role (optional)
                </label>
                <input
                  type="text"
                  value={targetRole}
                  onChange={(e) => setTargetRole(e.target.value)}
                  placeholder="e.g., Senior Backend Engineer, Product Analyst"
                  className="w-full h-10 px-3 rounded-xl border border-[#E4E4E7] focus:border-[#6D28D9] focus:outline-none text-sm text-[#18181B]"
                />
              </div>
            </div>
          )}

          {/* Step 3: Goal (recruiters / ATS / both) */}
          {step === 3 && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#18181B]">
                <Target className="w-4 h-4 text-[#6D28D9]" />
                <span>What is your primary goal?</span>
              </div>
              <div className="space-y-2.5">
                {GOALS.map((g) => {
                  const selected = goal === g.id;
                  return (
                    <button
                      key={g.id}
                      type="button"
                      data-testid={`onboarding-goal-${g.id}`}
                      onClick={() => setGoal(g.id)}
                      className={`w-full p-3.5 rounded-xl border text-left cursor-pointer transition-colors bg-white flex items-center justify-between gap-3 ${
                        selected
                          ? "border-[#6D28D9] bg-[#F5F3FF]/40 ring-1 ring-[#6D28D9]"
                          : "border-[#E4E4E7] hover:border-[#6D28D9]/50"
                      }`}
                    >
                      <div>
                        <div className="text-sm font-semibold text-[#18181B]">{g.label}</div>
                        <div className="text-xs text-[#52525B] mt-0.5">{g.desc}</div>
                      </div>
                      {selected && <Check className="w-4 h-4 text-[#6D28D9] shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 4: Template */}
          {step === 4 && (
            <div className="space-y-3">
              <p className="text-sm text-[#52525B] m-0">
                Pick a starting template. Switching templates never removes your content.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {featuredTemplates.map((tpl) => {
                  const selected = templateId === tpl.id;
                  return (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => setTemplateId(tpl.id)}
                      className={`p-2 rounded-xl border text-left cursor-pointer transition-colors bg-white ${
                        selected
                          ? "border-[#6D28D9] ring-2 ring-[#6D28D9]/20"
                          : "border-[#E4E4E7] hover:border-[#6D28D9]/50"
                      }`}
                    >
                      <div className="w-full aspect-[794/1123] overflow-hidden rounded-lg border border-[#E4E4E7] bg-white relative">
                        <div
                          className="absolute top-0 left-0 origin-top-left pointer-events-none"
                          style={{ width: "794px", transform: "scale(0.19)" }}
                        >
                          <ResumeTemplateRenderer
                            data={getSampleCandidateForTemplate(tpl.id)}
                            templateId={tpl.id}
                            themeId={tpl.defaultTheme || "indigo"}
                            font={tpl.renderPreset?.defaultFont || "Inter"}
                            spacing="compact"
                            scale={1}
                            isThumbnail
                          />
                        </div>
                      </div>
                      <div className="mt-1.5 text-xs font-semibold text-[#18181B] truncate">
                        {tpl.name}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 5: Import (Resume PDF/DOCX or LinkedIn PDF) */}
          {step === 5 && (
            <div className="space-y-4">
              <p className="text-sm text-[#52525B] m-0">
                Import your existing resume or LinkedIn profile PDF, or skip to open the editor directly.
              </p>
              <input
                ref={fileRef}
                type="file"
                accept=".pdf,.docx"
                onChange={handleFileChange}
                className="hidden"
              />
              <input
                ref={linkedinFileRef}
                type="file"
                accept=".pdf"
                onChange={handleFileChange}
                className="hidden"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  data-testid="onboarding-upload-btn"
                  disabled={isUploading}
                  onClick={() => fileRef.current?.click()}
                  className="p-4 rounded-xl border border-[#E4E4E7] hover:border-[#6D28D9] bg-white hover:bg-[#F5F3FF]/40 text-left space-y-2 cursor-pointer transition-colors"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#F5F3FF] text-[#6D28D9] flex items-center justify-center">
                    {isUploading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Upload className="w-4 h-4" />
                    )}
                  </div>
                  <div className="text-sm font-semibold text-[#18181B]">
                    {isUploading ? "Extracting..." : "Upload Resume PDF/DOCX"}
                  </div>
                  <p className="text-xs text-[#52525B] m-0">
                    Preserves original wording and dates accurately.
                  </p>
                </button>

                <button
                  type="button"
                  data-testid="onboarding-linkedin-upload-btn"
                  disabled={isUploading}
                  onClick={() => linkedinFileRef.current?.click()}
                  className="p-4 rounded-xl border border-[#E4E4E7] hover:border-[#6D28D9] bg-white hover:bg-[#F5F3FF]/40 text-left space-y-2 cursor-pointer transition-colors"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div className="text-sm font-semibold text-[#18181B]">
                    Import LinkedIn PDF
                  </div>
                  <p className="text-xs text-[#52525B] m-0">
                    Export your LinkedIn profile as PDF and drop it here.
                  </p>
                </button>
              </div>
              {uploadError && (
                <p className="text-xs text-[#B91C1C] bg-[#FEF2F2] border border-[#FECACA] rounded-lg px-3 py-2 m-0">
                  {uploadError}
                </p>
              )}
            </div>
          )}

          {/* Step 6: Editor & Optional Master Profile */}
          {step === 6 && (
            <div className="space-y-3">
              <div className="p-4 rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] flex items-start gap-3">
                <UserCheck className="w-5 h-5 text-[#6D28D9] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <div className="text-sm font-semibold text-[#18181B]">
                    {importedName ? `Imported: ${importedName}` : "Ready to launch editor"}
                  </div>
                  <p className="text-xs text-[#52525B] m-0">
                    {profileAvailable
                      ? "Your saved Hirevix Master Profile can also be synced into this resume."
                      : "All selections are saved. Click Open editor to start customizing with instant preview."}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer: Back, Skip, Continue / Open Editor */}
        <div className="px-5 py-3.5 border-t border-[#E4E4E7] bg-[#FAFAFA] flex items-center justify-between gap-2">
          <div>
            {step > 1 && (
              <button
                type="button"
                data-testid="onboarding-back-btn"
                onClick={() => setStep((s) => Math.max(1, s - 1))}
                className="h-9 px-3 rounded-lg bg-white border border-[#E4E4E7] text-xs font-medium text-[#18181B] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            {step < 6 && step > 1 && (
              <button
                type="button"
                data-testid="onboarding-skip-btn"
                onClick={() => setStep((s) => s + 1)}
                className="h-9 px-3 rounded-lg bg-transparent border-none text-xs font-medium text-[#52525B] hover:text-[#18181B] cursor-pointer"
              >
                Skip
              </button>
            )}
            {step < 6 && step > 1 && (
              <button
                type="button"
                data-testid="onboarding-next-btn"
                onClick={() => setStep((s) => s + 1)}
                className="h-9 px-4 rounded-lg bg-[#6D28D9] hover:bg-[#5B21B6] text-white text-xs font-semibold border-none inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>Continue</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
            {step === 6 && (
              <>
                {profileAvailable && onSyncProfile && (
                  <button
                    type="button"
                    disabled={isSyncingProfile}
                    onClick={() => void handleFinish(true)}
                    className="h-9 px-3.5 rounded-lg bg-white border border-[#6D28D9] text-[#6D28D9] text-xs font-semibold cursor-pointer inline-flex items-center gap-1.5"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{isSyncingProfile ? "Importing..." : "Import profile & open"}</span>
                  </button>
                )}
                <button
                  type="button"
                  data-testid="onboarding-finish-btn"
                  onClick={() => void handleFinish(false)}
                  className="h-9 px-4 rounded-lg bg-[#6D28D9] hover:bg-[#5B21B6] text-white text-xs font-semibold border-none cursor-pointer"
                >
                  Open editor
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
