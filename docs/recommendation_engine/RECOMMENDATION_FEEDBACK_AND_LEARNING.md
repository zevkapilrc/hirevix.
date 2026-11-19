# Recommendation Feedback & Continual Learning Loop

## 1. Feedback Signals

The Recommendation Engine captures both implicit and explicit user signals:

```mermaid
flowchart TD
    subgraph Implicit_Signals ["Implicit Signals"]
        IMP1["Item Rendered / Impression"]
        IMP2["Card Click / Navigation"]
        IMP3["Action Completion in Target Module"]
        IMP4["Dwell Time on Linked Page"]
    end

    subgraph Explicit_Signals ["Explicit Signals"]
        EXP1["Save / Bookmark"]
        EXP2["Dismiss with Reason"]
        EXP3["Mark as Already Completed"]
        EXP4["Feedback: More Like This"]
        EXP5["Feedback: Not Relevant"]
    end

    subgraph Affinity_Engine ["User Affinity & Model Calibration"]
        AFF["Affinity Matrix Update"]
        SUP["Suppression Window (14 Days)"]
        W_ADJ["Domain Weight Calibration"]
    end

    Implicit_Signals --> Affinity_Engine
    Explicit_Signals --> Affinity_Engine
```

---

## 2. Affinity Scoring Calibration

When a user submits feedback, their affinity signal $S_{\text{feedback}}$ is calibrated as follows:

| Action / Feedback | Affinity Delta ($\Delta S_{\text{feedback}}$) | Suppression Policy |
| :--- | :---: | :--- |
| `save` | $+25.0$ | Kept permanently in "Saved" tab until unsaved |
| `complete` | $+30.0$ | Marked completed, suppressed from active pool |
| `more_like_this` | $+20.0$ | Boosts category & matched skill tags |
| `dismiss` | $-15.0$ | Suppressed for 14 days |
| `not_relevant` | $-35.0$ | Candidate suppressed for 90 days; dampens skill tag |
| `not_interested` | $-25.0$ | Candidate suppressed for 30 days |
| `already_completed` | $0.0$ | Ingested into completed inventory immediately |

---

## 3. Negative Feedback Handling
To prevent frustrating recommendation loops:
1. When a user clicks **"Dismiss"**, the candidate is immediately filtered out of the DOM via client state and written to `recommendation_items.dismissed_at`.
2. The `EligibilityService` queries all dismissed items within `suppress_dismissed_days` (default 14 days) and excludes them during generation.
3. If a candidate is dismissed twice in a 60-day period, its category affinity is dampened by 15% for that user.
