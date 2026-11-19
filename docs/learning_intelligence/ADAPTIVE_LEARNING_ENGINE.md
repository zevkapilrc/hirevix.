# Hirevix Adaptive Learning & AI Assistant Engine

## 1. Adaptive Progression Architecture

The Hirevix Adaptive Learning Engine dynamically calibrates study recommendations and course sequences based on real candidate performance.

```mermaid
flowchart LR
    PROFILE["Candidate Career Profile (Skills, Goal Role)"] --> GAP["Skill Gap Analyzer"]
    GAP --> PATH["Path Customizer"]
    PATH --> QUIZ["Topic Assessment (Deterministic Grading)"]
    QUIZ -->|Passed >= 75%| EVIDENCE["Ingest SkillEvidence into Career Twin"]
    QUIZ -->|Failed < 75%| ADAPT["Adaptive Remediation (Simplified Concept + Practice Questions)"]
    ADAPT --> QUIZ
```

---

## 2. Core Operational Capabilities

1. **Dynamic Path Re-calibration**:
   - When a user passes an assessment (e.g. `quiz-python-foundations` with 100%), the prerequisite foundation stages are automatically marked completed in their active roadmap.
   - If a candidate demonstrates existing proficiency in SQL, the roadmap skips repetitive basics and focuses directly on complex analytics (Window functions, CTEs, Index execution plans).

2. **Context-Aware AI Assistant**:
   - **`explain_concept`**: Deconstructs complex computer science and architectural concepts with high-level intuition, production trade-offs, and edge case alerts.
   - **`simplify_topic`**: Provides mental models and real-world analogies suitable for early-career developers.
   - **`explain_code`**: Breaks down code snippets line-by-line, analyzing algorithmic time/space complexity and identifying anti-patterns or missing error handling.
   - **`generate_practice_question`**: Formulates scenario-based technical questions matching modern interview formats (e.g. designing fault-tolerant caching layers, resolving race conditions).

3. **Career Twin Integration**:
   - All completed course milestones, verified assessments, and submitted capstones trigger events on the `CareerEventBus`.
   - Dispatched events (`ROADMAP_MILESTONE_COMPLETED`, `ASSESSMENT_PASSED`, `PROJECT_SUBMITTED`) update the candidate's Career DNA and increase their verified readiness score on their Proof of Skill Passport.
