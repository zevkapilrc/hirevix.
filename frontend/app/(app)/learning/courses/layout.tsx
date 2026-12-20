import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Explore Courses",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
