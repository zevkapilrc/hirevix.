import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI & Plan Usage",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
