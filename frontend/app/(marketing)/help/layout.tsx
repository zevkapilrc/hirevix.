import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/help" },
  title: "Help Center",
  description: "Get help using Hirevix resume, career planning, job search, learning, and interview preparation tools.",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
