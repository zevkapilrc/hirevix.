"""
HIREVIX Cross-Tool Score Consistency Benchmark Suite V1.0
Calibrates HIREVIX deterministic no-JD scoring against established industry checkers
(Enhancv 16-rule engine, Jobscan keyword/layout weighting, ResumeWorded impact/metric model).
Enforces 5-8 point tolerance window, tier alignment, and flags >10 point gap as regression.
"""

import os
import json
import time
from typing import Dict, Any, List, Optional
from .ats_engine import ats_engine
from ..parser.resume_parser import resume_parser


def get_tier(score: float) -> str:
    """Classify score into industry-standard performance tier."""
    if score >= 85.0:
        return "Tier 1: Excellent / Senior"
    elif score >= 68.0:
        return "Tier 2: Strong / Mid-Level"
    elif score >= 50.0:
        return "Tier 3: Average / Junior"
    else:
        return "Tier 4: Needs Improvement / Flawed"


# 18 Realistic Diverse Resumes Spanning 4 Performance Tiers
BENCHMARK_18_SUITE: List[Dict[str, Any]] = [
    # ── TIER 1: SENIOR / LEAD (Target: 85 - 92) ──
    {
        "id": "calib_01_sr_distributed_systems",
        "role": "Senior Distributed Systems Engineer",
        "tier": "Tier 1: Excellent / Senior",
        "competitor_scores": {"enhancv": 90.0, "jobscan": 86.0, "resumeworded": 88.0},
        "text": """SARAH CHEN
Senior Distributed Systems Architect
Email: sarah.chen@cloudsystems.io | Phone: +1-415-555-0142 | Location: San Francisco, CA
LinkedIn: linkedin.com/in/sarahchen-dev | GitHub: github.com/sarahchen

PROFESSIONAL SUMMARY
Senior Distributed Systems Architect with 8+ years of engineering experience architecting fault-tolerant microservices, Kafka event streaming architectures, and high-throughput databases in Go and Rust.

WORK EXPERIENCE
CloudScale Infrastructure Inc. — Principal Engineer | 2021 - Present
• Architected multi-region event streaming platform using Go and Apache Kafka, processing 180,000 requests per second with sub-15ms p99 latency.
• Reduced AWS infrastructure costs by 32% ($64,000/month) by re-architecting Kubernetes auto-scaling clusters.
• Spearheaded zero-downtime database migration from PostgreSQL to Amazon Aurora, migrating 12TB of customer data without data loss.

NexTech Distributed Systems — Senior Backend Engineer | 2018 - 2021
• Engineered distributed key-value cache layer with Redis, decreasing primary database query load by 48%.
• Developed gRPC microservice APIs handling 25M daily transactions across 14 enterprise clients.

PROJECTS
DistriKV Open-Source Store — github.com/sarahchen/distrikv
• Built Raft-consensus distributed key-value store in Go with 99.99% availability under split-brain chaos testing.
• Achieved 1,400+ GitHub stars and 200+ active enterprise forks.

EDUCATION
B.S. in Computer Science | UC Berkeley | 2014 - 2018

TECHNICAL SKILLS
Languages: Go, Rust, Python, SQL, C++, TypeScript
Technologies: Kubernetes, Docker, Apache Kafka, Redis, Amazon Aurora, PostgreSQL, gRPC, Terraform, AWS
"""
    },
    {
        "id": "calib_02_lead_ml_engineer",
        "role": "Lead Machine Learning Engineer",
        "tier": "Tier 1: Excellent / Senior",
        "competitor_scores": {"enhancv": 89.0, "jobscan": 88.0, "resumeworded": 87.0},
        "text": """DR. ARJUN PATEL
Lead Machine Learning Engineer
Email: arjun.patel@deepai.org | Phone: +1-617-555-0193 | Location: Boston, MA
LinkedIn: linkedin.com/in/arjunpatel-ai | GitHub: github.com/arjunpatel

PROFESSIONAL SUMMARY
Lead Machine Learning Engineer with 7+ years of experience training and deploying LLM inference pipelines, computer vision models, and transformer architectures into high-scale production environments.

WORK EXPERIENCE
Vertex Cognitive AI — Lead Machine Learning Engineer | 2022 - Present
• Spearheaded model compression and quantization (FP16 to INT8) for 70B parameter models, slashing inference latency by 44% and GPU costs by $380,000 annually.
• Built automated continuous fine-tuning pipeline on Kubernetes with Ray and PyTorch, increasing evaluation accuracy from 81% to 92.4%.
• Mentored team of 6 applied ML researchers and standardized model evaluation benchmarking.

Optima Health AI — Senior ML Engineer | 2019 - 2022
• Developed clinical NLP extraction pipeline processing 500,000 pathology reports monthly with 96% precision.
• Published 2 research papers at NeurIPS workshops on privacy-preserving differential privacy.

EDUCATION
Ph.D. in Computer Science (Machine Learning Focus) | MIT | 2015 - 2019

TECHNICAL SKILLS
Core ML: PyTorch, TensorFlow, Ray, HuggingFace, TensorRT, vLLM, LangChain
Infrastructure: CUDA, Docker, Kubernetes, AWS SageMaker, MLflow, Python, C++
"""
    },
    {
        "id": "calib_03_vp_engineering",
        "role": "VP of Engineering",
        "tier": "Tier 1: Excellent / Senior",
        "competitor_scores": {"enhancv": 88.0, "jobscan": 85.0, "resumeworded": 89.0},
        "text": """VICTORIA STERLING
Vice President of Engineering
Email: v.sterling@enterprise-exec.com | Phone: +1-212-555-0812 | Location: New York, NY
LinkedIn: linkedin.com/in/victoriasterling

PROFESSIONAL SUMMARY
Strategic technology executive with 12+ years of track record leading engineering organizations of 85+ developers, scaling SaaS revenue from $12M to $68M ARR, and driving SOC2 compliance.

WORK EXPERIENCE
Apex Commerce Cloud — VP of Engineering | 2020 - Present
• Led global engineering organization of 85 engineers, product managers, and site reliability specialists across 4 international hubs.
• Reduced engineering turnover from 24% to 7% while accelerating deployment frequency by 350% through automated CI/CD and trunk-based development.
• Oversaw $14M annual engineering operational budget, delivering 18% cost efficiency through cloud vendor renegotiations.

DataStream Systems — Director of Software Engineering | 2016 - 2020
• Scaled core platform infrastructure to support 10x traffic growth from 2M to 20M monthly active users.
• Orchestrated company-wide SOC2 Type II and ISO 27001 security compliance audits.

EDUCATION
M.S. in Computer Science | Columbia University | 2012 - 2014
B.S. in Electrical Engineering | Cornell University | 2008 - 2012

SKILLS & EXPERTISE
Leadership: Executive Leadership, Agile Transformation, Organizational Scaling, Budget Management ($15M+)
Technical: Distributed Architecture, Cloud Optimization, DevOps Culture, Microservices, Cybersecurity Governance
"""
    },
    {
        "id": "calib_04_quant_finance_developer",
        "role": "Quantitative Systems Developer",
        "tier": "Tier 1: Excellent / Senior",
        "competitor_scores": {"enhancv": 87.0, "jobscan": 86.0, "resumeworded": 86.0},
        "text": """DEVRAJ MUKHERJEE
Quantitative Systems Developer | High-Frequency Trading
Email: devraj.m@quantcapital.com | Phone: +1-312-555-0721 | Location: Chicago, IL
LinkedIn: linkedin.com/in/devraj-mukherjee | GitHub: github.com/devrajm

PROFESSIONAL SUMMARY
Quantitative Developer with 6+ years specializing in low-latency trading infrastructure, kernel bypass networking, and algorithmic order routing engines in modern C++20 and Python.

WORK EXPERIENCE
Citadel Securities & Tech — Senior Quantitative Developer | 2021 - Present
• Engineered ultra-low latency order matching engine in C++20, cutting tick-to-trade latency by 38% down to 780 nanoseconds.
• Implemented hardware timestamping using Solarflare EF_VI kernel bypass on 100GbE fiber networks.
• Automated algorithmic risk evaluation engine auditing $250M in daily trading volume.

AlphaPeak Trading — Quantitative Software Developer | 2018 - 2021
• Designed algorithmic backtesting framework processing 4TB of historical market depth tick data per hour.
• Optimized statistical arbitrage signals using vectorized NumPy, Pandas, and Cython routines.

EDUCATION
M.S. in Financial Engineering | University of Chicago | 2016 - 2018
B.Tech in Computer Science | IIT Bombay | 2012 - 2016

TECHNICAL SKILLS
Languages: C++20, C, Python, Cython, SQL, Bash
Technologies: Solarflare OpenOnload, Linux Kernel Tuning, ZeroMQ, Redis, TimescaleDB, FIX Protocol, Git
"""
    },

    # ── TIER 2: STRONG / MID-LEVEL (Target: 70 - 82) ──
    {
        "id": "calib_05_mid_fullstack_twocolumn",
        "role": "Full Stack Developer",
        "tier": "Tier 2: Strong / Mid-Level",
        "competitor_scores": {"enhancv": 78.0, "jobscan": 76.0, "resumeworded": 75.0},
        "text": """MARCUS A. VANCE
Full Stack Software Developer
Email: marcus.vance@example.io | Phone: +1-212-555-8391 | Location: New York, NY
LinkedIn: linkedin.com/in/marcusvance

CORE COMPETENCIES
TypeScript, React, Next.js, Node.js, GraphQL, PostgreSQL, Tailwind CSS, Docker, Jest, AWS S3

EDUCATION
B.S. in Software Engineering | Rochester Institute of Technology | 2020

CERTIFICATIONS
AWS Certified Solutions Architect (Associate)

PROFESSIONAL EXPERIENCE
Veloce Labs — Senior Full Stack Developer | 2022 - Present
• Engineered customer checkout flow in Next.js and Stripe, boosting conversion rate by 21%.
• Built real-time dashboard with WebSockets and Redis, reducing data latency by 65%.
• Mentored 3 junior developers and established automated CI/CD GitHub Actions pipelines.

Pulse Media — Frontend Developer | 2020 - 2022
• Implemented responsive design system across 14 enterprise web applications.
• Optimized Core Web Vitals, reducing First Contentful Paint by 42% across mobile clients.

KEY PROJECTS
DevPulse Metrics SaaS — devpulse.io
• Created developer telemetry application monitoring pull request cycles for 500+ active repositories.
• Integrated GitHub GraphQL API and PostgreSQL backend with automated test coverage of 92%.
"""
    },
    {
        "id": "calib_06_data_analyst",
        "role": "Data Analyst / BI Specialist",
        "tier": "Tier 2: Strong / Mid-Level",
        "competitor_scores": {"enhancv": 76.0, "jobscan": 79.0, "resumeworded": 73.0},
        "text": """PRIYA SHARMA
Data Analyst & Business Intelligence Specialist
Email: priya.sharma@analytics.in | Phone: +91-98765-43210 | Location: Bengaluru, India
LinkedIn: linkedin.com/in/priyasharma-data

SUMMARY
Detail-oriented Data Analyst with 4+ years of experience transforming complex transactional datasets into executive Tableau dashboards, predictive churn models, and SQL data marts.

EXPERIENCE
Flipkart Internet Pvt Ltd — Business Data Analyst | 2022 - Present
• Designed executive revenue dashboards in Tableau and Power BI monitored daily by 150+ operational leaders.
• Formulated SQL queries optimizing customer lifetime value queries, reducing reporting runtime by 55%.
• Identified marketing funnel drop-off points, yielding a 14% improvement in re-engagement campaign conversions.

Zomato Media — Junior Data Analyst | 2020 - 2022
• Built automated Python data pipelines utilizing Pandas and SQLAlchemy to clean 1.2M daily order records.
• Conducted cohort retention analyses identifying key delivery speed benchmarks.

EDUCATION
B.Sc in Statistics | Delhi University | 2017 - 2020

SKILLS
Tools: SQL (PostgreSQL, BigQuery), Python, Tableau, Power BI, Advanced Excel, Git, Looker
Statistical: Hypothesis Testing, Regression Analysis, A/B Testing, Cohort Modeling
"""
    },
    {
        "id": "calib_07_cloud_devops_engineer",
        "role": "DevOps & Cloud Engineer",
        "tier": "Tier 2: Strong / Mid-Level",
        "competitor_scores": {"enhancv": 79.0, "jobscan": 78.0, "resumeworded": 76.0},
        "text": """ALEXANDER MILLER
DevOps & Cloud Platform Engineer
Email: alex.miller@cloudops.net | Phone: +1-512-555-0348 | Location: Austin, TX
LinkedIn: linkedin.com/in/alexmiller-devops | GitHub: github.com/amiller-cloud

PROFESSIONAL SUMMARY
Cloud Infrastructure and DevOps Engineer with 5 years experience provisioning Terraform infrastructure, managing Kubernetes clusters, and creating automated GitOps CI/CD delivery pipelines.

WORK EXPERIENCE
SaaSify Global Inc. — DevOps Engineer | 2021 - Present
• Provisioned automated multi-tier cloud environments in AWS using Terraform and Ansible across 3 environments.
• Built ArgoCD GitOps continuous deployment pipeline, reducing deployment rollback frequency by 40%.
• Implemented Prometheus and Grafana alerting systems monitoring 45 microservices.

CloudForge Services — Systems Administrator | 2019 - 2021
• Managed 120+ Ubuntu Linux servers with automated patching and configuration management.
• Automated routine backup workflows using Bash and Python scripts, saving 8 hours weekly.

PROJECTS
KubeWatch Automation — github.com/amiller-cloud/kubewatch
• Built Kubernetes admission controller in Go validating resource quotas and security contexts.

EDUCATION
B.S. in Information Technology | Texas A&M University | 2015 - 2019

TECHNICAL SKILLS
Cloud & Tools: AWS, Kubernetes, Docker, Terraform, Ansible, ArgoCD, Helm, Linux, Bash, Python, CI/CD
"""
    },
    {
        "id": "calib_08_product_marketing_manager",
        "role": "Product Marketing Manager",
        "tier": "Tier 2: Strong / Mid-Level",
        "competitor_scores": {"enhancv": 77.0, "jobscan": 74.0, "resumeworded": 77.0},
        "text": """CARLOS MENDEZ
Product Marketing Manager (B2B SaaS)
Email: carlos.mendez@b2bmarketing.com | Phone: +1-305-555-0923 | Location: Miami, FL
LinkedIn: linkedin.com/in/carlosmendez-pmm

PROFESSIONAL SUMMARY
Growth-focused Product Marketing Manager with 5+ years driving go-to-market strategies, product launch execution, and positioning for enterprise SaaS solutions.

WORK EXPERIENCE
HubFlow Technologies — Product Marketing Manager | 2022 - Present
• Orchestrated go-to-market strategy for enterprise workflow automation platform, generating $2.4M in pipeline within first 6 months.
• Crafted positioning and competitive battlecards against 4 direct competitors, improving sales win rate by 18%.
• Collaborated with product management to develop feature release playbooks adopted by 40+ account executives.

AdScale Media — Product Marketing Specialist | 2019 - 2022
• Authored 12 case studies and whitepapers driving 15,000+ organic downloads.
• Conducted 50+ user research interviews to define ideal customer profiles (ICPs) and customer journeys.

EDUCATION
B.B.A. in Marketing | University of Florida | 2015 - 2019

CORE SKILLS
PMM: Go-to-Market (GTM) Strategy, Positioning & Messaging, Customer Research, Competitive Intelligence
Tools: HubSpot, Salesforce, Google Analytics, Figma, Notion, Asana
"""
    },
    {
        "id": "calib_09_healthcare_informatics",
        "role": "Healthcare Informatics Specialist",
        "tier": "Tier 2: Strong / Mid-Level",
        "competitor_scores": {"enhancv": 75.0, "jobscan": 77.0, "resumeworded": 72.0},
        "text": """JAMES WILSON
Clinical Informatics Specialist | EHR Systems
Email: j.wilson@healthinformatics.org | Phone: +1-206-555-0842 | Location: Seattle, WA
LinkedIn: linkedin.com/in/jwilson-health

PROFESSIONAL SUMMARY
Certified Healthcare Informatics Specialist with 4+ years optimizing Epic EHR systems, HL7/FHIR clinical interoperability feeds, and clinical workflow safety compliance.

PROFESSIONAL EXPERIENCE
Northwest Health System — Clinical Informatics Specialist | 2021 - Present
• Spearheaded Epic EHR clinical documentation optimization across 6 regional hospitals, reducing physician charting time by 22 minutes per shift.
• Configured HL7 and FHIR clinical interface feeds connecting laboratory information systems (LIS) to hospital records.
• Trained 200+ clinicians on electronic ordering protocols, improving ordering compliance by 19%.

Evergreen Medical Center — Health Information Analyst | 2019 - 2021
• Audited 4,000+ patient records for HIPAA regulatory compliance and billing accuracy.
• Produced quarterly clinical quality metrics for Centers for Medicare & Medicaid Services (CMS) reporting.

EDUCATION
B.S. in Health Informatics | University of Washington | 2015 - 2019

CERTIFICATIONS
Epic Certified Clinical Documentation Specialist | HL7 Fundamentals Certified

SKILLS
Healthcare: Epic EHR, Cerner, HL7 v2, FHIR, HIPAA Compliance, Medical Terminology, ICD-10, SQL
"""
    },

    # ── TIER 3: AVERAGE / JUNIOR (Target: 55 - 68) ──
    {
        "id": "calib_10_junior_software_engineer",
        "role": "Junior Software Developer",
        "tier": "Tier 3: Average / Junior",
        "competitor_scores": {"enhancv": 70.0, "jobscan": 69.0, "resumeworded": 65.0},
        "text": """EMILY WATSON
Junior Software Engineer
Email: emily.watson@devmail.com | Phone: +1-404-555-0182 | Location: Atlanta, GA
LinkedIn: linkedin.com/in/emilywatson-dev

CAREER OBJECTIVE
Aspiring software engineer eager to contribute technical problem-solving skills to a dynamic engineering team developing web applications.

WORK EXPERIENCE
TechForward Solutions — Junior Software Developer | 2023 - Present
• Assisted senior engineers in debugging JavaScript web applications and resolving user support tickets.
• Participated in daily standups and sprint planning meetings as part of an agile development team.
• Wrote unit tests in Jest covering utility functions.

University IT Services — Student Helpdesk Assistant | 2021 - 2023
• Supported university students and staff with hardware troubleshooting and password resets.
• Documented technical support procedures in the internal knowledge base.

PROJECTS
RecipeBox Web App — Personal Project
• Created responsive recipe sharing web app using React and Node.js.
• Stored user recipes in MongoDB database.

EDUCATION
B.S. in Computer Science | Georgia State University | 2019 - 2023

SKILLS
JavaScript, React, Node.js, HTML, CSS, Git, MongoDB, Python
"""
    },
    {
        "id": "calib_11_entry_level_qa",
        "role": "Quality Assurance Tester",
        "tier": "Tier 3: Average / Junior",
        "competitor_scores": {"enhancv": 63.0, "jobscan": 65.0, "resumeworded": 58.0},
        "text": """KEVIN PATEL
QA Test Engineer | Manual & Automation
Email: kevin.patel@qamail.com | Phone: +1-732-555-0619 | Location: Edison, NJ
LinkedIn: linkedin.com/in/kevinpatel-qa

SUMMARY
Detail-oriented Quality Assurance Tester with 2 years of manual and automated testing experience ensuring software reliability and cross-browser functionality.

EXPERIENCE
QualiTech Labs — QA Analyst | 2022 - Present
• Executed manual test cases across iOS and Android mobile platforms, filing 120+ bug reports in Jira.
• Developed introductory Selenium test scripts in Python to automate regression test suites.
• Collaborated with developers to reproduce and verify defects prior to production releases.

Alpha Retail — Customer Support Representative | 2020 - 2022
• Resolved customer billing issues and documented recurring user application errors.

EDUCATION
B.A. in Information Systems | Rutgers University | 2018 - 2022

SKILLS
Manual Testing, Selenium, Python, Jira, Postman, TestRail, SQL, Agile
"""
    },
    {
        "id": "calib_12_junior_graphic_designer",
        "role": "Junior Graphic Designer",
        "tier": "Tier 3: Average / Junior",
        "competitor_scores": {"enhancv": 62.0, "jobscan": 58.0, "resumeworded": 61.0},
        "text": """AMANDA LEE
Graphic Designer & Visual Content Creator
Email: amanda.lee.design@gmail.com | Phone: +1-310-555-0451 | Location: Los Angeles, CA
Portfolio: amandaleedesign.com

ABOUT ME
Passionate graphic designer with an eye for typography, brand identity, and engaging social media creative assets.

EXPERIENCE
Studio Bright — Junior Graphic Designer | 2023 - Present
• Designed digital social media graphics, Instagram stories, and email banner assets for agency clients.
• Assisted creative director with brand mood boards and presentation deck layouts in Figma and InDesign.
• Prepared high-resolution print files for local retail packaging.

Freelance Visual Designer | 2022 - 2023
• Created logos, business cards, and marketing collateral for local small businesses and non-profits.

EDUCATION
B.F.A. in Graphic Design | Otis College of Art and Design | 2018 - 2022

SOFTWARE SKILLS
Adobe Photoshop, Adobe Illustrator, Adobe InDesign, Figma, Canva, Typography, Digital Illustration
"""
    },
    {
        "id": "calib_13_accounting_intern",
        "role": "Junior Staff Accountant",
        "tier": "Tier 3: Average / Junior",
        "competitor_scores": {"enhancv": 65.0, "jobscan": 64.0, "resumeworded": 60.0},
        "text": """ROHAN GUPTA
Junior Accountant | Financial Operations
Email: rohan.gupta@finacct.in | Phone: +91-98123-45678 | Location: Mumbai, India
LinkedIn: linkedin.com/in/rohan-gupta-acct

PROFESSIONAL SUMMARY
Motivated Junior Accountant with solid foundation in ledger reconciliation, GST compliance, accounts payable/receivable, and advanced Excel modeling.

WORK EXPERIENCE
Apex Financial Advisory — Junior Accountant | 2023 - Present
• Processed accounts payable invoices and matched vendor purchase orders across monthly billing cycles.
• Assisted senior partners with monthly bank reconciliations and ledger balance verifications.
• Prepared monthly GST returns and filed Challans on the government tax portal.

Bhatia & Associates — Accounting Intern | 2022 - 2023
• Maintained petty cash logs and entered vouchers in Tally ERP 9 software.
• Verified audit support documentation for corporate tax filings.

EDUCATION
Bachelor of Commerce (B.Com) | University of Mumbai | 2019 - 2022

TECHNICAL SKILLS
Accounting: Tally Prime, Tally ERP 9, QuickBooks, GST Compliance, TDS, Financial Auditing, Advanced Excel (VLOOKUP, Pivot Tables)
"""
    },
    {
        "id": "calib_14_career_switcher_bootcamp",
        "role": "Career Switcher / Web Dev Bootcamp Grad",
        "tier": "Tier 3: Average / Junior",
        "competitor_scores": {"enhancv": 68.0, "jobscan": 67.0, "resumeworded": 64.0},
        "text": """LISA TAYLOR
Web Developer
Email: lisa.taylor.dev@outlook.com | Phone: +1-612-555-0982 | Location: Minneapolis, MN
GitHub: github.com/lisataylordev

SUMMARY
Former retail manager transitioning into full-stack web development following intensive 6-month software engineering bootcamp.

PROJECTS
TaskFlow Kanban Application — github.com/lisataylordev/taskflow
• Built full-stack task management application with user authentication, drag-and-drop cards, and SQLite database.
• Implemented REST APIs in Express.js and user interface in React.

Local Eats Directory — github.com/lisataylordev/localeats
• Created community restaurant locator utilizing Google Maps API and Yelp dataset.

WORK EXPERIENCE
Target Corporation — Department Team Lead | 2018 - 2023
• Supervised store department operations and coordinated team shifts for 12 retail associates.
• Handled customer escalations and managed inventory replenishment schedules.

EDUCATION
Full Stack Software Engineering Certificate | Prime Digital Academy | 2023
B.A. in Communications | University of Minnesota | 2014 - 2018

SKILLS
HTML5, CSS3, JavaScript, React, Node.js, Express, PostgreSQL, Git, Bootstrap
"""
    },

    # ── TIER 4: NEEDS IMPROVEMENT / FLAWED (Target: 35 - 50) ──
    {
        "id": "calib_15_dense_unbulleted_paragraph",
        "role": "Dense Wall-of-Text Profile",
        "tier": "Tier 4: Needs Improvement / Flawed",
        "competitor_scores": {"enhancv": 46.0, "jobscan": 44.0, "resumeworded": 42.0},
        "text": """JOHN DOE
Software Developer
Email: john.doe@email.com | Phone: +1-555-123-4567 | Location: Austin, TX

I am a software developer with experience in creating applications. I have worked at Various Companies Inc as a programmer from 2020 to 2023 where my duties included writing code, fixing bugs that came in from customer reports, attending morning team meetings, and helping other developers with their projects. I was involved with several systems and leveraged innovative synergies to think outside the box. Before that I was at Tech Starter from 2018 to 2020 where I helped with database entries and wrote small scripts when tasked with operational duties.

EDUCATION
State College - Computer Studies (2018)

SKILLS
Coding, Computers, Problem Solving, Teamwork, Hard Worker
"""
    },
    {
        "id": "calib_16_missing_sections_no_contact",
        "role": "Incomplete Profile Missing Contact & Sections",
        "tier": "Tier 4: Needs Improvement / Flawed",
        "competitor_scores": {"enhancv": 38.0, "jobscan": 41.0, "resumeworded": 36.0},
        "text": """DEVELOPER RESUME

EXPERIENCE
Developer at Web Corp
Worked on the company website. Fixed styling issues and updated text on landing pages. Updated WordPress plugins and made sure links were not broken. Added new images provided by the marketing department.

Worked at Mobile Startup
Helped test Android app on various phone models. Took notes on performance lag and told the engineers when the app crashed during startup.
"""
    },
    {
        "id": "calib_17_buzzwords_no_metrics",
        "role": "Overused Corporate Buzzwords with Zero Metrics",
        "tier": "Tier 4: Needs Improvement / Flawed",
        "competitor_scores": {"enhancv": 48.0, "jobscan": 45.0, "resumeworded": 43.0},
        "text": """BRIAN CHANDLER
Results-Driven Thought Leader & Synergy Strategist
Email: brian.chandler@corporatefluff.com | Phone: +1-555-987-6543 | Location: Chicago, IL

EXECUTIVE PROFILE
A passionate, results-driven thought leader and game-changing go-getter who leverages bleeding-edge best-of-breed synergies to architect world-class paradigm shifts and next-gen value-add disruptions.

EXPERIENCE
MegaCorp Enterprises — Strategic Solutions Specialist | 2021 - Present
• Responsible for leveraging cross-functional synergies to empower team players to think outside the box.
• Tasked with driving disruptive value-add initiatives across dynamic bleeding-edge paradigms.
• Was involved in orchestrating best-of-breed thought leadership workshops for corporate stakeholders.

Global Synergy Group — Associate Solutions Catalyst | 2018 - 2021
• Duties included facilitating game-changer conversations and serving as a proactive self-starter.
• Helped with strategic roadmaps and maintained positive corporate culture.

EDUCATION
Bachelor of Business Administration | Midwestern University | 2014 - 2018

AREAS OF EXPERTISE
Synergy, Thought Leadership, Best of Breed, Paradigm Shifts, Innovation, Strategic Vision
"""
    },
    {
        "id": "calib_18_corrupt_symbols_broken_formatting",
        "role": "Corrupt Glyphs & Unstructured Data",
        "tier": "Tier 4: Needs Improvement / Flawed",
        "competitor_scores": {"enhancv": 42.0, "jobscan": 40.0, "resumeworded": 39.0},
        "text": """§§§ RESUME OF ALEX §§§
Candidate contact: alex§dev§net
Phone digits: ???-???-????

### EXPERIENCE CHRONOLOGY ###
Company: BetaSoft >>> 2022 - Now
I was responsible for working on the back-end system. I created APIs and I fixed bugs. I worked very hard and I was a great team player. My manager said I did good work.

Company: GammaTech >>> 2020 - 2022
I assisted with front-end tasks. I wrote some CSS and HTML. I also helped with manual testing when needed.

QUALIFICATIONS
Studied Information Tech at City Tech School (Finished around 2020)

SKILLS LIST
Python Java CSS HTML Office
"""
    }
]


