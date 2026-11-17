"""
Universal AI Career Engine V6.0.
Predicts career level, trajectory, industry fit, growth potential, promotion readiness,
and dynamic salary ranges for EVERY educational background (Agriculture, Healthcare & Nursing,
Law, Commerce, Core Engineering, Technology, Design, Education, Science, etc.).
Generates learning roadmaps and career readiness scores from resume evidence.
"""

import re
from typing import Dict, List, Any, Optional


# Universal role-specific learning roadmaps (covering ALL domains)
ROLE_ROADMAP_TOPICS = {
    # ── Agriculture & Allied Sciences ───────────────────────
    "Agronomist": {
        "immediate": ("Design Controlled Soil Fertility & Balanced Nutrient Regimens", "Maximizes crop yield and minimizes fertilizer run-off"),
        "shortTerm": ("Integrate Multispectral NDVI Satellite & Drone Crop Scouting", "Enables precision pest and moisture stress identification"),
        "mediumTerm": ("Master Integrated Pest Management (IPM) & Biological Controls", "Essential for export quality compliance and organic certification"),
        "longTerm": ("Direct Large-Scale Precision Farm Operations & Climate Adaptation", "Unlocks Chief Agronomist and Agri-Tech Leadership tiers"),
    },
    "Agricultural Field Officer": {
        "immediate": ("Master Farm Loan Appraisal & Kisan Credit Card (KCC) Documentation", "Core requirement for rural banking and credit officer roles"),
        "shortTerm": ("Learn Crop Yield Loss Assessment & PMFBY Insurance Settlement Protocols", "Ensures compliance with statutory farm insurance frameworks"),
        "mediumTerm": ("Build Agri-Supply Chain Financing & Warehouse Receipt Models", "Enables portfolio expansion into agri-business and farmer producer orgs (FPOs)"),
        "longTerm": ("Lead Regional Rural Banking & Agri-Fintech Operations", "Unlocks Zonal Head and Chief Agri-Credit Officer roles"),
    },
    "Precision Agriculture Analyst": {
        "immediate": ("Process Drone & Sentinel-2 Satellite Multispectral Imagery in QGIS", "Extracts vegetation indices (NDVI/NDRE) for crop monitoring"),
        "shortTerm": ("Deploy IoT Soil Moisture & Weather Station Telemetry Dashboards", "Provides actionable irrigation scheduling to farm managers"),
        "mediumTerm": ("Build Predictive Crop Yield Models with Python and Spatial Analysis", "Transitions descriptive mapping into predictive agri-analytics"),
        "longTerm": ("Architect Enterprise Farm Management Information Systems (FMIS)", "Unlocks Lead Agri-Tech Systems Architect opportunities"),
    },

    # ── Healthcare & Nursing ────────────────────────────────
    "Staff Nurse / Clinical Nurse": {
        "immediate": ("Master Advanced Cardiac Life Support (ACLS) & BLS Emergency Protocols", "Mandatory standard for ICU and emergency care units"),
        "shortTerm": ("Implement NABH Patient Safety & Infection Control Audit Checklists", "Direct requirement for hospital accreditation compliance"),
        "mediumTerm": ("Specialize in Critical Care, Dialysis, or Oncology Nursing", "Significantly increases clinical value and remuneration"),
        "longTerm": ("Lead Hospital Nursing Administration & Clinical Quality Governance", "Unlocks Nursing Superintendent and Director of Nursing roles"),
    },
    "Clinical Research Coordinator": {
        "immediate": ("Master ICH-GCP Guidelines & Informed Consent Documentation", "Mandatory ethical baseline for all clinical trials"),
        "shortTerm": ("Learn Electronic Data Capture (EDC / Medidata Rave) Systems", "Core operational tool for clinical trial data entry"),
        "mediumTerm": ("Coordinate Multi-Site Trial Initiation & Investigator Site Audits", "Prepares candidate for Clinical Research Associate (CRA) roles"),
        "longTerm": ("Direct Global Clinical Operations & Regulatory Submission Portfolios", "Unlocks Clinical Project Director compensation tiers"),
    },
    "Physiotherapist": {
        "immediate": ("Design Evidence-Based Musculoskeletal & Post-Op Rehabilitation Protocols", "Improves patient recovery metrics and functional independence"),
        "shortTerm": ("Master Advanced Manual Therapy & Ergonomic Functional Assessment", "Differentiates clinical practitioners from general therapists"),
        "mediumTerm": ("Integrate Neuro-Rehabilitation & Sports Injury Biomechanics", "Opens high-value private practice and athletic team opportunities"),
        "longTerm": ("Direct Multi-Disciplinary Rehabilitation Center Operations", "Unlocks Clinical Director and Chief Physiotherapist roles"),
    },

    # ── Law & Legal Affairs ─────────────────────────────────
    "Legal Associate": {
        "immediate": ("Draft Commercial Agreements (MSAs, NDAs, DPAs) with Robust Indemnity Clauses", "Core transactional requirement for corporate law firms"),
        "shortTerm": ("Conduct Structured Corporate Due Diligence & M&A Risk Audits", "Essential skill for transactional corporate advisory"),
        "mediumTerm": ("Master Data Privacy (GDPR/DPDP) & Regulatory Compliance Frameworks", "High-growth specialization across tech and corporate sectors"),
        "longTerm": ("Lead Complex Cross-Border Transactions & General Counsel Advisory", "Unlocks Partner-track and In-House General Counsel positions"),
    },
    "Compliance Analyst": {
        "immediate": ("Master Statutory Compliance Checklists (SEBI/RBI/Companies Act)", "Prevents enterprise regulatory infractions and penalties"),
        "shortTerm": ("Implement Automated KYC/AML Transaction Monitoring Workflows", "Core requirement for financial services and fintech compliance"),
        "mediumTerm": ("Conduct Enterprise-Wide Risk Assessments & Policy Gap Audits", "Enables proactive regulatory risk management"),
        "longTerm": ("Direct Enterprise Governance, Risk & Compliance (GRC) Strategy", "Unlocks Chief Compliance Officer (CCO) positions"),
    },

    # ── Core Engineering & Manufacturing ────────────────────
    "Mechanical Design Engineer": {
        "immediate": ("Master GD&T (Geometric Dimensioning & Tolerancing) Standards in CAD", "Ensures manufacturing feasibility and tolerance stack-up compliance"),
        "shortTerm": ("Perform FEA Structural & Thermal Simulations in ANSYS/SolidWorks", "Validates component durability prior to physical prototyping"),
        "mediumTerm": ("Implement Design for Manufacturing & Assembly (DFMA) Principles", "Reduces production costs and cycle times for production lines"),
        "longTerm": ("Lead New Product Development (NPD) & Automotive/Aerospace R&D", "Unlocks Principal Mechanical Architect and Engineering Director roles"),
    },
    "Civil Site Engineer": {
        "immediate": ("Master BBS (Bar Bending Schedule) & Concrete Quality Testing Protocols", "Ensures structural safety and raw material reconciliation"),
        "shortTerm": ("Implement BIM (Building Information Modeling) in Revit & AutoCAD", "Standard digital construction collaboration tool"),
        "mediumTerm": ("Master Project Scheduling & Budgeting with Primavera P6 / MS Project", "Enables seamless multi-contractor site execution"),
        "longTerm": ("Direct Large-Scale Infrastructure Projects & EPC Contracts", "Unlocks Project Director and Chief Construction Engineer tiers"),
    },

    # ── Technology ──────────────────────────────────────────
    "Data Analyst": {
        "immediate": ("Master Advanced SQL Window Functions & CTEs", "Enables complex multi-table cohort analysis"),
        "shortTerm": ("Build Interactive Tableau or Power BI Dashboard Portfolio", "Provides visual proof of business intelligence skills"),
        "mediumTerm": ("Learn Python (Pandas/Seaborn) for Statistical Modeling", "Transitions candidate from descriptive to predictive analytics"),
        "longTerm": ("Implement Cloud Data Warehouse Pipelines with Snowflake/dbt", "Unlocks Senior Analytics Engineer compensation tiers"),
    },
    "Data Scientist": {
        "immediate": ("Quantify Machine Learning Model Accuracy & Business ROI", "Demonstrates tangible value to hiring managers"),
        "shortTerm": ("Deploy ML Models via FastAPI and Docker Microservices", "Bridges the gap between research models and production systems"),
        "mediumTerm": ("Implement End-to-End MLOps Pipeline with MLflow or Kubeflow", "Crucial requirement for Senior Data Science positions"),
        "longTerm": ("Experiment with LLM Fine-Tuning and RAG Architectures", "Capitalizes on modern Generative AI industry demand"),
    },
    "Frontend Developer": {
        "immediate": ("Convert State Management to Modern React / Zustand Patterns", "Improves maintainability and client-side performance"),
        "shortTerm": ("Implement Next.js App Router and Server Components", "High-priority standard for modern web development"),
        "mediumTerm": ("Master Automated Component Testing with Jest & Playwright", "Differentiates senior candidates from junior code-producers"),
        "longTerm": ("Learn WebGL / Three.js or Micro-Frontend Architecture", "Unlocks Lead Frontend and Creative Developer roles"),
    },
    "Backend Developer": {
        "immediate": ("Incorporate Redis Caching Layer for Hot API Endpoints", "Demonstrates latency awareness and high-scale architecture"),
        "shortTerm": ("Containerize Services with Docker & Compose Multi-Container Stacks", "Standard baseline for modern backend engineering"),
        "mediumTerm": ("Implement Asynchronous Message Queues (Kafka or RabbitMQ)", "Required for distributed microservice architectures"),
        "longTerm": ("Design Event-Driven Distributed Systems with gRPC & Kubernetes", "Unlocks Staff / Principal Engineer grade"),
    },
    "Software Engineer": {
        "immediate": ("Add quantifiable metrics to top resume bullet points", "Increases recruiter scan score and interview callback rate"),
        "shortTerm": ("Build and deploy a full-stack project with live demo URL", "Provides tangible proof of engineering capability"),
        "mediumTerm": ("Obtain relevant cloud certification (AWS/GCP/Azure)", "Validates infrastructure competence for senior roles"),
        "longTerm": ("Contribute to open-source projects and write technical blog posts", "Establishes industry authority and technical leadership"),
    },
    "AI Engineer": {
        "immediate": ("Implement Retrieval-Augmented Generation (RAG) with Vector DBs", "Direct requirement for enterprise AI application roles"),
        "shortTerm": ("Master Prompt Evaluation & Guardrails using LangChain/LlamaIndex", "Ensures enterprise-grade accuracy and safety in production"),
        "mediumTerm": ("Fine-Tune Open Source LLMs (Llama 3 / Mistral) with LoRA/PEFT", "High-value differentiator for senior AI positions"),
        "longTerm": ("Build Multi-Agent Autonomous Systems with LangGraph", "Cutting-edge specialization command in modern tech companies"),
    },
    "Cloud Engineer": {
        "immediate": ("Author Infrastructure-as-Code (IaC) using Terraform Modules", "Standard industry practice for reproducible cloud deployments"),
        "shortTerm": ("Implement CI/CD Automation with GitHub Actions and Docker", "Streamlines deployment pipelines for zero-downtime releases"),
        "mediumTerm": ("Earn AWS Certified Solutions Architect or GCP Cloud Architect", "Validates cross-cloud enterprise architecture competence"),
        "longTerm": ("Design Multi-Region Kubernetes Architectures with Istio Service Mesh", "Unlocks Lead Cloud Architect opportunities"),
    },

    # ── Finance & Accounting ──────────────────────────────
    "Financial Analyst": {
        "immediate": ("Master Advanced Excel Financial Functions (XNPV, XIRR, Scenario Analysis)", "Core requirement for all financial analyst positions"),
        "shortTerm": ("Build Financial Models (DCF, Comparable Company Analysis) Portfolio", "Demonstrates valuation expertise to hiring managers"),
        "mediumTerm": ("Learn Power BI/Tableau for Financial Dashboards and Reporting", "Transitions from spreadsheets to enterprise business intelligence"),
        "longTerm": ("Pursue CFA Level 1 or Financial Modeling Certification", "Industry-recognized credential for career advancement"),
    },
    "Accounts Executive": {
        "immediate": ("Master Tally/QuickBooks for GST Filing and Reconciliation", "Direct requirement for accounts roles in India"),
        "shortTerm": ("Learn SAP FICO Module Basics for Enterprise Accounting", "Opens doors to large enterprise and MNC positions"),
        "mediumTerm": ("Build Excel Automation Skills with Macros and VBA", "Significantly increases productivity and role value"),
        "longTerm": ("Pursue CA/CMA Inter or ACCA for career advancement", "Professional certification unlocks senior finance roles"),
    },
    "Banking Operations": {
        "immediate": ("Master KYC/AML Compliance Documentation Standards", "Essential baseline for all banking operations roles"),
        "shortTerm": ("Learn Core Banking Software and Transaction Processing", "Builds practical industry-ready banking skills"),
        "mediumTerm": ("Develop Credit Analysis and Risk Assessment Skills", "Enables transition to credit analyst or risk management"),
        "longTerm": ("Pursue JAIIB/CAIIB or Banking Certifications", "Standard certifications for career growth in banking"),
    },

    # ── Business & Management ─────────────────────────────
    "Business Analyst": {
        "immediate": ("Master Requirements Gathering with User Stories and Use Cases", "Fundamental skill for all business analyst positions"),
        "shortTerm": ("Learn SQL and Power BI for Data-Driven Business Insights", "Enables evidence-based recommendation and reporting"),
        "mediumTerm": ("Build Business Process Modeling Skills (BPMN, UML Diagrams)", "Differentiates BA candidates for enterprise roles"),
        "longTerm": ("Pursue CBAP or PMI-PBA Certification", "Industry-recognized credential for senior business analyst positions"),
    },
    "HR Generalist": {
        "immediate": ("Master Recruitment Process: Sourcing, Screening, and Onboarding", "Core operational skill for all HR roles"),
        "shortTerm": ("Learn HRIS Platforms (SAP SuccessFactors, Workday, BambooHR)", "Enterprise HR tools proficiency"),
        "mediumTerm": ("Develop Compensation & Benefits Analysis Skills", "Transitions from operational HR to strategic HR"),
        "longTerm": ("Pursue SHRM-CP or PHR Certification", "Industry-recognized credential for HR leadership"),
    },

    # ── Design & Creative ─────────────────────────────────
    "UI/UX Designer": {
        "immediate": ("Build a UX Case Study Portfolio with Research & Wireframes", "Essential portfolio requirement for UX roles"),
        "shortTerm": ("Master Figma Advanced Features (Auto Layout, Components, Prototyping)", "Industry-standard design tool proficiency"),
        "mediumTerm": ("Learn User Research Methods (Usability Testing, A/B Testing)", "Critical differentiator for senior UX positions"),
        "longTerm": ("Study Design Systems and Accessibility (WCAG) Standards", "Unlocks Lead Designer and Design System Architect roles"),
    },
    "Graphic Designer": {
        "immediate": ("Build a Visual Design Portfolio with Branding and Marketing Projects", "Essential for all graphic design positions"),
        "shortTerm": ("Master Adobe Creative Suite (Photoshop, Illustrator, InDesign)", "Industry-standard tool proficiency"),
        "mediumTerm": ("Learn Motion Graphics with After Effects for Digital Content", "Expands creative capabilities and role opportunities"),
        "longTerm": ("Develop Brand Identity Design Expertise and Client Presentation Skills", "Unlocks Art Director and Creative Lead roles"),
    },

    # ── Science & Research ────────────────────────────────
    "Analytical Chemist": {
        "immediate": ("Master HPLC & UV-Vis Calibration Protocols", "Core technical requirement for analytical testing"),
        "shortTerm": ("Learn GLP/GMP Documentation and SOP Writing", "Essential compliance knowledge for pharmaceutical and testing laboratories"),
        "mediumTerm": ("Study Method Validation under ICH Guidelines", "Enables senior chemist and QA/QC analyst roles"),
        "longTerm": ("Lead Analytical R&D and Regulatory Quality Audits", "Unlocks Quality Control Manager and Principal Scientist positions"),
    },

    # ── Education ─────────────────────────────────────────
    "Educator / Teacher": {
        "immediate": ("Build a Teaching Portfolio with Lesson Plans and Student Outcomes", "Essential for teaching positions"),
        "shortTerm": ("Learn EdTech Tools (Google Classroom, Moodle, Canvas)", "Standard digital tools for modern educators"),
        "mediumTerm": ("Develop Differentiated Instruction and Assessment Strategies", "Differentiates experienced educators"),
        "longTerm": ("Pursue B.Ed/M.Ed or National-Level Teaching Certification", "Required credential for career advancement in education"),
    },
}

