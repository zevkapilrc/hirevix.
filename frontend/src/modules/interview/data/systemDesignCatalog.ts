import { SystemDesignScenario } from "../types";

export const SYSTEM_DESIGN_CATALOG: SystemDesignScenario[] = [
  {
    id: "sd-url-shortener",
    title: "Design a High-Throughput URL Shortener (Bitly)",
    subtitle: "Scalable hashing, Base62 encoding, high read-to-write ratios, and low-latency redirect caching.",
    level: "Intermediate",
    estimatedMinutes: 45,
    description: "Architect a globally distributed URL shortening service capable of redirecting millions of requests per second with sub-10ms p99 latency.",
    functionalRequirements: [
      "Given a long URL, generate a unique shortened alias (e.g. `hirev.ix/xyz123`).",
      "When users access a short URL, redirect them via HTTP 301 / 302 to the original destination.",
      "Support optional custom aliases and configurable expiration timestamps.",
      "Collect real-time click telemetry (geographic origin, user agent, referrer).",
    ],
    nonFunctionalRequirements: [
      "High availability: 99.999% uptime for redirection paths.",
      "Low latency: URL redirection response time < 10ms p99.",
      "Read-heavy traffic: 100:1 read-to-write ratio.",
      "Aliases should be non-guessable and non-predictable.",
    ],
    capacityEstimations: {
      trafficQPS: "50,000 Write QPS | 5,000,000 Read QPS",
      storagePerDay: "~1.5 TB new URL metadata and mapping storage daily",
      bandwidth: "500 MB/s incoming | 50 GB/s outgoing redirect traffic",
    },
    keyComponents: [
      { name: "Global CDN (Cloudflare/Fastly)", role: "Terminates TLS, caches popular short URL redirects at edge PoPs." },
      { name: "API Gateway & Load Balancer", role: "Enforces rate limiting per IP, routes requests across stateless application nodes." },
      { name: "Key Generation Service (KGS)", role: "Pre-generates random 7-character Base62 keys offline and pushes them to Redis token queues." },
      { name: "Distributed Cache (Redis Cluster)", role: "Stores top 20% hottest URLs (80/20 rule) in memory for O(1) < 2ms lookup." },
      { name: "Relational / NoSQL Store (PostgreSQL / DynamoDB)", role: "Persists mapping: `short_key (PK), original_url, created_at, expires_at, user_id`." },
      { name: "Kafka Event Stream & ClickHouse", role: "Buffers asynchronous click event telemetry for analytics without impacting redirection latency." },
    ],
    tradeoffsAndBottlenecks: [
      "HTTP 301 (Permanent Redirect) vs 302 (Found): 301 caches in browser saving server load, but loses subsequent click analytics. 302 routes every click through our service for accurate tracking.",
      "Hash Collision vs Pre-generated Token Bank: MD5/SHA256 truncated hashes cause collisions requiring probing. KGS avoids collisions entirely by guaranteeing uniqueness offline.",
      "Database Bottleneck: Single master cannot handle 5M read QPS; mitigated by Redis in-memory caching and read replica clusters.",
    ],
    scalingStrategies: [
      "Range-based or Hash-based sharding on `short_key` across database partitions.",
      "Active-Active geo-distributed replication across North America, Europe, and Asia regions.",
      "Cache eviction policy: Least Recently Used (LRU) with memory caps.",
    ],
  },
  {
    id: "sd-ai-model-serving",
    title: "Design a Scalable AI Inference & Model Serving Platform",
    subtitle: "Low-latency GPU scheduling, dynamic batching, streaming tokens, model registries, and autoscaling.",
    level: "Advanced",
    estimatedMinutes: 60,
    description: "Architect an enterprise-scale inference platform hosting multiple LLMs and deep learning models handling variable traffic, streaming tokens, and GPU autoscaling.",
    functionalRequirements: [
      "Serve multiple fine-tuned models (e.g., 7B, 13B, 70B parameter models) with single-digit TTFT (Time to First Token).",
      "Support continuous token streaming via Server-Sent Events (SSE) or WebSockets.",
      "Dynamic request batching to maximize GPU tensor core utilization.",
      "Model versioning, canary rollouts, and zero-downtime model weight updates.",
      "Rate limiting and tenant token usage quota enforcement.",
    ],
    nonFunctionalRequirements: [
      "Ultra-low latency: TTFT < 150ms; inter-token latency < 30ms.",
      "High availability: 99.99% service level agreement across inference endpoints.",
      "Cost efficiency: Dynamic scale-to-zero for low-traffic models; autoscaling on GPU queue depth.",
      "Fault tolerance: Automatic failover if GPU node experiences CUDA out-of-memory (OOM).",
    ],
    capacityEstimations: {
      trafficQPS: "2,500 inference requests / sec peak across 10 distinct models",
      storagePerDay: "Weights: 5 TB in shared NVMe cache | Telemetry: 500 GB prompt/response logs",
      bandwidth: "High-throughput internal 100 Gbps RoCE / InfiniBand interconnect between GPU pods",
    },
    keyComponents: [
      { name: "Ingestion Gateway (FastAPI / Envoy)", role: "Authenticates API keys, decrypts requests, verifies token budgets, and establishes streaming SSE pipes." },
      { name: "Inference Router & Priority Queue", role: "Decouples request intake from worker execution; dispatches queries based on model ID and KV-cache locality." },
      { name: "GPU Serving Engine (vLLM / Triton)", role: "Executes PagedAttention, continuous batching, and tensor parallelism across NVIDIA H100/A100 clusters." },
      { name: "Distributed Model Weight Store (S3 + Local NVMe)", role: "Holds quantized model checkpoints (GGUF / AWQ / Safetensors); warm caches weights on host nodes." },
      { name: "Prometheus & OpenTelemetry Collector", role: "Tracks GPU compute utilization, KV-cache memory pressure, token latency, and drift metrics." },
    ],
    tradeoffsAndBottlenecks: [
      "Tensor Parallelism vs Pipeline Parallelism: Tensor parallelism splits weights across GPUs in the same node with low latency but requires high-bandwidth NVLink. Pipeline parallelism spans multiple nodes but introduces pipeline bubbles.",
      "KV-Cache Memory Saturation: Long conversation prompts exhaust GPU VRAM quickly. Mitigated with vLLM PagedAttention which eliminates fragmentation by allocating KV-cache into virtual blocks.",
      "Cold Start Latency: Pulling a 70B parameter model from remote S3 takes minutes; mitigated by pre-baking weights into local NVMe daemon sets.",
    ],
    scalingStrategies: [
      "Autoscale GPU pods based on Pending Queue Latency and KV-cache memory utilization rather than raw CPU.",
      "Speculative decoding: use a lightweight draft model (1B) to generate token candidates verified in parallel by the target 70B model.",
    ],
  },
  {
    id: "sd-video-streaming",
    title: "Design a Global Video Streaming Platform (YouTube / Netflix)",
    subtitle: "Video chunking, adaptive bitrate streaming (HLS/DASH), CDN caching, and recommendation feeds.",
    level: "Advanced",
    estimatedMinutes: 50,
    description: "Design a global multimedia platform supporting video ingest, asynchronous transcode workers, adaptive streaming, and low-latency delivery.",
    functionalRequirements: [
      "Upload video files of varied formats and resolutions up to 4K.",
      "Transcode videos into multiple bitrates and resolutions (1080p, 720p, 480p) via HLS/DASH.",
      "Stream video smoothly without buffering across fluctuating client mobile networks.",
      "Search and browse personalized video recommendation feeds.",
    ],
    nonFunctionalRequirements: [
      "High availability and global distribution.",
      "Zero buffering and fast initial playback start (< 500ms).",
      "Cost-optimized storage: hot tier for new releases, cold tier for rarely viewed legacy videos.",
    ],
    capacityEstimations: {
      trafficQPS: "10,000 video uploads/hour | 200,000 concurrent video playback streams",
      storagePerDay: "100 TB ingested raw video | 350 TB transcoded multi-bitrate chunks",
      bandwidth: "10 Gbps ingress upload | 2.5 Tbps egress CDN streaming",
    },
    keyComponents: [
      { name: "Direct-to-S3 Upload Gateway", role: "Generates presigned multipart S3 URLs so clients upload large video binaries directly without overloading web servers." },
      { name: "Distributed Transcoder Worker Pool", role: "Consumes S3 upload notification events from SQS; uses FFmpeg to slice video into 4-second TS segments." },
      { name: "Global Multi-CDN Strategy", role: "Distributes manifest files (.m3u8) and video segment blobs to geographically local edge caches." },
      { name: "Metadata Database (PostgreSQL + Elasticsearch)", role: "Indexes video title, creator, duration, views, tags, and search vectors." },
    ],
    tradeoffsAndBottlenecks: [
      "Chunk duration tradeoff: Shorter chunks (2s) allow faster adaptation to bandwidth changes but increase HTTP manifest overhead. Longer chunks (6s) compress better but delay initial startup.",
      "Storage vs Computation: Transcoding into 10 formats takes hours of GPU time. Only popular videos get transcoded into higher 4K tiers on-demand.",
    ],
    scalingStrategies: [
      "Decouple heavy transcoding through asynchronous queues (SQS/Kafka) so spikes in user uploads never degrade playback performance.",
      "Edge caching of master manifest files with short TTLs and video chunks with long TTLs.",
    ],
  },
];
