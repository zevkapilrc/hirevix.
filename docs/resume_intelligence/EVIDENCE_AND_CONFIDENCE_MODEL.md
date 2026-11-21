# HIREVIX — EVIDENCE GROUNDING & CONFIDENCE SCORING MODEL

**Version:** 3.0  
**Principle:** Zero Hallucination & Verifiable Proof  

---

## 1. Zero-Hallucination Policy

Traditional generative AI models tend to fabricate achievements when analyzing resumes (e.g., claiming a candidate managed \$5M budgets or 10,000 servers when no such text exists).

Hirevix implements a **strict token-grounded verification model**:
1. Every reported strength or issue must quote the **exact snippet** from the resume.
2. If an experience bullet does not include measurable metrics, the model suggests:
   `"Add quantifiable percentage, throughput, or revenue metric if available"`
   rather than fabricating a metric.
3. Every detected skill is mapped to its exact occurrences in the resume manuscript.

---

## 2. Confidence Tiering

| Confidence Tier | Threshold | Criteria | UI Indicator |
| :--- | :---: | :--- | :--- |
| **High Confidence** | 85% - 100% | Full multi-page extraction, all core sections detected, clear contact anchors | Green badge with verified shield |
| **Moderate Confidence** | 70% - 84% | Good text extraction, minor non-standard section naming | Amber warning badge |
| **Low / Review Needed** | < 70% | Sparse text (<45 words), possible scanned image without OCR | Red alert badge with diagnostic trace |

---

## 3. Telemetry Transparency

Candidates are shown the exact extraction metrics:
- Total words extracted
- Total characters extracted
- Detected pages
- OCR status (Native text vs Vision OCR)
- Clean single-column layout verification
