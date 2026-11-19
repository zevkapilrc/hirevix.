# Hirevix Career Intelligence Platform — System Architecture & Topology

**Date:** November 2024 / Q4 2024  
**Product:** Hirevix AI Career Operating System  
**Document:** `CAREER_ARCHITECTURE.md`  
**Status:** Validated & Active  

---

## 1. Architectural Philosophy

The Hirevix Career Intelligence Platform functions as a closed-loop career operating system rather than a static catalog of advice. Its core loop is:

```mermaid
flowchart TD
    Discover["01. Discover Direction<br/>(Career Explorer)"] --> Assess["02. Assess Capabilities<br/>(Resume Extraction & Twin)"]
    Assess --> Plan["03. Generate Adaptive Path<br/>(4-Stage Personalized Roadmap)"]
    Plan --> Learn["04. Execute Missions<br/>(Gap-Targeted Challenges)"]
    Learn --> Build["05. Practical Capstone Labs<br/>(Reproducible Code Repos)"]
    Build --> Validate["06. Proof-of-Skill Passport<br/>(Tamper-Evident Evidence)"]
    Validate --> Measure["07. Career Readiness Audit<br/>(Transparent 6-D Weighted Score)"]
    Measure --> Progress["08. Opportunity Alignment<br/>(Grounded Job Matching)"]
    Progress -.->|Skills Evolve / Target Shifts| Plan
```

---

## 2. Multi-Tier Layer Architecture

### 2.1 Presentation Layer (Frontend)
- **Framework**: Next.js 14 App Router (`frontend/app/(app)/career/page.tsx`)
- **Design System**: 
  - Satoshi Bold 700 headings (`#1B1535`)
  - General Sans interface typography (`#3B3558`)
  - Geist Mono technical badges & metrics
  - Palette: `#5B3FD9` Primary Purple, `#FAF8FF` Canvas, `#FFFFFF` Surface, `#E7E3F5` Border
  - Background: `HeroPatternOverlay` (0.16 architectural opacity)
- **State Management**: Zustand store (`useCareerProfileStore`) synchronizing resume intelligence, active target roles, and career DNA.

### 2.2 Application & Business Logic Layer (FastAPI Backend)
- **Router**: `backend/app/routes/career_intelligence.py` mounted at `/api/v1/career` and `/api/career-intelligence`
- **Core Service Engines**:
  - `CareerPathAdaptationEngine` (`backend/app/services/career_path_adaptation.py`): Multi-domain role catalog, personalized 4-stage roadmaps, milestone dependency graphs, adaptive path recalculation, and 6-dimensional readiness calculation.
  - `CareerIntelligenceService` (`backend/app/services/career_intelligence_service.py`): Career Digital Twin state machine, Proof-of-Skill Passport evidence CRUD, privacy sanitization, and Adaptive Missions lifecycle.
  - `CareerIntelligenceAgent` (`backend/app/services/gemini_agents/career_agent.py`): LLM copilot advice with structured schema validation and deterministic fallbacks.

### 2.3 Data Persistence Layer
- **Relational Models**:
  - `CareerProfile`: Core profile, target roles, verified skills, and roadmap state.
  - `CareerTwinTarget`: Primary and secondary target roles with calculated readiness.
  - `PassportEvidence`: Verified proof artifacts with trust levels (`externally_verified`, `assessment_completed`, `evidence_attached`).
  - `CareerPassportConfig`: Public share slug, visibility toggle, and display metadata.
  - `CareerMission`: Gap-closing tasks with completion criteria and proof requirements.

---

## 3. Communication & Data Flow

```mermaid
sequenceDiagram
    autonumber
    actor User as Candidate
    participant UI as Career Landing Hub (Next.js)
    participant API as FastAPI Career Router
    participant Engine as CareerPathAdaptationEngine
    participant TwinSvc as CareerIntelligenceService
    participant DB as Relational Database

    User->>UI: Visits /career
    UI->>API: GET /api/v1/career/roles
    API->>Engine: get_roles_catalog()
    Engine-->>API: 14+ Multi-Domain Curated Roles
    API-->>UI: Roles Catalog Response

    User->>UI: Selects "Build My Career Path" (12 hrs/wk)
    UI->>API: POST /api/v1/career/path/generate
    API->>Engine: generate_personalized_career_path(role, skills, hours=12)
    Engine-->>API: 4-Stage Roadmap (230 hrs, ~20 wks)
    API-->>UI: Render Interactive Path Timeline

    User->>UI: Completes Mission & Submits Proof URL
    UI->>API: POST /api/v1/career/missions/{id}/status (status="completed")
    API->>TwinSvc: update_mission_status(proof_url)
    TwinSvc->>DB: Create PassportEvidence Record
    TwinSvc->>TwinSvc: Recalculate Career Twin
    API->>Engine: adapt_career_path(existing_path, completed_ids)
    Engine-->>API: Adapted Path (Preserving completed work, unlocking Stage 2)
    API-->>UI: Updated Twin & Adapted Roadmap
```

---

## 4. Scalability & Resilience Policies

1. **Sub-10ms Catalog In-Memory Access**: Reference roles and competencies are maintained in typed Python structures, eliminating database latency on public exploration views.
2. **Deterministic Fallbacks**: If external AI or network calls experience latency or rate limiting, the platform falls back to grounded domain rubrics without degrading user experience.
3. **Strict Isolation**: Multi-tenant database queries enforce `user_id == current_user.id` on all mutating routes.
