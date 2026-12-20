import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/features/resume-intelligence" },
  title: "Resume Intelligence",
  description: "Explore resume tools for structured review, ATS diagnostics, and evidence grounded improvements.",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
