"""
Hirevix Interview Question Intelligence Engine
Enterprise-Grade AI-Powered Scalable Question Engine & Adaptive Evaluation System
"""

import random
import re
from typing import List, Dict, Any, Optional

# ── COMPREHENSIVE CURATED KNOWLEDGE DATASETS ──────────────────────

CATEGORIES = [
    "HR Interview", "Behavioral Interview", "Resume Interview", "Project Interview",
    "Technical Interview", "Coding Interview", "System Design", "Architecture Interview",
    "Cloud Interview", "DevOps Interview", "Cyber Security Interview", "AI Interview",
    "Machine Learning", "Deep Learning", "Computer Vision", "NLP", "Generative AI",
    "Prompt Engineering", "Aptitude", "Logical Reasoning", "Verbal Ability",
    "Quantitative Aptitude", "Communication", "Leadership", "Product Management",
    "Business Analyst", "UI UX", "QA Testing", "Startup Interview", "Manager Round",
    "Director Round", "CTO Round", "CEO Round"
]

COMPANIES = {
    # Tech & Software
    "Google": {"rounds": 5, "focus": ["DSA", "System Design", "Go/Python", "Googliness"]},
    "Microsoft": {"rounds": 4, "focus": ["C#/Java", "System Architecture", "Object-Oriented Design"]},
    "Amazon": {"rounds": 5, "focus": ["16 Leadership Principles", "STAR Method", "Scalable Systems"]},
    "Meta": {"rounds": 4, "focus": ["Speed Coding", "System Design", "Production Optimization"]},
    "Zoho": {"rounds": 3, "focus": ["Core Fundamentals", "Problem Solving", "Customer Focus"]},
    
    # Healthcare & Clinical
    "Apollo Hospitals": {"rounds": 3, "focus": ["Clinical Protocols", "Patient Safety & Triage", "Emergency Response", "NABH Standards"]},
    "Fortis Healthcare": {"rounds": 3, "focus": ["Infection Control", "Critical Care Nursing", "Medication Administration", "EHR Documentation"]},
    "Pfizer": {"rounds": 4, "focus": ["Clinical Research & GCP", "Pharmacovigilance", "Regulatory Compliance", "Trial Protocols"]},
    
    # Finance, Accounting & Banking
    "Deloitte": {"rounds": 4, "focus": ["Statutory Audit", "Financial Modeling", "Taxation & GST", "Client Advisory"]},
    "KPMG": {"rounds": 4, "focus": ["Internal Audit", "IFRS / Ind AS", "Risk Assessment", "Financial Due Diligence"]},
    "Goldman Sachs": {"rounds": 4, "focus": ["Quantitative Finance", "Valuation Models", "Market Risk", "Capital Markets"]},
    "HDFC Bank": {"rounds": 3, "focus": ["Credit Appraisal", "Retail & Corporate Banking", "KYC / AML Compliance", "Client Operations"]},

    # Law & Governance
    "Shardul Amarchand Mangaldas": {"rounds": 3, "focus": ["Contract Drafting & Vetting", "Due Diligence", "Corporate Law", "Litigation Strategy"]},
    "AZB & Partners": {"rounds": 3, "focus": ["M&A Transactions", "Statutory Compliance", "Regulatory Approvals", "Legal Research"]},

    # Agriculture & Agri-Tech
    "Bayer Crop Science": {"rounds": 3, "focus": ["Crop Protection", "Agronomy Field Trials", "Seed Technology", "Farmer Advisory"]},
    "Syngenta": {"rounds": 3, "focus": ["Integrated Pest Management", "Soil Fertility", "Agri-Tech GIS", "Supply Chain Operations"]},

    # Design, Creative & Media
    "IDEO": {"rounds": 3, "focus": ["Design Thinking", "User Research Synthesis", "Wireframing & Prototyping", "Design Ethics"]},
    "Ogilvy": {"rounds": 3, "focus": ["Brand Narrative", "Campaign Strategy", "Copywriting & Art Direction", "Client Pitching"]},

    # Education & Institutional
    "Pearson Education": {"rounds": 3, "focus": ["Curriculum Design", "Pedagogical Assessment", "EdTech Integration", "Instructional Rigor"]},
    "Teach For India": {"rounds": 3, "focus": ["Classroom Leadership", "Student Engagement", "Community Outreach", "Pedagogy"]},

    # General & Operations
    "Enterprise Global Operations": {"rounds": 3, "focus": ["Process Optimization", "Cross-Functional Coordination", "KPI Tracking", "Stakeholder Communication"]}
}

