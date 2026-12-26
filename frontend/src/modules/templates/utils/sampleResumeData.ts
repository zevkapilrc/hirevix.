import { ResumeData } from "../types/template-types";

/**
 * Single fixed, complete fictional resume used strictly for template gallery
 * thumbnails and "Sample" preview mode. Never tied to user resumeData or editor state.
 */
export const GALLERY_SAMPLE_RESUME: ResumeData = {
  personalInfo: {
    fullName: "Ananya Krishnan",
    professionalTitle: "Senior Product Engineer",
    email: "ananya.krishnan@example.com",
    phone: "+1 (415) 555-0194",
    location: "San Francisco, CA",
    linkedin: "linkedin.com/in/ananya-krishnan",
    github: "github.com/ananyak-dev",
    portfolio: "ananyak.dev",
  },
  summary:
    "Product-minded Senior Software Engineer with 7+ years of experience building distributed backend services, responsive web applications, and data-intensive workflows. Delivered measurable improvements in reliability, page speed, and developer productivity across cross-functional teams.",
  objective:
    "Seeking a Staff Product Engineer role focused on scalable platform architecture and high-impact user experiences.",
  experience: [
    {
      id: "sample-exp-1",
      company: "Northstar Cloud",
      position: "Senior Product Engineer",
      location: "San Francisco, CA",
      startDate: "2022",
      endDate: "Present",
      current: true,
      description:
        "Led architecture for multi-tenant workflow orchestration serving 450K+ monthly active users.",
      achievements: [
        "Reduced API p99 latency by 42% through query optimization and tiered Redis caching.",
        "Shipped real-time collaboration engine improving team task completion rates by 29%.",
        "Mentored 6 engineers and standardized automated CI/CD quality gates across 4 squads.",
      ],
      technologies: ["TypeScript", "Go", "React", "PostgreSQL", "Redis", "Kubernetes"],
    },
    {
      id: "sample-exp-2",
      company: "Clearview Analytics",
      position: "Software Engineer II",
      location: "Seattle, WA",
      startDate: "2019",
      endDate: "2022",
      current: false,
      description:
        "Built customer-facing analytics dashboards and event ingestion pipelines.",
      achievements: [
        "Designed streaming ingestion service handling 18,000 events/sec with 99.98% uptime.",
        "Partnered with design to launch accessible component library used across 5 products.",
      ],
      technologies: ["Node.js", "Next.js", "Python", "AWS", "Kafka"],
    },
    {
      id: "sample-exp-3",
      company: "Brightpath Systems",
      position: "Software Engineer",
      location: "Austin, TX",
      startDate: "2017",
      endDate: "2019",
      current: false,
      description:
        "Developed REST APIs and automated reporting workflows for enterprise finance clients.",
      achievements: [
        "Cut monthly report generation runtime from 45 minutes to under 3 minutes.",
        "Increased automated integration test coverage from 48% to 89%.",
      ],
      technologies: ["Java", "Spring Boot", "SQL", "Docker"],
    },
  ],
  education: [
    {
      id: "sample-edu-1",
      institution: "University of Washington",
      degree: "M.S. in Computer Science",
      field: "Distributed Systems",
      location: "Seattle, WA",
      startDate: "2015",
      endDate: "2017",
      grade: "3.9 / 4.0 GPA",
      honors: ["Graduate Research Fellowship"],
    },
    {
      id: "sample-edu-2",
      institution: "Anna University",
      degree: "B.E. in Computer Science and Engineering",
      field: "Computer Science",
      location: "Chennai, India",
      startDate: "2011",
      endDate: "2015",
      grade: "9.1 / 10.0 CGPA",
      honors: ["First Class with Distinction"],
    },
  ],
  skills: {
    languages: ["TypeScript", "Go", "Python", "JavaScript", "SQL", "Java"],
    frameworks: ["React", "Next.js", "Node.js", "FastAPI", "Spring Boot", "Tailwind CSS"],
    tools: ["AWS", "Kubernetes", "Docker", "PostgreSQL", "Redis", "GitHub Actions"],
    technical: ["System Design", "Distributed Systems", "REST & GraphQL APIs", "Observability"],
    soft: ["Technical Leadership", "Mentorship", "Cross-Functional Planning"],
  },
  projects: [
    {
      id: "sample-proj-1",
      name: "TraceFlow OpenTelemetry UI",
      description:
        "Lightweight distributed tracing dashboard helping engineering teams pinpoint slow spans.",
      technologies: ["TypeScript", "React", "Go", "OpenTelemetry"],
      github: "github.com/ananyak-dev/traceflow",
      achievements: [
        "Adopted by 1,200+ developers with 650+ GitHub stars.",
      ],
    },
    {
      id: "sample-proj-2",
      name: "SchemaGuard CLI",
      description:
        "Zero-downtime PostgreSQL migration linter integrated into pull-request workflows.",
      technologies: ["Python", "PostgreSQL", "GitHub Actions"],
      github: "github.com/ananyak-dev/schemaguard",
      achievements: [
        "Prevented blocking table locks across 30+ production releases.",
      ],
    },
  ],
  certifications: [
    {
      id: "sample-cert-1",
      name: "AWS Certified Solutions Architect – Associate",
      issuer: "Amazon Web Services",
      date: "2023",
    },
    {
      id: "sample-cert-2",
      name: "Certified Kubernetes Application Developer",
      issuer: "CNCF",
      date: "2022",
    },
  ],
  achievements: [
    {
      id: "sample-ach-1",
      title: "42% Latency Reduction on Core APIs",
      description: "Re-architected hot-path database queries and introduced distributed caching.",
    },
    {
      id: "sample-ach-2",
      title: "Platform Reliability Award",
      description: "Recognized for sustaining 99.99% availability during peak annual traffic.",
    },
    {
      id: "sample-ach-3",
      title: "Speaker – Regional Cloud Engineering Summit",
      description: "Presented practical patterns for safe database migrations at scale.",
    },
  ],
  training: [
    {
      id: "sample-train-1",
      name: "Designing Data-Intensive Applications Workshop",
      institution: "Systems Engineering Guild",
      date: "2023",
    },
  ],
  languages: ["English (Fluent)", "Tamil (Native)", "Spanish (Conversational)"],
};

