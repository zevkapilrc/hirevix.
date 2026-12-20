import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Adaptive Missions",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
