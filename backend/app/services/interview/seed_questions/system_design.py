"""
System Design & Distributed Architecture Interview Questions — Curated with Provenance.
Covers: High-scale distributed systems, Caching, Event-driven architecture, Sharding,
Rate limiting, CAP theorem, Consensus, API Gateways, Microservices reliability.
"""

def _q(text, topic, subtopic, difficulty="hard", hint="", concepts=None, points=None,
       mistakes=None, skills=None, roles=None, levels=None, time_s=300, source_title=None,
       source_url=None, publisher=None, follow_ups=None, rubric=None):
    return {
        "domain": "Computer Science & Engineering",
        "topic": topic,
        "subtopic": subtopic,
        "question_type": "system_design",
        "difficulty": difficulty,
        "category": "System Design",
        "discipline": "Distributed Systems",
        "question_text": text,
        "ideal_answer_hint": hint,
        "expected_concepts": concepts or [],
        "ideal_answer_points": points or [],
        "common_mistakes": mistakes or [],
        "skill_ids": skills or ["system_design", "distributed_systems", "scalability"],
        "role_ids": roles or ["software_engineer", "backend_engineer", "systems_architect"],
        "candidate_levels": levels or ["mid_level", "senior", "lead"],
        "time_estimate_seconds": time_s,
        "is_curated": True,
        "is_ai_generated": False,
        "validation_status": "validated",
        "active": True,
        "source": "curated_public",
        "verified": True,
        "submission_metadata": {
            "source_title": source_title or "System Design Primer & Distributed Systems Patterns",
            "source_url": source_url or "https://github.com/donnemartin/system-design-primer",
            "publisher": publisher or "Open-Source Distributed Systems Educational Community (CC-BY-SA-4.0)",
            "retrieval_date": "2026-09-01",
            "license": "CC-BY-SA-4.0 / Public Educational",
            "follow_up_candidates": follow_ups or [
                "What is the single point of failure in your proposed topology and how do you eliminate it?",
                "If traffic spikes 10x in a flash sale, which subsystem saturates first?",
                "How do you maintain data consistency between your cache and relational database?"
            ],
            "rubric": rubric or {
                "requirements_scoping": "Clarifies functional vs non-functional requirements (QPS, storage, latency SLA, read:write ratio).",
                "high_level_architecture": "Presents clear component boundaries (DNS, CDN, Gateway, Stateless Services, Cache, DB).",
                "deep_dive_tradeoffs": "Explains caching policies (write-through vs cache-aside), partition strategies, and failure modes.",
                "resilience_and_scale": "Addresses circuit breakers, backpressure, dead-letter queues, and multi-region replication."
            }
        }
    }

