import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/features/reports" },
  title: "Career Reports",
  description: "Explore career reports that summarize resume, skill, and interview preparation information.",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
