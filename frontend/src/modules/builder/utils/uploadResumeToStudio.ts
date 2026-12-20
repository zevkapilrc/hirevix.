import { ResumeData, DEFAULT_RESUME_DATA } from "@/src/modules/templates/types/template-types";
import { convertAnalysisResultToResumeData, categorizeSkills } from "@/src/modules/templates/utils/resumeDataAdapter";

async function fetchJsonWithTimeout(
  url: string,
  options: RequestInit,
  timeoutMs: number
): Promise<any | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { ...options, signal: controller.signal });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Deterministic fast client-side section fallback when external LLM extraction times out.
 */
function parseRawTextFallback(rawText: string): ResumeData {
  const lines = rawText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const emailMatch = rawText.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
  const phoneMatch = rawText.match(/(\+?\d[\d\s\-()]{7,}\d)/);
  const linkedinMatch = rawText.match(/(?:https?:\/\/)?(?:www\.)?linkedin\.com\/in\/[^\s|,;)]+/i);
  const githubMatch = rawText.match(/(?:https?:\/\/)?(?:www\.)?github\.com\/[^\s|,;)]+/i);

  const headerSegment = lines.slice(0, 5).join(" | ");
  const locationSegment = headerSegment
    .split("|")
    .map((s) => s.trim())
    .find(
      (s) =>
        s.includes(",") &&
        !/@/.test(s) &&
        !/linkedin|github|http/i.test(s) &&
        !/\d{5}/.test(s) &&
        s.length < 45
    );

  const fullName =
    lines.find((l) => l.length > 2 && l.length < 60 && !/@/.test(l) && !/\d{4}/.test(l)) || "";
  const titleCandidate =
    lines[1] && !/@/.test(lines[1]) && !/\|/.test(lines[1]) && lines[1].length < 70
      ? lines[1]
      : "";

  const sectionBuckets: Record<string, string[]> = {};
  let current = "header";
  for (const line of lines) {
    const upper = line.replace(/[:\-_]+$/, "").trim().toUpperCase();
    if (/^(SUMMARY|PROFILE|ABOUT|OBJECTIVE|CAREER SUMMARY)$/.test(upper)) {
      current = "summary";
      continue;
    }
    if (/^(EXPERIENCE|WORK EXPERIENCE|EMPLOYMENT|PROFESSIONAL EXPERIENCE)$/.test(upper)) {
      current = "experience";
      continue;
    }
    if (/^(EDUCATION|ACADEMICS|QUALIFICATIONS)$/.test(upper)) {
      current = "education";
      continue;
    }
    if (/^(SKILLS|TECHNICAL SKILLS|CORE COMPETENCIES|TECHNOLOGIES)$/.test(upper)) {
      current = "skills";
      continue;
    }
    if (/^(PROJECTS|KEY PROJECTS)$/.test(upper)) {
      current = "projects";
      continue;
    }
    if (/^(CERTIFICATIONS|CERTIFICATES|LICENSES)$/.test(upper)) {
      current = "certifications";
      continue;
    }
    if (/^(ACHIEVEMENTS|KEY ACHIEVEMENTS|AWARDS|HONORS)$/.test(upper)) {
      current = "achievements";
      continue;
    }
    if (/^(LANGUAGES)$/.test(upper)) {
      current = "languages";
      continue;
    }
    if (!sectionBuckets[current]) sectionBuckets[current] = [];
    sectionBuckets[current].push(line);
  }

  const skillTokens = (sectionBuckets.skills || [])
    .join(", ")
    .split(/[,•|/\n]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 1 && s.length < 40);

  const experience: ResumeData["experience"] = [];
  for (const line of sectionBuckets.experience || []) {
    if (/^[-•*]/.test(line)) {
      if (experience.length > 0) {
        experience[experience.length - 1].achievements.push(line.replace(/^[-•*]\s*/, ""));
      }
    } else if (line.includes("-") || line.includes("|") || /\d{4}/.test(line)) {
      const [leftPart, rightPart] = line.split(/\s*[-–|]\s*/);
      experience.push({
        id: `exp_fb_${experience.length}_${Date.now()}`,
        position: (leftPart || line).trim(),
        company: (rightPart || "").replace(/\([^)]*$/g, "").replace(/\(.*?\)/g, "").trim(),
        location: "",
        startDate: (line.match(/(?:19|20)\d{2}/)?.[0] || "").trim(),
        endDate: /present|current/i.test(line) ? "Present" : (line.match(/(?:19|20)\d{2}/g)?.[1] || "").trim(),
        current: /present|current/i.test(line),
        description: "",
        achievements: [],
      });
    } else if (experience.length > 0) {
      experience[experience.length - 1].description = [
        experience[experience.length - 1].description,
        line,
      ]
        .filter(Boolean)
        .join(" ");
    }
  }

  const education: ResumeData["education"] = (sectionBuckets.education || []).map((line, idx) => {
    const parts = line.split(/\s*[-–|]\s*/);
    const years = line.match(/(?:19|20)\d{2}/g) || [];
    return {
      id: `edu_fb_${idx}_${Date.now()}`,
      degree: (parts[0] || line).trim(),
      institution: (parts[1] || "").replace(/\([^)]*$/g, "").replace(/\(.*?\)/g, "").trim(),
      field: "",
      location: "",
      startDate: years[0] || "",
      endDate: years[1] || years[0] || "",
    };
  });

  const projects: ResumeData["projects"] = (sectionBuckets.projects || []).map((line, idx) => {
    const [name, ...rest] = line.split(/\s*[-–:]\s*/);
    return {
      id: `proj_fb_${idx}_${Date.now()}`,
      name: (name || line).trim(),
      description: rest.join(" - ").trim(),
      technologies: [],
      achievements: [],
    };
  });

  const languages = (sectionBuckets.languages || [])
    .join(", ")
    .split(/[,|•\n]+/)
    .map((l) => l.trim())
    .filter(Boolean);

  return {
    personalInfo: {
      fullName,
      professionalTitle: titleCandidate,
      email: emailMatch?.[0] || "",
      phone: phoneMatch?.[0]?.trim() || "",
      location: locationSegment || "",
      linkedin: linkedinMatch?.[0] || "",
      github: githubMatch?.[0] || "",
    },
    summary: (sectionBuckets.summary || []).join(" "),
    experience,
    education,
    skills: categorizeSkills(skillTokens),
    projects,
    certifications: (sectionBuckets.certifications || []).map((c, idx) => ({
      id: `cert_fb_${idx}_${Date.now()}`,
      name: c,
      issuer: "",
      date: "",
    })),
    achievements: (sectionBuckets.achievements || []).map((a, idx) => ({
      id: `ach_fb_${idx}_${Date.now()}`,
      title: a.slice(0, 60),
      description: a,
    })),
    languages,
  };
}

