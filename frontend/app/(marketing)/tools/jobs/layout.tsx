import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/tools/jobs" },
  title: "Job Discovery Tools",
  description: "Explore Hirevix tools for discovering roles and managing job search preparation.",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
