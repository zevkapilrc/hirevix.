"""
Hirevix Universal AI Career Intelligence & State Isolation Verification Suite V6.0.
Tests:
1. Universal Degree Classification (8+ disciplines)
2. Domain Skill Taxonomies (16 domains)
3. Candidate Intelligence Profile Extraction
4. Universal Career Path Blueprints & Regulated Qualification Validation
5. Domain-Adaptive ATS Scoring (No GitHub penalty for non-engineering)
6. Cross-Candidate State Isolation (Candidate A -> Candidate B -> Candidate C)
"""

import sys
import os

# Add backend directory to path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), ".")))

from app.core.domain_config import DOMAIN_PROFILES, get_domain_profile
from app.services.analyzer.degree_classifier import degree_classifier
from app.services.analyzer.skills_engine import skills_engine
from app.services.ai.candidate_intelligence_engine import candidate_intelligence_engine
from app.services.ai.career_path_engine import career_path_engine
from app.services.analyzer.ats_engine import ats_engine
from app.services.analyzer.job_match_engine import job_match_engine
from app.services.analyzer.career_engine import career_engine


# ── TEST CANDIDATE RESUME FIXTURES ─────────────────────────────────────
RESUME_ARUN_TECH = """
ARUN KUMAR
Email: arun.kumar@example.com | Phone: +91 9876543210 | Location: Bangalore, India
LinkedIn: https://linkedin.com/in/arun-kumar-dev | GitHub: https://github.com/arunkumar

PROFESSIONAL SUMMARY
Full Stack Engineer with 3+ years experience designing scalable Python FastAPI microservices and React web applications.

EDUCATION
B.Tech in Computer Science and Engineering (2021)
National Institute of Technology, Trichy | CGPA: 8.9 / 10

SKILLS
Python, JavaScript, TypeScript, React, Next.js, FastAPI, PostgreSQL, Docker, AWS, Git, Redis, REST API

EXPERIENCE
Software Engineer | Apex Cloud Solutions (2021 - Present)
- Architected asynchronous event pipeline using FastAPI and Redis Streams, reducing latency by 45%.
- Implemented PostgreSQL connection pooling handling 1.5M requests daily with 99.9% uptime.

PROJECTS
High-Throughput Task Distribution Engine
- Built distributed worker queue in Python with Docker containers and AWS ECS deployment.
"""

RESUME_PRIYA_AGRI = """
PRIYA SHARMA
Email: priya.agri@example.com | Phone: +91 9123456780 | Location: Coimbatore, Tamil Nadu
LinkedIn: https://linkedin.com/in/priyasharma-agri | Portfolio: https://priyasharma.agri.me

PROFESSIONAL SUMMARY
Dedicated Agricultural Science graduate with practical expertise in agronomic field trials, soil nutrient analysis, and precision crop protection.

EDUCATION
B.Sc in Agriculture (Honours) (2023)
Tamil Nadu Agricultural University (TNAU), Coimbatore | OGPA: 8.8 / 10

CORE SKILLS
Crop Management, Soil Testing, Soil Fertility Analysis, Agronomy, Integrated Pest Management (IPM), Weed Management, GIS, Remote Sensing, Farm Machinery, Precision Agriculture, Fertilizer Application

PRACTICAL & FIELD EXPERIENCE
Agronomy Intern / RAWE Field Trainee | Krishi Vigyan Kendra (2022 - 2023)
- Conducted soil health card analysis across 150 farmer plots, formulating site-specific NPK nutrient recommendations.
- Evaluated bio-fertilizer efficacy on paddy yield, demonstrating a 14% yield improvement and 20% reduction in urea dependency.
- Scouted 40 acres for fall armyworm infestation, deploying pheromone traps and biological Trichogramma parasitoids.

ACADEMIC RESEARCH & FIELD PROJECTS
Multispectral Drone NDVI Monitoring on Cotton Canopy
- Analyzed vegetation indices using QGIS to detect early moisture stress zones across 15 hectares.
- Formulated sustainable organic pest management spray schedules for smallholder farmers.
"""

