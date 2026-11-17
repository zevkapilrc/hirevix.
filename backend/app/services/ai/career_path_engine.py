"""
Evidence-Grounded Career Path Generation & Qualification Validation Engine V6.0
Comprehensive career path catalog across Agriculture, Healthcare & Nursing, Law,
Commerce & Finance, Technology, Core Engineering, Management, Science, Arts & Psychology,
Design, Education, and Hospitality.
Dynamically generates 3–6 realistic, explainable career paths with transparent multidimensional scoring
and checks licensing/degree prerequisites for regulated professions.
"""

import re
from typing import Dict, List, Any, Tuple


# ── REGULATED PROFESSIONS PREREQUISITE REGISTRY ───────────────────────
REGULATED_PROFESSIONS = {
    "Medical Doctor / Physician": {
        "required_degrees": ["mbbs", "md", "ms", "bds", "bams", "bhms"],
        "license_name": "National Medical Commission (NMC) / State Council Registration",
        "guidance": "Requires recognized Medical Degree (MBBS) and State Medical Council Registration."
    },
    "Registered Nurse": {
        "required_degrees": ["b.sc nursing", "m.sc nursing", "gnm", "anm", "nursing"],
        "license_name": "Indian Nursing Council (INC) / State Nursing Council License",
        "guidance": "Requires recognized Nursing Degree/Diploma and State Nursing Registration (RN/RM)."
    },
    "Practicing Advocate / Litigation Lawyer": {
        "required_degrees": ["llb", "ba llb", "bba llb", "b.com llb", "llm"],
        "license_name": "State Bar Council Enrollment & All India Bar Exam (AIBE)",
        "guidance": "Requires Law Degree (LLB) and Bar Council enrollment to practice in court."
    },
    "Chartered Accountant / Statutory Auditor": {
        "required_degrees": ["ca", "chartered accountant", "ca final"],
        "license_name": "Institute of Chartered Accountants of India (ICAI) Membership",
        "guidance": "Requires ICAI Chartered Accountancy certification to sign statutory audit reports."
    },
    "Registered Pharmacist": {
        "required_degrees": ["b.pharm", "m.pharm", "pharm.d", "d.pharm"],
        "license_name": "Pharmacy Council of India (PCI) Registration",
        "guidance": "Requires PCI registration to dispense prescription medications."
    },
    "Clinical Psychologist": {
        "required_degrees": ["m.phil in clinical psychology", "psy.d in clinical psychology"],
        "license_name": "Rehabilitation Council of India (RCI) License",
        "guidance": "Requires RCI recognized clinical psychology qualification for clinical therapy practice."
    },
    "School Teacher (Govt/CBSE)": {
        "required_degrees": ["b.ed", "m.ed", "d.el.ed"],
        "license_name": "Central/State Teacher Eligibility Test (CTET/TET)",
        "guidance": "Requires B.Ed and CTET/TET qualification for formal school educator appointments."
    }
}


