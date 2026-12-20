"""
Idempotently expand the `job-description` template category from 25 -> 100+
genuinely distinct, structured, editable Job Description templates inside
`backend/career_iq.db` (`templates_catalog`).
"""

import json
import sqlite3
import uuid
from datetime import datetime, timezone
from pathlib import Path

DB_PATH = Path(__file__).resolve().parent.parent / "career_iq.db"

LAYOUTS = [
    ("single-column", "Single Column Structured", "left"),
    ("two-column-left", "Left Sidebar Overview", "left"),
    ("header-band", "Executive Header Band", "center"),
    ("grid-modular", "Modular Requirements Grid", "left"),
    ("two-column-right", "Right Metadata Rail", "left"),
]

PALETTES = [
    {"primary": "#174C3C", "accent": "#2E7D63", "surface": "#FFFFFF", "muted": "#F4F7F5", "text": "#18221E"},
    {"primary": "#1E3A5F", "accent": "#3B6FA0", "surface": "#FFFFFF", "muted": "#F2F6FA", "text": "#18212C"},
    {"primary": "#334155", "accent": "#64748B", "surface": "#FFFFFF", "muted": "#F4F6F8", "text": "#1E293B"},
    {"primary": "#5F4A8B", "accent": "#7966A0", "surface": "#FFFFFF", "muted": "#F6F3FA", "text": "#28252D"},
    {"primary": "#6D001A", "accent": "#9A3348", "surface": "#FFFFFF", "muted": "#FAF3F5", "text": "#27181C"},
]

