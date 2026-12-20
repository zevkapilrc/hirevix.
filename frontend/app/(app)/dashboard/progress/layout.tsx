import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Learning & Career Progress",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
