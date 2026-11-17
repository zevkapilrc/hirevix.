# Walkthrough — Fix Resume Data Leakage & Session Isolation

## 1. Overview & Root Cause Analysis

### What Caused the Data Leakage?
The resume analysis pipeline in Hirevix suffered from **cross-contamination, hardcoded candidate fallbacks, and state persistence leaks** across multiple architectural layers:

1. **`frontend/app/api/analyze-resume/route.ts`**:
   - In the Next.js API analysis engine, the project rewrite builder and structured education extractor contained hardcoded fallback strings referencing user Kapil's background:
     - Education: `"Dhanalakshmi Srinivasan Engineering College"`, `"B.Tech Artificial Intelligence & Data Science"`, `"8.6 CGPA"`.
     - Projects: `"AgroGuard-AI (Crop Disease Diagnostic Platform)"` with `"10k+ plant leaf samples with 94% accuracy"`.
     - Experience: `"Cognitive Labs"`, `"AI Developer Intern"`.
   - When a newly uploaded resume had empty or unparsed sections, the system silently injected these hardcoded templates instead of keeping missing fields `[]` or `null`.

2. **`frontend/src/modules/templates/utils/resumeDataAdapter.ts`**:
   - The data adapter that translates analysis results to the template engine had hardcoded fallback objects:
     - Companies: `"Tech Solutions Lab"`.
     - Projects: `"AI Decision & Analytics Engine"`.
     - Institutions: `"Engineering Institution"`.
     - Languages: `["English (Professional)", "Tamil / Regional (Native)"]`.
   - This caused any new candidate without projects or languages to inherit these synthetic entries.

3. **`frontend/app/(app)/profile/page.tsx` & `ProfileSetupStepperModal.tsx`**:
   - Personal profile states and form defaults were pre-filled with `"Kapil Dev"`, `"zevkapilrc@gmail.com"`, `"Chennai"`, `"Dhanalakshmi Srinivasan Engineering College"`, and `"Cognitive Labs"`.

4. **`EnhancvResumeIntelligence.tsx`**:
   - Diff comparisons and recruiter findings contained static hardcoded findings referencing `"Developed AI crop monitoring prototype"` and `"10k+ data samples"`.

5. **Zustand Stores & Session Lifecycles**:
   - When uploading a new resume, previous analysis state was not atomically cleared across `useResumeAIStore`, `useCareerProfileStore`, `useTemplateEngineStore`, and `localStorage`.
   - In-flight requests from earlier uploads could race and overwrite newer analysis results due to the lack of `AbortController` cancellation and cryptographic `resumeId`/`requestId`/`textHash` validation.

---

## 2. Changes Made & Files Modified

