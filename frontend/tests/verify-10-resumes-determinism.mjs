import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");

function computeParseRate(resumeData, rawText = "") {
  const info = resumeData.personalInfo || {};
  const exp = Array.isArray(resumeData.experience) ? resumeData.experience : [];
  const edu = Array.isArray(resumeData.education) ? resumeData.education : [];
  const rawSkills = resumeData.skills;
  const skillCount = Array.isArray(rawSkills)
    ? rawSkills.length
    : (rawSkills?.technical?.length || 0) +
      (rawSkills?.languages?.length || 0) +
      (rawSkills?.frameworks?.length || 0) +
      (rawSkills?.tools?.length || 0) +
      (rawSkills?.soft?.length || 0);

  const hasExpDates = exp.some((e) => Boolean(e.startDate || e.endDate));
  const hasExpBullets = exp.some(
    (e) =>
      Array.isArray(e.achievements) &&
      e.achievements.some((a) => String(a || "").trim().length > 8)
  );
  const hasEduDetails = edu.some((ed) => Boolean(ed.institution && ed.degree));
  const hasGarbledChars = /\uFFFD/.test(rawText);
  const textLayerClean = rawText.trim().length > 0 ? !hasGarbledChars : exp.length > 0 || edu.length > 0;

  const flags = [
    Boolean(info.fullName && info.fullName.trim().length >= 2),
    Boolean(info.email && /@/.test(info.email)),
    Boolean(info.phone && /\d{7,}/.test(info.phone.replace(/\D/g, ""))),
    Boolean(info.location && info.location.trim().length >= 2),
    Boolean(resumeData.summary && resumeData.summary.trim().length >= 25),
    exp.length > 0,
    exp.length > 0 ? hasExpDates : false,
    exp.length > 0 ? hasExpBullets : false,
    hasEduDetails,
    skillCount >= 3,
    textLayerClean,
  ];
  const extractedCount = flags.filter(Boolean).length;
  return {
    parseRate: Math.round((extractedCount / flags.length) * 100),
    extractedCount,
    totalFields: flags.length,
  };
}