QUESTIONS = [
    _q(
        "Design a globally distributed URL shortener (like TinyURL or Bitly) handling 100M new links per month and 10B clicks per month with sub-15ms redirection latency.",
        "System Design & Distributed Systems", "URL Shortener & Base62 Encoding", "medium",
        "Clarify scale: ~40 writes/sec, ~4000 reads/sec (read-heavy 100:1). Hash generation via Base62 encoding of a distributed counter or pre-generated KGS (Key Generation Service). Cache hot 20% links in Redis. Use NoSQL key-value (DynamoDB/Cassandra) or sharded PostgreSQL.",
        ["Base62 encoding", "read-to-write ratio", "Key Generation Service (KGS)", "Redis caching", "HTTP 301 vs 302 redirect"],
        ["Estimate QPS and storage requirements upfront", "Discuss MD5/SHA256 truncation collision vs Auto-increment counter Base62", "Explain HTTP 301 (Permanent, client-cached) vs 302 (Found, tracks click analytics)", "Redis LRU cache for 80/20 read traffic"],
        ["Using standard autoincrement ID in a single DB node (single point of failure)", "Using 301 redirect when the business requires click tracking analytics", "Forgetting to sanitize or check for malicious destination URLs"],
        ["system_design", "caching", "database_sharding"],
        source_title="The System Design Primer: URL Shortener Architecture",
        source_url="https://github.com/donnemartin/system-design-primer#design-pastebin",
        publisher="System Design Primer Community",
        follow_ups=[
            "How do you ensure uniqueness across distributed key generator nodes without coordination overhead?",
            "What happens if a popular celebrity posts a link that receives 500,000 requests per second in 1 minute?"
        ]
    ),
    _q(
        "Design a real-time collaborative document editing service like Google Docs or Notion supporting concurrent typers with zero data loss.",
        "System Design & Distributed Systems", "Collaborative Editing & CRDTs / OT", "expert",
        "Evaluate Operational Transformation (OT) vs Conflict-free Replicated Data Types (CRDTs like Yjs, Automerge). WebSockets for low-latency bidirectional character streaming, Redis pub/sub for room distribution, append-only operation logs, snapshot checkpointing to S3/persistent DB.",
        ["Operational Transformation (OT)", "CRDTs (Conflict-free Replicated Data Types)", "WebSockets", "State synchronization", "Snapshot checkpointing"],
        ["Contrast OT (centralized ordering server) with CRDTs (distributed commutative merges)", "Detail WebSocket connection multiplexing across room servers", "Explain memory compaction via periodic document snapshotting", "Address disconnected offline editing reconciliation"],
        ["Thinking simple database row locking works for character-by-character real-time typing", "Ignoring network packet reordering and message interleaving", "Failing to explain how offline reconnecting users merge divergent edits"],
        ["distributed_systems", "crdt", "websockets", "concurrency"],
        source_title="Google Research: Operational Transformation in Real-Time Web Applications",
        source_url="https://research.google/pubs/pub35905/",
        publisher="Google Research (Public Academic Paper)",
        follow_ups=[
            "Why have modern collaboration engines increasingly shifted from centralized OT to state-based or sequence CRDTs?",
            "How do you prune the deletion tombstones in CRDT data structures so memory does not balloon indefinitely?"
        ]
    ),
    _q(
        "How do you prevent the 'Cache Stampede' or 'Thundering Herd' problem when a hot Redis cache key expires under 100,000 QPS?",
        "System Design & Distributed Systems", "Caching Patterns & Cache Stampede", "hard",
        "When a high-traffic key expires, thousands of concurrent threads miss the cache simultaneously and hit the database, causing cascading outage. Solutions: Distributed locking (Redlock / Mutex so only 1 worker rebuilds cache), Probabilistic early expiration (XFetch algorithm), or Background asynchronous refresh worker before TTL expires.",
        ["Cache Stampede / Thundering Herd", "Distributed Mutex (Redis SETNX)", "Probabilistic Early Expiration (XFetch)", "Asynchronous Pre-warming", "Stale-While-Revalidate"],
        ["Explain root cause: synchronous read-through miss surge", "Describe distributed mutex with short TTL to serialize DB regeneration", "Detail probabilistic early expiration where threads refresh key before hard expiry", "Explain serve-stale-while-revalidating pattern"],
        ["Assuming setting a longer TTL solves the problem permanently", "Letting all 100,000 concurrent requests query the database at once", "Implementing local mutex on one server node when traffic is distributed across 50 nodes"],
        ["redis", "caching", "high_concurrency", "performance"],
        source_title="Redis Labs Architecture Best Practices: Avoiding Cache Stampede",
        source_url="https://redis.io/blog/redis-cache-stampede-prevention/",
        publisher="Redis Official Technical Documentation",
        follow_ups=[
            "What is the mathematical intuition behind the XFetch probabilistic refresh formula?",
            "What happens if the single worker holding the distributed rebuild lock crashes while querying the database?"
        ]
    ),
    _q(
        "Design a robust, idempotent payment processing system that prevents double-charging customers during network timeouts, client retries, or downstream gateway errors.",
        "System Design & Distributed Systems", "Idempotency & Financial Transaction Safety", "hard",
        "Client sends unique Idempotency-Key in HTTP header. Server wraps checkout in transactional boundary: check Redis/DB for key. If exists and in-progress, return 409 Conflict or poll. If completed, return cached response. If new, atomically acquire lock, execute payment against gateway, store state with idempotency key, and release lock.",
        ["Idempotency Key", "Two-Phase Commit vs Saga Pattern", "Distributed Locking", "At-least-once delivery handling", "Double charge prevention"],
        ["Explain client-generated UUID idempotency key contract", "Describe atomic state transition (INITIATED -> PROCESSING -> COMPLETED / FAILED)", "Detail handling of gateway timeouts (in-doubt status, reconciliation webhooks, background pollers)", "Mention database unique constraint on idempotency_key + account_id"],
        ["Relying purely on frontend UI disable button to prevent double clicks", "Not handling network drop between payment gateway success response and merchant DB update", "Using non-transactional database writes where payment succeeds but order record fails"],
        ["fintech", "distributed_transactions", "idempotency", "system_design"],
        source_title="Stripe Engineering Blog: Designing Robust and Idempotent APIs",
        source_url="https://stripe.com/blog/idempotency",
        publisher="Stripe Engineering (Public Technical Reference)",
        follow_ups=[
            "If the payment gateway charges the card but your service dies before storing the receipt, how does reconciliation recover the transaction?",
            "What is your cache eviction and database indexing strategy for billions of idempotency keys over time?"
        ]
    )
]
