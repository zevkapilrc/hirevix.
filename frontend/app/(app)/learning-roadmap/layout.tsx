import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Learning Roadmap",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
