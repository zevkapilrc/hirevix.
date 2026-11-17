"""
Skills Extraction, Domain Classification & Proficiency Ranking Engine V6.0.
Extracts skills dynamically from resume text across 16 comprehensive domains:
Technology, Core Engineering, Agriculture, Healthcare & Nursing, Law, Finance & Commerce,
Management, Marketing, Design, Data & Analytics, Science, Human Resources, Education,
Media, Hospitality, and Professional/Soft Skills.
100% dynamic evidence-based evaluation.
"""

import re
from typing import Dict, List, Any


SKILL_TAXONOMY = {
    # ── Agriculture & Allied Sciences ────────────────────────────
    "Agriculture & Agronomy": [
        "crop management", "soil testing", "soil fertility", "soil science", "pest management",
        "weed management", "integrated pest management", "ipm", "irrigation management",
        "precision agriculture", "gis", "remote sensing", "agronomy", "horticulture",
        "plant pathology", "entomology", "farm machinery", "post-harvest technology",
        "seed technology", "agri-business", "agri-marketing", "greenhouse management",
        "hydroponics", "organic farming", "drip irrigation", "crop rotation",
        "fertilizer application", "plant breeding", "tissue culture", "fssai", "haccp"
    ],

    # ── Healthcare, Nursing & Medical ────────────────────────────
    "Healthcare & Nursing": [
        "patient care", "clinical assessment", "vital signs monitoring", "medication administration",
        "clinical documentation", "emr", "electronic medical records", "ehr", "infection control",
        "wound care", "iv cannulation", "icu care", "critical care", "emergency care",
        "bls", "acls", "cpr", "patient triage", "pharmacology", "drug dispensing",
        "pharmacovigilance", "clinical trials", "gcp", "good clinical practice",
        "patient communication", "medical coding", "phlebotomy", "ecg interpretation",
        "catheterization", "sterile technique", "radiology", "physiotherapy", "rehabilitation"
    ],

    # ── Law, Compliance & Governance ─────────────────────────────
    "Law & Compliance": [
        "legal research", "contract drafting", "contract review", "contract management",
        "statutory interpretation", "case law analysis", "litigation support", "moot court",
        "due diligence", "regulatory compliance", "corporate governance", "intellectual property",
        "ipr", "trademark filing", "patent search", "arbitration", "mediation",
        "legal drafting", "pleadings", "client counseling", "company law", "companies act",
        "labor law", "employment law", "cyber law", "data privacy", "gdpr", "manupatra", "scc online"
    ],

    # ── Technology & Software Engineering ────────────────────────
    "Programming & Core Tech": [
        "python", "java", "javascript", "typescript", "c++", "c#", "c", "ruby", "go", "golang",
        "rust", "swift", "kotlin", "scala", "php", "r", "matlab", "bash", "shell", "sql"
    ],
    "Frontend & Web": [
        "react", "react.js", "next.js", "angular", "vue", "vue.js", "svelte", "html", "html5",
        "css", "css3", "tailwind", "tailwindcss", "bootstrap", "sass", "redux", "zustand", "webgl", "vite"
    ],
    "Backend & APIs": [
        "node.js", "nodejs", "express", "fastapi", "django", "flask", "spring", "spring boot",
        "graphql", "rest api", "grpc", "microservices", "kafka", "rabbitmq", "celery"
    ],
    "Database & Cloud": [
        "postgresql", "postgres", "mysql", "mongodb", "redis", "elasticsearch", "sqlite",
        "oracle", "snowflake", "bigquery", "aws", "azure", "gcp", "docker", "kubernetes", "terraform", "ci/cd"
    ],
    "AI & Data Science": [
        "machine learning", "deep learning", "pytorch", "tensorflow", "scikit-learn", "ai",
        "artificial intelligence", "llm", "large language models", "rag", "langchain", "prompt engineering",
        "nlp", "computer vision", "pandas", "numpy", "power bi", "tableau", "data analysis", "statistics"
    ],

    # ── Core Engineering & Manufacturing ─────────────────────────
    "Core Engineering": [
        "autocad", "solidworks", "catia", "ansys", "matlab", "plc programming", "scada",
        "circuit design", "vlsi", "embedded systems", "pcb design", "microcontrollers",
        "structural analysis", "revit", "hvac", "thermodynamics", "fluid mechanics",
        "gd&t", "six sigma", "lean manufacturing", "cnc programming", "total quality management", "tqm"
    ],

    # ── Finance & Accounting ─────────────────────────────────────
    "Finance & Accounting": [
        "financial analysis", "financial modeling", "dcf valuation", "accounting", "bookkeeping",
        "taxation", "gst", "gst filing", "tds", "income tax", "auditing", "statutory audit",
        "internal audit", "balance sheet", "profit and loss", "p&l", "accounts payable",
        "accounts receivable", "tally", "tally prime", "quickbooks", "sap fico", "sap",
        "budgeting", "cost accounting", "equity research", "credit analysis", "banking operations"
    ],

    # ── Business & Management ────────────────────────────────────
    "Business & Operations": [
        "business analysis", "business development", "business strategy", "operations management",
        "supply chain", "logistics", "procurement", "inventory management", "process improvement",
        "vendor management", "crm", "salesforce", "hubspot", "market research", "stakeholder management",
        "project management", "agile", "scrum", "product management", "kpi tracking"
    ],

    # ── Marketing & Communications ───────────────────────────────
    "Marketing & Communications": [
        "digital marketing", "social media marketing", "content marketing", "seo", "sem",
        "google ads", "meta ads", "facebook ads", "email marketing", "google analytics",
        "copywriting", "content writing", "content strategy", "brand management", "public relations",
        "lead generation", "conversion optimization", "a/b testing", "campaign management"
    ],

    # ── Design & Creative Arts ───────────────────────────────────
    "Design & Creative": [
        "ui design", "ux design", "ui/ux", "figma", "graphic design", "visual design",
        "product design", "user research", "wireframing", "prototyping", "photoshop",
        "illustrator", "after effects", "premiere pro", "indesign", "canva", "motion graphics",
        "3d modeling", "blender", "maya", "typography", "branding", "video editing"
    ],

    # ── Science & Laboratory Research ────────────────────────────
    "Science & Laboratory": [
        "research methodology", "scientific writing", "data collection", "laboratory techniques",
        "hplc", "chromatography", "uv-vis", "spectroscopy", "titration", "sample preparation",
        "microscopy", "pcr", "gel electrophoresis", "cell culture", "glp", "good laboratory practice",
        "gmp", "standard operating procedures", "sop", "quality control", "quality assurance", "spss"
    ],

    # ── Education & Pedagogy ─────────────────────────────────────
    "Education & Training": [
        "curriculum development", "lesson planning", "pedagogy", "classroom management",
        "e-learning", "instructional design", "lms", "learning management system", "moodle",
        "canvas", "student assessment", "rubrics", "educational psychology", "differentiated instruction"
    ],

    # ── Media & Journalism ───────────────────────────────────────
    "Media & Journalism": [
        "journalism", "news writing", "editing", "proofreading", "media production",
        "broadcast", "scriptwriting", "blogging", "press release", "interviewing", "fact checking"
    ],

    # ── Hospitality & Tourism ────────────────────────────────────
    "Hospitality & Tourism": [
        "hotel management", "front office", "housekeeping", "food and beverage", "f&b service",
        "restaurant management", "culinary operations", "event planning", "guest relations",
        "hospitality operations", "property management systems", "opera pms", "tourism management"
    ],

    # ── Soft & Professional Skills ───────────────────────────────
    "Professional & Soft Skills": [
        "leadership", "communication", "problem solving", "teamwork", "collaboration",
        "critical thinking", "time management", "adaptability", "mentorship", "conflict resolution",
        "negotiation", "presentation skills", "emotional intelligence", "decision making"
    ],
}