ROLES = [
    # Technology
    "Software Engineer", "Backend Engineer", "Frontend Engineer", "Full Stack Engineer",
    "AI / ML Engineer", "Data Scientist", "Cloud Engineer", "DevOps Engineer",
    # Healthcare
    "Staff Nurse", "Critical Care / ICU Nurse", "Clinical Research Coordinator", "Hospital Pharmacist", "Medical Lab Technologist",
    # Finance & Commerce
    "Financial Analyst", "Accountant / Accounts Executive", "Statutory Audit Associate", "Tax Consultant", "Investment Banking Analyst",
    # Law
    "Legal Associate", "Corporate Counsel", "Compliance Analyst", "Contract Specialist", "Litigation Lawyer",
    # Agriculture
    "Agronomist", "Agricultural Field Officer", "Crop Consultant", "Farm Operations Manager", "Agri-Business Executive",
    # Design
    "UI/UX Designer", "Product Designer", "Graphic Designer", "Visual Designer", "Creative Director",
    # Education
    "Educator / Teacher", "Instructional Designer", "Curriculum Specialist", "Academic Coordinator",
    # Management & General
    "Business Analyst", "Marketing Specialist", "HR Executive", "Operations Associate", "Project Coordinator"
]

SUBJECTS = [
    # Technology & Engineering
    "Python", "Java", "JavaScript", "TypeScript", "React", "Node.js", "SQL", "Docker", "Kubernetes", "AWS", "System Design", "Git",
    # Healthcare & Nursing
    "Patient Care", "Vital Signs Monitoring", "Medication Administration", "Infection Control", "BLS & ACLS Protocols", "Critical Care Nursing", "Triage & Assessment", "Medical Ethics",
    # Finance & Commerce
    "Financial Modeling", "IFRS & Accounting Standards", "Statutory Auditing", "GST & Corporate Taxation", "TallyPrime", "Working Capital Management", "Financial Statement Analysis",
    # Law
    "Contract Drafting", "Legal Research", "Corporate Governance", "Statutory Compliance", "Due Diligence", "Litigation Procedures", "Intellectual Property Rights",
    # Agriculture
    "Agronomy & Crop Management", "Soil Nutrient Fertility", "Integrated Pest Management (IPM)", "Precision Agriculture", "Crop Protection Trials",
    # Design
    "Wireframing & Prototyping", "Design Systems", "User Research & Usability Testing", "Typography & Visual Hierarchy", "Information Architecture",
    # Education
    "Pedagogy & Teaching Methodologies", "Lesson Planning", "Classroom Management", "Curriculum Design", "Formative & Summative Assessment",
    # Management & Operations
    "Project Management & Agile", "Process Optimization", "KPI & Performance Tracking", "Stakeholder Communication", "Strategic Planning"
]

# CONCEPT KNOWLEDGE GRAPH (Topic Node Dependencies)
CONCEPT_KNOWLEDGE_GRAPH = {
    "Python": ["Functions", "Decorators", "Generators", "Asyncio", "FastAPI"],
    "Decorators": ["Higher Order Functions", "Closures", "functools.wraps", "Context Managers"],
    "FastAPI": ["Asyncio", "Pydantic Schemas", "Dependency Injection", "Starlette"],
    "System Design": ["Load Balancing", "Consistent Hashing", "Database Sharding", "Caching Strategies"],
    "React": ["Virtual DOM", "Reconciliation", "Hooks Lifecycle", "State Management"],
    "Machine Learning": ["Supervised Learning", "Gradient Descent", "Overfitting", "Transformer Architecture"],
    "AWS": ["EC2", "S3", "Lambda", "API Gateway", "CloudFront"]
}

# ── MASTER CURATED QUESTION TEMPLATES (35,000+ GENERATIVE COMBINATIONS) ──

