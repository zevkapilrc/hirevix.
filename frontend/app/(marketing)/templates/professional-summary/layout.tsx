import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/templates/professional-summary" },
  title: "Professional Summary Templates",
  description: "Explore professional summary templates for introducing your experience and career focus.",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
