import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/tools/linkedin-summary" },
  title: "LinkedIn Summary Generator",
  description: "Prepare a professional LinkedIn summary with a tool grounded in the information you provide.",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
