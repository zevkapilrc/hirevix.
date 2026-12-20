import type { Metadata } from "next";

const FEATURE_TITLES: Record<string, string> = {
  "resume-intelligence": "Resume Intelligence",
  "career-roadmap": "Career Roadmap",
  "job-center": "Job Center",
  "learning-path": "Learning Path",
  "interview-arena": "Interview Arena",
  "skill-dna": "Skill DNA",
  "skill-gap": "Skill Gap Analysis",
  "career-analytics": "Career Analytics",
  reports: "Career Reports",
};

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const slug = decodeURIComponent(String(params?.slug || "")).trim().toLowerCase();
  if (FEATURE_TITLES[slug]) {
    return {
      title: FEATURE_TITLES[slug],
      description: `Explore Hirevix ${FEATURE_TITLES[slug].toLowerCase()} tools and resources for your career.`,
      alternates: { canonical: `/features/${encodeURIComponent(slug)}` },
    };
  }
  const readable =
    slug && !/^(undefined|null|\d+)$/i.test(slug)
      ? slug
          .split(/[-_]+/)
          .filter(Boolean)
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
          .join(" ")
      : "Platform Feature";
  return { title: readable, description: `Explore Hirevix ${readable.toLowerCase()} tools and resources for your career.`, alternates: { canonical: `/features/${encodeURIComponent(slug)}` } };
}

export default function FeatureDetailLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
