"use client";

import React from "react";
import { HirevixFooter } from "@/src/components/layout/HirevixFooter";
import { NextBestActionCard, NextBestActionCardProps } from "./NextBestActionCard";
import { Surface } from "@/src/components/ui/Surface";
import { cn } from "@/lib/utils";

export interface MarketingPageProps {
  children: React.ReactNode;
  nextBestAction?: NextBestActionCardProps;
  className?: string;
}

export function MarketingPage({
  children,
  nextBestAction,
  className = "",
}: MarketingPageProps) {
  return (
    <div className={cn("min-h-screen flex flex-col bg-lavender-50/60 dark:bg-ink-950 text-ink-950 dark:text-white bg-noise-grain", className)}>
      <main className="flex-1 w-full">
        {children}

        {nextBestAction && (
          <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
            <NextBestActionCard {...nextBestAction} dark={true} />
          </section>
        )}
      </main>

      <HirevixFooter />
    </div>
  );
}

export default MarketingPage;