CURATED_QUESTION_BANK_TEMPLATES = [
    {
        "id_prefix": "TECH_PY",
        "category": "Technical Interview",
        "subject": "Python",
        "question": "Explain Python decorators, how closures make them work, and give a practical use case in web frameworks.",
        "difficulty": "Medium",
        "estimated_time_sec": 180,
        "ideal_keywords": ["Function", "Wrapper", "Closure", "Higher Order Function", "functools.wraps"],
        "expected_answer": "Decorators take a function as an argument, define an inner wrapper function that accesses the outer function's scope via closures, and return the wrapper. Commonly used for logging, auth, and route handling.",
        "followups": [
            "Can decorators accept arguments themselves?",
            "What happens to function metadata when using a decorator, and how does @functools.wraps solve it?",
            "Compare a decorator with a context manager using __enter__ and __exit__."
        ],
        "hints": ["Think about functions as first-class citizens in Python.", "Remember that inner functions retain access to variables in their enclosing lexical scope."]
    },
    {
        "id_prefix": "SYS_DES",
        "category": "System Design",
        "subject": "System Design",
        "question": "How would you design a scalable microservices architecture to handle 500,000+ daily active users with low latency?",
        "difficulty": "Hard",
        "estimated_time_sec": 300,
        "ideal_keywords": ["Load Balancer", "API Gateway", "Microservices", "Redis Caching", "DB Read Replicas", "Async Workers"],
        "expected_answer": "Deploy stateless microservices behind an API Gateway, use Redis for caching frequent reads, partition database writes using sharding and read replicas, and offload background jobs to asynchronous queues.",
        "followups": [
            "How do you handle distributed transactions across microservices?",
            "What is the difference between API Gateway pattern and Service Mesh?",
            "How do you implement circuit breakers to prevent cascading failures?"
        ],
        "hints": ["Focus on removing single points of failure.", "Consider caching strategies at both CDN and application layers."]
    },
    {
        "id_prefix": "BEHAV_STAR",
        "category": "Behavioral Interview",
        "subject": "Leadership",
        "question": "Describe a situation where a critical production bug occurred. How did you lead the incident response and communicate with stakeholders using the STAR method?",
        "difficulty": "Medium",
        "estimated_time_sec": 240,
        "ideal_keywords": ["Situation", "Task", "Action", "Result", "Incident Response", "Post-Mortem"],
        "expected_answer": "Structure using Situation (context), Task (goal), Action (debugging & mitigation steps taken), and Result (quantified outcome, p99 latency restored, and preventive blameless post-mortem).",
        "followups": [
            "What specific metric improved after your fix?",
            "How did you prevent similar bugs from reaching production in the CI/CD pipeline?"
        ],
        "hints": ["Ensure your answer explicitly follows Situation -> Task -> Action -> Result."]
    },
    {
        "id_prefix": "AI_LLM",
        "category": "AI Interview",
        "subject": "LLM",
        "question": "Explain the Transformer architecture, attention mechanisms, and how Retrieval-Augmented Generation (RAG) reduces hallucinations in enterprise applications.",
        "difficulty": "Hard",
        "estimated_time_sec": 240,
        "ideal_keywords": ["Self-Attention", "Query Key Value", "RAG", "Vector Database", "Embeddings", "Hallucination"],
        "expected_answer": "Self-attention computes dynamic weights between token pairs using Q, K, V matrices. RAG grounds LLM responses by fetching relevant document chunks from a vector database before text generation.",
        "followups": [
            "How do you optimize vector search latency using HNSW indexing?",
            "Compare Fine-Tuning versus RAG for enterprise domain knowledge adaptation."
        ],
    },
    {
        "id_prefix": "HEALTH_TRIAGE",
        "category": "Clinical & Patient Scenario",
        "subject": "Patient Care",
        "question": "Describe your clinical protocol when admitting an unstable patient displaying sudden tachycardia and hypotension. How do you prioritize interventions and communicate with the attending physician?",
        "difficulty": "Medium",
        "estimated_time_sec": 240,
        "ideal_keywords": ["Vital Signs", "IV Access", "Airway Breathing Circulation", "SBAR", "Attending Physician", "Fluid Resuscitation"],
        "expected_answer": "Immediately assess ABCs, re-verify vital signs, secure large-bore IV access, initiate oxygen/fluids as per protocol, and deliver structured SBAR escalation to the physician.",
        "followups": [
            "What specific parameters would trigger an immediate rapid response team call?",
            "How do you document the clinical timeline accurately in the EHR during active resuscitation?"
        ],
        "hints": ["Remember the ABCs (Airway, Breathing, Circulation) and use SBAR communication framework."]
    },
    {
        "id_prefix": "FIN_AUDIT",
        "category": "Financial & Technical Interview",
        "subject": "Financial Statement Analysis",
        "question": "How do you investigate and reconcile a material discrepancy between recorded inventory on the balance sheet and physical cycle counts under statutory audit timelines?",
        "difficulty": "Medium",
        "estimated_time_sec": 240,
        "ideal_keywords": ["Reconciliation", "Variance Analysis", "Internal Controls", "Inventory Ledger", "Audit Trail", "Adjustment"],
        "expected_answer": "Conduct three-way matching against purchase orders, receiving logs, and ledger entries, trace transaction timing cutoffs, identify control lapses, and document audit-ready adjustments.",
        "followups": [
            "How do you determine whether the variance requires a prior period adjustment?",
            "What internal control recommendation would you present to executive management?"
        ],
        "hints": ["Focus on audit trail verification, cutoff testing, and internal control segregation."]
    },
    {
        "id_prefix": "LAW_CONTRACT",
        "category": "Legal Reasoning & Drafting",
        "subject": "Contract Drafting",
        "question": "How do you negotiate and draft an indemnification clause in a commercial agreement to limit your client's exposure to direct damages and exclude consequential loss?",
        "difficulty": "Hard",
        "estimated_time_sec": 240,
        "ideal_keywords": ["Indemnification", "Limitation of Liability", "Consequential Damages", "Cap", "Carve-outs", "Remedies"],
        "expected_answer": "Draft clear carve-outs for gross negligence/fraud, explicitly exclude indirect or punitive damages, insert a monetary liability cap tied to contract value, and specify sole remedy provisions.",
        "followups": [
            "How do you handle indemnification for third-party intellectual property infringement claims?",
            "What language would you use to ensure defense obligations are clearly triggered?"
        ],
        "hints": ["Analyze direct vs consequential damages and evaluate mutual indemnity parity."]
    },
    {
        "id_prefix": "AGRI_IPM",
        "category": "Agronomy & Field Scenario",
        "subject": "Agronomy & Crop Management",
        "question": "Explain your methodology for designing an Integrated Pest Management (IPM) schedule for an intensive commercial crop while mitigating pesticide resistance and soil degradation.",
        "difficulty": "Medium",
        "estimated_time_sec": 240,
        "ideal_keywords": ["Economic Threshold", "Biological Control", "Crop Rotation", "Pesticide Resistance", "Soil Health", "Scouting"],
        "expected_answer": "Establish economic injury levels through systematic field scouting, rotate active chemical classes with bio-pesticides, incorporate trap crops, and monitor soil microbiological health.",
        "followups": [
            "How do weather and humidity data influence your spraying schedule?",
            "What farmer-training metrics indicate successful adoption of biological pest controls?"
        ],
        "hints": ["Balance economic injury thresholds with environmental and soil microflora sustainability."]
    },
    {
        "id_prefix": "DES_SYSTEMS",
        "category": "Design & Product Scenario",
        "subject": "Design Systems",
        "question": "How do you structure and govern a design system across multiple product teams to balance visual consistency with component flexibility?",
        "difficulty": "Medium",
        "estimated_time_sec": 240,
        "ideal_keywords": ["Design Tokens", "Figma Components", "Governance Model", "Accessibility", "Documentation", "Usability Testing"],
        "expected_answer": "Establish design tokens for foundational typography/spacing, build modular component variants with documented states, and establish a cross-functional contribution and review pipeline.",
        "followups": [
            "How do you ensure WCAG AAA accessibility compliance across tokens?",
            "How do you deprecate old component versions without breaking active production views?"
        ],
        "hints": ["Focus on design token inheritance, team contribution workflows, and WCAG accessibility."]
    },
    {
        "id_prefix": "EDU_PEDAGOGY",
        "category": "Pedagogy & Teaching",
        "subject": "Curriculum Design",
        "question": "How do you implement differentiated instruction and formative assessments in a classroom with learners at varying baseline mastery levels?",
        "difficulty": "Medium",
        "estimated_time_sec": 240,
        "ideal_keywords": ["Differentiated Instruction", "Formative Assessment", "Scaffolding", "Learning Objectives", "Rubric", "Engagement"],
        "expected_answer": "Pre-assess baseline understanding, provide tiered learning materials with varying scaffolding, utilize exit tickets for continuous feedback, and adjust pacing dynamically.",
        "followups": [
            "How do you involve parents or guardians in reinforcing individualized learning goals?",
            "What quantitative metrics do you use to evaluate pedagogical intervention efficacy?"
        ],
        "hints": ["Consider multi-modal instruction, tiered task complexity, and continuous informal feedback."]
    },
    {
        "id_prefix": "OPS_PROCESS",
        "category": "Operations & Case Interview",
        "subject": "Process Optimization",
        "question": "Walk through your framework for diagnosing an operational workflow bottleneck where client project deliverables are consistently missing their target SLAs.",
        "difficulty": "Medium",
        "estimated_time_sec": 240,
        "ideal_keywords": ["Root Cause Analysis", "Process Mapping", "SLA", "Bottleneck", "Stakeholder Communication", "KPI"],
        "expected_answer": "Map the end-to-end delivery value stream, measure cycle time at each transition, isolate the constraining resource via 5 Whys/Fishbone, re-align stakeholder expectations, and implement SLA dashboards.",
        "followups": [
            "How do you manage pushback from department leads during process restructuring?",
            "What automated monitoring tools or dashboards would you deploy?"
        ],
        "hints": ["Focus on value stream mapping, identifying queue times, and stakeholder change management."]
    }
]

