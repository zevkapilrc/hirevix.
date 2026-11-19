# JOB AGGREGATION ENGINE
**Hirevix AI Career Operating System — Multi-Provider Concurrent Aggregator**

---

## 1. Engine Specifications

The `JobAggregationService` (V5.0) coordinates multi-provider job discovery across 6 independent sources:
1. **Adzuna API** (Full country routing: IN, US, GB, CA, AU, DE, FR, SG, ZA, NL, NZ)
2. **Arbeitnow API** (European tech & global remote, 300+ listings)
3. **Remotive API** (Worldwide remote engineering, design, and product listings)
4. **Jobicy API** (Cross-border remote opportunities)
5. **JSearch RapidAPI** (Google Jobs index adapter)
6. **Active Jobs DB** (ATS indexed pool)

---

## 2. Concurrency & Fault Tolerance

```python
# Concurrency Model
tasks = [
    provider.fetch_jobs(query=q, location=loc, country=c, page=page, limit=limit)
    for provider in self.providers
    if provider.is_configured
]

results = await asyncio.gather(*tasks, return_exceptions=True)
```

### Fault-Isolation Principles:
- **Zero Cascade Failure:** If RapidAPI returns `HTTP 403` or `HTTP 429`, or if an external host is slow, `return_exceptions=True` captures the failure. Successful providers continue without delay.
- **Dynamic Yield:** If one source is degraded, remaining sources supply full discovery volume.
- **Provider Telemetry:** Every response returns `providers: { [provider]: { success: bool, count: int } }` ensuring transparent operational observability.
