const fs = require('fs');
const path = require('path');

const targetDir = path.join(__dirname, '..', 'public', 'resume-previews');
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

const RESUMES = [
  {
    id: 'ai-engineer',
    name: 'Elena Rostova',
    title: 'Senior AI Engineer & LLM Architect',
    location: 'San Francisco, CA • elena.ai@hirevix.demo',
    atsScore: '96',
    accentColor: '#7A1E3A',
    badgeColor: '#15803D',
    badgeText: 'ATS Pass: 96%',
    summary: 'Distinguished AI Systems Architect with 7+ years building enterprise LLM inference pipelines, multi-agent orchestrators, and fine-tuned RAG models serving 40M+ monthly requests.',
    experience: [
      {
        role: 'Lead AI Engineer @ NeuralScale AI',
        period: '2022 - Present',
        bullets: [
          'Architected distributed LLM inference engine cutting p99 latency by 44% across 12M daily requests.',
          'Spearheaded multi-modal RAG pipeline integrating vector indexing with 99.4% retrieval accuracy.',
          'Trained domain-specific 70B parameter models using LoRA/QLoRA on 400B token specialized corpora.'
        ]
      },
      {
        role: 'Senior Machine Learning Engineer @ CloudVector',
        period: '2019 - 2022',
        bullets: [
          'Developed real-time semantic caching layer saving $1.2M annually in API inference costs.',
          'Built automated model evaluation harness tracking hallucination metrics and safety benchmarks.'
        ]
      }
    ],
    skills: ['PyTorch', 'vLLM', 'CUDA', 'LangChain', 'TensorRT', 'FastAPI', 'Kubernetes', 'Vector DBs'],
    education: 'M.S. in Computer Science (AI Track) • Stanford University (2019)'
  },
  {
    id: 'data-scientist',
    name: 'Marcus Vance',
    title: 'Lead Data Scientist & Predictive Modeling',
    location: 'New York, NY • marcus.v@hirevix.demo',
    atsScore: '94',
    accentColor: '#1E3A8A',
    badgeColor: '#15803D',
    badgeText: 'ATS Pass: 94%',
    summary: 'Data Science leader specializing in causal inference, high-throughput predictive modeling, and revenue optimization engines. Delivered $38M+ verified top-line uplift across FinTech & SaaS ecosystems.',
    experience: [
      {
        role: 'Principal Data Scientist @ FinMetric Global',
        period: '2021 - Present',
        bullets: [
          'Engineered real-time credit risk scoring models improving precision by 28% over legacy baseline.',
          'Designed Bayesian A/B testing framework running 140+ simultaneous multivariate experiments.',
          'Mentored 8 senior data scientists and standardized company-wide ML feature store on Feast.'
        ]
      },
      {
        role: 'Senior Quantitative Analyst @ AlphaStream Capital',
        period: '2018 - 2021',
        bullets: [
          'Built high-frequency market anomaly detector processing 2.4TB market tick data daily.',
          'Reduced model deployment lifecycle from 6 weeks to 3 days via automated CI/CD pipelines.'
        ]
      }
    ],
    skills: ['Python', 'SQL (BigQuery)', 'XGBoost', 'CausalML', 'Apache Spark', 'Snowflake', 'dbt', 'Airflow'],
    education: 'Ph.D. in Applied Statistics & Econometrics • Columbia University (2018)'
  },
  {
    id: 'ml-engineer',
    name: 'Sophia Chen',
    title: 'Staff Machine Learning Engineer',
    location: 'Seattle, WA • sophia.ml@hirevix.demo',
    atsScore: '97',
    accentColor: '#047857',
    badgeColor: '#15803D',
    badgeText: 'ATS Pass: 97%',
    summary: 'Production ML Specialist with expertise in distributed training, edge quantization, and real-time computer vision pipelines. Author of 4 top-tier CVPR papers on zero-shot visual reasoning.',
    experience: [
      {
        role: 'Staff ML Engineer @ Visionary Core',
        period: '2022 - Present',
        bullets: [
          'Scaled edge-deployed vision Transformer models to 180 FPS on mobile NPUs with zero quality loss.',
          'Designed automated data curation pipeline processing 80M raw video streams weekly.',
          'Reduced multi-GPU distributed cluster training time by 38% via custom DeepSpeed kernels.'
        ]
      },
      {
        role: 'Machine Learning Infrastructure Engineer @ MetaAI Labs',
        period: '2019 - 2022',
        bullets: [
          'Implemented synthetic data generation pipeline accelerating model convergence by 2.4x.',
          'Published open-source PyTorch quantization toolkit with 4,200+ GitHub stars.'
        ]
      }
    ],
    skills: ['PyTorch', 'DeepSpeed', 'ONNX', 'Triton', 'C++', 'Ray', 'Computer Vision', 'Docker'],
    education: 'B.S. in Electrical Engineering & CS • UC Berkeley (2019)'
  },
  {
    id: 'software-engineer',
    name: 'David K. Reynolds',
    title: 'Principal Full Stack & Distributed Systems',
    location: 'Austin, TX • david.dev@hirevix.demo',
    atsScore: '95',
    accentColor: '#7E22CE',
    badgeColor: '#15803D',
    badgeText: 'ATS Pass: 95%',
    summary: 'Architect and builder of high-scale cloud distributed systems handling 50,000+ RPS with 99.999% uptime SLA. Core contributor to modern TypeScript, Next.js, and event-driven microservice architectures.',
    experience: [
      {
        role: 'Principal Systems Architect @ OmniCloud Global',
        period: '2021 - Present',
        bullets: [
          'Migrated monolithic backend to event-driven microservices on Kafka, reducing latency by 62%.',
          'Architected zero-downtime database sharding strategy migrating 140TB PostgreSQL seamlessly.',
          'Championed internal design system and web performance initiative achieving 100 Lighthouse score.'
        ]
      },
      {
        role: 'Senior Software Engineer @ Stripe Core',
        period: '2017 - 2021',
        bullets: [
          'Built multi-region payment routing engine processing $4.2B in annualized transaction volume.',
          'Reduced API error rates by 78% via automated chaos testing and circuit breaker patterns.'
        ]
      }
    ],
    skills: ['TypeScript', 'Node.js', 'Go', 'Next.js', 'PostgreSQL', 'Kafka', 'AWS ECS/EKS', 'GraphQL'],
    education: 'B.S. in Computer Science • University of Waterloo (2017)'
  },
  {
    id: 'data-analyst',
    name: 'Aria Montgomery',
    title: 'Senior Business Intelligence & Product Analyst',
    location: 'Chicago, IL • aria.data@hirevix.demo',
    atsScore: '93',
    accentColor: '#D97706',
    badgeColor: '#15803D',
    badgeText: 'ATS Pass: 93%',
    summary: 'Insight-driven Senior Product Analyst bridging complex data telemetry with executive product roadmaps. Designed analytics foundations driving 3.2x user retention growth in B2B enterprise SaaS.',
    experience: [
      {
        role: 'Lead Product Analyst @ GrowthScale B2B',
        period: '2021 - Present',
        bullets: [
          'Designed self-serve business intelligence ecosystem utilized by 450+ cross-functional stakeholders.',
          'Identified onboarding drop-off bottleneck, resulting in redesigned flow that boosted conversion by 34%.',
          'Built automated customer churn predictive pipeline identifying $4.8M in at-risk ARR quarterly.'
        ]
      },
      {
        role: 'Data Analyst @ Nielsen Analytics',
        period: '2019 - 2021',
        bullets: [
          'Automated executive reporting suites saving 18 analyst hours weekly via dbt and Tableau.',
          'Conducted cohort retention analysis driving strategic product pivot for tier-1 enterprise clients.'
        ]
      }
    ],
    skills: ['SQL (Advanced)', 'Tableau', 'dbt', 'Looker', 'Python (Pandas)', 'Mixpanel', 'A/B Testing'],
    education: 'B.S. in Industrial Engineering & Economics • Northwestern University (2019)'
  },
  {
    id: 'product-designer',
    name: 'Julian Sterling',
    title: 'Principal Product & Design Systems Architect',
    location: 'San Francisco, CA • julian.design@hirevix.demo',
    atsScore: '92',
    accentColor: '#E11D48',
    badgeColor: '#15803D',
    badgeText: 'ATS Pass: 92%',
    summary: 'Systems-first Principal Product Designer with 9+ years crafting enterprise software, design tokens, and high-velocity UI workflows. Creator of accessible component ecosystems used by 2M+ daily users.',
    experience: [
      {
        role: 'Head of Design Systems @ LayerZero SaaS',
        period: '2022 - Present',
        bullets: [
          'Engineered multi-brand design system with 220+ accessible WCAG AAA compliant components.',
          'Reduced frontend development handoff time by 50% via automated Figma-to-Code tokens.',
          'Led user research and redesigned core editor canvas increasing user NPS from +32 to +68.'
        ]
      },
      {
        role: 'Senior Product Designer @ Asana Workspace',
        period: '2018 - 2022',
        bullets: [
          'Redesigned global search and command palette used by 1.8M active daily knowledge workers.',
          'Conducted 60+ in-depth user interviews establishing new baseline product information architecture.'
        ]
      }
    ],
    skills: ['Figma', 'Design Systems', 'Design Tokens', 'Prototyping', 'User Research', 'HTML/CSS/Tailwind'],
    education: 'B.F.A. in Interaction Design • Rhode Island School of Design (2018)'
  },
  {
    id: 'fullstack-developer',
    name: 'Kavita Patel',
    title: 'Senior Full Stack Engineer & Cloud Architect',
    location: 'Boston, MA • kavita.p@hirevix.demo',
    atsScore: '95',
    accentColor: '#0284C7',
    badgeColor: '#15803D',
    badgeText: 'ATS Pass: 95%',
    summary: 'Full Stack Engineer with deep expertise across modern React/Next.js frontend architectures and distributed Go/Node backends. Proven record delivering high-conversion consumer and enterprise applications.',
    experience: [
      {
        role: 'Senior Full Stack Lead @ Veloce Tech',
        period: '2021 - Present',
        bullets: [
          'Led full-stack engineering team of 7 building real-time collaboration canvas with WebSockets & CRDTs.',
          'Engineered GraphQL federation gateway consolidating 18 microservices with 99.98% reliability.',
          'Optimized bundle size and SSR execution cutting Time to Interactive (TTI) from 3.2s to 0.8s.'
        ]
      },
      {
        role: 'Full Stack Engineer @ Hubspot Ecosystem',
        period: '2018 - 2021',
        bullets: [
          'Built high-volume email builder frontend supporting drag-and-drop templates for 80,000+ businesses.',
          'Authored comprehensive test suites with Cypress & Vitest maintaining 94% code coverage.'
        ]
      }
    ],
    skills: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Go', 'GraphQL', 'TailwindCSS', 'Redis', 'Docker'],
    education: 'B.S. in Computer Science • MIT (2018)'
  },
  {
    id: 'cloud-engineer',
    name: 'Nathaniel Drake',
    title: 'Staff DevOps & Cloud Infrastructure Architect',
    location: 'Denver, CO • nathaniel.ops@hirevix.demo',
    atsScore: '96',
    accentColor: '#334155',
    badgeColor: '#15803D',
    badgeText: 'ATS Pass: 96%',
    summary: 'Cloud Infrastructure and Site Reliability leader managing multi-region AWS & Kubernetes clusters. Designed automated GitOps workflows, zero-trust security postures, and cost-reduction architectures.',
    experience: [
      {
        role: 'Staff Infrastructure Engineer @ CloudScale Global',
        period: '2022 - Present',
        bullets: [
          'Architected multi-region Kubernetes mesh across 8 AWS regions with automatic failover in <15s.',
          'Reduced annual AWS cloud infrastructure expenditure by $840K via spot instance orchestration.',
          'Implemented enterprise-wide zero-trust network security posture with Vault & Boundary.'
        ]
      },
      {
        role: 'Senior DevOps Engineer @ DataDog Solutions',
        period: '2019 - 2022',
        bullets: [
          'Built automated Terraform infrastructure pipelines deploying 450+ microservice environments weekly.',
          'Maintained 99.995% service availability across critical telemetry ingestion clusters.'
        ]
      }
    ],
    skills: ['Kubernetes', 'Terraform', 'AWS', 'Docker', 'Prometheus', 'ArgoCD', 'CI/CD', 'Linux Kernel'],
    education: 'B.S. in Computer Systems Engineering • University of Colorado Boulder (2019)'
  }
];

