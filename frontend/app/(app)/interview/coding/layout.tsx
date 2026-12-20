import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Coding Interview Practice",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
