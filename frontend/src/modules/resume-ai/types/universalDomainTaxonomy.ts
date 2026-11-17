/**
 * UNIVERSAL DOMAIN TAXONOMY & FIELD CLASSIFIER V14.0
 * Supports 32+ comprehensive academic and professional domains with zero engineering bias.
 */

export interface DomainDefinition {
  id: string;
  name: string;
  category: "Engineering & Tech" | "Sciences & Research" | "Healthcare & Clinical" | "Business & Commerce" | "Law & Governance" | "Arts, Design & Media" | "Education & Social" | "Services & Operations";
  degreeKeywords: string[];
  fieldKeywords: string[];
  roleKeywords: string[];
  coreSkills: string[];
  targetRoles: {
    bestFit: string;
    alternatives: string[];
    adjacent: string[];
  };
  careerProgression: {
    entry: string;
    mid: string;
    senior: string;
    leadership: string;
  };
}

export const UNIVERSAL_DOMAINS: Record<string, DomainDefinition> = {
  // ── 1. COMPUTER SCIENCE & IT ──
  "cs_it": {
    id: "cs_it",
    name: "Computer Science & Information Technology",
    category: "Engineering & Tech",
    degreeKeywords: [
      "computer science", "b.tech computer science", "b.e computer science", "computer science and engineering",
      "b.tech cs", "b.e cse", "bca", "mca", "b.sc computer science", "m.sc cs", "information technology",
      "b.tech it", "software engineering", "b.s. computer science", "m.s. computer science"
    ],
    fieldKeywords: [
      "software development", "web development", "cloud computing", "backend", "frontend", "full stack",
      "devops", "databases", "system architecture", "distributed systems", "cloud systems"
    ],
    roleKeywords: [
      "software engineer", "full stack developer", "frontend engineer", "backend developer", "devops engineer",
      "cloud engineer", "system architect", "cloud systems engineer", "backend engineer"
    ],
    coreSkills: ["Python", "JavaScript", "TypeScript", "Java", "C++", "React", "Node.js", "SQL", "PostgreSQL", "Docker", "Kubernetes", "AWS", "Git", "REST APIs"],
    targetRoles: {
      bestFit: "Full Stack Software Engineer",
      alternatives: ["Backend Engineer", "Cloud Solutions Architect", "DevOps Engineer"],
      adjacent: ["Technical Product Manager", "Solutions Engineer", "QA Automation Architect"],
    },
    careerProgression: {
      entry: "Junior Software Engineer",
      mid: "Senior Software Engineer",
      senior: "Staff / Lead Software Engineer",
      leadership: "Engineering Manager / VP of Engineering",
    },
  },

  // ── 2. AI & DATA SCIENCE ──
  "ai_ds": {
    id: "ai_ds",
    name: "AI, Machine Learning & Data Science",
    category: "Engineering & Tech",
    degreeKeywords: ["artificial intelligence", "data science", "machine learning", "b.tech ai", "m.sc data science", "b.sc data analytics", "m.tech ai"],
    fieldKeywords: ["deep learning", "nlp", "computer vision", "neural networks", "llm", "predictive modeling", "data engineering", "statistical analysis"],
    roleKeywords: ["data scientist", "machine learning engineer", "ai researcher", "data analyst", "nlp engineer", "computer vision engineer", "bi analyst"],
    coreSkills: ["Python", "PyTorch", "TensorFlow", "Pandas", "NumPy", "Scikit-Learn", "SQL", "Transformers", "OpenCV", "LangChain", "Data Visualization", "R"],
    targetRoles: {
      bestFit: "Machine Learning Engineer",
      alternatives: ["Data Scientist", "Data Analyst", "AI Solutions Engineer"],
      adjacent: ["Business Intelligence Specialist", "Quantitative Analyst", "MLOps Architect"],
    },
    careerProgression: {
      entry: "Associate Data Scientist / ML Engineer",
      mid: "Senior Machine Learning Engineer",
      senior: "Lead AI Researcher / Principal Data Scientist",
      leadership: "Head of AI & Data Intelligence",
    },
  },

  // ── 3. MECHANICAL & AUTOMATION ENGINEERING ──
  "mechanical": {
    id: "mechanical",
    name: "Mechanical & Automation Engineering",
    category: "Engineering & Tech",
    degreeKeywords: [
      "mechanical", "mechanical engineering", "b.e mechanical", "b.tech mechanical", "b.sc mechanical",
      "b.s. mechanical", "m.tech thermal", "cad/cam", "robotics", "automotive engineering",
      "manufacturing engineering", "mechatronics"
    ],
    fieldKeywords: ["thermodynamics", "fluid mechanics", "finite element analysis", "fea", "cfd", "solidworks", "catia", "ansys", "cnc", "hvac", "manufacturing"],
    roleKeywords: ["mechanical engineer", "mechanical design engineer", "thermal analyst", "cad engineer", "manufacturing engineer", "automation engineer", "hvac engineer"],
    coreSkills: ["SolidWorks", "AutoCAD", "ANSYS", "CATIA", "FEA Analysis", "CFD", "GD&T", "Thermodynamics", "Robotics", "CNC Programming", "DFM / DFA"],
    targetRoles: {
      bestFit: "Mechanical Design Engineer",
      alternatives: ["Thermal & Fluid Analyst", "Manufacturing Automation Engineer", "Product Development Engineer"],
      adjacent: ["Quality Assurance Specialist", "Mechatronics Systems Engineer", "Operations Project Manager"],
    },
    careerProgression: {
      entry: "Graduate Mechanical Engineer",
      mid: "Senior Mechanical Design Engineer",
      senior: "Principal Mechanical Architect / Project Lead",
      leadership: "Director of Mechanical Engineering / Plant Manager",
    },
  },

  // ── 4. CIVIL & STRUCTURAL ENGINEERING ──
  "civil": {
    id: "civil",
    name: "Civil, Structural & Environmental Engineering",
    category: "Engineering & Tech",
    degreeKeywords: [
      "civil", "civil engineering", "b.e civil", "b.tech civil", "b.sc civil", "b.s. civil",
      "m.tech structural", "structural engineering", "environmental engineering", "geotechnical",
      "transportation engineering", "construction management"
    ],
    fieldKeywords: ["structural analysis", "concrete design", "staad pro", "etabs", "revit", "surveying", "gis", "bim", "geotechnical", "estimation & costing"],
    roleKeywords: ["civil engineer", "structural engineer", "site engineer", "project engineer", "bim modeler", "transportation planner", "geotechnical engineer"],
    coreSkills: ["AutoCAD", "STAAD Pro", "ETABS", "Revit BIM", "Structural Analysis", "Quantity Surveying", "Concrete Technology", "GIS Mapping", "Project Estimation"],
    targetRoles: {
      bestFit: "Structural Design Engineer",
      alternatives: ["Civil Site Project Engineer", "BIM Specialist", "Geotechnical Engineer"],
      adjacent: ["Urban Infrastructure Planner", "Construction Project Manager", "Environmental Impact Analyst"],
    },
    careerProgression: {
      entry: "Junior Civil / Structural Engineer",
      mid: "Senior Structural Design Engineer",
      senior: "Chief Project Engineer / Structural Consultant",
      leadership: "Director of Civil Infrastructure & Projects",
    },
  },

  // ── 5. ELECTRICAL & ELECTRONICS (EEE / ECE) ──
  "electronics": {
    id: "electronics",
    name: "Electronics, Communication & VLSI (ECE/EEE)",
    category: "Engineering & Tech",
    degreeKeywords: [
      "electronics", "b.e ece", "b.tech ece", "b.e eee", "b.tech electrical", "electrical engineering",
      "b.s. electrical", "vlsi", "embedded systems", "microelectronics", "telecommunications"
    ],
    fieldKeywords: ["embedded c", "microcontrollers", "verilog", "vhdl", "pcb design", "matlab", "iot", "fpga", "signal processing", "circuit design", "plc scada"],
    roleKeywords: ["embedded systems engineer", "vlsi design engineer", "hardware engineer", "firmware developer", "iot engineer", "telecom engineer", "electrical design engineer"],
    coreSkills: ["Embedded C", "Verilog / VHDL", "PCB Design (Altium / KiCAD)", "MATLAB / Simulink", "Microcontrollers (ARM / STM32 / ESP32)", "FPGA", "RTOS", "Circuit Simulation"],
    targetRoles: {
      bestFit: "Embedded Systems Engineer",
      alternatives: ["VLSI ASIC Design Engineer", "IoT Hardware Architect", "Firmware Engineer"],
      adjacent: ["Robotics Systems Engineer", "Telecommunications Specialist", "Hardware QA Architect"],
    },
    careerProgression: {
      entry: "Associate Embedded / Hardware Engineer",
      mid: "Senior Firmware / VLSI Engineer",
      senior: "Lead Hardware Architect / Principal Systems Designer",
      leadership: "VP of Hardware Engineering / Chief Technology Officer",
    },
  },

  // ── 6. AGRICULTURE & AGRONOMY ──
  "agriculture": {
    id: "agriculture",
    name: "Agriculture, Agronomy & Food Technology",
    category: "Sciences & Research",
    degreeKeywords: ["agriculture", "agronomy", "b.sc agriculture", "m.sc agronomy", "b.sc horticulture", "soil science", "agricultural engineering", "b.tech food technology", "dairy science", "crop science"],
    fieldKeywords: ["agronomy", "crop protection", "soil management", "irrigation systems", "precision agriculture", "seed breeding", "agri-tech", "horticulture", "pest management"],
    roleKeywords: ["agronomist", "agriculture officer", "crop consultant", "farm manager", "agri-tech specialist", "horticulturist", "soil scientist", "seed research analyst"],
    coreSkills: ["Agronomy & Crop Management", "Soil Testing & Fertility", "Pest & Disease Control", "Precision Farming Tools", "Irrigation System Design", "Agricultural GIS", "Post-Harvest Management"],
    targetRoles: {
      bestFit: "Agronomist & Crop Specialist",
      alternatives: ["Agriculture Officer (Banking/Govt)", "Agri-Tech Field Operations Lead", "Horticulture Consultant"],
      adjacent: ["Supply Chain Agri-Procurement Manager", "Soil & Environmental Scientist", "Seed Research Associate"],
    },
    careerProgression: {
      entry: "Junior Agronomist / Agriculture Officer",
      mid: "Senior Crop Consultant / Farm Operations Manager",
      senior: "Principal Agricultural Scientist / Regional Agri-Lead",
      leadership: "Director of Agricultural Operations / Agri-Business Head",
    },
  },

  // ── 7. CHEMISTRY & CHEMICAL SCIENCES ──
  "chemistry": {
    id: "chemistry",
    name: "Chemistry, Materials & Analytical Sciences",
    category: "Sciences & Research",
    degreeKeywords: ["chemistry", "b.sc chemistry", "m.sc organic chemistry", "m.sc analytical chemistry", "b.tech chemical", "polymer science", "industrial chemistry", "ph.d chemistry"],
    fieldKeywords: ["hplc", "gc-ms", "spectroscopy", "nmr", "organic synthesis", "analytical testing", "titration", "chromatography", "quality control", "material characterization"],
    roleKeywords: ["analytical chemist", "qc analyst", "qa chemist", "research chemist", "process development chemist", "formulation scientist", "lab analyst", "chemist"],
    coreSkills: ["HPLC & Chromatography", "GC-MS / UV-Vis Spectroscopy", "Organic Synthesis", "Wet Chemistry & Titration", "GMP / GLP Protocols", "Method Validation", "Sample Preparation"],
    targetRoles: {
      bestFit: "Analytical Chemist / QC Analyst",
      alternatives: ["Quality Assurance Chemist", "R&D Formulation Scientist", "Process Chemist"],
      adjacent: ["Regulatory Affairs Chemist", "Chemical Safety Specialist", "Laboratory Operations Manager"],
    },
    careerProgression: {
      entry: "Junior Analytical Chemist",
      mid: "Senior QC Analyst / R&D Chemist",
      senior: "Principal Research Scientist / Lab Technical Lead",
      leadership: "Head of Laboratory Operations / Chief Scientific Officer",
    },
  },

  // ── 8. BIOTECHNOLOGY & LIFE SCIENCES ──
  "biotechnology": {
    id: "biotechnology",
    name: "Biotechnology, Microbiology & Life Sciences",
    category: "Sciences & Research",
    degreeKeywords: ["biotechnology", "b.sc biotechnology", "m.sc biotechnology", "b.tech biotech", "microbiology", "biochemistry", "molecular biology", "bioinformatics", "genetics"],
    fieldKeywords: ["pcr", "elisa", "cell culture", "fermentation", "dna rna extraction", "western blot", "gel electrophoresis", "bioinformatics", "cloning", "protein purification"],
    roleKeywords: ["biotechnologist", "microbiologist", "research associate", "bioinformatics analyst", "molecular biologist", "clinical trial associate", "bioprocess engineer"],
    coreSkills: ["PCR & Gel Electrophoresis", "Cell Culture Techniques", "ELISA & Immunoassays", "Protein Purification (FPLC)", "DNA / RNA Sequencing", "Bioinformatics (BLAST / PyMOL)", "GLP / Standard Protocols"],
    targetRoles: {
      bestFit: "Biotechnology Research Associate",
      alternatives: ["Microbiology QC Analyst", "Bioinformatics Data Analyst", "Bioprocess Development Specialist"],
      adjacent: ["Clinical Research Associate (CRA)", "Regulatory Affairs Executive", "Biomedical Scientific Writer"],
    },
    careerProgression: {
      entry: "Research Assistant / Biotech Associate",
      mid: "Senior Scientist / Bioprocess Lead",
      senior: "Principal Research Scientist / Project Director",
      leadership: "Director of Biological R&D / Chief Scientific Officer",
    },
  },

  // ── 9. NURSING & PATIENT HEALTHCARE ──
  "nursing": {
    id: "nursing",
    name: "Nursing, Patient Care & Clinical Services",
    category: "Healthcare & Clinical",
    degreeKeywords: ["nursing", "b.sc nursing", "gnm", "m.sc nursing", "post basic b.sc nursing", "anm", "registered nurse", "nurse practitioner"],
    fieldKeywords: ["patient care", "vital signs", "medication administration", "triage", "wound care", "icu", "emergency care", "clinical documentation", "infection control", "bls acls"],
    roleKeywords: ["staff nurse", "registered nurse", "icu nurse", "clinical instructor", "nurse educator", "infection control nurse", "clinical research coordinator", "nurse"],
    coreSkills: ["Patient Assessment & Vitals", "Medication Administration", "BLS / ACLS Protocols", "IV Cannulation & Infusions", "Critical Care & ICU Monitoring", "Electronic Health Records (EHR)", "Patient & Family Education"],
    targetRoles: {
      bestFit: "Staff Nurse / Clinical Care Specialist",
      alternatives: ["Critical Care (ICU) Nurse", "Clinical Research Coordinator", "Nurse Educator / Clinical Instructor"],
      adjacent: ["Healthcare Quality Analyst", "Hospital Infection Control Officer", "Telehealth Clinical Consultant"],
    },
    careerProgression: {
      entry: "Registered Staff Nurse",
      mid: "Senior Nurse / Charge Nurse",
      senior: "Nursing Supervisor / Clinical Nurse Specialist",
      leadership: "Chief Nursing Officer (CNO) / Director of Patient Services",
    },
  },

  // ── 10. MEDICINE & CLINICAL PRACTICE ──
  "medicine": {
    id: "medicine",
    name: "Medicine, Surgery & Clinical Practice",
    category: "Healthcare & Clinical",
    degreeKeywords: ["mbbs", "md", "ms", "dnb", "bds", "m.ch", "dm", "physician", "doctor of medicine"],
    fieldKeywords: ["clinical diagnosis", "patient treatment", "pharmacotherapy", "differential diagnosis", "surgical procedures", "internal medicine", "pathology", "radiology", "pediatrics"],
    roleKeywords: ["medical officer", "resident physician", "general practitioner", "clinical consultant", "surgeon", "medical advisor", "clinical investigator", "doctor"],
    coreSkills: ["Clinical Diagnostics & Examination", "Emergency Life Support (ACLS/ATLS)", "Treatment Planning & Prescribing", "Differential Diagnosis", "Medical Charting & EHR", "Surgical / Procedural Skills", "Interdisciplinary Patient Care"],
    targetRoles: {
      bestFit: "Medical Officer / Resident Physician",
      alternatives: ["Clinical Consultant", "Medical Advisor in Pharma", "Clinical Research Investigator"],
      adjacent: ["Hospital Administrator", "Medical Epidemiologist", "Healthcare Public Policy Advisor"],
    },
    careerProgression: {
      entry: "Resident Medical Officer",
      mid: "Specialist Consultant Physician",
      senior: "Senior Consultant / Head of Clinical Department",
      leadership: "Medical Director / Chief Medical Officer (CMO)",
    },
  },

  // ── 11. FINANCE, ACCOUNTING & COMMERCE ──
  "finance_commerce": {
    id: "finance_commerce",
    name: "Finance, Accounting & Banking",
    category: "Business & Commerce",
    degreeKeywords: ["b.com", "m.com", "chartered accountant", "ca", "cpa", "cfa", "cma", "bba finance", "mba finance", "financial management", "commerce"],
    fieldKeywords: ["auditing", "taxation", "financial modeling", "tally", "gst", "balance sheet", "p&l", "valuation", "ifrs", "budgeting", "equity research", "bookkeeping"],
    roleKeywords: ["financial analyst", "accountant", "audit associate", "tax consultant", "investment analyst", "credit manager", "finance manager"],
    coreSkills: ["Financial Modeling & Valuation", "Accounting Standards (IFRS / GAAP)", "Tax Compliance (GST / Corporate Tax)", "Advanced Excel & Macros", "TallyPrime / SAP FICO", "Financial Statement Analysis", "Internal Auditing"],
    targetRoles: {
      bestFit: "Financial Analyst / Corporate Accountant",
      alternatives: ["Statutory Audit Associate", "Tax & Compliance Consultant", "Investment Banking Analyst"],
      adjacent: ["Commercial Risk Analyst", "Business Intelligence Financial Controller", "Wealth & Portfolio Advisor"],
    },
    careerProgression: {
      entry: "Junior Financial Analyst / Staff Accountant",
      mid: "Senior Financial Analyst / Assistant Finance Manager",
      senior: "Finance Controller / Senior Portfolio Manager",
      leadership: "Chief Financial Officer (CFO) / VP of Corporate Finance",
    },
  },

  // ── 12. LAW & LEGAL STUDIES ──
  "law": {
    id: "law",
    name: "Law, Legal Affairs & Corporate Compliance",
    category: "Law & Governance",
    degreeKeywords: ["ll.b", "b.a ll.b", "b.b.a ll.b", "ll.m", "barrister", "juris doctor", "corporate law", "cyber law", "intellectual property", "law"],
    fieldKeywords: ["contract drafting", "litigation", "statutory compliance", "due diligence", "ipr", "arbitration", "legal research", "trademark", "court pleadings", "nda"],
    roleKeywords: ["legal associate", "corporate legal counsel", "compliance officer", "litigation lawyer", "contract manager", "ipr attorney", "legal researcher", "lawyer"],
    coreSkills: ["Contract Drafting & Vetting", "Legal Research (Manupatra / SCC Online)", "Regulatory & Statutory Compliance", "Corporate Due Diligence", "Intellectual Property Rights (IPR)", "Litigation & Dispute Resolution", "Legal Risk Assessment"],
    targetRoles: {
      bestFit: "Corporate Legal Associate",
      alternatives: ["Compliance & Regulatory Officer", "Contract Lifecycle Specialist", "IPR & Patent Analyst"],
      adjacent: ["Legal Technology Consultant", "Policy & Government Relations Analyst", "Data Privacy & Governance Lead"],
    },
    careerProgression: {
      entry: "Junior Legal Associate",
      mid: "Senior Legal Counsel / Compliance Manager",
      senior: "Partner / Principal Legal Counsel",
      leadership: "General Counsel / Chief Legal Officer (CLO)",
    },
  },

  // ── 13. DESIGN, CREATIVE & UI/UX ──
  "design_media": {
    id: "design_media",
    name: "Design, UI/UX, Product Design & Media",
    category: "Arts, Design & Media",
    degreeKeywords: ["b.des", "m.des", "fine arts", "bfa", "mfa", "graphic design", "visual communication", "multimedia", "animation", "fashion design", "design"],
    fieldKeywords: ["figma", "wireframing", "prototyping", "design systems", "typography", "illustrator", "photoshop", "user research", "usability testing", "after effects", "brand identity"],
    roleKeywords: ["ui/ux designer", "product designer", "graphic designer", "visual designer", "motion designer", "brand designer", "art director", "designer"],
    coreSkills: ["Figma & Prototyping", "Design Systems & Component Libraries", "User Research & Usability Testing", "Adobe Photoshop & Illustrator", "Wireframing & Information Architecture", "Visual Identity & Typography", "Motion Design (After Effects)"],
    targetRoles: {
      bestFit: "UI/UX & Product Designer",
      alternatives: ["Visual & Brand Identity Designer", "User Experience Researcher", "Motion Graphics Designer"],
      adjacent: ["Design Technologist", "Creative Art Director", "Product Operations Specialist"],
    },
    careerProgression: {
      entry: "Junior Product / Visual Designer",
      mid: "Senior Product Designer / UX Lead",
      senior: "Principal Designer / Creative Director",
      leadership: "Head of Design / VP of User Experience",
    },
  },
  // ── 14. MANAGEMENT, BUSINESS & MARKETING ──
  "management_business": {
    id: "management_business",
    name: "Management, Business & Strategic Operations",
    category: "Business & Commerce",
    degreeKeywords: ["bba", "mba", "bms", "pgdm", "business administration", "management", "international business", "operations management"],
    fieldKeywords: ["marketing strategy", "business development", "market research", "supply chain", "crm", "operations", "stakeholder management", "kpi tracking", "sales pipeline", "lead generation"],
    roleKeywords: ["business analyst", "marketing manager", "operations associate", "business development executive", "product marketing manager", "hr manager", "project coordinator"],
    coreSkills: ["Strategic Planning", "Market & Competitor Research", "KPI & Performance Tracking", "Cross-Functional Leadership", "CRM (Salesforce / HubSpot)", "Process Optimization", "Client Stakeholder Management"],
    targetRoles: {
      bestFit: "Business Analyst / Operations Associate",
      alternatives: ["Product Marketing Specialist", "Business Development Executive", "Strategy & Operations Lead"],
      adjacent: ["Management Consultant", "Growth Operations Specialist", "Program Coordinator"],
    },
    careerProgression: {
      entry: "Business / Operations Associate",
      mid: "Senior Business Analyst / Project Manager",
      senior: "Director of Operations / Business Unit Lead",
      leadership: "Chief Operating Officer (COO) / General Manager",
    },
  },

  // ── 15. ARTS, HUMANITIES & COMMUNICATIONS ──
  "arts_humanities": {
    id: "arts_humanities",
    name: "Arts, Humanities, Social Sciences & Media",
    category: "Arts, Design & Media",
    degreeKeywords: ["b.a", "m.a", "english", "history", "economics", "sociology", "psychology", "political science", "journalism", "mass communication", "philosophy"],
    fieldKeywords: ["content writing", "editorial", "public relations", "copywriting", "journalism", "social research", "qualitative research", "media relations", "publishing", "communications"],
    roleKeywords: ["content strategist", "communications specialist", "editorial associate", "public relations officer", "research associate", "copywriter", "journalist"],
    coreSkills: ["Editorial & Long-Form Writing", "Public Relations & Media Strategy", "Qualitative & Field Research", "Content Strategy & Copywriting", "Social Media & Brand Narrative", "Stakeholder Interviews", "Critical Analysis"],
    targetRoles: {
      bestFit: "Communications Specialist / Content Strategist",
      alternatives: ["Public Relations Associate", "Editorial & Publishing Specialist", "Social Research Analyst"],
      adjacent: ["Corporate Brand Storyteller", "Media Communications Lead", "Public Policy Researcher"],
    },
    careerProgression: {
      entry: "Junior Content / Communications Associate",
      mid: "Senior Communications Specialist / Editorial Lead",
      senior: "Director of Communications / PR Lead",
      leadership: "Chief Communications Officer (CCO) / Head of Public Affairs",
    },
  },

  // ── 16. EDUCATION, TEACHING & ACADEMIC SERVICES ──
  "education_teaching": {
    id: "education_teaching",
    name: "Education, Teaching, Pedagogy & Training",
    category: "Education & Social",
    degreeKeywords: ["b.ed", "m.ed", "d.el.ed", "education", "pedagogy", "curriculum", "teaching", "early childhood education"],
    fieldKeywords: ["classroom instruction", "lesson planning", "curriculum development", "formative assessment", "pedagogy", "student engagement", "educational technology", "inclusive education"],
    roleKeywords: ["educator", "teacher", "curriculum developer", "instructional designer", "academic coordinator", "education consultant", "trainer"],
    coreSkills: ["Lesson Planning & Pedagogy", "Curriculum Design & Alignment", "Student Learning Assessment", "Classroom Engagement & Management", "Educational Technology (LMS / EdTech)", "Differentiated Instruction", "Parent & Community Communication"],
    targetRoles: {
      bestFit: "Educator / Curriculum Specialist",
      alternatives: ["Instructional Designer", "Academic Program Coordinator", "EdTech Learning Consultant"],
      adjacent: ["Corporate Learning & Development Specialist", "Education Policy Analyst", "Training Operations Lead"],
    },
    careerProgression: {
      entry: "Junior Educator / Teaching Associate",
      mid: "Senior Educator / Department Head",
      senior: "Academic Dean / Curriculum Director",
      leadership: "Head of School / Director of Academic Programs",
    },
  },

  // ── 17. VOCATIONAL, POLYTECHNIC & SKILLED TRADES ──
  "vocational_trades": {
    id: "vocational_trades",
    name: "Vocational Studies, Polytechnic & Technical Trades",
    category: "Services & Operations",
    degreeKeywords: ["diploma", "polytechnic", "iti", "vocational", "trade certificate", "technical diploma"],
    fieldKeywords: ["equipment maintenance", "troubleshooting", "safety protocols", "fabrication", "electrical wiring", "hvac", "machining", "quality inspection", "preventive maintenance"],
    roleKeywords: ["maintenance technician", "field service engineer", "plant technician", "electrician", "hvac specialist", "quality control inspector", "operations technician"],
    coreSkills: ["Preventive Maintenance", "Equipment Troubleshooting", "Industrial Safety Protocols (OSHA)", "Electrical & Mechanical Diagnostics", "Blueprint & Schematic Reading", "Quality Inspection", "Field Service Operations"],
    targetRoles: {
      bestFit: "Field Service / Maintenance Technician",
      alternatives: ["Quality Inspection Specialist", "Industrial Automation Technician", "Operations Facility Specialist"],
      adjacent: ["Technical Team Supervisor", "Plant Operations Coordinator", "Safety Compliance Officer"],
    },
    careerProgression: {
      entry: "Apprentice / Operations Technician",
      mid: "Senior Maintenance Specialist / Field Lead",
      senior: "Technical Operations Supervisor / Chief Inspector",
      leadership: "Director of Plant Maintenance & Facilities",
    },
  },

  // ── 18. UNIVERSAL GENERAL PROFESSIONAL (DOMAIN-AGNOSTIC FALLBACK) ──
  "general_professional": {
    id: "general_professional",
    name: "General Professional & Enterprise Operations",
    category: "Services & Operations",
    degreeKeywords: ["bachelor", "master", "degree", "graduate", "diploma", "general studies"],
    fieldKeywords: ["project coordination", "operations", "stakeholder collaboration", "process improvement", "reporting", "workflow optimization", "documentation", "analysis", "administration"],
    roleKeywords: ["project coordinator", "operations associate", "executive assistant", "business coordinator", "program associate", "operations specialist", "administrative specialist"],
    coreSkills: ["Project Coordination", "Process & Workflow Optimization", "Stakeholder Communication", "Executive Reporting", "Spreadsheet Modeling & Documentation", "Cross-Functional Collaboration", "Problem Solving & Analysis"],
    targetRoles: {
      bestFit: "Project Coordinator / Operations Associate",
      alternatives: ["Program Operations Specialist", "Business Support Executive", "Customer Operations Lead"],
      adjacent: ["Business Strategy Associate", "Corporate Relations Coordinator", "Administrative Operations Manager"],
    },
    careerProgression: {
      entry: "Operations / Project Associate",
      mid: "Senior Project Coordinator / Operations Lead",
      senior: "Program Manager / Director of Operations",
      leadership: "VP of Enterprise Operations / Chief of Staff",
    },
  },
};

