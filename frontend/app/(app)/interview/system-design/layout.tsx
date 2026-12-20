import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "System Design Interviews",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