DEFAULT_ROADMAP_TOPICS = {
    "immediate": ("Quantify top resume bullet points with measurable impact metrics", "Increases recruiter scan engagement and interview callback rate"),
    "shortTerm": ("Build a professional portfolio or project showcase with live examples", "Provides tangible proof of skills and domain competence"),
    "mediumTerm": ("Obtain an industry-recognized certification in your target domain", "Validates specialized knowledge and accelerates career growth"),
    "longTerm": ("Develop thought leadership through writing, speaking, or community contributions", "Establishes industry authority and professional brand"),
}


class CareerEngine:
    """Universal career intelligence engine — works for ALL educational backgrounds."""

    def analyze(self, text: str, detected_skills: List[str], best_role: str, degree_family: str = None) -> Dict[str, Any]:
        text_lower = text.lower()

        # 1. Experience Years & Level Estimation (degree-agnostic)
        exp_years_found = re.findall(r'(\d+)\+?\s*(?:years|yrs)\s+(?:of\s+)?experience', text_lower)
        estimated_years = max([int(y) for y in exp_years_found]) if exp_years_found else 0

        # Universal title keyword check (not just engineering titles)
        if any(w in text_lower for w in ["vp", "vice president", "director", "head of", "chief", "cxo"]):
            level = "Director / Executive"
            years = max(estimated_years, 8)
        elif any(w in text_lower for w in ["lead", "staff", "principal", "manager", "architect", "head", "supervisor"]):
            level = "Lead / Manager"
            years = max(estimated_years, 5)
        elif any(w in text_lower for w in ["senior", "sr.", "sr "]):
            level = "Senior"
            years = max(estimated_years, 4)
        elif estimated_years >= 2 or any(w in text_lower for w in [
            "engineer", "developer", "analyst", "designer", "executive",
            "coordinator", "associate", "specialist", "consultant", "officer",
            "accountant", "writer", "editor", "researcher", "teacher", "nurse", "agronomist", "advocate"
        ]):
            level = "Mid-Level"
            years = max(estimated_years, 2)
        elif any(w in text_lower for w in [
            "intern", "trainee", "student", "fresher",
            "b.tech", "b.e", "bcs", "b.com", "b.sc", "b.a", "bba", "bca",
            "mba", "m.tech", "m.sc", "m.com", "m.a", "mca", "b.pharm", "b.sc nursing", "b.sc agriculture",
            "diploma", "graduate", "pursuing", "final year"
        ]):
            level = "Fresher / Entry-Level"
            years = max(estimated_years, 0)
        else:
            level = "Junior / Associate"
            years = max(estimated_years, 1)

        # 2. Dynamic Salary Calculation (domain-aware)
        salary_data = self._calculate_salary(level, best_role, detected_skills, degree_family)

        # 3. Promotion Readiness Score
        promotion_score = min(95.0, round(60.0 + (years * 4.0) + (len(detected_skills) * 0.8), 1))

        # 4. Dynamic Career Path Progression (universal, not just "Senior → Engineering Manager")
        career_paths = self._generate_career_progression(best_role, level, degree_family)

        # 5. Role-Specific Dynamic Learning Roadmap
        role_topics = ROLE_ROADMAP_TOPICS.get(best_role, DEFAULT_ROADMAP_TOPICS)

        learning_roadmap = {
            "immediate": [
                {"task": role_topics["immediate"][0], "reason": role_topics["immediate"][1], "priority": "High"},
                {"task": "Quantify top achievements with measurable impact metrics", "reason": "Increases professional credibility and interview readiness", "priority": "High"}
            ],
            "shortTerm": [
                {"task": role_topics["shortTerm"][0], "reason": role_topics["shortTerm"][1], "priority": "High"},
                {"task": f"Build a portfolio project demonstrating {best_role} competency", "reason": f"Provides tangible proof of {best_role} skills", "priority": "Medium"}
            ],
            "mediumTerm": [
                {"task": role_topics["mediumTerm"][0], "reason": role_topics["mediumTerm"][1], "priority": "Medium"},
                {"task": "Obtain an industry-recognized certification in your target domain", "reason": "Validates specialized competence for career advancement", "priority": "Medium"}
            ],
            "longTerm": [
                {"task": role_topics["longTerm"][0], "reason": role_topics["longTerm"][1], "priority": "Low"}
            ]
        }

        # Career Readiness — evidence-based assessment (universal)
        has_projects = any(w in text_lower for w in ["projects", "built", "developed", "designed", "created", "implemented", "conducted", "organized", "managed", "published", "clinical", "field trial", "moot"])
        has_portfolio = any(w in text_lower for w in ["github", "portfolio", "behance", "dribbble", "medium", "blog", "published", "researchgate"])
        has_linkedin = "linkedin" in text_lower
        has_quantified = len(re.findall(r'\b\d+\s*%|\$\d+|₹\d+|\d+\s*(?:lakh|crore|million|billion|patients?|acres?|samples?)', text)) >= 2
        has_certifications = any(w in text_lower for w in ["certified", "certification", "certificate", "credential", "license"])
        has_internship = any(w in text_lower for w in ["intern", "internship", "trainee", "rotation", "articleship"])

        readiness_score = 0
        readiness_signals = []
        if len(detected_skills) >= 8:
            readiness_score += 25
            readiness_signals.append(f"Strong skill diversity ({len(detected_skills)} skills)")
        elif len(detected_skills) >= 4:
            readiness_score += 15
            readiness_signals.append(f"Moderate skill coverage ({len(detected_skills)} skills)")

        if has_projects:
            readiness_score += 20
            readiness_signals.append("Project / practical field experience detected")
        if has_portfolio:
            readiness_score += 10
            readiness_signals.append("Professional portfolio or profile mentioned")
        if has_quantified:
            readiness_score += 15
            readiness_signals.append("Quantified achievements present")
        if years >= 2:
            readiness_score += 15
            readiness_signals.append(f"{years}+ years of experience")
        if has_certifications:
            readiness_score += 10
            readiness_signals.append("Professional certifications detected")
        if has_internship and years < 2:
            readiness_score += 8
            readiness_signals.append("Practical internship / clinical / field training detected")

        readiness_score = min(100, readiness_score)

        if readiness_score >= 80:
            career_readiness = "Advanced"
        elif readiness_score >= 65:
            career_readiness = "Competitive"
        elif readiness_score >= 50:
            career_readiness = "Entry-Level Ready"
        elif readiness_score >= 35:
            career_readiness = "Internship Ready"
        elif readiness_score >= 20:
            career_readiness = "Developing"
        else:
            career_readiness = "Early Beginner"

        role_match_pct = min(95, round(30 + (len(detected_skills) * 3.5) + (years * 5)))

        career_strengths = []
        career_risks = []
        if len(detected_skills) >= 5:
            career_strengths.append(f"Diverse skill set ({len(detected_skills)} skills)")
        if has_projects:
            career_strengths.append("Hands-on practical experience and domain competencies demonstrated")
        if has_portfolio:
            career_strengths.append("Professional portfolio or online presence available")
        if years >= 2:
            career_strengths.append(f"{years}+ years of professional experience")
        if has_certifications:
            career_strengths.append("Professional certifications enhance credibility")

        if not has_quantified:
            career_risks.append("Limited quantitative impact metrics in resume")
        if not has_portfolio:
            career_risks.append("No professional portfolio or online profile link")
        if not has_linkedin:
            career_risks.append("No LinkedIn profile for professional verification")
        if len(detected_skills) < 5:
            career_risks.append(f"Narrow skill set ({len(detected_skills)} skills detected)")

        return {
            "status": "SUCCESS",
            "careerProfile": {
                "careerStage": level,
                "careerReadiness": career_readiness,
                "readinessScore": readiness_score,
                "readinessSignals": readiness_signals,
                "industryReadiness": "High" if len(detected_skills) >= 10 else ("Moderate" if len(detected_skills) >= 5 else "Low"),
                "jobReadiness": "High" if readiness_score >= 65 else ("Moderate" if readiness_score >= 40 else "Low"),
                "interviewReadiness": "High" if readiness_score >= 65 else ("Moderate" if readiness_score >= 40 else "Developing"),
            },
            "career_level": level,
            "experience_years": years,
            "best_role": best_role,
            "promotion_readiness_score": promotion_score,
            "promotion_timeline": "6 - 12 Months" if promotion_score >= 75 else "12 - 18 Months",
            "topRoleRecommendations": [
                {"role": best_role, "matchPercentage": role_match_pct, "reason": f"Based on {len(detected_skills)} detected skills and {years} years experience", "priority": "High"},
            ],
            "jobMatchMatrix": [
                {
                    "roleName": best_role,
                    "suitabilityPercentage": role_match_pct,
                    "matchedSkills": detected_skills[:5],
                    "missingSkills": [],
                    "strengths": career_strengths[:3],
                    "note": f"Candidate profile analyzed for {best_role} role progression"
                }
            ],
            "portfolioReview": {
                "portfolio": "Included" if has_portfolio else "Not Found",
                "linkedin": "Included" if has_linkedin else "Not Found",
                "online_presence": "Included" if re.search(r'https?://\S+', text) else "Not Found",
            },
            "learningRoadmap": learning_roadmap,
            "careerStrengths": career_strengths or ["Resume submitted for analysis"],
            "careerRisks": career_risks or ["No critical risks identified"],
            "careerProgression": career_paths,
            "actionPlan": {
                "topPriority": ([
                    "Quantify achievements with measurable metrics (%, $, numbers, patients/acres/cases)"
                ] if not has_quantified else []) + ([
                    "Add a professional portfolio or profile link"
                ] if not has_portfolio else []),
                "quickWins": ([
                    "Add LinkedIn profile link to resume header"
                ] if not has_linkedin else []) + [
                    "Organize skills into clear domain-relevant categories"
                ],
                "highImpact": [f"Build and showcase a project or practical case demonstrating {best_role} skills"],
            },
            "salary_range": salary_data,
        }

    def _generate_career_progression(self, best_role: str, level: str, degree_family: str = None) -> List[str]:
        """Generate career path progression based on role and level — NOT hardcoded to engineering."""
        domain_leadership = {
            "Agriculture": ["Senior Agronomist / Agri-Officer", "Area Manager (Agri)", "Zonal Head / Chief Agronomist", "Director of Agriculture Operations"],
            "Healthcare": ["Senior Staff Nurse / Specialist", "Nursing Supervisor", "Head of Clinical Quality", "Director of Nursing / Medical Operations"],
            "Law": ["Senior Legal Associate", "Principal Associate", "Legal Counsel / Partner", "General Counsel / Chief Legal Officer"],
            "Technology": ["Tech Lead", "Engineering Manager", "VP Engineering", "CTO"],
            "Finance": ["Senior Financial Analyst", "Finance Manager", "VP Finance", "Chief Financial Officer (CFO)"],
            "Marketing": ["Marketing Manager", "Head of Marketing", "VP Marketing", "Chief Marketing Officer (CMO)"],
            "Design": ["Senior Designer", "Design Lead", "Head of Design", "Creative Director"],
            "Human Resources": ["HR Manager", "Head of HR", "VP People", "Chief Human Resources Officer (CHRO)"],
            "Operations": ["Operations Manager", "Head of Operations", "VP Operations", "Chief Operating Officer (COO)"],
            "Education": ["Senior Educator", "Curriculum Head", "Academic Coordinator", "Principal / Academic Director"],
            "Science": ["Senior Research Analyst", "QC/QA Laboratory Manager", "R&D Lead", "Chief Scientist"],
        }

        # Determine domain from role
        role_domain = "Technology"
        for domain, roles_list in {
            "Agriculture": ["Agronomist", "Agricultural Field Officer", "Precision Agriculture Analyst", "Crop Consultant"],
            "Healthcare": ["Staff Nurse / Clinical Nurse", "Clinical Research Coordinator", "Physiotherapist", "Quality Analyst (Pharma)"],
            "Law": ["Legal Associate", "Compliance Analyst", "Corporate Legal Executive"],
            "Finance": ["Financial Analyst", "Accounts Executive", "Audit Associate", "Banking Operations", "Accountant"],
            "Marketing": ["Digital Marketing Specialist", "Marketing Manager", "Content Strategist", "PR Specialist"],
            "Design": ["UI/UX Designer", "Graphic Designer", "Product Designer"],
            "Human Resources": ["HR Generalist", "Talent Acquisition Specialist"],
            "Operations": ["Operations Manager", "Supply Chain Analyst", "Project Manager"],
            "Education": ["Educator / Teacher", "Instructional Designer"],
            "Science": ["Analytical Chemist", "Research Analyst", "Laboratory Analyst"],
            "Business": ["Business Analyst", "Product Manager", "MIS Analyst"],
        }.items():
            if any(r.lower() in best_role.lower() for r in roles_list):
                role_domain = domain
                break

        leadership_path = domain_leadership.get(role_domain, domain_leadership["Technology"])

        return [
            f"Senior {best_role}",
            leadership_path[1] if len(leadership_path) > 1 else f"Lead {best_role}",
            leadership_path[2] if len(leadership_path) > 2 else f"Head of {role_domain}",
        ]

    def _calculate_salary(self, level: str, role: str, skills: List[str], degree_family: str = None) -> Dict[str, Any]:
        """Dynamic salary prediction based on role, level, domain, and premium skills."""
        premium_tech = any(s.lower() in ["ai", "ml", "python", "pytorch", "aws", "kubernetes"] for s in skills)
        premium_finance = any(s.lower() in ["investment banking", "financial modeling", "cfa", "equity research"] for s in skills)
        premium_agri = any(s.lower() in ["precision agriculture", "gis", "remote sensing", "agri-business"] for s in skills)
        premium_clinical = any(s.lower() in ["acls", "critical care", "clinical trials", "gcp"] for s in skills)

        premium_multiplier = 1.0
        if premium_tech:
            premium_multiplier = 1.25
        elif premium_finance:
            premium_multiplier = 1.20
        elif premium_clinical or premium_agri:
            premium_multiplier = 1.15

        if "Executive" in level or "Director" in level:
            in_min, in_max = int(40 * premium_multiplier), int(85 * premium_multiplier)
            us_min, us_max = int(170 * premium_multiplier), int(300 * premium_multiplier)
        elif "Lead" in level or "Manager" in level:
            in_min, in_max = int(24 * premium_multiplier), int(48 * premium_multiplier)
            us_min, us_max = int(130 * premium_multiplier), int(200 * premium_multiplier)
        elif "Senior" in level:
            in_min, in_max = int(14 * premium_multiplier), int(30 * premium_multiplier)
            us_min, us_max = int(100 * premium_multiplier), int(160 * premium_multiplier)
        elif "Mid-Level" in level:
            in_min, in_max = int(7 * premium_multiplier), int(18 * premium_multiplier)
            us_min, us_max = int(70 * premium_multiplier), int(120 * premium_multiplier)
        else:
            in_min, in_max = int(3 * premium_multiplier), int(8 * premium_multiplier)
            us_min, us_max = int(40 * premium_multiplier), int(70 * premium_multiplier)

        return {
            "india_lpa": f"₹{in_min} - ₹{in_max} LPA",
            "us_usd": f"${us_min}k - ${us_max}k / year",
            "note": "Salary estimates are approximate and depend on location, company, industry, and market conditions.",
        }


career_engine = CareerEngine()
