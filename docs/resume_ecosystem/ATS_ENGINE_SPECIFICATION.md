# ATS ENGINE SPECIFICATION
## 28-Point Deterministic Applicant Tracking System Engine

---

## 1. Engine Objectives

The 28-point ATS engine simulates enterprise applicant tracking algorithms used by Workday, Taleo, Greenhouse, Lever, and iCIMS. Every check is rule-based, deterministic, and returns:
- Status: `PASS`, `WARN`, or `FAIL`
- Points: `earned_points` out of `max_points` (normalized to 100)
- Traceable Text Evidence from the extracted document
- Actionable Improvement Recommendation

---

## 2. The 4 Scoring Pillars & 28 Checks

### Pillar 1: Parsability & Formatting (25 Points)
1. Single-Column Machine Readability (4 pts)
2. UTF-8 Character Encoding & Replacement Glyph Absence (4 pts)
3. Primary Contact Anchor Extraction (Email & Phone in top 3 lines) (4 pts)
4. Public Portfolio / Code Repository URL Presence (3 pts)
5. Standard Date Format Conformity (MM/YYYY or YYYY - YYYY) (4 pts)
6. Font Hierarchy & Structural Tag Separability (3 pts)
7. Table / Text Box Nesting Absence (3 pts)

### Pillar 2: Structure & Hierarchy (25 Points)
8. Recognized Standard Section Headings (4 pts)
9. Reverse-Chronological Timeline Order (4 pts)
10. Section Completeness (Summary, Experience, Education, Skills) (4 pts)
11. Professional Summary Word Count (35 - 90 words) (3 pts)
12. Education Placement & Degree Recognition (4 pts)
13. Document Length & Density (1 page for <5 yrs, 2 pages for >5 yrs) (3 pts)
14. Timeline Continuity (Absence of unexplained gaps > 6 months) (3 pts)

### Pillar 3: Content & Impact Quantification (25 Points)
15. Action Verb Opening Density on Experience Bullets (>85%) (4 pts)
16. Google XYZ Formula Adoption (Accomplished [X] by doing [Y], resulting in [Z]) (4 pts)
17. Metric & Percentage Density (>50% bullets with numbers) (4 pts)
18. Absence of Passive Phrasing ("Responsible for", "Assisted in") (3 pts)
19. Bullet Length Optimization (15 - 35 words per bullet) (3 pts)
20. Project Outcome Verification (Clear business or technical result) (4 pts)
21. Vocabulary Diversity & Repetition Absence (≤2x per action verb) (3 pts)

### Pillar 4: Keywords & Relevance (25 Points)
22. Core Technical Skills Density (4 pts)
23. Modern Frameworks & Libraries Presence (4 pts)
24. Cloud Infrastructure & Containerization Proof (Docker, AWS, GCP, K8s) (4 pts)
25. Testing & Quality Assurance Competency (Jest, Pytest, CI/CD) (3 pts)
26. Database & Data Architecture Proof (PostgreSQL, Redis, SQL) (4 pts)
27. Soft Skills & Cross-Functional Collaboration Evidence (3 pts)
28. Role Alignment Score against Industry Benchmarks (3 pts)
