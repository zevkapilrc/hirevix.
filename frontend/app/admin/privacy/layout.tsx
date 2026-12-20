import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Controls · Admin",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
