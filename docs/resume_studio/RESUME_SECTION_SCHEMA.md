# Resume Section Schema & Data Model Specification

## 1. 14 Canonical Supported Sections
The Hirevix Resume Studio provides full authoring, reordering, and visibility management across 14 canonical sections:

| # | Section Key | UI Title | Data Model Binding | Primary Fields |
| :- | :--- | :--- | :--- | :--- |
| 1 | `personalInfo` | Personal Information | `resumeData.personalInfo` | Full Name, Title, Email, Phone, Location, LinkedIn, GitHub, Portfolio |
| 2 | `summary` | Professional Summary | `resumeData.summary` | Executive career overview (text) |
| 3 | `experience` | Work Experience | `resumeData.experience[]` | Company, Position, Location, Dates, Current flag, Achievements (bullets) |
| 4 | `education` | Education | `resumeData.education[]` | Institution, Degree, Field, Location, Dates, Grade/GPA, Honors |
| 5 | `technicalSkills` | Technical Skills | `resumeData.skills.technical[]`, `frameworks[]`, `tools[]`, `languages[]` | Categorized tech stacks |
| 6 | `softSkills` | Soft & Leadership Skills | `resumeData.skills.soft[]` | Communication, Agility, Mentorship |
| 7 | `projects` | Featured Projects | `resumeData.projects[]` | Name, Description, Technologies, URL, GitHub, Achievements |
| 8 | `certifications` | Certifications | `resumeData.certifications[]` | Name, Issuer, Date, Credential URL |
| 9 | `internships` | Internships | `resumeData.training[]` / `experience[]` | Internship role, Organization, Date, Achievements |
| 10 | `achievements` | Key Achievements | `resumeData.achievements[]` | Title, Description, Date |
| 11 | `publications` | Publications & Research | `resumeData.publications[]` | Title, Publisher, Date, URL |
| 12 | `volunteer` | Volunteering | `resumeData.volunteer[]` | Role, Organization, Date, Description |
| 13 | `languages` | Languages | `resumeData.languages[]` | Language name & proficiency level |
| 14 | `customSections` | Custom Sections | `resumeData.customSections[]` | Title, Content, Items (bullets) |

---

## 2. Type Interfaces (`template-types.ts`)

```typescript
export interface ResumeData {
  personalInfo: PersonalInfo;
  summary: string;
  objective?: string;
  experience: WorkExperience[];
  education: Education[];
  skills: SkillCategoryMap;
  projects: ProjectItem[];
  certifications: CertificationItem[];
  achievements: AchievementItem[];
  publications?: PublicationItem[];
  languages?: string[];
  training?: TrainingItem[];
  awards?: AwardItem[];
  volunteer?: VolunteerItem[];
  references?: ReferenceItem[];
  customSections?: CustomSectionItem[];
  preferences?: Record<string, any>;
}
```

---

## 3. Section Visibility Invariant
When a user toggles visibility off for section $S$:
1. $S$ is appended to `hiddenSections: string[]`.
2. When creating `visibleResumeData` for preview and printing, $S$ is set to empty (`[]` or `""`).
3. Master `resumeData` retains all values unaltered in storage and version state.
4. Toggling $S$ back on immediately restores its full content into view with zero data loss.
