"""
Hirevix Universal Domain Profiles Configuration V6.0
Defines scalable domain taxonomy, sub-domains, ATS evaluation rules, practical experience sections,
qualification prerequisites, job keywords, and interview question profiles for ALL disciplines.
"""

from typing import Dict, List, Any, Optional

DOMAIN_PROFILES: Dict[str, Dict[str, Any]] = {
    "technology": {
        "id": "technology",
        "name": "Technology & Software",
        "sub_domains": [
            "Computer Science", "Artificial Intelligence", "Machine Learning",
            "Data Science", "Web Development", "Cloud Computing", "DevOps & SRE",
            "Cyber Security", "Mobile App Development", "Systems Architecture"
        ],
        "degree_keywords": [
            "b.tech", "b.e", "m.tech", "m.e", "bca", "mca", "b.sc computer", "m.sc computer",
            "computer science", "information technology", "data science", "ai", "aiml", "software engineering"
        ],
        "primary_skills": [
            "Python", "Java", "JavaScript", "TypeScript", "C++", "SQL", "React", "Node.js",
            "FastAPI", "Docker", "Kubernetes", "AWS", "Git", "System Design", "Data Structures"
        ],
        "practical_experience_labels": ["Technical Projects", "Open Source Contributions", "System Implementations", "Hackathons"],
        "expects_github": True,
        "expects_portfolio": True,
        "is_regulated": False,
        "regulated_note": "",
        "ats_scoring_weights": {
            "contact": 10.0, "structure": 10.0, "skills": 20.0, "practical_experience": 20.0,
            "work_experience": 15.0, "education": 5.0, "keywords": 10.0, "formatting": 5.0, "links": 5.0
        },
        "default_roles": [
            "Software Engineer", "Frontend Developer", "Backend Developer", "Full Stack Engineer",
            "AI / ML Engineer", "Data Scientist", "Cloud / DevOps Engineer", "Cyber Security Analyst"
        ]
    },
    "engineering_core": {
        "id": "engineering_core",
        "name": "Core Engineering & Manufacturing",
        "sub_domains": [
            "Mechanical Engineering", "Civil & Structural Engineering", "Electrical Engineering",
            "Electronics & Communication (ECE)", "Chemical Engineering", "Automotive Engineering",
            "Industrial & Production Engineering", "Aerospace Engineering", "Robotics & Mechatronics"
        ],
        "degree_keywords": [
            "mechanical", "civil", "electrical", "electronics", "ece", "eee", "chemical engineering",
            "automobile", "automotive", "aerospace", "aeronautical", "industrial engineering",
            "mechatronics", "robotics", "instrumentation", "metallurgy", "b.e. mechanical", "b.tech civil"
        ],
        "primary_skills": [
            "AutoCAD", "SolidWorks", "MATLAB", "CATIA", "ANSYS", "PLC Programming", "Circuit Design",
            "Structural Analysis", "Revit", "HVAC", "Thermodynamics", "GD&T", "Six Sigma", "SCADA"
        ],
        "practical_experience_labels": ["Engineering Projects", "Design Simulations", "Lab Prototypes", "Industrial Training", "Field Installations"],
        "expects_github": False,
        "expects_portfolio": True,
        "is_regulated": False,
        "regulated_note": "Chartered/Licensed Professional Engineer (PE) credential required for senior signing authority.",
        "ats_scoring_weights": {
            "contact": 10.0, "structure": 10.0, "skills": 20.0, "practical_experience": 20.0,
            "work_experience": 15.0, "education": 10.0, "keywords": 10.0, "formatting": 5.0, "links": 5.0
        },
        "default_roles": [
            "Mechanical Design Engineer", "Civil Site Engineer", "Structural Engineer", "Electrical Engineer",
            "Embedded Systems Engineer", "Chemical Process Engineer", "Quality Control Engineer", "Automation Specialist"
        ]
    },
    "agriculture": {
        "id": "agriculture",
        "name": "Agriculture & Allied Sciences",
        "sub_domains": [
            "Agronomy", "Horticulture", "Soil Science & Agricultural Chemistry",
            "Plant Pathology & Entomology", "Agricultural Economics", "Agricultural Engineering",
            "Food Technology & Processing", "Dairy Science & Animal Husbandry", "Agri-Business Management"
        ],
        "degree_keywords": [
            "b.sc agriculture", "b.sc ag", "m.sc agriculture", "b.sc horticulture", "horticulture",
            "agronomy", "soil science", "plant pathology", "entomology", "agricultural engineering",
            "food technology", "dairy science", "animal husbandry", "b.sc forestry", "agri business", "b.tech agriculture"
        ],
        "primary_skills": [
            "Crop Management", "Soil Testing & Fertility Analysis", "Pest & Weed Management",
            "Irrigation Management", "Precision Agriculture", "GIS & Remote Sensing",
            "Farm Machinery", "Post-Harvest Technology", "Seed Technology", "Agri-Input Marketing",
            "Greenhouse Management", "Hydroponics", "Agricultural Data Analysis", "Food Safety (FSSAI/HACCP)"
        ],
        "practical_experience_labels": ["Field Experiments", "RAWE / Rural Internship", "Soil & Crop Trials", "Farm Management", "Research Projects"],
        "expects_github": False,
        "expects_portfolio": False,
        "is_regulated": False,
        "regulated_note": "State Agricultural Field Officer (AFO) and Seed/Fertilizer Inspector roles require state entrance qualifications.",
        "ats_scoring_weights": {
            "contact": 10.0, "structure": 10.0, "skills": 20.0, "practical_experience": 20.0,
            "work_experience": 15.0, "education": 10.0, "keywords": 10.0, "formatting": 5.0, "links": 5.0
        },
        "default_roles": [
            "Agronomist", "Agricultural Field Officer (AFO)", "Crop Protection Consultant", "Precision Agriculture Analyst",
            "Soil Testing Specialist", "Agri-Business Development Executive", "Farm Operations Manager", "Food Processing Technologist"
        ]
    },
    "healthcare": {
        "id": "healthcare",
        "name": "Medicine, Nursing & Healthcare",
        "sub_domains": [
            "General Medicine (MBBS)", "Nursing & Patient Care", "Pharmacy & Pharmacology",
            "Physiotherapy (BPT)", "Medical Laboratory Technology (MLT)", "Radiology & Imaging",
            "Public Health & Epidemiology", "Clinical Research & Pharmacovigilance", "Healthcare Administration"
        ],
        "degree_keywords": [
            "mbbs", "b.sc nursing", "nursing", "gnm", "anm", "b.pharm", "m.pharm", "pharm.d",
            "bpt", "physiotherapy", "bmlt", "dmlt", "medical laboratory", "radiology", "mha", "mph",
            "public health", "allied health", "bds", "bams", "bhms", "paramedical"
        ],
        "primary_skills": [
            "Patient Assessment", "Vital Signs Monitoring", "Medication Administration", "Clinical Documentation",
            "Infection Control Protocols", "Emergency / ICU Care", "Electronic Medical Records (EMR)",
            "Pharmacology", "Drug Dispensing", "Clinical Trials / GCP", "Pharmacovigilance", "Wound Care",
            "BLS / ACLS Protocols", "Laboratory Diagnostics", "Patient Communication"
        ],
        "practical_experience_labels": ["Clinical Rotations", "Hospital Internship", "ICU / Emergency Exposure", "Patient Care Case Studies", "Ward Training"],
        "expects_github": False,
        "expects_portfolio": False,
        "is_regulated": True,
        "regulated_note": "Medical Practitioner (NMC), Registered Nurse (INC/State Council), and Registered Pharmacist (PCI) require state/national council registration.",
        "ats_scoring_weights": {
            "contact": 10.0, "structure": 10.0, "skills": 20.0, "practical_experience": 20.0,
            "work_experience": 15.0, "education": 10.0, "keywords": 10.0, "formatting": 5.0, "links": 5.0
        },
        "default_roles": [
            "Staff Nurse / Clinical Nurse", "ICU / Critical Care Specialist", "Clinical Research Coordinator",
            "Hospital Pharmacist", "Medical Lab Technologist", "Physiotherapist", "Healthcare Quality Executive", "Public Health Specialist"
        ]
    },
    "law": {
        "id": "law",
        "name": "Law, Compliance & Legal Affairs",
        "sub_domains": [
            "Corporate & Commercial Law", "Litigation & Dispute Resolution", "Criminal Law",
            "Civil & Constitutional Law", "Intellectual Property (IPR)", "Tax Law & Regulations",
            "Banking & Finance Law", "Legal Research & Advisory", "Corporate Governance & Compliance"
        ],
        "degree_keywords": [
            "llb", "ll.b", "llm", "ll.m", "ba llb", "bba llb", "b.com llb", "b.sc llb",
            "law", "juris doctor", "legal studies", "bar council", "advocate"
        ],
        "primary_skills": [
            "Legal Research (Manupatra/SCC)", "Contract Drafting & Review", "Case Law Analysis",
            "Statutory Interpretation", "Litigation Support", "Moot Court Advocacy", "Due Diligence",
            "Regulatory Compliance", "Corporate Governance", "Intellectual Property Filing",
            "Legal Documentation & Pleadings", "Client Counseling", "Arbitration & Mediation", "Companies Act"
        ],
        "practical_experience_labels": ["Law Firm Internships", "Moot Courts", "Court Clerkships / Chamber Training", "Legal Aid Clinics", "Case Briefs & Drafting"],
        "expects_github": False,
        "expects_portfolio": False,
        "is_regulated": True,
        "regulated_note": "Practicing Advocate requires State Bar Council enrollment and All India Bar Examination (AIBE) qualification.",
        "ats_scoring_weights": {
            "contact": 10.0, "structure": 10.0, "skills": 20.0, "practical_experience": 20.0,
            "work_experience": 15.0, "education": 10.0, "keywords": 10.0, "formatting": 5.0, "links": 5.0
        },
        "default_roles": [
            "Legal Associate", "Corporate Legal Executive", "Contract Specialist", "Compliance Analyst",
            "Legal Researcher", "IPR Associate", "Dispute Resolution Executive", "Legal Operations Analyst"
        ]
    },
    "commerce_finance": {
        "id": "commerce_finance",
        "name": "Commerce, Finance & Accounting",
        "sub_domains": [
            "Corporate Accounting", "Financial Planning & Analysis (FP&A)", "Statutory & Internal Audit",
            "Direct & Indirect Taxation (GST/TDS)", "Banking Operations & Credit Analysis",
            "Investment Banking & Valuation", "Wealth & Portfolio Management", "Cost & Management Accounting"
        ],
        "degree_keywords": [
            "b.com", "m.com", "ca", "chartered accountant", "cma", "cs", "company secretary",
            "cfa", "acca", "cpa", "b.com hons", "commerce", "banking", "finance", "accounting"
        ],
        "primary_skills": [
            "Tally Prime / ERP 9", "Advanced Excel (VLOOKUP, Pivot, Macros)", "GST Filing & Reconciliation",
            "TDS & Income Tax", "Financial Modeling & Valuation (DCF)", "Balance Sheet Finalization",
            "Audit Checklists & Vouching", "SAP FICO", "P&L Management", "Accounts Payable / Receivable",
            "Budgeting & Forecasting", "MIS Reporting", "Cost Accounting", "Corporate Finance"
        ],
        "practical_experience_labels": ["Articleship / Audit Training", "Financial Modeling Portfolios", "GST & Tax Reconciliation Projects", "Accounting Case Studies"],
        "expects_github": False,
        "expects_portfolio": False,
        "is_regulated": True,
        "regulated_note": "Signing Audit Reports / Statutory Returns requires Chartered Accountant (ICAI) membership.",
        "ats_scoring_weights": {
            "contact": 10.0, "structure": 10.0, "skills": 20.0, "practical_experience": 20.0,
            "work_experience": 15.0, "education": 10.0, "keywords": 10.0, "formatting": 5.0, "links": 5.0
        },
        "default_roles": [
            "Accountant / Accounts Executive", "Financial Analyst", "Audit Associate", "Tax Consultant",
            "Banking Operations Executive", "FP&A Associate", "Treasury Analyst", "Credit Analyst"
        ]
    },
    "management_business": {
        "id": "management_business",
        "name": "Management, Business & Marketing",
        "sub_domains": [
            "Digital Marketing & Brand Strategy", "Human Resource Management (HR)",
            "Operations & Supply Chain", "Business Analytics", "Sales & Business Development",
            "Product Management", "Strategic Consulting", "General Management"
        ],
        "degree_keywords": [
            "mba", "pgdm", "bba", "bms", "management", "business administration",
            "marketing", "human resources", "operations", "supply chain"
        ],
        "primary_skills": [
            "Market Research", "Digital Marketing (Google/Meta Ads)", "SEO & Growth Funnels",
            "CRM (Salesforce/HubSpot)", "Talent Sourcing & Onboarding", "Performance Management",
            "Supply Chain & Inventory Management", "Business Process Optimization", "Power BI / Tableau",
            "Stakeholder Management", "B2B Sales & Negotiation", "Agile Product Management"
        ],
        "practical_experience_labels": ["Business Case Studies", "Marketing Campaigns", "HR Process Optimization", "Sales Growth Projects", "Management Internships"],
        "expects_github": False,
        "expects_portfolio": False,
        "is_regulated": False,
        "regulated_note": "",
        "ats_scoring_weights": {
            "contact": 10.0, "structure": 10.0, "skills": 20.0, "practical_experience": 20.0,
            "work_experience": 15.0, "education": 10.0, "keywords": 10.0, "formatting": 5.0, "links": 5.0
        },
        "default_roles": [
            "Business Analyst", "Marketing Specialist", "HR Executive / Talent Specialist",
            "Operations Associate", "Business Development Executive", "Product Operations Associate", "Supply Chain Analyst"
        ]
    },
    "science_research": {
        "id": "science_research",
        "name": "Science, Biotechnology & Research",
        "sub_domains": [
            "Chemistry & Chemical Analysis", "Physics & Material Science",
            "Biotechnology & Genetics", "Microbiology & Immunology", "Environmental Science & Ecology",
            "Mathematics & Statistics", "Data & Quantitative Research"
        ],
        "degree_keywords": [
            "b.sc", "m.sc", "bs", "ms", "ph.d", "chemistry", "physics", "biology", "biotechnology",
            "microbiology", "biochemistry", "environmental science", "mathematics", "statistics"
        ],
        "primary_skills": [
            "Laboratory Safety & Protocols", "HPLC & Chromatography", "UV-Vis Spectrophotometry",
            "PCR & Gel Electrophoresis", "Microscopy", "Statistical Analysis (SPSS/R)",
            "Sample Preparation & Titration", "Standard Operating Procedures (SOP)",
            "Research Methodology", "Scientific Documentation & Publications", "Data Visualization", "GLP Standards"
        ],
        "practical_experience_labels": ["Laboratory Research", "Academic Publications", "Experimental Trials", "Thesis / Dissertation", "Scientific Projects"],
        "expects_github": False,
        "expects_portfolio": False,
        "is_regulated": False,
        "regulated_note": "",
        "ats_scoring_weights": {
            "contact": 10.0, "structure": 10.0, "skills": 20.0, "practical_experience": 20.0,
            "work_experience": 15.0, "education": 10.0, "keywords": 10.0, "formatting": 5.0, "links": 5.0
        },
        "default_roles": [
            "Analytical Chemist", "Research Assistant", "QC / QA Laboratory Analyst",
            "Biotechnology Associate", "Environmental Consultant", "Scientific Data Analyst", "Microbiologist"
        ]
    },
    "arts_humanities": {
        "id": "arts_humanities",
        "name": "Arts, Humanities & Social Sciences",
        "sub_domains": [
            "Psychology & Behavioral Sciences", "Economics & Econometrics", "English Literature & Linguistics",
            "Sociology & Social Work (BSW/MSW)", "Political Science & International Relations",
            "Journalism & Mass Communication", "Public Policy & Administration"
        ],
        "degree_keywords": [
            "b.a", "m.a", "bachelor of arts", "master of arts", "psychology", "economics", "sociology",
            "social work", "bsw", "msw", "english", "political science", "public administration", "journalism"
        ],
        "primary_skills": [
            "Qualitative & Quantitative Research", "Content Writing & Editing", "Behavioral Assessment",
            "Statistical Analysis (SPSS/Excel)", "Public Relations & Communication", "Policy Analysis",
            "Community Outreach & Counseling", "Media Relations", "Crisis Communication", "Instructional Design"
        ],
        "practical_experience_labels": ["Field Work & Community Projects", "Published Articles & Papers", "Behavioral Studies", "Policy Briefs", "Editorial Portfolios"],
        "expects_github": False,
        "expects_portfolio": True,
        "is_regulated": False,
        "regulated_note": "Clinical Psychologist requires RCI (Rehabilitation Council of India) recognized M.Phil/Psy.D.",
        "ats_scoring_weights": {
            "contact": 10.0, "structure": 10.0, "skills": 20.0, "practical_experience": 20.0,
            "work_experience": 15.0, "education": 10.0, "keywords": 10.0, "formatting": 5.0, "links": 5.0
        },
        "default_roles": [
            "HR & Talent Specialist", "Behavioral Research Associate", "Content Strategist",
            "Economic Analyst", "Public Relations Executive", "Social Work Coordinator", "Communications Associate"
        ]
    },
    "design_media": {
        "id": "design_media",
        "name": "Design, Media & Creative Arts",
        "sub_domains": [
            "UI/UX & Product Design", "Graphic & Visual Design", "Animation & VFX",
            "Fashion & Textile Design", "Architecture & Interior Design", "Video Production & Filmmaking"
        ],
        "degree_keywords": [
            "b.des", "m.des", "bfa", "mfa", "b.arch", "design", "graphic design", "fashion design",
            "animation", "multimedia", "visual communication", "fine arts"
        ],
        "primary_skills": [
            "Figma", "Adobe Creative Cloud (Photoshop, Illustrator, InDesign)", "After Effects & Premiere Pro",
            "User Research & Wireframing", "Interaction Design & Prototyping", "Design Systems",
            "3D Modeling (Blender/Maya)", "Typography & Color Theory", "AutoCAD / SketchUp", "Video Editing"
        ],
        "practical_experience_labels": ["Design Portfolios", "UX Case Studies", "Brand Identity Projects", "Motion Graphics Showreels", "Architectural Layouts"],
        "expects_github": False,
        "expects_portfolio": True,
        "is_regulated": False,
        "regulated_note": "Registered Architect requires Council of Architecture (CoA) registration.",
        "ats_scoring_weights": {
            "contact": 10.0, "structure": 10.0, "skills": 20.0, "practical_experience": 20.0,
            "work_experience": 15.0, "education": 5.0, "keywords": 10.0, "formatting": 5.0, "links": 5.0
        },
        "default_roles": [
            "UI/UX Designer", "Product Designer", "Graphic Designer", "Visual Designer",
            "Motion Graphics Artist", "Brand Designer", "Video Producer / Editor", "Architectural Assistant"
        ]
    },
    "education": {
        "id": "education",
        "name": "Education, Teaching & EdTech",
        "sub_domains": [
            "School Education (K-12)", "Higher Education & Academia", "Curriculum & Instructional Design",
            "EdTech & Digital Learning", "Special Education", "Academic Administration"
        ],
        "degree_keywords": [
            "b.ed", "m.ed", "d.el.ed", "bachelor of education", "master of education",
            "teaching", "pedagogy", "curriculum", "instructional design"
        ],
        "primary_skills": [
            "Curriculum Development", "Lesson Planning", "Pedagogical Techniques", "Classroom Management",
            "Student Assessment & Rubrics", "LMS (Canvas, Moodle, Google Classroom)", "Instructional Design",
            "EdTech Integration", "Differentiated Instruction", "Educational Psychology", "Mentorship"
        ],
        "practical_experience_labels": ["Teaching Practice / Internships", "Curriculum Design Projects", "E-Learning Modules", "Student Assessment Portfolios"],
        "expects_github": False,
        "expects_portfolio": False,
        "is_regulated": True,
        "regulated_note": "Formal School Teaching requires B.Ed and TET / CTET qualification.",
        "ats_scoring_weights": {
            "contact": 10.0, "structure": 10.0, "skills": 20.0, "practical_experience": 20.0,
            "work_experience": 15.0, "education": 15.0, "keywords": 10.0, "formatting": 5.0, "links": 5.0
        },
        "default_roles": [
            "Educator / Teacher", "Instructional Designer", "EdTech Content Specialist",
            "Curriculum Developer", "Academic Coordinator", "E-Learning Specialist", "Training & Development Specialist"
        ]
    },
    "hospitality_tourism": {
        "id": "hospitality_tourism",
        "name": "Hospitality, Culinary & Tourism",
        "sub_domains": [
            "Hotel Operations & Front Office", "Food & Beverage (F&B) Management", "Culinary Arts",
            "Travel & Tourism Management", "Event & Conference Planning"
        ],
        "degree_keywords": [
            "bhm", "hotel management", "hospitality", "tourism", "culinary", "travel management"
        ],
        "primary_skills": [
            "Front Office Operations", "Guest Relationship Management", "Food & Beverage Service",
            "Culinary Operations", "Event Planning & Execution", "Property Management Systems (Opera)",
            "Revenue Management", "Hospitality Standards & Safety", "Menu Planning", "Vendor Negotiation"
        ],
        "practical_experience_labels": ["Hotel Internships", "Event Coordination", "F&B Operations", "Guest Service Management"],
        "expects_github": False,
        "expects_portfolio": False,
        "is_regulated": False,
        "regulated_note": "",
        "ats_scoring_weights": {
            "contact": 10.0, "structure": 10.0, "skills": 20.0, "practical_experience": 20.0,
            "work_experience": 15.0, "education": 10.0, "keywords": 10.0, "formatting": 5.0, "links": 5.0
        },
        "default_roles": [
            "Hotel Operations Executive", "Guest Relations Manager", "Event Coordinator",
            "F&B Supervisor", "Travel & Tourism Consultant", "Hospitality Sales Executive"
        ]
    }
}


def get_domain_profile(domain_key: Optional[str]) -> Dict[str, Any]:
    """Retrieve domain profile configuration with resilient fallback."""
    if not domain_key:
        return DOMAIN_PROFILES["technology"]
    
    key_clean = domain_key.lower().replace(" ", "_").replace("&", "").replace("/", "_")
    for d_id, prof in DOMAIN_PROFILES.items():
        if d_id == key_clean or d_id in key_clean or key_clean in d_id:
            return prof
        if prof["name"].lower() == domain_key.lower():
            return prof
            
    return DOMAIN_PROFILES["technology"]
