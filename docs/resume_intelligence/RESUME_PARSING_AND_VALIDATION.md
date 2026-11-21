# HIREVIX — RESUME PARSING & EXTRACTION VALIDATION SPECIFICATION

**Version:** 3.0  
**Scope:** Extraction Normalization, Entity Validation & Section Detection  

---

## 1. Extraction Validation Workflow

```
[Uploaded Document] -> [Multi-Format Extractor] -> [Full Raw Text]
       |
       v
[Extraction Self-Check]
   - Word count density check (min 45 words)
   - Core section presence (Experience, Education, Skills)
   - Contact anchor verification (Name, Email, Phone, URLs)
   - Character encoding integrity
       |
       +---> [If Incomplete / Sparse (<45 words)] -> Log Low-Confidence & Flag Warning
       |
       +---> [If Validated] -> Pass to 28-Point Deterministic Engine & Analysis Swarm
```

---

## 2. Section Header Recognition Taxonomy

To support international resumes and varied career paths, the parser matches section headers against broad canonical aliases:

- **Experience:** `Work Experience`, `Professional Experience`, `Employment History`, `Work History`, `Experience`, `Clinical Experience`, `Clinical Rotations`, `Articleship`, `Teaching Experience`, `Field Experience`.
- **Education:** `Education`, `Academic Background`, `Academic Credentials`, `Degrees`, `Educational Qualifications`, `Qualifications`.
- **Skills:** `Skills`, `Technical Skills`, `Core Competencies`, `Key Skills`, `Domain Skills`, `Clinical Skills`, `Areas of Expertise`, `Technologies`, `Toolbox`.
- **Projects:** `Projects`, `Key Projects`, `Academic Projects`, `Technical Projects`, `Field Trials`, `Case Studies`, `Research Work`, `Portfolio`.
- **Certifications:** `Certifications`, `Licenses & Certifications`, `Professional Accreditations`, `Certificates`, `Licensure`.
- **Summary:** `Professional Summary`, `Summary`, `Profile`, `About Me`, `Executive Summary`, `Career Objective`.

---

## 3. Contact Anchor Extraction Engine

1. **Name Extraction:**
   - Evaluates the top 3-5 lines of the document.
   - Filters out common resume keywords (`Curriculum Vitae`, `Resume`, `Software Engineer`, `Profile`).
   - Validates using capitalized title case heuristics and PyMuPDF header font sizing.
2. **Email Extraction:**
   - Strict RFC-compliant regex with whitespace stripping.
3. **Phone Extraction:**
   - International telephony patterns (+91, +1, +44, international country prefixes) with delimiter normalization.
4. **Links & Portfolio:**
   - Detects both explicit text links and underlying PDF Annot/Action hyperlinks (`LinkedIn`, `GitHub`, `LeetCode`, `HackerRank`, `Behance`, personal domain portfolios).
