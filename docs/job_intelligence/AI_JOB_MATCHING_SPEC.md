# AI JOB MATCHING SPECIFICATION
**Hirevix AI Career Operating System — Transparent Compatibility Scoring**

---

## 1. Matching Engine Dimensions

The compatibility score (`calibrateJobMatch` in `frontend/src/modules/jobs/services/jobIntelligenceEngine.ts` and `personalized_job_matcher.py`) evaluates candidate fit across 5 weighted vectors:

```
Total Alignment Score = (W_skills * S_skills) + (W_role * S_role) + (W_exp * S_exp) + (W_loc * S_loc) + (W_domain * S_domain)
```

| Dimension | Weight | Description |
| :--- | :--- | :--- |
| **Core Skills Alignment** | **40%** | Exact and semantic intersection between candidate verified skills and job required competencies |
| **Role & Seniority Fit** | **25%** | Career level alignment (e.g. entry-level candidate matching junior/fresher roles) |
| **Domain & Sector Match** | **15%** | Industry context (e.g. Healthcare, Fintech, SaaS, E-Commerce) |
| **Location & Work Mode** | **10%** | Candidate preference for Remote vs. Hybrid vs. specific metropolitan hubs |
| **Experience Depth** | **10%** | Years of demonstrated experience vs. declared requirements |

---

## 2. Match Tiers & Explanations

- **Top Match (85% - 100%):** Immediate interview eligibility. Displays emerald badge.
- **Strong Match (70% - 84%):** Strong core skills with 1-2 minor gap areas.
- **Potential Match (50% - 69%):** Transferable skills with growth requirements.
- **Exploratory (< 50%):** Stretch opportunities.
