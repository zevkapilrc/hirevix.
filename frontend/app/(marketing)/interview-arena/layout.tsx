import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/interview-arena" },
  title: "Interview Preparation",
  description: "Prepare for interviews with Hirevix practice resources for technical, behavioral, and role focused conversations.",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
