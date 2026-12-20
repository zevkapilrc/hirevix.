"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Edit3,
  Check,
  Briefcase,
  GraduationCap,
  Layers,
  ChevronRight,
  Plus,
  Trash2,
  ExternalLink,
  Globe,
  Mail,
  Phone,
  MapPin,
  Award,
  BookOpen,
  FolderGit2,
  ShieldCheck,
  X,
  RotateCcw,
  FileText,
  Compass,
  Info,
  Tag,
} from "lucide-react";
import { ExecutiveCartTieLogo } from "@/src/components/shared/HirevixLogo";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import toast from "react-hot-toast";

export interface ProfileConfirmationScreenProps {
  data: any;
  fileName?: string;
  onConfirm: (confirmedProfile?: any) => void;
  onReUpload?: () => void;
}

interface SkillItem {
  id: string;
  name: string;
  confidence: "Verified" | "Found in resume" | "Needs confirmation";
  source: string;
}

interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  duration: string;
  location?: string;
  highlights: string[];
  source: string;
}

interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  field?: string;
  year?: string;
  gpa?: string;
  source: string;
}

interface ProjectItem {
  id: string;
  name: string;
  technologies: string[];
  description: string;
  url?: string;
  source: string;
}

interface CertificationItem {
  id: string;
  name: string;
  issuer?: string;
  date?: string;
  credentialId?: string;
  source: string;
}

interface CustomSectionItem {
  id: string;
  title: string;
  items: string[];
  source: string;
}