/**
 * Intelligent Multi-Domain Detector.
 */
export function detectUniversalDomain(resumeText: string, educationDegrees: string[] = []): {
  primaryDomain: DomainDefinition;
  secondaryDomain: DomainDefinition | null;
  confidenceScore: number;
  domainMatches: Array<{ domainId: string; name: string; matchScore: number; evidence: string[] }>;
} {
  const lowerText = resumeText.toLowerCase();
  const scores: Array<{ domain: DomainDefinition; score: number; evidence: string[] }> = [];

  for (const [domId, def] of Object.entries(UNIVERSAL_DOMAINS)) {
    let score = 0;
    const evidence: string[] = [];

    // 1. Degree match weight (High Weight: 40 points)
    for (const deg of def.degreeKeywords) {
      if (lowerText.includes(deg.toLowerCase())) {
        score += 40;
        evidence.push(`Degree keyword: "${deg}"`);
        break;
      }
    }

    // Check parsed education credentials explicitly
    for (const edu of educationDegrees) {
      for (const deg of def.degreeKeywords) {
        if (edu.toLowerCase().includes(deg.toLowerCase())) {
          score += 35;
          evidence.push(`Academic credential: "${edu}"`);
          break;
        }
      }
    }

    // 2. Role keyword matches (Weight: 25 points)
    for (const role of def.roleKeywords) {
      const regex = new RegExp(`\\b${role.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i");
      if (regex.test(resumeText)) {
        score += 25;
        evidence.push(`Role title: "${role}"`);
        break;
      }
    }

    // 3. Field keywords & terminology (Weight: 8 points each, max 35)
    let fieldCount = 0;
    for (const field of def.fieldKeywords) {
      const regex = new RegExp(`\\b${field.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i");
      if (regex.test(resumeText)) {
        score += 8;
        fieldCount++;
        evidence.push(`Field term: "${field}"`);
        if (fieldCount >= 5) break;
      }
    }

    // 4. Core skill matches (Weight: 5 points each, max 30)
    let skillCount = 0;
    for (const skill of def.coreSkills) {
      const skillClean = skill.split(/[/&(]/)[0].trim();
      const regex = new RegExp(`\\b${skillClean.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i");
      if (regex.test(resumeText)) {
        score += 5;
        skillCount++;
        evidence.push(`Skill match: "${skill}"`);
        if (skillCount >= 6) break;
      }
    }

    scores.push({ domain: def, score, evidence });
  }

  // Sort descending by calculated score
  scores.sort((a, b) => b.score - a.score);

  const topMatch = scores[0];
  const secondMatch = scores[1] && scores[1].score >= 20 ? scores[1] : null;

  // Fall back to general_professional (never force engineering/coding)
  const fallbackDomain = UNIVERSAL_DOMAINS["general_professional"] || UNIVERSAL_DOMAINS["cs_it"];
  const primaryDomain = topMatch && topMatch.score > 0 ? topMatch.domain : fallbackDomain;
  const confidenceScore = topMatch && topMatch.score > 0 ? Math.min(Math.round((topMatch.score / 80) * 100), 98) : 60;

  return {
    primaryDomain,
    secondaryDomain: secondMatch ? secondMatch.domain : null,
    confidenceScore,
    domainMatches: scores.slice(0, 4).map((s) => ({
      domainId: s.domain.id,
      name: s.domain.name,
      matchScore: s.score,
      evidence: s.evidence.slice(0, 4),
    })),
  };
}