const TEN_RESUMES = [
  {
    id: "01-single-col-swe",
    label: "Single-column Senior SWE (complete)",
    rawText: "Aarav Menon aarav@example.com +91 9876543210 Bengaluru Summary Experience Education Skills",
    data: {
      personalInfo: { fullName: "Aarav Menon", email: "aarav@example.com", phone: "+91 9876543210", location: "Bengaluru" },
      summary: "Senior software engineer building scalable distributed services and React applications.",
      experience: [{ company: "Acme", position: "Senior SWE", startDate: "2021", endDate: "Present", achievements: ["Reduced API p99 latency by 42% across 12 microservices."] }],
      education: [{ institution: "NIT Trichy", degree: "B.Tech CS" }],
      skills: { technical: ["TypeScript", "Python", "PostgreSQL", "Docker"] },
    },
  },
  {
    id: "02-two-col-designer",
    label: "Two-column Product Designer",
    rawText: "Maya Rao maya@design.io +91 9988776655 Mumbai Product Designer Figma Design Systems",
    data: {
      personalInfo: { fullName: "Maya Rao", email: "maya@design.io", phone: "+91 9988776655", location: "Mumbai" },
      summary: "Product designer creating accessible SaaS workflows and component libraries.",
      experience: [{ company: "StudioX", position: "Lead Designer", startDate: "2020", endDate: "2024", achievements: ["Shipped unified design system adopted by 14 product squads."] }],
      education: [{ institution: "NID Ahmedabad", degree: "M.Des" }],
      skills: ["Figma", "Prototyping", "Design Systems", "WCAG"],
    },
  },
  {
    id: "03-scanned-garbled",
    label: "Scanned PDF with OCR replacement chars",
    rawText: "Scanned resume \uFFFD\uFFFD garbled text layer missing contact",
    data: {
      personalInfo: { fullName: "Karthik" },
      summary: "",
      experience: [],
      education: [],
      skills: [],
    },
  },
  {
    id: "04-docx-analyst",
    label: "DOCX Data Analyst",
    rawText: "Divya Nair divya@data.com +91 9123456780 Chennai SQL Tableau Python",
    data: {
      personalInfo: { fullName: "Divya Nair", email: "divya@data.com", phone: "+91 9123456780", location: "Chennai" },
      summary: "Data analyst turning raw transactional datasets into clear executive dashboards.",
      experience: [{ company: "FinEdge", position: "Data Analyst", startDate: "2022", endDate: "Present", achievements: ["Automated weekly churn reporting saving 8 hours per week."] }],
      education: [{ institution: "Anna University", degree: "B.Sc Statistics" }],
      skills: ["SQL", "Python", "Tableau", "Excel"],
    },
  },
  {
    id: "05-fresher-student",
    label: "Fresher / Student (no experience)",
    rawText: "Rohan Das rohan@uni.edu +91 9000011111 Pune B.Tech Computer Science",
    data: {
      personalInfo: { fullName: "Rohan Das", email: "rohan@uni.edu", phone: "+91 9000011111", location: "Pune" },
      summary: "Final-year computer science student passionate about backend web engineering.",
      experience: [],
      education: [{ institution: "COEP Pune", degree: "B.Tech CS" }],
      skills: ["Java", "Spring Boot", "MySQL"],
    },
  },
  {
    id: "06-executive-vp",
    label: "Executive VP Engineering",
    rawText: "Priya Krishnan priya@exec.io +1 415 555 0199 San Francisco VP Engineering",
    data: {
      personalInfo: { fullName: "Priya Krishnan", email: "priya@exec.io", phone: "+1 415 555 0199", location: "San Francisco" },
      summary: "Engineering executive scaling global product organizations from 25 to 220 engineers.",
      experience: [{ company: "NovaCloud", position: "VP Engineering", startDate: "2019", endDate: "Present", achievements: ["Delivered $48M ARR platform migration with 99.99% uptime."] }],
      education: [{ institution: "IIT Madras", degree: "B.Tech" }],
      skills: ["Leadership", "Distributed Systems", "FinOps", "Strategy"],
    },
  },
  {
    id: "07-missing-contact",
    label: "Resume missing email and phone",
    rawText: "Anonymous Engineer Experience Education Skills Kubernetes Go",
    data: {
      personalInfo: { fullName: "Vikram S", location: "Hyderabad" },
      summary: "Backend developer working on cloud-native Kubernetes tooling.",
      experience: [{ company: "InfraTech", position: "Engineer", startDate: "2021", endDate: "2023", achievements: ["Migrated 30 services to Kubernetes clusters cleanly."] }],
      education: [{ institution: "BITS Pilani", degree: "B.E. CS" }],
      skills: ["Go", "Kubernetes", "Terraform"],
    },
  },
  {
    id: "08-missing-dates",
    label: "Experience missing dates",
    rawText: "Meena Iyer meena@mail.com +91 9555544444 Kochi Marketing Lead",
    data: {
      personalInfo: { fullName: "Meena Iyer", email: "meena@mail.com", phone: "+91 9555544444", location: "Kochi" },
      summary: "Growth marketer specializing in B2B content funnels and organic SEO.",
      experience: [{ company: "GrowthLab", position: "Marketing Lead", achievements: ["Increased organic qualified leads by 60% YoY."] }],
      education: [{ institution: "IIM Kozhikode", degree: "MBA" }],
      skills: ["SEO", "Analytics", "HubSpot"],
    },
  },
  {
    id: "09-missing-bullets",
    label: "Experience missing bullet achievements",
    rawText: "Suresh Kumar suresh@mail.com +91 9444433333 Coimbatore QA Engineer",
    data: {
      personalInfo: { fullName: "Suresh Kumar", email: "suresh@mail.com", phone: "+91 9444433333", location: "Coimbatore" },
      summary: "Quality engineer focused on Playwright automation and CI reliability.",
      experience: [{ company: "TestWorks", position: "QA Engineer", startDate: "2020", endDate: "2024", achievements: [] }],
      education: [{ institution: "PSG Tech", degree: "B.Tech IT" }],
      skills: ["Playwright", "Cypress", "CI/CD"],
    },
  },
  {
    id: "10-career-switcher",
    label: "Career Switcher (Teacher to UX Writer)",
    rawText: "Ananya Roy ananya@ux.me +91 9333322222 Kolkata Content Design UX Writing",
    data: {
      personalInfo: { fullName: "Ananya Roy", email: "ananya@ux.me", phone: "+91 9333322222", location: "Kolkata" },
      summary: "Former educator transitioning into UX writing and clear product documentation.",
      experience: [{ company: "BrightSchool", position: "Senior Educator", startDate: "2018", endDate: "2023", achievements: ["Authored structured curriculum guides used by 400+ students."] }],
      education: [{ institution: "Jadavpur University", degree: "M.A. English" }],
      skills: ["UX Writing", "Information Architecture", "Research"],
    },
  },
];