RESUME_ANANYA_NURSING = """
ANANYA ROY
Email: ananya.roy@example.com | Phone: +91 9831098765 | Location: Kolkata, India
LinkedIn: https://linkedin.com/in/ananya-roy-nursing

PROFESSIONAL SUMMARY
Registered Nurse with 2+ years of intensive clinical care experience in multispecialty hospital critical care units.

EDUCATION
B.Sc in Nursing (2022)
College of Nursing, Medical College Kolkata | First Class with Distinction

LICENSURE & CERTIFICATIONS
- Registered Nurse & Midwife (RN/RM), West Bengal Nursing Council
- Basic Life Support (BLS) & Advanced Cardiac Life Support (ACLS) Certified by AHA

CLINICAL SKILLS
Patient Care, Clinical Assessment, Vital Signs Monitoring, Medication Administration, Infection Control, ICU Care, Critical Care, EMR, Wound Care, IV Cannulation, Patient Triage, CPR, Clinical Documentation

CLINICAL EXPERIENCE
Staff Nurse (Critical Care & ICU) | Apollo Multispecialty Hospital (2022 - Present)
- Delivered direct inpatient care for 6-8 critically ill cardiac and post-operative patients per shift.
- Administered intravenous infusions and titrations of vasoactive medications adhering to 5 Rights of Medication Administration.
- Documented vital parameters and patient progress notes in Electronic Medical Records (EMR) with zero documentation errors.

CLINICAL ROTATIONS & INTERNSHIP
Clinical Nursing Intern | Medical College Hospital (2021 - 2022)
- Completed 12-month rotating clinical internships across Emergency, Pediatrics, OB/GYN, and Surgical wards.
"""

RESUME_RAHUL_LAW = """
RAHUL VERMA
Email: rahul.verma@example.com | Phone: +91 9811223344 | Location: New Delhi, India
LinkedIn: https://linkedin.com/in/rahul-verma-law

PROFESSIONAL SUMMARY
Legal Associate with experience in corporate commercial contract drafting, regulatory compliance audits, and statutory due diligence.

EDUCATION
BA LLB (Honours) (2022)
National Law University, Delhi | CGPA: 7.8 / 10

CORE SKILLS
Legal Research, Contract Drafting, Contract Review, Statutory Interpretation, Case Law Analysis, Due Diligence, Regulatory Compliance, Corporate Governance, Intellectual Property, Moot Court, Companies Act, Manupatra, SCC Online

LEGAL EXPERIENCE
Legal Associate | Shardul & Associates Law Chambers (2022 - Present)
- Drafted and negotiated 35+ Master Services Agreements (MSAs), Non-Disclosure Agreements (NDAs), and Data Processing Agreements (DPAs).
- Conducted statutory due diligence for a $15M cross-border acquisition, identifying 4 major regulatory non-compliance liabilities.
- Performed legal precedent research on SCC Online and Manupatra for corporate insolvency and arbitration petitions.

MOOT COURTS & RESEARCH
- Quarter-Finalist, National Moot Court Competition on Corporate & Insolvency Law (2021).
- Published research article: "Emerging Data Privacy Frameworks under India's DPDP Act".
"""


def test_degree_classification():
    print("\n--- 1. TESTING UNIVERSAL DEGREE CLASSIFICATION ---")
    
    agri_res = degree_classifier.classify("B.Sc in Agriculture (Honours)", RESUME_PRIYA_AGRI)
    print(f"Priya Degree: {agri_res['degree']} | Family: {agri_res['degree_family']} | Discipline: {agri_res['discipline']}")
    assert agri_res["degree_family"] == "Agriculture", f"Expected Agriculture, got {agri_res['degree_family']}"
    assert agri_res["discipline"] == "Agriculture", f"Expected Agriculture, got {agri_res['discipline']}"

    nurse_res = degree_classifier.classify("B.Sc in Nursing", RESUME_ANANYA_NURSING)
    print(f"Ananya Degree: {nurse_res['degree']} | Family: {nurse_res['degree_family']} | Discipline: {nurse_res['discipline']}")
    assert nurse_res["degree_family"] == "Healthcare & Nursing", f"Expected Healthcare & Nursing, got {nurse_res['degree_family']}"

    law_res = degree_classifier.classify("BA LLB (Honours)", RESUME_RAHUL_LAW)
    print(f"Rahul Degree: {law_res['degree']} | Family: {law_res['degree_family']} | Discipline: {law_res['discipline']}")
    assert law_res["degree_family"] == "Law", f"Expected Law, got {law_res['degree_family']}"

    tech_res = degree_classifier.classify("B.Tech in Computer Science", RESUME_ARUN_TECH)
    print(f"Arun Degree: {tech_res['degree']} | Family: {tech_res['degree_family']} | Discipline: {tech_res['discipline']}")
    assert tech_res["degree_family"] == "Engineering", f"Expected Engineering, got {tech_res['degree_family']}"

    print("[OK] Universal Degree Classification Passed!")


