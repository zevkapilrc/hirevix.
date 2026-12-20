import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Salary Intelligence",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
