# HIREVIX — TEMPLATE AUTOFILL IMPLEMENTATION
## Client-Side Hydration, Persistence & Instant Template Switching

**Modules:**  
- `frontend/src/modules/templates/utils/resumeDataAdapter.ts`  
- `frontend/src/modules/templates/utils/usePersonalizedResumeData.ts`  
- `frontend/src/modules/templates/store/useTemplateEngineStore.ts`  

---

## 1. Autofill Lifecycle Architecture

```
User Uploads Resume
        │
        ▼
FastAPI Pipeline Analyses & Emits JSON (`schemaVersion: 3.0`)
        │
        ▼
Frontend `convertAnalysisResultToResumeData(analysisResult)`
        │
        ├──> Maps 14 Canonical Sections (Zero Fields Dropped)
        │
        ├──> Updates Zustand `useTemplateEngineStore.getState().setResumeData(converted)`
        │
        └──> Persists to `localStorage["hirevix_analyzed_resume_data"]`
                │
                ▼
User Navigates to `/templates` or `/resume/studio`
        │
        ▼
`usePersonalizedResumeData` Hook Priority 1:
Pulls Converted Analysis Result Instantly
        │
        ▼
All 15 Templates Immediately Render User's Exact Data
```

---

## 2. Instant Template Switching

When a user switches between templates (e.g. from `DoubleColumnTemplate` to `IvyLeagueTemplate` or `HighPerformerTemplate`):
1. **Zero Data Re-fetching:** The canonical `ResumeData` object in Zustand store is passed directly into the newly selected template component.
2. **No Field Loss:** Because all 15 templates read from the same `ResumeData` contract, switching templates changes solely the visual typography, layout hierarchy, and spacing—never the content.
3. **Instant Preview:** Re-render occurs in <16ms (60 FPS) without loading spinners or network round-trips.
