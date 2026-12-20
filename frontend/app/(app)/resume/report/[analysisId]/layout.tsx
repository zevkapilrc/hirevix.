import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resume Analysis Report",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
