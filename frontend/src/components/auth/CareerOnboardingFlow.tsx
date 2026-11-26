"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  GraduationCap,
  Briefcase,
  Compass,
  ArrowRight,
  ArrowLeft,
  Check,
  Target,
  Wrench,
  Sliders,
  CheckCircle2,
  MapPin,
  Plus,
  X,
  FileCheck2,
  Edit3,
} from "lucide-react";
import {
  useCareerProfileStore,
  CareerProfile,
} from "@/src/store/useCareerProfileStore";
import { useCareerEvents } from "@/src/hooks/useCareerEvents";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import toast from "react-hot-toast";

const TOTAL_STEPS = 7;

const STEP_META = [
  { step: 1, title: "Welcome", icon: Compass },
  { step: 2, title: "Education", icon: GraduationCap },
  { step: 3, title: "Direction", icon: Target },
  { step: 4, title: "Skills", icon: Wrench },
  { step: 5, title: "Experience", icon: Briefcase },
  { step: 6, title: "Preferences", icon: Sliders },
  { step: 7, title: "Review", icon: CheckCircle2 },
];

const SUGGESTED_ROLES = [
  "Software Engineer",
  "Frontend Engineer",
  "Backend Engineer",
  "Full Stack Developer",
  "Data Scientist",
  "Product Manager",
  "DevOps / Cloud Engineer",
  "UI/UX Designer",
];

const SUGGESTED_SKILLS = [
  "TypeScript",
  "JavaScript",
  "React",
  "Next.js",
  "Python",
  "Node.js",
  "SQL / PostgreSQL",
  "AWS",
  "Docker",
  "Kubernetes",
  "System Design",
  "Data Analysis",
];

