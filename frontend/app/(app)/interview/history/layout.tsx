import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Interview History",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
