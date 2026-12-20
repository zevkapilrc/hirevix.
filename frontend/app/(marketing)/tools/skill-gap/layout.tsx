import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/tools/skill-gap" },
  title: "Skill Gap Tools",
  description: "Compare career goals with documented skills using Hirevix skill planning resources.",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
