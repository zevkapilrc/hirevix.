import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/features/career-analytics" },
  title: "Career Analytics",
  description: "Review career analytics tools that help organize your progress, skills, and next career steps.",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