/**
 * Extracts raw text from an uploaded PDF/DOCX/DOC/TXT/image resume file via /api/resume/parse,
 * then structures every field cleanly via /api/parse-resume and /api/analyze-resume (with fast
 * deterministic fallback) so all sections auto-fill immediately inside Hirevix. Resume Studio.
 */
export async function extractAndAdaptResumeFile(file: File): Promise<{
  resumeData: ResumeData;
  extractedText: string;
}> {
  const formData = new FormData();
  formData.append("file", file);

  const parseJson = await fetchJsonWithTimeout(
    "/api/resume/parse",
    { method: "POST", body: formData },
    20000
  );

  if (!parseJson) {
    throw new Error("Could not extract text from this resume file.");
  }

  const rawText: string = parseJson?.text || "";
  if (!rawText || rawText.trim().length < 20) {
    throw new Error("The uploaded file contains too little readable text.");
  }

  // Run structured LLM extractor + universal deterministic engine with fast timeouts
  const [geminiRes, universalRes] = await Promise.all([
    fetchJsonWithTimeout(
      "/api/parse-resume",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: rawText,
          fileName: file.name,
          fileType: file.type,
        }),
      },
      7000
    ),
    fetchJsonWithTimeout(
      "/api/analyze-resume",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resumeText: rawText,
          fileName: file.name,
        }),
      },
      8000
    ),
  ]);

  const fallbackParsed = parseRawTextFallback(rawText);
  const adapted = universalRes
    ? convertAnalysisResultToResumeData(universalRes, rawText)
    : fallbackParsed;

  const baseAdapted: ResumeData = {
    ...adapted,
    personalInfo: {
      fullName: adapted.personalInfo.fullName || fallbackParsed.personalInfo.fullName,
      professionalTitle:
        adapted.personalInfo.professionalTitle || fallbackParsed.personalInfo.professionalTitle,
      email: adapted.personalInfo.email || fallbackParsed.personalInfo.email,
      phone: adapted.personalInfo.phone || fallbackParsed.personalInfo.phone,
      location: adapted.personalInfo.location || fallbackParsed.personalInfo.location,
      linkedin: adapted.personalInfo.linkedin || fallbackParsed.personalInfo.linkedin,
      github: adapted.personalInfo.github || fallbackParsed.personalInfo.github,
      portfolio: adapted.personalInfo.portfolio || fallbackParsed.personalInfo.portfolio,
    },
    summary: adapted.summary || fallbackParsed.summary,
    experience:
      adapted.experience && adapted.experience.length > 0
        ? adapted.experience
        : fallbackParsed.experience,
    education:
      adapted.education && adapted.education.length > 0
        ? adapted.education
        : fallbackParsed.education,
    skills:
      Object.values(adapted.skills || {}).some((arr) => Array.isArray(arr) && arr.length > 0)
        ? adapted.skills
        : fallbackParsed.skills,
    projects:
      adapted.projects && adapted.projects.length > 0
        ? adapted.projects
        : fallbackParsed.projects,
    certifications:
      adapted.certifications && adapted.certifications.length > 0
        ? adapted.certifications
        : fallbackParsed.certifications,
    achievements:
      adapted.achievements && adapted.achievements.length > 0
        ? adapted.achievements
        : fallbackParsed.achievements,
    languages:
      adapted.languages && adapted.languages.length > 0
        ? adapted.languages
        : fallbackParsed.languages,
  };

  const g = geminiRes?.data || geminiRes;
  if (!g || typeof g !== "object" || g.error) {
    return { resumeData: baseAdapted, extractedText: rawText };
  }

  const gPersonal = g.personalInfo || {};
  const mergedPersonal = {
    fullName:
      gPersonal.name ||
      gPersonal.fullName ||
      baseAdapted.personalInfo.fullName ||
      DEFAULT_RESUME_DATA.personalInfo.fullName,
    professionalTitle:
      gPersonal.title ||
      gPersonal.professionalTitle ||
      baseAdapted.personalInfo.professionalTitle ||
      "",
    email: gPersonal.email || baseAdapted.personalInfo.email || "",
    phone: gPersonal.phone || baseAdapted.personalInfo.phone || "",
    location: gPersonal.location || baseAdapted.personalInfo.location || "",
    linkedin: gPersonal.linkedin || baseAdapted.personalInfo.linkedin || "",
    github: gPersonal.github || baseAdapted.personalInfo.github || "",
    portfolio: gPersonal.portfolio || baseAdapted.personalInfo.portfolio || "",
  };

  const mergedExp =
    Array.isArray(g.experience) && g.experience.length > 0
      ? g.experience.map((exp: any, idx: number) => {
          const dur = String(exp.duration || "");
          const parts = dur.split(/\s*[-–to]+\s*/i);
          const endRaw = (parts[1] || exp.endDate || "").trim();
          const isCurrent = /present|current|now/i.test(endRaw) || Boolean(exp.current);
          return {
            id: `exp_up_${idx}_${Date.now()}`,
            company: exp.company || "",
            position: exp.role || exp.position || "",
            location: exp.location || "",
            startDate: (parts[0] || exp.startDate || "").trim(),
            endDate: isCurrent ? "Present" : endRaw,
            current: isCurrent,
            description: exp.description || "",
            achievements: Array.isArray(exp.bullets)
              ? exp.bullets.filter(Boolean)
              : Array.isArray(exp.achievements)
              ? exp.achievements.filter(Boolean)
              : [],
          };
        })
      : baseAdapted.experience;

  const mergedEdu =
    Array.isArray(g.education) && g.education.length > 0
      ? g.education.map((edu: any, idx: number) => ({
          id: `edu_up_${idx}_${Date.now()}`,
          institution: edu.institution || "",
          degree: edu.degree || "",
          field: edu.field || "",
          location: edu.location || "",
          startDate: edu.startDate || "",
          endDate: edu.year || edu.endDate || "",
          grade: edu.gpa || edu.grade || "",
        }))
      : baseAdapted.education;

  const gSkillsRaw = g.skills || {};
  const combinedSkillTokens = [
    ...(Array.isArray(gSkillsRaw.technical) ? gSkillsRaw.technical : []),
    ...(Array.isArray(gSkillsRaw.tools) ? gSkillsRaw.tools : []),
    ...(Array.isArray(gSkillsRaw.frameworks) ? gSkillsRaw.frameworks : []),
    ...(Array.isArray(gSkillsRaw.languages) ? gSkillsRaw.languages : []),
  ];
  const categorized = categorizeSkills(combinedSkillTokens);
  const mergedSkills =
    combinedSkillTokens.length > 0
      ? {
          technical: gSkillsRaw.technical?.length ? gSkillsRaw.technical : categorized.technical,
          soft: gSkillsRaw.soft?.length ? gSkillsRaw.soft : baseAdapted.skills.soft,
          tools: gSkillsRaw.tools?.length ? gSkillsRaw.tools : categorized.tools,
          frameworks: gSkillsRaw.frameworks?.length ? gSkillsRaw.frameworks : categorized.frameworks,
          languages: gSkillsRaw.languages?.length ? gSkillsRaw.languages : categorized.languages,
        }
      : baseAdapted.skills;

  const mergedProjects =
    Array.isArray(g.projects) && g.projects.length > 0
      ? g.projects.map((p: any, idx: number) => ({
          id: `proj_up_${idx}_${Date.now()}`,
          name: p.name || "",
          description: p.description || "",
          technologies: Array.isArray(p.technologies) ? p.technologies : [],
          url: p.url || "",
          achievements: Array.isArray(p.achievements) ? p.achievements : [],
        }))
      : baseAdapted.projects;

  const mergedCerts =
    Array.isArray(g.certifications) && g.certifications.length > 0
      ? g.certifications.map((c: any, idx: number) => ({
          id: `cert_up_${idx}_${Date.now()}`,
          name: typeof c === "string" ? c : c.name || "",
          issuer: typeof c === "string" ? "" : c.issuer || "",
          date: typeof c === "string" ? "" : c.year || c.date || "",
        }))
      : baseAdapted.certifications;

  const mergedAch =
    Array.isArray(g.achievements) && g.achievements.length > 0
      ? g.achievements.map((a: any, idx: number) => ({
          id: `ach_up_${idx}_${Date.now()}`,
          title: typeof a === "string" ? a.slice(0, 60) : a.title || "",
          description: typeof a === "string" ? a : a.description || "",
        }))
      : baseAdapted.achievements;

  const mergedLangs =
    Array.isArray(g.languages) && g.languages.length > 0
      ? g.languages.map((l: any) =>
          typeof l === "string" ? l : `${l.name || l.language || ""} (${l.level || "Proficient"})`
        )
      : baseAdapted.languages;

  return {
    extractedText: rawText,
    resumeData: {
      ...baseAdapted,
      personalInfo: mergedPersonal,
      summary: g.summary || baseAdapted.summary || "",
      experience: mergedExp,
      education: mergedEdu,
      skills: mergedSkills,
      projects: mergedProjects,
      certifications: mergedCerts,
      achievements: mergedAch,
      languages: mergedLangs,
    },
  };
}
