import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Application Tracker",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
