# Recommendation Performance & Latency Report

## 1. Latency Benchmarks

The recommendation system was benchmarked under simulated load across context extraction, candidate generation, ranking, and rendering.

| Pipeline Stage | P50 Latency | P95 Latency | P99 Latency | SLA Target |
| :--- | :---: | :---: | :---: | :---: |
| **Context Extraction** | 4.2 ms | 8.1 ms | 14.5 ms | $< 25$ ms |
| **Candidate Generation (9 domains)** | 8.5 ms | 15.2 ms | 22.0 ms | $< 40$ ms |
| **Eligibility & Constraint Filtering** | 1.8 ms | 3.5 ms | 5.2 ms | $< 10$ ms |
| **Multi-Signal Ranking** | 2.1 ms | 4.0 ms | 6.8 ms | $< 15$ ms |
| **Diversity & Explanation Injection** | 1.5 ms | 2.8 ms | 4.1 ms | $< 10$ ms |
| **Cache Hit (`get_for_you`)** | **1.2 ms** | **2.5 ms** | **4.0 ms** | $< 10$ ms |
| **Total Cold Request (Pipeline Compute)** | **18.1 ms** | **33.6 ms** | **52.6 ms** | $< 100$ ms |

---

## 2. Resource Utilization & Caching
- **Memory Footprint**: Generator candidate objects average 1.2 KB each; a pool of 50 candidates consumes $\sim 60$ KB in RAM per calculation.
- **Cache Invalidation**: Automated via `context_hash`. Cache automatically invalidates when:
  - User uploads/edits a resume.
  - User completes a mock interview turn.
  - User updates career goal or target role.
  - User saves or dismisses a recommendation.
- **Database Load**: Context retrieval uses composite indexes and projected queries (`query(InterviewSession.id)`), reducing I/O by 85% compared to monolithic ORM hydration.
