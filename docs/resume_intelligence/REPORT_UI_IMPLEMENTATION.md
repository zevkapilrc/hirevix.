# HIREVIX — RESUME INTELLIGENCE REPORT UI IMPLEMENTATION SPECIFICATION

**Version:** 3.0  
**Target Path:** `/resume/report/[analysisId]` and `/resume/analyze/result/[id]`  
**Design Tokens:** Satoshi Bold 700 headings (`#1B1535`), General Sans body (`#51607A`), Crisp White (`#FFFFFF`), Lavender border (`#E9E2FF`), Brand Purple (`#6941F5`), Emerald Green (`#10B981`), Amber Warning (`#F59E0B`), Coral Danger (`#EF4444`).

---

## 1. Page Architecture & Section Hierarchy

The Resume Intelligence Report interface provides an editorial, executive-level document review:

1. **Sticky Top Action Bar:**
   - Candidate Name & Target Role
   - Analyzed Date & Document Name
   - Quick Action CTAs: "Re-analyze Document", "Open in Resume Studio", "Download PDF Summary", "Share Report"
   - Overall Readiness Ring / Score Indicator

2. **Executive Summary Card:**
   - One-Line Verdict & Executive Assessment
   - Overall ATS Score & Compatibility Grade (e.g. `84 / 100` — "Strong Match")
   - Projected Score if high-priority recommendations are applied (`94 / 100`)
   - 6-Second Recruiter Visual Skim Verdict

3. **Dynamic 5-Dimension Category Score Grid:**
   - Content Quality (Action Verbs, STAR phrasing, clarity)
   - Format & Structure (Section headers, hierarchy, timeline order)
   - Keywords & Role Fit (Domain competencies, skill density)
   - Quantified Impact (Metric density, Google XYZ formula compliance)
   - Machine Readability (Single-column layout, font encoding, ATS compliance)
   - *Strict Rule:* 100% computed from deterministic check points — ZERO hardcoded 88/92/82/76/95 numbers!

4. **Interactive 28-Point ATS Compliance Audit Drawer / Table:**
   - Filter by Status: All (28) | Failing | Warning | Passing
   - Filter by Pillar: Parsability | Keywords | Structure | Quantification | Readability
   - Expandable check rows with earned vs max points, exact resume evidence quotes, and actionable recommendations.

5. **Split-Screen Manuscript & Margin Notes (Interactive Viewport):**
   - Left Pane: Line-numbered verbatim resume manuscript with syntax highlighting for section headers, bullet points, and contact anchors.
   - Right Pane / Margin Notes: Contextual callouts tied to specific line numbers (Critical issues in red, Improvements in amber, Verified strengths in green).

6. **Bullet Point Transformation Studio (Before vs After):**
   - Side-by-side card comparison:
     - `Original Bullet` (from uploaded resume)
     - `Optimized Bullet` (quantified with Google XYZ formula)
     - `Reasoning` (explaining why the revised version scores higher)
     - `Copy to Clipboard` and `Send to Resume Studio` buttons.

7. **Categorized Skills Intelligence:**
   - Explicit Skills (Listed in Skills section)
   - Demonstrated Skills (Proven in Experience & Projects)
   - Missing High-Value Skills (Recommended for the role)

8. **Priority Improvement Action Plan:**
   - Grouped by urgency:
     - Critical Fixes (Immediate ATS parsing risks)
     - High Impact Improvements (Quantification & active verbs)
     - Polishing & Formatting (Minor alignment or keyword additions)

---

## 2. Interactive Signature Modals

- `RecruiterSimulationModal`: Simulates recruiter eye-tracking path and 6-second skim audit.
- `TailorToJdModal`: Compares candidate resume against a specific target Job Description.
- `ResumeHealthPassportModal`: Downloadable / printable ATS certification badge.
- `AtsChecks28Modal`: Deep-dive modal inspecting all 28 deterministic checks.
- `NeedsYourNumberModal`: Guided prompt asking candidate for exact metrics to populate XYZ bullets.
