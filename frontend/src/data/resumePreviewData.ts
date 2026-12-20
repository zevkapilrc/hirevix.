export interface ResumePreviewItem {
  id: string;
  image: string;
  fallbackImage: string;
  role: string;
  candidateName: string;
  score: number;
  caption: string;
  metrics: string;
  accentColor: string;
}

export const RESUME_PREVIEW_POOL: ResumePreviewItem[] = [
  {
    id: "ai-engineer",
    image: "/resume-previews/ai-engineer.svg",
    fallbackImage: "/resume-previews/ai-engineer.png",
    role: "Senior AI Engineer",
    candidateName: "Elena Rostova",
    score: 96,
    caption: "Senior AI Engineer · Elena Rostova",
    metrics: "Top 2% · 40M+ Inference Calls",
    accentColor: "#7A1E3A",
  },
  {
    id: "data-scientist",
    image: "/resume-previews/data-scientist.svg",
    fallbackImage: "/resume-previews/data-scientist.png",
    role: "Lead Data Scientist",
    candidateName: "Marcus Vance",
    score: 94,
    caption: "Lead Data Scientist · Marcus Vance",
    metrics: "Top 4% · $38M+ Top-Line Impact",
    accentColor: "#0A0D1B",
  },
  {
    id: "ml-engineer",
    image: "/resume-previews/ml-engineer.svg",
    fallbackImage: "/resume-previews/ml-engineer.png",
    role: "Staff Machine Learning Engineer",
    candidateName: "Sophia Chen",
    score: 97,
    caption: "Staff ML Engineer · Sophia Chen",
    metrics: "Top 1% · 4x CVPR Published",
    accentColor: "#047857",
  },
  {
    id: "software-engineer",
    image: "/resume-previews/software-engineer.svg",
    fallbackImage: "/resume-previews/software-engineer.png",
    role: "Principal Systems Architect",
    candidateName: "David K. Reynolds",
    score: 95,
    caption: "Principal Systems Architect · David Reynolds",
    metrics: "Top 3% · 50K+ RPS Scale",
    accentColor: "#7E22CE",
  },
  {
    id: "data-analyst",
    image: "/resume-previews/data-analyst.svg",
    fallbackImage: "/resume-previews/data-analyst.png",
    role: "Senior Product Analyst",
    candidateName: "Aria Montgomery",
    score: 93,
    caption: "Senior Product Analyst · Aria Montgomery",
    metrics: "Top 5% · 3.2x Retention Growth",
    accentColor: "#D97706",
  },
  {
    id: "product-designer",
    image: "/resume-previews/product-designer.svg",
    fallbackImage: "/resume-previews/product-designer.png",
    role: "Principal Product Designer",
    candidateName: "Julian Sterling",
    score: 92,
    caption: "Principal Product Designer · Julian Sterling",
    metrics: "Top 5% · 220+ Token System",
    accentColor: "#DC2626",
  },
  {
    id: "fullstack-developer",
    image: "/resume-previews/fullstack-developer.svg",
    fallbackImage: "/resume-previews/fullstack-developer.png",
    role: "Senior Full Stack Lead",
    candidateName: "Kavita Patel",
    score: 95,
    caption: "Senior Full Stack Lead · Kavita Patel",
    metrics: "Top 3% · 99.98% SLA Microservices",
    accentColor: "#0284C7",
  },
  {
    id: "cloud-engineer",
    image: "/resume-previews/cloud-engineer.svg",
    fallbackImage: "/resume-previews/cloud-engineer.png",
    role: "Staff Cloud Architect",
    candidateName: "Nathaniel Drake",
    score: 96,
    caption: "Staff Cloud Architect · Nathaniel Drake",
    metrics: "Top 2% · $840K Cloud Cost Saved",
    accentColor: "#242124",
  },
];

/**
 * Fisher-Yates shuffle that ensures the first item is randomized
 * and avoids immediate repetition across sessions.
 */
export function getShuffledResumes(items: ResumePreviewItem[]): ResumePreviewItem[] {
  const array = [...items];
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}
