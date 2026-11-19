# JOB SEARCH AND FILTER ENGINE
**Hirevix AI Career Operating System — Multi-Vector Search & Ranking Pipeline**

---

## 1. Multi-Vector Filter Pipeline

Filtering is performed in memory across the aggregated, deduplicated pool of jobs before pagination slicing:

```
Raw Multi-Provider Pool (100 - 400 jobs)
  │
  ├─► Deduplication Filter (Removes exact duplicates, appends sources)
  │
  ├─► Country Matching (Strict ISO / Name matching: IN, US, GB, DE, etc.)
  │
  ├─► City / Hub Geographic Resolution (Matches state hubs or urban boundaries)
  │
  ├─► Work Mode Filter (Remote, Hybrid, On-site)
  │
  ├─► Employment Type Filter (Full-time, Part-time, Contract, Internship)
  │
  ├─► Experience Level Filter (Entry, Mid, Senior, Lead)
  │
  ├─► Category Filter (20 Verified Discovery Categories)
  │
  ├─► Source Provider Filter (Adzuna, Arbeitnow, Remotive, Jobicy)
  │
  ├─► Minimum Salary Filter
  │
  ├─► Sorting (Best Match %, Newest, Salary High to Low, Title A-Z)
  │
  └─► Slice & Pagination [start_idx : start_idx + limit]
```

---

## 2. In-Memory TTL Query Caching

To guarantee sub-100ms response times for repeated searches and page browsing:
- **Cache Key Format:** `{query}:{country}:{location}:{remote}:{category}:{source}:{page}:{limit}`
- **TTL Duration:** 300 seconds (5 minutes).
- **Cache Eviction:** Automatically expires and refreshes from live provider APIs.
