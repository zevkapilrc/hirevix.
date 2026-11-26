import { ResumeData } from "../modules/templates/types/template-types";

export const SAMPLE_PERSONA_RESUME: ResumeData = {
  personalInfo: {
    fullName: "Priya Sharma",
    professionalTitle: "Staff Software Engineer & Distributed Systems Lead",
    email: "priya.sharma.sample@hyrevix.com",
    phone: "+91 98765 43210",
    location: "Bengaluru, India",
    linkedin: "linkedin.com/in/sample-priyasharma",
    github: "github.com/sample-priya",
    portfolio: "priyasharma.sample.dev",
  },
  summary:
    "Staff Software Engineer with 8+ years leading distributed systems, real-time data pipelines, and developer platforms at scale. Proven track record driving 35% latency reductions across 40M daily active requests while mentoring engineering cohorts. Passionate about fault-tolerant architectures and clean domain modeling.",
  experience: [
    {
      id: "exp-1",
      company: "Apex Cloud Technologies",
      position: "Staff Distributed Systems Engineer",
      location: "Bengaluru, Karnataka",
      startDate: "2022-03",
      endDate: "Present",
      current: true,
      description:
        "Technical lead for the distributed core platform powering multi-tenant cluster management, streaming telemetry, and event-driven control planes across 14 global regions.",
      achievements: [
        "Architected high-throughput Raft consensus layer in Go, reducing distributed state convergence time from 420ms to 68ms under peak network partitioning.",
        "Spearheaded migration of legacy event brokers to Apache Kafka, processing 40M+ events/day with 99.995% delivery reliability and $180K annual infrastructure savings.",
        "Authored RFC standard for zero-trust service-to-service mTLS mesh adopted across 80+ backend microservices.",
        "Mentored 6 senior and mid-level engineers; structured internal System Design training modules recognized as organizational engineering benchmark.",
      ],
      technologies: ["Go", "Kubernetes", "Apache Kafka", "PostgreSQL", "gRPC", "Prometheus", "Terraform"],
    },
    {
      id: "exp-2",
      company: "HyperScale Data Labs",
      position: "Senior Backend Engineer",
      location: "Hyderabad, Telangana",
      startDate: "2019-06",
      endDate: "2022-02",
      current: false,
      description:
        "Led core payments routing team handling high-volume transaction switches, idempotency engines, and multi-region failover protocols.",
      achievements: [
        "Engineered transactional idempotency cache using Redis Cluster and Lua scripts, eliminating double-charge race conditions across 2.4M daily transactions.",
        "Designed asynchronous settlement reconciliation service processing 100,000+ records in under 3 minutes, cutting daily batch latency by 65%.",
        "Decreased p99 payment webhook latency from 1.2s to 180ms by refactoring blocking ORM calls into optimized raw PostgreSQL CTE queries.",
      ],
      technologies: ["Go", "Python", "Redis", "PostgreSQL", "Docker", "AWS", "Datadog"],
    },
    {
      id: "exp-3",
      company: "Novus Cloud Software",
      position: "Software Engineer",
      location: "Pune, Maharashtra",
      startDate: "2017-07",
      endDate: "2019-05",
      current: false,
      description:
        "Built developer tools, continuous delivery pipelines, and automated observability agents for enterprise cloud customers.",
      achievements: [
        "Implemented distributed tracing agent using OpenTelemetry, capturing spans across 50+ polyglot services with sub-1% CPU overhead.",
        "Automated canary deployments via Kubernetes custom controllers, reducing deployment rollbacks by 40%.",
      ],
      technologies: ["TypeScript", "Node.js", "Docker", "Kubernetes", "MongoDB"],
    },
  ],
  education: [
    {
      id: "edu-1",
      institution: "National Institute of Technology (NIT) Trichy",
      degree: "Bachelor of Technology",
      field: "Computer Science & Engineering",
      location: "Tiruchirappalli, Tamil Nadu",
      startDate: "2013-08",
      endDate: "2017-05",
      grade: "8.9 / 10 CGPA",
      honors: ["Dean's Merit List (All Semesters)", "1st Place, National Inter-College Algorithmic Hackathon"],
    },
  ],
  skills: {
    technical: ["Go", "TypeScript", "Python", "PostgreSQL", "Redis", "Apache Kafka"],
    frameworks: ["React", "Next.js", "Node.js", "gRPC", "Docker", "Kubernetes"],
    tools: ["AWS", "Git", "Prometheus", "Grafana", "Playwright", "Terraform"],
    languages: ["English (Native)", "Tamil (Native)", "Hindi (Professional)"],
    soft: ["Engineering Leadership", "System Architecture", "Cross-Functional Mentorship", "Technical Writing"],
  },
  projects: [
    {
      id: "proj-1",
      name: "PulseRoute: Open-Source High-Throughput HTTP Proxy",
      description:
        "Zero-allocation reverse proxy with dynamic weighted round-robin balancing and automatic TLS certificate rotation.",
      achievements: [
        "Garnered 1,800+ GitHub stars; featured on Hacker News front page.",
        "Benchmarked 120,000 req/sec on single 4-core instance with under 8MB resident memory footprint.",
      ],
      github: "github.com/sample-priya/pulseroute",
      technologies: ["Go", "eBPF", "TLS 1.3", "Prometheus"],
    },
    {
      id: "proj-2",
      name: "VectorCache: Semantic Cache for LLM Embeddings",
      description: "Low-latency in-memory cosine similarity cache for reducing token expenditures on generative models.",
      achievements: ["Reduced average API response time from 1.4s to 45ms for recurring contextual prompts."],
      github: "github.com/sample-priya/vectorcache",
      technologies: ["Python", "Rust", "HNSW", "FastAPI"],
    },
  ],
  certifications: [
    {
      id: "cert-1",
      name: "AWS Certified Solutions Architect – Professional",
      issuer: "Amazon Web Services",
      date: "2023-11",
    },
    {
      id: "cert-2",
      name: "Certified Kubernetes Administrator (CKA)",
      issuer: "Cloud Native Computing Foundation",
      date: "2022-08",
    },
  ],
  languages: ["English (Fluent)", "Tamil (Native)", "Hindi (Working Knowledge)"],
  achievements: [
    {
      id: "ach-1",
      title: "Author & Speaker: High-Concurrency Go at Scale",
      description: "Keynote presentation at GopherCon India 2023 on lock-free memory architectures.",
      date: "2023-10",
    },
  ],
  awards: [
    {
      id: "award-1",
      title: "Engineering Excellence Award — Apex Cloud",
      issuer: "Apex Cloud Leadership Team",
      date: "2023-12",
      description: "Recognized for architecting zero-downtime consensus migration across 14 multi-cloud regions.",
    },
  ],
};
