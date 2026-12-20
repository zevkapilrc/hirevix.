import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Interview Skill Quiz",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
