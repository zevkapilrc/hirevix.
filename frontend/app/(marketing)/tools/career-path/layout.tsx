import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/tools/career-path" },
  title: "Career Path Explorer",
  description: "Explore career path resources for comparing role directions and planning skill development.",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
