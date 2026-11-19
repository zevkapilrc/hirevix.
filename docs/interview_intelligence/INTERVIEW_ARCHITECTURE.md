# Hirevix Interview Intelligence Platform — Architectural Design

## 1. System Architecture Overview

The Hirevix Interview Intelligence Platform functions as an integrated subsystem within the Hirevix AI Career Operating System. It connects candidate capability evidence (profile, skills, resume claims) with hiring bar expectations from top technology employers.

```mermaid
flowchart TD
    subgraph Frontend["Hirevix App (Next.js 14 App Router)"]
        Nav["Universal Authoritative MarketingNavbar (72px Sticky)"]
        SubNav["InterviewHubNav (5 Unified Workspaces)"]
        
        Overview["InterviewOverviewWorkspace\n(/interview)"]
        QBank["QuestionBankWorkspace\n(/interview/questions)"]
        Prep["InterviewPrepWorkspace\n(/interview/prep)"]
        Mock["MockInterviewWorkspace\n(/interview/mock)"]
        Analytics["InterviewAnalyticsWorkspace\n(/interview/analytics)"]
    end

    subgraph State["Client State & Context"]
        ProfileStore["useCareerProfileStore (Zustand)"]
        ResumeCtx["useResume Context"]
        LocalStorage["Client Storage (Drills, Bookmarks, Sessions)"]
    end

    subgraph Backend["FastAPI Backend Services"]
        RouterV1["app.routes.v1.interviews\n(/api/v1/interviews/*)"]
        RouterLegacy["app.routes.interview\n(/interview/*)"]
        
        SessionMgr["InterviewSessionManager"]
        EvidenceEval["EvidenceEvaluationEngine"]
        LiveDialogue["LiveDialogueController"]
        ElevenLabs["ElevenLabsService (TTS / Conversational)"]
    end

    subgraph Persistence["Database & External APIs"]
        DB[(PostgreSQL / SQLite)]
        ElevenLabsAPI["ElevenLabs Conversational AI API"]
        GeminiAPI["Gemini AI Gateway"]
    end

    Nav --> Frontend
    SubNav --> Overview
    SubNav --> QBank
    SubNav --> Prep
    SubNav --> Mock
    SubNav --> Analytics

    Frontend <--> State
    Overview --> RouterV1
    Analytics --> RouterV1
    Mock --> RouterV1
    Mock --> RouterLegacy
    Prep --> RouterV1
    QBank --> RouterLegacy

    RouterV1 --> SessionMgr
    RouterV1 --> EvidenceEval
    RouterV1 --> LiveDialogue
    RouterV1 --> ElevenLabs

    SessionMgr --> DB
    EvidenceEval --> GeminiAPI
    ElevenLabs --> ElevenLabsAPI
```

---

## 2. Core Workflows & Lifecycles

### 2.1 Discover → Prepare → Practice → Evaluate → Improve Loop
1. **Discover**: Candidates explore the Question Bank filtered by target role (`AI Engineer`, `Backend`, `System Architect`) and categories (`Coding`, `System Design`, `Behavioral STAR`).
2. **Prepare**: Candidates follow a structured 21-day curriculum divided into 3 progressive weekly milestones with targeted practice drills and real-time concept matching.
3. **Practice**: Candidates engage in timed mock interview simulations across Text, Voice, or Video delivery modes with senior rubric bars.
4. **Evaluate**: Candidate answers undergo multi-dimensional objective grading (Technical Accuracy, Problem Solving, Relevance, Conceptual Depth, Communication, Clarity).
5. **Improve**: Recurring concept omissions are persisted as unresolved weaknesses with actionable next steps.
6. **Repeat**: Weak areas dynamically adjust recommended drills and milestone priorities.

### 2.2 Mock Interview Session State Machine
```mermaid
stateDiagram-v2
    [*] --> Setup: User Enters /interview/mock
    Setup --> Active: Launch Simulation (Track, Role, Difficulty, Mode)
    Active --> Evaluating: Submit Round Answer
    Evaluating --> RoundEval: Score & Rubric Generated
    RoundEval --> Active: Next Question Round
    RoundEval --> Completed: All Rounds Finished
    Active --> Paused: Pause Timer
    Paused --> Active: Resume Timer
    Active --> [*]: Exit Session (Progress Preserved)
    Completed --> [*]: View Final Report & Export to Passport
```

---

## 3. Component Hierarchy

```
frontend/app/(app)/interview/
├── layout.tsx
├── page.tsx                    (Routes tab: overview, questions, prep, mock, analytics)
├── questions/page.tsx          (Question Bank direct route)
├── prep/page.tsx               (Preparation Plan direct route)
├── mock/page.tsx               (Mock Interview simulation route)
└── analytics/page.tsx          (Interview Analytics direct route)

frontend/src/components/interview/
├── InterviewHubNav.tsx         (5-Tab Sub-navigation header with live status badges)
├── InterviewOverviewWorkspace.tsx (Hero, 5-dim readiness, prep summary, activity, recs)
├── QuestionBankWorkspace.tsx   (Catalog, taxonomy filter, search, detail modal, learned/revision)
├── InterviewPrepWorkspace.tsx  (21-day milestones, interactive practice drills, voice dictation)
├── MockInterviewWorkspace.tsx  (Simulation suite, Text/Voice/Video modes, follow-up, rubrics)
└── InterviewAnalyticsWorkspace.tsx (Composite readiness, 5 dimensions, track perf, weaknesses)
```