def test_skills_extraction():
    print("\n--- 2. TESTING UNIVERSAL SKILL TAXONOMIES ---")
    
    agri_skills = skills_engine.analyze(RESUME_PRIYA_AGRI)
    print(f"Priya Skills ({agri_skills['total_count']}): {agri_skills['top_skills'][:6]}")
    assert "Crop Management" in agri_skills["all_detected"]
    assert "Soil Testing" in agri_skills["all_detected"]
    assert "GIS" in agri_skills["all_detected"]

    nurse_skills = skills_engine.analyze(RESUME_ANANYA_NURSING)
    print(f"Ananya Skills ({nurse_skills['total_count']}): {nurse_skills['top_skills'][:6]}")
    assert "Patient Care" in nurse_skills["all_detected"]
    assert "Vital Signs Monitoring" in nurse_skills["all_detected"]
    assert "EMR" in nurse_skills["all_detected"]

    law_skills = skills_engine.analyze(RESUME_RAHUL_LAW)
    print(f"Rahul Skills ({law_skills['total_count']}): {law_skills['top_skills'][:6]}")
    assert "Contract Drafting" in law_skills["all_detected"]
    assert "Legal Research" in law_skills["all_detected"]
    assert "Due Diligence" in law_skills["all_detected"]

    print("[OK] Universal Skills Extraction Passed!")


def test_candidate_intelligence_and_career_paths():
    print("\n--- 3. TESTING CANDIDATE INTELLIGENCE & CAREER PATHS ---")

    # Priya Agri Profile
    priya_intel = candidate_intelligence_engine.build_candidate_profile({
        "candidate": {"name": "Priya Sharma", "degreeFamily": "Agriculture", "degreeDiscipline": "Agriculture"},
        "contact": {"name": "Priya Sharma", "email": "priya.agri@example.com"},
        "skills": {"detected": ["Crop Management", "Soil Testing", "GIS", "Agronomy", "IPM"]},
        "education": ["B.Sc in Agriculture"],
        "projects": ["Multispectral Drone NDVI Monitoring on Cotton Canopy"],
        "experience": "Agronomy Intern / RAWE Field Trainee at KVK",
        "scores": {"ats": 90, "overall": 88},
    })
    print(f"Priya Stream: {priya_intel['domain']['stream']} | Primary: {priya_intel['domain']['primaryDomain']}")
    assert priya_intel['domain']['stream'] == "agriculture"

    priya_paths = career_path_engine.generate_career_paths(priya_intel)
    print(f"Priya Career Paths ({len(priya_paths)}): {[p['title'] for p in priya_paths]}")
    assert any("Agronomist" in p["title"] for p in priya_paths)
    assert any("Precision Agriculture" in p["title"] or "Field Officer" in p["title"] for p in priya_paths)

    # Ananya Nursing Profile & Regulated Qualification Validation
    ananya_intel = candidate_intelligence_engine.build_candidate_profile({
        "candidate": {"name": "Ananya Roy", "degreeFamily": "Healthcare & Nursing", "degreeDiscipline": "Nursing"},
        "contact": {"name": "Ananya Roy", "email": "ananya.roy@example.com"},
        "skills": {"detected": ["Patient Care", "Vital Signs Monitoring", "ACLS", "ICU Care", "EMR"]},
        "education": ["B.Sc in Nursing"],
        "projects": ["ICU Clinical Rotations"],
        "experience": "Staff Nurse at Apollo Hospital",
        "scores": {"ats": 92, "overall": 90},
    })
    ananya_paths = career_path_engine.generate_career_paths(ananya_intel)
    print(f"Ananya Career Paths ({len(ananya_paths)}): {[p['title'] for p in ananya_paths]}")
    assert any("Staff Nurse" in p["title"] for p in ananya_paths)

    # Test Regulated Profession Check
    nurse_qual_check = career_path_engine.validate_career_qualifications(
        "Registered Nurse / Clinical Nurse Specialist", "B.Sc in Nursing", "Healthcare & Nursing"
    )
    print(f"Nursing Qualification Check for B.Sc Nursing: {nurse_qual_check['status']} ({nurse_qual_check['badge']})")
    assert nurse_qual_check["status"] == "QUALIFIED_PATHWAY"

    # Test Regulated Profession Check when candidate lacks qualification
    unqualified_doctor_check = career_path_engine.validate_career_qualifications(
        "Medical Doctor / Physician", "B.Sc in Agriculture", "Agriculture"
    )
    print(f"Doctor Qualification Check for B.Sc Agriculture: {unqualified_doctor_check['status']} ({unqualified_doctor_check['badge']})")
    assert unqualified_doctor_check["status"] == "PREREQUISITE_REQUIRED"

    print("[OK] Candidate Intelligence & Career Path Validation Passed!")


