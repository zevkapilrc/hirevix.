# HIREVIX RESUME STUDIO 2.0 — REGRESSION TEST REPORT
## System Compatibility, ATS Scoring Engine & Database Preservation

**Author:** Antigravity Autonomous Systems Engineer  
**Date:** November 19, 2026  
**Status:** ZERO REGRESSIONS  

---

## 1. Regression Check Matrix

| Feature / Domain | Check Performed | Invariant Verified | Status |
|---|---|---|:---:|
| **28-Point ATS Scoring Engine** | `/resume/analyze` route & scoring logic | Completely preserved, unaltered, independent of Quality Assistant | **PASS** |
| **Existing Resume Database** | SQLite `resumes` and `resume_versions` tables | All historical user records and versions preserved intact | **PASS** |
| **Template Registry** | `RESUME_TEMPLATES_REGISTRY` (8+ templates) | Dynamic switching without loss of candidate content | **PASS** |
| **Auth & Google Sign-In** | NextAuth + FastAPI backend JWTs | Backward compatible with existing session cookies & headers | **PASS** |
| **Undo / Redo History** | `useResumeHistory` stack | In-memory 50-step snapshot stack functions smoothly via `Ctrl+Z` / `Ctrl+Y` | **PASS** |
| **Mobile Bottom Bar** | Mobile breakpoint switching | Clean toggle between Edit, Preview, and Customize without layout shifts | **PASS** |

---

## 2. Separation of Concerns: ATS Engine vs. Quality Assistant

To eliminate candidate confusion:
1. **Resume Quality Assistant (Studio Real-Time):**
   - Lightweight, instant, heuristic writing hygiene check running locally inside the builder (`frontend/src/modules/builder/qualityAssistant.ts`).
   - Audits action verb usage, metric density, pronoun removal, and section completeness.
   - Designed for instant, keystroke-by-keystroke feedback.
2. **28-Point ATS Intelligence Engine (`/resume/analyze`):**
   - Deep algorithmic parser analyzing keyword frequency, parseability across commercial ATS architectures (Workday, Greenhouse, Lever, Taleo), and job description gap matching.
   - Accessible via direct launch buttons in the Studio Header and Quality Assistant Drawer footer ("28-Point ATS Lab").
