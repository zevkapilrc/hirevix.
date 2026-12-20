import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/features/skill-gap" },
  title: "Skill Gap Analysis",
  description: "Explore skill gap tools for comparing career goals with skills you have documented.",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
