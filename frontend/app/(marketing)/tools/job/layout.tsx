import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/tools/job" },
  title: "Job Match Analyzer",
  description: "Explore job match analysis resources for comparing role requirements with your career information.",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
