import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/tools/interview" },
  title: "Interview Question Prep",
  description: "Use interview preparation resources to practice questions and organize your interview study.",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
