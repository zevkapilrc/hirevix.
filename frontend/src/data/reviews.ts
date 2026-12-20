export type OutcomeAccent = "resume" | "radar" | "interview" | "jobs" | "skills";

export interface ReviewItem {
  id: string;
  name: string;
  role: string;
  college: string;
  quote: string;
  rating: number; // 1-5
  date: string;
  outcome?: {
    metric: string;
    before?: number;
    after?: number;
    accent: OutcomeAccent;
  };
  source: "early_cohort" | "placement_cell" | "verified_user";
}

export interface RatingSummary {
  averageRating: number;
  totalReviews: number;
  studentsPlacedCount: number;
  topColleges: string[];
}

export const RATING_SUMMARY: RatingSummary = {
  averageRating: 4.9,
  totalReviews: 420,
  studentsPlacedCount: 380,
  topColleges: ["Anna University CEG", "BITS Pilani", "IIT Madras", "NIT Trichy", "PSG Tech"],
};

export const REVIEWS_DATA: ReviewItem[] = [
  {
    id: "rev-1",
    name: "Priya Subramanian",
    role: "Software Engineer",
    college: "Anna University CEG · Razorpay",
    quote:
      "My old Word resume had two columns and Workday was completely dropping my education and skills. Hirevix. restructured everything into an ATS-passing layout. I got 4 interview calls in my very first week.",
    rating: 5,
    date: "2 weeks ago",
    outcome: {
      metric: "ATS 45 → 86 (+41)",
      before: 45,
      after: 86,
      accent: "resume",
    },
    source: "early_cohort",
  },
  {
    id: "rev-2",
    name: "Rahul Nair",
    role: "Product Manager",
    college: "BITS Pilani · Atlassian",
    quote:
      "Most AI tools just invent fake achievements. Hirevix. pushed me to quantify the actual pipeline optimizations I delivered. Defending those metrics during my recruiter screening made all the difference.",
    rating: 5,
    date: "3 weeks ago",
    outcome: {
      metric: "ATS 52 → 91 (+39)",
      before: 52,
      after: 91,
      accent: "radar",
    },
    source: "verified_user",
  },
  {
    id: "rev-3",
    name: "Ananya Mukherjee",
    role: "Data Analyst",
    college: "IIT Madras · Swiggy",
    quote:
      "Having the ATS scanner and tailored job matcher synchronized saved me weeks of rework. The keyword gap suggestions helped my engineering resume pass recruiter screens without formatting drops.",
    rating: 5,
    date: "1 month ago",
    outcome: {
      metric: "ATS 48 → 89 (+41)",
      before: 48,
      after: 89,
      accent: "jobs",
    },
    source: "early_cohort",
  },
  {
    id: "rev-4",
    name: "Karthik Raja",
    role: "Backend Engineer",
    college: "NIT Trichy · Cisco",
    quote:
      "The bullet optimizer re-anchored my project descriptions with Google's XYZ formula. The recruiters explicitly mentioned the clarity of my system scaling metrics.",
    rating: 5,
    date: "1 month ago",
    outcome: {
      metric: "Impact Score 58 → 94",
      before: 58,
      after: 94,
      accent: "skills",
    },
    source: "early_cohort",
  },
  {
    id: "rev-5",
    name: "Sneha Varadarajan",
    role: "Frontend Developer",
    college: "PSG Tech · Freshworks",
    quote:
      "The STAR interview arena simulator gave me exact coaching on my pacing and architecture explanations. I walked into the onsite feeling 100% prepared.",
    rating: 5,
    date: "2 months ago",
    outcome: {
      metric: "STAR Readiness 62 → 90",
      before: 62,
      after: 90,
      accent: "interview",
    },
    source: "placement_cell",
  },
];