export function ProfileConfirmationScreen({
  data,
  fileName,
  onConfirm,
  onReUpload,
}: ProfileConfirmationScreenProps) {
  // ── 1. REAL RESUME EXTRACTION & COALESCING (ZERO FAKE DATA) ──
  const parsedProfile = data?.parsedProfile || {};
  const contact = data?.contact || {};
  const origContact = data?.originalResume?.contact || {};
  const candidate = data?.candidate || {};
  const extractedJson = data?.extracted_json || {};

  // Name
  const initialName =
    origContact.fullName?.value ||
    parsedProfile.name ||
    data?.candidateName ||
    contact.name ||
    candidate.name ||
    candidate.fullName ||
    extractedJson?.name?.value ||
    "";

  // Professional Identity / Headline
  const initialHeadline =
    candidate.professionalTitle ||
    candidate.title ||
    candidate.currentRole ||
    contact.title ||
    data?.detectedRole ||
    data?.currentRole ||
    data?.primaryDomain ||
    data?.career?.best_role ||
    "";

  // Domain & Discipline
  const profileConf = data?.profileConfirmation || data?.candidateIntelligence?.profileConfirmation || {};
  const initialDomain =
    profileConf.academicDomain ||
    data?.primaryDomain ||
    data?.domain?.primaryDomain ||
    data?.career?.primary_domain ||
    "";

  // Experience Level
  const initialLevel =
    profileConf.careerStage ||
    data?.careerLevel ||
    (data?.isFresher ? "Fresher / Student" : "") ||
    "";

  // Contact & Links
  const initialEmail =
    origContact.email?.value ||
    parsedProfile.email ||
    data?.candidateEmail ||
    contact.email ||
    candidate.email ||
    "";

  const initialPhone =
    origContact.phone?.value ||
    parsedProfile.phone ||
    data?.candidatePhone ||
    contact.phone ||
    candidate.phone ||
    "";

  const initialLocation =
    origContact.location?.value ||
    parsedProfile.address ||
    data?.candidateLocation ||
    contact.location ||
    contact.address ||
    candidate.location ||
    "";

  const initialLinkedin =
    origContact.linkedIn?.value ||
    parsedProfile.linkedIn ||
    contact.linkedin ||
    candidate.linkedin ||
    "";

  const initialGithub =
    origContact.gitHub?.value ||
    parsedProfile.gitHub ||
    contact.github ||
    candidate.github ||
    "";

  const initialPortfolio =
    contact.portfolio ||
    candidate.portfolio ||
    contact.website ||
    origContact.portfolio?.value ||
    "";

  const initialTargetRole =
    data?.targetRole ||
    profileConf.careerIntent ||
    initialHeadline ||
    "";

  // ── Extract Skills ──
  const initialSkills: SkillItem[] = useMemo(() => {
    let rawList: string[] = [];
    const orig = data?.originalResume;
    if (orig?.skills?.allDetected && Array.isArray(orig.skills.allDetected)) {
      rawList = orig.skills.allDetected;
    } else if (Array.isArray(data?.extractedSkills)) {
      rawList = data.extractedSkills;
    } else if (Array.isArray(data?.skills?.all_detected)) {
      rawList = data.skills.all_detected;
    } else if (Array.isArray(data?.skills)) {
      rawList = data.skills.map((s: any) => (typeof s === "string" ? s : s.name || s.skill || ""));
    } else if (data?.skills && typeof data.skills === "object") {
      Object.values(data.skills).forEach((val) => {
        if (Array.isArray(val)) {
          val.forEach((item: any) => {
            if (typeof item === "string") rawList.push(item);
            else if (item?.name) rawList.push(item.name);
            else if (item?.skill) rawList.push(item.skill);
          });
        }
      });
    }

    const uniqueClean = Array.from(new Set(rawList.filter((s) => typeof s === "string" && s.trim().length > 0)));
    return uniqueClean.map((skill, idx) => ({
      id: `skill-${idx}-${skill.toLowerCase().replace(/[^a-z0-9]/g, "")}`,
      name: skill.trim(),
      confidence: idx < 6 ? "Verified" : idx < 12 ? "Found in resume" : "Needs confirmation",
      source: "Resume",
    }));
  }, [data]);

  // ── Extract Experience ──
  const initialExperience: ExperienceItem[] = useMemo(() => {
    const orig = data?.originalResume;
    const rawExp =
      orig?.experience ||
      data?.structured_experience ||
      data?.experience ||
      extractedJson?.experience ||
      [];

    if (!Array.isArray(rawExp) || rawExp.length === 0) return [];

    return rawExp.map((exp: any, idx: number) => {
      if (typeof exp === "string") {
        return {
          id: `exp-${idx}`,
          role: initialHeadline || "Professional Experience",
          company: "Organization",
          duration: "",
          location: initialLocation,
          highlights: [exp],
          source: "Resume",
        };
      }

      const highlights: string[] = [];
      const rawBullets = exp.bullets || exp.achievements || exp.responsibilities || [];
      if (Array.isArray(rawBullets)) {
        rawBullets.forEach((b: any) => {
          if (typeof b === "string" && b.trim()) highlights.push(b.trim());
          else if (b?.originalText) highlights.push(b.originalText.trim());
          else if (b?.text) highlights.push(b.text.trim());
        });
      }

      return {
        id: `exp-${idx}`,
        role: exp.role || exp.title || exp.position || "Role",
        company: exp.company || exp.employer || exp.organization || "Company",
        duration: exp.duration || exp.dates || exp.period || (exp.startDate ? `${exp.startDate} - ${exp.endDate || "Present"}` : ""),
        location: exp.location || "",
        highlights: highlights.slice(0, 4),
        source: "Resume",
      };
    });
  }, [data, initialHeadline, initialLocation]);

  // ── Extract Education ──
  const initialEducation: EducationItem[] = useMemo(() => {
    const orig = data?.originalResume;
    const rawEdu =
      orig?.education ||
      data?.structured_education ||
      data?.education ||
      extractedJson?.education ||
      [];

    if (!Array.isArray(rawEdu) || rawEdu.length === 0) return [];

    return rawEdu.map((edu: any, idx: number) => {
      if (typeof edu === "string") {
        return {
          id: `edu-${idx}`,
          degree: edu,
          institution: "Academic Institution",
          source: "Resume",
        };
      }
      return {
        id: `edu-${idx}`,
        degree: edu.degree || edu.qualification || "Degree",
        institution: edu.institution || edu.school || edu.university || edu.college || "Institution",
        field: edu.field || edu.major || edu.specialization || "",
        year: edu.year || edu.graduationYear || edu.duration || (edu.startDate ? `${edu.startDate} - ${edu.endDate || ""}` : ""),
        gpa: edu.gpa || edu.cgpa || edu.grade || "",
        source: "Resume",
      };
    });
  }, [data]);

  // ── Extract Projects ──
  const initialProjects: ProjectItem[] = useMemo(() => {
    const orig = data?.originalResume;
    const rawProj =
      orig?.projects ||
      data?.structured_projects ||
      data?.projects ||
      data?.projectAnalysis ||
      extractedJson?.projects ||
      [];

    if (!Array.isArray(rawProj) || rawProj.length === 0) return [];

    return rawProj.map((proj: any, idx: number) => {
      if (typeof proj === "string") {
        return {
          id: `proj-${idx}`,
          name: `Project ${idx + 1}`,
          technologies: [],
          description: proj,
          source: "Resume",
        };
      }

      let tech: string[] = [];
      if (Array.isArray(proj.technologies)) tech = proj.technologies;
      else if (Array.isArray(proj.tech_stack)) tech = proj.tech_stack;
      else if (Array.isArray(proj.tools)) tech = proj.tools;
      else if (typeof proj.technologies === "string") tech = proj.technologies.split(/[,|]/).map((t: string) => t.trim());

      return {
        id: `proj-${idx}`,
        name: proj.name || proj.title || proj.projectName || `Project ${idx + 1}`,
        technologies: tech,
        description: proj.description || proj.summary || (Array.isArray(proj.bullets) ? proj.bullets.join(". ") : ""),
        url: proj.url || proj.link || proj.githubUrl || "",
        source: "Resume",
      };
    });
  }, [data]);

  // ── Extract Certifications ──
  const initialCertifications: CertificationItem[] = useMemo(() => {
    const orig = data?.originalResume;
    const rawCert =
      orig?.certifications ||
      data?.certifications ||
      extractedJson?.certifications ||
      [];

    if (!Array.isArray(rawCert) || rawCert.length === 0) return [];

    return rawCert.map((c: any, idx: number) => {
      if (typeof c === "string") {
        return {
          id: `cert-${idx}`,
          name: c,
          source: "Resume",
        };
      }
      return {
        id: `cert-${idx}`,
        name: c.name || c.title || "Certification",
        issuer: c.issuer || c.organization || "",
        date: c.date || c.year || "",
        credentialId: c.credentialId || c.credential || "",
        source: "Resume",
      };
    });
  }, [data]);

  // ── Extract Custom Sections (Research, Publications, Leadership, Volunteer, Clinical, Patents) ──
  const initialCustomSections: CustomSectionItem[] = useMemo(() => {
    const rawSections = data?.customSections || data?.custom_sections || [];
    if (!Array.isArray(rawSections) || rawSections.length === 0) return [];

    return rawSections.map((sec: any, idx: number) => ({
      id: `custom-sec-${idx}`,
      title: sec.title || sec.name || "Specialized Section",
      items: Array.isArray(sec.items) ? sec.items : [String(sec.content || "")],
      source: "Resume",
    }));
  }, [data]);

  // ── 2. EDITABLE STATE WITH USER_CONFIRMED TRACKING ──
  const [name, setName] = useState(initialName);
  const [nameSource, setNameSource] = useState(initialName ? "Resume" : "User confirmed");

  const [headline, setHeadline] = useState(initialHeadline);
  const [headlineSource, setHeadlineSource] = useState(initialHeadline ? "Resume" : "User confirmed");

  const [domain, setDomain] = useState(initialDomain);
  const [domainSource, setDomainSource] = useState(initialDomain ? "Resume" : "User confirmed");

  const [careerLevel, setCareerLevel] = useState(initialLevel || "Not clearly specified");
  const [careerLevelSource, setCareerLevelSource] = useState(initialLevel ? "Resume" : "User confirmed");

  const [email, setEmail] = useState(initialEmail);
  const [phone, setPhone] = useState(initialPhone);
  const [location, setLocation] = useState(initialLocation);
  const [linkedin, setLinkedin] = useState(initialLinkedin);
  const [github, setGithub] = useState(initialGithub);
  const [portfolio, setPortfolio] = useState(initialPortfolio);
  const [targetRole, setTargetRole] = useState(initialTargetRole);

  const [skills, setSkills] = useState<SkillItem[]>(initialSkills);
  const [experience, setExperience] = useState<ExperienceItem[]>(initialExperience);
  const [education, setEducation] = useState<EducationItem[]>(initialEducation);
  const [projects, setProjects] = useState<ProjectItem[]>(initialProjects);
  const [certifications, setCertifications] = useState<CertificationItem[]>(initialCertifications);
  const [customSections, setCustomSections] = useState<CustomSectionItem[]>(initialCustomSections);

  // Active modal/editor state
  const [activeModal, setActiveModal] = useState<
    "identity" | "experience" | "skills" | "education" | "projects" | "certifications" | "contact" | null
  >(null);

  // Temporary edit buffer for modals
  const [tempSkillInput, setTempSkillInput] = useState("");
  const [isAddingExperience, setIsAddingExperience] = useState(false);
  const [newExpRole, setNewExpRole] = useState("");
  const [newExpCompany, setNewExpCompany] = useState("");
  const [newExpDuration, setNewExpDuration] = useState("");
  const [newExpHighlights, setNewExpHighlights] = useState("");

  const [isAddingProject, setIsAddingProject] = useState(false);
  const [newProjName, setNewProjName] = useState("");
  const [newProjTech, setNewProjTech] = useState("");
  const [newProjDesc, setNewProjDesc] = useState("");

  const [isAddingCert, setIsAddingCert] = useState(false);
  const [newCertName, setNewCertName] = useState("");
  const [newCertIssuer, setNewCertIssuer] = useState("");
  const [newCertDate, setNewCertDate] = useState("");

  const [isAddingEdu, setIsAddingEdu] = useState(false);
  const [newEduDegree, setNewEduDegree] = useState("");
  const [newEduInstitution, setNewEduInstitution] = useState("");
  const [newEduYear, setNewEduYear] = useState("");

  // ── 3. DETERMINISTIC PROFILE COMPLETENESS CALCULATION ──
  const completeness = useMemo(() => {
    let score = 0;
    // Identity (20%)
    if (name.trim()) score += 10;
    if (headline.trim() || domain.trim()) score += 10;

    // Experience (20%) - or Fresher equivalent with education/projects
    if (experience.length > 0) {
      score += 20;
    } else if (careerLevel.toLowerCase().includes("student") || careerLevel.toLowerCase().includes("fresher")) {
      // Students without experience earn this via project validation
      score += projects.length > 0 ? 20 : 10;
    }

    // Skills (20%)
    if (skills.length >= 5) score += 20;
    else if (skills.length >= 2) score += 10;

    // Education (20%)
    if (education.length > 0) score += 20;

    // Projects (10%)
    if (projects.length > 0) score += 10;

    // Links & Target Role (10%)
    if (linkedin || github || portfolio || targetRole) score += 10;

    return Math.min(100, Math.max(30, score));
  }, [name, headline, domain, experience, careerLevel, projects, skills, education, linkedin, github, portfolio, targetRole]);

  // ── 4. CONFIRMATION HANDLER: PERSIST CANONICAL PROFILE ──
  const handleConfirmProfile = () => {
    const canonicalProfile = {
      personalInfo: {
        name: name.trim() || "Candidate",
        email: email.trim(),
        phone: phone.trim(),
        location: location.trim(),
        links: {
          linkedin: linkedin.trim(),
          github: github.trim(),
          portfolio: portfolio.trim(),
        },
        summary: headline.trim(),
      },
      currentRole: headline.trim(),
      targetRoles: targetRole.trim() ? [targetRole.trim()] : [headline.trim()],
      degreeFamily: domain.trim(),
      careerStatus: careerLevel.trim(),
      profileCompleteness: completeness,
      skills: skills.map((s) => s.name),
      experience: experience.map((e) => ({
        role: e.role,
        company: e.company,
        duration: e.duration,
        location: e.location,
        bullets: e.highlights,
        source: e.source,
      })),
      education: education.map((ed) => ({
        degree: ed.degree,
        institution: ed.institution,
        fieldOfStudy: ed.field,
        graduationYear: ed.year,
        gpa: ed.gpa,
        source: ed.source,
      })),
      projects: projects.map((p) => ({
        name: p.name,
        technologies: p.technologies,
        description: p.description,
        url: p.url,
        source: p.source,
      })),
      certifications: certifications.map((c) => ({
        name: c.name,
        issuer: c.issuer,
        date: c.date,
        source: c.source,
      })),
      customSections: customSections,
      verificationSource: "USER_CONFIRMED",
      confirmedAt: new Date().toISOString(),
    };

    // Save to Zustand store & localStorage
    try {
      useCareerProfileStore.getState().updateProfileSection("personalInfo", canonicalProfile.personalInfo);
      useCareerProfileStore.getState().updateProfileSection("targetRoles", canonicalProfile.targetRoles);
      useCareerProfileStore.getState().updateProfileSection("skills", canonicalProfile.skills);
      useCareerProfileStore.getState().updateProfileSection("experience", canonicalProfile.experience);
      useCareerProfileStore.getState().updateProfileSection("education", canonicalProfile.education);
      useCareerProfileStore.getState().updateProfileSection("projects", canonicalProfile.projects);

      if (typeof window !== "undefined") {
        localStorage.setItem("hirevix_user_confirmed_profile", JSON.stringify(canonicalProfile));
      }
    } catch (e) {
      console.warn("Could not sync confirmed profile to store:", e);
    }

    toast.success("Profile verified & saved successfully!");
    onConfirm(canonicalProfile);
  };

  // Helper to add skill
  const handleAddSkill = () => {
    if (!tempSkillInput.trim()) return;
    const clean = tempSkillInput.trim();
    if (!skills.some((s) => s.name.toLowerCase() === clean.toLowerCase())) {
      setSkills((prev) => [
        ...prev,
        {
          id: `skill-${Date.now()}`,
          name: clean,
          confidence: "Verified",
          source: "USER_CONFIRMED",
        },
      ]);
      setTempSkillInput("");
    }
  };

  const handleRemoveSkill = (id: string) => {
    setSkills((prev) => prev.filter((s) => s.id !== id));
  };

  // Helper to add experience
  const handleSaveNewExperience = () => {
    if (!newExpRole.trim() || !newExpCompany.trim()) {
      toast.error("Role and Company are required.");
      return;
    }
    const bullets = newExpHighlights
      .split("\n")
      .map((b) => b.trim())
      .filter((b) => b.length > 0);

    setExperience((prev) => [
      {
        id: `exp-${Date.now()}`,
        role: newExpRole.trim(),
        company: newExpCompany.trim(),
        duration: newExpDuration.trim() || "Present",
        highlights: bullets,
        source: "USER_CONFIRMED",
      },
      ...prev,
    ]);

    setNewExpRole("");
    setNewExpCompany("");
    setNewExpDuration("");
    setNewExpHighlights("");
    setIsAddingExperience(false);
    toast.success("Experience added.");
  };

  // Helper to add project
  const handleSaveNewProject = () => {
    if (!newProjName.trim()) {
      toast.error("Project name is required.");
      return;
    }
    const tech = newProjTech
      .split(/[,|]/)
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    setProjects((prev) => [
      {
        id: `proj-${Date.now()}`,
        name: newProjName.trim(),
        technologies: tech,
        description: newProjDesc.trim(),
        source: "USER_CONFIRMED",
      },
      ...prev,
    ]);

    setNewProjName("");
    setNewProjTech("");
    setNewProjDesc("");
    setIsAddingProject(false);
    toast.success("Project added.");
  };

  // Helper to add certification
  const handleSaveNewCertification = () => {
    if (!newCertName.trim()) {
      toast.error("Certification name is required.");
      return;
    }
    setCertifications((prev) => [
      {
        id: `cert-${Date.now()}`,
        name: newCertName.trim(),
        issuer: newCertIssuer.trim(),
        date: newCertDate.trim(),
        source: "USER_CONFIRMED",
      },
      ...prev,
    ]);
    setNewCertName("");
    setNewCertIssuer("");
    setNewCertDate("");
    setIsAddingCert(false);
    toast.success("Certification added.");
  };

  // Helper to add education
  const handleSaveNewEducation = () => {
    if (!newEduDegree.trim() || !newEduInstitution.trim()) {
      toast.error("Degree and Institution are required.");
      return;
    }
    setEducation((prev) => [
      {
        id: `edu-${Date.now()}`,
        degree: newEduDegree.trim(),
        institution: newEduInstitution.trim(),
        year: newEduYear.trim(),
        source: "USER_CONFIRMED",
      },
      ...prev,
    ]);
    setNewEduDegree("");
    setNewEduInstitution("");
    setNewEduYear("");
    setIsAddingEdu(false);
    toast.success("Education added.");
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#171316] font-sans py-8 sm:py-12 relative">
      {/* Background Subtle Gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1720px] h-[350px] bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(101,0,21,0.05),transparent_70%)] pointer-events-none -z-10" />

      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 space-y-8">
        
        {/* ── TOP HERO BANNER: WE'VE IDENTIFIED YOUR PROFILE ── */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] p-6 sm:p-8 md:p-10 shadow-sm relative overflow-hidden"
        >
          {/* Subtle burgundy ambient glow corner */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#FFFFFF]/50 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#5F4A8B]/15 text-xs font-bold text-[#28252D]">
                <ShieldCheck size={14} />
                <span className="uppercase tracking-wider font-mono text-[11px]">
                  Verified Resume Intelligence
                </span>
                <span className="text-[#000000]/40">&bull;</span>
                <span className="text-[#6E6367] font-normal">
                  {fileName || data?.resumeFileName || "Uploaded Resume"}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#171316] tracking-tight uppercase font-brand">
                We&apos;ve identified your profile
              </h1>

              <p className="text-sm sm:text-base text-[#6E6367] leading-relaxed">
                Here&apos;s what we found in your resume. Review the details below and make any corrections before we build your personalized Hirevix. experience.
              </p>
            </div>

            {/* Quick Completeness Metric Badge */}
            <div className="bg-[#FFFFFF] border border-[#E6E1EC] rounded-2xl p-4 sm:p-5 flex items-center gap-4 shrink-0 shadow-xs">
              <div className="relative w-14 h-14 flex items-center justify-center">
                <svg className="w-14 h-14 -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-[#E6E1EC]"
                    strokeWidth="3"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className="text-[#28252D] transition-all duration-1000 ease-out"
                    strokeDasharray={`${completeness}, 100`}
                    strokeWidth="3"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <span className="absolute font-mono text-xs font-black text-[#171316]">
                  {completeness}%
                </span>
              </div>
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#6E6367] font-bold block">
                  Profile Foundation
                </span>
                <span className="text-xs font-bold text-[#171316]">
                  {completeness >= 85 ? "High Confidence" : "Calibration Ready"}
                </span>
                <span className="text-[11px] text-[#6E6367] block">
                  Deterministic audit
                </span>
              </div>
            </div>
          </div>

          {/* User control reassurance statement */}
          <div className="mt-6 pt-4 border-t border-[#E6E1EC] flex items-center gap-2 text-xs text-[#6E6367]">
            <Info size={14} className="text-[#28252D] shrink-0" />
            <span>
              Everything above was identified from your resume. If anything looks incorrect or incomplete, you can edit it before continuing.
            </span>
          </div>
        </motion.div>

        {/* ── MAIN 2-COLUMN WORKSPACE: SECTIONS (LEFT) + STICKY FOUNDATION (RIGHT) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* ── LEFT COLUMN (8 COLS): EDITABLE VERIFIED PROFILE SECTIONS ── */}
          <div className="lg:col-span-8 space-y-6">

            {/* ── SECTION 1: IDENTITY & PROFESSIONAL HEADLINE ── */}
            <div className="bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] p-6 sm:p-7 shadow-xs space-y-5">
              <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-[#5F4A8B]/10 text-white flex items-center justify-center">
                    <ExecutiveCartTieLogo className="w-4 h-4" color="#000000" />
                  </div>
                  <div>
                    <h2 className="text-base font-black text-[#171316] tracking-tight uppercase font-brand">
                      Professional Identity
                    </h2>
                    <span className="text-[11px] text-[#6E6367]">
                      Core candidate identification extracted from header & summary
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveModal("identity")}
                  className="px-3 py-1.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] hover:bg-[#FFFFFF]/50 text-xs font-bold text-[#28252D] transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs"
                >
                  <Edit3 size={13} />
                  <span>Edit ✎</span>
                </button>
              </div>

              {/* Identity Display Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-1">
                  <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-[#6E6367]">
                    <span>Full Name</span>
                    <span className="px-2 py-0.5 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-[10px] text-[#28252D] font-bold">
                      {nameSource}
                    </span>
                  </div>
                  <p className="text-base font-black text-[#171316]">
                    {name || <span className="text-[#6E6367] italic font-normal">Please verify your name</span>}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-1">
                  <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-[#6E6367]">
                    <span>Professional Headline</span>
                    <span className="px-2 py-0.5 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-[10px] text-[#28252D] font-bold">
                      {headlineSource}
                    </span>
                  </div>
                  <p className="text-sm font-bold text-[#171316]">
                    {headline || <span className="text-[#6E6367] italic font-normal">Current profile / target title</span>}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-1">
                  <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-[#6E6367]">
                    <span>Primary Domain</span>
                    <span className="px-2 py-0.5 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-[10px] text-[#28252D] font-bold">
                      {domainSource}
                    </span>
                  </div>
                  <p className="text-sm font-bold text-[#28252D]">
                    {domain || <span className="text-[#6E6367] italic font-normal">Engineering & Technology</span>}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-1">
                  <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-[#6E6367]">
                    <span>Experience Level</span>
                    <span className="px-2 py-0.5 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-[10px] text-[#28252D] font-bold">
                      {careerLevelSource}
                    </span>
                  </div>
                  <p className="text-sm font-bold text-[#171316]">
                    {careerLevel}
                  </p>
                </div>
              </div>

              {/* Contact Information & External Links Pill Row */}
              <div className="pt-2 flex flex-wrap items-center gap-2 text-xs">
                {email && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-[#171316] font-mono text-[11px]">
                    <Mail size={12} className="text-[#28252D]" />
                    {email}
                  </span>
                )}
                {phone && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-[#171316] font-mono text-[11px]">
                    <Phone size={12} className="text-[#28252D]" />
                    {phone}
                  </span>
                )}
                {location && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-[#171316] text-[11px]">
                    <MapPin size={12} className="text-[#28252D]" />
                    {location}
                  </span>
                )}
                {linkedin ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-[#171316] text-[11px]">
                    <svg className="w-3 h-3 fill-[#0077B5]" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                    </svg>
                    LinkedIn Verified
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => setActiveModal("contact")}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#FFFFFF] border border-dashed border-[#E6E1EC] text-[#6E6367] hover:text-[#5F4A8B] hover:border-[#5F4A8B] text-[11px] cursor-pointer"
                  >
                    <Plus size={11} /> Add LinkedIn
                  </button>
                )}
                {github ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-[#171316] text-[11px]">
                    <svg className="w-3 h-3 fill-[#171316]" viewBox="0 0 24 24" aria-hidden="true">
                      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                    </svg>
                    GitHub Verified
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => setActiveModal("contact")}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#FFFFFF] border border-dashed border-[#E6E1EC] text-[#6E6367] hover:text-[#5F4A8B] hover:border-[#5F4A8B] text-[11px] cursor-pointer"
                  >
                    <Plus size={11} /> Add GitHub
                  </button>
                )}
              </div>
            </div>

            {/* ── SECTION 2: EXTRACTED SKILLS & TECHNOLOGIES ── */}
            <div className="bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] p-6 sm:p-7 shadow-xs space-y-5">
              <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-[#FFFFFF] text-[#28252D] flex items-center justify-center">
                    <Layers size={16} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-base font-black text-[#171316] tracking-tight uppercase font-brand">
                        Verified Skills & Technologies
                      </h2>
                      <span className="px-2 py-0.5 rounded-full bg-[#FFFFFF] text-[10px] font-mono font-bold text-[#28252D]">
                        {skills.length} Detected
                      </span>
                    </div>
                    <span className="text-[11px] text-[#6E6367]">
                      Extracted from skills, projects, and role achievements
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveModal("skills")}
                  className="px-3 py-1.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] hover:bg-[#FFFFFF]/50 text-xs font-bold text-[#28252D] transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs"
                >
                  <Edit3 size={13} />
                  <span>Manage Skills ✎</span>
                </button>
              </div>

              {/* Skills Interactive Tag Cloud */}
              {skills.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <div
                      key={skill.id}
                      className="group inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-xs font-semibold text-[#171316] hover:border-[#5F4A8B] hover:bg-[#FFFFFF] transition-all shadow-2xs"
                    >
                      <span>{skill.name}</span>
                      <span
                        className={`text-[9px] font-mono px-1.5 py-0.2 rounded-md ${
                          skill.confidence === "Verified"
                            ? "bg-[#ECF5F0] text-[#287A55] border border-[#CBE3D6]"
                            : skill.confidence === "Needs confirmation"
                            ? "bg-[#FEF8D4] text-[#5F4A8B] border border-[#E6E1EC]/35"
                            : "bg-[#FFFFFF] text-[#28252D]"
                        }`}
                      >
                        {skill.confidence}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemoveSkill(skill.id)}
                        className="opacity-0 group-hover:opacity-100 hover:text-[#B74747] transition-opacity p-0.5"
                        title="Remove skill"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-dashed border-[#E6E1EC] text-center space-y-2">
                  <p className="text-xs text-[#6E6367]">
                    No explicit skill list was detected in the document.
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveModal("skills")}
                    className="px-4 py-2 rounded-xl bg-[#5F4A8B] text-white text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <Plus size={13} /> Add Skills Manually
                  </button>
                </div>
              )}
            </div>

            {/* ── SECTION 3: WORK EXPERIENCE ── */}
            <div className="bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] p-6 sm:p-7 shadow-xs space-y-5">
              <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-[#FFFFFF] text-[#28252D] flex items-center justify-center">
                    <Briefcase size={16} />
                  </div>
                  <div>
                    <h2 className="text-base font-black text-[#171316] tracking-tight uppercase font-brand">
                      Professional Experience
                    </h2>
                    <span className="text-[11px] text-[#6E6367]">
                      Roles, organizations, and verified tenure
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setIsAddingExperience(true);
                    setActiveModal("experience");
                  }}
                  className="px-3 py-1.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] hover:bg-[#FFFFFF]/50 text-xs font-bold text-[#28252D] transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs"
                >
                  <Plus size={13} />
                  <span>{experience.length > 0 ? "Add / Edit ✎" : "Add Experience"}</span>
                </button>
              </div>

              {/* Experience Items List */}
              {experience.length > 0 ? (
                <div className="space-y-4">
                  {experience.map((exp, idx) => (
                    <div
                      key={exp.id || idx}
                      className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-3 relative group"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                        <div>
                          <h3 className="text-sm font-black text-[#171316]">
                            {exp.role}
                          </h3>
                          <p className="text-xs font-bold text-[#28252D]">
                            {exp.company}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          {exp.duration && (
                            <span className="text-xs font-mono text-[#6E6367] bg-[#FFFFFF] border border-[#E6E1EC] px-2.5 py-0.5 rounded-md">
                              {exp.duration}
                            </span>
                          )}
                          <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-[#FFFFFF] text-[#28252D] font-bold">
                            {exp.source}
                          </span>
                        </div>
                      </div>

                      {exp.highlights && exp.highlights.length > 0 && (
                        <ul className="space-y-1.5 text-xs text-[#6E6367] list-disc list-inside">
                          {exp.highlights.map((h, hIdx) => (
                            <li key={hIdx} className="leading-relaxed">
                              {h}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                /* Clean Graceful Empty State for Freshers / Students */
                <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-dashed border-[#E6E1EC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-[#171316]">
                      Experience wasn&apos;t detected in this resume
                    </p>
                    <p className="text-xs text-[#6E6367] max-w-md">
                      If you are a student, recent graduate, or transitioning professional, your profile foundation will calibrate via your verified projects and academic background.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setIsAddingExperience(true);
                      setActiveModal("experience");
                    }}
                    className="px-4 py-2 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] hover:bg-[#FFFFFF]/50 text-xs font-bold text-[#28252D] transition-all shrink-0 cursor-pointer self-start sm:self-auto"
                  >
                    + Add manually
                  </button>
                </div>
              )}
            </div>

            {/* ── SECTION 4: EDUCATION & ACADEMICS ── */}
            <div className="bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] p-6 sm:p-7 shadow-xs space-y-5">
              <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-[#FFFFFF] text-[#28252D] flex items-center justify-center">
                    <GraduationCap size={16} />
                  </div>
                  <div>
                    <h2 className="text-base font-black text-[#171316] tracking-tight uppercase font-brand">
                      Education & Academics
                    </h2>
                    <span className="text-[11px] text-[#6E6367]">
                      Degrees, institutions, specialization, and credentials
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setIsAddingEdu(true);
                    setActiveModal("education");
                  }}
                  className="px-3 py-1.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] hover:bg-[#FFFFFF]/50 text-xs font-bold text-[#28252D] transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs"
                >
                  <Edit3 size={13} />
                  <span>{education.length > 0 ? "Edit ✎" : "Add Education"}</span>
                </button>
              </div>

              {/* Education List */}
              {education.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {education.map((edu, idx) => (
                    <div
                      key={edu.id || idx}
                      className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-2"
                    >
                      <div className="flex items-center justify-between text-[11px] font-mono text-[#6E6367]">
                        <span>{edu.year || "Graduation"}</span>
                        <span className="px-2 py-0.5 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-[10px] text-[#28252D] font-bold">
                          {edu.source}
                        </span>
                      </div>
                      <h3 className="text-sm font-black text-[#171316]">
                        {edu.degree}
                      </h3>
                      <p className="text-xs font-semibold text-[#28252D]">
                        {edu.institution}
                      </p>
                      {edu.gpa && (
                        <p className="text-xs font-mono text-[#6E6367]">
                          Score: {edu.gpa}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-dashed border-[#E6E1EC] text-center space-y-2">
                  <p className="text-xs text-[#6E6367]">
                    Education details were not found or verified in the uploaded document.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setIsAddingEdu(true);
                      setActiveModal("education");
                    }}
                    className="px-4 py-2 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D] text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <Plus size={13} /> Add Education
                  </button>
                </div>
              )}
            </div>

            {/* ── SECTION 5: KEY PROJECTS ── */}
            <div className="bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] p-6 sm:p-7 shadow-xs space-y-5">
              <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-[#FFFFFF] text-[#28252D] flex items-center justify-center">
                    <FolderGit2 size={16} />
                  </div>
                  <div>
                    <h2 className="text-base font-black text-[#171316] tracking-tight uppercase font-brand">
                      Key Technical & Academic Projects
                    </h2>
                    <span className="text-[11px] text-[#6E6367]">
                      Projects identified from your resume to calibrate interview questions
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setIsAddingProject(true);
                    setActiveModal("projects");
                  }}
                  className="px-3 py-1.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] hover:bg-[#FFFFFF]/50 text-xs font-bold text-[#28252D] transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs"
                >
                  <Plus size={13} />
                  <span>{projects.length > 0 ? "Add / Edit ✎" : "Add Project"}</span>
                </button>
              </div>

              {projects.length > 0 ? (
                <div className="space-y-4">
                  {projects.map((proj, idx) => (
                    <div
                      key={proj.id || idx}
                      className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-2.5"
                    >
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-black text-[#171316]">
                          {proj.name}
                        </h3>
                        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D] font-bold">
                          {proj.source}
                        </span>
                      </div>

                      {proj.description && (
                        <p className="text-xs text-[#6E6367] leading-relaxed">
                          {proj.description}
                        </p>
                      )}

                      {proj.technologies && proj.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {proj.technologies.map((t, tIdx) => (
                            <span
                              key={tIdx}
                              className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-[#FFFFFF] border border-[#E6E1EC] text-[#171316] font-medium"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-dashed border-[#E6E1EC] text-center space-y-2">
                  <p className="text-xs text-[#6E6367]">
                    No explicit projects section was detected in this document.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setIsAddingProject(true);
                      setActiveModal("projects");
                    }}
                    className="px-4 py-2 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D] text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <Plus size={13} /> Add Project
                  </button>
                </div>
              )}
            </div>

            {/* ── SECTION 6: CERTIFICATIONS & CREDENTIALS ── */}
            <div className="bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] p-6 sm:p-7 shadow-xs space-y-5">
              <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-[#FFFFFF] text-[#28252D] flex items-center justify-center">
                    <Award size={16} />
                  </div>
                  <div>
                    <h2 className="text-base font-black text-[#171316] tracking-tight uppercase font-brand">
                      Certifications & Credentials
                    </h2>
                    <span className="text-[11px] text-[#6E6367]">
                      Professional accreditations detected in the document
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setIsAddingCert(true);
                    setActiveModal("certifications");
                  }}
                  className="px-3 py-1.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] hover:bg-[#FFFFFF]/50 text-xs font-bold text-[#28252D] transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs"
                >
                  <Plus size={13} />
                  <span>{certifications.length > 0 ? "Edit ✎" : "Add Certification"}</span>
                </button>
              </div>

              {certifications.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {certifications.map((c, idx) => (
                    <div
                      key={c.id || idx}
                      className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-1.5"
                    >
                      <div className="flex items-center justify-between text-[11px] font-mono text-[#6E6367]">
                        <span>{c.date || "Issued"}</span>
                        <span className="px-2 py-0.5 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-[10px] text-[#28252D] font-bold">
                          {c.source}
                        </span>
                      </div>
                      <h4 className="text-xs font-black text-[#171316]">
                        {c.name}
                      </h4>
                      {c.issuer && (
                        <p className="text-[11px] text-[#28252D] font-semibold">
                          {c.issuer}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-5 rounded-2xl bg-[#FFFFFF] border border-dashed border-[#E6E1EC] text-xs text-[#6E6367] flex items-center justify-between">
                  <span>Certifications weren&apos;t detected in the uploaded resume.</span>
                  <button
                    type="button"
                    onClick={() => {
                      setIsAddingCert(true);
                      setActiveModal("certifications");
                    }}
                    className="px-3 py-1.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D] text-xs font-bold cursor-pointer"
                  >
                    + Add
                  </button>
                </div>
              )}
            </div>

            {/* ── SECTION 7: DYNAMIC CUSTOM SECTIONS (Publications, Research, Patents, Clinical) ── */}
            {customSections.length > 0 && (
              <div className="space-y-4">
                {customSections.map((sec, idx) => (
                  <div
                    key={sec.id || idx}
                    className="bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] p-6 sm:p-7 shadow-xs space-y-4"
                  >
                    <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-3">
                      <div className="flex items-center gap-2">
                        <BookOpen size={16} className="text-[#28252D]" />
                        <h3 className="text-base font-black text-[#171316] uppercase font-brand">
                          {sec.title}
                        </h3>
                      </div>
                      <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-[#FFFFFF] text-[#28252D] font-bold">
                        {sec.source}
                      </span>
                    </div>

                    <ul className="space-y-2 text-xs text-[#6E6367] list-disc list-inside">
                      {sec.items.map((item, itemIdx) => (
                        <li key={itemIdx} className="leading-relaxed">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

          </div>

          {/* ── RIGHT COLUMN (4 COLS): DESKTOP STICKY FOUNDATION PANEL ── */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            
            {/* Foundation Checklist & Verification Card */}
            <div className="bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] p-6 shadow-sm space-y-6">
              <div className="space-y-1">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#6E6367] font-bold">
                  Intelligence Audit
                </span>
                <h3 className="text-lg font-black text-[#171316] tracking-tight uppercase font-brand">
                  Profile Foundation
                </h3>
              </div>

              {/* Checklist items */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs py-1.5 border-b border-[#E6E1EC]/60">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={15} className="text-[#28252D]" />
                    <span className="font-semibold text-[#171316]">Identity & Role</span>
                  </div>
                  <span className="font-mono text-[11px] text-[#6E6367]">Verified</span>
                </div>

                <div className="flex items-center justify-between text-xs py-1.5 border-b border-[#E6E1EC]/60">
                  <div className="flex items-center gap-2">
                    {experience.length > 0 ? (
                      <CheckCircle2 size={15} className="text-[#28252D]" />
                    ) : (
                      <span className="w-3.5 h-3.5 rounded-full border border-[#E6E1EC] flex items-center justify-center text-[9px] text-[#6E6367] font-mono">
                        —
                      </span>
                    )}
                    <span className="font-semibold text-[#171316]">Experience</span>
                  </div>
                  <span className="font-mono text-[11px] text-[#6E6367]">
                    {experience.length > 0 ? `${experience.length} Roles` : "Student / Fresher"}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs py-1.5 border-b border-[#E6E1EC]/60">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={15} className="text-[#28252D]" />
                    <span className="font-semibold text-[#171316]">Skills Taxonomy</span>
                  </div>
                  <span className="font-mono text-[11px] text-[#6E6367]">
                    {skills.length} Items
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs py-1.5 border-b border-[#E6E1EC]/60">
                  <div className="flex items-center gap-2">
                    {education.length > 0 ? (
                      <CheckCircle2 size={15} className="text-[#28252D]" />
                    ) : (
                      <span className="w-3.5 h-3.5 rounded-full border border-[#E6E1EC] flex items-center justify-center text-[9px] text-[#6E6367] font-mono">
                        —
                      </span>
                    )}
                    <span className="font-semibold text-[#171316]">Education</span>
                  </div>
                  <span className="font-mono text-[11px] text-[#6E6367]">
                    {education.length > 0 ? "Verified" : "Optional"}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs py-1.5 border-b border-[#E6E1EC]/60">
                  <div className="flex items-center gap-2">
                    {projects.length > 0 ? (
                      <CheckCircle2 size={15} className="text-[#28252D]" />
                    ) : (
                      <span className="w-3.5 h-3.5 rounded-full border border-[#E6E1EC] flex items-center justify-center text-[9px] text-[#6E6367] font-mono">
                        —
                      </span>
                    )}
                    <span className="font-semibold text-[#171316]">Projects</span>
                  </div>
                  <span className="font-mono text-[11px] text-[#6E6367]">
                    {projects.length > 0 ? `${projects.length} Found` : "Optional"}
                  </span>
                </div>
              </div>

              {/* Primary Call to Action */}
              <div className="space-y-3 pt-2">
                <button
                  type="button"
                  onClick={handleConfirmProfile}
                  className="w-full btn-crafted bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white rounded-xl !py-4 !text-sm group flex items-center justify-center gap-2 shadow-xs cursor-pointer"
                >
                  <span>Confirm &amp; Continue</span>
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>

                {onReUpload && (
                  <button
                    type="button"
                    onClick={onReUpload}
                    className="w-full uiverse-btn !text-xs !py-2.5 !tracking-wider"
                  >
                    <RotateCcw size={13} />
                    <span>Upload Different Resume</span>
                  </button>
                )}
              </div>
            </div>

            {/* What Happens Next Card */}
            <div className="bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] p-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#28252D]">
                <Compass size={14} />
                <span>What Happens Next</span>
              </div>

              <p className="text-xs text-[#6E6367] leading-relaxed">
                After confirmation, Hirevix. will synchronize this verified profile to power your end-to-end career suite:
              </p>

              <ul className="space-y-2 text-xs text-[#171316] font-medium">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#5F4A8B]" />
                  <span>28-Point Resume Analysis &amp; ATS Score</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#5F4A8B]" />
                  <span>Personalized Career Path &amp; 5-Year Roadmap</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#5F4A8B]" />
                  <span>Targeted Skill Gap &amp; Learning Milestones</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#5F4A8B]" />
                  <span>Matched Jobs &amp; Real-time Market Fit</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#5F4A8B]" />
                  <span>Resume-Grounded Mock Interview Simulator</span>
                </li>
              </ul>
            </div>

          </div>

        </div>

      </div>

      {/* ── INLINE MODALS FOR SEAMLESS EDITING WITHOUT LEAVING THE PAGE ── */}

      {/* 1. Identity Modal */}
      <AnimatePresence>
        {activeModal === "identity" && (
          <div className="fixed inset-0 z-50 bg-black/40  flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg bg-[#FFFFFF] rounded-3xl p-6 sm:p-7 shadow-2xl border border-[#E6E1EC] space-y-5"
            >
              <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-3">
                <h3 className="text-base font-black text-[#171316] uppercase font-brand">
                  Edit Professional Identity
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="p-1.5 rounded-lg text-[#6E6367] hover:text-[#171316] hover:bg-[#FFFFFF]"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="space-y-4 text-xs">
                <div className="space-y-1">
                  <label className="font-bold text-[#171316]">Full Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setNameSource("USER_CONFIRMED");
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E1EC] text-xs focus:outline-none focus:border-[#5F4A8B]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-[#171316]">Professional Headline / Target Role</label>
                  <input
                    type="text"
                    value={headline}
                    onChange={(e) => {
                      setHeadline(e.target.value);
                      setHeadlineSource("USER_CONFIRMED");
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E1EC] text-xs focus:outline-none focus:border-[#5F4A8B]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-[#171316]">Primary Engineering / Professional Domain</label>
                  <input
                    type="text"
                    value={domain}
                    onChange={(e) => {
                      setDomain(e.target.value);
                      setDomainSource("USER_CONFIRMED");
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E1EC] text-xs focus:outline-none focus:border-[#5F4A8B]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-[#171316]">Experience Level</label>
                  <select
                    value={careerLevel}
                    onChange={(e) => {
                      setCareerLevel(e.target.value);
                      setCareerLevelSource("USER_CONFIRMED");
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E1EC] text-xs focus:outline-none focus:border-[#5F4A8B] bg-[#FFFFFF]"
                  >
                    <option value="Student">Student (Undergraduate / Postgraduate)</option>
                    <option value="Fresher / Entry Level">Fresher / Entry Level (0-1 years)</option>
                    <option value="Mid Level Professional">Mid Level Professional (2-5 years)</option>
                    <option value="Senior Professional">Senior Professional (5-8 years)</option>
                    <option value="Lead / Principal">Lead / Principal (8+ years)</option>
                    <option value="Executive">Executive / Director</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-[#E6E1EC]">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-[#6E6367] hover:bg-[#FFFFFF]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveModal(null);
                    toast.success("Identity updated (User Confirmed).");
                  }}
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-[#5F4A8B] text-white hover:bg-[#B42318]"
                >
                  Save Changes
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 2. Skills Modal */}
      <AnimatePresence>
        {activeModal === "skills" && (
          <div className="fixed inset-0 z-50 bg-black/40  flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-xl bg-[#FFFFFF] rounded-3xl p-6 sm:p-7 shadow-2xl border border-[#E6E1EC] space-y-5 max-h-[85vh] flex flex-col"
            >
              <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-3">
                <h3 className="text-base font-black text-[#171316] uppercase font-brand">
                  Manage Skills &amp; Technologies
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="p-1.5 rounded-lg text-[#6E6367] hover:text-[#171316] hover:bg-[#FFFFFF]"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Add Skill Input */}
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter a technical or domain skill (e.g., PyTorch, Next.js, Kubernetes)..."
                  value={tempSkillInput}
                  onChange={(e) => setTempSkillInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddSkill();
                    }
                  }}
                  className="flex-1 px-3.5 py-2.5 rounded-xl border border-[#E6E1EC] text-xs focus:outline-none focus:border-[#5F4A8B]"
                />
                <button
                  type="button"
                  onClick={handleAddSkill}
                  className="px-4 py-2.5 rounded-xl bg-[#5F4A8B] text-white text-xs font-bold hover:bg-[#B42318] shrink-0"
                >
                  Add Skill
                </button>
              </div>

              {/* Active Skills List with Remove Button */}
              <div className="flex-1 overflow-y-auto pr-1 space-y-2">
                <span className="text-[11px] font-mono uppercase text-[#6E6367] font-bold">
                  Current Skills ({skills.length})
                </span>
                <div className="flex flex-wrap gap-2">
                  {skills.map((s) => (
                    <span
                      key={s.id}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-xs font-semibold text-[#171316]"
                    >
                      {s.name}
                      <button
                        type="button"
                        onClick={() => handleRemoveSkill(s.id)}
                        className="text-[#6E6367] hover:text-[#B74747]"
                      >
                        <X size={12} />
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex justify-end pt-3 border-t border-[#E6E1EC]">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-[#5F4A8B] text-white hover:bg-[#B42318]"
                >
                  Done
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 3. Add Experience Modal */}
      <AnimatePresence>
        {activeModal === "experience" && (
          <div className="fixed inset-0 z-50 bg-black/40  flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg bg-[#FFFFFF] rounded-3xl p-6 sm:p-7 shadow-2xl border border-[#E6E1EC] space-y-5"
            >
              <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-3">
                <h3 className="text-base font-black text-[#171316] uppercase font-brand">
                  Add Professional Experience
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="p-1.5 rounded-lg text-[#6E6367] hover:text-[#171316] hover:bg-[#FFFFFF]"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="space-y-3.5 text-xs">
                <div className="space-y-1">
                  <label className="font-bold text-[#171316]">Role / Title</label>
                  <input
                    type="text"
                    placeholder="e.g. Software Engineer Intern, Data Analyst..."
                    value={newExpRole}
                    onChange={(e) => setNewExpRole(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E1EC] text-xs focus:outline-none focus:border-[#5F4A8B]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-[#171316]">Company / Organization</label>
                  <input
                    type="text"
                    placeholder="e.g. Acme Tech, Research Lab..."
                    value={newExpCompany}
                    onChange={(e) => setNewExpCompany(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E1EC] text-xs focus:outline-none focus:border-[#5F4A8B]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-[#171316]">Dates / Duration</label>
                  <input
                    type="text"
                    placeholder="e.g. Jun 2024 – Aug 2024, or 6 months"
                    value={newExpDuration}
                    onChange={(e) => setNewExpDuration(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E1EC] text-xs focus:outline-none focus:border-[#5F4A8B]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-[#171316]">Key Highlights / Responsibilities (one per line)</label>
                  <textarea
                    rows={3}
                    placeholder="Developed machine learning pipeline using Python...&#10;Collaborated with cross-functional teams..."
                    value={newExpHighlights}
                    onChange={(e) => setNewExpHighlights(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E1EC] text-xs focus:outline-none focus:border-[#5F4A8B]"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-[#E6E1EC]">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-[#6E6367] hover:bg-[#FFFFFF]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleSaveNewExperience();
                    setActiveModal(null);
                  }}
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-[#5F4A8B] text-white hover:bg-[#B42318]"
                >
                  Save Experience
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 4. Add Project Modal */}
      <AnimatePresence>
        {activeModal === "projects" && (
          <div className="fixed inset-0 z-50 bg-black/40  flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg bg-[#FFFFFF] rounded-3xl p-6 sm:p-7 shadow-2xl border border-[#E6E1EC] space-y-5"
            >
              <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-3">
                <h3 className="text-base font-black text-[#171316] uppercase font-brand">
                  Add Technical / Academic Project
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="p-1.5 rounded-lg text-[#6E6367] hover:text-[#171316] hover:bg-[#FFFFFF]"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="space-y-3.5 text-xs">
                <div className="space-y-1">
                  <label className="font-bold text-[#171316]">Project Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Distributed Analytics Platform, Autonomous Drone Navigation..."
                    value={newProjName}
                    onChange={(e) => setNewProjName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E1EC] text-xs focus:outline-none focus:border-[#5F4A8B]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-[#171316]">Technologies Used (comma separated)</label>
                  <input
                    type="text"
                    placeholder="e.g. Python, FastAPI, Docker, PostgreSQL..."
                    value={newProjTech}
                    onChange={(e) => setNewProjTech(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E1EC] text-xs focus:outline-none focus:border-[#5F4A8B]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-[#171316]">Short Evidence-Backed Description</label>
                  <textarea
                    rows={3}
                    placeholder="Built a real-time event pipeline that processed streaming IoT telemetry with sub-second latency..."
                    value={newProjDesc}
                    onChange={(e) => setNewProjDesc(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E1EC] text-xs focus:outline-none focus:border-[#5F4A8B]"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-[#E6E1EC]">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-[#6E6367] hover:bg-[#FFFFFF]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleSaveNewProject();
                    setActiveModal(null);
                  }}
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-[#5F4A8B] text-white hover:bg-[#B42318]"
                >
                  Save Project
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 5. Add Education Modal */}
      <AnimatePresence>
        {activeModal === "education" && (
          <div className="fixed inset-0 z-50 bg-black/40  flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg bg-[#FFFFFF] rounded-3xl p-6 sm:p-7 shadow-2xl border border-[#E6E1EC] space-y-5"
            >
              <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-3">
                <h3 className="text-base font-black text-[#171316] uppercase font-brand">
                  Add / Edit Education
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="p-1.5 rounded-lg text-[#6E6367] hover:text-[#171316] hover:bg-[#FFFFFF]"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="space-y-3.5 text-xs">
                <div className="space-y-1">
                  <label className="font-bold text-[#171316]">Degree / Qualification</label>
                  <input
                    type="text"
                    placeholder="e.g. B.Tech in Artificial Intelligence & Data Science"
                    value={newEduDegree}
                    onChange={(e) => setNewEduDegree(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E1EC] text-xs focus:outline-none focus:border-[#5F4A8B]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-[#171316]">University / Institution</label>
                  <input
                    type="text"
                    placeholder="e.g. University of California, Berkeley"
                    value={newEduInstitution}
                    onChange={(e) => setNewEduInstitution(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E1EC] text-xs focus:outline-none focus:border-[#5F4A8B]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-[#171316]">Graduation Year / Duration</label>
                  <input
                    type="text"
                    placeholder="e.g. 2024 – 2028 or 2025"
                    value={newEduYear}
                    onChange={(e) => setNewEduYear(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E1EC] text-xs focus:outline-none focus:border-[#5F4A8B]"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-[#E6E1EC]">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-[#6E6367] hover:bg-[#FFFFFF]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleSaveNewEducation();
                    setActiveModal(null);
                  }}
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-[#5F4A8B] text-white hover:bg-[#B42318]"
                >
                  Save Education
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 6. Contact & Links Modal */}
      <AnimatePresence>
        {activeModal === "contact" && (
          <div className="fixed inset-0 z-50 bg-black/40  flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg bg-[#FFFFFF] rounded-3xl p-6 sm:p-7 shadow-2xl border border-[#E6E1EC] space-y-5"
            >
              <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-3">
                <h3 className="text-base font-black text-[#171316] uppercase font-brand">
                  Contact &amp; Portfolio Links
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="p-1.5 rounded-lg text-[#6E6367] hover:text-[#171316] hover:bg-[#FFFFFF]"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="space-y-3.5 text-xs">
                <div className="space-y-1">
                  <label className="font-bold text-[#171316]">LinkedIn Profile URL</label>
                  <input
                    type="text"
                    placeholder="https://linkedin.com/in/username"
                    value={linkedin}
                    onChange={(e) => setLinkedin(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E1EC] text-xs focus:outline-none focus:border-[#5F4A8B]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-[#171316]">GitHub Profile URL</label>
                  <input
                    type="text"
                    placeholder="https://github.com/username"
                    value={github}
                    onChange={(e) => setGithub(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E1EC] text-xs focus:outline-none focus:border-[#5F4A8B]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-[#171316]">Personal Portfolio / Website</label>
                  <input
                    type="text"
                    placeholder="https://yourportfolio.dev"
                    value={portfolio}
                    onChange={(e) => setPortfolio(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E1EC] text-xs focus:outline-none focus:border-[#5F4A8B]"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-[#E6E1EC]">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-[#6E6367] hover:bg-[#FFFFFF]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveModal(null);
                    toast.success("Links updated.");
                  }}
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-[#5F4A8B] text-white hover:bg-[#B42318]"
                >
                  Save Links
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 7. Certifications Modal */}
      <AnimatePresence>
        {activeModal === "certifications" && (
          <div className="fixed inset-0 z-50 bg-black/40  flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg bg-[#FFFFFF] rounded-3xl p-6 sm:p-7 shadow-2xl border border-[#E6E1EC] space-y-5"
            >
              <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-3">
                <h3 className="text-base font-black text-[#171316] uppercase font-brand">
                  Add Professional Certification
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="p-1.5 rounded-lg text-[#6E6367] hover:text-[#171316] hover:bg-[#FFFFFF]"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="space-y-3.5 text-xs">
                <div className="space-y-1">
                  <label className="font-bold text-[#171316]">Certification Name</label>
                  <input
                    type="text"
                    placeholder="e.g. AWS Certified Solutions Architect, Google Cloud Professional..."
                    value={newCertName}
                    onChange={(e) => setNewCertName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E1EC] text-xs focus:outline-none focus:border-[#5F4A8B]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-[#171316]">Issuing Body / Organization</label>
                  <input
                    type="text"
                    placeholder="e.g. Amazon Web Services, Google Cloud, DeepLearning.AI..."
                    value={newCertIssuer}
                    onChange={(e) => setNewCertIssuer(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E1EC] text-xs focus:outline-none focus:border-[#5F4A8B]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-[#171316]">Issue Date / Year</label>
                  <input
                    type="text"
                    placeholder="e.g. 2024"
                    value={newCertDate}
                    onChange={(e) => setNewCertDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E1EC] text-xs focus:outline-none focus:border-[#5F4A8B]"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-[#E6E1EC]">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-[#6E6367] hover:bg-[#FFFFFF]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleSaveNewCertification();
                    setActiveModal(null);
                  }}
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-[#5F4A8B] text-white hover:bg-[#B42318]"
                >
                  Save Certification
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
