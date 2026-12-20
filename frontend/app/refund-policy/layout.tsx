import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: "Review the Hirevix refund policy and information about refund requests.",
  alternates: { canonical: "/refund-policy" },
};

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return children;
}
