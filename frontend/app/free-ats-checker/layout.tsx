import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free ATS Checker",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