function generateResumeSvg(res) {
  const width = 800;
  const height = 1040;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&amp;family=Space+Grotesk:wght@600;700&amp;display=swap');
      .heading { font-family: 'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif; font-weight: 700; }
      .body { font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; }
      .section-title { font-family: 'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif; font-weight: 700; font-size: 13px; letter-spacing: 0.08em; text-transform: uppercase; }
      .bold { font-weight: 700; }
      .semi { font-weight: 600; }
      .mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; }
    </style>
  </defs>

  <!-- Clean Document Canvas Surface -->
  <rect width="${width}" height="${height}" rx="20" fill="#FFFFFF" />
  <rect width="${width}" height="${height}" rx="20" fill="none" stroke="#E9E3E5" stroke-width="2" />

  <!-- Top Accent Color Bar -->
  <path d="M 0 20 Q 0 0 20 0 L 780 0 Q 800 0 800 20 L 800 8 L 0 8 Z" fill="${res.accentColor}" />

  <!-- Top Header Section -->
  <g transform="translate(48, 52)">
    <!-- Candidate Name -->
    <text x="0" y="24" class="heading" font-size="28" fill="#171417">${res.name}</text>
    
    <!-- Role Title -->
    <text x="0" y="48" class="body semi" font-size="14" fill="${res.accentColor}">${res.title}</text>
    
    <!-- Contact Info -->
    <text x="0" y="68" class="body mono" font-size="11" fill="#625D61">${res.location}</text>
    
    <!-- ATS Score Badge -->
    <g transform="translate(560, 0)">
      <rect width="144" height="34" rx="17" fill="#F0FDF4" stroke="#BBF7D0" stroke-width="1.5"/>
      <circle cx="20" cy="17" r="5" fill="#16A34A" />
      <text x="34" y="22" class="body bold" font-size="11.5" fill="#15803D">${res.badgeText}</text>
    </g>
  </g>

  <!-- Hairline Separator -->
  <line x1="48" y1="138" x2="752" y2="138" stroke="#E9E3E5" stroke-width="1" />

  <!-- Professional Summary -->
  <g transform="translate(48, 164)">
    <text x="0" y="0" class="section-title" fill="${res.accentColor}">Executive Summary</text>
    <line x1="0" y1="8" x2="704" y2="8" stroke="#F5E9ED" stroke-width="1.5" />
    <foreignObject x="0" y="18" width="704" height="60">
      <p xmlns="http://www.w3.org/1999/xhtml" style="margin:0; font-family:'Inter', sans-serif; font-size:12px; line-height:1.6; color:#374151;">
        ${res.summary}
      </p>
    </foreignObject>
  </g>

  <!-- Professional Experience -->
  <g transform="translate(48, 268)">
    <text x="0" y="0" class="section-title" fill="${res.accentColor}">Work Experience</text>
    <line x1="0" y1="8" x2="704" y2="8" stroke="#F5E9ED" stroke-width="1.5" />

    <!-- Job 1 -->
    <g transform="translate(0, 24)">
      <text x="0" y="14" class="body bold" font-size="13" fill="#171417">${res.experience[0].role}</text>
      <text x="704" y="14" text-anchor="end" class="body mono" font-size="11" fill="#6B7280">${res.experience[0].period}</text>
      
      <foreignObject x="0" y="26" width="704" height="130">
        <ul xmlns="http://www.w3.org/1999/xhtml" style="margin:0; padding-left:18px; font-family:'Inter', sans-serif; font-size:11.5px; line-height:1.65; color:#374151;">
          ${res.experience[0].bullets.map(b => `<li style="margin-bottom:6px;">${b}</li>`).join('')}
        </ul>
      </foreignObject>
    </g>

    <!-- Job 2 -->
    <g transform="translate(0, 184)">
      <text x="0" y="14" class="body bold" font-size="13" fill="#171417">${res.experience[1].role}</text>
      <text x="704" y="14" text-anchor="end" class="body mono" font-size="11" fill="#6B7280">${res.experience[1].period}</text>
      
      <foreignObject x="0" y="26" width="704" height="100">
        <ul xmlns="http://www.w3.org/1999/xhtml" style="margin:0; padding-left:18px; font-family:'Inter', sans-serif; font-size:11.5px; line-height:1.65; color:#374151;">
          ${res.experience[1].bullets.map(b => `<li style="margin-bottom:6px;">${b}</li>`).join('')}
        </ul>
      </foreignObject>
    </g>
  </g>

  <!-- Technical & Domain Skills -->
  <g transform="translate(48, 600)">
    <text x="0" y="0" class="section-title" fill="${res.accentColor}">Core Competencies &amp; Technical Skills</text>
    <line x1="0" y1="8" x2="704" y2="8" stroke="#F5E9ED" stroke-width="1.5" />
    
    <g transform="translate(0, 24)">
      ${res.skills.map((skill, idx) => {
        const col = idx % 4;
        const row = Math.floor(idx / 4);
        const x = col * 176;
        const y = row * 34;
        return `
          <g transform="translate(${x}, ${y})">
            <rect width="166" height="26" rx="6" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1" />
            <circle cx="12" cy="13" r="3.5" fill="${res.accentColor}" />
            <text x="24" y="17" class="body semi" font-size="11" fill="#1E293B">${skill}</text>
          </g>
        `;
      }).join('')}
    </g>
  </g>

  <!-- Education & Verification -->
  <g transform="translate(48, 720)">
    <text x="0" y="0" class="section-title" fill="${res.accentColor}">Education &amp; Credentials</text>
    <line x1="0" y1="8" x2="704" y2="8" stroke="#F5E9ED" stroke-width="1.5" />
    <g transform="translate(0, 24)">
      <text x="0" y="14" class="body bold" font-size="12" fill="#171417">${res.education}</text>
      <text x="0" y="32" class="body" font-size="11" fill="#6B7280">Verified Academic Record • ATS Standard Structure Alignment</text>
    </g>
  </g>

  <!-- Footer Verification Badge & Hirevix Watermark -->
  <g transform="translate(48, 970)">
    <line x1="0" y1="0" x2="704" y2="0" stroke="#E9E3E5" stroke-width="1" />
    <g transform="translate(0, 18)">
      <rect width="18" height="18" rx="4" fill="${res.accentColor}" />
      <path d="M 5 9 L 8 12 L 13 6" stroke="#FFFFFF" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" />
      <text x="26" y="14" class="body semi" font-size="10.5" fill="#171417">Hirevix AI Intelligence Engine Verified</text>
      <text x="704" y="14" text-anchor="end" class="body mono" font-size="10" fill="#9CA3AF">ATS FORMAT COMPLIANT · ISO 27001</text>
    </g>
  </g>
</svg>`;
}

// Generate files for all 8 resumes
RESUMES.forEach(res => {
  const svg = generateResumeSvg(res);
  const svgPath = path.join(targetDir, `${res.id}.svg`);
  const webpPath = path.join(targetDir, `${res.id}.webp`);
  const pngPath = path.join(targetDir, `${res.id}.png`);
  
  fs.writeFileSync(svgPath, svg, 'utf8');
  fs.writeFileSync(webpPath, svg, 'utf8');
  fs.writeFileSync(pngPath, svg, 'utf8');
  console.log(`Generated preview: ${res.id}`);
});

console.log('All 8 resume preview visual assets generated successfully.');
