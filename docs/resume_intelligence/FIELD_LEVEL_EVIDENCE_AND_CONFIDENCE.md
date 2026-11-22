# HIREVIX — FIELD-LEVEL EVIDENCE & CONFIDENCE MODEL
## Traceability, Zero-Hallucination Grounding & Evidence Links

**Verification Engine:** Truth Grounding & Multi-AI Cross-Validation  
**Confidence Threshold:** >= 70% Required for Auto-Approval  

---

## 1. Traceability Architecture

Every field extracted from an uploaded resume is paired with field-level evidence metadata:

```json
{
  "name": {
    "value": "Alexander Chen",
    "source": "Document Header (Page 1)",
    "confidence": 98.5,
    "validation_status": "VERIFIED"
  },
  "education": [
    {
      "institution": "Stanford University",
      "degree": "Master of Science in Computer Science",
      "startDate": "2015",
      "endDate": "2017",
      "grade": "3.92/4.0",
      "source_text": "Stanford University | Master of Science in Computer Science | 2015 - 2017 | GPA: 3.92/4.0",
      "confidence": 97.0
    }
  ]
}
```

---

## 2. Evidence Grounding Rules

1. **Direct String Alignment:** The extracted value must have a substring or fuzzy token match in the raw document text.
2. **Confidence Computation:**
   - **Exact Substring Match:** 95–100% confidence.
   - **Normalized Regex Match:** 85–95% confidence.
   - **Heuristic Boundary Inferred:** 70–85% confidence.
   - **Unconfirmed / Inferred:** <70% confidence (triggers `invalidFields` warning).
3. **No Phantom Extraction:** If the source resume omits a phone number or GitHub link, the confidence is set to `0` and value to `null`. The system NEVER fabricates mock data.
