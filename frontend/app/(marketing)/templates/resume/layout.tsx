import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/templates/resume" },
  title: "Resume Templates",
  description: "Browse resume templates designed to help organize experience, education, skills, and projects.",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