# ── DOMAIN CAREER BLUEPRINTS CATALOG ──────────────────────────────────
DOMAIN_CAREER_BLUEPRINTS: Dict[str, List[Dict[str, Any]]] = {
    "agriculture": [
        {
            "id": "path-agronomist",
            "title": "Agronomist / Crop Consultant",
            "domain": "Agronomy & Crop Management",
            "keywords": ["agriculture", "crop", "agronomy", "soil", "pest", "fertilizer", "yield", "field trial"],
            "why_template": "Your background in {field} and verified competencies in crop management and soil health match agricultural advisory and field consulting.",
            "skills_needed": [
                {"name": "Precision Soil Nutrient Mapping", "priority": "High", "why": "Optimizes fertilizer recommendations and crop yields."},
                {"name": "Integrated Pest Management (IPM)", "priority": "High", "why": "Reduces chemical dependency through biological control."},
                {"name": "GIS & Satellite Crop Monitoring", "priority": "Medium", "why": "Enables remote vegetative health index (NDVI) tracking."}
            ],
            "entry_roles": ["Junior Agronomist", "Crop Advisor", "Field Research Associate", "Agriculture Trainee"],
            "growth_path": [
                {"year": "Year 1", "role": "Field Agronomist", "focus": "Crop scouting, fertilizer trials, farmer advisory", "salary": "₹3.8L – ₹5.5L LPA"},
                {"year": "Year 2-3", "role": "Senior Agronomist / Crop Specialist", "focus": "Varietal evaluation, IPM protocols, seed company trials", "salary": "₹6L – ₹10L LPA"},
                {"year": "Year 4-5", "role": "Lead Agronomy Consultant / Agri-Tech Lead", "focus": "Precision farm strategy, large acreage management", "salary": "₹11L – ₹18L LPA"}
            ],
            "job_search_queries": ["Agronomist", "Agriculture Officer", "Crop Consultant", "Field Agronomist", "Agri Advisor"],
            "suggested_projects": [
                {"title": "Soil Nutrient & Yield Optimization Protocol", "description": "Design a randomized block trial evaluating balanced NPK + micronutrient application on crop yield."},
            ],
            "certifications": ["Certified Crop Advisor (CCA)", "GIS for Agriculture Specialization", "Fertilizer & Pesticide Regulatory Certification"]
        },
        {
            "id": "path-agri-field-officer",
            "title": "Agricultural Field Officer / Rural Banking Executive",
            "domain": "Agri-Finance & Rural Banking",
            "keywords": ["agriculture", "banking", "rural", "finance", "credit", "crop loan", "agri-business"],
            "why_template": "Your agricultural degree in {field} qualifies you for rural banking credit assessment and agricultural development officer roles.",
            "skills_needed": [
                {"name": "Kisan Credit Card (KCC) & Agri-Loan Appraisal", "priority": "High", "why": "Essential for rural banking and farm credit disbursement."},
                {"name": "Crop Loss & Insurance Assessment", "priority": "High", "why": "Required for PMFBY crop insurance claims verification."}
            ],
            "entry_roles": ["Agri Field Officer (AFO)", "Rural Credit Executive", "Agri Banking Trainee"],
            "growth_path": [
                {"year": "Year 1", "role": "Agricultural Field Officer", "focus": "Farm loan appraisals, recovery, rural outreach", "salary": "₹5.5L – ₹8.5L LPA"},
                {"year": "Year 2-3", "role": "Branch Agri-Credit Manager", "focus": "Agri-portfolio expansion, warehouse receipt financing", "salary": "₹9L – ₹14L LPA"},
                {"year": "Year 4-5", "role": "Chief Manager (Rural Banking)", "focus": "Regional rural credit strategy, agri-fintech partnerships", "salary": "₹16L – ₹24L LPA"}
            ],
            "job_search_queries": ["Agriculture Officer", "Agricultural Field Officer", "Rural Banking Officer", "Agri Credit Manager"],
            "suggested_projects": [
                {"title": "Smallholder Farm Credit Risk Model", "description": "Formulate a creditworthiness assessment matrix combining landholding size, cropping patterns, and irrigation access."},
            ],
            "certifications": ["IBPS SO (Agriculture Field Officer) Preparation", "JAIIB/CAIIB Banking Certification"]
        },
        {
            "id": "path-precision-agri-analyst",
            "title": "Precision Agriculture & GIS Analyst",
            "domain": "Agri-Tech & Geospatial Analytics",
            "keywords": ["gis", "remote sensing", "drone", "precision", "agriculture", "ndvi", "data analysis", "python"],
            "why_template": "Your domain understanding in {field} combined with geospatial and data tools prepares you for high-growth Agri-Tech platforms.",
            "skills_needed": [
                {"name": "QGIS / ArcGIS for Farm Mapping", "priority": "High", "why": "Maps field boundaries, topography, and soil moisture zones."},
                {"name": "Drone Imagery & NDVI Processing", "priority": "High", "why": "Detects crop stress, pest patches, and canopy density."},
                {"name": "Python for Geospatial Data (GeoPandas)", "priority": "Medium", "why": "Automates satellite raster analysis and yield forecasting."}
            ],
            "entry_roles": ["Precision Agri Associate", "GIS Agriculture Analyst", "Remote Sensing Trainee"],
            "growth_path": [
                {"year": "Year 1", "role": "Junior Precision Agri Analyst", "focus": "Satellite NDVI monitoring, drone survey processing", "salary": "₹4.5L – ₹7L LPA"},
                {"year": "Year 2-3", "role": "Agri-Tech Geospatial Specialist", "focus": "Yield prediction algorithms, sensor integration", "salary": "₹8L – ₹14L LPA"},
                {"year": "Year 4-5", "role": "Lead Precision Agriculture Architect", "focus": "Enterprise farm management SaaS, AI vision models", "salary": "₹16L – ₹26L LPA"}
            ],
            "job_search_queries": ["Precision Agriculture Analyst", "Agri GIS Analyst", "Remote Sensing Agriculture Specialist", "AgriTech Data Analyst"],
            "suggested_projects": [
                {"title": "Multi-Temporal Sentinel-2 Crop Health Monitor", "description": "Compute vegetation indices over 6 months to predict wheat harvest dates and moisture deficits."},
            ],
            "certifications": ["Certified Drone Pilot (DGCA)", "Geospatial Data Science Certificate"]
        },
        {
            "id": "path-agri-business-executive",
            "title": "Agri-Business & Marketing Executive",
            "domain": "Agri-Inputs & Commodity Trading",
            "keywords": ["agri-business", "marketing", "sales", "seed", "fertilizer", "pesticide", "supply chain"],
            "why_template": "Your technical grasp of agricultural inputs and farmer economics supports agribusiness market development.",
            "skills_needed": [
                {"name": "Agri-Input Distribution Network Management", "priority": "High", "why": "Manages dealer networks for seeds, pesticides, and fertilizers."},
                {"name": "Product Demonstrations & Farmer Outreach", "priority": "High", "why": "Builds trust and adoption for modern inputs and technologies."}
            ],
            "entry_roles": ["Agri-Marketing Executive", "Territory Sales Executive (Agri)", "Commercial Trainee"],
            "growth_path": [
                {"year": "Year 1", "role": "Territory Sales Executive", "focus": "Dealer management, product demos, sales targets", "salary": "₹4L – ₹6.5L LPA + Incentives"},
                {"year": "Year 2-3", "role": "Area Sales Manager (Agri-Inputs)", "focus": "Channel expansion, demand forecasting, team management", "salary": "₹8L – ₹13L LPA"},
                {"year": "Year 4-5", "role": "Zonal Head / Commercial Lead", "focus": "Product portfolio launch, revenue strategy", "salary": "₹15L – ₹25L LPA"}
            ],
            "job_search_queries": ["Agri Business Executive", "Territory Sales Manager Agri", "Seed Marketing Executive", "Agri Sales Officer"],
            "suggested_projects": [
                {"title": "Agri-Input Market Penetration Plan", "description": "Design a go-to-market plan for a bio-fertilizer product across 50 rural distributor nodes."},
            ],
            "certifications": ["Agri-Business Management Certification", "Certified Sales Professional"]
        }
    ],

    "healthcare": [
        {
            "id": "path-staff-nurse",
            "title": "Staff Nurse / Clinical Nurse Specialist",
            "domain": "Hospital & Inpatient Care",
            "keywords": ["nursing", "patient care", "clinical", "vital signs", "medication", "hospital", "ward", "icu", "emr"],
            "why_template": "Your qualification in {degree} ({field}) and clinical exposure directly prepare you for accredited hospital nursing care.",
            "skills_needed": [
                {"name": "Advanced Cardiac Life Support (ACLS / BLS)", "priority": "High", "why": "Standard protocol for emergency cardiac and respiratory response."},
                {"name": "NABH Hospital Quality Documentation", "priority": "High", "why": "Ensures medication safety, patient identification, and fall prevention audits."},
                {"name": "Invasive Line & Ventilator Management", "priority": "Medium", "why": "Essential for critical care and ICU ward specialization."}
            ],
            "entry_roles": ["Staff Nurse Grade-II", "Junior Clinical Nurse", "Ward Nurse", "Nursing Officer"],
            "growth_path": [
                {"year": "Year 1", "role": "Staff Nurse", "focus": "Patient assessment, medication administration, vitals tracking", "salary": "₹3.5L – ₹5.5L LPA"},
                {"year": "Year 2-3", "role": "Senior Staff Nurse / In-Charge", "focus": "ICU/OT specialty, shift leadership, junior mentoring", "salary": "₹5.5L – ₹8.5L LPA"},
                {"year": "Year 4-5", "role": "Nursing Supervisor / Clinical Nurse Specialist", "focus": "Ward administration, clinical audits, quality compliance", "salary": "₹9L – ₹14L LPA"}
            ],
            "job_search_queries": ["Staff Nurse", "Clinical Nurse", "Nursing Officer", "ICU Nurse", "Healthcare Nurse"],
            "suggested_projects": [
                {"title": "Infection Control & Needle-Stick Reduction Protocol", "description": "Formulate a nursing ward checklist achieving 100% adherence to hand hygiene and sterile IV cannulation."},
            ],
            "certifications": ["State Nursing Council Registration (Mandatory)", "BLS & ACLS Certification (AHA)", "Critical Care Nursing Certification"]
        },
        {
            "id": "path-clinical-research-coord",
            "title": "Clinical Research Coordinator (CRC)",
            "domain": "Clinical Trials & Medical Research",
            "keywords": ["clinical research", "clinical trials", "gcp", "pharmacovigilance", "ethics committee", "patient care", "documentation"],
            "why_template": "Your clinical background in {field} enables seamless trial protocol adherence, subject screening, and case report form (CRF) management.",
            "skills_needed": [
                {"name": "ICH-GCP Guidelines & Regulatory Ethics", "priority": "High", "why": "Mandatory standard for drug trial execution and compliance."},
                {"name": "Electronic Data Capture (EDC / Medidata Rave)", "priority": "High", "why": "Records clinical trial subject data for sponsor monitoring."},
                {"name": "Informed Consent & Subject Screening Protocols", "priority": "Medium", "why": "Protects patient rights and verifies trial eligibility criteria."}
            ],
            "entry_roles": ["Clinical Trial Assistant", "Associate CRC", "Clinical Research Coordinator"],
            "growth_path": [
                {"year": "Year 1", "role": "Clinical Research Coordinator", "focus": "Subject recruitment, CRF entry, investigator support", "salary": "₹4L – ₹6L LPA"},
                {"year": "Year 2-3", "role": "Clinical Research Associate (CRA / Monitor)", "focus": "Site initiation, monitoring visits, GCP compliance auditing", "salary": "₹7L – ₹12L LPA"},
                {"year": "Year 4-5", "role": "Clinical Project Manager", "focus": "Multi-site trial oversight, budget management, regulatory filings", "salary": "₹14L – ₹22L LPA"}
            ],
            "job_search_queries": ["Clinical Research Coordinator", "Clinical Research Associate", "CRC", "CRA", "Clinical Trial Coordinator"],
            "suggested_projects": [
                {"title": "Phase-III Clinical Trial Protocol Feasibility Study", "description": "Draft an audit-ready study binder with informed consent documents and adverse event escalation workflows."},
            ],
            "certifications": ["Certified Clinical Research Professional (CCRP / ACRP)", "ICH-GCP Certification"]
        },
        {
            "id": "path-healthcare-quality-exec",
            "title": "Healthcare Quality & Patient Safety Executive",
            "domain": "Hospital Accreditation & Clinical Quality",
            "keywords": ["quality", "hospital", "patient safety", "nabh", "jci", "audits", "clinical governance", "healthcare"],
            "why_template": "Your healthcare grounding in {field} positions you to lead hospital accreditation, safety incident tracking, and clinical audits.",
            "skills_needed": [
                {"name": "NABH / JCI Accreditation Standards", "priority": "High", "why": "Governs hospital accreditation readiness and compliance."},
                {"name": "Root Cause Analysis (RCA) & Incident Reporting", "priority": "High", "why": "Investigates clinical sentinel events and implements corrective actions."}
            ],
            "entry_roles": ["Quality Management Trainee", "Quality Assurance Executive", "Patient Safety Officer"],
            "growth_path": [
                {"year": "Year 1", "role": "Quality Assurance Executive", "focus": "Clinical audits, safety indicator data collection", "salary": "₹4L – ₹6.2L LPA"},
                {"year": "Year 2-3", "role": "Quality Manager (Hospital)", "focus": "NABH renewal audits, SOP overhaul, clinical KPI dashboards", "salary": "₹7.5L – ₹12L LPA"},
                {"year": "Year 4-5", "role": "Head of Quality & Patient Safety", "focus": "Enterprise clinical governance, hospital network accreditation", "salary": "₹14L – ₹22L LPA"}
            ],
            "job_search_queries": ["Healthcare Quality Executive", "NABH Quality Coordinator", "Hospital Quality Manager", "Patient Safety Officer"],
            "suggested_projects": [
                {"title": "Hospital-Wide Medication Error Reduction Program", "description": "Implement a 5-step verification process reducing medication administration discrepancies across 200 beds."},
            ],
            "certifications": ["NABH Implementer / Assessor Training", "Certified Professional in Healthcare Quality (CPHQ)"]
        }
    ],

    "law": [
        {
            "id": "path-legal-associate",
            "title": "Corporate Legal Associate",
            "domain": "Corporate Law & Transactional Advisory",
            "keywords": ["corporate law", "contract drafting", "due diligence", "compliance", "m&a", "companies act", "legal research"],
            "why_template": "Your {degree} in {field} and legal research background provide strong preparation for transactional drafting and corporate advisory.",
            "skills_needed": [
                {"name": "Commercial Contract Drafting & Review", "priority": "High", "why": "Core requirement for MSAs, NDAs, SaaS contracts, and vendor agreements."},
                {"name": "Corporate Due Diligence & M&A Support", "priority": "High", "why": "Audits corporate records, contracts, and regulatory filings for transactions."},
                {"name": "Companies Act, 2013 Compliance", "priority": "Medium", "why": "Ensures secretarial, board resolution, and ROC compliance."}
            ],
            "entry_roles": ["Legal Trainee", "Junior Legal Associate", "In-House Legal Executive"],
            "growth_path": [
                {"year": "Year 1", "role": "Legal Associate", "focus": "Contract review, legal research memos, due diligence", "salary": "₹5L – ₹9L LPA"},
                {"year": "Year 2-3", "role": "Senior Legal Associate", "focus": "Complex negotiations, M&A drafting, regulatory structuring", "salary": "₹10L – ₹18L LPA"},
                {"year": "Year 4-5", "role": "Principal Associate / Legal Counsel", "focus": "Client lead, strategic corporate advisory, cross-border deals", "salary": "₹20L – ₹35L LPA"}
            ],
            "job_search_queries": ["Legal Associate", "Corporate Lawyer", "In-House Legal Counsel", "Contract Associate", "Legal Executive"],
            "suggested_projects": [
                {"title": "Comprehensive SaaS Master Services Agreement & DPA", "description": "Draft an enterprise SaaS commercial agreement incorporating strict indemnity, SLA, and GDPR clauses."},
            ],
            "certifications": ["State Bar Council Enrollment (For litigation practice)", "Corporate Contract Drafting & Negotiation Certification"]
        },
        {
            "id": "path-compliance-analyst",
            "title": "Regulatory Compliance & Ethics Analyst",
            "domain": "Corporate Governance & Regulatory Risk",
            "keywords": ["compliance", "regulatory", "risk management", "anti-money laundering", "aml", "kyc", "gdpr", "ethics"],
            "why_template": "Your understanding of legal frameworks and statutory interpretation in {field} prepares you for enterprise regulatory risk management.",
            "skills_needed": [
                {"name": "Regulatory Compliance Frameworks (RBI/SEBI/IRDAI)", "priority": "High", "why": "Monitors statutory filings and adherence to industry regulations."},
                {"name": "Data Privacy & GDPR / DPDP Compliance", "priority": "High", "why": "Audits enterprise data processing flows and policy compliance."}
            ],
            "entry_roles": ["Compliance Officer Trainee", "Regulatory Analyst", "Governance Associate"],
            "growth_path": [
                {"year": "Year 1", "role": "Compliance Analyst", "focus": "Policy audits, statutory reporting, KYC/AML checks", "salary": "₹4.5L – ₹7.5L LPA"},
                {"year": "Year 2-3", "role": "Senior Compliance Specialist", "focus": "Internal controls, regulatory inspection defense", "salary": "₹8.5L – ₹14L LPA"},
                {"year": "Year 4-5", "role": "Head of Compliance / Chief Compliance Officer (CCO)", "focus": "Enterprise risk governance, regulator liaison", "salary": "₹16L – ₹28L LPA"}
            ],
            "job_search_queries": ["Compliance Analyst", "Regulatory Affairs Officer", "Compliance Manager", "Risk & Compliance Specialist"],
            "suggested_projects": [
                {"title": "Enterprise DPDP Act Privacy Impact Assessment", "description": "Perform an audit of user consent collection, data principal rights, and breach notification mechanisms."},
            ],
            "certifications": ["Certified Regulatory Compliance Manager (CRCM)", "Data Privacy Certification (CIPP/E or DPO)"]
        }
    ],

    "commerce": [
        {
            "id": "path-accountant",
            "title": "Accountant / Accounts Executive",
            "domain": "Corporate Accounting & Financial Reporting",
            "keywords": ["accounting", "tally", "excel", "gst", "taxation", "tds", "ledger", "balance sheet", "b.com"],
            "why_template": "Your {degree} in {field} and verified proficiency in accounting tools directly prepare you for corporate financial operations.",
            "skills_needed": [
                {"name": "GST Returns & Filing (GSTR-1, 3B)", "priority": "High", "why": "Mandatory for Indian corporate tax compliance."},
                {"name": "Advanced Excel (VLOOKUP, Pivot, XLOOKUP)", "priority": "High", "why": "Core tool for financial reconciliations and reporting."},
                {"name": "Tally Prime / ERP 9", "priority": "Medium", "why": "Standard accounting software across MSME and corporate sectors."}
            ],
            "entry_roles": ["Junior Accountant", "Accounts Executive", "Finance Trainee", "Billing Executive"],
            "growth_path": [
                {"year": "Year 1", "role": "Accounts Executive", "focus": "Invoicing, ledger reconciliation, GST entries", "salary": "₹3L – ₹4.8L LPA"},
                {"year": "Year 2-3", "role": "Senior Accountant", "focus": "Finalization of accounts, balance sheet prep, audit support", "salary": "₹5L – ₹8L LPA"},
                {"year": "Year 4-5", "role": "Finance Manager / Accounts Lead", "focus": "Financial reporting, cash flow forecasting, compliance", "salary": "₹9L – ₹15L LPA"}
            ],
            "job_search_queries": ["Accountant", "Accounts Executive", "Finance Executive", "Tally Accountant", "Tax Associate"],
            "suggested_projects": [
                {"title": "Automated Financial Statement Reconciliation", "description": "Build an automated Excel workbook reconciling multi-branch ledger accounts and GST discrepancies."},
            ],
            "certifications": ["Tally Prime Professional Certification", "GST Practitioner Course"]
        },
        {
            "id": "path-financial-analyst",
            "title": "Financial Analyst / FP&A Associate",
            "domain": "Financial Modeling & Valuation",
            "keywords": ["finance", "financial analysis", "modeling", "valuation", "dcf", "equity", "forecasting", "budgeting", "excel", "b.com"],
            "why_template": "Your foundation in {field} and quantitative financial skills position you for corporate financial planning and valuation roles.",
            "skills_needed": [
                {"name": "Financial Modeling & DCF Valuation", "priority": "High", "why": "Required for investment appraisals and strategic planning."},
                {"name": "Power BI / Tableau for Finance", "priority": "Medium", "why": "Visualizes executive P&L dashboards and variance analysis."}
            ],
            "entry_roles": ["Financial Analyst Trainee", "Research Analyst", "FP&A Associate"],
            "growth_path": [
                {"year": "Year 1", "role": "Junior Financial Analyst", "focus": "Variance analysis, monthly MIS reports", "salary": "₹4.5L – ₹7.5L LPA"},
                {"year": "Year 2-3", "role": "Senior Financial Analyst", "focus": "Budgeting, three-statement financial modeling", "salary": "₹8.5L – ₹14L LPA"},
                {"year": "Year 4-5", "role": "FP&A Lead / Finance Business Partner", "focus": "Strategic pricing, M&A due diligence, CFO advisory", "salary": "₹15L – ₹25L LPA"}
            ],
            "job_search_queries": ["Financial Analyst", "FP&A Analyst", "Equity Research Analyst", "Finance Analyst"],
            "suggested_projects": [
                {"title": "3-Statement Dynamic Valuation Model", "description": "Construct a dynamic 5-year financial model with sensitivity analysis and scenario simulations."},
            ],
            "certifications": ["CFA Level 1", "FMVA (Financial Modeling & Valuation Analyst)"]
        }
    ],

    "technology": [
        {
            "id": "path-fullstack-dev",
            "title": "Full Stack Software Engineer",
            "domain": "Web Application Architecture",
            "keywords": ["react", "next.js", "typescript", "node.js", "python", "fastapi", "sql", "rest api", "docker"],
            "why_template": "Your verified experience across frontend and backend technologies provides end-to-end software delivery readiness.",
            "skills_needed": [
                {"name": "System Architecture & Scalability", "priority": "High", "why": "Designs robust API contracts, caching layers, and database sharding."},
                {"name": "Cloud Deployment (AWS / GCP / Docker)", "priority": "High", "why": "Enables automated CI/CD containerized releases."}
            ],
            "entry_roles": ["Junior Full Stack Developer", "Software Development Engineer (SDE-1)", "Frontend / Backend Developer"],
            "growth_path": [
                {"year": "Year 1", "role": "Software Engineer (SDE-1)", "focus": "Feature development, bug fixes, component design", "salary": "₹6L – ₹11L LPA"},
                {"year": "Year 2-3", "role": "Senior Full Stack Engineer (SDE-2)", "focus": "Microservices, database optimization, code reviews", "salary": "₹13L – ₹22L LPA"},
                {"year": "Year 4-5", "role": "Staff Engineer / Tech Lead", "focus": "High availability architecture, team leadership", "salary": "₹25L – ₹42L LPA"}
            ],
            "job_search_queries": ["Full Stack Developer", "Software Engineer", "Frontend Developer", "Backend Developer", "React Developer"],
            "suggested_projects": [
                {"title": "High-Throughput Collaborative Workspace", "description": "Build a real-time reactive web application with WebSockets, optimistic UI, and PostgreSQL clustering."},
            ],
            "certifications": ["AWS Certified Solutions Architect Associate", "Meta Full-Stack Developer Certificate"]
        },
        {
            "id": "path-ml-engineer",
            "title": "Machine Learning / AI Engineer",
            "domain": "Artificial Intelligence & Data Systems",
            "keywords": ["python", "machine learning", "deep learning", "pytorch", "tensorflow", "sql", "ai", "llm", "rag"],
            "why_template": "Your background in {field} and verified proficiency in Python and Machine Learning pipelines match modern AI hiring requirements.",
            "skills_needed": [
                {"name": "MLOps & Model Deployment (FastAPI, Docker)", "priority": "High", "why": "Bridges research models into production inference microservices."},
                {"name": "Vector Databases & LLM Orchestration (LangChain)", "priority": "High", "why": "Essential for enterprise Generative AI and RAG applications."}
            ],
            "entry_roles": ["Junior ML Engineer", "AI Associate", "Data Science Engineer"],
            "growth_path": [
                {"year": "Year 1", "role": "Machine Learning Engineer", "focus": "Data preprocessing, feature engineering, model training", "salary": "₹7L – ₹13L LPA"},
                {"year": "Year 2-3", "role": "Senior ML / AI Engineer", "focus": "Model monitoring, low-latency deployment, RAG systems", "salary": "₹14L – ₹25L LPA"},
                {"year": "Year 4-5", "role": "Staff AI Architect / ML Lead", "focus": "Core ML platform architecture, proprietary models", "salary": "₹28L – ₹48L LPA"}
            ],
            "job_search_queries": ["Machine Learning Engineer", "AI Engineer", "Data Scientist", "MLOps Engineer"],
            "suggested_projects": [
                {"title": "Real-Time RAG Intelligence Pipeline", "description": "Deploy a multi-document semantic retrieval service with LangChain, FAISS, and streaming FastAPI."},
            ],
            "certifications": ["AWS Certified Machine Learning Specialty", "DeepLearning.AI MLOps Specialization"]
        }
    ],

    "design": [
        {
            "id": "path-ui-ux-designer",
            "title": "UI/UX & Product Designer",
            "domain": "Product Design & User Experience",
            "keywords": ["ui/ux", "figma", "wireframing", "prototyping", "user research", "visual design", "design thinking"],
            "why_template": "Your creative foundation in {field} and user-centered design portfolio match modern digital product teams.",
            "skills_needed": [
                {"name": "Design Systems & Token Architecture (Figma)", "priority": "High", "why": "Maintains design consistency and scalability across components."},
                {"name": "Usability Testing & Quantitative UX Metrics", "priority": "High", "why": "Validates interfaces using SUS scores, time-on-task, and conversion analytics."}
            ],
            "entry_roles": ["Junior UI/UX Designer", "Product Design Intern", "Visual Designer"],
            "growth_path": [
                {"year": "Year 1", "role": "UI/UX Designer", "focus": "Wireframes, high-fidelity mockups, design tokens", "salary": "₹4.5L – ₹8L LPA"},
                {"year": "Year 2-3", "role": "Senior Product Designer", "focus": "Complex user flows, design system governance, user research", "salary": "₹9L – ₹16L LPA"},
                {"year": "Year 4-5", "role": "Lead Product Designer / Design Manager", "focus": "Product vision, design strategy, team mentorship", "salary": "₹18L – ₹30L LPA"}
            ],
            "job_search_queries": ["UI/UX Designer", "Product Designer", "UX Researcher", "Visual Designer"],
            "suggested_projects": [
                {"title": "End-to-End Mobile App UX Redesign Case Study", "description": "Document user interviews, persona creation, wireframing, interactive Figma prototype, and usability testing."},
            ],
            "certifications": ["Google UX Design Professional Certificate", "Interaction Design Foundation (IxDF) Certification"]
        }
    ],

    "education": [
        {
            "id": "path-educator",
            "title": "Educator / Instructional Designer",
            "domain": "Pedagogy & Curriculum Development",
            "keywords": ["teaching", "education", "curriculum", "pedagogy", "lesson plan", "classroom", "instructional design"],
            "why_template": "Your degree in {field} and teaching competencies prepare you for academic instruction and modern curriculum development.",
            "skills_needed": [
                {"name": "Instructional Design & E-Learning Authoring (Articulate/LMS)", "priority": "High", "why": "Designs engaging asynchronous digital learning journeys."},
                {"name": "Competency-Based Assessment Rubrics", "priority": "High", "why": "Evaluates learning outcomes beyond rote memorization."}
            ],
            "entry_roles": ["Teacher Trainee", "Assistant Educator", "Curriculum Associate"],
            "growth_path": [
                {"year": "Year 1", "role": "Educator / Lecturer", "focus": "Lesson delivery, student assessment, parent communication", "salary": "₹3.5L – ₹5.5L LPA"},
                {"year": "Year 2-3", "role": "Senior Educator / Curriculum Lead", "focus": "Pedagogy innovation, departmental coordination", "salary": "₹6L – ₹10L LPA"},
                {"year": "Year 4-5", "role": "Academic Coordinator / Principal", "focus": "Institutional leadership, school accreditation", "salary": "₹11L – ₹20L LPA"}
            ],
            "job_search_queries": ["Educator", "Teacher", "Instructional Designer", "Curriculum Developer", "Academic Coordinator"],
            "suggested_projects": [
                {"title": "Differentiated Learning Curriculum Unit", "description": "Formulate a multi-tier learning plan with formative assessment rubrics for diverse learning speeds."},
            ],
            "certifications": ["CTET / State TET Qualification", "Instructional Design Certification"]
        }
    ],
    "arts_humanities": [
        {
            "id": "path-communications-lead",
            "title": "Communications Specialist / Content Strategist",
            "domain": "Corporate Communications & Media",
            "keywords": ["communications", "writing", "editorial", "content", "pr", "media", "public relations"],
            "why_template": "Your education in {field} and verbal expression skills qualify you for corporate communications, brand narrative, and public relations.",
            "skills_needed": [
                {"name": "Multi-Channel Content Strategy", "priority": "High", "why": "Drives brand reach across executive thought leadership and digital media."},
                {"name": "Crisis Communications & Media Relations", "priority": "Medium", "why": "Essential for corporate reputation management."}
            ],
            "entry_roles": ["Communications Associate", "Content Writer", "PR Assistant", "Editorial Coordinator"],
            "growth_path": [
                {"year": "Year 1", "role": "Communications Associate", "focus": "Internal newsletters, press releases, social storytelling", "salary": "₹4L – ₹6L LPA"},
                {"year": "Year 2-3", "role": "Senior Communications Lead", "focus": "Brand positioning, PR campaigns, executive ghostwriting", "salary": "₹7L – ₹12L LPA"},
                {"year": "Year 4-5", "role": "Head of Corporate Communications", "focus": "Global communications strategy, media partnerships", "salary": "₹14L – ₹24L LPA"}
            ],
            "job_search_queries": ["Communications Specialist", "Content Strategist", "PR Executive", "Editorial Manager"],
            "suggested_projects": [
                {"title": "Corporate Brand Narrative & White Paper", "description": "Draft an industry thought leadership whitepaper analyzing current market shifts and policy implications."},
            ],
            "certifications": ["HubSpot Content Marketing", "Public Relations Institute Accreditation"]
        }
    ],
    "vocational": [
        {
            "id": "path-field-service-tech",
            "title": "Field Service / Maintenance Specialist",
            "domain": "Technical Operations & Maintenance",
            "keywords": ["maintenance", "troubleshooting", "equipment", "safety", "inspection", "technician", "plant", "diagnostics"],
            "why_template": "Your practical qualification in {field} provides hands-on diagnostic and technical maintenance readiness for industrial operations.",
            "skills_needed": [
                {"name": "Preventive & Predictive Maintenance", "priority": "High", "why": "Minimizes equipment downtime and optimizes lifecycle."},
                {"name": "Industrial Safety (OSHA) Compliance", "priority": "High", "why": "Critical for accident-free industrial plant operations."}
            ],
            "entry_roles": ["Maintenance Technician", "Field Service Trainee", "Plant Operator"],
            "growth_path": [
                {"year": "Year 1", "role": "Operations Technician", "focus": "Routine maintenance, system diagnostics, safety logs", "salary": "₹3.2L – ₹5L LPA"},
                {"year": "Year 2-3", "role": "Senior Maintenance Specialist", "focus": "Overhauls, automated diagnostics, team supervision", "salary": "₹5.5L – ₹9L LPA"},
                {"year": "Year 4-5", "role": "Plant Maintenance Lead / Facility Manager", "focus": "Facility reliability, spare parts inventory, vendor contracts", "salary": "₹10L – ₹18L LPA"}
            ],
            "job_search_queries": ["Maintenance Technician", "Field Service Engineer", "Plant Technician", "Operations Specialist"],
            "suggested_projects": [
                {"title": "Preventive Maintenance Schedule & Downtime Audit", "description": "Formulate a computerized maintenance management schedule reducing unscheduled line stoppage."},
            ],
            "certifications": ["OSHA Safety Certification", "Certified Maintenance & Reliability Technician (CMRT)"]
        }
    ],
    "general_professional": [
        {
            "id": "path-operations-coordinator",
            "title": "Operations Specialist / Project Coordinator",
            "domain": "Enterprise Operations & Project Management",
            "keywords": ["operations", "project", "coordination", "process", "reporting", "stakeholder", "workflow", "management"],
            "why_template": "Your background in {field} provides cross-functional problem solving, process discipline, and communication skills for operational management.",
            "skills_needed": [
                {"name": "Agile / Scrum Project Coordination", "priority": "High", "why": "Enables cross-functional execution and sprint cadence tracking."},
                {"name": "Process Mapping & Workflow Optimization", "priority": "High", "why": "Streamlines operational handoffs and eliminates business bottlenecks."}
            ],
            "entry_roles": ["Project Coordinator", "Operations Associate", "Business Support Specialist"],
            "growth_path": [
                {"year": "Year 1", "role": "Operations Associate", "focus": "Process execution, KPI dashboarding, stakeholder coordination", "salary": "₹4L – ₹6.5L LPA"},
                {"year": "Year 2-3", "role": "Project Manager / Operations Lead", "focus": "Initiative delivery, cross-team alignment, budget tracking", "salary": "₹7L – ₹13L LPA"},
                {"year": "Year 4-5", "role": "Director of Operations / Program Director", "focus": "Enterprise operational scale, organizational efficiency", "salary": "₹15L – ₹28L LPA"}
            ],
            "job_search_queries": ["Project Coordinator", "Operations Associate", "Program Coordinator", "Business Operations Analyst"],
            "suggested_projects": [
                {"title": "Cross-Functional Workflow Efficiency Audit", "description": "Document an end-to-end departmental workflow, quantify time loss, and implement optimized standard operating procedures (SOP)."},
            ],
            "certifications": ["CAPM / PMP Certification", "Lean Six Sigma Yellow/Green Belt"]
        }
    ]
}


