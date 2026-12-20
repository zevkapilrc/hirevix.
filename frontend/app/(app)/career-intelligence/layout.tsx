import type { Metadata } from "next";
import CareerIntelligenceLayoutClient from "./CareerIntelligenceLayoutClient";

export const metadata: Metadata = {
  title: {
    default: "Career Intelligence",
    template: "%s — Hirevix",
  },
};

export default function CareerIntelligenceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <CareerIntelligenceLayoutClient>{children}</CareerIntelligenceLayoutClient>
  );
}
