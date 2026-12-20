import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Helix AI Copilot",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
