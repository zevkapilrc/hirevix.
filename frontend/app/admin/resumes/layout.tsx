import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resumes & ATS · Admin",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
