import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/features/career-roadmap" },
  title: "Career Roadmap",
  description: "Explore career roadmap tools for setting goals, tracking skill development, and planning next steps.",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
