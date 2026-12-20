import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About",
  description:
    "Learn about Hirevix. — one connected platform for resumes, ATS checks, career roadmaps, learning resources, interview preparation, job discovery, and professional templates.",
  openGraph: {
    title: "About Hirevix.",
    description:
      "Your potential deserves a better platform. Explore how Hirevix. connects resumes, career planning, learning, interviews, and jobs.",
    type: "website",
  },
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
