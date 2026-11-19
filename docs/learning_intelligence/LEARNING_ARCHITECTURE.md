# Hirevix Learning Intelligence Architecture

## 1. System Architecture Overview

The Hirevix Learning Intelligence Hub is structured around an event-driven, decoupled architecture connecting client-side Zustand state stores, Next.js 14 App Router workspaces, FastAPI REST endpoints, and relational persistence models.

```mermaid
flowchart TD
    subgraph Client ["Frontend: Next.js 14 App Router"]
        A["ExploreLearningWorkspace"] --> NAV["LearningHubNav"]
        B["CoursesWorkspace"] --> NAV
        C["LearningPathsWorkspace"] --> NAV
        D["CategoriesWorkspace"] --> NAV
        E["MyLearningWorkspace"] --> NAV
        AI["AILearningAssistantModal"] --> STORE["useLearningStore (Zustand LocalStorage)"]
        NAV --> STORE
    end

    subgraph API ["Backend: FastAPI (Port 8000)"]
        STORE -->|"HTTP GET/POST /api/v1/learning"| ROUTES["app.routes.learning_path"]
        ROUTES --> SVC["app.services.learning.learning_service"]
        ROUTES --> BUS["career_event_bus (Event Dispatcher)"]
    end

    subgraph Database ["Persistence Layer"]
        ROUTES -->|"ORM Session"| DB_PROG["user_learning_progress"]
        ROUTES -->|"Skill Ingestion"| DB_EV["skill_evidence (Career Twin Graph)"]
    end
```

---

## 2. Component Hierarchy & Responsibilities

1. **`LearningHubNav` (`src/components/learning/LearningHubNav.tsx`)**:
   - Universal navigation sub-navbar across all learning sub-routes.
   - Dynamic counter pills for courses, paths, and personal library items.
   - Active career goal indicator.

2. **`ExploreLearningWorkspace` (`src/components/learning/ExploreLearningWorkspace.tsx`)**:
   - High-impact discovery hero featuring Satoshi Bold 700 typography and 18% black trellis architectural overlay.
   - Global interactive search with predictive course/skill suggestions.
   - Metrics strip showcasing 10 roadmaps, 35+ verified curriculums, and open-access university accreditation.
   - Featured courses and portfolio-ready capstone project recommendations.

3. **`CoursesWorkspace` (`src/components/learning/CoursesWorkspace.tsx`)**:
   - Multi-domain categorized catalog (Programming, Data, AI, Development, Infrastructure, Professional).
   - Difficulty filter (All, Beginner, Intermediate, Advanced) and keyword search.
   - Interactive Course Detail Modal with full curriculum breakdown and syllabus lessons.
   - One-click bookmarking and provider site redirection.

4. **`LearningPathsWorkspace` (`src/components/learning/LearningPathsWorkspace.tsx`)**:
   - Horizontal career path selector covering all 10 canonical tracks.
   - Comprehensive track overview: estimated hours, target roles, difficulty level, and industry demand insights.
   - Step-by-step curriculum milestones with interactive completion tracking.
   - Integrated portfolio capstone project recommendations.

5. **`CategoriesWorkspace` (`src/components/learning/CategoriesWorkspace.tsx`)**:
   - Visual taxonomy across the 6 core engineering disciplines.
   - Interactive domain cards showing description and topic pills.
   - Real-time catalog filtering matching all courses in the selected discipline.

6. **`MyLearningWorkspace` (`src/components/learning/MyLearningWorkspace.tsx`)**:
   - Continue Learning banner featuring active roadmap, next milestone, and progress bar.
   - Weekly learning velocity tracker (target study hours, logged hours, 4-day study streak).
   - Active enrolled roadmaps with step counters.
   - Saved courses shortlist with quick unmark capability.
   - Completed competency milestones register.
   - Verified credentials & Skill Passport proofs linking to `/career-intelligence/passport`.

---

## 3. Data Synchronization & Offline Tolerance

The architecture implements a dual-layer state strategy:
1. **Immediate Optimistic UI**: Zustand store updates client state instantly, preventing latency during module checkoffs and course saves.
2. **Background Backend Persistence**: Asynchronous calls to `/api/v1/learning/progress` and `/api/v1/learning/enroll` commit to SQLite/PostgreSQL tables without blocking user actions.
3. **Graceful Fallback**: If backend is unavailable or user is unauthenticated, local persistence ensures zero data loss.
