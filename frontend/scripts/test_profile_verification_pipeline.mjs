import assert from "assert";

// Simulation of Profile Extraction & Completeness Engine used in ProfileConfirmationScreen.tsx
function extractCandidateProfile(data) {
  const parsedProfile = data?.parsedProfile || {};
  const contact = data?.contact || {};
  const origContact = data?.originalResume?.contact || {};
  const candidate = data?.candidate || {};
  const extractedJson = data?.extracted_json || {};

  const name =
    origContact.fullName?.value ||
    parsedProfile.name ||
    data?.candidateName ||
    contact.name ||
    candidate.name ||
    candidate.fullName ||
    extractedJson?.name?.value ||
    "";

  const headline =
    candidate.professionalTitle ||
    candidate.title ||
    candidate.currentRole ||
    contact.title ||
    data?.detectedRole ||
    data?.currentRole ||
    data?.primaryDomain ||
    data?.career?.best_role ||
    "";

  const domain =
    data?.profileConfirmation?.academicDomain ||
    data?.primaryDomain ||
    data?.domain?.primaryDomain ||
    data?.career?.primary_domain ||
    "";

  const careerLevel =
    data?.profileConfirmation?.careerStage ||
    data?.careerLevel ||
    (data?.isFresher ? "Fresher / Student" : "") ||
    "Not clearly specified";

  // Skills
  let rawList = [];
  const orig = data?.originalResume;
  if (orig?.skills?.allDetected && Array.isArray(orig.skills.allDetected)) {
    rawList = orig.skills.allDetected;
  } else if (Array.isArray(data?.extractedSkills)) {
    rawList = data.extractedSkills;
  } else if (Array.isArray(data?.skills?.all_detected)) {
    rawList = data.skills.all_detected;
  } else if (Array.isArray(data?.skills)) {
    rawList = data.skills.map((s) => (typeof s === "string" ? s : s.name || s.skill || ""));
  }

  const skills = Array.from(new Set(rawList.filter((s) => typeof s === "string" && s.trim().length > 0))).map((name, idx) => ({
    name: name.trim(),
    confidence: idx < 6 ? "Verified" : idx < 12 ? "Found in resume" : "Needs confirmation",
    source: "Resume",
  }));

  // Experience
  const rawExp =
    orig?.experience ||
    data?.structured_experience ||
    data?.experience ||
    extractedJson?.experience ||
    [];

  const experience = Array.isArray(rawExp)
    ? rawExp.map((exp, idx) => ({
        role: exp.role || exp.title || exp.position || (typeof exp === "string" ? exp : "Role"),
        company: exp.company || exp.employer || exp.organization || "Company",
        duration: exp.duration || exp.dates || exp.period || "",
        highlights: exp.bullets || exp.achievements || [],
        source: "Resume",
      }))
    : [];

  // Education
  const rawEdu =
    orig?.education ||
    data?.structured_education ||
    data?.education ||
    extractedJson?.education ||
    [];

  const education = Array.isArray(rawEdu)
    ? rawEdu.map((edu) => ({
        degree: edu.degree || edu.qualification || (typeof edu === "string" ? edu : "Degree"),
        institution: edu.institution || edu.school || edu.university || "Institution",
        source: "Resume",
      }))
    : [];

  // Projects
  const rawProj =
    orig?.projects ||
    data?.structured_projects ||
    data?.projects ||
    data?.projectAnalysis ||
    extractedJson?.projects ||
    [];

  const projects = Array.isArray(rawProj)
    ? rawProj.map((p) => ({
        name: p.name || p.title || p.projectName || (typeof p === "string" ? p : "Project"),
        technologies: p.technologies || p.tech_stack || [],
        description: p.description || "",
        source: "Resume",
      }))
    : [];

  // Certifications
  const rawCert =
    orig?.certifications ||
    data?.certifications ||
    extractedJson?.certifications ||
    [];

  const certifications = Array.isArray(rawCert)
    ? rawCert.map((c) => ({
        name: c.name || c.title || (typeof c === "string" ? c : "Certification"),
        issuer: c.issuer || "",
        source: "Resume",
      }))
    : [];

  // Completeness Formula
  let score = 0;
  if (name.trim()) score += 10;
  if (headline.trim() || domain.trim()) score += 10;
  if (experience.length > 0) {
    score += 20;
  } else if (careerLevel.toLowerCase().includes("student") || careerLevel.toLowerCase().includes("fresher")) {
    score += projects.length > 0 ? 20 : 10;
  }
  if (skills.length >= 5) score += 20;
  else if (skills.length >= 2) score += 10;
  if (education.length > 0) score += 20;
  if (projects.length > 0) score += 10;
  if (contact.linkedin || contact.github) score += 10;

  const completeness = Math.min(100, Math.max(30, score));

  return {
    name,
    headline,
    domain,
    careerLevel,
    skills,
    experience,
    education,
    projects,
    certifications,
    completeness,
  };
}

console.log("=== Testing Hirevix Resume Intelligence Pipeline & Profile Verification ===");

