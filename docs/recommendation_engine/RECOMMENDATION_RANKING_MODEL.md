# Recommendation Ranking Model

## 1. Multi-Signal Scoring Formulation

Every candidate item that passes eligibility checks is evaluated by the `RankingService` using a normalized multi-signal utility function.

$$\text{Relevance Score} = \sum_{k} w_k \cdot S_k \in [0.0, 100.0]$$

Where:
- $S_{\text{goal}} \in [0, 100]$: Explicit alignment with the user's active target role, career level, and timeline.
- $S_{\text{skill}} \in [0, 100]$: Degree to which the recommendation addresses verified skill gaps or high-demand role competencies.
- $S_{\text{readiness}} \in [0, 100]$: Prerequisite satisfaction and appropriateness for candidate experience level.
- $S_{\text{freshness}} \in [0, 100]$: Recency of the opportunity or learning resource.
- $S_{\text{feedback}} \in [-50, 50]$: User affinity signal derived from historical bookmarks, dismissals, and ratings.

---

## 2. Domain-Specific Weight Matrices

Different recommendation categories emphasize different signals:

| Category | $w_{\text{goal}}$ | $w_{\text{skill}}$ | $w_{\text{readiness}}$ | $w_{\text{freshness}}$ | $w_{\text{feedback}}$ |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Next Best Action** | 0.35 | 0.35 | 0.20 | 0.05 | 0.05 |
| **Resume Studio** | 0.30 | 0.40 | 0.15 | 0.05 | 0.10 |
| **Interview Arena** | 0.25 | 0.45 | 0.15 | 0.05 | 0.10 |
| **Learning OS** | 0.20 | 0.50 | 0.20 | 0.05 | 0.05 |
| **Projects** | 0.25 | 0.45 | 0.20 | 0.05 | 0.05 |
| **Job Matches** | 0.40 | 0.30 | 0.10 | 0.15 | 0.05 |
| **Platform Tools** | 0.20 | 0.20 | 0.40 | 0.10 | 0.10 |

---

## 3. Priority Tier Thresholds

The continuous relevance score is mapped to discrete priority tiers for UI badging and ordering:

| Relevance Score Range | Priority Tier | Visual Indicator |
| :--- | :--- | :--- |
| $\ge 90.0$ | `critical` | Rose / Amber Fire Badge (`Critical Action`) |
| $80.0 - 89.9$ | `high` | Purple Badge (`High Priority`) |
| $65.0 - 79.9$ | `medium` | Blue / Emerald Badge (`Recommended`) |
| $< 65.0$ | `low` | Neutral Gray Badge |

---

## 4. Exploration & Diversity Adjustments ($\varepsilon$-Greedy)

To combat filter bubbles and local optima, the ranking model introduces stochastic exploration:
- $\varepsilon = 0.20$ (default, configurable via user preferences).
- 20% of returned items are selected from high-performing exploratory candidates outside the top ranked items.
- Exploration boosts discoverability of adjacent skills (e.g., GraphQL for REST developers, System Architecture for senior engineers).
