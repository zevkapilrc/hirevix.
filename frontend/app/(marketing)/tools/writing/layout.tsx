import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/tools/writing" },
  title: "Career Writing Assistant",
  description: "Explore career writing tools for preparing professional summaries and job application materials.",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
