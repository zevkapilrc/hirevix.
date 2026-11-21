# HIREVIX — ADVANCED RESUME ANALYSIS ENGINE ARCHITECTURE

**Version:** 3.0  
**Scope:** Multi-Agent Reasoning, Bullet Point Optimization & Domain Adaptive Classification  

---

## 1. Multi-Layer Analysis Pipeline

The Hirevix Resume Intelligence engine operates across 3 integrated layers:

```
[Uploaded Document Text & Metadata]
               |
               v
+--------------------------------------------------------+
| LAYER A: Deterministic 28-Point ATS Engine             |
| - Computes exact 0-100 baseline score                  |
| - Generates pass/warn/fail status on all 28 checks     |
| - Calculates 5-pillar category breakdown               |
+--------------------------------------------------------+
               |
               v
+--------------------------------------------------------+
| LAYER B: Gemini Multi-Agent Domain Reasoner            |
| - Domain classification (Tech, Health, Law, Finance)  |
| - Recruiter 6-second scan visual simulation            |
| - Bullet point STAR / Google XYZ formula rewrites      |
| - Career narrative & executive summary generation      |
+--------------------------------------------------------+
               |
               v
+--------------------------------------------------------+
| LAYER C: Report Verification & Deduplication Gate      |
| - Rejects any AI suggestion lacking textual grounding  |
| - Deduplicates findings across agents                  |
| - Assembles final unified report payload               |
+--------------------------------------------------------+
```

---

## 2. Bullet Point Optimization: Google XYZ Formula

Every bullet point suggestion follows the Google XYZ framework:
$$\text{Accomplished [X] as measured by [Y], by doing [Z]}$$

- **Original:** "Refactored checkout page for faster loading."
- **Issue:** Lacks measurable outcome metrics and active ownership verb.
- **Improved:** "Refactored checkout pipeline into atomic React components, reducing initial page load by 38% and boosting mobile conversion."
- **Evidence Anchor:** Verbatim citation of the original bullet from the candidate's resume.

---

## 3. Recruiter 6-Second Visual Scan Simulation

Recruiters spend an average of 6 seconds skimming a resume before deciding to advance or pass. Hirevix simulates this heuristic:
1. **Header & Contact Clutter:** Evaluates whether name, current title, and contact links are instantly decipherable.
2. **Current / Most Recent Role:** Checks for immediate visibility of recent company, tenure, and high-impact title.
3. **Typography & Layout White Space:** Flags dense text walls or erratic font styling that forces recruiter cognitive fatigue.
4. **First-Screen Impact:** Evaluates the presence of quantified proof points above the fold.
