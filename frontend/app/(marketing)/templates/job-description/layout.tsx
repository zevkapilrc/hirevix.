import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/templates/job-description" },
  title: "Job Description Templates",
  description: "Explore job description templates and resources for structuring role requirements.",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
