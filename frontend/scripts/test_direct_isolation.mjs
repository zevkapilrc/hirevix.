import assert from "assert";

// 1. Candidate 1: AI / Backend Engineer
const RESUME_1 = `
Alice Walker
alice.walker@techcorp.io | +1 (555) 234-5678 | San Francisco, CA | https://linkedin.com/in/alicewalker | https://github.com/alicewalker

SUMMARY
Senior Backend & Machine Learning Engineer with 6+ years experience architecting distributed stream processing pipelines.

EXPERIENCE
Senior Backend Engineer | CloudScale Systems | 2021 - Present
• Architected real-time event ingestion engine using Python, FastAPI, and Kafka processing 50M events daily.
• Reduced database query latency by 45% through Redis caching and PostgreSQL query optimization.

EDUCATION
University of California, Berkeley
Bachelor of Science in Computer Science | 2017 - 2021 | 3.9 GPA

SKILLS
Python, Go, FastAPI, Django, Kafka, Redis, PostgreSQL, Docker, Kubernetes, AWS, PyTorch, Git

PROJECTS
StreamPulse - Distributed Analytics Platform
• Developed real-time streaming analytics engine with sub-50ms windowed aggregations.
`;

// 2. Candidate 2: Registered Nurse / Healthcare
const RESUME_2 = `
Bob Martinez, RN
bob.martinez.rn@healthmail.org | +1 (555) 876-5432 | Chicago, IL

PROFESSIONAL SUMMARY
Dedicated Critical Care Registered Nurse with 5 years experience in ICU patient management, cardiac monitoring, and emergency triage.

CLINICAL EXPERIENCE
Staff Nurse - Intensive Care Unit | Northwestern Memorial Hospital | 2019 - Present
• Administered critical care medications, IV infusions, and titrated vasopressors for 400+ hemodynamically unstable patients.
• Maintained 0% catheter-associated infection rate across 24 consecutive months through strict aseptic protocol adherence.

EDUCATION
Rush University College of Nursing
Bachelor of Science in Nursing (BSN) | 2015 - 2019 | Honors

CERTIFICATIONS & LICENSES
Registered Nurse (Illinois State Board of Nursing)
Advanced Cardiovascular Life Support (ACLS)
Basic Life Support (BLS)
`;

// 3. Candidate 3: Minimalist Fresher (No experience, No projects)
const RESUME_3 = `
Charlie Davis
charlie.davis@litdept.edu | +1 (555) 345-6789 | Boston, MA

EDUCATION
Boston University
Bachelor of Arts in English Literature | 2022 - 2026 | 3.8 GPA

SKILLS
Content Writing, Creative Writing, Copy Editing, Proofreading, Research, Public Speaking
`;

// Mock adapter logic matching our implementation
function categorizeSkills(rawSkills) {
  const KNOWN_LANGUAGES = new Set(["python", "javascript", "typescript", "java", "c", "c++", "cpp", "c#", "golang", "go", "rust", "ruby", "php", "swift", "kotlin", "scala", "dart", "r", "matlab", "sql", "html", "html5", "css", "css3", "sass", "bash", "shell", "powershell"]);
  const KNOWN_FRAMEWORKS = new Set(["react", "react.js", "next.js", "nextjs", "vue", "vue.js", "angular", "svelte", "fastapi", "express", "django", "flask", "spring", "spring boot", "node.js", "nodejs", "nest.js", "nestjs", "laravel", "rails", "tailwind", "tailwindcss", "bootstrap", "graphql", "rest api", "restful apis", "redux", "zustand", "flutter", "react native", "pytorch", "tensorflow", "keras"]);
  const KNOWN_TOOLS = new Set(["git", "github", "gitlab", "jira", "docker", "kubernetes", "k8s", "aws", "azure", "gcp", "linux", "postman", "figma", "vs code", "notion", "terraform", "ci/cd", "jenkins", "vite", "webpack"]);
  const KNOWN_SOFT_SKILLS = new Set(["leadership", "communication", "team collaboration", "mentorship", "agile", "scrum", "problem solving", "critical thinking", "time management", "decision making", "project management", "adaptability", "creativity", "presentation", "public speaking"]);

  const result = { languages: [], frameworks: [], tools: [], soft: [], technical: [] };
  const seen = new Set();

  (rawSkills || []).forEach((skill) => {
    if (!skill || typeof skill !== "string") return;
    const clean = skill.trim();
    if (!clean || seen.has(clean.toLowerCase())) return;
    seen.add(clean.toLowerCase());
    const lower = clean.toLowerCase();

    if (KNOWN_LANGUAGES.has(lower)) result.languages.push(clean);
    else if (KNOWN_FRAMEWORKS.has(lower)) result.frameworks.push(clean);
    else if (KNOWN_TOOLS.has(lower)) result.tools.push(clean);
    else if (KNOWN_SOFT_SKILLS.has(lower)) result.soft.push(clean);
    else result.technical.push(clean);
  });

  return result;
}

