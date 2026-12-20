import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/tools/job-search" },
  title: "Job Search Tools",
  description: "Explore job search resources for finding roles and organizing your application process.",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
