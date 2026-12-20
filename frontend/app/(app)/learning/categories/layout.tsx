import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Course Categories",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
