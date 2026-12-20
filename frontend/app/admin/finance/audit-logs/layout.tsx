import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Finance Audit Logs · Admin",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
