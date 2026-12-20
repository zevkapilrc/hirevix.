import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/tools/learning" },
  title: "Learning Path Tools",
  description: "Explore learning resources for organizing skills development around your career goals.",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
