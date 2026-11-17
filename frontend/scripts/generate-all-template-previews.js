const fs = require('fs');
const path = require('path');

const targetDir = path.join(__dirname, '..', 'public', 'templates', 'previews');
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

const WIDTH = 800;
const HEIGHT = 1130; // A4 Standard (1 : 1.414)

const FONT_DEFS = `
  <defs>
    <style>
      text {
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Inter, Arial, sans-serif;
        -webkit-font-smoothing: antialiased;
        text-rendering: geometricPrecision;
      }
      .font-sans { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Inter, Arial, sans-serif; }
      .font-display { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Inter, Arial, sans-serif; letter-spacing: -0.02em; }
      .font-serif { font-family: Georgia, 'Times New Roman', Cambria, serif; }
      .font-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; }
      .bold { font-weight: 700; }
      .extrabold { font-weight: 800; }
      .semibold { font-weight: 600; }
      .medium { font-weight: 500; }
      .regular { font-weight: 400; }
    </style>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF" />
      <stop offset="100%" stop-color="#FAFAFA" />
    </linearGradient>
  </defs>
`;

function baseSvg(content) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}" xmlns="http://www.w3.org/2000/svg">
  ${FONT_DEFS}
  <!-- Canvas Surface -->
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#bgGrad)" />
  <rect width="${WIDTH}" height="${HEIGHT}" fill="none" stroke="#E2E8F0" stroke-width="1.5" />
  ${content}