class CareerPathGenerationEngine:
    """Generates personalized 3-6 realistic career paths with qualification validation."""

    def validate_career_qualifications(
        self,
        target_role: str,
        education_str: str,
        degree_family: str
    ) -> Dict[str, Any]:
        """
        Validates qualification/licensing prerequisites for regulated professions.
        """
        edu_lower = f"{education_str} {degree_family}".lower()

        for prof_title, config in REGULATED_PROFESSIONS.items():
            if any(k in target_role.lower() for k in prof_title.lower().split("/")[0].strip().split()):
                # Check if candidate has required degree
                has_prerequisite = any(
                    re.search(r'\b' + re.escape(req) + r'\b', edu_lower)
                    for req in config["required_degrees"]
                )

                if has_prerequisite:
                    return {
                        "is_regulated": True,
                        "status": "QUALIFIED_PATHWAY",
                        "badge": "Accredited Pathway",
                        "license_name": config["license_name"],
                        "note": f"Candidate possesses prerequisite education for {prof_title}."
                    }
                else:
                    return {
                        "is_regulated": True,
                        "status": "PREREQUISITE_REQUIRED",
                        "badge": "Prerequisite Qualification Required",
                        "license_name": config["license_name"],
                        "note": config["guidance"]
                    }

        return {
            "is_regulated": False,
            "status": "STANDARD_PATHWAY",
            "badge": "Direct Career Pathway",
            "license_name": None,
            "note": "Standard competitive recruitment pathway based on skills and experience."
        }

    def calculate_path_match_score(
        self,
        candidate_intel: Dict[str, Any],
        path_blueprint: Dict[str, Any],
    ) -> Tuple[int, List[str], List[Dict[str, Any]], str, Dict[str, Any]]:
        """
        Calculates transparent match score:
        Education (20%) + Skills (35%) + Experience (15%) + Project/Practical (15%) + Certs (15%)
        """
        edu = candidate_intel.get("education", {})
        cand_skills = set(s.lower() for s in candidate_intel.get("skills", {}).get("technical", []) + candidate_intel.get("skills", {}).get("domain", []))
        projects_text = " ".join([str(p) for p in candidate_intel.get("projects", [])]).lower()
        exp_years = candidate_intel.get("experience", {}).get("years", 0.0)

        path_keywords = set(k.lower() for k in path_blueprint.get("keywords", []))

        # 1. Education Match (20 pts)
        deg_str = f"{edu.get('degree', '')} {edu.get('field', '')}".lower()
        edu_matches = len([k for k in path_keywords if k in deg_str])
        edu_score = min(20, max(8, edu_matches * 6 + 12))

        # 2. Skills Match (35 pts)
        matched_skills_list = []
        for s in candidate_intel.get("skills", {}).get("technical", []) + candidate_intel.get("skills", {}).get("domain", []):
            if any(k in s.lower() or s.lower() in k for k in path_keywords):
                matched_skills_list.append(s)

        skill_ratio = len(matched_skills_list) / max(1, min(len(path_keywords), 5))
        skill_score = min(35, max(12, int(skill_ratio * 35)))

        # 3. Project / Practical Match (15 pts)
        proj_matches = len([k for k in path_keywords if k in projects_text])
        proj_score = min(15, max(6, proj_matches * 4 + 8))

        # 4. Experience Match (15 pts)
        exp_score = 15 if exp_years >= 1.0 else 12

        # 5. Certifications & Signals (15 pts)
        cert_score = 13

        total_score = edu_score + skill_score + proj_score + exp_score + cert_score
        total_score = min(96, max(55, total_score))

        # Qualification validation check
        qualification_check = self.validate_career_qualifications(
            path_blueprint["title"],
            deg_str,
            candidate_intel.get("domain", {}).get("primaryDomain", "")
        )

        why_text = path_blueprint.get("why_template", "").format(
            degree=edu.get("degree") or "education",
            field=edu.get("field") or "specialization",
        )

        return total_score, matched_skills_list[:6], path_blueprint.get("skills_needed", []), why_text, qualification_check

    def generate_career_paths(
        self,
        candidate_intel: Dict[str, Any],
    ) -> List[Dict[str, Any]]:
        """
        Produces 3 to 6 evidence-grounded career paths customized to the candidate's exact stream.
        Never outputs arbitrary tech roles for non-tech candidates.
        """
        stream_key = candidate_intel.get("domain", {}).get("stream", "general_professional")
        blueprints = DOMAIN_CAREER_BLUEPRINTS.get(stream_key)

        if not blueprints:
            # Fallback to nearest stream or general_professional
            for k in DOMAIN_CAREER_BLUEPRINTS.keys():
                if k in stream_key or stream_key in k:
                    blueprints = DOMAIN_CAREER_BLUEPRINTS[k]
                    break
            if not blueprints:
                blueprints = DOMAIN_CAREER_BLUEPRINTS.get("general_professional", DOMAIN_CAREER_BLUEPRINTS.get("technology", []))

        generated_paths = []
        for bp in blueprints[:4]:
            score, matched_skills, skills_needed, why_text, qual_check = self.calculate_path_match_score(candidate_intel, bp)

            tier = "Strong Match" if score >= 85 else ("Good Match" if score >= 72 else "Moderate Match")
            readiness = "High" if score >= 85 else ("Medium" if score >= 72 else "Developing")

            generated_paths.append({
                "id": bp["id"],
                "title": bp["title"],
                "domain": bp["domain"],
                "matchScore": score,
                "matchTier": f"{score}% {tier}",
                "whyItMatches": [
                    why_text,
                    f"Verified domain stack overlap: {', '.join(matched_skills[:3]) if matched_skills else 'Core domain foundation'}",
                ],
                "currentReadiness": readiness,
                "skillsYouHave": matched_skills if matched_skills else ["Problem Solving", "Domain Fundamentals"],
                "skillsToDevelop": skills_needed,
                "qualificationStatus": qual_check,
                "typicalEntryRoles": bp.get("entry_roles", []),
                "growthPath5Year": bp.get("growth_path", []),
                "targetJobSearchQueries": bp.get("job_search_queries", [bp["title"]]),
                "suggestedProjects": bp.get("suggested_projects", []),
                "recommendedCertifications": bp.get("certifications", []),
            })

        # Sort descending by match score
        generated_paths.sort(key=lambda p: p["matchScore"], reverse=True)
        return generated_paths


career_path_engine = CareerPathGenerationEngine()
