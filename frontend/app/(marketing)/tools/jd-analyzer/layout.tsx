import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/tools/jd-analyzer" },
  title: "JD Analyzer",
  description: "Review job descriptions and identify role requirements with the Hirevix JD analyzer.",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
