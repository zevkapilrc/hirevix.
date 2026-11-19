# Hirevix Centralized Recommendation Intelligence Engine Architecture

## 1. System Overview

The **Hirevix Universal Recommendation Intelligence Engine** is the centralized decision and ranking backbone of the Hirevix AI Career Operating System. Rather than having siloed recommendation logic in each individual product module, Hirevix employs a unified multi-stage recommendation pipeline that ingests signals across all five career operating pillars (Career Intelligence, Resume Diagnostics, Interview Arena, Job Pipeline, and Learning OS) to compute high-leverage next best actions and cross-module discovery.

```mermaid
flowchart TD
    subgraph Multi_Signal_Ingestion ["Multi-Signal Ingestion"]
        CP["Career Profile & Twin"]
        RM["Resume & ATS Diagnostics"]
        IA["Interview Arena Weaknesses"]
        JP["Job Applications & Pipeline"]
        LS["Learning OS Progress"]
    end

    subgraph Normalization_Stage ["1. Context Extraction & Normalization"]
        CTX["Normalized User Context & Hash"]
    end

    subgraph Candidate_Generation ["2. Domain Candidate Generation"]
        G1["Career Milestone Generator"]
        G2["Skill Gap Generator"]
        G3["Curated Course Generator"]
        G4["Capstone Project Generator"]
        G5["Resume Optimization Generator"]
        G6["Interview Simulation Generator"]
        G7["Job Match Generator"]
        G8["Tools & Utility Generator"]
        G9["Next Best Action (NBA) Generator"]
    end

    subgraph Eligibility_Filtering ["3. Eligibility & Prerequisite Filtering"]
        EF["Hard Constraints, Deduplication & Suppression Window"]
    end

    subgraph Multi_Signal_Ranking ["4. Multi-Signal Ranking & Scoring"]
        MSR["Relevance Scoring (Goal Alignment + Skill Deficit + Readiness + Freshness)"]
    end

    subgraph Diversity_Exploration ["5. Diversity & Exploration Engine"]
        DIV["Category Quota & Exploration ε=0.20"]
    end

    subgraph Explanation_Engine ["6. Grounded Explanation Engine"]
        EXP["Deterministic Evidence Citations"]
    end

    subgraph Delivery_Interfaces ["7. Delivery & Interaction"]
        RC["Recommendation Center (/recommendations)"]
        DASH["Personalized Dashboard Widget (/dashboard)"]
        NBA_HERO["Next Best Action Hero Banner"]
    end

    Multi_Signal_Ingestion --> CTX
    CTX --> Candidate_Generation
    Candidate_Generation --> EF
    EF --> MSR
    MSR --> DIV
    DIV --> EXP
    EXP --> Delivery_Interfaces
```

---

## 2. Pipeline Stages

### Stage 1: Context Extraction & Normalization
The `ContextService` extracts an authorized, authenticated snapshot of the user's career state:
- **Target Role & Level**: Explicit target role (e.g., Software Engineer) or inferred from Career Twin target.
- **Skill Inventory & Provenance**: Normalizes skills across 5 trust tiers (`self_reported`, `resume_extracted`, `assessment_validated`, `project_demonstrated`, `externally_certified`).
- **ATS Status**: Latest diagnostic score, missing keywords, and structural improvement notes.
- **Interview Performance**: Detected weaknesses, STAR-method flags, and overall simulated scores.
- **Job Pipeline**: Saved roles, applied companies, and stage progression.
- **Learning History**: Completed modules, enrolled canonical paths, and active labs.
- **Context Hash**: SHA-256 fingerprint generated from user state to determine whether recommendation cache is valid or needs recalculation.

### Stage 2: Candidate Generation
Nine independent generators produce domain candidate items:
1. **Career Missions & Milestones**: Pulls next active milestone from `CareerMission` and `CareerGoal`.
2. **Skill Radar**: Identifies high-priority gaps from role taxonomy and weak skills.
3. **Canonical Learning**: Matches verified courses from `CANONICAL_COURSES` targeting user skill deficits.
4. **Capstone Projects**: Emits production-grade blueprints (`Enterprise RAG Assistant`, `Distributed Microservices`) requiring missing tech stacks.
5. **Resume Studio**: Triggers ATS audits, keyword optimizations, and master resume builders.
6. **Interview Arena**: Recommends targeted mock sessions addressing the candidate's top weaknesses.
7. **Job Intelligence**: Queries personalized job matches with threshold $\ge 75\%$ fit.
8. **Platform Tools**: Surfaces high-utility accelerators (JD Analyzer, LinkedIn Optimizer).
9. **Next Best Action (NBA)**: Synthesizes the single highest-impact blocker into a prominent hero action.

### Stage 3: Eligibility & Hard Constraint Filtering
- **Prerequisite Filtering**: Disqualifies courses or projects requiring prerequisites the user has not yet validated.
- **State Filtering**: Suppresses already completed courses, active applications, or completed missions.
- **Suppression Windows**: Suppresses dismissed recommendations for 14 days (customizable in preferences).

### Stage 4: Multi-Signal Scoring & Domain Ranking
Each eligible candidate receives a normalized score ($0 - 100$):
$$\text{Score} = w_{\text{goal}} \cdot S_{\text{goal}} + w_{\text{skill}} \cdot S_{\text{skill}} + w_{\text{readiness}} \cdot S_{\text{readiness}} + w_{\text{freshness}} \cdot S_{\text{freshness}} + w_{\text{feedback}} \cdot S_{\text{feedback}}$$

Domain-specific weights adjust priorities:
- **Resume Studio**: Heavily weights current ATS deficits.
- **Interview Arena**: Heavily weights detected weaknesses and absence of recent mock sessions.
- **Learning**: Heavily weights missing target role skills.

### Stage 5: Diversity & Exploration
To prevent over-concentration in a single domain, the engine enforces diversity rules:
- Max 3 items per category in the default "For You" feed.
- Controlled exploration rate ($\varepsilon = 0.20$), randomly surfacing high-quality tangential skills and career discovery opportunities.

### Stage 6: Grounded Explanation Engine
Every single recommendation is paired with an authentic, deterministic explanation:
- *"Recommended because Docker was identified in your skill gap analysis for Software Engineer."*
- *"Recommended because your ATS impact score is currently 68% and needs quantifiable metrics."*
- *"Recommended based on detected weakness in System Design during mock interview #2."*

Zero synthetic or fake explanations are permitted.

### Stage 7: Delivery & Feedback Loop
- **Recommendation Center (`/recommendations`)**: Dedicated full-page workspace with category tabs, search, sorting, and user preference controls.
- **Dashboard Widget (`/dashboard`)**: Embedded real-time widget surfacing top 4 live recommendations.
- **User Actions**: Real-time bookmarks (save/unsave), dismissals, completions, and fine-grained feedback (`not_relevant`, `already_completed`, `more_like_this`).
