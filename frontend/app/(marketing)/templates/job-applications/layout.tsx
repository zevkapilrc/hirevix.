import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/templates/job-applications" },
  title: "Job Application Templates",
  description: "Browse templates for organizing job applications and preparing supporting materials.",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
