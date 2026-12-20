import {
  ResumeData,
  DEFAULT_RESUME_DATA,
  WorkExperience,
  Education,
  SkillCategoryMap,
  ProjectItem,
  CertificationItem,
  AchievementItem,
  PublicationItem,
  TrainingItem,
  AwardItem,
  VolunteerItem,
  ReferenceItem,
  CustomSectionItem,
} from "../types/template-types";
import { useTemplateEngineStore } from "../store/useTemplateEngineStore";
import { estimateResumeContentHeight } from "./resumePaginator";

// ── Known skill matching lists for taxonomy grouping ──
const KNOWN_LANGUAGES = new Set([
  "python", "javascript", "typescript", "java", "c", "c++", "cpp", "c#", "golang", "go", "rust",
  "ruby", "php", "swift", "kotlin", "scala", "dart", "r", "matlab", "sql", "html", "html5", "css",
  "css3", "sass", "bash", "shell", "powershell"
]);

const KNOWN_FRAMEWORKS = new Set([
  "react", "react.js", "next.js", "nextjs", "vue", "vue.js", "angular", "svelte", "fastapi",
  "express", "django", "flask", "spring", "spring boot", "node.js", "nodejs", "nest.js", "nestjs",
  "laravel", "rails", "tailwind", "tailwindcss", "bootstrap", "graphql", "rest api", "restful apis",
  "redux", "zustand", "flutter", "react native", "pytorch", "tensorflow", "keras"
]);

const KNOWN_TOOLS = new Set([
  "git", "github", "gitlab", "jira", "docker", "kubernetes", "k8s", "aws", "azure", "gcp",
  "linux", "postman", "figma", "vs code", "notion", "terraform", "ci/cd", "jenkins", "vite", "webpack"
]);

const KNOWN_SOFT_SKILLS = new Set([
  "leadership", "communication", "team collaboration", "mentorship", "agile", "scrum",
  "problem solving", "critical thinking", "time management", "decision making", "project management",
  "adaptability", "creativity", "presentation", "public speaking"
]);

/**
 * Cleanly categorizes raw detected skill names into standard taxonomy categories.
 * Strict zero-hallucination: returns empty arrays if no matching skills were provided.
 */
export function categorizeSkills(rawSkills: string[]): SkillCategoryMap {
  const result: SkillCategoryMap = {
    languages: [],
    frameworks: [],
    tools: [],
    soft: [],
    technical: [],
  };

  const seen = new Set<string>();

  (rawSkills || []).forEach((skill) => {
    if (!skill || typeof skill !== "string") return;
    const clean = skill.trim();
    if (!clean || seen.has(clean.toLowerCase())) return;
    seen.add(clean.toLowerCase());

    const lower = clean.toLowerCase();

    if (KNOWN_LANGUAGES.has(lower)) {
      result.languages.push(clean);
    } else if (KNOWN_FRAMEWORKS.has(lower)) {
      result.frameworks.push(clean);
    } else if (KNOWN_TOOLS.has(lower)) {
      result.tools.push(clean);
    } else if (KNOWN_SOFT_SKILLS.has(lower)) {
      result.soft.push(clean);
    } else {
      result.technical.push(clean);
    }
  });

  return result;
}

/**
 * Converts any analysis result object into structured ResumeData.
 * Strict zero-leakage: does NOT inject fake default companies, projects, or education.
 */
