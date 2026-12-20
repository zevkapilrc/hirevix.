import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/pricing" },
  title: "Pricing",
  description: "Compare Hirevix plans for resume building, ATS diagnostics, interview practice, career planning, learning, and job search tools.",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
