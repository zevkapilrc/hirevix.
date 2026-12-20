import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