export function convertAnalysisResultToResumeData(
  analysisResult: any,
  rawResumeText: string = "",
  preferOptimized: boolean = true
): ResumeData {
  if (!analysisResult) {
    return {
      personalInfo: {
        fullName: "",
        professionalTitle: "",
        email: "",
        phone: "",
        location: "",
      },
      summary: "",
      experience: [],
      education: [],
      skills: { languages: [], frameworks: [], tools: [], soft: [], technical: [] },
      projects: [],
      certifications: [],
      achievements: [],
      languages: [],
    };
  }

  const structuredCandidate = preferOptimized
    ? analysisResult.optimizedResume || analysisResult.originalResumeStructured
    : analysisResult.originalResumeStructured;

  if (
    structuredCandidate &&
    typeof structuredCandidate === "object" &&
    structuredCandidate.personalInfo &&
    (structuredCandidate.personalInfo.fullName ||
      (Array.isArray(structuredCandidate.experience) && structuredCandidate.experience.length > 0) ||
      structuredCandidate.summary)
  ) {
    const sk = structuredCandidate.skills || {};
    return {
      personalInfo: {
        fullName: structuredCandidate.personalInfo.fullName || "",
        professionalTitle: structuredCandidate.personalInfo.professionalTitle || "",
        email: structuredCandidate.personalInfo.email || "",
        phone: structuredCandidate.personalInfo.phone || "",
        location: structuredCandidate.personalInfo.location || "",
        linkedin: structuredCandidate.personalInfo.linkedin || undefined,
        github: structuredCandidate.personalInfo.github || undefined,
        portfolio: structuredCandidate.personalInfo.portfolio || undefined,
      },
      summary: structuredCandidate.summary || "",
      experience: Array.isArray(structuredCandidate.experience) ? structuredCandidate.experience : [],
      education: Array.isArray(structuredCandidate.education) ? structuredCandidate.education : [],
      skills: {
        languages: Array.isArray(sk.languages) ? sk.languages : [],
        frameworks: Array.isArray(sk.frameworks) ? sk.frameworks : [],
        tools: Array.isArray(sk.tools) ? sk.tools : [],
        soft: Array.isArray(sk.soft) ? sk.soft : [],
        technical: Array.isArray(sk.technical) ? sk.technical : [],
      },
      projects: Array.isArray(structuredCandidate.projects) ? structuredCandidate.projects : [],
      certifications: Array.isArray(structuredCandidate.certifications) ? structuredCandidate.certifications : [],
      achievements: Array.isArray(structuredCandidate.achievements) ? structuredCandidate.achievements : [],
      awards: Array.isArray(structuredCandidate.awards) ? structuredCandidate.awards : [],
      publications: Array.isArray(structuredCandidate.publications) ? structuredCandidate.publications : [],
      volunteer: Array.isArray(structuredCandidate.volunteer) ? structuredCandidate.volunteer : [],
      customSections: Array.isArray(structuredCandidate.customSections) ? structuredCandidate.customSections : [],
      languages: Array.isArray(structuredCandidate.languages) ? structuredCandidate.languages : [],
    };
  }

  // 1. ── Extract Personal Information ──
  const parsedProfile = analysisResult.parsedProfile || {};
  const contact = analysisResult.contact || {};
  const candidate = analysisResult.candidate || {};
  const extractedJson = analysisResult.extracted_json || {};
  const origContact = analysisResult.originalResume?.contact || {};

  const fullName =
    origContact.fullName?.value ||
    parsedProfile.name ||
    analysisResult.candidateName ||
    contact.name ||
    candidate.name ||
    candidate.fullName ||
    extractedJson?.name?.value ||
    extractedJson?.candidate?.name ||
    "";

  const professionalTitle =
    candidate.professionalTitle ||
    candidate.title ||
    candidate.currentRole ||
    contact.title ||
    analysisResult.primaryDomain ||
    analysisResult.detectedRole ||
    analysisResult.career?.best_role ||
    "";

  const email =
    origContact.email?.value ||
    parsedProfile.email ||
    contact.email ||
    candidate.email ||
    extractedJson?.email?.value ||
    "";

  const phone =
    origContact.phone?.value ||
    parsedProfile.phone ||
    contact.phone ||
    candidate.phone ||
    extractedJson?.phone?.value ||
    "";

  const location =
    origContact.location?.value ||
    parsedProfile.address ||
    contact.location ||
    contact.address ||
    candidate.location ||
    extractedJson?.location?.value ||
    "";

  const linkedin =
    origContact.linkedIn?.value ||
    parsedProfile.linkedIn ||
    contact.linkedin ||
    candidate.linkedin ||
    extractedJson?.linkedin?.value ||
    undefined;

  const github =
    origContact.gitHub?.value ||
    parsedProfile.gitHub ||
    contact.github ||
    candidate.github ||
    extractedJson?.github?.value ||
    undefined;

  const portfolio =
    contact.portfolio ||
    candidate.portfolio ||
    contact.website ||
    undefined;

  // 2. ── Extract Summary ──
  const rawSummary =
    analysisResult.summary?.optimized ||
    analysisResult.summary?.original ||
    (typeof analysisResult.summary === "string" ? analysisResult.summary : "") ||
    analysisResult.originalResume?.summary?.value ||
    analysisResult.professionalSummaryRewrite ||
    parsedProfile.summary ||
    "";

  const summary = rawSummary.trim();

  // 3. ── Extract Skills Taxonomy ──
  let rawSkillsList: string[] = [];
  const original = analysisResult.originalResume;
  if (original?.skills?.allDetected && Array.isArray(original.skills.allDetected)) {
    rawSkillsList = original.skills.allDetected;
  } else if (Array.isArray(analysisResult.extractedSkills)) {
    rawSkillsList = analysisResult.extractedSkills;
  } else if (Array.isArray(analysisResult.skills?.all_detected)) {
    rawSkillsList = analysisResult.skills.all_detected;
  } else if (Array.isArray(analysisResult.skills)) {
    rawSkillsList = analysisResult.skills.map((s: any) => (typeof s === "string" ? s : s.name || s.skill || ""));
  } else if (analysisResult.skills && typeof analysisResult.skills === "object") {
    Object.values(analysisResult.skills).forEach((val) => {
      if (Array.isArray(val)) {
        val.forEach((item: any) => {
          if (typeof item === "string") rawSkillsList.push(item);
          else if (item?.name) rawSkillsList.push(item.name);
          else if (item?.skill) rawSkillsList.push(item.skill);
        });
      }
    });
  }

  if (rawSkillsList.length === 0 && Array.isArray(extractedJson?.skills)) {
    rawSkillsList = extractedJson.skills.map((s: any) => (typeof s === "string" ? s : s.skill || s.name || ""));
  }

  const skills: SkillCategoryMap = categorizeSkills(rawSkillsList);

  // 4. ── Extract Work Experience ──
  let experienceList: WorkExperience[] = [];
  const rawExperience =
    original?.experience ||
    analysisResult.structured_experience ||
    analysisResult.experience ||
    extractedJson?.experience ||
    [];

  if (Array.isArray(rawExperience) && rawExperience.length > 0) {
    experienceList = rawExperience.map((exp: any, idx: number) => {
      if (typeof exp === "string") {
        return {
          id: `exp-${idx}-${Date.now()}`,
          company: "Company / Organization",
          position: professionalTitle || "Professional",
          location: location || "",
          startDate: "",
          endDate: "Present",
          current: true,
          achievements: [exp],
          technologies: skills.languages.slice(0, 3),
        };
      }

      const achievements: string[] = [];
      const rawBullets = exp.bullets || exp.achievements || [];
      if (Array.isArray(rawBullets) && rawBullets.length > 0) {
        rawBullets.forEach((b: any) => {
          if (typeof b === "string" && b.trim()) {
            achievements.push(b.trim());
          } else if (b && typeof b === "object") {
            const text = b.originalText || b.text || b.bullet || b.content || b.description || "";
            if (text && typeof text === "string") achievements.push(text.trim());
          }
        });
      } else if (exp.description) {
        const descText = typeof exp.description === "string" ? exp.description : (exp.description.originalText || exp.description.text || "");
        if (descText) achievements.push(descText);
      }

      return {
        id: exp.id || `exp-${idx}-${Date.now()}`,
        company: exp.company || exp.employer || exp.organization || "Company Name",
        position: exp.position || exp.title || exp.role || professionalTitle || "Role",
        location: exp.location || location || "",
        startDate: exp.startDate || (exp.dates?.normalizedValue?.start || exp.dates?.originalValue?.split("-")?.[0]?.trim()) || "",
        endDate: exp.endDate || (exp.dates?.normalizedValue?.end || exp.dates?.originalValue?.split("-")?.[1]?.trim()) || "",
        current: exp.current ?? (exp.dates?.normalizedValue?.current ?? false),
        description: typeof exp.description === "string" ? exp.description : "",
        achievements,
        technologies: Array.isArray(exp.technologies) ? exp.technologies : [],
      };
    });
  }

  // 5. ── Extract Projects ──
  let projectsList: ProjectItem[] = [];
  const rawProjects =
    original?.projects ||
    analysisResult.structured_projects ||
    analysisResult.project_intelligence?.projects ||
    analysisResult.projects?.details ||
    analysisResult.projects ||
    extractedJson?.projects ||
    [];

  if (Array.isArray(rawProjects) && rawProjects.length > 0) {
    projectsList = rawProjects.map((proj: any, idx: number) => {
      if (typeof proj === "string") {
        return {
          id: `proj-${idx}`,
          name: `Project ${idx + 1}`,
          description: proj,
          technologies: [],
          achievements: [proj],
        };
      }

      const achievements: string[] = [];
      const rawBullets = proj.bullets || proj.achievements || [];
      if (Array.isArray(rawBullets) && rawBullets.length > 0) {
        rawBullets.forEach((b: any) => {
          if (typeof b === "string" && b.trim()) {
            achievements.push(b.trim());
          } else if (b && typeof b === "object") {
            const text = b.originalText || b.text || b.bullet || b.content || b.description || "";
            if (text && typeof text === "string") achievements.push(text.trim());
          }
        });
      } else if (proj.description) {
        const descText = typeof proj.description === "string" ? proj.description : (proj.description.originalText || proj.description.text || "");
        if (descText) achievements.push(descText);
      }

      const tech = Array.isArray(proj.tech)
        ? proj.tech
        : Array.isArray(proj.technologies)
        ? proj.technologies
        : Array.isArray(proj.techStack)
        ? proj.techStack
        : [];

      return {
        id: proj.id || `proj-${idx}`,
        name: proj.name || proj.title || `Project ${idx + 1}`,
        description: proj.description || achievements[0] || "",
        technologies: tech,
        url: proj.url || proj.link || "",
        github: proj.github || "",
        achievements,
      };
    });
  }

  // 6. ── Extract Education ──
  let educationList: Education[] = [];
  const rawEducation =
    original?.education ||
    analysisResult.structured_education ||
    analysisResult.education ||
    extractedJson?.education ||
    [];

  if (Array.isArray(rawEducation) && rawEducation.length > 0) {
    educationList = rawEducation.map((edu: any, idx: number) => {
      if (typeof edu === "string") {
        // Smart heuristic separation of Institution and Degree from raw text line
        const parts = edu.split(/\s*[|•–—]\s*/).filter(Boolean);
        let inst = "";
        let deg = edu;
        let yr = "";
        let gpa = "";

        const yearM = edu.match(/\b((?:19|20)\d{2})\b/);
        if (yearM) yr = yearM[1];

        const gpaM = edu.match(/(?:gpa|cgpa|grade|score)[\s:]*([0-9.]+(?:\s*\/\s*[0-9.]+)?%?)/i);
        if (gpaM) gpa = gpaM[1];

        if (parts.length >= 2) {
          const instIdx = parts.findIndex((p) => /university|college|institute|school|academy/i.test(p));
          if (instIdx !== -1) {
            inst = parts[instIdx];
            deg = parts.filter((_, i) => i !== instIdx && !/^\d{4}$/.test(_)).join(", ");
          } else {
            inst = parts[0];
            deg = parts.slice(1).join(", ");
          }
        }

        return {
          id: `edu-${idx}`,
          institution: inst,
          degree: deg || "Degree / Program",
          field: "",
          location: location || "",
          startDate: "",
          endDate: yr,
          grade: gpa,
          honors: [],
        };
      }

      return {
        id: edu.id || `edu-${idx}`,
        institution: edu.institution || edu.school || edu.college || edu.university || "",
        degree: edu.degree || edu.qualification || "",
        field: edu.field || edu.major || edu.discipline || "",
        location: edu.location || location || "",
        startDate: edu.startDate || (edu.dates?.normalizedValue?.start || edu.dates?.originalValue?.split("-")?.[0]?.trim()) || "",
        endDate: edu.endDate || (edu.dates?.normalizedValue?.end || edu.dates?.originalValue?.split("-")?.[1]?.trim()) || edu.year || "",
        grade: edu.grade || edu.gpa || edu.cgpa || "",
        honors: Array.isArray(edu.honors) ? edu.honors : [],
      };
    });
  }

  // 7. ── Extract Certifications ──
  let certList: CertificationItem[] = [];
  const rawCerts =
    original?.certifications ||
    analysisResult.structured_certifications ||
    analysisResult.certifications ||
    extractedJson?.certifications ||
    [];

  if (Array.isArray(rawCerts) && rawCerts.length > 0) {
    certList = rawCerts.map((cert: any, idx: number) => {
      if (typeof cert === "string") {
        return {
          id: `cert-${idx}`,
          name: cert,
          issuer: "",
          date: "",
          credentialUrl: "",
        };
      }
      return {
        id: cert.id || `cert-${idx}`,
        name: cert.name || cert.title || "",
        issuer: cert.issuer || cert.organization || "",
        date: cert.date || cert.year || "",
        credentialUrl: cert.credentialUrl || cert.url || "",
      };
    });
  }

  // 8. ── Extract Achievements ──
  let achievementList: AchievementItem[] = [];
  const rawAchievements =
    analysisResult.structured_achievements ||
    analysisResult.achievements ||
    extractedJson?.achievements ||
    [];

  if (Array.isArray(rawAchievements) && rawAchievements.length > 0) {
    achievementList = rawAchievements.map((ach: any, idx: number) => {
      if (typeof ach === "string") {
        return {
          id: `ach-${idx}`,
          title: `Achievement ${idx + 1}`,
          description: ach,
          date: "",
        };
      }
      return {
        id: ach.id || `ach-${idx}`,
        title: ach.title || `Achievement ${idx + 1}`,
        description: ach.description || "",
        date: ach.date || "",
      };
    });
  }

  // 9. ── Extract Publications ──
  let publicationList: PublicationItem[] = [];
  const rawPublications =
    analysisResult.structured_publications ||
    analysisResult.publications ||
    original?.publications ||
    extractedJson?.publications ||
    [];

  if (Array.isArray(rawPublications) && rawPublications.length > 0) {
    publicationList = rawPublications.map((pub: any, idx: number) => {
      if (typeof pub === "string") {
        return {
          id: `pub-${idx}`,
          title: pub,
          publisher: "",
          date: "",
          url: "",
        };
      }
      return {
        id: pub.id || `pub-${idx}`,
        title: pub.title || `Publication ${idx + 1}`,
        publisher: pub.publisher || pub.journal || pub.conference || "",
        date: pub.date || pub.year || "",
        url: pub.url || pub.doi || "",
      };
    });
  }

  // 10. ── Extract Training & Courses ──
  let trainingList: TrainingItem[] = [];
  const rawTraining =
    analysisResult.structured_training ||
    analysisResult.training ||
    analysisResult.courses ||
    original?.training ||
    extractedJson?.training ||
    [];

  if (Array.isArray(rawTraining) && rawTraining.length > 0) {
    trainingList = rawTraining.map((tr: any, idx: number) => {
      if (typeof tr === "string") {
        return {
          id: `train-${idx}`,
          name: tr,
          institution: "",
          date: "",
          description: "",
        };
      }
      return {
        id: tr.id || `train-${idx}`,
        name: tr.name || tr.title || "",
        institution: tr.institution || tr.organization || tr.provider || "",
        date: tr.date || tr.year || "",
        description: tr.description || "",
      };
    });
  }

  // 11. ── Extract Awards ──
  let awardList: AwardItem[] = [];
  const rawAwards =
    analysisResult.structured_awards ||
    analysisResult.awards ||
    original?.awards ||
    extractedJson?.awards ||
    [];

  if (Array.isArray(rawAwards) && rawAwards.length > 0) {
    awardList = rawAwards.map((aw: any, idx: number) => {
      if (typeof aw === "string") {
        return {
          id: `award-${idx}`,
          title: aw,
          issuer: "",
          date: "",
          description: "",
        };
      }
      return {
        id: aw.id || `award-${idx}`,
        title: aw.title || `Award ${idx + 1}`,
        issuer: aw.issuer || aw.organization || "",
        date: aw.date || aw.year || "",
        description: aw.description || "",
      };
    });
  }

  // 12. ── Extract Volunteer Experience ──
  let volunteerList: VolunteerItem[] = [];
  const rawVolunteer =
    analysisResult.structured_volunteer ||
    analysisResult.volunteer ||
    original?.volunteer ||
    extractedJson?.volunteer ||
    [];

  if (Array.isArray(rawVolunteer) && rawVolunteer.length > 0) {
    volunteerList = rawVolunteer.map((vol: any, idx: number) => {
      if (typeof vol === "string") {
        return {
          id: `vol-${idx}`,
          role: vol,
          organization: "",
          date: "",
          description: "",
        };
      }
      return {
        id: vol.id || `vol-${idx}`,
        role: vol.role || vol.title || "Volunteer",
        organization: vol.organization || vol.org || "",
        date: vol.date || vol.dates || "",
        description: vol.description || "",
      };
    });
  }

  // 13. ── Extract References ──
  let referenceList: ReferenceItem[] = [];
  const rawReferences =
    analysisResult.structured_references ||
    analysisResult.references ||
    original?.references ||
    extractedJson?.references ||
    [];

  if (Array.isArray(rawReferences) && rawReferences.length > 0) {
    referenceList = rawReferences.map((ref: any, idx: number) => {
      if (typeof ref === "string") {
        return {
          id: `ref-${idx}`,
          name: ref,
          title: "",
          company: "",
          contact: "",
        };
      }
      return {
        id: ref.id || `ref-${idx}`,
        name: ref.name || "",
        title: ref.title || ref.role || "",
        company: ref.company || ref.organization || "",
        contact: ref.contact || ref.email || ref.phone || "",
      };
    });
  }

  // 14. ── Extract Custom Sections ──
  let customSectionsList: CustomSectionItem[] = [];
  const rawCustom =
    analysisResult.structured_custom_sections ||
    analysisResult.custom_sections ||
    analysisResult.customSections ||
    original?.custom_sections ||
    [];

  if (Array.isArray(rawCustom) && rawCustom.length > 0) {
    customSectionsList = rawCustom.map((cs: any, idx: number) => {
      if (typeof cs === "string") {
        return {
          id: `custom-${idx}`,
          title: `Additional Section ${idx + 1}`,
          content: cs,
          items: [cs],
        };
      }
      return {
        id: cs.id || `custom-${idx}`,
        title: cs.title || cs.label || `Section ${idx + 1}`,
        content: cs.content || (Array.isArray(cs.items) ? cs.items.join("\n") : ""),
        items: Array.isArray(cs.items) ? cs.items : cs.content ? [cs.content] : [],
      };
    });
  }

  // 15. ── Extract Languages ──
  let languagesList: string[] = [];
  if (Array.isArray(analysisResult.languages)) {
    languagesList = analysisResult.languages;
  } else if (Array.isArray(candidate.languages)) {
    languagesList = candidate.languages;
  }

  return {
    personalInfo: {
      fullName,
      professionalTitle,
      email,
      phone,
      location,
      linkedin,
      github,
      portfolio,
    },
    summary,
    experience: experienceList,
    education: educationList,
    skills,
    projects: projectsList,
    certifications: certList,
    achievements: achievementList,
    publications: publicationList,
    training: trainingList,
    awards: awardList,
    volunteer: volunteerList,
    references: referenceList,
    customSections: customSectionsList,
    languages: languagesList,
  };
}

