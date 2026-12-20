import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/features/learning-path" },
  title: "Learning Path",
  description: "Explore learning path tools for organizing skills and career focused learning goals.",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
