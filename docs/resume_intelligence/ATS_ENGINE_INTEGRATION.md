# HIREVIX — 28-POINT DETERMINISTIC ATS ENGINE INTEGRATION

**Engine Version:** HIREVIX-28PT-DETERMINISTIC-V1  
**Architecture:** Layer A Deterministic Evaluation Engine  
**Authoritative Source:** `backend/app/services/analyzer/ats_engine.py`  

---

## 1. Engine Philosophy & Zero-Fake-Data Standard

Unlike systems that prompt an LLM to guess an arbitrary ATS score (e.g. "Rate this resume 84/100"), Hirevix evaluates resumes against **28 discrete, auditable, deterministic rules**. Every point deducted is backed by verifiable document evidence and carries an actionable remediation formula.

Total possible points across all 28 checks: **100.0 points**.

---

## 2. The 5 Core ATS Pillars & Point Allocations

| Pillar | Focus | Max Points | Key Checks Included |
| :--- | :--- | :---: | :--- |
| **1. Parsability** | Machine readability, column flow, font encoding | 22.0 pts | Single-column DOM stream, UTF-8 clean text, contact anchors in header, active URL format |
| **2. Keywords** | Domain skill presence, role competency density | 27.0 pts | Core technical skills, specialized tools, industry terminology, certifications |
| **3. Structure** | Standard section headers, chronological ordering | 18.0 pts | Experience, Education, Skills headers, reverse-chronological dates, job title prominence |
| **4. Quantification** | Google XYZ formula, measurable metrics | 18.0 pts | Metric density (% and $), scale indicators, business impact quantification |
| **5. Readability** | Action verbs, duty statement elimination, tone | 15.0 pts | Strong action verb openings, absence of passive phrasing ("responsible for"), concise bullets |

---

## 3. Complete Inventory of the 28 Deterministic Checks

1. `chk_01_single_column`: Layout readability — single-column flow verified without interleaved multi-column blocks. (4.0 pts)
2. `chk_02_utf8_encoding`: Character encoding standard — absence of corrupted replacement glyphs or unmapped characters. (3.0 pts)
3. `chk_03_contact_anchors`: Header contact discovery — valid candidate email and phone format extracted within first 4 lines. (4.0 pts)
4. `chk_04_online_profiles`: Professional portfolio presence — valid LinkedIn, GitHub, or live portfolio URL. (3.0 pts)
5. `chk_05_recognized_headers`: Standard section headers — presence of Experience, Education, and Skills canonical sections. (4.0 pts)
6. `chk_06_chronology_order`: Reverse chronological sequence — positions listed with most recent dates first. (3.0 pts)
7. `chk_07_action_verb_density`: Tier-1 / Tier-2 action verb openings on bullet points (>70% density). (4.0 pts)
8. `chk_08_google_xyz_formula`: Quantified outcome density — measurable metrics (% improvements, latency reductions, revenue scale). (4.0 pts)
9. `chk_09_passive_duty_words`: Absence of passive duty phrases ("responsible for", "duties included", "tasked with"). (3.0 pts)
10. `chk_10_buzzword_hygiene`: Absence of cliché corporate buzzwords ("synergy", "go-getter", "disruptive"). (2.0 pts)
11. `chk_11_bullet_length_balance`: Bullet length ergonomics — between 12 and 35 words per bullet for optimal recruiter skim. (3.0 pts)
12. `chk_12_bullet_count_per_role`: Role depth — 3 to 6 structured bullets per major professional role. (3.0 pts)
13. `chk_13_technical_skills_section`: Distinct Technical / Domain Skills section formatted for automated ATS parsing. (4.0 pts)
14. `chk_14_skill_categorization`: Grouped skill taxonomy (Languages, Frameworks, Cloud, Databases) rather than unorganized lists. (3.0 pts)
15. `chk_15_demonstrated_skill_proof`: Skills mentioned in skills list are corroborated with context in experience bullets. (4.0 pts)
16. `chk_16_education_credentials`: Degree name, major, and accredited institution clearly identifiable. (4.0 pts)
17. `chk_17_gpa_date_normalization`: Graduation year format and normalized academic indicators. (3.0 pts)
18. `chk_18_project_descriptions`: Key technical or academic projects with technology stack attribution. (4.0 pts)
19. `chk_19_certifications_licenses`: Recognized industry certifications or professional licenses. (3.0 pts)
20. `chk_20_summary_impact`: Professional summary under 4 sentences with clear value proposition (no empty clichés). (3.0 pts)
21. `chk_21_page_length_standard`: Length compliance (1 page for <5 yrs experience, max 2 pages for senior candidates). (3.0 pts)
22. `chk_22_font_consistency`: Uniform typographical scale without erratic font jumping. (3.0 pts)
23. `chk_23_margin_whitespace`: Balanced whitespace percentage (30% to 50% white space ratio). (3.0 pts)
24. `chk_24_table_box_absence`: Absence of complex nested table layouts or graphical text boxes that break parsers. (3.0 pts)
25. `chk_25_file_format_purity`: File format standard compliance (valid PDF 1.4+ or clean DOCX). (3.0 pts)
26. `chk_26_date_consistency`: Uniform date formatting throughout document (e.g. "MMM YYYY - MMM YYYY"). (3.0 pts)
27. `chk_27_location_clarity`: Geographic location anchors provided in standard City, State/Country format. (2.0 pts)
28. `chk_28_edu_chronology`: Degree & Chronology consistency — academic timeline aligns seamlessly with work history. (2.0 pts)

---

## 4. Response Mapping to Frontend

The complete check list is returned in `checks28` and `checks`. Each item contains:
```typescript
interface AtsCheckItem {
  id: string | number;
  name: string;
  pillar: "Parsability" | "Keywords" | "Structure" | "Quantification & Impact" | "Readability & Action Verbs";
  category: string;
  status: "PASS" | "WARN" | "FAIL";
  earned_points: number;
  max_points: number;
  evidence: string; // Verbatim snippet from resume
  recommendation: string; // Exact action to earn full points
}
```

The frontend Interactive ATS Drawer groups checks by Pillar and Status, allowing candidates to toggle between All, Failing, Warning, and Passed checks with instant evidence highlights.