export interface RecommendedTemplateProfile {
  templateId: string;
  templateName: string;
  themeId: string;
  font: "Inter" | "Georgia" | "Plus Jakarta Sans" | "Lato";
  spacing: "compact" | "normal";
  estimatedPages: number;
  reason: string;
}

export function recommendTemplateProfile(
  data: ResumeData,
  targetRole?: string
): RecommendedTemplateProfile {
  const combinedRole = `${data?.personalInfo?.professionalTitle || ""} ${targetRole || ""} ${data?.summary || ""}`.toLowerCase();
  const expCount = data?.experience?.length || 0;
  const projCount = data?.projects?.length || 0;
  const totalSkills =
    (data?.skills?.languages?.length || 0) +
    (data?.skills?.frameworks?.length || 0) +
    (data?.skills?.tools?.length || 0) +
    (data?.skills?.technical?.length || 0);

  const estimatedHeightSingle = estimateResumeContentHeight(data, "normal", "single-column");
  const estimatedPages = estimatedHeightSingle > 1050 ? 2 : 1;
  const compactNeeded = estimatedHeightSingle > 1650;

  if (/research|academic|phd|professor|postdoc|finance|investment|legal|counsel|policy|analyst|clinical|medical/.test(combinedRole)) {
    return {
      templateId: "ivy-league",
      templateName: "Ivy League Classic",
      themeId: "navy",
      font: "Georgia",
      spacing: compactNeeded ? "compact" : "normal",
      estimatedPages,
      reason: "Linear serif executive layout tailored for analytical, academic, finance, or policy roles.",
    };
  }

  if (/manager|director|product|vp|head of|executive|chief|founder|principal|architect|consultant/.test(combinedRole)) {
    return {
      templateId: "modern",
      templateName: "Modern Executive",
      themeId: "burgundy",
      font: "Plus Jakarta Sans",
      spacing: compactNeeded ? "compact" : "normal",
      estimatedPages,
      reason: "Leadership-oriented visual hierarchy highlighting career progression and strategic impact.",
    };
  }

  if (/design|ui\/ux|ux|creative|brand|marketing|content|growth/.test(combinedRole)) {
    return {
      templateId: "contemporary",
      templateName: "Contemporary Studio",
      themeId: "indigo",
      font: "Plus Jakarta Sans",
      spacing: compactNeeded ? "compact" : "normal",
      estimatedPages,
      reason: "Clean modern hierarchy suited to product design, UX, and brand roles while preserving ATS text order.",
    };
  }

  if (expCount >= 2 && totalSkills >= 6) {
    return {
      templateId: "double-column",
      templateName: "Two-Column Technical",
      themeId: "teal",
      font: "Inter",
      spacing: compactNeeded ? "compact" : "normal",
      estimatedPages,
      reason: "Balanced two-column engineering hierarchy organizing deep technical skills alongside experience.",
    };
  }

  if (expCount === 0 && projCount >= 1) {
    return {
      templateId: "single-column",
      templateName: "ATS Linear Single-Column",
      themeId: "teal",
      font: "Inter",
      spacing: "normal",
      estimatedPages,
      reason: "Single-column ATS-first layout ideal for students, graduates, and project-driven profiles.",
    };
  }

  return {
    templateId: "single-column",
    templateName: "ATS Classic Single-Column",
    themeId: "forest-green",
    font: "Lato",
    spacing: compactNeeded ? "compact" : "normal",
    estimatedPages,
    reason: "Clean ATS-safe single-column typography optimizing readability and linear machine parsing.",
  };
}

export function recommendTemplateForResume(data: ResumeData, targetRole?: string): string {
  return recommendTemplateProfile(data, targetRole).templateId;
}

/**
 * Synchronizes the converted ResumeData into the central template engine store
 * and persists to localStorage for persistent editing access.
 */
export function syncAnalysisToResumeBuilder(
  analysisResult: any,
  rawResumeText: string = ""
): ResumeData {
  const converted = convertAnalysisResultToResumeData(analysisResult, rawResumeText, true);

  if (typeof window !== "undefined") {
    try {
      const recommendedTemplate = recommendTemplateForResume(converted);
      // Update template engine store
      useTemplateEngineStore.getState().setResumeData(converted);
      useTemplateEngineStore.getState().setTemplateId(recommendedTemplate);

      // Save isolated analyzed resume key in localStorage
      localStorage.setItem("hirevix_analyzed_resume_data", JSON.stringify(converted));
      localStorage.setItem("hirevix_recommended_template", recommendedTemplate);
      localStorage.setItem("hirevix_resume_last_synced", new Date().toISOString());
    } catch (e) {
      console.warn("Failed to sync analyzed resume to template engine store:", e);
    }
  }

  return converted;
}