// 1. Test Candidate 1: Experienced Senior AI Engineer (Alice Walker)
const candidate1 = {
  analysisId: "an_alice_01",
  candidateName: "Alice Walker",
  detectedRole: "Senior Machine Learning Engineer",
  primaryDomain: "Artificial Intelligence & Data Science",
  careerLevel: "Senior Professional",
  extractedSkills: ["Python", "PyTorch", "FastAPI", "Kafka", "Docker", "Kubernetes", "AWS"],
  structured_experience: [
    { role: "Senior Backend Engineer", company: "CloudScale Systems", duration: "2021 - Present", bullets: ["Architected streaming pipeline"] },
  ],
  structured_education: [
    { degree: "B.S. Computer Science", institution: "UC Berkeley" },
  ],
  structured_projects: [
    { projectName: "StreamPulse", technologies: ["Python", "FastAPI"], description: "Real-time stream analytics" },
  ],
  certifications: [
    { name: "AWS Certified Solutions Architect", issuer: "Amazon Web Services" },
  ],
  contact: { linkedin: "https://linkedin.com/in/alicewalker", github: "https://github.com/alicewalker" },
};

const prof1 = extractCandidateProfile(candidate1);
console.log("\n[CANDIDATE 1] Alice Walker (Senior ML Engineer):");
console.log("  • Name:", prof1.name);
console.log("  • Role:", prof1.headline);
console.log("  • Domain:", prof1.domain);
console.log("  • Skills Count:", prof1.skills.length);
console.log("  • Experience Roles:", prof1.experience.map(e => e.role));
console.log("  • Education:", prof1.education.map(e => e.degree));
console.log("  • Projects:", prof1.projects.map(p => p.name));
console.log("  • Certifications:", prof1.certifications.map(c => c.name));
console.log("  • Foundation Completeness Score:", prof1.completeness + "%");

assert.strictEqual(prof1.name, "Alice Walker");
assert.strictEqual(prof1.headline, "Senior Machine Learning Engineer");
assert.strictEqual(prof1.domain, "Artificial Intelligence & Data Science");
assert.strictEqual(prof1.experience.length, 1);
assert.strictEqual(prof1.projects.length, 1);
assert.strictEqual(prof1.certifications.length, 1);
assert.strictEqual(prof1.completeness, 100);
console.log("  -> Candidate 1 verification PASSED.");

// 2. Test Candidate 2: Registered Nurse (Bob Martinez - Healthcare, no tech projects, valid certifications)
const candidate2 = {
  analysisId: "an_bob_02",
  candidateName: "Bob Martinez",
  detectedRole: "Critical Care Registered Nurse",
  primaryDomain: "Medicine, Nursing & Healthcare",
  careerLevel: "Mid Level Professional",
  extractedSkills: ["Patient Care", "Cardiac Monitoring", "Emergency Triage", "Clinical Assessment", "ACLS"],
  structured_experience: [
    { role: "Staff Nurse - ICU", company: "Northwestern Memorial Hospital", duration: "2019 - Present", bullets: ["Administered critical care"] },
  ],
  structured_education: [
    { degree: "Bachelor of Science in Nursing (BSN)", institution: "Rush University College of Nursing" },
  ],
  structured_projects: [], // No projects
  certifications: [
    { name: "Registered Nurse License", issuer: "Illinois Board of Nursing" },
    { name: "Advanced Cardiovascular Life Support (ACLS)", issuer: "AHA" },
  ],
  contact: {},
};

const prof2 = extractCandidateProfile(candidate2);
console.log("\n[CANDIDATE 2] Bob Martinez (Critical Care Nurse):");
console.log("  • Name:", prof2.name);
console.log("  • Domain:", prof2.domain);
console.log("  • Projects (Zero Fake Projects):", prof2.projects.length);
console.log("  • Certifications:", prof2.certifications.map(c => c.name));
console.log("  • Foundation Completeness Score:", prof2.completeness + "%");

assert.strictEqual(prof2.name, "Bob Martinez");
assert.strictEqual(prof2.domain, "Medicine, Nursing & Healthcare");
assert.strictEqual(prof2.projects.length, 0, "No fake projects should be hallucinated");
assert.strictEqual(prof2.certifications.length, 2);
console.log("  -> Candidate 2 verification PASSED.");

// 3. Test Candidate 3: Student / Fresher (Charlie Davis - English Literature, 0 experience, 0 projects)
const candidate3 = {
  analysisId: "an_charlie_03",
  candidateName: "Charlie Davis",
  detectedRole: "Literature Researcher & Writer",
  primaryDomain: "Humanities & Creative Arts",
  careerLevel: "Student",
  isFresher: true,
  extractedSkills: ["Copywriting", "Editing", "Archival Research"],
  structured_experience: [], // 0 experience
  structured_education: [
    { degree: "Bachelor of Arts in English Literature", institution: "Boston University" },
  ],
  structured_projects: [],
  certifications: [],
  contact: {},
};

const prof3 = extractCandidateProfile(candidate3);
console.log("\n[CANDIDATE 3] Charlie Davis (Student / Fresher):");
console.log("  • Name:", prof3.name);
console.log("  • Experience (Graceful 0 roles without blocking):", prof3.experience.length);
console.log("  • Education:", prof3.education.map(e => e.degree));
console.log("  • Completeness (Fresher calibrated):", prof3.completeness + "%");

assert.strictEqual(prof3.name, "Charlie Davis");
assert.strictEqual(prof3.experience.length, 0);
assert.strictEqual(prof3.projects.length, 0);
assert(prof3.completeness >= 50, "Fresher should still have a valid foundation score");
console.log("  -> Candidate 3 verification PASSED.");

console.log("\n============================================================");
console.log("ALL HIREVIX PIPELINE & PROFILE VERIFICATION TESTS PASSED!");
console.log("============================================================\n");