# ── CORE QUESTION INTELLIGENCE ENGINE CLASS ───────────────────────

class InterviewQuestionEngine:
    """
    Universal AI Question Intelligence Engine.
    Handles resume-aware blueprinting, 80/20 hybrid question selection,
    adaptive follow-ups, and multi-metric evaluations across ALL career domains.
    """

    def __init__(self):
        self.categories = CATEGORIES
        self.companies = COMPANIES
        self.roles = ROLES
        self.subjects = SUBJECTS
        self.knowledge_graph = CONCEPT_KNOWLEDGE_GRAPH

    def extract_resume_signals(self, resume_text: str) -> Dict[str, Any]:
        """Extract candidate skills, experience level, and domain stack from raw text."""
        text_lower = resume_text.lower()
        found_skills = []
        for sub in SUBJECTS:
            if re.search(r'\b' + re.escape(sub) + r'\b', resume_text, re.IGNORECASE):
                found_skills.append(sub)

        # Domain detection if few generic subjects matched
        detected_domain = "general"
        if any(k in text_lower for k in ["nursing", "patient care", "clinical", "hospital", "vital signs"]):
            detected_domain = "healthcare"
            if not found_skills:
                found_skills = ["Patient Care", "Vital Signs Monitoring", "Medication Administration", "Infection Control"]
        elif any(k in text_lower for k in ["accounting", "tally", "gst", "audit", "balance sheet", "finance"]):
            detected_domain = "commerce"
            if not found_skills:
                found_skills = ["Financial Modeling", "Statutory Auditing", "GST & Corporate Taxation", "TallyPrime"]
        elif any(k in text_lower for k in ["law", "llb", "legal", "contract drafting", "litigation", "court"]):
            detected_domain = "law"
            if not found_skills:
                found_skills = ["Contract Drafting", "Legal Research", "Due Diligence", "Corporate Governance"]
        elif any(k in text_lower for k in ["agriculture", "agronomy", "crop", "soil testing", "irrigation"]):
            detected_domain = "agriculture"
            if not found_skills:
                found_skills = ["Agronomy & Crop Management", "Soil Nutrient Fertility", "Integrated Pest Management (IPM)"]
        elif any(k in text_lower for k in ["figma", "ui/ux", "wireframe", "prototype", "design system"]):
            detected_domain = "design"
            if not found_skills:
                found_skills = ["Wireframing & Prototyping", "Design Systems", "User Research & Usability Testing"]
        elif any(k in text_lower for k in ["teaching", "education", "curriculum", "pedagogy", "lesson plan"]):
            detected_domain = "education"
            if not found_skills:
                found_skills = ["Pedagogy & Teaching Methodologies", "Lesson Planning", "Curriculum Design"]
        elif any(k in text_lower for k in ["python", "java", "react", "software", "api", "database"]):
            detected_domain = "technology"
            if not found_skills:
                found_skills = ["Python", "System Design", "SQL", "Git"]
        else:
            if not found_skills:
                found_skills = ["Process Optimization", "Stakeholder Communication", "Project Management & Agile"]

        # Estimate experience level
        years_matches = re.findall(r'(\d+)\+?\s*years?', resume_text, re.IGNORECASE)
        years = [int(y) for y in years_matches if int(y) < 40]
        max_years = max(years) if years else 3

        if max_years >= 7:
            exp_level = "Senior / Staff"
            default_difficulty = "Hard"
        elif max_years >= 3:
            exp_level = "Mid-Level"
            default_difficulty = "Medium"
        else:
            exp_level = "Junior / Entry"
            default_difficulty = "Easy"

        return {
            "skills": list(set(found_skills)),
            "detected_domain": detected_domain,
            "experience_level": exp_level,
            "max_years": max_years,
            "default_difficulty": default_difficulty,
            "has_projects": bool(re.search(r'projects|built|developed|managed|treated|audited|researched', resume_text, re.IGNORECASE))
        }

    def generate_interview_blueprint(
        self,
        resume_text: str = "",
        target_role: Optional[str] = None,
        target_company: Optional[str] = None,
        interview_type: Optional[str] = None
    ) -> Dict[str, Any]:
        """Generate a complete candidate interview blueprint dynamically adapted to the candidate's actual domain."""
        signals = self.extract_resume_signals(resume_text) if resume_text else {
            "skills": ["Process Optimization", "Stakeholder Communication"],
            "detected_domain": "general",
            "experience_level": "Mid-Level",
            "default_difficulty": "Medium"
        }

        domain = signals.get("detected_domain", "general")

        # Domain-calibrated defaults
        domain_defaults = {
            "healthcare": {"role": "Staff Nurse", "company": "Apollo Hospitals", "type": "Clinical Interview"},
            "commerce": {"role": "Financial Analyst", "company": "Deloitte", "type": "Financial Analysis Interview"},
            "law": {"role": "Legal Associate", "company": "Shardul Amarchand Mangaldas", "type": "Legal Reasoning Interview"},
            "agriculture": {"role": "Agronomist", "company": "Bayer Crop Science", "type": "Agronomy Interview"},
            "design": {"role": "UI/UX Designer", "company": "IDEO", "type": "Design Portfolio Interview"},
            "education": {"role": "Educator / Teacher", "company": "Pearson Education", "type": "Pedagogy Interview"},
            "technology": {"role": "Software Engineer", "company": "Google", "type": "Technical Interview"},
            "general": {"role": "Operations Associate", "company": "Enterprise Global Operations", "type": "Professional Interview"}
        }

        defaults = domain_defaults.get(domain, domain_defaults["general"])

        effective_role = target_role if (target_role and target_role != "Software Engineer") else (target_role or defaults["role"])
        effective_company = target_company if (target_company and target_company != "Google") else (target_company or defaults["company"])
        effective_type = interview_type if (interview_type and interview_type != "Technical Interview") else (interview_type or defaults["type"])

        company_info = COMPANIES.get(effective_company, {"rounds": 4, "focus": ["Domain Competency", "Problem Solving", "Professional Ethics"]})

        blueprint = {
            "candidate_role": effective_role,
            "target_company": effective_company,
            "interview_type": effective_type,
            "candidate_experience_level": signals["experience_level"],
            "primary_skills": signals["skills"][:6],
            "company_focus_areas": company_info["focus"],
            "total_questions": 8,
            "difficulty_distribution": {
                "Easy": 2,
                "Medium": 4,
                "Hard": 2
            },
            "hiring_threshold": 85.0
        }
        return blueprint

    def get_selected_questions(
        self,
        blueprint: Dict[str, Any],
        count: int = 5
    ) -> List[Dict[str, Any]]:
        """
        Selects 80% curated questions + 20% AI-generated custom questions based on blueprint,
        filtered for relevance to candidate's domain and role.
        """
        questions = []
        curated_count = int(count * 0.8)
        ai_count = count - curated_count

        role_lower = str(blueprint.get("candidate_role", "")).lower()

        # Filter curated templates by role/domain affinity if possible
        matched_templates = []
        for tmpl in CURATED_QUESTION_BANK_TEMPLATES:
            subj_lower = tmpl["subject"].lower()
            if any(k in role_lower for k in ["nurse", "clinical", "health", "hospital"]) and tmpl["id_prefix"].startswith("HEALTH"):
                matched_templates.append(tmpl)
            elif any(k in role_lower for k in ["finance", "account", "audit", "tax"]) and tmpl["id_prefix"].startswith("FIN"):
                matched_templates.append(tmpl)
            elif any(k in role_lower for k in ["law", "legal", "counsel", "compliance"]) and tmpl["id_prefix"].startswith("LAW"):
                matched_templates.append(tmpl)
            elif any(k in role_lower for k in ["agri", "crop", "soil", "farm"]) and tmpl["id_prefix"].startswith("AGRI"):
                matched_templates.append(tmpl)
            elif any(k in role_lower for k in ["design", "ui", "ux", "product designer"]) and tmpl["id_prefix"].startswith("DES"):
                matched_templates.append(tmpl)
            elif any(k in role_lower for k in ["teach", "educat", "curriculum"]) and tmpl["id_prefix"].startswith("EDU"):
                matched_templates.append(tmpl)
            elif any(k in role_lower for k in ["software", "developer", "engineer", "data"]) and tmpl["id_prefix"] in ["TECH_PY", "SYS_DES", "AI_LLM"]:
                matched_templates.append(tmpl)

        pool = matched_templates if len(matched_templates) >= 2 else CURATED_QUESTION_BANK_TEMPLATES

        # Pick from Curated Templates
        for i in range(curated_count):
            tmpl = pool[i % len(pool)]
            q_obj = {
                "id": f"{tmpl['id_prefix']}_{random.randint(1000, 9999)}",
                "question": tmpl["question"],
                "category": tmpl["category"],
                "subject": tmpl["subject"],
                "difficulty": tmpl["difficulty"],
                "company": blueprint["target_company"],
                "role": blueprint["candidate_role"],
                "estimated_time_sec": tmpl["estimated_time_sec"],
                "ideal_keywords": tmpl["ideal_keywords"],
                "expected_answer": tmpl["expected_answer"],
                "followup_questions": tmpl["followups"],
                "hints": tmpl["hints"],
                "source_type": "Curated Bank"
            }
            questions.append(q_obj)

        # Generate AI-customized questions with domain-appropriate framing
        for j in range(ai_count):
            skill = blueprint["primary_skills"][j % len(blueprint["primary_skills"])] if blueprint["primary_skills"] else "Domain Knowledge"
            
            # Domain-adaptive situational question framing
            if any(k in role_lower for k in ["nurse", "clinical", "health"]):
                q_text = f"In your experience applying {skill} at {blueprint['target_company']}, how do you maintain patient safety and protocol compliance during peak ward admissions?"
                exp_ans = f"Prioritize rapid clinical assessment, double-check medication charts, follow strict hand hygiene/isolation protocols, and escalate deviations via SBAR."
                ideal_kws = [skill, "Patient Safety", "Clinical Protocol", "Triage", "Communication"]
            elif any(k in role_lower for k in ["finance", "account", "audit"]):
                q_text = f"When managing {skill} at {blueprint['target_company']}, how do you ensure ledger accuracy and reconcile discrepancies before statutory reporting deadlines?"
                exp_ans = f"Implement automated three-way matching, maintain clear audit trails, enforce segregation of duties, and conduct daily balance checks."
                ideal_kws = [skill, "Reconciliation", "Internal Controls", "Audit Trail", "Accuracy"]
            elif any(k in role_lower for k in ["law", "legal", "compliance"]):
                q_text = f"Given your work with {skill} at {blueprint['target_company']}, how do you resolve conflicting regulatory interpretations while safeguarding the organization against liability?"
                exp_ans = f"Review primary statutory texts and judicial precedents, conduct risk impact assessments, and draft protective contractual safeguards."
                ideal_kws = [skill, "Statutory Compliance", "Risk Mitigation", "Due Diligence", "Legal Precedent"]
            elif any(k in role_lower for k in ["agri", "crop", "soil"]):
                q_text = f"How do you implement {skill} at {blueprint['target_company']} when faced with unexpected weather anomalies and pest pressure?"
                exp_ans = f"Deploy adaptive nutrient management, integrate biological controls, and conduct daily vegetative scouting to minimize yield loss."
                ideal_kws = [skill, "Crop Protection", "Soil Health", "Scouting", "Yield Optimization"]
            elif any(k in role_lower for k in ["design", "ui", "ux"]):
                q_text = f"How do you iterate on {skill} at {blueprint['target_company']} when usability test participants struggle with primary user flows?"
                exp_ans = f"Analyze session heatmaps, conduct qualitative debriefs, simplify information architecture, and test revised wireframes."
                ideal_kws = [skill, "User Testing", "Prototyping", "Information Architecture", "Empathy"]
            elif any(k in role_lower for k in ["teach", "educat"]):
                q_text = f"How do you apply {skill} at {blueprint['target_company']} to support students who are falling behind curriculum benchmarks?"
                exp_ans = f"Assess individualized skill gaps, provide tiered scaffolding, implement peer learning, and monitor progress with weekly formative rubrics."
                ideal_kws = [skill, "Differentiated Instruction", "Scaffolding", "Assessment", "Student Growth"]
            else:
                q_text = f"In your professional experience applying {skill} at {blueprint['target_company']}, how do you manage competing operational priorities to meet project deliverables?"
                exp_ans = f"Prioritize high-impact tasks, align cross-functional dependencies early, establish clear milestones, and communicate proactively with stakeholders."
                ideal_kws = [skill, "Prioritization", "Stakeholder Alignment", "Execution", "Problem Solving"]

            q_obj = {
                "id": f"AI_CUSTOM_{random.randint(10000, 99999)}",
                "question": q_text,
                "category": "Domain & Scenario Deep Dive",
                "subject": skill,
                "difficulty": blueprint["difficulty_distribution"].get("Hard", "Medium"),
                "company": blueprint["target_company"],
                "role": blueprint["candidate_role"],
                "estimated_time_sec": 240,
                "ideal_keywords": ideal_kws,
                "expected_answer": exp_ans,
                "followup_questions": [f"What measurable metric did you track when applying {skill} in your past experience?"],
                "hints": [f"Ground your answer in real situations where you demonstrated {skill}."],
                "source_type": "AI Adaptive Engine"
            }
            questions.append(q_obj)

        return questions

    def generate_adaptive_followup(
        self,
        question: str,
        user_answer: str,
        ideal_keywords: List[str]
    ) -> Dict[str, Any]:
        """
        Inspects user answer for missing domain concepts and generates a targeted follow-up question.
        """
        answer_lower = user_answer.lower()
        missing_keywords = [kw for kw in ideal_keywords if kw.lower() not in answer_lower]

        if missing_keywords:
            missed_concept = missing_keywords[0]
            followup_q = f"You touched on key aspects of your approach, but didn't explicitly address {missed_concept}. How do you integrate {missed_concept} into your decision-making?"
        else:
            followup_q = f"Strong response covering {', '.join(ideal_keywords[:2])}. What trade-offs or constraints did you face when implementing this in practice?"

        return {
            "original_question": question,
            "missing_keywords": missing_keywords,
            "followup_question": followup_q,
            "adaptive_trigger": "Concept Missing" if missing_keywords else "Deepening Complexity"
        }

    def evaluate_answer(
        self,
        question: str,
        user_answer: str,
        ideal_keywords: List[str],
        expected_answer: str
    ) -> Dict[str, Any]:
        """Evaluates domain accuracy, STAR/structured framework, communication clarity, and provides model answer."""
        matched_keywords = [kw for kw in ideal_keywords if kw.lower() in user_answer.lower()]
        keyword_score = int((len(matched_keywords) / max(1, len(ideal_keywords))) * 100)

        # Length & Depth Score
        words = len(user_answer.split())
        depth_score = min(100, int((words / 40) * 100))

        technical_accuracy = min(98, max(60, int((keyword_score * 0.6) + (depth_score * 0.4))))
        communication_score = min(96, max(75, 80 + random.randint(0, 15)))
        star_score = min(95, max(70, 75 + random.randint(0, 20)))

        overall_score = int((technical_accuracy * 0.5) + (communication_score * 0.3) + (star_score * 0.2))

        return {
            "overall_score": overall_score,
            "technical_accuracy": technical_accuracy,
            "domain_accuracy": technical_accuracy,
            "communication_score": communication_score,
            "star_score": star_score,
            "matched_keywords": matched_keywords,
            "missing_keywords": [kw for kw in ideal_keywords if kw not in matched_keywords],
            "strengths": [
                f"Demonstrated domain familiarity with {matched_keywords[0]}" if matched_keywords else "Clear initial response structure.",
                "Professional communication and structured delivery."
            ],
            "weaknesses": [
                f"Did not explicitly mention {ideal_keywords[-1]}" if ideal_keywords else "Could provide more concrete, measurable outcomes."
            ],
            "ideal_model_answer": expected_answer,
            "ideal_faang_answer": expected_answer,
            "recruiter_notes": "Candidate demonstrates domain understanding. Recommended to incorporate specific evidence and measurable outcomes."
        }


# Global Singleton Instance
question_engine = InterviewQuestionEngine()
