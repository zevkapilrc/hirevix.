import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/refund" },
  title: "Refund Policy",
  description: "Review the Hirevix refund policy and information about refund requests.",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
