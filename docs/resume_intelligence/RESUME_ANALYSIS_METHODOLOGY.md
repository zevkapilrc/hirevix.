# HIREVIX — RESUME ANALYSIS METHODOLOGY
## The 28-Point Deterministic ATS Engine & Multi-Agent Intelligence

**Layer A:** 28-Point Deterministic ATS Engine (`backend/app/services/ats/ats_engine.py`)  
**Layer B:** Recruiter Simulation Engine (`backend/app/services/recruiter/recruiter_engine.py`)  
**Layer C:** AI Career & Skills Engine (16 Taxonomy Categories)  

---

## 1. Multi-Tier Analysis Architecture

```
                          Parsed Resume Data
                                  │
          ┌───────────────────────┼───────────────────────┐
          ▼                       ▼                       ▼
      Layer A:                Layer B:                Layer C:
28-Point Deterministic   Recruiter Simulation     Skills & Trajectory
ATS Compliance Engine    6-Second Scan Metrics    AI Intelligence
(Grammar, Sections,      (Hierarchy, Density,     (Role Matching,
Formatting, STAR Verbs)  Action Impact)           Skill Gaps, Roadmaps)
          │                       │                       │
          └───────────────────────┼───────────────────────┘
                                  ▼
                   Unified Executive Report & Scores
                 (Overall ATS Score: 0-100 pts)
```

---

## 2. The 28 Deterministic ATS Checks

The core scoring engine checks 28 distinct criteria across 5 foundational categories:

### A. Contact & File Integrity (5 Points)
1. Candidate Name Detected
2. Valid Professional Email Address
3. Valid Mobile / Contact Number
4. Location / Residence Detected
5. Clean Text-Stream Parsability (No Corrupt Chars)

### B. Core Section Structure (6 Points)
6. Professional Summary / Profile Present
7. Work Experience / History Section Present
8. Education History Section Present
9. Technical / Functional Skills Section Present
10. Standard Header Naming (No ambiguous titles)
11. Clean Section Ordering (Logical Career Flow)

### C. Experience & STAR Quality (6 Points)
12. Minimum 3 Positions / Roles Documented
13. Strong Tier-1 Action Verbs Used
14. Quantified Metrics (Percentages, Dollars, Volume)
15. Bullet Density Compliance (3–6 bullets per role)
16. Chronological Date Consistency (No overlaps/reversals)
17. Current Role Status Correctly Tagged

### D. Skill Depth & Relevance (6 Points)
18. Core Discipline Primary Stack Coverage
19. Categorized Skills Taxonomy (Languages, Tools, Soft)
20. Avoidance of Keyword Stuffing (<25% of total words)
21. Contextual Skill Mentions (Skills referenced in bullets)
22. Cloud / Platform Proficiency Identified
23. Domain-Specific Methodology Familiarity

### E. Document Formatting & Parsability (5 Points)
24. Zero Tables in Experience Body
25. No Header / Footer Text Occlusion
26. Standard ATS-Compliant Fonts Used
27. Clean Page Length (1–2 Pages Optimal)
28. Hyperlink Cleanliness (Valid HTTPS URLs)