export function CareerOnboardingFlow() {
  const router = useRouter();
  const { user } = useFirebaseAuth();
  const {
    profile,
    saveOnboardingStep,
    completeOnboarding,
    setActiveTargetRole,
  } = useCareerProfileStore();
  const { onTargetRoleChanged } = useCareerEvents();

  const [step, setStep] = useState<number>(1);
  const [isFinishing, setIsFinishing] = useState(false);

  // Step 1: Welcome & Intent
  const [careerStatus, setCareerStatus] = useState<string>(
    profile.careerStatus || ""
  );
  const [lookingFor, setLookingFor] = useState<string>(
    profile.lookingFor || ""
  );

  // Step 2: Education
  const [educationLevel, setEducationLevel] = useState<string>(
    profile.educationLevel || ""
  );
  const [degree, setDegree] = useState<string>(
    profile.education?.[0]?.degree || ""
  );
  const [fieldOfStudy, setFieldOfStudy] = useState<string>(
    profile.education?.[0]?.field || ""
  );
  const [institution, setInstitution] = useState<string>(
    profile.education?.[0]?.institution || ""
  );
  const [graduationYear, setGraduationYear] = useState<string>(
    profile.graduationYear || profile.education?.[0]?.year || ""
  );

  // Step 3: Career Direction
  const [targetRoles, setTargetRoles] = useState<string[]>(
    profile.targetRoles || []
  );
  const [newRoleInput, setNewRoleInput] = useState("");
  const [industries, setIndustries] = useState<string[]>(
    profile.industries || []
  );
  const [industryInput, setIndustryInput] = useState("");

  // Step 4: Skills
  const [skills, setSkills] = useState<string[]>(profile.skills || []);
  const [newSkillInput, setNewSkillInput] = useState("");

  // Step 5: Experience
  const [careerLevel, setCareerLevel] = useState<string>(
    profile.careerLevel || ""
  );
  const [recentTitle, setRecentTitle] = useState<string>(
    profile.experience?.[0]?.title || ""
  );
  const [recentCompany, setRecentCompany] = useState<string>(
    profile.experience?.[0]?.company || ""
  );
  const [recentDuration, setRecentDuration] = useState<string>(
    profile.experience?.[0]?.duration || ""
  );

  // Step 6: Preferences
  const [preferredWorkMode, setPreferredWorkMode] = useState<
    "Remote" | "Hybrid" | "Onsite" | "Flexible"
  >(profile.preferredWorkMode || "Flexible");
  const [preferredLocations, setPreferredLocations] = useState<string[]>(
    profile.preferredLocations || []
  );
  const [locationInput, setLocationInput] = useState("");
  const [careerInterests, setCareerInterests] = useState<string[]>(
    profile.careerInterests || []
  );
  const [interestInput, setInterestInput] = useState("");

  // Resume progress if user partially completed onboarding earlier
  useEffect(() => {
    if (
      profile.lastCompletedStep &&
      profile.lastCompletedStep >= 1 &&
      profile.lastCompletedStep < TOTAL_STEPS &&
      !profile.onboardingCompleted
    ) {
      setStep(Math.min(TOTAL_STEPS, profile.lastCompletedStep + 1));
    }
  }, []);

  const userFirstName =
    user?.displayName?.split(" ")[0] ||
    (profile.personalInfo?.name &&
    profile.personalInfo.name !== "Candidate Profile"
      ? profile.personalInfo.name.split(" ")[0]
      : "");

  const buildStepPayload = (currentStep: number): Partial<CareerProfile> => {
    switch (currentStep) {
      case 1:
        return {
          careerStatus: careerStatus || undefined,
          lookingFor: lookingFor || undefined,
        };
      case 2:
        return {
          educationLevel: educationLevel || undefined,
          graduationYear: graduationYear || undefined,
          education:
            degree || institution || fieldOfStudy
              ? [
                  {
                    degree: degree.trim(),
                    field: fieldOfStudy.trim(),
                    institution: institution.trim(),
                    year: graduationYear.trim(),
                  },
                ]
              : profile.education,
        };
      case 3:
        return {
          targetRoles,
          industries,
          targetRole: targetRoles[0] || profile.targetRole,
        };
      case 4:
        return {
          skills,
          detailedSkills: skills.map((name) => ({
            name,
            category: "Technical" as const,
            proficiency: "Intermediate" as const,
          })),
        };
      case 5:
        return {
          careerLevel: careerLevel || undefined,
          hasWorkExperience: Boolean(
            recentTitle.trim() || recentCompany.trim() || careerLevel.includes("Year")
          ),
          experience:
            recentTitle.trim() || recentCompany.trim()
              ? [
                  {
                    title: recentTitle.trim(),
                    company: recentCompany.trim(),
                    duration: recentDuration.trim(),
                  },
                ]
              : profile.experience,
        };
      case 6:
        return {
          preferredWorkMode,
          preferredLocations,
          careerInterests,
        };
      default:
        return {};
    }
  };

  const handleSaveAndNext = () => {
    const payload = buildStepPayload(step);
    saveOnboardingStep(step, payload);
    if (step === 3 && targetRoles[0]) {
      setActiveTargetRole(targetRoles[0]);
      onTargetRoleChanged(targetRoles[0]);
    }
    if (step < TOTAL_STEPS) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleFinish = (destination: "/dashboard" | "/resume/analyze") => {
    setIsFinishing(true);
    try {
      const mergedFinal: Partial<CareerProfile> = {
        ...buildStepPayload(1),
        ...buildStepPayload(2),
        ...buildStepPayload(3),
        ...buildStepPayload(4),
        ...buildStepPayload(5),
        ...buildStepPayload(6),
        personalInfo: {
          ...profile.personalInfo,
          name:
            user?.displayName ||
            profile.personalInfo?.name ||
            "",
          email: user?.email || profile.personalInfo?.email || "",
        },
      };
      completeOnboarding(mergedFinal);
      if (targetRoles[0]) {
        setActiveTargetRole(targetRoles[0]);
      }
      toast.success("Career profile configured");
      router.push(destination);
    } catch {
      toast.error("Failed to save onboarding details");
      setIsFinishing(false);
    }
  };

  const toggleArrayValue = (
    val: string,
    list: string[],
    setter: (next: string[]) => void
  ) => {
    if (list.includes(val)) {
      setter(list.filter((item) => item !== val));
    } else {
      setter([...list, val]);
    }
  };

  const progressPercent = Math.round((step / TOTAL_STEPS) * 100);

  return (
    <div className="w-full max-w-[740px] bg-white border border-[#E9E2FF] rounded-[24px] p-6 sm:p-10 shadow-sm flex flex-col justify-between gap-8 text-left">
      {/* ── TOP STEP PROGRESS BAR ── */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-mono font-bold text-[#6941F5] uppercase tracking-wider">
            Step {step} of {TOTAL_STEPS} · {STEP_META[step - 1]?.title}
          </span>
          <span className="text-[#51607A] font-semibold">
            {progressPercent}% Complete
          </span>
        </div>

        <div className="w-full h-2 bg-[#FAF8FF] border border-[#E9E2FF] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#6941F5] rounded-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Clickable Step Indicators */}
        <div className="hidden sm:grid grid-cols-7 gap-1.5 pt-1">
          {STEP_META.map((item) => {
            const Icon = item.icon;
            const isActive = step === item.step;
            const isCompleted = step > item.step;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => setStep(item.step)}
                className={`p-2 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center gap-1 ${
                  isActive
                    ? "bg-[#F0ECFF] border-[#6941F5]/40 text-[#6941F5]"
                    : isCompleted
                    ? "bg-[#FAF8FF] border-[#E9E2FF] text-[#17143F]"
                    : "bg-white border-transparent text-[#51607A] hover:bg-[#FAF8FF]"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="text-[10px] font-semibold truncate w-full">
                  {item.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── STEP BODY ── */}
      <div className="min-h-[300px] flex flex-col justify-center">
        {/* STEP 1: WELCOME */}
        {step === 1 && (
          <div className="space-y-6">
            <div className="space-y-2">
              <h1 className="text-2xl sm:text-3xl font-bold text-[#17143F] tracking-tight m-0">
                {userFirstName
                  ? `Welcome to Hyrevix, ${userFirstName}`
                  : "Welcome to Hyrevix"}
              </h1>
              <p className="text-xs sm:text-sm text-[#51607A] leading-relaxed m-0">
                Set up your career profile in a few quick steps. Your choices calibrate resume diagnostics, job matching filters, and personalized preparation tracks. Every section is optional and editable anytime.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1.5">
                <label className="font-semibold text-[#17143F] block">
                  Where are you in your career?
                </label>
                <select
                  value={careerStatus}
                  onChange={(e) => setCareerStatus(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] focus:outline-none focus:border-[#6941F5]"
                >
                  <option value="">Select current status...</option>
                  <option value="Student">Student</option>
                  <option value="Recent Graduate">Recent Graduate</option>
                  <option value="Working Professional">Working Professional</option>
                  <option value="Career Transitioner">Switching Careers</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-[#17143F] block">
                  Primary focus right now
                </label>
                <select
                  value={lookingFor}
                  onChange={(e) => setLookingFor(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] focus:outline-none focus:border-[#6941F5]"
                >
                  <option value="">Select primary goal...</option>
                  <option value="Full-time Job">Full-time Roles</option>
                  <option value="Internship">Internships / Placements</option>
                  <option value="Resume & Interview Prep">Resume &amp; Interview Prep</option>
                  <option value="Skill Growth">Skill &amp; Career Planning</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: EDUCATION */}
        {step === 2 && (
          <div className="space-y-5 text-xs">
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-bold text-[#17143F] m-0">
                Education background
              </h2>
              <p className="text-xs sm:text-sm text-[#51607A] m-0">
                Helps tailor early-career role eligibility, campus benchmarks, and resume education headers.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="font-semibold text-[#17143F] block">
                  Education Level
                </label>
                <select
                  value={educationLevel}
                  onChange={(e) => setEducationLevel(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F]"
                >
                  <option value="">Select level...</option>
                  <option value="High School / Diploma">High School / Diploma</option>
                  <option value="Bachelor's Degree">Bachelor&apos;s Degree (B.Tech / B.Sc / B.A)</option>
                  <option value="Master's Degree">Master&apos;s Degree (M.Tech / M.S / MBA)</option>
                  <option value="Doctorate / PhD">Doctorate / PhD</option>
                  <option value="Self-Taught / Bootcamp">Self-Taught / Bootcamp</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-[#17143F] block">
                  Degree Name
                </label>
                <input
                  type="text"
                  value={degree}
                  onChange={(e) => setDegree(e.target.value)}
                  placeholder="e.g. B.Tech, B.Sc, MBA"
                  className="w-full p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-[#17143F] block">
                  Field of Study
                </label>
                <input
                  type="text"
                  value={fieldOfStudy}
                  onChange={(e) => setFieldOfStudy(e.target.value)}
                  placeholder="e.g. Computer Science, Economics"
                  className="w-full p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-[#17143F] block">
                  Institution
                </label>
                <input
                  type="text"
                  value={institution}
                  onChange={(e) => setInstitution(e.target.value)}
                  placeholder="University or college name"
                  className="w-full p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-[#17143F] block">
                  Graduation Year
                </label>
                <input
                  type="text"
                  value={graduationYear}
                  onChange={(e) => setGraduationYear(e.target.value)}
                  placeholder="e.g. 2025"
                  className="w-full p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F]"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: CAREER DIRECTION */}
        {step === 3 && (
          <div className="space-y-5 text-xs">
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-bold text-[#17143F] m-0">
                Career direction
              </h2>
              <p className="text-xs sm:text-sm text-[#51607A] m-0">
                Select or enter the job roles and industries you are targeting so ATS audits and job boards stay relevant.
              </p>
            </div>

            <div className="space-y-2.5">
              <label className="font-semibold text-[#17143F] block">
                Desired Job Roles
              </label>
              <div className="flex flex-wrap gap-2">
                {SUGGESTED_ROLES.map((r) => {
                  const selected = targetRoles.includes(r);
                  return (
                    <button
                      key={r}
                      type="button"
                      onClick={() => toggleArrayValue(r, targetRoles, setTargetRoles)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-all ${
                        selected
                          ? "bg-[#6941F5] text-white border border-[#6941F5]"
                          : "bg-[#FAF8FF] text-[#17143F] border border-[#E9E2FF] hover:border-[#6941F5]/50"
                      }`}
                    >
                      {r}
                    </button>
                  );
                })}
              </div>

              <div className="flex gap-2 pt-1">
                <input
                  type="text"
                  value={newRoleInput}
                  onChange={(e) => setNewRoleInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      const v = newRoleInput.trim();
                      if (v && !targetRoles.includes(v)) {
                        setTargetRoles([...targetRoles, v]);
                        setNewRoleInput("");
                      }
                    }
                  }}
                  placeholder="Add custom role (e.g. Solutions Architect)"
                  className="flex-1 p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F]"
                />
                <button
                  type="button"
                  onClick={() => {
                    const v = newRoleInput.trim();
                    if (v && !targetRoles.includes(v)) {
                      setTargetRoles([...targetRoles, v]);
                      setNewRoleInput("");
                    }
                  }}
                  className="px-4 py-2 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] text-[#6941F5] font-semibold cursor-pointer"
                >
                  Add
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <label className="font-semibold text-[#17143F] block">
                Target Industries (optional)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={industryInput}
                  onChange={(e) => setIndustryInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      const v = industryInput.trim();
                      if (v && !industries.includes(v)) {
                        setIndustries([...industries, v]);
                        setIndustryInput("");
                      }
                    }
                  }}
                  placeholder="e.g. FinTech, SaaS, Healthcare"
                  className="flex-1 p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F]"
                />
                <button
                  type="button"
                  onClick={() => {
                    const v = industryInput.trim();
                    if (v && !industries.includes(v)) {
                      setIndustries([...industries, v]);
                      setIndustryInput("");
                    }
                  }}
                  className="px-4 py-2 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] text-[#6941F5] font-semibold cursor-pointer"
                >
                  Add
                </button>
              </div>
              {industries.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {industries.map((ind) => (
                    <span
                      key={ind}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FAF8FF] border border-[#E9E2FF] text-[#17143F]"
                    >
                      <span>{ind}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setIndustries(industries.filter((i) => i !== ind))
                        }
                        className="bg-transparent border-none text-[#51607A] cursor-pointer p-0"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* STEP 4: SKILLS */}
        {step === 4 && (
          <div className="space-y-5 text-xs">
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-bold text-[#17143F] m-0">
                Existing skills &amp; tools
              </h2>
              <p className="text-xs sm:text-sm text-[#51607A] m-0">
                Select core technical or professional skills you already work with so we can highlight strengths and spot missing gaps.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {SUGGESTED_SKILLS.map((sk) => {
                const selected = skills.includes(sk);
                return (
                  <button
                    key={sk}
                    type="button"
                    onClick={() => toggleArrayValue(sk, skills, setSkills)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-all ${
                      selected
                        ? "bg-[#6941F5] text-white border border-[#6941F5]"
                        : "bg-[#FAF8FF] text-[#17143F] border border-[#E9E2FF] hover:border-[#6941F5]/50"
                    }`}
                  >
                    {sk}
                  </button>
                );
              })}
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={newSkillInput}
                onChange={(e) => setNewSkillInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    const v = newSkillInput.trim();
                    if (v && !skills.includes(v)) {
                      setSkills([...skills, v]);
                      setNewSkillInput("");
                    }
                  }
                }}
                placeholder="Add another skill (e.g. GraphQL, Figma, Excel)"
                className="flex-1 p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F]"
              />
              <button
                type="button"
                onClick={() => {
                  const v = newSkillInput.trim();
                  if (v && !skills.includes(v)) {
                    setSkills([...skills, v]);
                    setNewSkillInput("");
                  }
                }}
                className="px-4 py-2 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] text-[#6941F5] font-semibold cursor-pointer inline-flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add</span>
              </button>
            </div>

            {skills.length > 0 && (
              <div className="p-3.5 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] space-y-2">
                <span className="font-semibold text-[#17143F] block">
                  Selected ({skills.length})
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {skills.map((s) => (
                    <span
                      key={s}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-[#E9E2FF] text-[#17143F]"
                    >
                      <span>{s}</span>
                      <button
                        type="button"
                        onClick={() => setSkills(skills.filter((x) => x !== s))}
                        className="bg-transparent border-none text-[#51607A] cursor-pointer p-0"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* STEP 5: EXPERIENCE */}
        {step === 5 && (
          <div className="space-y-5 text-xs">
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-bold text-[#17143F] m-0">
                Experience background
              </h2>
              <p className="text-xs sm:text-sm text-[#51607A] m-0">
                Indicate your experience level or optionally add your most recent role or internship.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                "Student / Fresher",
                "Internship Experience",
                "1–3 Years",
                "3–5+ Years",
              ].map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setCareerLevel(lvl)}
                  className={`p-2.5 rounded-xl font-semibold text-center cursor-pointer transition-all ${
                    careerLevel === lvl
                      ? "bg-[#6941F5] text-white border border-[#6941F5]"
                      : "bg-[#FAF8FF] text-[#17143F] border border-[#E9E2FF]"
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>

            <div className="p-4 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] space-y-3">
              <span className="font-bold text-[#17143F] block">
                Most recent role or internship (optional)
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={recentTitle}
                  onChange={(e) => setRecentTitle(e.target.value)}
                  placeholder="Role title (e.g. Software Intern)"
                  className="p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F]"
                />
                <input
                  type="text"
                  value={recentCompany}
                  onChange={(e) => setRecentCompany(e.target.value)}
                  placeholder="Company / Organization"
                  className="p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F]"
                />
              </div>
              <input
                type="text"
                value={recentDuration}
                onChange={(e) => setRecentDuration(e.target.value)}
                placeholder="Duration (e.g. May 2024 – Present)"
                className="w-full p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F]"
              />
            </div>
          </div>
        )}

        {/* STEP 6: PREFERENCES */}
        {step === 6 && (
          <div className="space-y-5 text-xs">
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-bold text-[#17143F] m-0">
                Work &amp; learning preferences
              </h2>
              <p className="text-xs sm:text-sm text-[#51607A] m-0">
                Configure preferred job locations, work mode, and topics you want to explore.
              </p>
            </div>

            <div className="space-y-2">
              <label className="font-semibold text-[#17143F] block">
                Preferred Work Mode
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {(["Remote", "Hybrid", "Onsite", "Flexible"] as const).map(
                  (mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setPreferredWorkMode(mode)}
                      className={`py-2.5 px-3 rounded-xl font-semibold cursor-pointer transition-all ${
                        preferredWorkMode === mode
                          ? "bg-[#6941F5] text-white border border-[#6941F5]"
                          : "bg-[#FAF8FF] text-[#17143F] border border-[#E9E2FF]"
                      }`}
                    >
                      {mode}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="space-y-2">
              <label className="font-semibold text-[#17143F] block">
                Preferred Job Locations
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={locationInput}
                  onChange={(e) => setLocationInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      const v = locationInput.trim();
                      if (v && !preferredLocations.includes(v)) {
                        setPreferredLocations([...preferredLocations, v]);
                        setLocationInput("");
                      }
                    }
                  }}
                  placeholder="e.g. Bengaluru, Mumbai, Remote"
                  className="flex-1 p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F]"
                />
                <button
                  type="button"
                  onClick={() => {
                    const v = locationInput.trim();
                    if (v && !preferredLocations.includes(v)) {
                      setPreferredLocations([...preferredLocations, v]);
                      setLocationInput("");
                    }
                  }}
                  className="px-4 py-2 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] text-[#6941F5] font-semibold cursor-pointer"
                >
                  Add
                </button>
              </div>
              {preferredLocations.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {preferredLocations.map((loc) => (
                    <span
                      key={loc}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FAF8FF] border border-[#E9E2FF] text-[#17143F]"
                    >
                      <MapPin className="w-3 h-3 text-[#6941F5]" />
                      <span>{loc}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setPreferredLocations(
                            preferredLocations.filter((l) => l !== loc)
                          )
                        }
                        className="bg-transparent border-none text-[#51607A] cursor-pointer p-0"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-2">
              <label className="font-semibold text-[#17143F] block">
                Learning Interests (optional)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={interestInput}
                  onChange={(e) => setInterestInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      const v = interestInput.trim();
                      if (v && !careerInterests.includes(v)) {
                        setCareerInterests([...careerInterests, v]);
                        setInterestInput("");
                      }
                    }
                  }}
                  placeholder="e.g. System Design, Distributed Databases"
                  className="flex-1 p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F]"
                />
                <button
                  type="button"
                  onClick={() => {
                    const v = interestInput.trim();
                    if (v && !careerInterests.includes(v)) {
                      setCareerInterests([...careerInterests, v]);
                      setInterestInput("");
                    }
                  }}
                  className="px-4 py-2 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] text-[#6941F5] font-semibold cursor-pointer"
                >
                  Add
                </button>
              </div>
              {careerInterests.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {careerInterests.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FAF8FF] border border-[#E9E2FF] text-[#17143F]"
                    >
                      <span>{item}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setCareerInterests(
                            careerInterests.filter((x) => x !== item)
                          )
                        }
                        className="bg-transparent border-none text-[#51607A] cursor-pointer p-0"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* STEP 7: REVIEW & COMPLETE */}
        {step === 7 && (
          <div className="space-y-5 text-xs">
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-bold text-[#17143F] m-0">
                Review your career profile
              </h2>
              <p className="text-xs sm:text-sm text-[#51607A] m-0">
                Confirm your setup details below. You can update any section later from your Profile or Preferences pages.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                {
                  stepNum: 2,
                  label: "Education",
                  val:
                    [degree, fieldOfStudy, institution, graduationYear]
                      .filter(Boolean)
                      .join(" · ") || "Not specified",
                },
                {
                  stepNum: 3,
                  label: "Target Direction",
                  val:
                    targetRoles.length > 0
                      ? targetRoles.join(", ")
                      : "Not specified",
                },
                {
                  stepNum: 4,
                  label: "Skills",
                  val:
                    skills.length > 0
                      ? skills.slice(0, 6).join(", ") +
                        (skills.length > 6 ? ` +${skills.length - 6} more` : "")
                      : "None selected yet",
                },
                {
                  stepNum: 5,
                  label: "Experience",
                  val:
                    [careerLevel, recentTitle, recentCompany]
                      .filter(Boolean)
                      .join(" · ") || "Not specified",
                },
                {
                  stepNum: 6,
                  label: "Preferences",
                  val: `${preferredWorkMode}${
                    preferredLocations.length > 0
                      ? ` · ${preferredLocations.join(", ")}`
                      : ""
                  }`,
                },
              ].map((row) => (
                <div
                  key={row.stepNum}
                  className="p-3.5 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] flex items-start justify-between gap-2"
                >
                  <div className="min-w-0">
                    <span className="font-bold text-[#17143F] block">
                      {row.label}
                    </span>
                    <span className="text-[11px] text-[#51607A] break-words">
                      {row.val}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(row.stepNum)}
                    className="p-1 text-[#6941F5] hover:bg-white rounded-lg bg-transparent border-none cursor-pointer shrink-0"
                    title={`Edit ${row.label}`}
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                disabled={isFinishing}
                onClick={() => handleFinish("/dashboard")}
                className="py-3 px-5 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer border-none shadow-xs disabled:opacity-50"
              >
                <span>Complete Setup &amp; Open Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                disabled={isFinishing}
                onClick={() => handleFinish("/resume/analyze")}
                className="py-3 px-5 rounded-full bg-[#FAF8FF] hover:bg-[#F0ECFF] border border-[#E9E2FF] text-[#6941F5] text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <FileCheck2 className="w-4 h-4" />
                <span>Finish &amp; Analyze Resume</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ── BOTTOM NAVIGATION BAR (Steps 1-6) ── */}
      {step < TOTAL_STEPS && (
        <div className="pt-5 border-t border-[#F0ECFF] flex items-center justify-between gap-3">
          {step > 1 ? (
            <button
              type="button"
              onClick={handleBack}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-[#FAF8FF] border border-[#E9E2FF] text-xs font-semibold text-[#51607A] hover:text-[#17143F] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
          ) : (
            <div />
          )}

          <div className="flex items-center gap-2.5">
            {step >= 2 && (
              <button
                type="button"
                onClick={() => setStep(step + 1)}
                className="px-3.5 py-2 rounded-full bg-transparent text-xs font-semibold text-[#51607A] hover:text-[#17143F] border-none cursor-pointer"
              >
                Skip step
              </button>
            )}
            <button
              type="button"
              onClick={handleSaveAndNext}
              className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-semibold shadow-xs cursor-pointer border-none"
            >
              <span>{step === 1 ? "Start Setup" : "Save & Continue"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CareerOnboardingFlow;
