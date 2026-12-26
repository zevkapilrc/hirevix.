import {
  ResumeData,
  SectionFieldToggles,
} from "@/src/modules/templates/types/template-types";

export interface SectionToggleOption {
  key: keyof SectionFieldToggles;
  label: string;
  defaultValue?: boolean;
}

export interface SectionSegmentedOption {
  key: keyof SectionFieldToggles;
  label: string;
  options: { value: string; label: string }[];
  defaultValue: string;
}

export interface SectionSettingsSchema {
  sectionKey: string;
  title: string;
  deletable: boolean;
  toggles: SectionToggleOption[];
  segmented?: SectionSegmentedOption[];
}

export const SECTION_SETTINGS_SCHEMAS: Record<string, SectionSettingsSchema> = {
  personalInfo: {
    sectionKey: "personalInfo",
    title: "Header & Contact",
    deletable: false,
    toggles: [
      { key: "showTitle", label: "Job title", defaultValue: true },
      { key: "showPhone", label: "Phone", defaultValue: true },
      { key: "showEmail", label: "Email", defaultValue: true },
      { key: "showLinks", label: "Links", defaultValue: true },
      { key: "showLocation", label: "Location", defaultValue: true },
      { key: "showPhoto", label: "Photo", defaultValue: true },
      { key: "showIcons", label: "Icons", defaultValue: true },
    ],
    segmented: [
      {
        key: "photoShape",
        label: "Photo shape",
        defaultValue: "circle",
        options: [
          { value: "circle", label: "Circle" },
          { value: "rounded", label: "Rounded" },
          { value: "square", label: "Square" },
        ],
      },
    ],
  },
  summary: {
    sectionKey: "summary",
    title: "Summary",
    deletable: true,
    toggles: [{ key: "showTitle", label: "Show title", defaultValue: true }],
  },
  experience: {
    sectionKey: "experience",
    title: "Experience",
    deletable: true,
    toggles: [
      { key: "showTitle", label: "Show title", defaultValue: true },
      { key: "showCompany", label: "Company", defaultValue: true },
      { key: "showDescription", label: "Description", defaultValue: true },
      { key: "showBullets", label: "Bullets", defaultValue: true },
      { key: "showDate", label: "Dates", defaultValue: true },
      { key: "showLocation", label: "Location", defaultValue: true },
      { key: "showCompanyLink", label: "Company link", defaultValue: true },
      { key: "showIcons", label: "Icons", defaultValue: true },
    ],
  },
  education: {
    sectionKey: "education",
    title: "Education",
    deletable: true,
    toggles: [
      { key: "showTitle", label: "Show title", defaultValue: true },
      { key: "showDegree", label: "Degree", defaultValue: true },
      { key: "showDescription", label: "Description", defaultValue: true },
      { key: "showDate", label: "Dates", defaultValue: true },
      { key: "showLocation", label: "Location", defaultValue: true },
      { key: "showGpa", label: "GPA / CGPA", defaultValue: true },
      { key: "showCoursework", label: "Coursework", defaultValue: true },
      { key: "showIcons", label: "Icons", defaultValue: true },
    ],
  },
  projects: {
    sectionKey: "projects",
    title: "Projects",
    deletable: true,
    toggles: [
      { key: "showTitle", label: "Show title", defaultValue: true },
      { key: "showDescription", label: "Description", defaultValue: true },
      { key: "showBullets", label: "Bullets", defaultValue: true },
      { key: "showDate", label: "Dates", defaultValue: true },
      { key: "showTechStack", label: "Tech stack", defaultValue: true },
      { key: "showLiveLink", label: "Live link", defaultValue: true },
      { key: "showRepoLink", label: "Repo link", defaultValue: true },
      { key: "showIcons", label: "Icons", defaultValue: true },
    ],
  },
  training: {
    sectionKey: "training",
    title: "Internships & Training",
    deletable: true,
    toggles: [
      { key: "showTitle", label: "Show title", defaultValue: true },
      { key: "showCompany", label: "Company / Org", defaultValue: true },
      { key: "showDescription", label: "Description", defaultValue: true },
      { key: "showDate", label: "Dates", defaultValue: true },
      { key: "showIcons", label: "Icons", defaultValue: true },
    ],
  },
  skills: {
    sectionKey: "skills",
    title: "Skills",
    deletable: true,
    toggles: [
      { key: "showTitle", label: "Show title", defaultValue: true },
      { key: "showCategoryNames", label: "Category names", defaultValue: true },
      { key: "showProficiency", label: "Proficiency level", defaultValue: true },
      { key: "showIcons", label: "Icons", defaultValue: true },
    ],
    segmented: [
      {
        key: "skillsLayout",
        label: "Layout",
        defaultValue: "chips",
        options: [
          { value: "chips", label: "Chips" },
          { value: "comma", label: "Comma" },
          { value: "list", label: "List" },
          { value: "bars", label: "Bars" },
        ],
      },
    ],
  },
  certifications: {
    sectionKey: "certifications",
    title: "Certifications",
    deletable: true,
    toggles: [
      { key: "showTitle", label: "Show title", defaultValue: true },
      { key: "showIssuer", label: "Issuer", defaultValue: true },
      { key: "showDate", label: "Date", defaultValue: true },
      { key: "showCredentialLink", label: "Credential link", defaultValue: true },
      { key: "showIcons", label: "Icons", defaultValue: true },
    ],
  },
  achievements: {
    sectionKey: "achievements",
    title: "Achievements",
    deletable: true,
    toggles: [
      { key: "showTitle", label: "Show title", defaultValue: true },
      { key: "showDescription", label: "Description", defaultValue: true },
      { key: "showDate", label: "Date", defaultValue: true },
      { key: "showIcons", label: "Icons", defaultValue: true },
    ],
  },
  publications: {
    sectionKey: "publications",
    title: "Publications",
    deletable: true,
    toggles: [
      { key: "showTitle", label: "Show title", defaultValue: true },
      { key: "showAuthors", label: "Authors", defaultValue: true },
      { key: "showPublisher", label: "Publisher", defaultValue: true },
      { key: "showDate", label: "Date", defaultValue: true },
      { key: "showLink", label: "Link", defaultValue: true },
      { key: "showDescription", label: "Description", defaultValue: true },
    ],
  },
  awards: {
    sectionKey: "awards",
    title: "Awards",
    deletable: true,
    toggles: [
      { key: "showTitle", label: "Show title", defaultValue: true },
      { key: "showIssuer", label: "Issuer", defaultValue: true },
      { key: "showDate", label: "Date", defaultValue: true },
      { key: "showDescription", label: "Description", defaultValue: true },
    ],
  },
  languages: {
    sectionKey: "languages",
    title: "Languages",
    deletable: true,
    toggles: [
      { key: "showTitle", label: "Show title", defaultValue: true },
      { key: "showLevel", label: "Level", defaultValue: true },
      { key: "showIcons", label: "Icons", defaultValue: true },
    ],
    segmented: [
      {
        key: "languageStyle",
        label: "Style",
        defaultValue: "bars",
        options: [
          { value: "text", label: "Text" },
          { value: "dots", label: "Dots" },
          { value: "bars", label: "Bars" },
        ],
      },
    ],
  },
  interests: {
    sectionKey: "interests",
    title: "Interests",
    deletable: true,
    toggles: [
      { key: "showTitle", label: "Show title", defaultValue: true },
      { key: "showIcons", label: "Icons", defaultValue: true },
    ],
    segmented: [
      {
        key: "interestsLayout",
        label: "Layout",
        defaultValue: "chips",
        options: [
          { value: "chips", label: "Chips" },
          { value: "list", label: "List" },
        ],
      },
    ],
  },
  volunteer: {
    sectionKey: "volunteer",
    title: "Volunteering",
    deletable: true,
    toggles: [
      { key: "showTitle", label: "Show title", defaultValue: true },
      { key: "showOrganization", label: "Organisation", defaultValue: true },
      { key: "showDescription", label: "Description", defaultValue: true },
      { key: "showDate", label: "Dates", defaultValue: true },
      { key: "showLocation", label: "Location", defaultValue: true },
      { key: "showIcons", label: "Icons", defaultValue: true },
    ],
  },
  references: {
    sectionKey: "references",
    title: "References",
    deletable: true,
    toggles: [
      { key: "showTitle", label: "Show title", defaultValue: true },
      { key: "showCompany", label: "Company", defaultValue: true },
      { key: "showEmail", label: "Email", defaultValue: true },
      { key: "showPhone", label: "Phone", defaultValue: true },
      { key: "showAvailableOnRequest", label: "Available on request", defaultValue: false },
    ],
  },
  customSections: {
    sectionKey: "customSections",
    title: "Custom Section",
    deletable: true,
    toggles: [
      { key: "showTitle", label: "Show title", defaultValue: true },
      { key: "showSubtitle", label: "Subtitle", defaultValue: true },
      { key: "showDescription", label: "Description", defaultValue: true },
      { key: "showBullets", label: "Bullets", defaultValue: true },
      { key: "showDate", label: "Dates", defaultValue: true },
      { key: "showLocation", label: "Location", defaultValue: true },
      { key: "showLink", label: "Link", defaultValue: true },
      { key: "showIcons", label: "Icons", defaultValue: true },
    ],
  },
};