ROLES = [
    # Software Engineering
    ("Staff Frontend Engineer", "Software Engineering", "Technology", "Senior", "React, TypeScript, Web Performance, Design Systems"),
    ("Backend Platform Engineer", "Software Engineering", "Technology", "Mid-Level", "Go, Python, PostgreSQL, Distributed Systems"),
    ("Full Stack Product Engineer", "Software Engineering", "Technology", "Mid-Level", "Next.js, Node.js, TypeScript, SQL"),
    ("Android Mobile Engineer", "Software Engineering", "Technology", "Mid-Level", "Kotlin, Jetpack Compose, Coroutines, CI/CD"),
    ("iOS Mobile Engineer", "Software Engineering", "Technology", "Mid-Level", "Swift, SwiftUI, Core Data, XCTest"),
    ("Java Microservices Developer", "Software Engineering", "Technology", "Mid-Level", "Java 21, Spring Boot, Kafka, Docker"),
    ("Embedded Systems Engineer", "Software Engineering", "Core Engineering", "Mid-Level", "C, C++, RTOS, SPI/I2C, Firmware Debugging"),
    ("QA Automation Engineer", "Software Engineering", "Technology", "Mid-Level", "Playwright, Selenium, Pytest, API Testing"),
    ("SDET — Reliability Testing", "Software Engineering", "Technology", "Senior", "Test Architecture, Performance Testing, CI/CD"),
    ("API Integration Engineer", "Software Engineering", "Technology", "Mid-Level", "REST, GraphQL, OpenAPI, OAuth 2.0"),
    ("Database Reliability Engineer", "Software Engineering", "Technology", "Senior", "PostgreSQL, Replication, Query Tuning, Backup"),
    ("Systems Architect", "Software Engineering", "Technology", "Lead", "Architecture, High Availability, Event-Driven Systems"),
    # AI & Data
    ("Applied AI Engineer", "AI & Data", "Artificial Intelligence", "Mid-Level", "LLMs, RAG, Python, Evaluation Pipelines"),
    ("Machine Learning Engineer", "AI & Data", "Artificial Intelligence", "Mid-Level", "PyTorch, Scikit-learn, Feature Stores, MLOps"),
    ("Computer Vision Engineer", "AI & Data", "Artificial Intelligence", "Senior", "OpenCV, PyTorch, Object Detection, ONNX"),
    ("NLP Research Engineer", "AI & Data", "Artificial Intelligence", "Senior", "Transformers, Fine-Tuning, Tokenization, Benchmarks"),
    ("MLOps Platform Engineer", "AI & Data", "Artificial Intelligence", "Senior", "MLflow, Kubeflow, Docker, Model Monitoring"),
    ("Senior Data Scientist", "AI & Data", "Data & Analytics", "Senior", "Statistics, Experimentation, Python, Causal Inference"),
    ("Data Analyst — Product", "AI & Data", "Data & Analytics", "Entry-Level", "SQL, Tableau, Cohort Analysis, Python"),
    ("Business Intelligence Analyst", "AI & Data", "Data & Analytics", "Mid-Level", "Power BI, DAX, SQL, Data Modeling"),
    ("Analytics Engineer", "AI & Data", "Data & Analytics", "Mid-Level", "dbt, Snowflake, SQL, Semantic Layers"),
    ("Data Platform Engineer", "AI & Data", "Data & Analytics", "Senior", "Apache Spark, Airflow, Kafka, Lakehouse"),
    ("Quantitative Analyst", "AI & Data", "Finance", "Senior", "Stochastic Modeling, Python, SQL, Risk Metrics"),
    ("Data Governance Specialist", "AI & Data", "Data & Analytics", "Mid-Level", "Data Quality, Lineage, Privacy, Catalogs"),
    # Cloud, DevOps & Security
    ("AWS Cloud Solutions Engineer", "Cloud & DevOps", "Cloud Computing", "Mid-Level", "AWS, IAM, VPC, Terraform, Lambda"),
    ("Azure Cloud Architect", "Cloud & DevOps", "Cloud Computing", "Senior", "Azure, AKS, Bicep, Hybrid Networking"),
    ("Google Cloud Platform Engineer", "Cloud & DevOps", "Cloud Computing", "Mid-Level", "GCP, GKE, BigQuery, Cloud Run"),
    ("Kubernetes Platform Engineer", "Cloud & DevOps", "Cloud Computing", "Senior", "Kubernetes, Helm, ArgoCD, Service Mesh"),
    ("Site Reliability Engineer", "Cloud & DevOps", "Cloud Computing", "Senior", "SLOs, Observability, Incident Response, Linux"),
    ("DevSecOps Engineer", "Security", "Cybersecurity", "Senior", "SAST/DAST, Supply Chain Security, Containers"),
    ("SOC Analyst — Tier 2", "Security", "Cybersecurity", "Mid-Level", "SIEM, Threat Hunting, Incident Triage, EDR"),
    ("Application Security Engineer", "Security", "Cybersecurity", "Senior", "OWASP, Threat Modeling, Code Review, Auth"),
    ("Cloud Security Engineer", "Security", "Cybersecurity", "Senior", "CSPM, Zero Trust, KMS, Cloud Auditing"),
    ("Penetration Tester", "Security", "Cybersecurity", "Mid-Level", "Burp Suite, Red Teaming, Network Security"),
    ("Network Infrastructure Engineer", "Cloud & DevOps", "Technology", "Mid-Level", "BGP, OSPF, Firewalls, Load Balancers"),
    # Product & Design
    ("Senior Product Manager", "Product", "Product Management", "Senior", "Roadmaps, Discovery, Metrics, Stakeholder Alignment"),
    ("Associate Product Manager", "Product", "Product Management", "Entry-Level", "PRDs, User Research, SQL, Agile"),
    ("Technical Program Manager", "Product", "Management", "Senior", "Cross-Team Delivery, Risk Tracking, Architecture"),
    ("Product Designer — SaaS", "Design", "Design & Creative", "Mid-Level", "Figma, Interaction Design, Design Systems, Prototyping"),
    ("UX Researcher", "Design", "Design & Creative", "Mid-Level", "Usability Testing, Interviews, Synthesis, Surveys"),
    ("Visual Brand Designer", "Design", "Design & Creative", "Mid-Level", "Brand Identity, Typography, Motion, Illustration"),
    ("Design Systems Lead", "Design", "Design & Creative", "Lead", "Tokens, Accessibility, Component Governance, Figma"),
    ("Motion Graphics Designer", "Design", "Design & Creative", "Mid-Level", "After Effects, Lottie, Visual Storytelling"),
    # Business, Finance & Operations
    ("Financial Analyst — FP&A", "Finance", "Finance", "Mid-Level", "Financial Modeling, Forecasting, Excel, Variance"),
    ("Chartered Accountant — Audit", "Finance", "Finance", "Mid-Level", "IFRS, Ind AS, Statutory Audit, Controls"),
    ("Investment Banking Analyst", "Finance", "Finance", "Entry-Level", "Valuation, DCF, M&A, Pitch Decks"),
    ("Business Analyst — Strategy", "Business", "Consulting", "Mid-Level", "Market Sizing, SQL, Executive Reporting"),
    ("Management Consultant", "Business", "Consulting", "Mid-Level", "Problem Structuring, Operations, Client Delivery"),
    ("Operations Manager", "Operations", "Operations", "Senior", "Process Optimization, KPIs, Vendor Management"),
    ("Supply Chain Analyst", "Operations", "Logistics", "Mid-Level", "Demand Planning, ERP, Inventory Analytics"),
    ("Procurement Specialist", "Operations", "Operations", "Mid-Level", "Contract Negotiation, RFPs, Cost Analysis"),
    # Sales, Marketing & HR
    ("Enterprise Account Executive", "Sales", "Sales", "Senior", "SaaS Sales, Pipeline, Negotiation, CRM"),
    ("Business Development Representative", "Sales", "Sales", "Entry-Level", "Outbound Prospecting, Qualification, HubSpot"),
    ("Customer Success Manager", "Sales", "Customer Success", "Mid-Level", "Onboarding, Retention, QBRs, Renewals"),
    ("Performance Marketing Manager", "Marketing", "Marketing", "Mid-Level", "Paid Search, Meta Ads, Attribution, Analytics"),
    ("Content Marketing Strategist", "Marketing", "Marketing", "Mid-Level", "SEO, Editorial Planning, Copywriting, Analytics"),
    ("Product Marketing Manager", "Marketing", "Marketing", "Senior", "Positioning, Messaging, Launches, Enablement"),
    ("Technical Recruiter", "Human Resources", "Human Resources", "Mid-Level", "Sourcing, Pipeline, Structured Hiring, ATS"),
    ("People Operations Partner", "Human Resources", "Human Resources", "Mid-Level", "HRIS, Employee Experience, Policy, Compliance"),
    ("Learning & Development Lead", "Human Resources", "Human Resources", "Senior", "Curriculum Design, Facilitation, Coaching"),
    # Core Engineering, Healthcare, Legal & Education
    ("Mechanical Design Engineer", "Core Engineering", "Manufacturing", "Mid-Level", "SolidWorks, CAD, GD&T, FEA"),
    ("Electrical Systems Engineer", "Core Engineering", "Energy & Power", "Mid-Level", "Circuit Design, PCB, AutoCAD, Testing"),
    ("Civil Structural Engineer", "Core Engineering", "Construction", "Mid-Level", "ETABS, AutoCAD, Structural Codes, Site Review"),
    ("VLSI Verification Engineer", "Core Engineering", "Semiconductors", "Senior", "SystemVerilog, UVM, RTL, Simulation"),
    ("Robotics Control Engineer", "Core Engineering", "Robotics", "Senior", "ROS 2, Control Theory, C++, Perception"),
    ("Automotive Powertrain Engineer", "Core Engineering", "Automotive", "Mid-Level", "EV Systems, MATLAB/Simulink, Thermal Testing"),
    ("Clinical Research Coordinator", "Healthcare", "Healthcare", "Mid-Level", "GCP, Trial Protocols, Patient Compliance, EDC"),
    ("Healthcare Data Analyst", "Healthcare", "Healthcare", "Mid-Level", "HL7/FHIR, SQL, Outcomes Reporting, Privacy"),
    ("Biomedical Engineer", "Healthcare", "Biotech", "Mid-Level", "Medical Devices, ISO 13485, Verification"),
    ("Corporate Legal Counsel", "Legal", "Legal", "Senior", "Contracts, Privacy, IP, Regulatory Compliance"),
    ("Compliance & Risk Manager", "Legal", "Governance", "Senior", "SOC 2, ISO 27001, Audits, Policy"),
    ("University Lecturer — CS", "Education", "Education", "Mid-Level", "Algorithms, Research Supervision, Pedagogy"),
    ("Instructional Designer", "Education", "EdTech", "Mid-Level", "Learning Design, Assessment, LMS, Accessibility"),
    # Emerging Tech
    ("Sustainability & ESG Analyst", "Emerging Tech", "Climate Tech", "Mid-Level", "Carbon Accounting, ESG Reporting, Data Analysis"),
    ("Smart Grid Solutions Engineer", "Emerging Tech", "Clean Energy", "Senior", "DERMS, IoT Telemetry, Power Systems"),
]