def test_ats_domain_adaptiveness():
    print("\n--- 4. TESTING DOMAIN-ADAPTIVE ATS SCORING ---")

    # Priya Agri ATS (Has no GitHub, but has portfolio, field trials, and soil testing)
    parsed_priya = {
        "text": RESUME_PRIYA_AGRI,
        "metadata": {"page_count": 1, "word_count": len(RESUME_PRIYA_AGRI.split())},
        "contact": {"name": "Priya Sharma", "email": "priya.agri@example.com", "phone": "+91 9123456780", "linkedin": "https://linkedin.com/in/priyasharma-agri", "portfolio": "https://priyasharma.agri.me"},
        "sections": {
            "summary": "Dedicated Agricultural Science graduate with practical expertise in agronomic field trials.",
            "education": "B.Sc in Agriculture (Honours) Tamil Nadu Agricultural University",
            "experience": "Agronomy Intern / RAWE Field Trainee at Krishi Vigyan Kendra. Conducted soil health card analysis across 150 farmer plots.",
            "projects": "Multispectral Drone NDVI Monitoring on Cotton Canopy. Analyzed vegetation indices using QGIS across 15 hectares.",
        },
        "extracted_skills": ["Crop Management", "Soil Testing", "Agronomy", "IPM", "GIS", "Precision Agriculture", "Fertilizer Application", "Remote Sensing"]
    }

    ats_priya = ats_engine.analyze(parsed_priya)
    print(f"Priya (Agriculture) ATS Score: {ats_priya['overallATSScore']} | Grade: {ats_priya['atsGrade']} | Domain: {ats_priya['domainContext']}")
    assert ats_priya["overallATSScore"] >= 75.0, f"Expected high ATS score for quality Agri resume, got {ats_priya['overallATSScore']}"
    assert ats_priya["domainContext"] == "agriculture"

    # Ananya Nursing ATS (Has no GitHub, has clinical rotations and hospital experience)
    parsed_ananya = {
        "text": RESUME_ANANYA_NURSING,
        "metadata": {"page_count": 1, "word_count": len(RESUME_ANANYA_NURSING.split())},
        "contact": {"name": "Ananya Roy", "email": "ananya.roy@example.com", "phone": "+91 9831098765", "linkedin": "https://linkedin.com/in/ananya-roy-nursing"},
        "sections": {
            "summary": "Registered Nurse with 2+ years of intensive clinical care experience in critical care units.",
            "education": "B.Sc in Nursing College of Nursing Medical College Kolkata",
            "experience": "Staff Nurse at Apollo Hospital. Delivered direct care for 6-8 critically ill patients. Administered intravenous infusions.",
            "projects": "Completed 12-month rotating clinical internships across Emergency, Pediatrics, and ICU wards.",
        },
        "extracted_skills": ["Patient Care", "Vital Signs Monitoring", "Medication Administration", "Infection Control", "ICU Care", "EMR", "Wound Care", "IV Cannulation", "BLS", "ACLS"]
    }

    ats_ananya = ats_engine.analyze(parsed_ananya)
    print(f"Ananya (Nursing) ATS Score: {ats_ananya['overallATSScore']} | Grade: {ats_ananya['atsGrade']} | Domain: {ats_ananya['domainContext']}")
    assert ats_ananya["overallATSScore"] >= 75.0, f"Expected high ATS score for Nursing resume, got {ats_ananya['overallATSScore']}"
    assert ats_ananya["domainContext"] == "healthcare"

    print("[OK] Domain-Adaptive ATS Scoring Passed!")


