import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/features/skill-dna" },
  title: "Skill DNA",
  description: "Explore tools for organizing and understanding the skills in your career profile.",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
