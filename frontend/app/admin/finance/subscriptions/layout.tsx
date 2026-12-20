import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Finance Subscriptions · Admin",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