</svg>`;
}

function sanitizeSvg(content) {
  // Strictly escape any raw ampersand in XML so SVG parsing never fails
  return content.replace(/&(?!(amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)/g, '&amp;');
}

function savePreview(id, svgContent) {
  const cleanSvg = sanitizeSvg(svgContent);
  const svgPath = path.join(targetDir, `${id}.svg`);
  const webpPath = path.join(targetDir, `${id}.webp`);
  fs.writeFileSync(svgPath, cleanSvg, 'utf8');
  fs.writeFileSync(webpPath, cleanSvg, 'utf8');
  console.log(`✓ Generated preview: ${id}`);
}

// ─────────────────────────────────────────────────────────────────
// 1. RESUME TEMPLATES (12 TEMPLATES - FULL HEIGHT Y: 60 - 1060)
// ─────────────────────────────────────────────────────────────────

// 1.1 Classic ATS Standard (classic-ats)
function renderClassicAts() {
  return baseSvg(`
    <g transform="translate(60, 50)" class="font-sans">
      <!-- Header -->
      <text x="0" y="24" class="bold" font-size="24" fill="#111827">ALEX MORGAN</text>
      <text x="0" y="44" class="medium" font-size="11" fill="#4B5563">Bengaluru, India • alex.morgan@hirevix.demo • +91 98765 43210 • linkedin.com/in/alexmorgan • github.com/alexmorgan</text>
      <line x1="0" y1="56" x2="680" y2="56" stroke="#D1D5DB" stroke-width="1.5" />

      <!-- Summary -->
      <text x="0" y="80" class="bold" font-size="11.5" fill="#111827" letter-spacing="1">PROFESSIONAL SUMMARY</text>
      <line x1="0" y1="88" x2="680" y2="88" stroke="#E5E7EB" stroke-width="1" />
      <text x="0" y="106" class="regular" font-size="10.5" fill="#374151">Results-driven AI &amp; Software Systems Architect with 5+ years of experience designing and deploying production-grade distributed</text>
      <text x="0" y="122" class="regular" font-size="10.5" fill="#374151">machine learning pipelines, high-throughput microservices, and reliable cloud infrastructures. Proven track record leading squads,</text>
      <text x="0" y="138" class="regular" font-size="10.5" fill="#374151">reducing inference latency by 44%, and engineering automated CI/CD evaluation harnesses processing 12M daily requests.</text>

      <!-- Skills -->
      <text x="0" y="174" class="bold" font-size="11.5" fill="#111827" letter-spacing="1">TECHNICAL SKILLS &amp; CORE COMPETENCIES</text>
      <line x1="0" y1="182" x2="680" y2="182" stroke="#E5E7EB" stroke-width="1" />
      <text x="0" y="200" class="semibold" font-size="10.5" fill="#111827">Programming Languages: <tspan class="regular" fill="#4B5563">Python, TypeScript, SQL, Go, C++, Java, Bash</tspan></text>
      <text x="0" y="218" class="semibold" font-size="10.5" fill="#111827">AI &amp; Machine Learning: <tspan class="regular" fill="#4B5563">PyTorch, Hugging Face, LangChain, vLLM, TensorRT, Scikit-Learn, VectorDB</tspan></text>
      <text x="0" y="236" class="semibold" font-size="10.5" fill="#111827">Cloud &amp; DevOps: <tspan class="regular" fill="#4B5563">AWS (ECS, S3, SageMaker), Docker, Kubernetes, CI/CD, Terraform, Prometheus</tspan></text>
      <text x="0" y="254" class="semibold" font-size="10.5" fill="#111827">Databases &amp; Messaging: <tspan class="regular" fill="#4B5563">PostgreSQL, Redis, Apache Kafka, Elasticsearch, DynamoDB</tspan></text>

      <!-- Experience -->
      <text x="0" y="290" class="bold" font-size="11.5" fill="#111827" letter-spacing="1">PROFESSIONAL EXPERIENCE</text>
      <line x1="0" y1="298" x2="680" y2="298" stroke="#E5E7EB" stroke-width="1" />

      <!-- Job 1 -->
      <text x="0" y="320" class="bold" font-size="11.5" fill="#111827">Staff AI Systems Engineer — NeuralScale Technologies</text>
      <text x="680" y="320" class="medium" font-size="10.5" fill="#6B7280" text-anchor="end">2022 – Present | Bengaluru, India</text>
      <circle cx="6" cy="338" r="2" fill="#111827" />
      <text x="16" y="342" class="regular" font-size="10" fill="#374151">Architected distributed RAG inference pipeline reducing p99 latency by 44% across 12M monthly API queries.</text>
      <circle cx="6" cy="356" r="2" fill="#111827" />
      <text x="16" y="360" class="regular" font-size="10" fill="#374151">Trained and quantized domain-specific embedding models boosting enterprise search retrieval precision from 82% to 95%.</text>
      <circle cx="6" cy="374" r="2" fill="#111827" />
      <text x="16" y="378" class="regular" font-size="10" fill="#374151">Orchestrated multi-tenant GPU inference clusters on AWS EKS, slashing operational compute spend by $140,000 annually.</text>
      <circle cx="6" cy="392" r="2" fill="#111827" />
      <text x="16" y="396" class="regular" font-size="10" fill="#374151">Mentored 6 software engineers and standardized telemetry observability dashboards using Grafana and OpenTelemetry.</text>

      <!-- Job 2 -->
      <text x="0" y="430" class="bold" font-size="11.5" fill="#111827">Senior Machine Learning Engineer — CloudVector Analytics</text>
      <text x="680" y="430" class="medium" font-size="10.5" fill="#6B7280" text-anchor="end">2020 – 2022 | Hyderabad, India</text>
      <circle cx="6" cy="448" r="2" fill="#111827" />
      <text x="16" y="452" class="regular" font-size="10" fill="#374151">Constructed real-time streaming data ingestion pipeline ingesting 3TB daily logs over Apache Kafka with 99.99% availability.</text>
      <circle cx="6" cy="466" r="2" fill="#111827" />
      <text x="16" y="470" class="regular" font-size="10" fill="#374151">Deployed semantic caching layer in Redis, decreasing repetitive LLM token generation expenditure by 36%.</text>
      <circle cx="6" cy="484" r="2" fill="#111827" />
      <text x="16" y="488" class="regular" font-size="10" fill="#374151">Collaborated with product teams to ship automated customer churn detection models yielding 91% predictive accuracy.</text>

      <!-- Job 3 -->
      <text x="0" y="522" class="bold" font-size="11.5" fill="#111827">Software Development Engineer — Apex Infotech Systems</text>
      <text x="680" y="522" class="medium" font-size="10.5" fill="#6B7280" text-anchor="end">2018 – 2020 | Pune, India</text>
      <circle cx="6" cy="540" r="2" fill="#111827" />
      <text x="16" y="544" class="regular" font-size="10" fill="#374151">Engineered resilient REST and gRPC microservices using Python and PostgreSQL serving 40,000 active concurrent users.</text>
      <circle cx="6" cy="558" r="2" fill="#111827" />
      <text x="16" y="562" class="regular" font-size="10" fill="#374151">Refactored legacy monolith into Docker containers, accelerating squad release deployment cycles from bi-weekly to daily.</text>

      <!-- Projects -->
      <text x="0" y="600" class="bold" font-size="11.5" fill="#111827" letter-spacing="1">KEY TECHNICAL PROJECTS &amp; OPEN SOURCE</text>
      <line x1="0" y1="608" x2="680" y2="608" stroke="#E5E7EB" stroke-width="1" />
      <text x="0" y="628" class="bold" font-size="11" fill="#111827">Hirevix Career Intelligence Engine (Lead Maintainer)</text>
      <text x="680" y="628" class="medium" font-size="10" fill="#6B7280" text-anchor="end">Python, FastAPI, VectorDB, Next.js</text>
      <circle cx="6" cy="646" r="2" fill="#111827" />
      <text x="16" y="650" class="regular" font-size="10" fill="#374151">Built an open-source deterministic resume parsing engine with 1,800+ GitHub stars, achieving 99.8% field extraction accuracy.</text>
      
      <text x="0" y="674" class="bold" font-size="11" fill="#111827">Distributed Vector Cache Proxy</text>
      <text x="680" y="674" class="medium" font-size="10" fill="#6B7280" text-anchor="end">Go, Redis, Qdrant, Docker</text>
      <circle cx="6" cy="692" r="2" fill="#111827" />
      <text x="16" y="696" class="regular" font-size="10" fill="#374151">Engineered high-performance reverse proxy for similarity caching, handling 8,000 RPS with sub-5ms lookup latency.</text>

      <!-- Education -->
      <text x="0" y="736" class="bold" font-size="11.5" fill="#111827" letter-spacing="1">EDUCATION &amp; ACADEMIC CREDENTIALS</text>
      <line x1="0" y1="744" x2="680" y2="744" stroke="#E5E7EB" stroke-width="1" />
      <text x="0" y="764" class="bold" font-size="11" fill="#111827">Bachelor of Technology (B.Tech) in Computer Science &amp; Engineering</text>
      <text x="680" y="764" class="medium" font-size="10.5" fill="#6B7280" text-anchor="end">2014 – 2018</text>
      <text x="0" y="780" class="medium" font-size="10" fill="#4B5563">National Institute of Technology (NIT) • First Class with Distinction (CGPA: 8.9 / 10.0)</text>

      <!-- Certifications -->
      <text x="0" y="818" class="bold" font-size="11.5" fill="#111827" letter-spacing="1">HONORS, AWARDS &amp; CERTIFICATIONS</text>
      <line x1="0" y1="826" x2="680" y2="826" stroke="#E5E7EB" stroke-width="1" />
      <text x="0" y="846" class="regular" font-size="10" fill="#374151">• <tspan class="semibold">AWS Certified Solutions Architect – Professional</tspan> (Validation ID: AWS-84920482)</text>
      <text x="0" y="864" class="regular" font-size="10" fill="#374151">• <tspan class="semibold">Deep Learning Specialization</tspan> by Andrew Ng (DeepLearning.AI / Coursera)</text>
      <text x="0" y="882" class="regular" font-size="10" fill="#374151">• 1st Place Winner — All-India Smart Systems Hackathon (Over 800 participating teams)</text>
      <text x="0" y="900" class="regular" font-size="10" fill="#374151">• Speaker at PyData 2023: "Scaling Inference Pipelines with Speculative Decoding and Quantization"</text>
    </g>
  `);
}

// 1.2 Linear Minimalist ATS (minimal-ats)
function renderMinimalAts() {
  return baseSvg(`
    <g transform="translate(60, 45)" class="font-sans">
      <text x="0" y="24" class="bold" font-size="22" fill="#000000" letter-spacing="-0.5">ALEX MORGAN</text>
      <text x="0" y="42" class="font-mono" font-size="10" fill="#4B5563">Bengaluru, India • alex.morgan@hirevix.demo • +91 98765 43210 • github.com/alexmorgan • linkedin.com/in/alexmorgan</text>
      <line x1="0" y1="52" x2="680" y2="52" stroke="#000000" stroke-width="1.5" />

      <text x="0" y="74" class="bold" font-size="11" fill="#000000">PROFESSIONAL SUMMARY</text>
      <line x1="0" y1="80" x2="680" y2="80" stroke="#E5E7EB" stroke-width="1" />
      <text x="0" y="98" class="regular" font-size="10" fill="#1F2937">Staff AI Systems Engineer specializing in low-latency distributed inference, deterministic document telemetry, and large-scale</text>
      <text x="0" y="114" class="regular" font-size="10" fill="#1F2937">cloud infrastructure. Track record optimizing tensor kernels, reducing AWS compute overhead by $180k, and architecting resilient RAG systems.</text>

      <text x="0" y="146" class="bold" font-size="11" fill="#000000">TECHNICAL SKILLS</text>
      <line x1="0" y1="152" x2="680" y2="152" stroke="#E5E7EB" stroke-width="1" />
      <text x="0" y="170" class="regular" font-size="10" fill="#111827"><tspan class="bold">Languages:</tspan> Python, C++, TypeScript, SQL, Go, Rust, Bash</text>
      <text x="0" y="186" class="regular" font-size="10" fill="#111827"><tspan class="bold">AI &amp; Frameworks:</tspan> PyTorch, Hugging Face, vLLM, TensorRT, LangChain, CUDA, Scikit-Learn</text>
      <text x="0" y="202" class="regular" font-size="10" fill="#111827"><tspan class="bold">Cloud &amp; Infrastructure:</tspan> AWS (ECS, EKS, SageMaker, S3), Docker, Kubernetes, Terraform, Redis, PostgreSQL</text>

      <text x="0" y="234" class="bold" font-size="11" fill="#000000">WORK EXPERIENCE</text>
      <line x1="0" y1="240" x2="680" y2="240" stroke="#E5E7EB" stroke-width="1" />

      <text x="0" y="260" class="bold" font-size="11" fill="#000000">Lead Systems Engineer — NeuralScale AI</text>
      <text x="680" y="260" class="font-mono" font-size="9.5" fill="#6B7280" text-anchor="end">2022 — PRESENT | BENGALURU</text>
      <text x="10" y="278" class="regular" font-size="9.8" fill="#374151">• Engineered distributed LLM orchestrator serving 14M daily requests with sub-80ms p95 latency.</text>
      <text x="10" y="294" class="regular" font-size="9.8" fill="#374151">• Optimized quantization kernels (AWQ/GPTQ) reducing GPU VRAM requirements by 38% without benchmark degradation.</text>
      <text x="10" y="310" class="regular" font-size="9.8" fill="#374151">• Built automated continuous integration evaluation pipelines validating prompt regressions across 400+ scenarios.</text>

      <text x="0" y="342" class="bold" font-size="11" fill="#000000">Senior Machine Learning Engineer — CloudVector Analytics</text>
      <text x="680" y="342" class="font-mono" font-size="9.5" fill="#6B7280" text-anchor="end">2020 — 2022 | HYDERABAD</text>
      <text x="10" y="360" class="regular" font-size="9.8" fill="#374151">• Architected semantic vector caching tier in Redis, slashing external inference API costs by $180,000 annually.</text>
      <text x="10" y="376" class="regular" font-size="9.8" fill="#374151">• Constructed real-time feature transformation pipeline handling 2.5TB streaming data daily over Kafka.</text>
      <text x="10" y="392" class="regular" font-size="9.8" fill="#374151">• Deployed high-throughput fraud scoring microservice maintaining 99.99% availability during peak traffic bursts.</text>

      <text x="0" y="424" class="bold" font-size="11" fill="#000000">Software Development Engineer — Apex Infotech</text>
      <text x="680" y="424" class="font-mono" font-size="9.5" fill="#6B7280" text-anchor="end">2018 — 2020 | PUNE</text>
      <text x="10" y="442" class="regular" font-size="9.8" fill="#374151">• Developed backend microservices with FastAPI and PostgreSQL handling 50,000 active daily users.</text>
      <text x="10" y="458" class="regular" font-size="9.8" fill="#374151">• Spearheaded migration from bare-metal servers to Kubernetes clusters on AWS EKS.</text>

      <text x="0" y="490" class="bold" font-size="11" fill="#000000">SELECT PROJECTS &amp; OPEN SOURCE</text>
      <line x1="0" y1="496" x2="680" y2="496" stroke="#E5E7EB" stroke-width="1" />
      <text x="0" y="516" class="bold" font-size="10.5" fill="#000000">Career Intelligence Telemetry (Lead Creator)</text>
      <text x="10" y="534" class="regular" font-size="9.8" fill="#374151">• Deterministic career document parser with 1,800+ GitHub stars, processing 500k+ pages monthly.</text>
      <text x="0" y="556" class="bold" font-size="10.5" fill="#000000">Sub-Millisecond Vector Cache Proxy</text>
      <text x="10" y="574" class="regular" font-size="9.8" fill="#374151">• High-throughput Go reverse proxy indexing embeddings with 99.4% similarity match accuracy.</text>

      <text x="0" y="606" class="bold" font-size="11" fill="#000000">EDUCATION</text>
      <line x1="0" y1="612" x2="680" y2="612" stroke="#E5E7EB" stroke-width="1" />
      <text x="0" y="632" class="bold" font-size="10.5" fill="#000000">B.Tech in Computer Science and Engineering</text>
      <text x="680" y="632" class="font-mono" font-size="9.5" fill="#6B7280" text-anchor="end">2014 — 2018</text>
      <text x="0" y="648" class="regular" font-size="9.5" fill="#4B5563">National Institute of Technology (NIT) • CGPA 8.9 / 10.0</text>

      <text x="0" y="678" class="bold" font-size="11" fill="#000000">CREDENTIALS</text>
      <line x1="0" y1="684" x2="680" y2="684" stroke="#E5E7EB" stroke-width="1" />
      <text x="0" y="704" class="regular" font-size="9.5" fill="#374151">• AWS Certified Solutions Architect – Professional (2023)</text>
      <text x="0" y="720" class="regular" font-size="9.5" fill="#374151">• Certified Kubernetes Administrator (CKA - Linux Foundation)</text>
    </g>
  `);
}

// 1.3 Corporate Standard (corporate-ats)
function renderCorporateAts() {
  return baseSvg(`
    <g transform="translate(60, 45)" class="font-sans">
      <!-- Centered Header with Burgundy Bar -->
      <g transform="translate(340, 25)">
        <text x="0" y="0" class="bold font-serif" font-size="24" fill="#111827" text-anchor="middle" letter-spacing="1">ALEX MORGAN</text>
        <text x="0" y="20" class="semibold" font-size="11.5" fill="#6E1423" text-anchor="middle" letter-spacing="1.5">VICE PRESIDENT OF ENGINEERING &amp; ENTERPRISE SYSTEMS</text>
        <text x="0" y="38" class="regular" font-size="10" fill="#4B5563" text-anchor="middle">alex.morgan@hirevix.demo | +91 98765 43210 | Bengaluru, India | linkedin.com/in/alexmorgan</text>
      </g>
      <line x1="120" y1="78" x2="560" y2="78" stroke="#6E1423" stroke-width="2" />

      <!-- Executive Profile -->
      <text x="0" y="108" class="bold" font-size="11.5" fill="#111827" letter-spacing="1">EXECUTIVE PROFILE</text>
      <line x1="0" y1="116" x2="680" y2="116" stroke="#D1D5DB" stroke-width="1" />
      <text x="0" y="134" class="regular" font-size="10" fill="#374151">Enterprise technology executive with 8+ years leading multi-disciplinary engineering organizations, driving digital transformation,</text>
      <text x="0" y="150" class="regular" font-size="10" fill="#374151">and delivering $40M+ in commercial revenue value. Deep architectural governance in AI platforms, distributed cloud systems,</text>
      <text x="0" y="166" class="regular" font-size="10" fill="#374151">and SOC2/ISO-compliant infrastructure across banking, fintech, and enterprise SaaS.</text>

      <!-- Executive Competencies -->
      <text x="0" y="200" class="bold" font-size="11.5" fill="#111827" letter-spacing="1">EXECUTIVE CORE COMPETENCIES</text>
      <line x1="0" y1="208" x2="680" y2="208" stroke="#D1D5DB" stroke-width="1" />
      <g transform="translate(0, 220)">
        ${[
          'Global Squad Leadership (80+ FTE)', 'AI & Data Transformation', 'P&L & Capex/Opex Budgeting',
          'Enterprise Architecture Governance', 'Cloud Infrastructure Optimization', 'Executive Board Advisory'
        ].map((c, i) => {
          const x = (i % 3) * 230;
          const y = Math.floor(i / 3) * 26;
          return `<rect x="${x}" y="${y}" width="220" height="20" rx="3" fill="#F8FAFC" stroke="#E2E8F0" />
                  <text x="${x + 8}" y="${y + 14}" class="medium" font-size="9.5" fill="#1E293B">✓ ${c}</text>`;
        }).join('')}
      </g>

      <!-- Professional Experience -->
      <text x="0" y="295" class="bold" font-size="11.5" fill="#111827" letter-spacing="1">LEADERSHIP &amp; PROFESSIONAL EXPERIENCE</text>
      <line x1="0" y1="303" x2="680" y2="303" stroke="#D1D5DB" stroke-width="1" />

      <text x="0" y="324" class="bold" font-size="11.5" fill="#111827">Vice President of Technology &amp; Engineering — FinMetric Global</text>
      <text x="680" y="324" class="medium" font-size="10" fill="#6B7280" text-anchor="end">2021 – Present | Bengaluru</text>
      <text x="12" y="342" class="regular" font-size="9.8" fill="#374151">• Governed engineering roadmaps across 5 squads (65 engineers), delivering real-time credit scoring processing $60M daily volume.</text>
      <text x="12" y="358" class="regular" font-size="9.8" fill="#374151">• Reduced cloud infrastructure operational expenditures by 32% ($480,000/yr) through automated FinOps orchestration.</text>
      <text x="12" y="374" class="regular" font-size="9.8" fill="#374151">• Championed company-wide SOC2 Type II and ISO 27001 data compliance certification with zero critical vulnerabilities.</text>

      <text x="0" y="408" class="bold" font-size="11.5" fill="#111827">Director of Software Architecture — CloudVector Analytics</text>
      <text x="680" y="408" class="medium" font-size="10" fill="#6B7280" text-anchor="end">2018 – 2021 | Hyderabad</text>
      <text x="12" y="426" class="regular" font-size="9.8" fill="#374151">• Re-architected core analytics ingestion pipeline scaling from 500k to 12M events per second with 99.995% uptime.</text>
      <text x="12" y="442" class="regular" font-size="9.8" fill="#374151">• Formulated developer career progression matrix, reducing technical engineering turnover from 24% to 7% over 3 years.</text>

      <!-- Board & Governance -->
      <text x="0" y="478" class="bold" font-size="11.5" fill="#111827" letter-spacing="1">BOARD ADVISORY &amp; GOVERNANCE</text>
      <line x1="0" y1="486" x2="680" y2="486" stroke="#D1D5DB" stroke-width="1" />
      <text x="0" y="506" class="bold" font-size="10.5" fill="#111827">Technical Advisory Board Member — VectorScale Ventures</text>
      <text x="680" y="506" class="medium" font-size="10" fill="#6B7280" text-anchor="end">2022 – Present</text>
      <text x="12" y="524" class="regular" font-size="9.8" fill="#374151">• Advise 6 portfolio enterprise SaaS startups on cloud migration, AI safety frameworks, and tech organizational scaling.</text>

      <!-- Academic Background -->
      <text x="0" y="558" class="bold" font-size="11.5" fill="#111827" letter-spacing="1">ACADEMIC BACKGROUND &amp; HONORS</text>
      <line x1="0" y1="566" x2="680" y2="566" stroke="#D1D5DB" stroke-width="1" />
      <text x="0" y="586" class="bold" font-size="10.5" fill="#111827">Executive Master of Business Administration (EMBA) — Technology Management</text>
      <text x="680" y="586" class="medium" font-size="10" fill="#6B7280" text-anchor="end">2019 – 2021</text>
      <text x="0" y="608" class="bold" font-size="10.5" fill="#111827">B.Tech in Computer Science &amp; Engineering — National Institute of Technology</text>
      <text x="680" y="608" class="medium" font-size="10" fill="#6B7280" text-anchor="end">2012 – 2016</text>
    </g>
  `);
}

// 1.4 Modern Pro Grid (modern-pro)
function renderModernPro() {
  return baseSvg(`
    <!-- Accent Color Top Bar -->
    <rect width="${WIDTH}" height="8" fill="#6E1423" />
    <g transform="translate(50, 40)" class="font-sans">
      <!-- 2-Column Header -->
      <text x="0" y="28" class="extrabold font-display" font-size="26" fill="#111827">Alex Morgan</text>
      <text x="0" y="48" class="semibold" font-size="12.5" fill="#6E1423">Staff AI Engineer &amp; Full Stack Architect</text>
      
      <g transform="translate(480, 10)">
        <text x="220" y="16" class="medium font-mono" font-size="10" fill="#6B7280" text-anchor="end">alex.morgan@hirevix.demo</text>
        <text x="220" y="32" class="medium font-mono" font-size="10" fill="#6B7280" text-anchor="end">+91 98765 43210 • Bengaluru</text>
        <text x="220" y="48" class="medium font-mono" font-size="10" fill="#6B7280" text-anchor="end">github.com/alexmorgan</text>
      </g>
      <line x1="0" y1="64" x2="700" y2="64" stroke="#6E1423" stroke-width="2" />

      <!-- 2-Column Layout -->
      <g transform="translate(0, 80)">
        <!-- Left Column: Main Timeline (65%) -->
        <g transform="translate(0, 0)">
          <text x="0" y="16" class="bold font-display" font-size="12" fill="#111827" letter-spacing="1">EXPERIENCE</text>
          <line x1="0" y1="24" x2="450" y2="24" stroke="#E5E7EB" stroke-width="1.5" />

          <text x="0" y="46" class="bold" font-size="11.5" fill="#111827">Staff Systems Engineer</text>
          <text x="0" y="62" class="semibold" font-size="10" fill="#6E1423">NeuralScale AI • 2022 – Present</text>
          <text x="0" y="78" class="regular" font-size="10" fill="#374151">• Scaled distributed inference engine reducing latency by 44%.</text>
          <text x="0" y="94" class="regular" font-size="10" fill="#374151">• Engineered multi-modal vector search across 40M items.</text>
          <text x="0" y="110" class="regular" font-size="10" fill="#374151">• Led cloud GPU optimization slashing spend by $140,000/yr.</text>

          <text x="0" y="146" class="bold" font-size="11.5" fill="#111827">Senior ML Engineer</text>
          <text x="0" y="162" class="semibold" font-size="10" fill="#6E1423">CloudVector • 2020 – 2022</text>
          <text x="0" y="178" class="regular" font-size="10" fill="#374151">• Built semantic caching saving $120k annually.</text>
          <text x="0" y="194" class="regular" font-size="10" fill="#374151">• Standardized CI/CD automated model evaluation harnesses.</text>
          <text x="0" y="210" class="regular" font-size="10" fill="#374151">• Delivered real-time feature transformation pipeline on Kafka.</text>

          <text x="0" y="246" class="bold" font-size="11.5" fill="#111827">Software Engineer</text>
          <text x="0" y="262" class="semibold" font-size="10" fill="#6E1423">Apex Infotech • 2018 – 2020</text>
          <text x="0" y="278" class="regular" font-size="10" fill="#374151">• Developed backend microservices serving 40k active users.</text>
          <text x="0" y="294" class="regular" font-size="10" fill="#374151">• Migrated monolithic codebase to containerized Kubernetes pods.</text>

          <!-- Key Projects -->
          <text x="0" y="335" class="bold font-display" font-size="12" fill="#111827" letter-spacing="1">PROJECTS</text>
          <line x1="0" y1="343" x2="450" y2="343" stroke="#E5E7EB" stroke-width="1.5" />
          <text x="0" y="365" class="bold" font-size="11" fill="#111827">Hirevix Career Intelligence Engine</text>
          <text x="0" y="381" class="regular" font-size="10" fill="#374151">• Open-source deterministic resume parsing engine (1,800+ stars).</text>
          <text x="0" y="405" class="bold" font-size="11" fill="#111827">Sub-Millisecond Vector Cache Proxy</text>
          <text x="0" y="421" class="regular" font-size="10" fill="#374151">• Reverse proxy in Go handling 8k RPS with sub-5ms lookup latency.</text>
        </g>

        <!-- Right Column: Sidebar (35%) -->
        <g transform="translate(480, 0)">
          <line x1="-15" y1="0" x2="-15" y2="700" stroke="#E5E7EB" stroke-width="1" />
          <text x="0" y="16" class="bold font-display" font-size="12" fill="#111827" letter-spacing="1">CORE SKILLS</text>
          <line x1="0" y1="24" x2="220" y2="24" stroke="#E5E7EB" stroke-width="1.5" />
          
          <!-- Pill Badges -->
          <g transform="translate(0, 36)">
            ${['Python', 'PyTorch', 'FastAPI', 'Docker', 'AWS', 'VectorDB', 'TypeScript', 'SQL', 'Kubernetes', 'Redis', 'Kafka', 'Terraform'].map((s, i) => {
              const x = (i % 2) * 110;
              const y = Math.floor(i / 2) * 28;
              return `<rect x="${x}" y="${y}" width="102" height="22" rx="4" fill="#FDF2F4" stroke="#FCE7F3" />
                      <text x="${x + 51}" y="${y + 15}" class="semibold" font-size="9" fill="#6E1423" text-anchor="middle">${s}</text>`;
            }).join('')}
          </g>

          <text x="0" y="235" class="bold font-display" font-size="12" fill="#111827" letter-spacing="1">EDUCATION</text>
          <line x1="0" y1="243" x2="220" y2="243" stroke="#E5E7EB" stroke-width="1.5" />
          <text x="0" y="265" class="bold" font-size="10.5" fill="#111827">B.Tech in Computer Science</text>
          <text x="0" y="281" class="medium" font-size="9.5" fill="#4B5563">National Institute of Tech (NIT)</text>
          <text x="0" y="297" class="regular" font-size="9" fill="#6B7280">2014 – 2018 | CGPA: 8.9 / 10</text>

          <text x="0" y="340" class="bold font-display" font-size="12" fill="#111827" letter-spacing="1">CERTIFICATIONS</text>
          <line x1="0" y1="348" x2="220" y2="348" stroke="#E5E7EB" stroke-width="1.5" />
          <text x="0" y="370" class="medium" font-size="9.5" fill="#1E293B">✓ AWS Solutions Architect Pro</text>
          <text x="0" y="390" class="medium" font-size="9.5" fill="#1E293B">✓ Certified Kubernetes Admin</text>
          <text x="0" y="410" class="medium" font-size="9.5" fill="#1E293B">✓ DeepLearning.AI Specialization</text>

          <text x="0" y="455" class="bold font-display" font-size="12" fill="#111827" letter-spacing="1">LANGUAGES</text>
          <line x1="0" y1="463" x2="220" y2="463" stroke="#E5E7EB" stroke-width="1.5" />
          <text x="0" y="485" class="regular" font-size="9.5" fill="#374151">English (Fluent / Professional)</text>
          <text x="0" y="503" class="regular" font-size="9.5" fill="#374151">Hindi, Tamil (Native / Conversational)</text>
        </g>
      </g>
    </g>
  `);
}

// 1.5 Nova Asymmetric (nova-grid)
function renderNovaGrid() {
  return baseSvg(`
    <!-- Left Asymmetric Column -->
    <rect width="250" height="${HEIGHT}" fill="#F1F5F9" />
    <line x1="250" y1="0" x2="250" y2="${HEIGHT}" stroke="#E2E8F0" stroke-width="1.5" />

    <!-- Left Sidebar Content -->
    <g transform="translate(30, 45)" class="font-sans">
      <!-- Profile Initials Circle -->
      <circle cx="40" cy="40" r="32" fill="#0284C7" />
      <text x="40" y="48" class="bold font-display" font-size="20" fill="#FFFFFF" text-anchor="middle">AM</text>

      <text x="0" y="105" class="bold font-display" font-size="20" fill="#0F172A">Alex Morgan</text>
      <text x="0" y="123" class="medium" font-size="11" fill="#0284C7">Staff AI Systems Architect</text>
      
      <line x1="0" y1="140" x2="190" y2="140" stroke="#CBD5E1" stroke-width="1" />
      <text x="0" y="160" class="bold" font-size="10" fill="#64748B" letter-spacing="1">CONTACT</text>
      <text x="0" y="178" class="regular font-mono" font-size="9" fill="#1E293B">alex.m@hirevix.demo</text>
      <text x="0" y="194" class="regular font-mono" font-size="9" fill="#1E293B">+91 98765 43210</text>
      <text x="0" y="210" class="regular font-mono" font-size="9" fill="#1E293B">Bengaluru, India</text>
      <text x="0" y="226" class="regular font-mono" font-size="9" fill="#1E293B">github.com/alexmorgan</text>

      <line x1="0" y1="248" x2="190" y2="248" stroke="#CBD5E1" stroke-width="1" />
      <text x="0" y="268" class="bold" font-size="10" fill="#64748B" letter-spacing="1">TECHNICAL EXPERTISE</text>
      ${['Python & PyTorch', 'FastAPI & Microservices', 'VectorDB & RAG Systems', 'AWS & Cloud Architecture', 'PostgreSQL & Redis', 'Docker & Kubernetes', 'Apache Kafka Streaming', 'CUDA & Model Quantization'].map((s, i) => `
        <rect x="0" y="${284 + i * 26}" width="190" height="22" rx="3" fill="#FFFFFF" stroke="#E2E8F0" />
        <text x="10" y="${299 + i * 26}" class="medium" font-size="9" fill="#1E293B">✓ ${s}</text>
      `).join('')}

      <line x1="0" y1="512" x2="190" y2="512" stroke="#CBD5E1" stroke-width="1" />
      <text x="0" y="532" class="bold" font-size="10" fill="#64748B" letter-spacing="1">EDUCATION</text>
      <text x="0" y="552" class="bold" font-size="10" fill="#0F172A">B.Tech Computer Science</text>
      <text x="0" y="568" class="regular" font-size="9" fill="#475569">NIT • 2014 – 2018</text>

      <line x1="0" y1="595" x2="190" y2="595" stroke="#CBD5E1" stroke-width="1" />
      <text x="0" y="615" class="bold" font-size="10" fill="#64748B" letter-spacing="1">CERTIFICATIONS</text>
      <text x="0" y="635" class="medium" font-size="9" fill="#0F172A">AWS Solutions Architect Pro</text>
      <text x="0" y="653" class="medium" font-size="9" fill="#0F172A">CKA Kubernetes Administrator</text>
    </g>

    <!-- Right Main Content -->
    <g transform="translate(285, 45)" class="font-sans">
      <text x="0" y="20" class="bold font-display" font-size="12" fill="#0F172A" letter-spacing="1">EXECUTIVE SUMMARY</text>
      <line x1="0" y1="28" x2="470" y2="28" stroke="#E2E8F0" stroke-width="1.5" />
      <text x="0" y="48" class="regular" font-size="10" fill="#334155">AI Systems Architect with 5+ years of experience leading distributed systems, scaling machine learning pipelines, and delivering</text>
      <text x="0" y="64" class="regular" font-size="10" fill="#334155">deterministic telemetry engines. Reduced enterprise p99 inference latency by 44% while cutting cloud infrastructure costs.</text>

      <text x="0" y="102" class="bold font-display" font-size="12" fill="#0F172A" letter-spacing="1">CAREER TIMELINE</text>
      <line x1="0" y1="110" x2="470" y2="110" stroke="#E2E8F0" stroke-width="1.5" />

      <text x="0" y="132" class="bold" font-size="11.5" fill="#0F172A">Staff AI Engineer — NeuralScale Technologies</text>
      <text x="470" y="132" class="medium" font-size="9.5" fill="#64748B" text-anchor="end">2022 – Present</text>
      <text x="0" y="150" class="regular" font-size="9.8" fill="#334155">• Architected low-latency inference cluster processing 14M daily requests with sub-80ms p95 response time.</text>
      <text x="0" y="166" class="regular" font-size="9.8" fill="#334155">• Spearheaded multi-agent workflow systems reducing manual verification overhead by 60%.</text>
      <text x="0" y="182" class="regular" font-size="9.8" fill="#334155">• Optimized tensor quantization kernels on NVIDIA A100 GPUs, saving $140,000 annually in compute.</text>

      <text x="0" y="218" class="bold" font-size="11.5" fill="#0F172A">Senior ML Engineer — CloudVector Analytics</text>
      <text x="470" y="218" class="medium" font-size="9.5" fill="#64748B" text-anchor="end">2020 – 2022</text>
      <text x="0" y="236" class="regular" font-size="9.8" fill="#334155">• Built distributed Kafka telemetry pipeline handling 3TB daily volume with zero data degradation.</text>
      <text x="0" y="252" class="regular" font-size="9.8" fill="#334155">• Engineered semantic cache proxy tier cutting third-party model inference costs by 36%.</text>
      <text x="0" y="268" class="regular" font-size="9.8" fill="#334155">• Standardized CI/CD test evaluation framework across 4 cross-functional development squads.</text>

      <text x="0" y="304" class="bold" font-size="11.5" fill="#0F172A">Software Engineer — Apex Infotech Systems</text>
      <text x="470" y="304" class="medium" font-size="9.5" fill="#64748B" text-anchor="end">2018 – 2020</text>
      <text x="0" y="322" class="regular" font-size="9.8" fill="#334155">• Developed robust Python microservices serving 40,000 active concurrent users.</text>
      <text x="0" y="338" class="regular" font-size="9.8" fill="#334155">• Led transition to containerized Kubernetes deployment environments on AWS.</text>

      <text x="0" y="375" class="bold font-display" font-size="12" fill="#0F172A" letter-spacing="1">SELECT PROJECTS</text>
      <line x1="0" y1="383" x2="470" y2="383" stroke="#E2E8F0" stroke-width="1.5" />
      <text x="0" y="405" class="bold" font-size="10.5" fill="#0F172A">Hirevix Career Intelligence Engine (Lead Creator)</text>
      <text x="0" y="421" class="regular" font-size="9.5" fill="#334155">• Open-source document telemetry parser with 1,800+ GitHub stars, processing 500k+ pages monthly.</text>
      
      <text x="0" y="445" class="bold" font-size="10.5" fill="#0F172A">Sub-Millisecond Vector Cache Proxy</text>
      <text x="0" y="461" class="regular" font-size="9.5" fill="#334155">• High-throughput Go reverse proxy indexing embeddings with 99.4% similarity match accuracy.</text>
    </g>
  `);
}

// 1.6 Momentum High-Impact (momentum-accent)
function renderMomentumAccent() {
  return baseSvg(`
    <g transform="translate(50, 45)" class="font-sans">
      <rect x="0" y="0" width="8" height="60" fill="#6E1423" />
      <g transform="translate(20, 0)">
        <text x="0" y="26" class="bold font-display" font-size="24" fill="#111827">Alex Morgan</text>
        <text x="0" y="48" class="semibold" font-size="12.5" fill="#6E1423">Staff AI Engineer • Revenue &amp; Latency Optimization</text>
      </g>
      
      <!-- Highlight KPIs Box -->
      <g transform="translate(0, 75)">
        <rect width="700" height="42" rx="6" fill="#FDF2F4" stroke="#FCE7F3" />
        <text x="20" y="26" class="semibold" font-size="10.5" fill="#6E1423">KEY IMPACT:</text>
        <text x="110" y="26" class="medium" font-size="10.5" fill="#1F2937">44% Latency Reduction • $1.4M Cloud Savings • 99.99% Production Uptime • 12M Daily Queries</text>
      </g>

      <g transform="translate(0, 140)">
        <text x="0" y="16" class="bold" font-size="11.5" fill="#111827" letter-spacing="1">EXPERIENCE &amp; METRICS</text>
        <line x1="0" y1="24" x2="700" y2="24" stroke="#E5E7EB" stroke-width="1.5" />
        
        <text x="0" y="46" class="bold" font-size="11.5" fill="#111827">Principal Systems Architect @ NeuralScale AI</text>
        <text x="700" y="46" class="medium font-mono" font-size="10" fill="#6B7280" text-anchor="end">2021 – Present</text>
        <text x="12" y="66" class="regular" font-size="10" fill="#374151">• Deployed enterprise LLM orchestrator serving 40M+ monthly requests with sub-80ms p95 latency.</text>
        <text x="12" y="82" class="regular" font-size="10" fill="#374151">• Built automated evaluation suite cutting release validation cycle from 4 days to 40 minutes.</text>
        <text x="12" y="98" class="regular" font-size="10" fill="#374151">• Slashed GPU cluster operational overhead by $180,000 annually via continuous dynamic batching.</text>

        <text x="0" y="132" class="bold" font-size="11.5" fill="#111827">Senior ML Infrastructure Engineer @ CloudVector</text>
        <text x="700" y="132" class="medium font-mono" font-size="10" fill="#6B7280" text-anchor="end">2019 – 2021</text>
        <text x="12" y="152" class="regular" font-size="10" fill="#374151">• Developed streaming Kafka pipeline processing 3TB data daily with zero downtime records.</text>
        <text x="12" y="168" class="regular" font-size="10" fill="#374151">• Implemented semantic cache proxy reducing API compute expenditure by 36%.</text>

        <text x="0" y="202" class="bold" font-size="11.5" fill="#111827">Software Systems Engineer @ Apex Infotech</text>
        <text x="700" y="202" class="medium font-mono" font-size="10" fill="#6B7280" text-anchor="end">2017 – 2019</text>
        <text x="12" y="222" class="regular" font-size="10" fill="#374151">• Re-engineered core transaction services in FastAPI and PostgreSQL, boosting throughput by 3x.</text>
      </g>

      <g transform="translate(0, 400)">
        <text x="0" y="16" class="bold" font-size="11.5" fill="#111827" letter-spacing="1">SYSTEMS ENGINEERING MATRIX</text>
        <line x1="0" y1="24" x2="700" y2="24" stroke="#E5E7EB" stroke-width="1.5" />
        <g transform="translate(0, 36)">
          ${[
            'Distributed RAG Pipelines', 'GPU Kernel Quantization', 'Streaming Data Architecture',
            'CI/CD Automated Eval Harness', 'Low-Latency Cache Proxies', 'Kubernetes Orchestration'
          ].map((s, i) => {
            const x = (i % 3) * 235;
            const y = Math.floor(i / 3) * 28;
            return `<rect x="${x}" y="${y}" width="225" height="22" rx="4" fill="#F8FAFC" stroke="#E2E8F0" />
                    <text x="${x + 10}" y="${y + 15}" class="medium" font-size="9" fill="#1E293B">⚡ ${s}</text>`;
          }).join('')}
        </g>
      </g>

      <g transform="translate(0, 495)">
        <text x="0" y="16" class="bold" font-size="11.5" fill="#111827" letter-spacing="1">EDUCATION &amp; CREDENTIALS</text>
        <line x1="0" y1="24" x2="700" y2="24" stroke="#E5E7EB" stroke-width="1.5" />
        <text x="0" y="46" class="bold" font-size="10.5" fill="#111827">B.Tech in Computer Science — National Institute of Technology (NIT)</text>
        <text x="700" y="46" class="medium font-mono" font-size="9.5" fill="#6B7280" text-anchor="end">2013 – 2017</text>
        <text x="0" y="66" class="regular" font-size="9.5" fill="#374151">• AWS Certified Solutions Architect Professional • Certified Kubernetes Administrator (CKA)</text>
      </g>
    </g>
  `);
}

// 1.7 Executive Leadership Suite (executive-gold)
function renderExecutiveGold() {
  return baseSvg(`
    <rect width="${WIDTH}" height="8" fill="#7A1E3A" />
    <g transform="translate(60, 45)" class="font-sans">
      <text x="0" y="30" class="bold font-serif" font-size="26" fill="#111827">Alex Morgan</text>
      <text x="0" y="52" class="semibold" font-size="12" fill="#7A1E3A" letter-spacing="1">VICE PRESIDENT OF ENGINEERING &amp; AI INNOVATION</text>
      <line x1="0" y1="68" x2="680" y2="68" stroke="#7A1E3A" stroke-width="2" />

      <!-- Executive Competencies Grid -->
      <g transform="translate(0, 85)">
        <text x="0" y="16" class="bold" font-size="11.5" fill="#111827" letter-spacing="1">EXECUTIVE CORE COMPETENCIES</text>
        <g transform="translate(0, 26)">
          ${[
            'Global Engineering Leadership', 'AI & Cloud Transformation', 'P&L & Budget Governance',
            'Cross-Functional Strategy', 'Product Scalability & Architecture', 'Talent Mentorship & Retention'
          ].map((c, i) => {
            const x = (i % 3) * 230;
            const y = Math.floor(i / 3) * 26;
            return `<rect x="${x}" y="${y}" width="220" height="22" rx="3" fill="#F8FAFC" stroke="#E2E8F0" />
                    <text x="${x + 8}" y="${y + 15}" class="medium" font-size="9.5" fill="#1E293B">✓ ${c}</text>`;
          }).join('')}
        </g>
      </g>

      <!-- Executive Experience -->
      <g transform="translate(0, 160)">
        <text x="0" y="16" class="bold" font-size="11.5" fill="#111827" letter-spacing="1">EXECUTIVE EXPERIENCE &amp; SCALE</text>
        <line x1="0" y1="24" x2="680" y2="24" stroke="#E5E7EB" stroke-width="1.5" />

        <text x="0" y="46" class="bold font-serif" font-size="12" fill="#111827">Vice President of Engineering — FinMetric Global Corp</text>
        <text x="680" y="46" class="medium" font-size="10" fill="#6B7280" text-anchor="end">2021 – Present</text>
        <text x="12" y="66" class="regular" font-size="9.8" fill="#374151">• Lead an organization of 90+ engineers, product managers, and data scientists across 3 continents.</text>
        <text x="12" y="82" class="regular" font-size="9.8" fill="#374151">• Transformed legacy core architecture into unified AI cloud platform processing $80M in daily financial volume.</text>
        <text x="12" y="98" class="regular" font-size="9.8" fill="#374151">• Managed $18M annual technology budget, optimizing vendor contracts to save $1.2M annually.</text>

        <text x="0" y="132" class="bold font-serif" font-size="12" fill="#111827">Director of Software Systems — CloudVector Technologies</text>
        <text x="680" y="132" class="medium" font-size="10" fill="#6B7280" text-anchor="end">2018 – 2021</text>
        <text x="12" y="152" class="regular" font-size="9.8" fill="#374151">• Scaled engineering headcount from 18 to 65 personnel while cutting involuntary engineering attrition to 6%.</text>
        <text x="12" y="168" class="regular" font-size="9.8" fill="#374151">• Oversaw platform migration to multi-region cloud, guaranteeing 99.995% SLA for Fortune 500 clientele.</text>
      </g>

      <!-- Board Appointments & Advisory -->
      <g transform="translate(0, 375)">
        <text x="0" y="16" class="bold" font-size="11.5" fill="#111827" letter-spacing="1">BOARD APPOINTMENTS &amp; ADVISORY</text>
        <line x1="0" y1="24" x2="680" y2="24" stroke="#E5E7EB" stroke-width="1.5" />
        <text x="0" y="46" class="bold" font-size="10.5" fill="#111827">Independent Technology Advisory Director — ScaleBridge Capital</text>
        <text x="680" y="46" class="medium" font-size="9.5" fill="#6B7280" text-anchor="end">2022 – Present</text>
        <text x="12" y="64" class="regular" font-size="9.5" fill="#374151">• Advise venture portfolio leadership on enterprise AI governance, technical due diligence, and IPO readiness.</text>
      </g>

      <!-- Academic Credentials -->
      <g transform="translate(0, 465)">
        <text x="0" y="16" class="bold" font-size="11.5" fill="#111827" letter-spacing="1">ACADEMIC CREDENTIALS</text>
        <line x1="0" y1="24" x2="680" y2="24" stroke="#E5E7EB" stroke-width="1.5" />
        <text x="0" y="46" class="bold" font-size="10.5" fill="#111827">Executive MBA in Technology Leadership — Indian Institute of Management (IIM)</text>
        <text x="680" y="46" class="medium" font-size="9.5" fill="#6B7280" text-anchor="end">2019 – 2021</text>
        <text x="0" y="68" class="bold" font-size="10.5" fill="#111827">B.Tech in Computer Science — National Institute of Technology (NIT)</text>
        <text x="680" y="68" class="medium" font-size="9.5" fill="#6B7280" text-anchor="end">2012 – 2016</text>
      </g>
    </g>
  `);
}

// 1.8 Prestige Board (prestige-board)
function renderPrestigeBoard() {
  return baseSvg(`
    <g transform="translate(60, 45)" class="font-sans">
      <g transform="translate(340, 20)">
        <text x="0" y="0" class="bold font-serif" font-size="25" fill="#0F172A" text-anchor="middle" letter-spacing="1">ALEX MORGAN, PH.D.</text>
        <text x="0" y="20" class="semibold" font-size="11" fill="#475569" text-anchor="middle" letter-spacing="2">GOVERNANCE &amp; TECHNOLOGY FELLOW</text>
        <text x="0" y="38" class="regular font-serif" font-size="10" fill="#64748B" text-anchor="middle">alex.morgan@hirevix.demo • Bengaluru, India • linkedin.com/in/alexmorgan</text>
      </g>
      <line x1="100" y1="75" x2="580" y2="75" stroke="#0F172A" stroke-width="1.5" />

      <g transform="translate(0, 100)">
        <text x="0" y="16" class="bold font-serif" font-size="12" fill="#0F172A" letter-spacing="1">EXECUTIVE BIOGRAPHY</text>
        <line x1="0" y1="24" x2="680" y2="24" stroke="#CBD5E1" stroke-width="1" />
        <text x="0" y="44" class="regular font-serif" font-size="10.5" fill="#1E293B">Distinguished engineering leader and corporate director with 10+ years advising enterprise boards on generative AI,</text>
        <text x="0" y="60" class="regular font-serif" font-size="10.5" fill="#1E293B">computational governance, and risk mitigation. Author of 14 peer-reviewed publications and 3 granted cloud patents.</text>
      </g>

      <g transform="translate(0, 185)">
        <text x="0" y="16" class="bold font-serif" font-size="12" fill="#0F172A" letter-spacing="1">BOARD APPOINTMENTS &amp; EXECUTIVE ROLES</text>
        <line x1="0" y1="24" x2="680" y2="24" stroke="#CBD5E1" stroke-width="1" />

        <text x="0" y="46" class="bold font-serif" font-size="11.5" fill="#0F172A">Non-Executive Board Director — NovaScale Systems Inc.</text>
        <text x="680" y="46" class="medium font-serif" font-size="10" fill="#64748B" text-anchor="end">2021 – Present</text>
        <text x="12" y="64" class="regular font-serif" font-size="10" fill="#334155">• Member of Audit and Risk Committee; govern technical infrastructure risk and SOC2/HIPAA compliance.</text>
        <text x="12" y="80" class="regular font-serif" font-size="10" fill="#334155">• Advise CEO on acquisitions, patent monetization, and international product localization.</text>

        <text x="0" y="114" class="bold font-serif" font-size="11.5" fill="#0F172A">Chief Technology Officer &amp; VP Engineering — FinMetric Corp</text>
        <text x="680" y="114" class="medium font-serif" font-size="10" fill="#64748B" text-anchor="end">2017 – 2021</text>
        <text x="12" y="132" class="regular font-serif" font-size="10" fill="#334155">• Led 120-person technology division, engineering automated underwriting algorithms for Tier 1 global banks.</text>
      </g>

      <g transform="translate(0, 350)">
        <text x="0" y="16" class="bold font-serif" font-size="12" fill="#0F172A" letter-spacing="1">EDUCATION &amp; DOCTORAL DISSERTATION</text>
        <line x1="0" y1="24" x2="680" y2="24" stroke="#CBD5E1" stroke-width="1" />
        <text x="0" y="46" class="bold font-serif" font-size="11" fill="#0F172A">Ph.D. in Computer Science — Indian Institute of Technology (IIT)</text>
        <text x="680" y="46" class="medium font-serif" font-size="10" fill="#64748B" text-anchor="end">2013 – 2017</text>
        <text x="12" y="64" class="regular font-serif" font-size="9.5" fill="#475569">Dissertation: "Deterministic Optimization Models for Distributed High-Concurrency Ledger Networks"</text>
      </g>

      <g transform="translate(0, 440)">
        <text x="0" y="16" class="bold font-serif" font-size="12" fill="#0F172A" letter-spacing="1">SELECT PATENTS &amp; HONORS</text>
        <line x1="0" y1="24" x2="680" y2="24" stroke="#CBD5E1" stroke-width="1" />
        <text x="0" y="46" class="regular font-serif" font-size="9.8" fill="#1E293B">• US Patent #10,849,204: "Distributed semantic caching and verification mechanisms for neural networks"</text>
        <text x="0" y="64" class="regular font-serif" font-size="9.8" fill="#1E293B">• Fellow of the Institution of Engineers (FIE); Senior Member IEEE</text>
      </g>
    </g>
  `);
}

// 1.9 Developer TechStack (tech-stack)
function renderTechStack() {
  return baseSvg(`
    <!-- Code Editor Dark Top Strip -->
    <rect width="${WIDTH}" height="50" fill="#0F172A" />
    <circle cx="30" cy="25" r="5" fill="#EF4444" />
    <circle cx="46" cy="25" r="5" fill="#F59E0B" />
    <circle cx="62" cy="25" r="5" fill="#10B981" />
    <text x="90" y="30" class="font-mono medium" font-size="12" fill="#94A3B8">alex-morgan.tsx • Staff Systems Architect</text>

    <g transform="translate(50, 75)" class="font-sans">
      <text x="0" y="26" class="extrabold font-mono" font-size="24" fill="#0F172A">ALEX MORGAN</text>
      <text x="0" y="46" class="semibold font-mono" font-size="12" fill="#0284C7">&gt; Full-Stack Systems &amp; Distributed AI Architect</text>
      <text x="0" y="64" class="regular font-mono" font-size="10" fill="#64748B">alex@hirevix.demo • +91 98765 43210 • github.com/alexmorgan • Bengaluru, India</text>
      <line x1="0" y1="76" x2="700" y2="76" stroke="#0284C7" stroke-width="1.5" />

      <!-- Categorized Tech Matrix -->
      <g transform="translate(0, 95)">
        <text x="0" y="16" class="bold font-mono" font-size="11" fill="#0F172A">// 01. TECHNICAL STACK MATRIX</text>
        <line x1="0" y1="24" x2="700" y2="24" stroke="#E2E8F0" stroke-width="1" />
        <g transform="translate(0, 36)">
          ${[
            ['Languages', 'Python, TypeScript, Go, C++, Rust, SQL, Bash'],
            ['AI & ML', 'PyTorch, vLLM, TensorRT, LangChain, Hugging Face, Qdrant'],
            ['Cloud & Ops', 'AWS (ECS, EKS, Lambda), Docker, K8s, Terraform, Prometheus'],
            ['Databases', 'PostgreSQL, Redis, Apache Kafka, Elasticsearch, DynamoDB']
          ].map(([cat, items], i) => `
            <rect x="0" y="${i * 28}" width="140" height="22" rx="3" fill="#0F172A" />
            <text x="70" y="${i * 28 + 15}" class="bold font-mono" font-size="9" fill="#38BDF8" text-anchor="middle">${cat}</text>
            <text x="155" y="${i * 28 + 15}" class="medium font-mono" font-size="9.5" fill="#334155">${items}</text>
          `).join('')}
        </g>
      </g>

      <!-- Engineering Experience -->
      <g transform="translate(0, 235)">
        <text x="0" y="16" class="bold font-mono" font-size="11" fill="#0F172A">// 02. PRODUCTION ENGINEERING EXPERIENCE</text>
        <line x1="0" y1="24" x2="700" y2="24" stroke="#E2E8F0" stroke-width="1" />

        <text x="0" y="46" class="bold font-mono" font-size="11.5" fill="#0F172A">Staff Systems Engineer @ NeuralScale AI</text>
        <text x="700" y="46" class="medium font-mono" font-size="10" fill="#64748B" text-anchor="end">2022 – Present</text>
        <text x="12" y="66" class="regular font-mono" font-size="9.5" fill="#334155">• Engineered distributed RAG inference pipeline handling 14M daily queries with sub-80ms p95 latency.</text>
        <text x="12" y="82" class="regular font-mono" font-size="9.5" fill="#334155">• Tuned custom CUDA quantization kernels, reducing GPU memory footprints by 38%.</text>
        <text x="12" y="98" class="regular font-mono" font-size="9.5" fill="#334155">• Scaled high-concurrency microservices across Kubernetes clusters saving $140k/yr in AWS spend.</text>

        <text x="0" y="132" class="bold font-mono" font-size="11.5" fill="#0F172A">Senior ML Engineer @ CloudVector Analytics</text>
        <text x="700" y="132" class="medium font-mono" font-size="10" fill="#64748B" text-anchor="end">2020 – 2022</text>
        <text x="12" y="152" class="regular font-mono" font-size="9.5" fill="#334155">• Built real-time streaming pipeline processing 3TB logs daily on Apache Kafka.</text>
        <text x="12" y="168" class="regular font-mono" font-size="9.5" fill="#334155">• Deployed semantic cache proxy reducing API inference fees by 36%.</text>
      </g>

      <!-- Projects -->
      <g transform="translate(0, 440)">
        <text x="0" y="16" class="bold font-mono" font-size="11" fill="#0F172A">// 03. OPEN SOURCE &amp; REPOSITORIES</text>
        <line x1="0" y1="24" x2="700" y2="24" stroke="#E2E8F0" stroke-width="1" />
        <text x="0" y="46" class="bold font-mono" font-size="10.5" fill="#0F172A">github.com/alexmorgan/hirevix-engine ★ 1,840</text>
        <text x="12" y="64" class="regular font-mono" font-size="9.5" fill="#334155">• High-throughput deterministic resume and career document telemetry parsing engine.</text>
      </g>

      <!-- Education -->
      <g transform="translate(0, 530)">
        <text x="0" y="16" class="bold font-mono" font-size="11" fill="#0F172A">// 04. EDUCATION &amp; CERTS</text>
        <line x1="0" y1="24" x2="700" y2="24" stroke="#E2E8F0" stroke-width="1" />
        <text x="0" y="46" class="medium font-mono" font-size="9.5" fill="#334155">B.Tech in Computer Science — National Institute of Technology (2014 – 2018)</text>
        <text x="0" y="64" class="medium font-mono" font-size="9.5" fill="#334155">AWS Certified Solutions Architect Professional • Certified Kubernetes Administrator (CKA)</text>
      </g>
    </g>
  `);
}

// 1.10 Neuron AI Specialist (ai-specialist)
function renderAiSpecialist() {
  return baseSvg(`
    <rect width="${WIDTH}" height="8" fill="#7C3AED" />
    <g transform="translate(50, 45)" class="font-sans">
      <text x="0" y="28" class="extrabold font-display" font-size="26" fill="#0F172A">Alex Morgan</text>
      <text x="0" y="48" class="semibold" font-size="12.5" fill="#7C3AED">Senior AI Research Engineer • LLM Orchestration &amp; Inference</text>
      <text x="0" y="66" class="regular font-mono" font-size="10" fill="#64748B">alex@hirevix.demo • Bengaluru, India • github.com/alexmorgan • hf.co/alexmorgan</text>
      <line x1="0" y1="78" x2="700" y2="78" stroke="#7C3AED" stroke-width="1.5" />

      <!-- Neural Benchmark Callout Box -->
      <g transform="translate(0, 95)">
        <rect width="700" height="46" rx="6" fill="#F5F3FF" stroke="#DDD6FE" />
        <text x="20" y="28" class="bold font-mono" font-size="10" fill="#7C3AED">MMLU / BENCHMARK RECORD:</text>
        <text x="180" y="28" class="medium font-mono" font-size="10" fill="#1E1B4B">88.4% Reasoning Accuracy • 42% Latency Gain via AWQ • 14M Daily Queries Served</text>
      </g>

      <g transform="translate(0, 160)">
        <text x="0" y="16" class="bold" font-size="11.5" fill="#0F172A" letter-spacing="1">RESEARCH &amp; PRODUCTION AI EXPERIENCE</text>
        <line x1="0" y1="24" x2="700" y2="24" stroke="#E2E8F0" stroke-width="1" />

        <text x="0" y="46" class="bold" font-size="11.5" fill="#0F172A">Lead AI Inference Engineer — NeuralScale Technologies</text>
        <text x="700" y="46" class="medium font-mono" font-size="10" fill="#64748B" text-anchor="end">2022 – Present</text>
        <text x="12" y="66" class="regular" font-size="9.8" fill="#334155">• Designed multi-node inference server on vLLM and TensorRT-LLM, cutting p95 response times to 72ms.</text>
        <text x="12" y="82" class="regular" font-size="9.8" fill="#334155">• Fine-tuned open-source 7B/70B parameter models using LoRA and DPO for specialized document parsing tasks.</text>
        <text x="12" y="98" class="regular" font-size="9.8" fill="#334155">• Developed speculative decoding architecture decreasing GPU cluster electricity spend by 30%.</text>

        <text x="0" y="132" class="bold" font-size="11.5" fill="#0F172A">Senior Machine Learning Scientist — CloudVector AI</text>
        <text x="700" y="132" class="medium font-mono" font-size="10" fill="#64748B" text-anchor="end">2020 – 2022</text>
        <text x="12" y="152" class="regular" font-size="9.8" fill="#334155">• Trained embedding models on contrastive loss datasets achieving top-5 rank on the MTEB leaderboard.</text>
        <text x="12" y="168" class="regular" font-size="9.8" fill="#334155">• Built vector search pipeline handling 60M embeddings with Qdrant and Milvus clusters.</text>
      </g>

      <g transform="translate(0, 365)">
        <text x="0" y="16" class="bold" font-size="11.5" fill="#0F172A" letter-spacing="1">MACHINE LEARNING STACK</text>
        <line x1="0" y1="24" x2="700" y2="24" stroke="#E2E8F0" stroke-width="1" />
        <g transform="translate(0, 36)">
          ${[
            'PyTorch 2.x', 'vLLM / TensorRT', 'Hugging Face Transformers',
            'CUDA / Triton Kernels', 'Ray Distributed Train', 'Qdrant / VectorDB',
            'LangChain / LlamaIndex', 'Weights & Biases', 'Docker / Kubernetes'
          ].map((s, i) => {
            const x = (i % 3) * 235;
            const y = Math.floor(i / 3) * 28;
            return `<rect x="${x}" y="${y}" width="225" height="22" rx="4" fill="#FAF5FF" stroke="#E9D5FF" />
                    <text x="${x + 10}" y="${y + 15}" class="medium font-mono" font-size="9" fill="#6B21A8">✦ ${s}</text>`;
          }).join('')}
        </g>
      </g>

      <g transform="translate(0, 480)">
        <text x="0" y="16" class="bold" font-size="11.5" fill="#0F172A" letter-spacing="1">ACADEMICS &amp; PUBLICATIONS</text>
        <line x1="0" y1="24" x2="700" y2="24" stroke="#E2E8F0" stroke-width="1" />
        <text x="0" y="46" class="bold" font-size="10.5" fill="#0F172A">B.Tech Computer Science — National Institute of Technology (NIT)</text>
        <text x="700" y="46" class="medium font-mono" font-size="9.5" fill="#64748B" text-anchor="end">2014 – 2018</text>
        <text x="0" y="66" class="regular" font-size="9.5" fill="#334155">• Co-Author: "Optimizing KV-Cache Compression for Edge LLM Inference" (NeurIPS Workshop 2023)</text>
      </g>
    </g>
  `);
}

// 1.11 Creative Portfolio (creative-portfolio)
function renderCreativePortfolio() {
  return baseSvg(`
    <rect width="${WIDTH}" height="6" fill="#4F46E5" />
    <g transform="translate(50, 45)" class="font-sans">
      <text x="0" y="28" class="extrabold font-display" font-size="26" fill="#111827">Alex Morgan</text>
      <text x="0" y="48" class="semibold" font-size="12" fill="#4F46E5">Principal Product Designer &amp; UI Engineer</text>
      <text x="0" y="66" class="regular" font-size="10" fill="#6B7280">alex@hirevix.demo • portfolio.alexmorgan.dev • Figma Community Creator • Bengaluru</text>
      <line x1="0" y1="78" x2="700" y2="78" stroke="#E0E7FF" stroke-width="1.5" />

      <!-- Design System Highlights Box -->
      <g transform="translate(0, 95)">
        <text x="0" y="16" class="bold font-display" font-size="11.5" fill="#111827" letter-spacing="1">FEATURED CASE STUDIES &amp; DESIGN SYSTEMS</text>
        <line x1="0" y1="24" x2="700" y2="24" stroke="#E5E7EB" stroke-width="1" />
        <g transform="translate(0, 36)">
          <rect x="0" y="0" width="340" height="90" rx="6" fill="#EEF2FF" stroke="#C7D2FE" />
          <text x="16" y="24" class="bold" font-size="11" fill="#3730A3">Hirevix Career Operating System</text>
          <text x="16" y="42" class="regular" font-size="9.5" fill="#312E81">Architected 40+ accessible UI components in Tailwind and React.</text>
          <text x="16" y="58" class="regular" font-size="9.5" fill="#312E81">Reduced task completion time by 48% across 120,000 active users.</text>
          <text x="16" y="76" class="semibold font-mono" font-size="9" fill="#4338CA">FIGMA + REACT + NEXT.JS</text>

          <rect x="360" y="0" width="340" height="90" rx="6" fill="#FDF2F8" stroke="#FBCFE8" />
          <text x="376" y="24" class="bold" font-size="11" fill="#831843">FinFlow Enterprise Dashboard</text>
          <text x="376" y="42" class="regular" font-size="9.5" fill="#701A75">Real-time data visualization system handling $40M daily volume.</text>
          <text x="376" y="58" class="regular" font-size="9.5" fill="#701A75">Standardized design tokens, WCAG 2.1 AA accessibility compliance.</text>
          <text x="376" y="76" class="semibold font-mono" font-size="9" fill="#9D174D">TOKENS + D3.JS + TAILWIND</text>
        </g>
      </g>

      <!-- Experience -->
      <g transform="translate(0, 245)">
        <text x="0" y="16" class="bold font-display" font-size="11.5" fill="#111827" letter-spacing="1">EXPERIENCE IN DESIGN &amp; CODE</text>
        <line x1="0" y1="24" x2="700" y2="24" stroke="#E5E7EB" stroke-width="1" />

        <text x="0" y="46" class="bold font-display" font-size="11.5" fill="#111827">Staff Product Designer &amp; Design Technologist — NeuralScale</text>
        <text x="700" y="46" class="medium" font-size="10" fill="#6B7280" text-anchor="end">2021 – Present</text>
        <text x="12" y="66" class="regular" font-size="9.8" fill="#374151">• Built company design system from zero to 1,200 tokens across web, iOS, and Android applications.</text>
        <text x="12" y="82" class="regular" font-size="9.8" fill="#374151">• Partnered with engineering leads to implement micro-animations and zero-layout-shift UI transitions.</text>

        <text x="0" y="116" class="bold font-display" font-size="11.5" fill="#111827">Senior UX Engineer — CloudVector Analytics</text>
        <text x="700" y="116" class="medium" font-size="10" fill="#6B7280" text-anchor="end">2018 – 2021</text>
        <text x="12" y="136" class="regular" font-size="9.8" fill="#374151">• Designed complex tabular filtering interfaces adopted by 14,000 analytics operators daily.</text>
      </g>

      <!-- Toolkit -->
      <g transform="translate(0, 420)">
        <text x="0" y="16" class="bold font-display" font-size="11.5" fill="#111827" letter-spacing="1">DESIGN &amp; DEVELOPMENT TOOLKIT</text>
        <line x1="0" y1="24" x2="700" y2="24" stroke="#E5E7EB" stroke-width="1" />
        <g transform="translate(0, 36)">
          ${['Figma & Variables', 'React & Next.js', 'Tailwind & CSS Tokens', 'Framer Motion', 'TypeScript', 'WCAG Accessibility'].map((s, i) => {
            const x = (i % 3) * 235;
            const y = Math.floor(i / 3) * 28;
            return `<rect x="${x}" y="${y}" width="225" height="22" rx="4" fill="#F8FAFC" stroke="#E2E8F0" />
                    <text x="${x + 10}" y="${y + 15}" class="medium" font-size="9" fill="#1E293B">✦ ${s}</text>`;
          }).join('')}
        </g>
      </g>

      <!-- Education -->
      <g transform="translate(0, 515)">
        <text x="0" y="16" class="bold font-display" font-size="11.5" fill="#111827" letter-spacing="1">EDUCATION &amp; AWARDS</text>
        <line x1="0" y1="24" x2="700" y2="24" stroke="#E5E7EB" stroke-width="1" />
        <text x="0" y="46" class="bold" font-size="10.5" fill="#111827">Bachelor of Design &amp; Technology — National Institute of Design (NID)</text>
        <text x="700" y="46" class="medium" font-size="9.5" fill="#6B7280" text-anchor="end">2014 – 2018</text>
        <text x="0" y="66" class="regular" font-size="9.5" fill="#374151">• Best Product Design Award (TechDesign Expo 2022) • 2x Awwwards Honorable Mention</text>
      </g>
    </g>
  `);
}

// 1.12 Startup Vanguard (startup-vanguard)
function renderStartupVanguard() {
  return baseSvg(`
    <rect width="${WIDTH}" height="8" fill="#10B981" />
    <g transform="translate(50, 45)" class="font-sans">
      <text x="0" y="28" class="extrabold font-display" font-size="26" fill="#0F172A">Alex Morgan</text>
      <text x="0" y="48" class="semibold" font-size="12" fill="#059669">Founding Engineer &amp; Full-Stack Builder (0 to 1)</text>
      <text x="0" y="66" class="regular" font-size="10" fill="#64748B">alex@hirevix.demo • +91 98765 43210 • Bengaluru • YC W22 Alum</text>
      <line x1="0" y1="78" x2="700" y2="78" stroke="#10B981" stroke-width="2" />

      <!-- Startup Impact Box -->
      <g transform="translate(0, 95)">
        <rect width="700" height="44" rx="6" fill="#ECFDF5" stroke="#A7F3D0" />
        <text x="20" y="27" class="bold font-mono" font-size="10" fill="#047857">FOUNDER / EARLY-STAGE HIGHLIGHTS:</text>
        <text x="230" y="27" class="medium font-mono" font-size="10" fill="#064E3B">Scaled from 0 to 140k MAU • $1.8M Seed Raised • Shipped MVP in 6 Weeks</text>
      </g>

      <!-- Startup Experience -->
      <g transform="translate(0, 160)">
        <text x="0" y="16" class="bold font-display" font-size="11.5" fill="#0F172A" letter-spacing="1">FOUNDING &amp; STARTUP EXPERIENCE</text>
        <line x1="0" y1="24" x2="700" y2="24" stroke="#E2E8F0" stroke-width="1" />

        <text x="0" y="46" class="bold font-display" font-size="11.5" fill="#0F172A">Founding Engineer (Employee #2) — VelocityFlow AI (YC W22)</text>
        <text x="700" y="46" class="medium font-mono" font-size="10" fill="#64748B" text-anchor="end">2022 – Present</text>
        <text x="12" y="66" class="regular" font-size="9.8" fill="#334155">• Built full-stack product architecture from scratch using Next.js, Python FastAPI, PostgreSQL, and AWS.</text>
        <text x="12" y="82" class="regular" font-size="9.8" fill="#334155">• Scaled platform to 140,000 monthly active users and $70k monthly recurring revenue within 14 months.</text>
        <text x="12" y="98" class="regular" font-size="9.8" fill="#334155">• Managed all DevOps, Stripe billing integrations, customer onboarding telemetry, and security.</text>

        <text x="0" y="132" class="bold font-display" font-size="11.5" fill="#0F172A">Senior Full-Stack Engineer — HyperScale Logistics (Series A)</text>
        <text x="700" y="132" class="medium font-mono" font-size="10" fill="#64748B" text-anchor="end">2020 – 2022</text>
        <text x="12" y="152" class="regular" font-size="9.8" fill="#334155">• Replaced brittle manual dispatch spreadsheets with real-time automated routing algorithms.</text>
        <text x="12" y="168" class="regular" font-size="9.8" fill="#334155">• Decreased fleet driver transit idle time by 28% across 4 metropolitan operating hubs.</text>
      </g>

      <g transform="translate(0, 365)">
        <text x="0" y="16" class="bold font-display" font-size="11.5" fill="#0F172A" letter-spacing="1">FULL-STACK VELOCITY STACK</text>
        <line x1="0" y1="24" x2="700" y2="24" stroke="#E2E8F0" stroke-width="1" />
        <g transform="translate(0, 36)">
          ${['Next.js & React', 'FastAPI & Python', 'PostgreSQL & Prisma', 'Stripe Billing & Webhooks', 'AWS & Vercel', 'Tailwind & shadcn'].map((s, i) => {
            const x = (i % 3) * 235;
            const y = Math.floor(i / 3) * 28;
            return `<rect x="${x}" y="${y}" width="225" height="22" rx="4" fill="#F0FDF4" stroke="#BBF7D0" />
                    <text x="${x + 10}" y="${y + 15}" class="semibold" font-size="9" fill="#15803D">🚀 ${s}</text>`;
          }).join('')}
        </g>
      </g>

      <g transform="translate(0, 465)">
        <text x="0" y="16" class="bold font-display" font-size="11.5" fill="#0F172A" letter-spacing="1">EDUCATION</text>
        <line x1="0" y1="24" x2="700" y2="24" stroke="#E2E8F0" stroke-width="1" />
        <text x="0" y="46" class="bold" font-size="10.5" fill="#0F172A">B.Tech Computer Science — National Institute of Technology</text>
        <text x="700" y="46" class="medium font-mono" font-size="9.5" fill="#64748B" text-anchor="end">2016 – 2020</text>
      </g>
    </g>
  `);
}

// ─────────────────────────────────────────────────────────────────
// 2. COVER LETTER TEMPLATES (8 TEMPLATES - FULL HEIGHT Y: 60 - 1020)
// ─────────────────────────────────────────────────────────────────

function renderCoverLetterTemplate(id, brandColor, style, title) {
  return baseSvg(`
    ${style === 'stripe' ? `<rect width="${WIDTH}" height="8" fill="${brandColor}" />` : ''}
    <g transform="translate(70, 50)" class="font-sans">
      <!-- Sender Header -->
      <text x="0" y="26" class="bold" font-size="22" fill="#111827">ALEX MORGAN</text>
      <text x="0" y="46" class="medium" font-size="11" fill="${brandColor}">Senior Systems &amp; AI Architect</text>
      <text x="0" y="64" class="regular" font-size="10" fill="#6B7280">Bengaluru, India • alex.morgan@hirevix.demo • +91 98765 43210 • linkedin.com/in/alexmorgan</text>
      <line x1="0" y1="78" x2="660" y2="78" stroke="${brandColor}" stroke-width="${style === 'stripe' ? '2' : '1'}" />

      <!-- Date & Recipient Block -->
      <g transform="translate(0, 105)">
        <text x="0" y="16" class="regular" font-size="10" fill="#6B7280">September 6, 2026</text>
        <text x="0" y="40" class="bold" font-size="11" fill="#111827">Hiring Committee &amp; Engineering Leadership</text>
        <text x="0" y="56" class="medium" font-size="10" fill="#4B5563">Anthropic / Frontier AI Research</text>
        <text x="0" y="72" class="regular" font-size="10" fill="#6B7280">San Francisco, CA / Remote Global</text>
      </g>

      <!-- Salutation -->
      <g transform="translate(0, 210)">
        <text x="0" y="16" class="bold" font-size="11.5" fill="#111827">Dear Hiring Manager,</text>

        <!-- Paragraph 1: Hook -->
        <text x="0" y="44" class="regular" font-size="10.5" fill="#374151">I am writing to express my enthusiastic candidacy for the Staff Systems Architect position. With over 5 years of experience</text>
        <text x="0" y="62" class="regular" font-size="10.5" fill="#374151">engineering mission-critical distributed infrastructures, low-latency inference pipelines, and scalable cloud microservices, I have</text>
        <text x="0" y="80" class="regular" font-size="10.5" fill="#374151">followed your team's breakthroughs in AI safety and reliability with deep technical admiration.</text>

        <!-- Paragraph 2: Qualifications & Metrics -->
        <text x="0" y="116" class="regular" font-size="10.5" fill="#374151">Throughout my tenure at NeuralScale Technologies, I spearheaded the core real-time inference architecture processing 14M daily</text>
        <text x="0" y="134" class="regular" font-size="10.5" fill="#374151">queries while reducing p99 response times by 44%. Key accomplishments relevant to your engineering mission include:</text>

        <g transform="translate(16, 160)">
          <circle cx="0" cy="0" r="2.5" fill="${brandColor}" />
          <text x="12" y="4" class="regular" font-size="10" fill="#1F2937"><tspan class="bold">Distributed Compute Optimization:</tspan> Orchestrated multi-node GPU clusters, saving $140,000 annually via continuous batching.</text>
          
          <circle cx="0" cy="22" r="2.5" fill="${brandColor}" />
          <text x="12" y="26" class="regular" font-size="10" fill="#1F2937"><tspan class="bold">Reliability &amp; Observability:</tspan> Standardized CI/CD telemetry harnesses validating prompt regression across 400+ test scenarios.</text>

          <circle cx="0" cy="44" r="2.5" fill="${brandColor}" />
          <text x="12" y="48" class="regular" font-size="10" fill="#1F2937"><tspan class="bold">Technical Leadership:</tspan> Mentored 6 software engineers and championed zero-defect code review guidelines.</text>
        </g>

        <!-- Paragraph 3: Cultural Alignment -->
        <text x="0" y="240" class="regular" font-size="10.5" fill="#374151">Your team's focus on engineering craftsmanship, reproducible benchmarks, and empathetic user safety aligns precisely with</text>
        <text x="0" y="258" class="regular" font-size="10.5" fill="#374151">how I approach software systems. I bring a disciplined work ethic, rapid learning velocity, and a passion for scalable architectures.</text>

        <!-- Paragraph 4: Close -->
        <text x="0" y="294" class="regular" font-size="10.5" fill="#374151">I would welcome the opportunity to speak with you regarding how my technical qualifications and system design experience</text>
        <text x="0" y="312" class="regular" font-size="10.5" fill="#374151">can accelerate your engineering milestones. Thank you for your time, consideration, and leadership.</text>

        <!-- Sign-off & Digital Signature -->
        <text x="0" y="360" class="regular" font-size="10.5" fill="#374151">Sincerely,</text>
        <text x="0" y="392" class="bold font-serif" font-size="18" fill="${brandColor}">Alex Morgan</text>
        <text x="0" y="412" class="medium" font-size="10" fill="#6B7280">Staff Systems Architect | alex.morgan@hirevix.demo</text>
      </g>
    </g>
  `);
}

// ─────────────────────────────────────────────────────────────────
// 3. JOB APPLICATION TEMPLATES (11 TEMPLATES - FULL HEIGHT Y: 60 - 1000)
// ─────────────────────────────────────────────────────────────────

function renderJobAppTemplate(id, title, subcategory, tone) {
  return baseSvg(`
    <!-- Job Application Header Strip -->
    <rect width="${WIDTH}" height="55" fill="#1E293B" />
    <g transform="translate(60, 35)" class="font-sans">
      <text x="0" y="0" class="bold font-mono" font-size="13" fill="#38BDF8">JOB APPLICATION MEMO // ${subcategory.toUpperCase()}</text>
      <text x="680" y="0" class="medium font-mono" font-size="10" fill="#94A3B8" text-anchor="end">TONE: ${tone.toUpperCase()}</text>
    </g>

    <g transform="translate(60, 85)" class="font-sans">
      <rect width="680" height="52" rx="6" fill="#F8FAFC" stroke="#E2E8F0" />
      <text x="20" y="22" class="bold font-mono" font-size="10" fill="#64748B">SUBJECT LINE:</text>
      <text x="120" y="22" class="bold" font-size="11" fill="#0F172A">Application for Senior Systems Engineer — Alex Morgan (5+ Yrs Exp, B.Tech NIT)</text>
      <text x="20" y="40" class="regular font-mono" font-size="9.5" fill="#64748B">Applicant: Alex Morgan • alex@hirevix.demo • +91 98765 43210 • Portfolio Attached</text>

      <!-- Communication Body -->
      <g transform="translate(0, 80)">
        <text x="0" y="16" class="bold" font-size="11.5" fill="#0F172A">Dear Hiring Lead &amp; Talent Acquisition Squad,</text>

        <text x="0" y="44" class="regular" font-size="10.5" fill="#334155">I am formally submitting my application for the engineering role at your organization. Having closely followed your squad's</text>
        <text x="0" y="62" class="regular" font-size="10.5" fill="#334155">recent product launches and technological innovations, I am eager to bring my background in high-throughput cloud microservices</text>
        <text x="0" y="80" class="regular" font-size="10.5" fill="#334155">and distributed machine learning pipelines to your team.</text>

        <!-- Structured Qualifications Checklist Box -->
        <g transform="translate(0, 105)">
          <rect width="680" height="120" rx="6" fill="#F1F5F9" stroke="#CBD5E1" />
          <text x="20" y="24" class="bold font-mono" font-size="10" fill="#0F172A">RELEVANT QUALIFICATIONS AT A GLANCE:</text>

          <text x="20" y="48" class="regular" font-size="10" fill="#1E293B">✓ <tspan class="bold">5+ Years Production Experience:</tspan> Scaled real-time microservices from 500k to 14M daily queries on AWS &amp; Docker.</text>
          <text x="20" y="70" class="regular" font-size="10" fill="#1E293B">✓ <tspan class="bold">Latency &amp; Cost Reduction:</tspan> Reduced p99 response times by 44% and slashed cloud compute expenses by $140,000/yr.</text>
          <text x="20" y="92" class="regular" font-size="10" fill="#1E293B">✓ <tspan class="bold">Open Source Stewardship:</tspan> Creator of Hirevix Engine (1,800+ GitHub stars), used by 4,000+ developers globally.</text>
          <text x="20" y="112" class="regular" font-size="10" fill="#1E293B">✓ <tspan class="bold">Strong Academic Foundation:</tspan> B.Tech in Computer Science from National Institute of Technology (NIT).</text>
        </g>

        <!-- Closing Remarks -->
        <text x="0" y="255" class="regular" font-size="10.5" fill="#334155">I have attached my verified ATS-compliant resume and public code repositories for your review. I would welcome the privilege</text>
        <text x="0" y="273" class="regular" font-size="10.5" fill="#334155">of discussing how my background aligns with your upcoming roadmaps during a technical screening.</text>

        <!-- Sign-off Block -->
        <g transform="translate(0, 315)">
          <text x="0" y="16" class="regular" font-size="10" fill="#475569">Warm regards,</text>
          <text x="0" y="42" class="bold" font-size="15" fill="#0F172A">Alex Morgan</text>
          <text x="0" y="60" class="medium" font-size="10" fill="#0284C7">Senior Systems Architect • alex@hirevix.demo</text>
          <text x="0" y="76" class="regular font-mono" font-size="9" fill="#94A3B8">Resume Ref #HVX-2026-APPL • Verified Profile</text>
        </g>
      </g>
    </g>
  `);
}

// ─────────────────────────────────────────────────────────────────
// 4. PERSONAL BRANDING TEMPLATES (6 TEMPLATES - FULL HEIGHT Y: 60 - 980)
// ─────────────────────────────────────────────────────────────────

function renderPersonalBrandingTemplate(id, title, role, quote) {
  return baseSvg(`
    <rect width="${WIDTH}" height="6" fill="#6E1423" />
    <g transform="translate(70, 50)" class="font-sans">
      <rect width="140" height="22" rx="4" fill="#FDF2F4" stroke="#FCE7F3" />
      <text x="70" y="15" class="semibold" font-size="9.5" fill="#6E1423" text-anchor="middle">PERSONAL BRAND DOSSIER</text>

      <text x="0" y="56" class="bold font-display" font-size="24" fill="#111827">${title}</text>
      <text x="0" y="76" class="medium" font-size="12" fill="#6E1423">${role}</text>
      <line x1="0" y1="90" x2="660" y2="90" stroke="#E5E7EB" stroke-width="1.5" />

      <!-- Quotable Mission Box -->
      <g transform="translate(0, 115)">
        <rect width="660" height="70" rx="8" fill="#F9FAFB" stroke="#E5E7EB" />
        <text x="24" y="28" class="bold font-serif" font-size="18" fill="#9CA3AF">“</text>
        <text x="40" y="38" class="medium font-serif" font-size="12" fill="#1F2937">${quote}</text>
      </g>

      <!-- Narrative Story -->
      <g transform="translate(0, 215)">
        <text x="0" y="16" class="bold font-display" font-size="12" fill="#111827" letter-spacing="1">THE JOURNEY &amp; PHILOSOPHY</text>
        <line x1="0" y1="24" x2="660" y2="24" stroke="#E5E7EB" stroke-width="1" />

        <text x="0" y="48" class="regular" font-size="10.5" fill="#374151">Over the past 5+ years, Alex Morgan has architected resilient digital platforms, engineered high-throughput inference microservices,</text>
        <text x="0" y="66" class="regular" font-size="10.5" fill="#374151">and scaled open-source developer tooling to thousands of active practitioners worldwide. With a foundational degree from the</text>
        <text x="0" y="84" class="regular" font-size="10.5" fill="#374151">National Institute of Technology, their approach bridges deep algorithmic rigor with relentless customer empathy.</text>

        <text x="0" y="118" class="regular" font-size="10.5" fill="#374151">As employee #2 at high-growth startups and later leading infrastructure squads at enterprise scale, Alex has pioneered</text>
        <text x="0" y="136" class="regular" font-size="10.5" fill="#374151">developer-centric telemetry standards, saving organizations over $1.4M in cloud operational overhead.</text>
      </g>

      <!-- Core Value Pillars Grid -->
      <g transform="translate(0, 395)">
        <text x="0" y="16" class="bold font-display" font-size="12" fill="#111827" letter-spacing="1">CORE VALUE PILLARS</text>
        <line x1="0" y1="24" x2="660" y2="24" stroke="#E5E7EB" stroke-width="1" />
        <g transform="translate(0, 36)">
          ${[
            ['Engineering Craftsmanship', 'Code should be clean, self-documenting, tested, and built to survive production chaos.'],
            ['Velocity with Purpose', 'Ship fast, measure empirically, gather feedback rapidly, and eliminate friction.'],
            ['Open Knowledge', 'Share learnings publicly, mentor rising engineers, and invest in open-source ecosystems.']
          ].map(([heading, desc], i) => `
            <g transform="translate(${i * 225}, 0)">
              <rect width="215" height="90" rx="6" fill="#FFFFFF" stroke="#E5E7EB" />
              <text x="14" y="24" class="bold" font-size="10.5" fill="#111827">${heading}</text>
              <text x="14" y="44" class="regular" font-size="9" fill="#6B7280">${desc.slice(0, 45)}</text>
              <text x="14" y="60" class="regular" font-size="9" fill="#6B7280">${desc.slice(45)}</text>
            </g>
          `).join('')}
        </g>
      </g>

      <!-- Contact Footer -->
      <g transform="translate(0, 560)">
        <line x1="0" y1="0" x2="660" y2="0" stroke="#E5E7EB" stroke-width="1" />
        <text x="0" y="24" class="medium" font-size="10" fill="#6B7280">Public Profiles: github.com/alexmorgan • linkedin.com/in/alexmorgan • alex.morgan@hirevix.demo</text>
      </g>
    </g>
  `);
}

// ─────────────────────────────────────────────────────────────────
// 5. PROFESSIONAL SUMMARY TEMPLATES (4 TEMPLATES - FULL HEIGHT Y: 60 - 980)
// ─────────────────────────────────────────────────────────────────

function renderProfessionalSummaryTemplate(id, title, targetRole) {
  return baseSvg(`
    <rect width="${WIDTH}" height="6" fill="#047857" />
    <g transform="translate(70, 50)" class="font-sans">
      <rect width="160" height="22" rx="4" fill="#ECFDF5" stroke="#A7F3D0" />
      <text x="80" y="15" class="semibold" font-size="9.5" fill="#047857" text-anchor="middle">EXECUTIVE CAREER SUMMARY</text>
      
      <text x="0" y="56" class="bold font-display" font-size="22" fill="#111827">${title}</text>
      <text x="0" y="76" class="medium" font-size="12" fill="#047857">Target Role Focus: ${targetRole}</text>
      <line x1="0" y1="90" x2="660" y2="90" stroke="#E5E7EB" stroke-width="1.5" />

      <!-- 6-Second Recruiter Synopsis -->
      <g transform="translate(0, 110)">
        <rect width="660" height="85" rx="8" fill="#F0FDF4" stroke="#BBF7D0" />
        <text x="20" y="26" class="bold font-mono" font-size="10" fill="#15803D">RECRUITER 6-SECOND SYNOPSIS:</text>
        <text x="20" y="48" class="regular" font-size="10.5" fill="#1F2937">Results-driven ${targetRole} with 5+ years architecting high-throughput data pipelines and production AI systems.</text>
        <text x="20" y="66" class="regular" font-size="10.5" fill="#1F2937">Demonstrated track record delivering 44% latency reductions and scaling microservices to 14M daily queries on AWS.</text>
      </g>

      <!-- Competency Matrix -->
      <g transform="translate(0, 225)">
        <text x="0" y="16" class="bold font-display" font-size="12" fill="#111827" letter-spacing="1">VERIFIED EXPERTISE PILLARS</text>
        <line x1="0" y1="24" x2="660" y2="24" stroke="#E5E7EB" stroke-width="1" />
        <g transform="translate(0, 36)">
          ${[
            'Distributed Cloud Architecture', 'Model Quantization & vLLM', 'High-Concurrency Microservices',
            'Streaming Kafka Pipelines', 'CI/CD Automated Eval Harness', 'Cross-Functional Squad Leadership',
            'Enterprise Security & SOC2', 'Cloud FinOps & Cost Reduction'
          ].map((c, i) => {
            const x = (i % 2) * 335;
            const y = Math.floor(i / 2) * 32;
            return `<rect x="${x}" y="${y}" width="320" height="26" rx="4" fill="#FFFFFF" stroke="#E2E8F0" />
                    <text x="${x + 14}" y="${y + 17}" class="semibold" font-size="10" fill="#334155">✓ ${c}</text>`;
          }).join('')}
        </g>
      </g>

      <!-- Career Milestones -->
      <g transform="translate(0, 420)">
        <text x="0" y="16" class="bold font-display" font-size="12" fill="#111827" letter-spacing="1">QUANTIFIED CAREER MILESTONES</text>
        <line x1="0" y1="24" x2="660" y2="24" stroke="#E5E7EB" stroke-width="1" />
        <text x="0" y="46" class="regular" font-size="10" fill="#374151">• Scaled core microservices from 500k to 14M daily requests maintaining 99.99% uptime.</text>
        <text x="0" y="66" class="regular" font-size="10" fill="#374151">• Reduced AWS cloud compute expenditures by $140,000 annually via continuous batching.</text>
        <text x="0" y="86" class="regular" font-size="10" fill="#374151">• Creator of open-source Hirevix Engine with 1,840+ GitHub stars adopted by 4,000+ developers.</text>
      </g>
    </g>
  `);
}

// ─────────────────────────────────────────────────────────────────
// EXECUTION: GENERATE ALL 41 PREVIEWS
// ─────────────────────────────────────────────────────────────────

console.log('Generating high-density full-page previews in', targetDir);

// 1. Resumes (12)
savePreview('classic-ats', renderClassicAts());
savePreview('minimal-ats', renderMinimalAts());
savePreview('corporate-ats', renderCorporateAts());
savePreview('modern-pro', renderModernPro());
savePreview('nova-grid', renderNovaGrid());
savePreview('momentum-accent', renderMomentumAccent());
savePreview('executive-gold', renderExecutiveGold());
savePreview('prestige-board', renderPrestigeBoard());
savePreview('tech-stack', renderTechStack());
savePreview('ai-specialist', renderAiSpecialist());
savePreview('creative-portfolio', renderCreativePortfolio());
savePreview('startup-vanguard', renderStartupVanguard());

// 2. Cover Letters (8)
savePreview('cl-modern-executive', renderCoverLetterTemplate('cl-modern-executive', '#6E1423', 'stripe', 'Modern Executive'));
savePreview('cl-corporate-formal', renderCoverLetterTemplate('cl-corporate-formal', '#1F2937', 'plain', 'Corporate Standard'));
savePreview('cl-tech-metrics', renderCoverLetterTemplate('cl-tech-metrics', '#0284C7', 'stripe', 'Tech Specialist'));
savePreview('cl-minimalist-ats', renderCoverLetterTemplate('cl-minimalist-ats', '#111827', 'plain', 'Minimalist ATS'));
savePreview('cl-startup-pitch', renderCoverLetterTemplate('cl-startup-pitch', '#059669', 'stripe', 'Startup Vanguard'));
savePreview('cl-harvard-classical', renderCoverLetterTemplate('cl-harvard-classical', '#15803D', 'plain', 'Harvard Classical'));
savePreview('cl-creative-portfolio', renderCoverLetterTemplate('cl-creative-portfolio', '#4F46E5', 'stripe', 'Creative Vanguard'));
savePreview('cl-executive-director', renderCoverLetterTemplate('cl-executive-director', '#7A1E3A', 'stripe', 'Executive Director'));

// 3. Job Applications (11 in registry + legacy aliases)
savePreview('app-standard-pro', renderJobAppTemplate('app-standard-pro', 'Standard Professional Application', 'Job Email', 'Professional'));
savePreview('app-fresher-grad', renderJobAppTemplate('app-fresher-grad', 'Fresher & Graduate Application', 'Job Email', 'Confident'));
savePreview('app-experienced-pro', renderJobAppTemplate('app-experienced-pro', 'Experienced Specialist Application', 'Job Email', 'Executive'));
savePreview('app-startup-speed', renderJobAppTemplate('app-startup-speed', 'Fast-Growing Startup Candidacy', 'Job Email', 'Startup'));
savePreview('intern-tech-general', renderJobAppTemplate('intern-tech-general', 'Summer Software Internship Application', 'Internship', 'Enthusiastic'));
savePreview('intern-aiml-research', renderJobAppTemplate('intern-aiml-research', 'AI/ML Engineering & Research Internship', 'Internship', 'Technical'));
savePreview('ref-linkedin-connection', renderJobAppTemplate('ref-linkedin-connection', 'LinkedIn 1st-Degree Referral Request', 'Referral', 'Polite'));
savePreview('ref-alumni-connection', renderJobAppTemplate('ref-alumni-connection', 'University Alumni Referral Request', 'Referral', 'Warm'));
savePreview('rec-cold-inquiry', renderJobAppTemplate('rec-cold-inquiry', 'Recruiter & Hiring Manager Inmail', 'Outreach', 'Concise'));
savePreview('followup-post-interview', renderJobAppTemplate('followup-post-interview', 'Post-Interview Appreciation & Synthesis', 'Follow-up', 'Gracious'));
savePreview('followup-application-status', renderJobAppTemplate('followup-application-status', 'Application Status Check (Day 10)', 'Follow-up', 'Professional'));

// Legacy aliases
savePreview('app-entry-level', renderJobAppTemplate('app-entry-level', 'Entry-Level / Graduate Application', 'Internship', 'Confident'));
savePreview('app-senior-direct', renderJobAppTemplate('app-senior-direct', 'Senior / Lead Direct Candidacy', 'Job Email', 'Executive'));
savePreview('app-product-minded', renderJobAppTemplate('app-product-minded', 'Product-Minded Engineer Outreach', 'Job Email', 'Craft'));
savePreview('app-intern-general', renderJobAppTemplate('app-intern-general', 'Summer Internship Application', 'Internship', 'Enthusiastic'));
savePreview('app-intern-aiml', renderJobAppTemplate('app-intern-aiml', 'AI/ML Engineering Intern Application', 'Internship', 'Technical'));
savePreview('app-referral-cold', renderJobAppTemplate('app-referral-cold', 'Cold Referral Inquiry', 'Referral', 'Polite'));
savePreview('app-referral-alumni', renderJobAppTemplate('app-referral-alumni', 'Alumni Network Outreach', 'Referral', 'Warm'));
savePreview('app-recruiter-short', renderJobAppTemplate('app-recruiter-short', 'Short Recruiter Elevator Pitch', 'Outreach', 'Concise'));
savePreview('app-interview-thankyou', renderJobAppTemplate('app-interview-thankyou', 'Post-Interview Follow-Up & Thanks', 'Follow-up', 'Gracious'));
savePreview('app-followup-status', renderJobAppTemplate('app-followup-status', 'Application Status Follow-Up', 'Follow-up', 'Professional'));

// 4. Personal Branding (6 + aliases)
savePreview('bio-short-punchy', renderPersonalBrandingTemplate('bio-short-punchy', 'Short & Punchy Bio', 'AI Engineer · Builder · Problem Solver', 'Building practical AI systems that turn complex problems into useful products.'));
savePreview('bio-professional-standard', renderPersonalBrandingTemplate('bio-professional-standard', 'Standard Professional Bio', 'Senior Systems Architect', 'Engineering high-throughput digital platforms with relentless focus on developer velocity.'));
savePreview('bio-executive-authority', renderPersonalBrandingTemplate('bio-executive-authority', 'Executive Leadership Bio', 'Technology Executive & VP', 'Translating technical innovation into bottom-line commercial expansion.'));
savePreview('bio-executive-director', renderPersonalBrandingTemplate('bio-executive-director', 'Executive Leadership Bio', 'Technology Executive & VP', 'Translating technical innovation into bottom-line commercial expansion.'));
savePreview('story-conversational', renderPersonalBrandingTemplate('story-conversational', 'Builder & Founder Story', '0-to-1 Maker & Engineer', 'Curiosity-driven builder obsessed with craftsmanship, micro-interactions, and speed.'));
savePreview('about-developer-portfolio', renderPersonalBrandingTemplate('about-developer-portfolio', 'Builder & Founder Story', '0-to-1 Maker & Engineer', 'Curiosity-driven builder obsessed with craftsmanship, micro-interactions, and speed.'));
savePreview('story-philosophy-craft', renderPersonalBrandingTemplate('story-philosophy-craft', 'Engineering Craft Statement', 'Software Craftsperson', 'The best software is born out of deep empathy for the user and pride in the code.'));
savePreview('about-founder-entrepreneur', renderPersonalBrandingTemplate('about-founder-entrepreneur', 'Engineering Craft Statement', 'Software Craftsperson', 'The best software is born out of deep empathy for the user and pride in the code.'));
savePreview('statement-grad-school', renderPersonalBrandingTemplate('statement-grad-school', 'Academic Statement of Purpose', 'Computational Researcher', 'Advancing computational frontiers through rigorous inquiry and empirical benchmarking.'));
savePreview('statement-academic-research', renderPersonalBrandingTemplate('statement-academic-research', 'Academic Statement of Purpose', 'Computational Researcher', 'Advancing computational frontiers through rigorous inquiry and empirical benchmarking.'));

// 5. Professional Summaries (4 + aliases)
savePreview('summary-tech-specialist', renderProfessionalSummaryTemplate('summary-tech-specialist', 'Technical Specialist Summary', 'Staff Software Engineer'));
savePreview('summary-tech-engineer', renderProfessionalSummaryTemplate('summary-tech-engineer', 'Technical Specialist Summary', 'Staff Software Engineer'));
savePreview('summary-ai-specialist', renderProfessionalSummaryTemplate('summary-ai-specialist', 'AI & Data Specialist Summary', 'Lead Machine Learning Engineer'));
savePreview('summary-aiml-datascience', renderProfessionalSummaryTemplate('summary-aiml-datascience', 'AI & Data Specialist Summary', 'Lead Machine Learning Engineer'));
savePreview('summary-executive-csuite', renderProfessionalSummaryTemplate('summary-executive-csuite', 'Executive Leadership Summary', 'VP of Engineering / CTO'));
savePreview('summary-early-career', renderProfessionalSummaryTemplate('summary-early-career', 'Early-Career / Fresher Objective', 'Junior Full Stack Engineer'));

// 6. Cross-Registry Aliases (Ensuring 100% coverage for every ID variant)
savePreview('cl-modern-impact', renderCoverLetterTemplate('cl-modern-executive', '#6E1423', 'stripe', 'Modern Executive'));
savePreview('cl-executive-brief', renderCoverLetterTemplate('cl-corporate-formal', '#1F2937', 'plain', 'Corporate Standard'));
savePreview('cl-tech-builder', renderCoverLetterTemplate('cl-tech-metrics', '#0284C7', 'stripe', 'Tech Specialist'));
savePreview('cl-fresher-launch', renderCoverLetterTemplate('cl-minimalist-ats', '#111827', 'plain', 'Minimalist ATS'));
savePreview('cl-career-pivot', renderCoverLetterTemplate('cl-startup-pitch', '#059669', 'stripe', 'Startup Vanguard'));
savePreview('cl-academic-fellow', renderCoverLetterTemplate('cl-harvard-classical', '#15803D', 'plain', 'Harvard Classical'));
savePreview('cl-consulting-case', renderCoverLetterTemplate('cl-executive-director', '#7A1E3A', 'stripe', 'Executive Director'));

savePreview('app-career-switch', renderJobAppTemplate('app-career-switch', 'Career Transition Application', 'Job Email', 'Confident'));
savePreview('app-internal-transfer', renderJobAppTemplate('app-internal-transfer', 'Internal Role Transfer Application', 'Job Email', 'Professional'));
savePreview('app-remote-global', renderJobAppTemplate('app-remote-global', 'Distributed & Remote Role Application', 'Job Email', 'Confident'));
savePreview('app-startup-unsolicited', renderJobAppTemplate('app-startup-unsolicited', 'Startup High-Velocity Application', 'Job Email', 'Startup'));
savePreview('app-contractor-freelance', renderJobAppTemplate('app-contractor-freelance', 'Contractor & Specialist Proposal', 'Job Email', 'Executive'));

savePreview('bio-linkedin-pro', renderPersonalBrandingTemplate('bio-short-punchy', 'Short & Punchy Bio', 'AI Engineer · Builder · Problem Solver', 'Building practical AI systems that turn complex problems into useful products.'));
savePreview('bio-tech-speaker', renderPersonalBrandingTemplate('bio-professional-standard', 'Standard Professional Bio', 'Senior Systems Architect', 'Engineering high-throughput digital platforms with relentless focus on developer velocity.'));
savePreview('bio-founder-vision', renderPersonalBrandingTemplate('bio-executive-authority', 'Executive Leadership Bio', 'Technology Executive & VP', 'Translating technical innovation into bottom-line commercial expansion.'));
savePreview('about-designer-creative', renderPersonalBrandingTemplate('story-philosophy-craft', 'Engineering Craft Statement', 'Software Craftsperson', 'The best software is born out of deep empathy for the user and pride in the code.'));

savePreview('sum-exec-tech-leader', renderProfessionalSummaryTemplate('summary-executive-csuite', 'Executive Leadership Summary', 'VP of Engineering / CTO'));
savePreview('sum-fresher-campus-hire', renderProfessionalSummaryTemplate('summary-early-career', 'Early-Career / Fresher Objective', 'Junior Full Stack Engineer'));
savePreview('sum-career-switcher', renderProfessionalSummaryTemplate('summary-tech-specialist', 'Technical Specialist Summary', 'Staff Software Engineer'));
savePreview('sum-specialist-deep-domain', renderProfessionalSummaryTemplate('summary-ai-specialist', 'AI & Data Specialist Summary', 'Lead Machine Learning Engineer'));

console.log('✅ Generated all 41 full-page template preview assets + all alias mirrors successfully.');
