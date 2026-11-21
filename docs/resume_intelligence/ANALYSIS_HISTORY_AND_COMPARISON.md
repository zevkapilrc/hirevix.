# HIREVIX — ANALYSIS HISTORY, VERSION COMPARISON & PERSISTENCE

**Version:** 3.0  
**Scope:** Multi-Version Tracking, Relational Persistence & Delta Scoring  

---

## 1. Relational Database Schema

The Hirevix backend persists candidate resumes across 3 relational models in `backend/app/models/resume.py`:

1. `Resume`: Core document record containing `id`, `user_id`, `filename`, `file_hash`, `file_size`, `file_type`, `raw_text`, `contact_info`, `parsed_data`, `pipeline_status`.
2. `ResumeVersion`: Version timeline capturing `version_number`, `raw_text`, `parsed_data`, `changes_summary`, `created_at`.
3. `ResumeAnalysis`: Analysis snapshot storing `analysis_id`, `overall_score`, `ats_score`, `recruiter_score`, `grammar_score`, `formatting_score`, `keyword_score`, `section_scores`, `checks_28`, `strengths`, `weaknesses`, `improvements`, `full_payload`.

---

## 2. Multi-Version Delta Scoring

When a candidate uploads an improved resume or re-analyzes a modified version:
- **Score Delta:** Shows `+X pts` gain compared to the previous baseline (e.g. `68 -> 84 (+16 pts)`).
- **Fixed Issues Checklist:** Displays issues resolved between versions with strikethrough styling and green resolution badges.
- **Persistent Access:** Accessible via `/resume/report/[analysisId]` or the "Previous Analyses" drawer on `/resume/analyze`.
