import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resume Analysis Result",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
