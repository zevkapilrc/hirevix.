import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Job Match Analyzer",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
