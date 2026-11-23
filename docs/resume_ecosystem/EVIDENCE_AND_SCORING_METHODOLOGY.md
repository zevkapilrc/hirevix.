# EVIDENCE AND SCORING METHODOLOGY
## Zero-Hallucination Audit Principles

---

## 1. Grounding Rules

1. **Direct Quotation Requirement**:
   Every reported issue MUST cite the exact line number and extracted character substring from the candidate's document.
2. **Deterministic Evaluation**:
   Two audits of the same resume text must yield identical point scores and identical check classifications.
3. **No Synthetic Faults**:
   The engine never invents weaknesses to create artificial upsell pressure. If all 28 checks pass, the system awards a verified 100/100 score.
4. **Weighted Score Normalization**:
   Overall ATS Score is calculated as:
   `Overall = (Pillar1_Earned / Pillar1_Max * 25) + (Pillar2_Earned / Pillar2_Max * 25) + (Pillar3_Earned / Pillar3_Max * 25) + (Pillar4_Earned / Pillar4_Max * 25)`