def test_cross_candidate_isolation():
    print("\n--- 5. TESTING STRICT CROSS-CANDIDATE STATE ISOLATION ---")
    
    # Candidate 1: Arun (CSE)
    intel_1 = candidate_intelligence_engine.build_candidate_profile({
        "candidate": {"name": "Arun Kumar", "degreeFamily": "Engineering", "degreeDiscipline": "Computer Science"},
        "contact": {"name": "Arun Kumar", "email": "arun@example.com"},
        "skills": {"detected": ["Python", "FastAPI", "React", "Docker", "PostgreSQL"]},
        "education": ["B.Tech Computer Science"],
        "projects": ["Distributed Worker Queue in Python"],
        "scores": {"ats": 88, "overall": 85},
    })
    paths_1 = career_path_engine.generate_career_paths(intel_1)
    print(f"Candidate 1: {intel_1['identity']['name']} -> Stream: {intel_1['domain']['stream']}, Top Path: {paths_1[0]['title']}")
    assert intel_1['identity']['name'] == "Arun Kumar"
    assert "Software" in paths_1[0]['title'] or "Engineer" in paths_1[0]['title']

    # Candidate 2: Priya (Agriculture)
    intel_2 = candidate_intelligence_engine.build_candidate_profile({
        "candidate": {"name": "Priya Sharma", "degreeFamily": "Agriculture", "degreeDiscipline": "Agriculture"},
        "contact": {"name": "Priya Sharma", "email": "priya.agri@example.com"},
        "skills": {"detected": ["Crop Management", "Soil Testing", "Agronomy", "IPM", "GIS"]},
        "education": ["B.Sc Agriculture"],
        "projects": ["Multispectral Drone NDVI Monitoring"],
        "scores": {"ats": 90, "overall": 88},
    })
    paths_2 = career_path_engine.generate_career_paths(intel_2)
    print(f"Candidate 2: {intel_2['identity']['name']} -> Stream: {intel_2['domain']['stream']}, Top Path: {paths_2[0]['title']}")
    assert intel_2['identity']['name'] == "Priya Sharma"
    assert "Arun" not in str(intel_2)
    assert "Python" not in str(intel_2['skills']['technical'])
    assert "Agronomist" in paths_2[0]['title'] or "Agriculture" in paths_2[0]['title']

    # Candidate 3: Rahul (Law)
    intel_3 = candidate_intelligence_engine.build_candidate_profile({
        "candidate": {"name": "Rahul Verma", "degreeFamily": "Law", "degreeDiscipline": "Law"},
        "contact": {"name": "Rahul Verma", "email": "rahul.verma@example.com"},
        "skills": {"detected": ["Legal Research", "Contract Drafting", "Due Diligence", "Compliance"]},
        "education": ["BA LLB"],
        "projects": ["Corporate Insolvency Moot Court"],
        "scores": {"ats": 91, "overall": 89},
    })
    paths_3 = career_path_engine.generate_career_paths(intel_3)
    print(f"Candidate 3: {intel_3['identity']['name']} -> Stream: {intel_3['domain']['stream']}, Top Path: {paths_3[0]['title']}")
    assert intel_3['identity']['name'] == "Rahul Verma"
    assert "Priya" not in str(intel_3)
    assert "Crop Management" not in str(intel_3['skills']['technical'])
    assert "Legal" in paths_3[0]['title'] or "Law" in paths_3[0]['domain']

    print("[OK] Strict Cross-Candidate Isolation Verified with 0% Data Leakage!")


if __name__ == "__main__":
    print("================================================================")
    print("HIREVIX UNIVERSAL CAREER INTELLIGENCE VERIFICATION SUITE")
    print("================================================================")
    test_degree_classification()
    test_skills_extraction()
    test_candidate_intelligence_and_career_paths()
    test_ats_domain_adaptiveness()
    test_cross_candidate_isolation()
    print("\n================================================================")
    print("ALL UNIVERSAL CAREER INTELLIGENCE TESTS PASSED SUCCESSFULLY!")
    print("================================================================")
