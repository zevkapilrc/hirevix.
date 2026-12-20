import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Resumes",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