| Component / Layer | File Modified | Fix Summary |
|---|---|---|
| **Next.js Analysis API** | [`frontend/app/api/analyze-resume/route.ts`](file:///c:/Users/zevka/OneDrive/Desktop/CareerIQ-v3/frontend/app/api/analyze-resume/route.ts) | Removed all hardcoded college, project, and skill fallbacks. Added SHA-256 text hashing, strict evidence-grounded extraction, and zero-hallucination project rewrites. |
| **Resume Data Adapter** | [`frontend/src/modules/templates/utils/resumeDataAdapter.ts`](file:///c:/Users/zevka/OneDrive/Desktop/CareerIQ-v3/frontend/src/modules/templates/utils/resumeDataAdapter.ts) | Removed all fake fallback companies, projects, colleges, and languages. All missing sections return strict `[]` / `null`. |
| **Resume AI Zustand Store** | [`frontend/src/modules/resume-ai/store/useResumeAIStore.ts`](file:///c:/Users/zevka/OneDrive/Desktop/CareerIQ-v3/frontend/src/modules/resume-ai/store/useResumeAIStore.ts) | Implemented `startUploadSession`, `activeResumeId`, `activeRequestId`, `activeTextHash`, `AbortController` request cancellation, and atomic multi-store reset. |
| **Client API Client** | [`frontend/src/modules/resume-ai/api/resume-api.ts`](file:///c:/Users/zevka/OneDrive/Desktop/CareerIQ-v3/frontend/src/modules/resume-ai/api/resume-api.ts) | Binds `resumeId`, `requestId`, and `AbortSignal` across FastAPI and Next.js fallback endpoints. |
| **Resume AI Page** | [`frontend/app/(app)/resume-ai/page.tsx`](file:///c:/Users/zevka/OneDrive/Desktop/CareerIQ-v3/frontend/app/(app)/resume-ai/page.tsx) | Atomic state reset on file select, dynamic session ID generation, and removal of hardcoded error fallbacks. |
| **Career Profile Store** | [`frontend/src/store/useCareerProfileStore.ts`](file:///c:/Users/zevka/OneDrive/Desktop/CareerIQ-v3/frontend/src/store/useCareerProfileStore.ts) | Upgraded `resetForNewResume()` to clear all storage keys; upgraded `syncFromAnalysisResult` to perform strict isolated field replacement without merging stale candidate fields. |
| **Template Engine Store** | [`frontend/src/modules/templates/store/useTemplateEngineStore.ts`](file:///c:/Users/zevka/OneDrive/Desktop/CareerIQ-v3/frontend/src/modules/templates/store/useTemplateEngineStore.ts) | Added `resetForNewResume()` to clear resume builder template state upon new resume upload. |
| **Enhancv Intelligence View** | [`frontend/app/(app)/resume-ai/components/EnhancvResumeIntelligence.tsx`](file:///c:/Users/zevka/OneDrive/Desktop/CareerIQ-v3/frontend/app/(app)/resume-ai/components/EnhancvResumeIntelligence.tsx) | Dynamically ground findings, diff changes, and skill categories from actual extracted resume data. |
| **Profile Forms & Modals** | [`frontend/src/components/profile/ProfileSetupStepperModal.tsx`](file:///c:/Users/zevka/OneDrive/Desktop/CareerIQ-v3/frontend/src/components/profile/ProfileSetupStepperModal.tsx) & [`frontend/app/(app)/profile/page.tsx`](file:///c:/Users/zevka/OneDrive/Desktop/CareerIQ-v3/frontend/app/(app)/profile/page.tsx) | Removed all hardcoded personal defaults (`zevkapilrc@gmail.com`, `Dhanalakshmi Srinivasan`, `Cognitive Labs`). |
| **FastAPI Backend Route** | [`backend/app/routes/v1/resume.py`](file:///c:/Users/zevka/OneDrive/Desktop/CareerIQ-v3/backend/app/routes/v1/resume.py) | Forward `resume_id`, `request_id`, and `file_hash` to multi-stage orchestrator. |
| **Multi-Stage Orchestrator** | [`backend/app/services/orchestrator.py`](file:///c:/Users/zevka/OneDrive/Desktop/CareerIQ-v3/backend/app/services/orchestrator.py) | Preserves caller `resume_id`, generates SHA-256 `text_hash`, binds cryptographic IDs, and returns empty `projects: []` when candidate has no projects. |
| **Recruiter Agent** | [`backend/app/services/gemini_agents/recruiter_agent.py`](file:///c:/Users/zevka/OneDrive/Desktop/CareerIQ-v3/backend/app/services/gemini_agents/recruiter_agent.py) | Removed hardcoded `120k txns/mo` metric fallback; dynamically grounds strengths from extracted candidate skills. |

---

## 3. End-to-End Verification & Test Results

### Test 1: Frontend Direct Extraction & Conversion Isolation (`scripts/test_direct_isolation.mjs`)
Tested 3 completely distinct candidate profiles:
1. **Candidate 1 (Alice Walker - Senior Backend/ML Engineer)**:
   - Skills: `Python`, `Go`, `FastAPI`, `Kafka`, `Redis`, `PostgreSQL`
   - Education: `University of California, Berkeley`
   - Projects: `StreamPulse - Distributed Analytics Platform`
2. **Candidate 2 (Bob Martinez - Registered Nurse)**:
   - Skills: `Patient Care`, `Cardiac Monitoring`, `Emergency Triage`
   - Education: `Rush University College of Nursing`
   - Projects: `[]` (Clean empty array, 0 fake projects injected)
   - Certifications: `Registered Nurse`, `ACLS`, `BLS`
3. **Candidate 3 (Charlie Davis - Minimalist English Fresher)**:
   - Skills: `Content Writing`, `Copy Editing`, `Proofreading`
   - Education: `Boston University`
   - Experience: `[]` (Clean empty array, 0 fake companies injected)
   - Projects: `[]` (Clean empty array, 0 fake projects injected)

**Result**:
```
================================================================
🔍 RUNNING DIRECT EXTRACTION & DATA ISOLATION VERIFICATION
================================================================
✅ Candidate 1 (Alice Walker - AI/Backend Engineer) Converted:
   Name: Alice Walker
   Languages: [ 'Python', 'Go' ]
   Education: [ 'University of California, Berkeley' ]
   Projects: [ 'StreamPulse - Distributed Analytics Platform' ]

----------------------------------------------------------------
Testing Candidate 2 (Bob Martinez - Registered Nurse)...
✅ Candidate 2 (Bob Martinez - Nurse) Converted:
   Name: Bob Martinez
   Skills (Tech/Tools): [ 'Patient Care', 'Cardiac Monitoring', 'Emergency Triage', 'Clinical Assessment' ]
   Education: [ 'Rush University College of Nursing' ]
   Projects (Expected Empty): []
   Certifications: [ 'Registered Nurse (Illinois State Board of Nursing)', 'Advanced Cardiovascular Life Support (ACLS)', 'Basic Life Support (BLS)' ]

----------------------------------------------------------------
Testing Candidate 3 (Charlie Davis - Minimalist English Fresher)...
✅ Candidate 3 (Charlie Davis - Minimalist Fresher) Converted:
   Name: Charlie Davis
   Experience (Expected Empty): []
   Projects (Expected Empty): []
   Education: [ 'Boston University' ]

================================================================
🏆 VERIFICATION SUCCESSFUL: 100% DATA ISOLATION CONFIRMED!
================================================================
```

---

### Test 2: Backend Orchestrator Multi-Stage Isolation (`tests/test_isolation_backend.py`)
Executed Python backend orchestrator with identical 3 distinct resumes:
- Verified distinct SHA-256 `textHash` computation for every resume (`a723a1619327496f` vs `5c25e6a7bf16525a`).
- Verified `res_alice_101`, `res_bob_202`, and `res_charlie_303` session IDs are strictly preserved.
- Verified 0 cross-contamination across all fields.

**Result**:
```
================================================================
TESTING BACKEND MULTI-STAGE ORCHESTRATOR ISOLATION
================================================================
[PASS] Analysis 1 Complete:
   Name: Alice Walker
   ResumeId: res_alice_101
   TextHash: a723a1619327496f

[PASS] Analysis 2 Complete:
   Name: Bob Martinez
   ResumeId: res_bob_202
   TextHash: 5c25e6a7bf16525a
   Projects: []

[PASS] Analysis 3 Complete:
   Name: Charlie Davis
   ResumeId: res_charlie_303
   Structured Experience: []
   Structured Projects: []

================================================================
ALL BACKEND ISOLATION TESTS PASSED (100% SUCCESS)!
================================================================
```
