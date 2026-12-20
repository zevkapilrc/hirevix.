import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/tools/career" },
  title: "Career Tools",
  description: "Explore career planning tools for organizing your goals, skills, and next steps.",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
