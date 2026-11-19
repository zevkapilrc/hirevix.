# Hirevix Career Path Engine & Adaptive Progression Algorithm

**Date:** November 2024 / Q4 2024  
**Product:** Hirevix AI Career Operating System  
**Document:** `CAREER_PATH_ENGINE.md`  
**Status:** Validated & Active  

---

## 1. Engine Overview

The Hirevix Career Path Engine (`CareerPathAdaptationEngine`) is a deterministic, evidence-grounded system that translates a candidate's background, current competencies, and target career direction into a structured, executable 4-stage roadmap.

Unlike generic roadmap generators that output arbitrary tech lists, the Hirevix engine enforces:
- **Weekly Hour Workload Calibration**: Estimated durations are calculated directly from user availability.
- **Dependency Graphs**: Advanced stages remain locked until foundational prerequisites are satisfied.
- **Progress Preservation**: Re-evaluating or adapting a path never silently erases completed work.
- **Practical Capstone Labs**: Every stage culminates in a tangible, verifiable engineering deliverable.

---

## 2. 4-Stage Roadmap Architecture

Every generated career path follows a standardized 4-stage progression:

```mermaid
flowchart LR
    S1["Stage 01<br/>Foundation Competencies<br/>(60 hrs • ~5 wks)"] --> S2["Stage 02<br/>Applied Engineering<br/>(75 hrs • ~6 wks)"]
    S2 --> S3["Stage 03<br/>Advanced Specialization<br/>(60 hrs • ~5 wks)"]
    S3 --> S4["Stage 04<br/>Production Capstone<br/>(35 hrs • ~3 wks)"]
```

### 2.1 Stage 01: Foundation & Core Competencies
- **Objective**: Master the idiomatic language syntax, runtime concurrency, and standardized API contracts.
- **Required Skills**: Core programming language and architectural framework (e.g. Python, FastAPI, Docker).
- **Capstone Deliverable**: Standalone microservice with passing automated test suite and dockerized deployment.

### 2.2 Stage 02: Applied Engineering & Systems Integration
- **Objective**: Integrate data persistence layers, indexing strategies, distributed caching, and container orchestration.
- **Required Skills**: Databases, vector indexes, distributed queues (e.g. pgvector, Redis, PostgreSQL).
- **Capstone Deliverable**: Staging-deployed pipeline service with Prometheus metrics dashboard and latency load test.

### 2.3 Stage 03: Advanced Specialization & System Mastery
- **Objective**: Operational excellence, GPU memory management, continuous batching, and security hardening.
- **Required Skills**: Advanced domain tooling (e.g. vLLM, Kubernetes, Triton, OWASP defenses).
- **Capstone Deliverable**: Scalable cluster handling concurrent production traffic with documented ADRs.

### 2.4 Stage 04: Production Deployment, Capstone & Interview Mastery
- **Objective**: Consolidate practical project evidence into a verifiable portfolio and master technical interview competencies.
- **Required Skills**: System design, portfolio presentation, behavioral communication.
- **Capstone Deliverable**: Public Proof-of-Skill Passport + GitHub repository + live demo URL.

---

## 3. Timeline & Effort Calculation Formula

Roadmap timelines are never arbitrary. They are strictly calculated based on user-committed weekly learning hours:

$$\text{Stage Weeks} = \left\lceil \frac{\text{Stage Effort (Hours)}}{\max(4, \text{Weekly Hours})} \right\rceil$$

$$\text{Total Remaining Weeks} = \sum_{m \in \text{Pending Milestones}} \left\lceil \frac{\text{Milestone Effort (Hours)}}{\max(4, \text{Weekly Hours})} \right\rceil$$

### Effort Matrix by Commitment Level (Example: 230 Total Hours Path)
| Weekly Commitment | Stage 1 (60h) | Stage 2 (75h) | Stage 3 (60h) | Stage 4 (35h) | Total Duration |
|---|---|---|---|---|---|
| **8 Hours / Week** | 8 Weeks | 10 Weeks | 8 Weeks | 5 Weeks | **31 Weeks** (~7.4 Months) |
| **12 Hours / Week** | 5 Weeks | 6 Weeks | 5 Weeks | 3 Weeks | **20 Weeks** (~4.8 Months) |
| **16 Hours / Week** | 4 Weeks | 5 Weeks | 4 Weeks | 3 Weeks | **15 Weeks** (~3.6 Months) |
| **20 Hours / Week** | 3 Weeks | 4 Weeks | 3 Weeks | 2 Weeks | **12 Weeks** (~2.8 Months) |

---

## 4. Adaptive Path Recalculation Algorithm

When a user completes a mission, submits new project evidence, or changes their weekly availability, the `adapt_career_path` method executes:

```python
def adapt_career_path(existing_path, completed_milestone_ids, new_evidence=None, weekly_hours=None):
    # 1. Preserve all completed milestones
    completed_set = set(completed_milestone_ids)
    
    # 2. Ingest new evidence to auto-complete matching milestones
    if new_evidence:
        for ev in new_evidence:
            completed_set.update(find_matching_milestone_ids(ev))
            
    # 3. Update stage completion & unlock newly eligible stages
    prev_stage_done = True
    for stage in existing_path["stages"]:
        for m in stage["milestones"]:
            if m["id"] in completed_set:
                m["status"] = "completed"
        
        if all(m["status"] == "completed" for m in stage["milestones"]):
            stage["status"] = "completed"
        elif prev_stage_done:
            stage["status"] = "in_progress"
        else:
            stage["status"] = "locked"
        prev_stage_done = (stage["status"] == "completed")
        
    # 4. Recalculate remaining weeks using updated weekly hours
    remaining_hours = sum(m["estimated_hours"] for m in incomplete_milestones)
    existing_path["estimated_completion_weeks"] = math.ceil(remaining_hours / weekly_hours)
    
    return existing_path
```
