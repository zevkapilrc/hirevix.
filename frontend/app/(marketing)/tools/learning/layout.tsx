import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Learning Path Tools",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
