import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Career Copilot",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
