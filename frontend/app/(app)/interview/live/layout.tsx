import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Interview Question Bank",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
