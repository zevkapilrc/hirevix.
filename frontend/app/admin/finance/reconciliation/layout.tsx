import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reconciliation · Admin",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
