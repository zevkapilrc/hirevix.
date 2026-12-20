import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/professional-branding" },
  title: "Professional Branding",
  description: "Explore professional branding tools for presenting your career profile and work.",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
