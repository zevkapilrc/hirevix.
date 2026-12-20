import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/tools/resume" },
  title: "Resume Tools",
  description: "Explore resume tools for building, reviewing, and preparing application documents.",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