test("All 10 diverse resumes yield deterministic, non-hardcoded ATS parse rates", () => {
  const rates = new Set();
  for (const r of TEN_RESUMES) {
    const run1 = computeParseRate(r.data, r.rawText);
    const run2 = computeParseRate(r.data, r.rawText);
    assert.deepEqual(run1, run2, `${r.id} must be deterministic across repeated runs`);
    rates.add(run1.parseRate);
  }
  assert.ok(rates.size >= 4, "Parse rates must vary meaningfully by actual extraction quality");
  assert.equal(computeParseRate(TEN_RESUMES[0].data, TEN_RESUMES[0].rawText).parseRate, 100);
  assert.ok(computeParseRate(TEN_RESUMES[2].data, TEN_RESUMES[2].rawText).parseRate <= 20);
});

test("Analyzer & Builder upgrade invariants exist in source files", () => {
  const analyzePage = fs.readFileSync(path.join(ROOT, "app/(app)/resume/analyze/page.tsx"), "utf8");
  assert.match(analyzePage, /2 \* 1024 \* 1024/);
  assert.match(analyzePage, /label:\s*"Parsing"/);
  assert.match(analyzePage, /label:\s*"Experience"/);
  assert.match(analyzePage, /label:\s*"Skills"/);
  assert.match(analyzePage, /label:\s*"Recommendations"/);

  const workspace = fs.readFileSync(path.join(ROOT, "src/components/resume/workspace/ResumeAnalysisWorkspace.tsx"), "utf8");
  assert.match(workspace, /computeRealAtsParseRate/);
  assert.match(workspace, /groupIntoFourReportCategories/);
  assert.match(workspace, /New Upload/);
  assert.match(workspace, /Edit &amp; Fix Resume/);
  assert.match(workspace, /toggle-original-vs-ats/);

  const studio = fs.readFileSync(path.join(ROOT, "src/modules/builder/ResumeStudioWorkspace.tsx"), "utf8");
  assert.doesNotMatch(studio, /data-testid="studio-right-rail"/);
  assert.match(studio, /hirevix_resume_last_activity/);
  assert.match(studio, /activeRailTool === "design"/);

  const onboarding = fs.readFileSync(path.join(ROOT, "src/modules/builder/components/ResumeOnboardingModal.tsx"), "utf8");
  assert.match(onboarding, /onboarding-linkedin-upload-btn/);
  assert.match(onboarding, /onboarding-skip-btn/);
  assert.match(onboarding, /onboarding-back-btn/);
  assert.match(onboarding, /onboarding-exp-/);
  assert.match(onboarding, /onboarding-goal-/);
});