export const GALLERY_SAMPLE_RESUME_WITH_PHOTO: ResumeData = {
  ...GALLERY_SAMPLE_RESUME,
  personalInfo: {
    ...GALLERY_SAMPLE_RESUME.personalInfo,
    profileImage: "/images/avatars/default-candidate.png",
  },
};

const SAMPLE_CANDIDATE_NAMES: string[] = [
  "Ananya Krishnan", "Rohan Deshmukh", "Meera Nair", "Vikram Patel",
  "Kavya Iyer", "Siddharth Rao", "Neha Sharma", "Arjun Menon",
  "Priya Subramanian", "Karthik Venkatesh", "Divya Kulkarni", "Aditya Joshi",
  "Sneha Reddy", "Nikhil Verma", "Tanvi Kapoor", "Rahul Chatterjee",
  "Ishita Banerjee", "Pranav Malhotra", "Rhea Sengupta", "Varun Nambiar",
  "Maya Deshpande", "Karan Khanna", "Aishwarya Pillai", "Devansh Gupta",
  "Nandini Srinivasan", "Rishabh Agarwal", "Shruti Kulkarni", "Harshvardhan Singh",
  "Pooja Narayanan", "Saurabh Mishra", "Tanya Bhatia", "Abhishek Tiwari",
  "Aditi Saxena", "Gaurav Choudhary", "Ritika Joshi", "Manish Bansal",
  "Swati Hegde", "Vivek Sundaram", "Anjali Mukherjee", "Kunal Bhardwaj",
  "Deepika Natarajan", "Tarun Grover", "Simran Kaur", "Ashwin Gopal",
  "Megha Venkatesh", "Sandeep Kulkarni", "Kritika Sinha", "Raghavendra Rao",
  "Pallavi Deshmukh", "Yashwant Sharma", "Sanya Oberoi", "Arvind Krishnan",
  "Niharika Mehta", "Dhruv Parekh", "Shreya Bhattacharya", "Suresh Venkat",
  "Bhavana Iyengar", "Akash Chauhan", "Vasudha Ramesh", "Mayank Tripathi",
  "Suhani Chopra", "Tejaswini Kulkarni", "Chirag Desai", "Lavanya Balaji",
  "Rajeshwar Nair", "Keerthi Anand", "Prateek Jain", "Smita Goswami",
  "Nitin Kamath", "Aarav Sengupta",
];

function hashTemplateId(id: string): number {
  let h = 2166136261;
  for (let i = 0; i < id.length; i++) {
    h ^= id.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function getSampleNameForTemplate(templateId?: string): string {
  if (!templateId) return GALLERY_SAMPLE_RESUME.personalInfo.fullName;
  const idx = hashTemplateId(templateId) % SAMPLE_CANDIDATE_NAMES.length;
  return SAMPLE_CANDIDATE_NAMES[idx];
}

export function getGallerySampleResume(supportsPhoto = false, templateId?: string): ResumeData {
  const base = supportsPhoto ? GALLERY_SAMPLE_RESUME_WITH_PHOTO : GALLERY_SAMPLE_RESUME;
  if (!templateId) return base;
  const fullName = getSampleNameForTemplate(templateId);
  const slug = fullName.toLowerCase().replace(/[^a-z0-9]+/g, ".");
  return {
    ...base,
    personalInfo: {
      ...base.personalInfo,
      fullName,
      email: `${slug}@example.com`,
    },
  };
}