export function getSectionSettingsSchema(sectionKey: string): SectionSettingsSchema {
  return (
    SECTION_SETTINGS_SCHEMAS[sectionKey] || {
      sectionKey,
      title: sectionKey.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase()),
      deletable: true,
      toggles: [
        { key: "showTitle", label: "Show title", defaultValue: true },
        { key: "showDescription", label: "Description", defaultValue: true },
        { key: "showDate", label: "Dates", defaultValue: true },
        { key: "showIcons", label: "Icons", defaultValue: true },
      ],
    }
  );
}

function isOn(
  toggles: SectionFieldToggles | undefined,
  key: keyof SectionFieldToggles,
  defaultVal = true
): boolean {
  if (!toggles) return defaultVal;
  const val = toggles[key];
  return val === undefined ? defaultVal : Boolean(val);
}

/**
 * Projects ResumeData for display & export according to per-section field toggles
 * without mutating or erasing underlying user data.
 */
export function applySectionFieldTogglesToResumeData(
  data: ResumeData,
  allToggles: Record<string, SectionFieldToggles> | undefined
): ResumeData {
  if (!allToggles || Object.keys(allToggles).length === 0) return data;

  const pT = allToggles.personalInfo;
  const expT = allToggles.experience;
  const eduT = allToggles.education;
  const projT = allToggles.projects;
  const trainT = allToggles.training;
  const certT = allToggles.certifications;
  const achT = allToggles.achievements;
  const pubT = allToggles.publications;
  const awdT = allToggles.awards;
  const langT = allToggles.languages;
  const volT = allToggles.volunteer;
  const refT = allToggles.references;
  const custT = allToggles.customSections;

  return {
    ...data,
    personalInfo: pT
      ? {
          ...data.personalInfo,
          professionalTitle: isOn(pT, "showTitle") ? data.personalInfo.professionalTitle : "",
          phone: isOn(pT, "showPhone") ? data.personalInfo.phone : "",
          email: isOn(pT, "showEmail") ? data.personalInfo.email : "",
          location: isOn(pT, "showLocation") ? data.personalInfo.location : "",
          linkedin: isOn(pT, "showLinks") ? data.personalInfo.linkedin : "",
          github: isOn(pT, "showLinks") ? data.personalInfo.github : "",
          portfolio: isOn(pT, "showLinks") ? data.personalInfo.portfolio : "",
          profileImage: isOn(pT, "showPhoto") ? data.personalInfo.profileImage : undefined,
        }
      : data.personalInfo,
    experience: expT
      ? data.experience.map((e) => ({
          ...e,
          company: isOn(expT, "showCompany") ? e.company : "",
          description: isOn(expT, "showDescription") ? e.description : "",
          achievements: isOn(expT, "showBullets") ? e.achievements : [],
          startDate: isOn(expT, "showDate") ? e.startDate : "",
          endDate: isOn(expT, "showDate") ? e.endDate : "",
          current: isOn(expT, "showDate") ? e.current : false,
          location: isOn(expT, "showLocation") ? e.location : "",
        }))
      : data.experience,
    education: eduT
      ? data.education.map((e) => ({
          ...e,
          degree: isOn(eduT, "showDegree") ? e.degree : "",
          field: isOn(eduT, "showDescription") ? e.field : "",
          startDate: isOn(eduT, "showDate") ? e.startDate : "",
          endDate: isOn(eduT, "showDate") ? e.endDate : "",
          location: isOn(eduT, "showLocation") ? e.location : "",
          grade: isOn(eduT, "showGpa") ? e.grade : "",
          honors: isOn(eduT, "showCoursework") ? e.honors : [],
        }))
      : data.education,
    projects: projT
      ? data.projects.map((p) => ({
          ...p,
          description: isOn(projT, "showDescription") ? p.description : "",
          achievements: isOn(projT, "showBullets") ? p.achievements : [],
          technologies: isOn(projT, "showTechStack") ? p.technologies : [],
          url: isOn(projT, "showLiveLink") ? p.url : "",
          github: isOn(projT, "showRepoLink") ? p.github : "",
        }))
      : data.projects,
    training:
      trainT && data.training
        ? data.training.map((t) => ({
            ...t,
            institution: isOn(trainT, "showCompany") ? t.institution : "",
            date: isOn(trainT, "showDate") ? t.date : "",
          }))
        : data.training,
    certifications: certT
      ? data.certifications.map((c) => ({
          ...c,
          issuer: isOn(certT, "showIssuer") ? c.issuer : "",
          date: isOn(certT, "showDate") ? c.date : "",
          credentialUrl: isOn(certT, "showCredentialLink") ? c.credentialUrl : "",
        }))
      : data.certifications,
    achievements: achT
      ? data.achievements.map((a) => ({
          ...a,
          description: isOn(achT, "showDescription") ? a.description : "",
          date: isOn(achT, "showDate") ? a.date : "",
        }))
      : data.achievements,
    publications:
      pubT && data.publications
        ? data.publications.map((p) => ({
            ...p,
            publisher: isOn(pubT, "showPublisher") ? p.publisher : "",
            date: isOn(pubT, "showDate") ? p.date : "",
            url: isOn(pubT, "showLink") ? p.url : "",
          }))
        : data.publications,
    awards:
      awdT && data.awards
        ? data.awards.map((a) => ({
            ...a,
            issuer: isOn(awdT, "showIssuer") ? a.issuer : "",
            date: isOn(awdT, "showDate") ? a.date : "",
            description: isOn(awdT, "showDescription") ? a.description : "",
          }))
        : data.awards,
    languages:
      langT && data.languages
        ? data.languages.map((l) =>
            isOn(langT, "showLevel") ? l : l.replace(/\s*\([^)]*\)\s*$/, "").trim()
          )
        : data.languages,
    volunteer:
      volT && data.volunteer
        ? data.volunteer.map((v) => ({
            ...v,
            organization: isOn(volT, "showOrganization") ? v.organization : "",
            description: isOn(volT, "showDescription") ? v.description : "",
            date: isOn(volT, "showDate") ? v.date : "",
          }))
        : data.volunteer,
    references:
      refT && data.references
        ? isOn(refT, "showAvailableOnRequest", false)
          ? [{ id: "ref-req", name: "Available upon request", title: "", company: "", contact: "" }]
          : data.references.map((r) => ({
              ...r,
              company: isOn(refT, "showCompany") ? r.company : "",
              contact:
                !isOn(refT, "showEmail") && !isOn(refT, "showPhone")
                  ? ""
                  : r.contact,
            }))
        : data.references,
    customSections:
      custT && data.customSections
        ? data.customSections.map((c) => ({
            ...c,
            content: isOn(custT, "showDescription") ? c.content : "",
            items: isOn(custT, "showBullets") ? c.items : [],
          }))
        : data.customSections,
  };
}
