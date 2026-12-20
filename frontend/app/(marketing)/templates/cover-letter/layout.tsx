import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/templates/cover-letter" },
  title: "Cover Letter Templates",
  description: "Browse cover letter templates to organize a clear, role focused job application.",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
