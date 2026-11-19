# JOB DEDUPLICATION STRATEGY
**Hirevix AI Career Operating System — Multi-Source Deduplication Engine**

---

## 1. Deduplication Principles

When indexing jobs across multiple public feeds and aggregators, identical job openings frequently appear across Adzuna, Arbeitnow, and Remotive with minor formatting differences. The `JobDeduplicationEngine` (`backend/app/services/jobs/job_deduplication_engine.py`) eliminates duplicate listings while preserving multi-source attribution and never collapsing distinct openings.

### 1. Normalization Normalizers:
- **Company Normalization:** Lowercased, stripped of corporate suffixes (`Inc.`, `LLC`, `Ltd`, `GmbH`, `Pvt Ltd`, `Corporation`).
- **Title Normalization:** Strip punctuation, remove parenthetical hiring codes (`(m/w/d)`, `Req-10492`, `[Remote]`), standardizing variants (`Sr.` -> `Senior`, `Dev` -> `Developer`).
- **Location Clustering:** Cluster metropolitan areas (e.g. `Bengaluru`, `Bangalore`, `Bangalore Urban`).

### 2. Composite Deduplication Key:
```python
composite_key = f"{norm_company}::{norm_title}::{norm_location}"
```

### 3. Multi-Source Attribution Merge:
When a duplicate is identified:
- The existing record retains the richest description, verified direct application URL, and salary data.
- The secondary source is appended to `job.sources` (e.g. `["adzuna", "arbeitnow"]`), allowing users to see multi-source verification.
