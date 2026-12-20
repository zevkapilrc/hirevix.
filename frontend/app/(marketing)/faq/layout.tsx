import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
