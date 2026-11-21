# HIREVIX — RESUME UPLOAD WORKSPACE DESIGN SPECIFICATION

**Document Version:** 2.0  
**Target Path:** `/resume/analyze` (and alias `/resume/upload`)  
**Design Tokens:** Satoshi Bold 700 headings (`#1B1535`), General Sans body (`#51607A`), Crisp White (`#FFFFFF`), Lavender border (`#E9E2FF`), Brand Purple (`#6941F5`), Emerald Green (`#10B981`), Amber Warning (`#F59E0B`).

---

## 1. Product Vision & User Experience

The Resume Upload workspace serves as the gateway to the Hirevix Career Intelligence ecosystem. Rather than presenting a utilitarian file input, it delivers an editorial, reassuring, and premium experience that clearly communicates value, privacy, and technical rigor.

### Key Visual & Functional Mandates:
1. **Hero Header:**
   - Heading: `"Understand Your Resume. Unlock Your Potential."`
   - Subtitle: `"Upload your resume for an instant, evidence-backed evaluation powered by our 28-point deterministic ATS engine and recruiter visual simulation."`
   - Typographic hierarchy: Satoshi Bold 700 (36px desktop / 28px mobile) with General Sans medium body.
2. **Analysis Mode Selection (Tabs / Cards):**
   - **General Analysis Mode (Default):** Evaluates overall ATS readability, content strength, action verb density, and quantifiable impact across any career stage or discipline.
   - **Job-Specific Analysis Mode:** Activates targeted role matching, keyword alignment, and critical skill gap analysis against an optional target job title, industry, or job description.
3. **Interactive File Dropzone:**
   - Supports drag-and-drop and standard file browsing.
   - Accepted Formats: PDF, DOCX, DOC, TXT (up to 15MB).
   - Real-time client-side validation: format check, file size verification, and corrupted stream detection before transmission.
   - File Selected State: Displays file name, file size, format badge, and instant remove/replace actions.
4. **Target Role & Context Configuration (Optional / Mode Dependent):**
   - Target Job Title (e.g., "Full Stack Engineer", "Financial Analyst", "Clinical Nurse").
   - Industry / Discipline selector (Technology, Healthcare, Finance & Commerce, Law, Agriculture, Engineering, General).
   - Paste Job Description (collapsible textarea with word count counter).
5. **Interactive Document Preview (Pre-Analysis):**
   - Allows users to review their document before initiating analysis, confirming that the correct file was chosen.
6. **Dynamic Scan Progress State:**
   - 5-stage animated scanning sequence with real telemetry:
     1. Document Extraction & OCR Validation
     2. Candidate Evidence & Contact Anchor Verification
     3. 28-Point Deterministic ATS Machine Evaluation
     4. 6-Second Recruiter Visual Skim Simulation
     5. Verifiable Improvement & Action Plan Synthesis
   - Elapsed timer, active stage spinner, and user-initiated cancel action.
7. **Security & Privacy Trust Anchors:**
   - 256-bit AES encryption badge.
   - Strict zero-training policy (user documents are never used for public LLM training).
   - Session isolation guarantee.

---

## 2. Layout Structure

```
+-----------------------------------------------------------------------------------+
| MarketingNavbar (Hirevix Navigation with Glassmorphism)                            |
+-----------------------------------------------------------------------------------+
|                                                                                   |
|  [Badge: HIREVIX RESUME INTELLIGENCE STUDIO]                                      |
|  H1: Understand Your Resume. Unlock Your Potential.                               |
|  Subtitle: Instant, evidence-backed evaluation powered by our 28-point ATS engine |
|                                                                                   |
|  +-----------------------------------------------------------------------------+  |
|  | Mode Selector:  (•) General Comprehensive Audit   ( ) Target Job Match      |  |
|  +-----------------------------------------------------------------------------+  |
|                                                                                   |
|  +---------------------------------------+ +-----------------------------------+  |
|  | Drag & Drop Upload Zone               | | Target Configuration & Context    |  |
|  | - PDF, DOCX, TXT up to 15MB           | | - Target Role (optional)          |  |
|  | - Real-time validation badges         | | - Target Industry / Domain        |  |
|  | - Instant document preview            | | - Job Description (expandable)    |  |
|  | - File details & remove action        | | - Experience Level (Fresher/Exp)  |  |
|  +---------------------------------------+ +-----------------------------------+  |
|                                                                                   |
|  [ CTA Button: Analyze Resume Now -> ]                                            |
|                                                                                   |
|  +-----------------------------------------------------------------------------+  |
|  | Trust & Privacy Strip: 256-Bit Encrypted | Zero Public LLM Training | Instant   |
|  +-----------------------------------------------------------------------------+  |
|                                                                                   |
|  +-----------------------------------------------------------------------------+  |
|  | Previous Analyses Quick Access (Continuity Drawer)                          |  |
|  +-----------------------------------------------------------------------------+  |
|                                                                                   |
+-----------------------------------------------------------------------------------+
| HirevixFooter                                                                     |
+-----------------------------------------------------------------------------------+
```

---

## 3. Client-Side State Machine

| State | Trigger | UI State |
| :--- | :--- | :--- |
| `IDLE` | Page load | Dropzone empty, target configuration open |
| `FILE_SELECTED` | User drops or selects file | File badge rendered, preview available, CTA enabled |
| `VALIDATING` | Client-side format & size check | Instant error notice if file > 15MB or invalid ext |
| `SCANNING` | User clicks "Analyze Resume Now" | Full-screen or inline animated scanner, 5-stage progress |
| `COMPLETED` | Backend returns `analysisId` | Local storage synced, router pushes to `/resume/report/[id]` |
| `ERROR` | Network failure or unreadable file | Clear error message, diagnostic suggestion, retry CTA |
