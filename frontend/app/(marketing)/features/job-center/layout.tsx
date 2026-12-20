import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/features/job-center" },
  title: "Job Center",
  description: "Explore job discovery and application organization tools available in the Hirevix platform.",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
