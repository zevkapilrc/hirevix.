# HIREVIX AI JOB MATCHING ENGINE SPECIFICATION
**Product:** Hirevix AI Career Operating System  
**Module:** Deterministic & Explainable AI Fit Calibrator  
**Component:** `backend/app/services/jobs/personalized_job_matcher.py` & `frontend/src/modules/jobs/services/jobIntelligenceEngine.ts`

---

## 1. Objective & Philosophy

Traditional job search algorithms act as opaque black boxes or perform naive keyword stuffing. The Hirevix Job Matching Engine uses an **explainable 7-dimensional scoring model** calibrated against the candidate's Universal Career Profile and verified ATS Resume Intelligence data.

Every score is 100% reproducible and outputs explicit strengths, missing required skills, missing preferred skills, and preparation action items.

---

## 2. 7-Dimensional Mathematical Scoring Model

The overall match score $S_{\text{overall}} \in [0, 100]$ is computed as a weighted combination of 7 distinct alignment factors:

$$S_{\text{overall}} = w_1 \cdot S_{\text{req\_skills}} + w_2 \cdot S_{\text{pref\_skills}} + w_3 \cdot S_{\text{experience}} + w_4 \cdot S_{\text{role}} + w_5 \cdot S_{\text{education}} + w_6 \cdot S_{\text{location}} + w_7 \cdot S_{\text{work\_mode}}$$

### Dimension Weights Table:

| Dimension | Weight ($w_i$) | Description | Scoring Logic |
| :--- | :---: | :--- | :--- |
| **$S_{\text{req\_skills}}$** | **0.35** | Required Competency Alignment | $\frac{|\text{Candidate Skills} \cap \text{Job Required Skills}|}{|\text{Job Required Skills}|} \times 100$ |
| **$S_{\text{pref\_skills}}$** | **0.15** | Preferred / Nice-to-Have Skills | $\frac{|\text{Candidate Skills} \cap \text{Job Preferred Skills}|}{|\text{Job Preferred Skills}|} \times 100$ |
| **$S_{\text{experience}}$** | **0.15** | Experience Level Alignment | Jaccard / delta between candidate years vs. job requirement range |
| **$S_{\text{role}}$** | **0.15** | Role Title & Semantic Proximity | Token Cosine / Levenshtein similarity between candidate target role and job title |
| **$S_{\text{education}}$** | **0.05** | Degree Family & Discipline Fit | Degree hierarchy alignment (e.g., B.Tech / M.Tech in CS/IT $\to 100\%$) |
| **$S_{\text{location}}$** | **0.10** | Geographical Proximity | $100\%$ if candidate location matches or job is Remote; $75\%$ for same state |
| **$S_{\text{work\_mode}}$** | **0.05** | Work Mode Preference Match | $100\%$ if candidate preference aligns with Remote/Hybrid/On-site |

$$\sum_{i=1}^{7} w_i = 0.35 + 0.15 + 0.15 + 0.15 + 0.05 + 0.10 + 0.05 = 1.00$$

---

## 3. Match Tiers & Actionable Output

| Tier | Score Range | Badge Color | User Recommendation |
| :--- | :---: | :--- | :--- |
| **Top Match** | $\ge 85\%$ | Emerald (`#10B981`) | Ready to apply immediately with high interview probability |
| **Strong Match** | $70\% - 84\%$ | Blue (`#3B82F6`) | Apply after tailoring 1-2 bullet points to missing preferred skills |
| **Potential Match** | $50\% - 69\%$ | Amber (`#F59E0B`) | Review prerequisite skills; practice interview questions first |
| **Exploratory** | $< 50\%$ | Slate (`#64748B`) | Aspirational role requiring dedicated upskilling |

---

## 4. Explainable AI Explainer Integration (`job_explainer.py`)

For any matched job, candidates can trigger interactive AI explanations via `POST /api/v1/jobs/explain`:
- **Role Strengths**: Explains why the candidate's existing background fits the job description.
- **Critical Skill Gaps**: Highlights specific technologies that need demonstration in resume bullets.
- **Interview Focus Topics**: Predicts 3-5 technical and behavioral interview questions the employer will ask for this exact position.
