# BI-DIRECTIONAL SYNC SPECIFICATION
## Seamless Studio ↔ Intelligence State Synchronization

---

## 1. Data Flow

```
[Resume Upload / Analyze]
        │
        ▼
[FastAPI Parser & 28 ATS Checks]
        │
        ▼
[Report / Analysis Page (/resume/report/:id)]
        │
        ├─────────────────────────────────────────────────┐
        ▼                                                 ▼
[1-Click: Edit in Studio]                   [1-Click: Use This Template]
        │                                                 │
        ├─────────────────────────────────────────────────┘
        ▼
[convertAnalysisResultToResumeData()]
        │
        ▼
[useTemplateEngineStore.getState().setResumeData(data)]
[localStorage.setItem('hirevix_analyzed_resume_data')]
        │
        ▼
[Resume Studio Workspace (/resume/builder?from=analysis)]
        │
        ▼
[Live Canvas Editing + Top Actions: Fix Mistakes, Check & Tailor, Rearrange]
        │
        ▼
[Export PDF with verified server watermark entitlement]
```

---

## 2. Zero-Data-Loss Invariant

Transitioning between Analysis and Studio guarantees:
- All company names, job titles, dates, and locations remain intact.
- Hidden sections remain preserved in memory rather than pruned.
- User custom edits in Studio persist to LocalStorage and backend sessions.