class SkillsEngine:
    def analyze(self, text: str) -> Dict[str, Any]:
        text_lower = text.lower()
        categorized_skills: Dict[str, List[str]] = {cat: [] for cat in SKILL_TAXONOMY}
        skill_rankings: List[Dict[str, Any]] = []
        all_detected: List[str] = []

        for category, skills in SKILL_TAXONOMY.items():
            for skill in skills:
                # Word boundary search
                pattern = r'\b' + re.escape(skill) + r'\b'
                matches = re.findall(pattern, text_lower)
                if matches:
                    freq = len(matches)
                    proper_name = self._format_skill_name(skill)

                    if proper_name not in categorized_skills[category]:
                        categorized_skills[category].append(proper_name)
                        if proper_name not in all_detected:
                            all_detected.append(proper_name)

                    # Determine Proficiency Rank
                    rank = self._determine_rank(skill, freq, text_lower)
                    skill_rankings.append({
                        "name": proper_name,
                        "category": category,
                        "rank": rank,
                        "frequency": freq,
                    })

        # Remove empty categories
        active_categories = {k: v for k, v in categorized_skills.items() if v}

        return {
            "total_count": len(all_detected),
            "all_detected": all_detected,
            "by_category": active_categories,
            "rankings": skill_rankings,
            "top_skills": [s["name"] for s in sorted(skill_rankings, key=lambda x: x["frequency"], reverse=True)[:12]],
        }

    def _format_skill_name(self, skill: str) -> str:
        """Format skill names with industry capitalization standards."""
        custom_formats = {
            "python": "Python", "javascript": "JavaScript", "typescript": "TypeScript",
            "postgresql": "PostgreSQL", "mongodb": "MongoDB", "react": "React",
            "react.js": "React", "node.js": "Node.js", "nodejs": "Node.js",
            "next.js": "Next.js", "nextjs": "Next.js", "aws": "AWS", "gcp": "GCP",
            "ci/cd": "CI/CD", "ai": "AI", "ml": "ML", "sql": "SQL", "gis": "GIS",
            "emr": "EMR", "ehr": "EHR", "bls": "BLS", "acls": "ACLS", "cpr": "CPR",
            "gcp": "GCP", "hplc": "HPLC", "uv-vis": "UV-Vis", "pcr": "PCR",
            "glp": "GLP", "gmp": "GMP", "sop": "SOP", "spss": "SPSS", "gst": "GST",
            "tds": "TDS", "p&l": "P&L", "crm": "CRM", "seo": "SEO", "sem": "SEM",
            "fssai": "FSSAI", "haccp": "HACCP", "ipm": "IPM", "b2b": "B2B",
            "ui design": "UI Design", "ux design": "UX Design", "ui/ux": "UI/UX",
            "autocad": "AutoCAD", "solidworks": "SolidWorks", "catia": "CATIA",
            "ansys": "ANSYS", "matlab": "MATLAB", "plc programming": "PLC Programming",
            "scada": "SCADA", "vlsi": "VLSI", "hvac": "HVAC", "gd&t": "GD&T",
            "lms": "LMS", "tally prime": "Tally Prime", "sap fico": "SAP FICO",
            "kpi tracking": "KPI Tracking",
        }
        if skill in custom_formats:
            return custom_formats[skill]
        return skill.title() if len(skill) > 3 else skill.upper()

    def _determine_rank(self, skill: str, frequency: int, text_lower: str) -> str:
        """Dynamic ranking based on context depth and frequency."""
        senior_keywords = ["lead", "architect", "senior", "designed", "spearheaded", "production", "scaled", "years", "head", "specialist"]
        has_depth = any(re.search(r'\b' + kw + r'\b', text_lower) for kw in senior_keywords)

        if frequency >= 3 and has_depth:
            return "Expert"
        elif frequency >= 2 or has_depth:
            return "Advanced"
        elif frequency == 1:
            return "Intermediate"
        else:
            return "Beginner"


skills_engine = SkillsEngine()
