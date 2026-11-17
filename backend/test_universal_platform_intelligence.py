"""
HIREVIX UNIVERSAL CAREER INTELLIGENCE PLATFORM TEST SUITE
Validates zero-engineering bias, adaptive multi-domain taxonomy,
evidence grounding, and accurate domain separation across:
- Profile A: Computer Science Student
- Profile B: B.Com / Finance Student (Verified: ZERO Python / developer recommendations)
- Profile C: Nursing Student (Verified: ZERO GitHub / coding recommendations)
- Profile D: Law Graduate (LLB)
- Profile E: Career Switcher (Mechanical -> Data Analyst)
- Profile F: General / Undecided Profile Fallback
"""

import sys
import unittest
from typing import Dict, Any

from app.services.analyzer.ats_engine import ats_engine
from app.services.ai.candidate_intelligence_engine import CandidateIntelligenceEngine
from app.services.ai.career_path_engine import CareerPathGenerationEngine
from app.services.question_intelligence import question_engine


class TestUniversalCareerIntelligence(unittest.TestCase):

    def setUp(self):
        self.candidate_engine = CandidateIntelligenceEngine()
        self.career_path_engine = CareerPathGenerationEngine()
        self.question_engine = question_engine
        self.ats_engine = ats_engine

    def test_profile_a_computer_science_student(self):
        """Profile A: Computer Science student should get tech streams, roles, and questions."""
        resume_text = """
        Arjun Patel
        Email: arjun.patel@cs.edu | Phone: +91 9876543210 | Location: Bengaluru, India
        LinkedIn: linkedin.com/in/arjunpatel | GitHub: github.com/arjunpatel

        EDUCATION:
        Bachelor of Technology in Computer Science and Engineering
        National Institute of Technology, 2024 | CGPA: 8.8 / 10.0

        SKILLS:
        Python, C++, Java, React, Node.js, PostgreSQL, Docker, AWS, Git, REST APIs, Data Structures

        EXPERIENCE:
        Software Engineering Intern | TechCorp Solutions (Jan 2024 - Jun 2024)
        - Developed asynchronous REST API endpoints using FastAPI and PostgreSQL, serving 120,000+ daily requests.
        - Optimized database queries, reducing p99 API response latency by 35%.

        PROJECTS:
        Distributed Key-Value Store:
        - Implemented Raft consensus protocol in Go, supporting leader election and log replication across 5 nodes.
        """
        parsed = {
            "text": resume_text,
            "contact": {"name": "Arjun Patel", "email": "arjun.patel@cs.edu", "phone": "+91 9876543210", "location": "Bengaluru", "github": "github.com/arjunpatel"},
            "sections": {
                "education": "Bachelor of Technology in Computer Science NIT 2024",
                "skills": "Python, C++, Java, React, Node.js, PostgreSQL, Docker, AWS",
                "experience": "Software Engineering Intern at TechCorp Solutions serving 120,000+ daily requests",
                "projects": "Distributed Key-Value Store with Raft consensus protocol across 5 nodes"
            },
            "extracted_skills": {"all": ["Python", "C++", "Java", "React", "PostgreSQL", "Docker", "AWS"]},
            "metadata": {"page_count": 1, "font_consistency": True}
        }

        # 1. ATS Engine domain detection
        domain = self.ats_engine._detect_domain_context(resume_text, parsed["sections"])
        self.assertEqual(domain, "technology")

        # 2. Candidate Intelligence stream
        top_stream, primary, secondary, signals = self.candidate_engine.classify_stream_and_domain(
            education_text=parsed["sections"]["education"],
            skills=parsed["extracted_skills"]["all"],
            experience_text=parsed["sections"]["experience"],
            projects_text=parsed["sections"]["projects"],
        )
        self.assertEqual(top_stream, "technology")

        # 3. Career Paths
        candidate_intel = {
            "education": {"degree": "B.Tech", "field": "Computer Science"},
            "domain": {"stream": top_stream, "primaryDomain": primary},
            "skills": {"technical": parsed["extracted_skills"]["all"], "domain": []},
            "experience": {"years": 0.5},
            "projects": ["Distributed Key-Value Store"]
        }
        paths = self.career_path_engine.generate_career_paths(candidate_intel)
        self.assertTrue(len(paths) >= 1)
        # Verify tech paths
        path_titles = [p["title"] for p in paths]
        self.assertTrue(any("Software" in t or "Engineer" in t or "Architect" in t for t in path_titles))

    def test_profile_b_bcom_finance_student(self):
        """
        Profile B: B.Com student must NOT receive Python, developer, or coding recommendations.
        Must receive Accounting, Finance, Audit, and Tax career paths.
        """
        resume_text = """
        Pooja Sundaram
        Email: pooja.sundaram@commerce.org | Phone: +91 9123456780 | Location: Mumbai, India
        LinkedIn: linkedin.com/in/poojasundaram

        EDUCATION:
        Bachelor of Commerce (B.Com) - Accounting & Finance
        University of Mumbai, 2024 | Percentage: 82%

        SKILLS:
        Financial Accounting, TallyPrime, GST Filing, Direct Taxation, Statutory Auditing,
        Balance Sheet Reconciliation, Financial Statement Analysis, Advance Excel, Cost Accounting

        EXPERIENCE:
        Audit & Tax Intern | Mehta & Associates Chartered Accountants (Jan 2024 - May 2024)
        - Reconciled 450+ vendor ledger accounts against bank statements, identifying ₹14.5L in billing discrepancies.
        - Prepared draft GST returns (GSTR-1, GSTR-3B) and computed corporate tax liabilities for 28 SME clients.

        PRACTICAL PROJECTS & ARTICLES:
        Corporate Working Capital Analysis:
        - Analyzed cash conversion cycle and liquidity ratios for 5 listed retail firms over a 3-year period.
        """
        parsed = {
            "text": resume_text,
            "contact": {"name": "Pooja Sundaram", "email": "pooja.sundaram@commerce.org", "phone": "+91 9123456780", "location": "Mumbai", "linkedin": "linkedin.com/in/poojasundaram"},
            "sections": {
                "education": "Bachelor of Commerce B.Com Accounting & Finance University of Mumbai 2024",
                "skills": "Financial Accounting, TallyPrime, GST Filing, Direct Taxation, Statutory Auditing, Balance Sheet Reconciliation, Financial Statement Analysis, Advance Excel",
                "experience": "Audit & Tax Intern at Mehta & Associates Chartered Accountants reconciled 450+ vendor ledger accounts",
                "projects": "Corporate Working Capital Analysis for 5 listed retail firms"
            },
            "extracted_skills": {"all": ["Financial Accounting", "TallyPrime", "GST", "Taxation", "Auditing", "Balance Sheet Reconciliation", "Financial Statement Analysis", "Excel"]},
            "metadata": {"page_count": 1, "font_consistency": True}
        }

        # 1. ATS Engine domain detection
        domain = self.ats_engine._detect_domain_context(resume_text, parsed["sections"])
        self.assertEqual(domain, "commerce")

        # 2. Candidate Intelligence stream
        top_stream, primary, secondary, signals = self.candidate_engine.classify_stream_and_domain(
            education_text=parsed["sections"]["education"],
            skills=parsed["extracted_skills"]["all"],
            experience_text=parsed["sections"]["experience"],
            projects_text=parsed["sections"]["projects"],
        )
        self.assertEqual(top_stream, "commerce")

        # 3. Verify ZERO coding/Python in signals
        for sig in signals:
            self.assertNotIn("Python", sig)
            self.assertNotIn("Software", sig)

        # 4. Career Paths
        candidate_intel = {
            "education": {"degree": "B.Com", "field": "Accounting & Finance"},
            "domain": {"stream": top_stream, "primaryDomain": primary},
            "skills": {"technical": ["TallyPrime", "Excel"], "domain": ["Accounting", "Auditing", "GST", "Taxation"]},
            "experience": {"years": 0.5},
            "projects": ["Corporate Working Capital Analysis"]
        }
        paths = self.career_path_engine.generate_career_paths(candidate_intel)
        self.assertTrue(len(paths) >= 1)
        path_titles = [p["title"] for p in paths]
        self.assertTrue(any("Accountant" in t or "Financial" in t or "Audit" in t for t in path_titles))

        # CRITICAL VERIFICATION: No tech keywords recommended
        for p in paths:
            self.assertNotIn("Software Engineer", p["title"])
            self.assertNotIn("Full Stack", p["title"])
            for req in p["skillsToDevelop"]:
                self.assertNotIn("Python", req["name"])
                self.assertNotIn("Java", req["name"])
                self.assertNotIn("GitHub", req["name"])

        # 5. Interview Blueprint
        blueprint = self.question_engine.generate_interview_blueprint(resume_text=resume_text)
        self.assertIn(blueprint["candidate_role"], ["Financial Analyst", "Accountant / Accounts Executive", "Audit Associate", "Statutory Audit Associate"])
        self.assertIn(blueprint["target_company"], ["Deloitte", "KPMG", "PwC", "EY", "Goldman Sachs", "HDFC Bank"])

    def test_profile_c_nursing_healthcare_student(self):
        """
        Profile C: Nursing student must NOT receive Python, GitHub, or developer recommendations.
        Must receive Healthcare/Nursing paths, patient care skills, and clinical interview questions.
        """
        resume_text = """
        Sister Anitha Varghese
        Email: anitha.varghese@health.org | Phone: +91 9447123456 | Location: Kochi, Kerala, India
        LinkedIn: linkedin.com/in/anithavarghese-rn

        EDUCATION:
        Bachelor of Science in Nursing (B.Sc Nursing)
        Government College of Nursing, 2024 | First Class with Distinction

        CLINICAL SKILLS:
        Patient Care & Assessment, Vital Signs Monitoring, Medication Administration (5 Rights),
        IV Cannulation & Infusion Pumps, BLS / ACLS Certified, Wound Dressing, Infection Control,
        Electronic Health Records (EHR), Triage Protocol, ICU Patient Care

        CLINICAL ROTATIONS & INTERNSHIP:
        Staff Nurse Intern | Medical College Hospital (Jan 2024 - Jun 2024)
        - Managed comprehensive bed-side nursing care for 60+ critical patients in ICU and surgical wards.
        - Monitored vital signs, administered IV medications, and assisted attending surgeons with sterile catheterization.
        - Maintained zero medication delivery errors across 450+ patient shifts.

        CERTIFICATIONS:
        Basic Life Support (BLS) - American Heart Association
        Advanced Cardiovascular Life Support (ACLS)
        """
        parsed = {
            "text": resume_text,
            "contact": {"name": "Anitha Varghese", "email": "anitha.varghese@health.org", "phone": "+91 9447123456", "location": "Kochi", "linkedin": "linkedin.com/in/anithavarghese-rn"},
            "sections": {
                "education": "Bachelor of Science in Nursing B.Sc Nursing Government College of Nursing 2024",
                "skills": "Patient Care, Vital Signs, Medication Administration, IV Cannulation, BLS ACLS, Infection Control, EHR, ICU",
                "experience": "Staff Nurse Intern at Medical College Hospital managed bed-side nursing care for 60+ critical patients",
                "certifications": "Basic Life Support BLS Advanced Cardiovascular Life Support ACLS"
            },
            "extracted_skills": {"all": ["Patient Care", "Vital Signs", "Medication Administration", "IV Cannulation", "BLS", "ACLS", "Infection Control", "EHR"]},
            "metadata": {"page_count": 1, "font_consistency": True}
        }

        # 1. ATS Engine domain detection
        domain = self.ats_engine._detect_domain_context(resume_text, parsed["sections"])
        self.assertEqual(domain, "healthcare")

        # 2. Candidate Intelligence stream
        top_stream, primary, secondary, signals = self.candidate_engine.classify_stream_and_domain(
            education_text=parsed["sections"]["education"],
            skills=parsed["extracted_skills"]["all"],
            experience_text=parsed["sections"]["experience"],
            projects_text="",
        )
        self.assertEqual(top_stream, "healthcare")

        # 3. Career Paths
        candidate_intel = {
            "education": {"degree": "B.Sc Nursing", "field": "Nursing & Healthcare"},
            "domain": {"stream": top_stream, "primaryDomain": primary},
            "skills": {"technical": ["Patient Care", "Vital Signs", "IV Cannulation"], "domain": ["Infection Control", "BLS", "EHR"]},
            "experience": {"years": 0.5},
            "projects": ["ICU Clinical Rotations"]
        }
        paths = self.career_path_engine.generate_career_paths(candidate_intel)
        self.assertTrue(len(paths) >= 1)
        path_titles = [p["title"] for p in paths]
        self.assertTrue(any("Nurse" in t or "Clinical" in t or "Healthcare" in t for t in path_titles))

        # CRITICAL VERIFICATION: No Python or software engineer paths
        for p in paths:
            self.assertNotIn("Software", p["title"])
            self.assertNotIn("Developer", p["title"])
            for req in p["skillsToDevelop"]:
                self.assertNotIn("Python", req["name"])
                self.assertNotIn("GitHub", req["name"])

        # 4. Interview Blueprint
        blueprint = self.question_engine.generate_interview_blueprint(resume_text=resume_text)
        self.assertIn(blueprint["candidate_role"], ["Staff Nurse", "Staff Nurse / Clinical Nurse", "Critical Care / ICU Nurse"])
        self.assertIn(blueprint["target_company"], ["Apollo Hospitals", "Fortis Healthcare", "Pfizer"])
        self.assertEqual(blueprint["interview_type"], "Clinical Interview")

    def test_profile_d_law_graduate(self):
        """Profile D: Law graduate should be classified as Law and get legal associate paths."""
        resume_text = """
        Kavya Nambiar
        Email: kavya.nambiar@law.org | Phone: +91 9988776655 | Location: New Delhi, India
        LinkedIn: linkedin.com/in/kavyanambiar-law

        EDUCATION:
        BA LL.B (Hons.) - 5 Year Integrated Law
        National Law University, 2024 | CGPA: 7.6 / 10.0

        LEGAL SKILLS:
        Contract Drafting, Legal Research, Due Diligence, Corporate Law, Statutory Interpretation,
        Moot Court Pleadings, Litigation Support, IPR Filing, Arbitration, Companies Act Compliance

        LEGAL INTERNSHIPS:
        Legal Intern | Trilegal Corporate Law Firm (Nov 2023 - Feb 2024)
        - Drafted non-disclosure agreements (NDAs) and vetted master services agreements for 15+ corporate clients.
        - Conducted statutory due diligence on regulatory approvals for a $12M cross-border joint venture.
        """
        parsed = {
            "text": resume_text,
            "contact": {"name": "Kavya Nambiar", "email": "kavya.nambiar@law.org", "phone": "+91 9988776655", "location": "New Delhi", "linkedin": "linkedin.com/in/kavyanambiar-law"},
            "sections": {
                "education": "BA LL.B Hons 5 Year Integrated Law National Law University 2024",
                "skills": "Contract Drafting, Legal Research, Due Diligence, Corporate Law, Statutory Interpretation, Moot Court",
                "experience": "Legal Intern at Trilegal Corporate Law Firm drafted NDAs and conducted statutory due diligence"
            },
            "extracted_skills": {"all": ["Contract Drafting", "Legal Research", "Due Diligence", "Corporate Law", "Arbitration"]},
            "metadata": {"page_count": 1, "font_consistency": True}
        }

        # 1. ATS Engine domain detection
        domain = self.ats_engine._detect_domain_context(resume_text, parsed["sections"])
        self.assertEqual(domain, "law")

        # 2. Candidate Intelligence stream
        top_stream, primary, secondary, signals = self.candidate_engine.classify_stream_and_domain(
            education_text=parsed["sections"]["education"],
            skills=parsed["extracted_skills"]["all"],
            experience_text=parsed["sections"]["experience"],
            projects_text="",
        )
        self.assertEqual(top_stream, "law")

        # 3. Interview Blueprint
        blueprint = self.question_engine.generate_interview_blueprint(resume_text=resume_text)
        self.assertIn(blueprint["candidate_role"], ["Legal Associate", "Corporate Counsel", "Compliance Analyst"])
        self.assertIn(blueprint["target_company"], ["Shardul Amarchand Mangaldas", "AZB & Partners"])

    def test_profile_e_career_switcher_mechanical_to_data(self):
        """
        Profile E: Career Switcher from Mechanical to Data Analyst.
        Should detect engineering/analytical background, bridge transferable skills,
        and not reject them simply for having a Mechanical degree.
        """
        resume_text = """
        Vikas Sharma
        Email: vikas.sharma@alumni.org | Phone: +91 9811223344 | Location: Pune, India
        LinkedIn: linkedin.com/in/vikassharma-data

        EDUCATION:
        Bachelor of Engineering in Mechanical Engineering
        Pune University, 2022 | First Class

        TECHNICAL & ANALYTICAL SKILLS:
        Python, SQL, Tableau, Power BI, Advanced Excel, Statistics, Mathematical Modeling,
        Data Analysis, SolidWorks, AutoCAD, Thermodynamics, Finite Element Analysis

        EXPERIENCE:
        Junior Mechanical Design Engineer | AutoTech Components (2022 - 2024)
        - Analyzed component wear data using Python and Excel, predicting equipment maintenance needs and reducing downtime by 18%.
        - Designed automated Tableau dashboards tracking factory defect rates across 24 assembly lines.

        PROJECTS:
        Predictive Quality Analytics:
        - Built a regression model in Python predicting component failure based on sensor temperature and vibration telemetry.
        """
        parsed = {
            "text": resume_text,
            "contact": {"name": "Vikas Sharma", "email": "vikas.sharma@alumni.org", "phone": "+91 9811223344", "location": "Pune", "linkedin": "linkedin.com/in/vikassharma-data"},
            "sections": {
                "education": "Bachelor of Engineering in Mechanical Engineering Pune University 2022",
                "skills": "Python, SQL, Tableau, Power BI, Statistics, Data Analysis, SolidWorks, AutoCAD",
                "experience": "Junior Mechanical Design Engineer at AutoTech Components analyzed component wear data using Python and Excel",
                "projects": "Predictive Quality Analytics regression model in Python"
            },
            "extracted_skills": {"all": ["Python", "SQL", "Tableau", "Power BI", "Data Analysis", "SolidWorks"]},
            "metadata": {"page_count": 1, "font_consistency": True}
        }

        # Multi-domain signal verification: both engineering and data analytics detected
        top_stream, primary, secondary, signals = self.candidate_engine.classify_stream_and_domain(
            education_text=parsed["sections"]["education"],
            skills=parsed["extracted_skills"]["all"],
            experience_text=parsed["sections"]["experience"],
            projects_text=parsed["sections"]["projects"],
        )
        # Should recognize transferable analytical signals
        self.assertTrue(any("Analytical" in s or "Rigor" in s for s in signals))
        self.assertTrue(len(secondary) >= 1 or top_stream in ["engineering_core", "technology"])

    def test_profile_f_general_undecided_fallback(self):
        """
        Profile F: General resume with no specific degree keywords.
        Must fall back to 'general_professional', NEVER forcing 'technology' or 'Software Engineer'.
        """
        resume_text = """
        Taylor Reed
        Email: taylor.reed@domain.com | Phone: +1 555-0192 | Location: Chicago, IL
        LinkedIn: linkedin.com/in/taylorreed

        EDUCATION:
        Bachelor of Arts - General Studies
        State University, 2023

        CORE COMPETENCIES:
        Project Coordination, Process Improvement, Stakeholder Communication, Executive Reporting,
        Documentation, Team Leadership, Event Management, Scheduling

        EXPERIENCE:
        Operations Coordinator | Apex Services (2023 - Present)
        - Coordinated cross-departmental scheduling and milestone tracking for 18 active initiatives.
        - Streamlined internal documentation workflows, saving approximately 8 hours weekly across administrative teams.
        """
        parsed = {
            "text": resume_text,
            "contact": {"name": "Taylor Reed", "email": "taylor.reed@domain.com", "phone": "+1 555-0192", "location": "Chicago", "linkedin": "linkedin.com/in/taylorreed"},
            "sections": {
                "education": "Bachelor of Arts General Studies State University 2023",
                "skills": "Project Coordination, Process Improvement, Stakeholder Communication, Executive Reporting",
                "experience": "Operations Coordinator at Apex Services coordinated milestone tracking"
            },
            "extracted_skills": {"all": ["Project Coordination", "Process Improvement", "Stakeholder Communication", "Executive Reporting"]},
            "metadata": {"page_count": 1, "font_consistency": True}
        }

        # 1. ATS Engine domain context fallback
        domain = self.ats_engine._detect_domain_context(resume_text, parsed["sections"])
        self.assertEqual(domain, "general_professional")

        # 2. Candidate Intelligence stream fallback
        top_stream, primary, secondary, signals = self.candidate_engine.classify_stream_and_domain(
            education_text=parsed["sections"]["education"],
            skills=parsed["extracted_skills"]["all"],
            experience_text=parsed["sections"]["experience"],
            projects_text="",
        )
        self.assertEqual(top_stream, "general_professional")

        # 3. Career Paths: should provide operational paths, not software developer
        candidate_intel = {
            "education": {"degree": "Bachelor of Arts", "field": "General Studies"},
            "domain": {"stream": top_stream, "primaryDomain": primary},
            "skills": {"technical": [], "domain": ["Project Coordination", "Process Improvement", "Stakeholder Communication"]},
            "experience": {"years": 1.0},
            "projects": []
        }
        paths = self.career_path_engine.generate_career_paths(candidate_intel)
        self.assertTrue(len(paths) >= 1)
        path_titles = [p["title"] for p in paths]
        self.assertTrue(any("Operations" in t or "Project" in t for t in path_titles))
        for p in paths:
            self.assertNotIn("Software Engineer", p["title"])


if __name__ == "__main__":
    unittest.main()
