"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  User,
  GraduationCap,
  Target,
  Wrench,
  Briefcase,
  CheckCircle2,
  Save,
  Plus,
  Trash2,
  MapPin,
  Mail,
  Phone,
  Globe,
  ShieldCheck,
  FileText,
  Sliders,
  AlertCircle,
  Edit3,
  X,
} from "lucide-react";
import {
  useCareerProfileStore,
  computeProfileCompleteness,
} from "@/src/store/useCareerProfileStore";
import { ProfileSetupStepperModal } from "@/src/components/profile/ProfileSetupStepperModal";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { AccountHubNav } from "./AccountHubNav";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import { useAuthStore } from "@/src/store/useAuthStore";
import toast from "react-hot-toast";

type ProfileSectionTab =
  | "personal"
  | "career"
  | "skills"
  | "education"
  | "experience";

export function UserProfileWorkspace() {
  const { profile, updateProfileSection } = useCareerProfileStore();
  const authCtx = useFirebaseAuth();
  const authStoreUser = useAuthStore((s) => s.user);
  const user = authCtx?.user || authStoreUser;
  const userEmail = user?.email || profile.personalInfo?.email || "";
  const photoURL = (user as any)?.photoURL || profile.profilePhoto || null;

  const [activeTab, setActiveTab] = useState<ProfileSectionTab>("personal");
  const [showWizardModal, setShowWizardModal] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  // 1. Personal & Contact Form (Only real persisted values)
  const resolvedDefaultName =
    profile.personalInfo?.name &&
    profile.personalInfo.name !== "Candidate Profile"
      ? profile.personalInfo.name
      : (user as any)?.displayName || "";

  const [personalForm, setPersonalForm] = useState({
    name: resolvedDefaultName,
    preferredName: profile.preferredName || "",
    email: userEmail,
    phone: profile.personalInfo?.phone || "",
    city: profile.city || "",
    state: profile.state || "",
    country: profile.country || "",
    currentRole: profile.currentRole || "",
    summary: profile.summary || profile.personalInfo?.summary || "",
    linkedin: profile.personalInfo?.links?.linkedin || "",
    github: profile.personalInfo?.links?.github || "",
    portfolio: profile.personalInfo?.links?.portfolio || "",
    website: profile.personalInfo?.links?.website || "",
  });

  useEffect(() => {
    if (userEmail && personalForm.email !== userEmail) {
      setPersonalForm((prev) => ({ ...prev, email: userEmail }));
    }
  }, [userEmail]);

  // 2. Career Direction Form
  const [careerForm, setCareerForm] = useState({
    careerStatus: profile.careerStatus || "",
    lookingFor: profile.lookingFor || "",
    targetRoles: profile.targetRoles || [],
    careerInterests: profile.careerInterests || [],
  });
  const [newRoleInput, setNewRoleInput] = useState("");
  const [newInterestInput, setNewInterestInput] = useState("");

  // 3. Skills Inventory
  const [skillsList, setSkillsList] = useState(
    profile.detailedSkills?.length
      ? profile.detailedSkills
      : (profile.skills || []).map((name) => ({
          name,
          category: "Technical" as const,
          proficiency: "Intermediate" as const,
        }))
  );
  const [newSkillInput, setNewSkillInput] = useState("");
  const [newSkillCategory, setNewSkillCategory] = useState<
    "Technical" | "Domain" | "Tools" | "Languages" | "Soft Skills"
  >("Technical");
  const [newSkillProficiency, setNewSkillProficiency] = useState<
    "Beginner" | "Intermediate" | "Advanced" | "Expert"
  >("Intermediate");

  // 4. Education List + New Entry Form
  const [educationList, setEducationList] = useState(profile.education || []);
  const [eduDraft, setEduDraft] = useState({
    degree: "",
    field: "",
    institution: "",
    year: "",
    gpa: "",
  });
  const [showAddEdu, setShowAddEdu] = useState(false);

  // 5. Experience List + New Entry Form
  const [experienceList, setExperienceList] = useState(profile.experience || []);
  const [expDraft, setExpDraft] = useState({
    title: "",
    company: "",
    duration: "",
    location: "",
    bulletsText: "",
  });
  const [showAddExp, setShowAddExp] = useState(false);

  const completeness = computeProfileCompleteness(profile);

  // Save Handlers
  const handleSavePersonal = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    if (!personalForm.name.trim()) {
      setValidationError("Full Name is required to save your identity section.");
      return;
    }

    try {
      setIsSaving(true);
      const locationStr = [personalForm.city, personalForm.state, personalForm.country]
        .filter(Boolean)
        .join(", ");

      updateProfileSection("personal", {
        personalInfo: {
          name: personalForm.name.trim(),
          email: personalForm.email.trim(),
          phone: personalForm.phone.trim(),
          location: locationStr,
          summary: personalForm.summary.trim(),
          links: {
            linkedin: personalForm.linkedin.trim() || undefined,
            github: personalForm.github.trim() || undefined,
            portfolio: personalForm.portfolio.trim() || undefined,
            website: personalForm.website.trim() || undefined,
          },
        },
        preferredName: personalForm.preferredName.trim(),
        city: personalForm.city.trim(),
        state: personalForm.state.trim(),
        country: personalForm.country.trim(),
        summary: personalForm.summary.trim(),
        currentRole: personalForm.currentRole.trim(),
      });
      toast.success("Personal profile details saved");
    } catch (err: any) {
      toast.error(err?.message || "Failed to save profile details");
    } finally {
      setIsSaving(false);
    }
  };

  const handleResetPersonal = () => {
    setValidationError(null);
    setPersonalForm({
      name: resolvedDefaultName,
      preferredName: profile.preferredName || "",
      email: userEmail,
      phone: profile.personalInfo?.phone || "",
      city: profile.city || "",
      state: profile.state || "",
      country: profile.country || "",
      currentRole: profile.currentRole || "",
      summary: profile.summary || profile.personalInfo?.summary || "",
      linkedin: profile.personalInfo?.links?.linkedin || "",
      github: profile.personalInfo?.links?.github || "",
      portfolio: profile.personalInfo?.links?.portfolio || "",
      website: profile.personalInfo?.links?.website || "",
    });
    toast("Reverted unsaved changes");
  };

  const handleSaveCareer = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsSaving(true);
      updateProfileSection("career", {
        careerStatus: careerForm.careerStatus,
        lookingFor: careerForm.lookingFor,
        targetRoles: careerForm.targetRoles,
        careerInterests: careerForm.careerInterests,
      });
      toast.success("Career direction updated");
    } catch (err: any) {
      toast.error(err?.message || "Failed to save career details");
    } finally {
      setIsSaving(false);
    }
  };

  const handleAddTargetRole = () => {
    const val = newRoleInput.trim();
    if (!val) return;
    if (careerForm.targetRoles.includes(val)) {
      toast.error("Role already in your list");
      return;
    }
    const updated = [...careerForm.targetRoles, val];
    setCareerForm({ ...careerForm, targetRoles: updated });
    updateProfileSection("career", { ...careerForm, targetRoles: updated });
    setNewRoleInput("");
  };

  const handleRemoveTargetRole = (role: string) => {
    const updated = careerForm.targetRoles.filter((r) => r !== role);
    setCareerForm({ ...careerForm, targetRoles: updated });
    updateProfileSection("career", { ...careerForm, targetRoles: updated });
  };

  const handleAddInterest = () => {
    const val = newInterestInput.trim();
    if (!val) return;
    if (careerForm.careerInterests.includes(val)) return;
    const updated = [...careerForm.careerInterests, val];
    setCareerForm({ ...careerForm, careerInterests: updated });
    updateProfileSection("career", { careerInterests: updated });
    setNewInterestInput("");
  };

  const handleRemoveInterest = (interest: string) => {
    const updated = careerForm.careerInterests.filter((i) => i !== interest);
    setCareerForm({ ...careerForm, careerInterests: updated });
    updateProfileSection("career", { careerInterests: updated });
  };

  const handleAddSkill = () => {
    const val = newSkillInput.trim();
    if (!val) return;
    if (skillsList.some((s) => s.name.toLowerCase() === val.toLowerCase())) {
      toast.error("Skill already exists in your inventory");
      return;
    }
    const updated = [
      ...skillsList,
      { name: val, category: newSkillCategory, proficiency: newSkillProficiency },
    ];
    setSkillsList(updated);
    updateProfileSection("skills", {
      detailedSkills: updated,
      skills: updated.map((s) => s.name),
    });
    setNewSkillInput("");
    toast.success("Skill added");
  };

  const handleRemoveSkill = (idx: number) => {
    const updated = skillsList.filter((_, i) => i !== idx);
    setSkillsList(updated);
    updateProfileSection("skills", {
      detailedSkills: updated,
      skills: updated.map((s) => s.name),
    });
    toast.success("Skill removed");
  };

  const handleAddEducation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!eduDraft.degree.trim() || !eduDraft.institution.trim()) {
      toast.error("Degree and institution are required.");
      return;
    }
    const updated = [
      ...educationList,
      {
        degree: eduDraft.degree.trim(),
        field: eduDraft.field.trim(),
        institution: eduDraft.institution.trim(),
        year: eduDraft.year.trim(),
        gpa: eduDraft.gpa.trim(),
      },
    ];
    setEducationList(updated);
    updateProfileSection("education", {
      education: updated,
      graduationYear: eduDraft.year.trim() || profile.graduationYear,
      cgpaOrPercentage: eduDraft.gpa.trim() || profile.cgpaOrPercentage,
    });
    setEduDraft({ degree: "", field: "", institution: "", year: "", gpa: "" });
    setShowAddEdu(false);
    toast.success("Education record added");
  };

  const handleRemoveEducation = (idx: number) => {
    const updated = educationList.filter((_, i) => i !== idx);
    setEducationList(updated);
    updateProfileSection("education", { education: updated });
    toast.success("Education record removed");
  };

  const handleAddExperience = (e: React.FormEvent) => {
    e.preventDefault();
    if (!expDraft.title.trim() || !expDraft.company.trim()) {
      toast.error("Job title and company name are required.");
      return;
    }
    const bullets = expDraft.bulletsText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    const updated = [
      ...experienceList,
      {
        title: expDraft.title.trim(),
        company: expDraft.company.trim(),
        duration: expDraft.duration.trim(),
        location: expDraft.location.trim(),
        bullets,
      },
    ];
    setExperienceList(updated);
    updateProfileSection("experience", {
      experience: updated,
      hasWorkExperience: updated.length > 0,
    });
    setExpDraft({ title: "", company: "", duration: "", location: "", bulletsText: "" });
    setShowAddExp(false);
    toast.success("Experience added");
  };

  const handleRemoveExperience = (idx: number) => {
    const updated = experienceList.filter((_, i) => i !== idx);
    setExperienceList(updated);
    updateProfileSection("experience", {
      experience: updated,
      hasWorkExperience: updated.length > 0,
    });
    toast.success("Experience removed");
  };

  const sectionTabs: Array<{
    id: ProfileSectionTab;
    label: string;
    icon: React.ElementType;
    meta: string;
  }> = [
    { id: "personal", label: "Identity & Links", icon: User, meta: personalForm.name ? "Set" : "Empty" },
    { id: "career", label: "Career Direction", icon: Target, meta: `${careerForm.targetRoles.length} roles` },
    { id: "skills", label: "Skills Inventory", icon: Wrench, meta: `${skillsList.length} skills` },
    { id: "education", label: "Education", icon: GraduationCap, meta: `${educationList.length} entries` },
    { id: "experience", label: "Work Experience", icon: Briefcase, meta: `${experienceList.length} roles` },
  ];

  const initials =
    (personalForm.name || userEmail || "U")
      .trim()
      .split(" ")
      .map((p) => p[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "U";

  return (
    <HirevixAppShell showNextBestAction={false}>
      <div className="max-w-7xl mx-auto pb-20 text-left">
        <AccountHubNav activeTab="profile" />

        <div className="space-y-6">
          {/* ── Profile Identity Banner ── */}
          <section className="relative isolate overflow-hidden rounded-[24px] bg-white border border-[#E9E2FF] p-6 sm:p-8 shadow-2xs">
            <HomeHeroBackdrop />
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
              {photoURL ? (
                <img
                  src={photoURL}
                  alt={personalForm.name || "Profile Photo"}
                  className="w-20 h-20 rounded-2xl object-cover border border-[#E9E2FF] shadow-2xs shrink-0"
                />
              ) : (
                <div className="w-20 h-20 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] text-[#6941F5] flex items-center justify-center text-2xl font-bold shrink-0">
                  {initials}
                </div>
              )}

              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="text-2xl font-bold text-[#17143F] tracking-tight m-0">
                    {personalForm.name || "Complete Your Profile"}
                  </h1>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FAF8FF] border border-[#E9E2FF] text-[#6941F5] text-xs font-semibold">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#10B981]" />
                    <span>{completeness}% Complete</span>
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#51607A]">
                  {personalForm.currentRole && (
                    <span className="font-medium text-[#17143F]">
                      {personalForm.currentRole}
                    </span>
                  )}
                  {userEmail && (
                    <span className="flex items-center gap-1">
                      <Mail className="w-3.5 h-3.5 text-[#6941F5]" />
                      {userEmail}
                    </span>
                  )}
                  {(personalForm.city || personalForm.country) && (
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#6941F5]" />
                      {[personalForm.city, personalForm.country].filter(Boolean).join(", ")}
                    </span>
                  )}
                </div>

                {/* Progress Bar */}
                <div className="w-full max-w-xs h-1.5 bg-[#FAF8FF] rounded-full overflow-hidden border border-[#E9E2FF] mt-1">
                  <div
                    className="h-full bg-[#6941F5] transition-all duration-300"
                    style={{ width: `${completeness}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setShowWizardModal(true)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FAF8FF] hover:bg-[#F0ECFF] border border-[#E9E2FF] text-[#6941F5] text-xs font-semibold transition-colors cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Guided Setup Wizard</span>
              </button>
              <Link
                href="/preferences"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white hover:bg-[#FAF8FF] border border-[#E9E2FF] text-[#17143F] text-xs font-semibold transition-colors no-underline"
              >
                <Sliders className="w-3.5 h-3.5 text-[#6941F5]" />
                <span>Work Preferences</span>
              </Link>
              <Link
                href="/resume/builder"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-semibold transition-colors no-underline shadow-xs"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Resume Studio</span>
              </Link>
            </div>
            </div>
          </section>

          {/* ── Main Two-Column Profile Editor ── */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Sidebar Sections (3 cols) */}
            <aside className="lg:col-span-3 bg-white rounded-[20px] border border-[#E9E2FF] p-3 shadow-2xs space-y-1">
              {sectionTabs.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer border-none ${
                      active
                        ? "bg-[#6941F5] text-white shadow-xs"
                        : "bg-transparent text-[#51607A] hover:bg-[#FAF8FF] hover:text-[#17143F]"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className={`w-4 h-4 ${active ? "text-white" : "text-[#6941F5]"}`} />
                      <span>{tab.label}</span>
                    </span>
                    <span
                      className={`text-[10px] font-mono ${
                        active ? "text-white/80" : "text-[#51607A]"
                      }`}
                    >
                      {tab.meta}
                    </span>
                  </button>
                );
              })}
            </aside>

            {/* Right Editor Surface (9 cols) */}
            <div className="lg:col-span-9 bg-white rounded-[20px] border border-[#E9E2FF] p-6 sm:p-8 shadow-2xs">
              {/* 1. PERSONAL & CONTACT */}
              {activeTab === "personal" && (
                <form onSubmit={handleSavePersonal} className="space-y-6">
                  <div className="pb-3 border-b border-[#F0ECFF]">
                    <h2 className="text-lg font-bold text-[#17143F] m-0">
                      Identity, Contact &amp; Links
                    </h2>
                    <p className="text-xs text-[#51607A] m-0 mt-0.5">
                      Used across your resume headers, skill passport, and application materials.
                    </p>
                  </div>

                  {validationError && (
                    <div className="p-3.5 rounded-xl bg-[#FEF2F2] border border-[#DC2626]/25 text-xs text-[#DC2626] flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{validationError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div className="space-y-1.5">
                      <label className="font-semibold text-[#17143F]">
                        Full Legal Name <span className="text-[#DC2626]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={personalForm.name}
                        onChange={(e) => setPersonalForm({ ...personalForm, name: e.target.value })}
                        placeholder="Enter your full name"
                        className="w-full p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="font-semibold text-[#17143F]">
                        Preferred Name
                      </label>
                      <input
                        type="text"
                        value={personalForm.preferredName}
                        onChange={(e) =>
                          setPersonalForm({ ...personalForm, preferredName: e.target.value })
                        }
                        placeholder="Optional nickname"
                        className="w-full p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="font-semibold text-[#17143F]">
                        Account Email (Auth Verified)
                      </label>
                      <input
                        type="email"
                        value={personalForm.email}
                        disabled
                        className="w-full p-2.5 rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] text-[#51607A] cursor-not-allowed"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="font-semibold text-[#17143F]">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={personalForm.phone}
                        onChange={(e) => setPersonalForm({ ...personalForm, phone: e.target.value })}
                        placeholder="e.g. +91 98765 43210"
                        className="w-full p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="font-semibold text-[#17143F]">
                        Current Role / Headline
                      </label>
                      <input
                        type="text"
                        value={personalForm.currentRole}
                        onChange={(e) =>
                          setPersonalForm({ ...personalForm, currentRole: e.target.value })
                        }
                        placeholder="e.g. Senior Backend Engineer"
                        className="w-full p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15"
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <div className="space-y-1.5">
                        <label className="font-semibold text-[#17143F]">City</label>
                        <input
                          type="text"
                          value={personalForm.city}
                          onChange={(e) => setPersonalForm({ ...personalForm, city: e.target.value })}
                          placeholder="City"
                          className="w-full p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] focus:outline-none focus:border-[#6941F5]"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="font-semibold text-[#17143F]">State</label>
                        <input
                          type="text"
                          value={personalForm.state}
                          onChange={(e) => setPersonalForm({ ...personalForm, state: e.target.value })}
                          placeholder="State"
                          className="w-full p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] focus:outline-none focus:border-[#6941F5]"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="font-semibold text-[#17143F]">Country</label>
                        <input
                          type="text"
                          value={personalForm.country}
                          onChange={(e) =>
                            setPersonalForm({ ...personalForm, country: e.target.value })
                          }
                          placeholder="Country"
                          className="w-full p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] focus:outline-none focus:border-[#6941F5]"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1.5 text-xs">
                    <label className="font-semibold text-[#17143F]">
                      Professional Summary / Objective
                    </label>
                    <textarea
                      rows={3}
                      value={personalForm.summary}
                      onChange={(e) => setPersonalForm({ ...personalForm, summary: e.target.value })}
                      placeholder="Summarize your core engineering background, domain strengths, and what problems you solve."
                      className="w-full p-3 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] leading-relaxed focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15"
                    />
                  </div>

                  {/* Links */}
                  <div className="pt-2 border-t border-[#F0ECFF] space-y-3 text-xs">
                    <span className="font-bold text-[#17143F] block">Professional Links</span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-[#51607A] font-medium">LinkedIn URL</label>
                        <input
                          type="url"
                          value={personalForm.linkedin}
                          onChange={(e) =>
                            setPersonalForm({ ...personalForm, linkedin: e.target.value })
                          }
                          placeholder="https://linkedin.com/in/..."
                          className="w-full p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] focus:outline-none focus:border-[#6941F5]"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[#51607A] font-medium">GitHub URL</label>
                        <input
                          type="url"
                          value={personalForm.github}
                          onChange={(e) =>
                            setPersonalForm({ ...personalForm, github: e.target.value })
                          }
                          placeholder="https://github.com/..."
                          className="w-full p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] focus:outline-none focus:border-[#6941F5]"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[#51607A] font-medium">Portfolio URL</label>
                        <input
                          type="url"
                          value={personalForm.portfolio}
                          onChange={(e) =>
                            setPersonalForm({ ...personalForm, portfolio: e.target.value })
                          }
                          placeholder="https://..."
                          className="w-full p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] focus:outline-none focus:border-[#6941F5]"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[#51607A] font-medium">Personal Website</label>
                        <input
                          type="url"
                          value={personalForm.website}
                          onChange={(e) =>
                            setPersonalForm({ ...personalForm, website: e.target.value })
                          }
                          placeholder="https://..."
                          className="w-full p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] focus:outline-none focus:border-[#6941F5]"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={handleResetPersonal}
                      className="px-4 py-2 rounded-full bg-white border border-[#E9E2FF] text-[#51607A] hover:text-[#17143F] text-xs font-semibold cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSaving}
                      className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-semibold cursor-pointer border-none shadow-xs disabled:opacity-50"
                    >
                      <Save className="w-3.5 h-3.5" />
                      <span>{isSaving ? "Saving..." : "Save Changes"}</span>
                    </button>
                  </div>
                </form>
              )}

              {/* 2. CAREER DIRECTION */}
              {activeTab === "career" && (
                <form onSubmit={handleSaveCareer} className="space-y-6 text-xs">
                  <div className="pb-3 border-b border-[#F0ECFF]">
                    <h2 className="text-lg font-bold text-[#17143F] m-0">
                      Career Direction &amp; Target Roles
                    </h2>
                    <p className="text-xs text-[#51607A] m-0 mt-0.5">
                      Define what roles and career domains you are targeting next.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="font-semibold text-[#17143F]">Current Status</label>
                      <select
                        value={careerForm.careerStatus}
                        onChange={(e) =>
                          setCareerForm({ ...careerForm, careerStatus: e.target.value })
                        }
                        className="w-full p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] focus:outline-none focus:border-[#6941F5]"
                      >
                        <option value="">Select status...</option>
                        <option value="Student">Student</option>
                        <option value="Recent Graduate">Recent Graduate</option>
                        <option value="Working Professional">Working Professional</option>
                        <option value="Career Transitioner">Career Transitioner</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="font-semibold text-[#17143F]">Looking For</label>
                      <select
                        value={careerForm.lookingFor}
                        onChange={(e) =>
                          setCareerForm({ ...careerForm, lookingFor: e.target.value })
                        }
                        className="w-full p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] focus:outline-none focus:border-[#6941F5]"
                      >
                        <option value="">Select opportunity type...</option>
                        <option value="Full-time Job">Full-time Job</option>
                        <option value="Internship">Internship</option>
                        <option value="Contract / Freelance">Contract / Freelance</option>
                        <option value="Promotion / Internal Growth">Promotion / Internal Growth</option>
                      </select>
                    </div>
                  </div>

                  {/* Target Roles Tags */}
                  <div className="space-y-2.5">
                    <label className="font-semibold text-[#17143F] block">Target Roles</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newRoleInput}
                        onChange={(e) => setNewRoleInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            handleAddTargetRole();
                          }
                        }}
                        placeholder="e.g. Backend Engineer"
                        className="flex-1 p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] focus:outline-none focus:border-[#6941F5]"
                      />
                      <button
                        type="button"
                        onClick={handleAddTargetRole}
                        className="px-4 py-2 rounded-xl bg-[#FAF8FF] hover:bg-[#F0ECFF] border border-[#E9E2FF] text-[#6941F5] font-semibold cursor-pointer"
                      >
                        Add Role
                      </button>
                    </div>

                    {careerForm.targetRoles.length > 0 ? (
                      <div className="flex flex-wrap gap-2 pt-1">
                        {careerForm.targetRoles.map((role) => (
                          <span
                            key={role}
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF8FF] border border-[#E9E2FF] text-[#17143F] font-medium"
                          >
                            <span>{role}</span>
                            <button
                              type="button"
                              onClick={() => handleRemoveTargetRole(role)}
                              className="text-[#51607A] hover:text-[#DC2626] bg-transparent border-none cursor-pointer p-0"
                              aria-label={`Remove ${role}`}
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="text-[11px] text-[#51607A] m-0">
                        No target roles added yet. Add roles above to guide job matching and career roadmaps.
                      </p>
                    )}
                  </div>

                  {/* Career Interests */}
                  <div className="space-y-2.5">
                    <label className="font-semibold text-[#17143F] block">Career Interests</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newInterestInput}
                        onChange={(e) => setNewInterestInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            handleAddInterest();
                          }
                        }}
                        placeholder="e.g. Distributed Systems, Developer Tooling"
                        className="flex-1 p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] focus:outline-none focus:border-[#6941F5]"
                      />
                      <button
                        type="button"
                        onClick={handleAddInterest}
                        className="px-4 py-2 rounded-xl bg-[#FAF8FF] hover:bg-[#F0ECFF] border border-[#E9E2FF] text-[#6941F5] font-semibold cursor-pointer"
                      >
                        Add Interest
                      </button>
                    </div>

                    {careerForm.careerInterests.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-1">
                        {careerForm.careerInterests.map((item) => (
                          <span
                            key={item}
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF8FF] border border-[#E9E2FF] text-[#17143F] font-medium"
                          >
                            <span>{item}</span>
                            <button
                              type="button"
                              onClick={() => handleRemoveInterest(item)}
                              className="text-[#51607A] hover:text-[#DC2626] bg-transparent border-none cursor-pointer p-0"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      type="submit"
                      disabled={isSaving}
                      className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-semibold cursor-pointer border-none shadow-xs"
                    >
                      <Save className="w-3.5 h-3.5" />
                      <span>Save Career Direction</span>
                    </button>
                  </div>
                </form>
              )}

              {/* 3. SKILLS INVENTORY */}
              {activeTab === "skills" && (
                <div className="space-y-6 text-xs">
                  <div className="pb-3 border-b border-[#F0ECFF]">
                    <h2 className="text-lg font-bold text-[#17143F] m-0">
                      Skills Inventory
                    </h2>
                    <p className="text-xs text-[#51607A] m-0 mt-0.5">
                      Add verified technical, domain, and tool competencies.
                    </p>
                  </div>

                  {/* Add Skill Bar */}
                  <div className="p-4 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
                    <div className="sm:col-span-5 space-y-1">
                      <label className="font-semibold text-[#17143F]">Skill Name</label>
                      <input
                        type="text"
                        value={newSkillInput}
                        onChange={(e) => setNewSkillInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            handleAddSkill();
                          }
                        }}
                        placeholder="e.g. TypeScript, PostgreSQL"
                        className="w-full p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F]"
                      />
                    </div>
                    <div className="sm:col-span-3 space-y-1">
                      <label className="font-semibold text-[#17143F]">Category</label>
                      <select
                        value={newSkillCategory}
                        onChange={(e) => setNewSkillCategory(e.target.value as any)}
                        className="w-full p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F]"
                      >
                        <option value="Technical">Technical</option>
                        <option value="Domain">Domain</option>
                        <option value="Tools">Tools</option>
                        <option value="Languages">Languages</option>
                        <option value="Soft Skills">Soft Skills</option>
                      </select>
                    </div>
                    <div className="sm:col-span-2 space-y-1">
                      <label className="font-semibold text-[#17143F]">Level</label>
                      <select
                        value={newSkillProficiency}
                        onChange={(e) => setNewSkillProficiency(e.target.value as any)}
                        className="w-full p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F]"
                      >
                        <option value="Beginner">Beginner</option>
                        <option value="Intermediate">Intermediate</option>
                        <option value="Advanced">Advanced</option>
                        <option value="Expert">Expert</option>
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <button
                        type="button"
                        onClick={handleAddSkill}
                        className="w-full py-2.5 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white font-semibold cursor-pointer border-none"
                      >
                        Add
                      </button>
                    </div>
                  </div>

                  {skillsList.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {skillsList.map((skill, idx) => (
                        <div
                          key={`${skill.name}-${idx}`}
                          className="p-3 rounded-xl bg-white border border-[#E9E2FF] flex items-center justify-between gap-2"
                        >
                          <div>
                            <div className="font-bold text-[#17143F]">{skill.name}</div>
                            <div className="text-[11px] text-[#51607A]">
                              {skill.category} · {skill.proficiency}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleRemoveSkill(idx)}
                            className="p-1.5 rounded-lg text-[#51607A] hover:text-[#DC2626] hover:bg-[#FEF2F2] bg-transparent border-none cursor-pointer"
                            aria-label={`Remove ${skill.name}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-6 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] text-center space-y-2">
                      <p className="font-semibold text-[#17143F] m-0">No skills added yet</p>
                      <p className="text-[11px] text-[#51607A] m-0">
                        Add your technical stack or upload a resume in the ATS Analyzer to auto-populate skills.
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* 4. EDUCATION */}
              {activeTab === "education" && (
                <div className="space-y-6 text-xs">
                  <div className="flex items-center justify-between pb-3 border-b border-[#F0ECFF]">
                    <div>
                      <h2 className="text-lg font-bold text-[#17143F] m-0">
                        Academic Qualifications
                      </h2>
                      <p className="text-xs text-[#51607A] m-0 mt-0.5">
                        Degrees, diplomas, and educational institutions.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowAddEdu(!showAddEdu)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#6941F5] text-white font-semibold cursor-pointer border-none"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Education</span>
                    </button>
                  </div>

                  {showAddEdu && (
                    <form
                      onSubmit={handleAddEducation}
                      className="p-4 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] space-y-3"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          required
                          placeholder="Degree (e.g. B.Tech, M.Sc)"
                          value={eduDraft.degree}
                          onChange={(e) => setEduDraft({ ...eduDraft, degree: e.target.value })}
                          className="p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F]"
                        />
                        <input
                          type="text"
                          placeholder="Field of Study (e.g. Computer Science)"
                          value={eduDraft.field}
                          onChange={(e) => setEduDraft({ ...eduDraft, field: e.target.value })}
                          className="p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F]"
                        />
                        <input
                          type="text"
                          required
                          placeholder="Institution / University"
                          value={eduDraft.institution}
                          onChange={(e) => setEduDraft({ ...eduDraft, institution: e.target.value })}
                          className="p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F]"
                        />
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="text"
                            placeholder="Graduation Year"
                            value={eduDraft.year}
                            onChange={(e) => setEduDraft({ ...eduDraft, year: e.target.value })}
                            className="p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F]"
                          />
                          <input
                            type="text"
                            placeholder="GPA / %"
                            value={eduDraft.gpa}
                            onChange={(e) => setEduDraft({ ...eduDraft, gpa: e.target.value })}
                            className="p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F]"
                          />
                        </div>
                      </div>
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setShowAddEdu(false)}
                          className="px-3.5 py-1.5 rounded-full bg-white border border-[#E9E2FF] text-[#51607A] font-semibold cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-4 py-1.5 rounded-full bg-[#6941F5] text-white font-semibold cursor-pointer border-none"
                        >
                          Save Entry
                        </button>
                      </div>
                    </form>
                  )}

                  {educationList.length > 0 ? (
                    <div className="space-y-3">
                      {educationList.map((edu, idx) => (
                        <div
                          key={idx}
                          className="p-4 rounded-xl bg-white border border-[#E9E2FF] flex items-start justify-between gap-4"
                        >
                          <div>
                            <div className="font-bold text-sm text-[#17143F]">
                              {edu.degree} {edu.field ? `in ${edu.field}` : ""}
                            </div>
                            <div className="text-xs text-[#51607A] mt-0.5">
                              {edu.institution}
                            </div>
                            {(edu.year || edu.gpa) && (
                              <div className="text-[11px] text-[#6941F5] font-mono mt-1">
                                {[edu.year && `Class of ${edu.year}`, edu.gpa && `Grade: ${edu.gpa}`]
                                  .filter(Boolean)
                                  .join(" · ")}
                              </div>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => handleRemoveEducation(idx)}
                            className="p-1.5 rounded-lg text-[#51607A] hover:text-[#DC2626] hover:bg-[#FEF2F2] bg-transparent border-none cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-6 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] text-center space-y-2">
                      <p className="font-semibold text-[#17143F] m-0">No education entries recorded</p>
                      <p className="text-[11px] text-[#51607A] m-0">
                        Click &ldquo;Add Education&rdquo; above or import your academic history from a resume upload.
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* 5. WORK EXPERIENCE */}
              {activeTab === "experience" && (
                <div className="space-y-6 text-xs">
                  <div className="flex items-center justify-between pb-3 border-b border-[#F0ECFF]">
                    <div>
                      <h2 className="text-lg font-bold text-[#17143F] m-0">
                        Work Experience
                      </h2>
                      <p className="text-xs text-[#51607A] m-0 mt-0.5">
                        Roles, internships, and verified responsibilities.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowAddExp(!showAddExp)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#6941F5] text-white font-semibold cursor-pointer border-none"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Role</span>
                    </button>
                  </div>

                  {showAddExp && (
                    <form
                      onSubmit={handleAddExperience}
                      className="p-4 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] space-y-3"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          required
                          placeholder="Role / Job Title"
                          value={expDraft.title}
                          onChange={(e) => setExpDraft({ ...expDraft, title: e.target.value })}
                          className="p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F]"
                        />
                        <input
                          type="text"
                          required
                          placeholder="Company / Organization"
                          value={expDraft.company}
                          onChange={(e) => setExpDraft({ ...expDraft, company: e.target.value })}
                          className="p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F]"
                        />
                        <input
                          type="text"
                          placeholder="Duration (e.g. Jan 2024 – Present)"
                          value={expDraft.duration}
                          onChange={(e) => setExpDraft({ ...expDraft, duration: e.target.value })}
                          className="p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F]"
                        />
                        <input
                          type="text"
                          placeholder="Location"
                          value={expDraft.location}
                          onChange={(e) => setExpDraft({ ...expDraft, location: e.target.value })}
                          className="p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F]"
                        />
                      </div>
                      <textarea
                        rows={3}
                        placeholder="Key accomplishments (one bullet per line)..."
                        value={expDraft.bulletsText}
                        onChange={(e) => setExpDraft({ ...expDraft, bulletsText: e.target.value })}
                        className="w-full p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F]"
                      />
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setShowAddExp(false)}
                          className="px-3.5 py-1.5 rounded-full bg-white border border-[#E9E2FF] text-[#51607A] font-semibold cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-4 py-1.5 rounded-full bg-[#6941F5] text-white font-semibold cursor-pointer border-none"
                        >
                          Save Role
                        </button>
                      </div>
                    </form>
                  )}

                  {experienceList.length > 0 ? (
                    <div className="space-y-3">
                      {experienceList.map((exp, idx) => (
                        <div
                          key={idx}
                          className="p-4 rounded-xl bg-white border border-[#E9E2FF] space-y-2"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <div className="font-bold text-sm text-[#17143F]">
                                {exp.title}
                              </div>
                              <div className="text-xs text-[#51607A]">
                                {exp.company}
                                {exp.duration ? ` · ${exp.duration}` : ""}
                                {exp.location ? ` · ${exp.location}` : ""}
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleRemoveExperience(idx)}
                              className="p-1.5 rounded-lg text-[#51607A] hover:text-[#DC2626] hover:bg-[#FEF2F2] bg-transparent border-none cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          {exp.bullets && exp.bullets.length > 0 && (
                            <ul className="list-disc list-inside space-y-1 text-[11px] text-[#51607A] m-0">
                              {exp.bullets.map((b, bIdx) => (
                                <li key={bIdx}>{b}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-6 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] text-center space-y-2">
                      <p className="font-semibold text-[#17143F] m-0">No work experience added yet</p>
                      <p className="text-[11px] text-[#51607A] m-0">
                        Add past positions or internships to tailor your resumes and job match scores.
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Preserved Guided Setup Stepper Modal */}
      <ProfileSetupStepperModal
        isOpen={showWizardModal}
        onClose={() => setShowWizardModal(false)}
      />
    </HirevixAppShell>
  );
}

export default UserProfileWorkspace;

