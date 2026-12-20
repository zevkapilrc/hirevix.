import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Subscription Plans",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