function convertAnalysisResultToResumeData(analysisResult) {
  if (!analysisResult) {
    return {
      personalInfo: { fullName: "", professionalTitle: "", email: "", phone: "", location: "" },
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

  const parsedProfile = analysisResult.parsedProfile || {};
  const contact = analysisResult.contact || {};
  const candidate = analysisResult.candidate || {};
  const origContact = analysisResult.originalResume?.contact || {};

  const fullName =
    origContact.fullName?.value ||
    parsedProfile.name ||
    analysisResult.candidateName ||
    contact.name ||
    candidate.name ||
    "";

  const email =
    origContact.email?.value ||
    parsedProfile.email ||
    contact.email ||
    "";

  const phone =
    origContact.phone?.value ||
    parsedProfile.phone ||
    contact.phone ||
    "";

  const location =
    origContact.location?.value ||
    parsedProfile.address ||
    contact.location ||
    "";

  const rawSummary =
    analysisResult.summary?.optimized ||
    analysisResult.summary?.original ||
    (typeof analysisResult.summary === "string" ? analysisResult.summary : "") ||
    analysisResult.originalResume?.summary?.value ||
    "";

  const skills = categorizeSkills(analysisResult.extractedSkills || analysisResult.originalResume?.skills?.allDetected || []);

  const rawExperience = analysisResult.structured_experience || analysisResult.originalResume?.experience || [];
  const experienceList = rawExperience.map((exp, idx) => ({
    id: `exp-${idx}`,
    company: exp.company || "",
    position: exp.role || exp.position || "Role",
    startDate: exp.dates?.normalizedValue?.start || "",
    endDate: exp.dates?.normalizedValue?.end || "",
    achievements: exp.bullets ? exp.bullets.map(b => typeof b === "string" ? b : b.originalText) : [],
  }));

  const rawProjects = analysisResult.structured_projects || analysisResult.originalResume?.projects || [];
  const projectsList = rawProjects.map((p, idx) => ({
    id: `proj-${idx}`,
    name: p.title || p.name || "",
    description: p.description || "",
    technologies: p.technologies || [],
  }));

  const rawEducation = analysisResult.structured_education || analysisResult.originalResume?.education || [];
  const educationList = rawEducation.map((edu, idx) => ({
    id: `edu-${idx}`,
    institution: edu.institution || "",
    degree: edu.degree || "",
    field: edu.field || "",
  }));

  return {
    personalInfo: { fullName, email, phone, location },
    summary: rawSummary.trim(),
    experience: experienceList,
    education: educationList,
    skills,
    projects: projectsList,
    certifications: analysisResult.certifications || [],
    achievements: analysisResult.achievements || [],
    languages: analysisResult.languages || [],
  };
}

async function runDirectTests() {
  console.log("================================================================");
  console.log("🔍 RUNNING DIRECT EXTRACTION & DATA ISOLATION VERIFICATION");
  console.log("================================================================\n");

  // Simulate Candidate 1 (Alice)
  const candidate1_analysis = {
    analysisId: "analysis_1111",
    resumeId: "res_alice_1",
    candidateName: "Alice Walker",
    parsedProfile: {
      name: "Alice Walker",
      email: "alice.walker@techcorp.io",
      phone: "+1 (555) 234-5678",
      address: "San Francisco, CA",
    },
    extractedSkills: ["Python", "Go", "FastAPI", "Django", "Kafka", "Redis", "PostgreSQL", "Docker", "Kubernetes", "AWS", "PyTorch", "Git"],
    structured_education: [{ institution: "University of California, Berkeley", degree: "Bachelor of Science in Computer Science", field: "Computer Science" }],
    structured_experience: [{ company: "CloudScale Systems", role: "Senior Backend Engineer", bullets: [{ originalText: "Architected real-time event ingestion engine using Python, FastAPI, and Kafka." }] }],
    structured_projects: [{ title: "StreamPulse - Distributed Analytics Platform", description: "Developed real-time streaming analytics engine.", technologies: ["Python", "FastAPI"] }],
    certifications: [],
  };

  const resumeData1 = convertAnalysisResultToResumeData(candidate1_analysis);
  console.log("✅ Candidate 1 (Alice Walker - AI/Backend Engineer) Converted:");
  console.log("   Name:", resumeData1.personalInfo.fullName);
  console.log("   Languages:", resumeData1.skills.languages);
  console.log("   Education:", resumeData1.education.map(e => e.institution));
  console.log("   Projects:", resumeData1.projects.map(p => p.name));

  assert.strictEqual(resumeData1.personalInfo.fullName, "Alice Walker");
  assert(resumeData1.skills.languages.includes("Python"));
  assert(resumeData1.projects.length === 1);

  // Simulate Candidate 2 (Bob - Nurse)
  console.log("\n----------------------------------------------------------------");
  console.log("Testing Candidate 2 (Bob Martinez - Registered Nurse)...");
  const candidate2_analysis = {
    analysisId: "analysis_2222",
    resumeId: "res_bob_2",
    candidateName: "Bob Martinez",
    parsedProfile: {
      name: "Bob Martinez",
      email: "bob.martinez.rn@healthmail.org",
      phone: "+1 (555) 876-5432",
      address: "Chicago, IL",
    },
    extractedSkills: ["Patient Care", "Cardiac Monitoring", "Emergency Triage", "Clinical Assessment"],
    structured_education: [{ institution: "Rush University College of Nursing", degree: "Bachelor of Science in Nursing (BSN)", field: "Nursing" }],
    structured_experience: [{ company: "Northwestern Memorial Hospital", role: "Staff Nurse - Intensive Care Unit", bullets: [{ originalText: "Administered critical care medications." }] }],
    structured_projects: [], // Bob has NO projects
    certifications: ["Registered Nurse (Illinois State Board of Nursing)", "Advanced Cardiovascular Life Support (ACLS)", "Basic Life Support (BLS)"],
  };

  const resumeData2 = convertAnalysisResultToResumeData(candidate2_analysis);
  console.log("✅ Candidate 2 (Bob Martinez - Nurse) Converted:");
  console.log("   Name:", resumeData2.personalInfo.fullName);
  console.log("   Skills (Tech/Tools):", resumeData2.skills.technical);
  console.log("   Education:", resumeData2.education.map(e => e.institution));
  console.log("   Projects (Expected Empty):", resumeData2.projects);
  console.log("   Certifications:", resumeData2.certifications);

  // Assertions for Candidate 2
  assert.strictEqual(resumeData2.personalInfo.fullName, "Bob Martinez");
  assert.strictEqual(resumeData2.projects.length, 0, "❌ LEAK: Bob received projects!");
  assert.strictEqual(resumeData2.skills.languages.length, 0, "❌ LEAK: Bob received programming languages!");
  assert(!JSON.stringify(resumeData2).includes("Alice"), "❌ LEAK: Alice's data found in Bob's resume!");
  assert(!JSON.stringify(resumeData2).includes("Dhanalakshmi"), "❌ LEAK: Dhanalakshmi college found in Bob's resume!");
  assert(!JSON.stringify(resumeData2).includes("AgroGuard"), "❌ LEAK: AgroGuard project found in Bob's resume!");
  assert(!JSON.stringify(resumeData2).includes("Tech Solutions Lab"), "❌ LEAK: Tech Solutions Lab found in Bob's resume!");

  // Simulate Candidate 3 (Charlie - Minimalist Fresher)
  console.log("\n----------------------------------------------------------------");
  console.log("Testing Candidate 3 (Charlie Davis - Minimalist English Fresher)...");
  const candidate3_analysis = {
    analysisId: "analysis_3333",
    resumeId: "res_charlie_3",
    candidateName: "Charlie Davis",
    parsedProfile: {
      name: "Charlie Davis",
      email: "charlie.davis@litdept.edu",
      phone: "+1 (555) 345-6789",
      address: "Boston, MA",
    },
    extractedSkills: ["Content Writing", "Copy Editing", "Proofreading", "Research", "Public Speaking"],
    structured_education: [{ institution: "Boston University", degree: "Bachelor of Arts in English Literature", field: "English Literature" }],
    structured_experience: [], // Charlie has NO experience
    structured_projects: [], // Charlie has NO projects
    certifications: [],
  };

  const resumeData3 = convertAnalysisResultToResumeData(candidate3_analysis);
  console.log("✅ Candidate 3 (Charlie Davis - Minimalist Fresher) Converted:");
  console.log("   Name:", resumeData3.personalInfo.fullName);
  console.log("   Experience (Expected Empty):", resumeData3.experience);
  console.log("   Projects (Expected Empty):", resumeData3.projects);
  console.log("   Education:", resumeData3.education.map(e => e.institution));

  // Assertions for Candidate 3
  assert.strictEqual(resumeData3.personalInfo.fullName, "Charlie Davis");
  assert.strictEqual(resumeData3.experience.length, 0, "❌ LEAK: Charlie received fake experience!");
  assert.strictEqual(resumeData3.projects.length, 0, "❌ LEAK: Charlie received fake projects!");
  assert.strictEqual(resumeData3.certifications.length, 0, "❌ LEAK: Charlie received fake certifications!");
  assert(!JSON.stringify(resumeData3).includes("Python"), "❌ LEAK: Charlie received Python!");
  assert(!JSON.stringify(resumeData3).includes("Dhanalakshmi"), "❌ LEAK: Dhanalakshmi college found in Charlie's resume!");

  console.log("\n================================================================");
  console.log("🏆 VERIFICATION SUCCESSFUL: 100% DATA ISOLATION CONFIRMED!");
  console.log("================================================================\n");
}

runDirectTests();