def main():
    con = sqlite3.connect(str(DB_PATH))
    cur = con.cursor()
    existing_slugs = {
        r[0] for r in cur.execute("SELECT slug FROM templates_catalog").fetchall()
    }
    now = datetime.now(timezone.utc).isoformat()
    inserted = 0

    for idx, (title, subcat, industry, level, skills_csv) in enumerate(ROLES):
        slug_base = "jd-" + title.lower().replace("&", "and").replace("—", "-").replace("/", "-")
        slug = "-".join(filter(None, [p.strip() for p in "".join(c if c.isalnum() or c == " " else " " for c in slug_base).split()]))
        if slug in existing_slugs:
            continue

        layout_id, layout_label, align = LAYOUTS[idx % len(LAYOUTS)]
        palette = PALETTES[idx % len(PALETTES)]
        is_pro = 1 if (idx % 3 == 0) else 0
        skills = [s.strip() for s in skills_csv.split(",")]
        desc = f"Structured, editable {level.lower()} {title} job description covering responsibilities, required skills ({skills_csv}), qualifications, and hiring instructions."

        content_seed = {
            "jobTitle": title,
            "department": subcat,
            "employmentType": "Full-Time",
            "location": "Hybrid / Remote",
            "experienceLevel": level,
            "summary": f"We are seeking a {level.lower()} {title} to join our {subcat} team and drive high-impact outcomes across {industry.lower()} initiatives.",
            "responsibilities": [
                f"Lead day-to-day execution and technical excellence for core {subcat.lower()} deliverables.",
                f"Apply strong proficiency in {skills[0]} and {skills[1]} to solve real-world problems.",
                "Collaborate across engineering, product, and leadership stakeholders to meet milestones.",
                "Document decisions, uphold quality standards, and mentor peers as the team grows.",
            ],
            "requiredQualifications": [
                f"Demonstrated experience in a {level.lower()} {title.lower()} or related role.",
                f"Hands-on expertise in {', '.join(skills)}.",
                "Clear written and verbal communication skills with strong analytical judgment.",
            ],
            "preferredQualifications": [
                f"Track record delivering measurable impact within {industry}.",
                "Familiarity with modern documentation, automation, and collaborative review workflows.",
            ],
            "skills": skills,
            "benefits": [
                "Competitive compensation aligned with experience and market benchmarks",
                "Flexible hybrid or remote collaboration model",
                "Annual learning & professional development budget",
            ],
            "applicationInstructions": "Submit your resume and a brief note highlighting relevant work aligned with this role.",
        }

        cur.execute(
            """
            INSERT INTO templates_catalog (
              id, slug, name, category, subcategory, description, industry,
              experience_level, design_style, ats_score, is_ats_compatible, is_pro,
              popularity_score, tags, layout_config, typography_config, color_config,
              section_config, spacing_config, page_config, preview_config, export_config,
              content_seed, created_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                str(uuid.uuid4()),
                slug,
                f"{title} JD",
                "job-description",
                subcat,
                desc,
                industry,
                level,
                layout_label,
                95,
                1,
                is_pro,
                max(50, 95 - (idx % 30)),
                json.dumps([subcat, industry, level] + skills[:2]),
                json.dumps({"layoutId": layout_id, "layoutLabel": layout_label, "headerAlignment": align}),
                json.dumps({"heading": "Manrope", "body": "Inter"}),
                json.dumps(palette),
                json.dumps(["summary", "responsibilities", "requiredQualifications", "skills", "benefits", "applicationInstructions"]),
                json.dumps({"density": "balanced", "margins": "normal"}),
                json.dumps({"size": "A4", "orientation": "portrait"}),
                json.dumps({"mode": "schema-live"}),
                json.dumps({"formats": ["pdf", "docx", "markdown"]}),
                json.dumps(content_seed),
                now,
            ),
        )
        existing_slugs.add(slug)
        inserted += 1

    con.commit()
    rows = cur.execute(
        "SELECT category, COUNT(*) FROM templates_catalog GROUP BY category ORDER BY COUNT(*) DESC"
    ).fetchall()
    total = cur.execute("SELECT COUNT(*) FROM templates_catalog").fetchone()[0]
    con.close()
    print(f"INSERTED: {inserted}")
    print(f"TOTAL_TEMPLATES: {total}")
    print("BY_CATEGORY:", rows)


if __name__ == "__main__":
    main()
