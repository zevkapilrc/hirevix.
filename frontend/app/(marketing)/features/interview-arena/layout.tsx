import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/features/interview-arena" },
  title: "Interview Arena",
  description: "Explore interview practice tools for building confidence across technical and behavioral interviews.",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