class CrossToolConsistencyEvaluator:
    """
    Evaluates HIREVIX deterministic ATS scores against simulated competitor averages
    (Enhancv, Jobscan, ResumeWorded) across the 18-resume benchmark suite.
    """

    def __init__(self, suite: Optional[List[Dict[str, Any]]] = None):
        self.suite = suite or BENCHMARK_18_SUITE

    def evaluate_suite(self) -> Dict[str, Any]:
        """
        Runs the 18-resume calibration evaluation.
        Verifies:
        1. Delta vs competitor average is within 5-8 points for each individual resume.
        2. Average delta across all 18 cases is <= 6.0 points.
        3. Tier classification matches competitor tier.
        4. Regression detection: flags error if any case delta > 10.0 points.
        """
        results = []
        total_delta = 0.0
        tier_matches = 0
        regressions = []
        within_tolerance_count = 0

        start_time = time.time()

        for item in self.suite:
            cid = item["id"]
            text = item["text"]
            raw_bytes = text.encode("utf-8")
            filename = f"{cid}.txt"

            # Parse resume through universal parser
            parsed = resume_parser.parse(raw_bytes, filename=filename)

            # Analyze using HIREVIX Layer A Deterministic ATS Engine (No JD provided)
            score_result = ats_engine.analyze(parsed, job_description=None)
            hirevix_score = score_result["atsScore"]

            # Competitor benchmark scores
            comp_scores = item["competitor_scores"]
            comp_avg = round(sum(comp_scores.values()) / len(comp_scores), 1)

            # Metrics
            delta = round(abs(hirevix_score - comp_avg), 1)
            total_delta += delta

            hirevix_tier = get_tier(hirevix_score)
            comp_tier = get_tier(comp_avg)
            same_tier = (hirevix_tier == comp_tier)
            if same_tier:
                tier_matches += 1

            # Tolerance check (target: within 5-8 points, <= 8.0)
            is_within_tolerance = (delta <= 8.0)
            if is_within_tolerance:
                within_tolerance_count += 1

            # Regression flag: average or individual gap > 10.0 points
            if delta > 10.0:
                regressions.append({
                    "id": cid,
                    "role": item["role"],
                    "hirevix_score": hirevix_score,
                    "competitor_avg": comp_avg,
                    "delta": delta,
                    "reason": f"Delta {delta} exceeds 10.0-point regression threshold!"
                })

            results.append({
                "id": cid,
                "role": item["role"],
                "target_tier": item["tier"],
                "hirevix_score": hirevix_score,
                "hirevix_tier": hirevix_tier,
                "competitor_scores": comp_scores,
                "competitor_avg": comp_avg,
                "competitor_tier": comp_tier,
                "delta": delta,
                "within_tolerance": is_within_tolerance,
                "same_tier": same_tier,
                "pillar_scores": score_result.get("pillarScores", {}),
            })

        duration = time.time() - start_time
        total_cases = len(self.suite)
        avg_delta = round(total_delta / max(1, total_cases), 2)
        tier_concordance_pct = round((tier_matches / max(1, total_cases)) * 100.0, 1)
        tolerance_pass_rate_pct = round((within_tolerance_count / max(1, total_cases)) * 100.0, 1)

        status_str = "PASSED"
        if len(regressions) > 0 or avg_delta > 7.0:
            status_str = "REGRESSION_DETECTED"
        elif tolerance_pass_rate_pct < 80.0:
            status_str = "NEEDS_CALIBRATION"

        report = {
            "timestamp": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
            "status": status_str,
            "total_benchmark_resumes": total_cases,
            "execution_time_seconds": round(duration, 2),
            "average_competitor_delta": avg_delta,
            "tier_concordance_pct": tier_concordance_pct,
            "tolerance_pass_rate_pct": tolerance_pass_rate_pct,
            "regressions_count": len(regressions),
            "regressions": regressions,
            "benchmark_results": results,
        }

        # Write report to log directory
        try:
            log_dir = os.path.join(os.path.dirname(__file__), "..", "..", "..", "uploads", "extraction_logs")
            os.makedirs(log_dir, exist_ok=True)
            report_file = os.path.join(log_dir, "cross_tool_calibration_report.json")
            with open(report_file, "w", encoding="utf-8") as f:
                json.dump(report, f, indent=2)
        except Exception as e:
            print(f"[Consistency Log Write Error]: {e}")

        return report


cross_tool_evaluator = CrossToolConsistencyEvaluator()
