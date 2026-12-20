import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/templates/professional-branding" },
  title: "Professional Branding Templates",
  description: "Browse professional branding templates for presenting your career profile and work.",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
