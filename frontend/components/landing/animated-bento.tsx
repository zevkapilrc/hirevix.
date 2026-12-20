"use client";

import { useState } from "react";
import { motion, type Variants } from "motion/react";
import Heading from "./heading";
import Container from "./container";
import { SelectAIAgent } from "@/data/contents/animated-components/select-ai-agent/original";
import { MorphingButton } from "@/data/contents/animated-components/morphing-button/original";
import { KnobSlider } from "@/data/contents/animated-components/knob-slider/original";
import { CarouselSlider } from "@/data/contents/animated-components/carousel-slider/original";
import { cn } from "@/lib/utils";

import { HugeiconsIcon } from "@hugeicons/react";
import {
  ChatGptIcon,
  ClaudeIcon,
  GoogleGeminiIcon,
} from "@hugeicons/core-free-icons";

const slides = [
  { id: 1, img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop" },
  { id: 2, img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop" },
  { id: 3, img: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=600&auto=format&fit=crop" },
  { id: 4, img: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=600&auto=format&fit=crop" },
  { id: 5, img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=600&auto=format&fit=crop" },
  { id: 6, img: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=600&auto=format&fit=crop" },
];

const AGENTS = [
  {
    id: "chatgpt",
    name: "ChatGPT-4o",
    icon: (
      <HugeiconsIcon
        icon={ChatGptIcon}
        size={24}
        color="#10a37f"
        strokeWidth={1.5}
      />
    ),
  },
  {
    id: "gemini",
    name: "Gemini Pro",
    icon: (
      <HugeiconsIcon
        icon={GoogleGeminiIcon}
        size={24}
        color="#4285f4"
        strokeWidth={1.5}
      />
    ),
  },
  {
    id: "claude",
    name: "Claude 3.5",
    icon: (
      <HugeiconsIcon
        icon={ClaudeIcon}
        size={24}
        color="#D97757"
        strokeWidth={1.5}
      />
    ),
  },
];

function FeatureCard({
  title,
  variants,
  className,
  innerClassName,
  children,
}: {
  title: string;
  variants: Variants;
  className?: string;
  innerClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      variants={variants}
      className={cn(
        "h-full w-full relative border border-white/10 bg-[#0E0709]/80 backdrop-blur-md group hover:border-[#8A1F38]/40 hover:bg-[#49376F]/10 transition-colors duration-300",
        className
      )}
    >
      {/* Corner Accents */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white/40 group-hover:border-[#8A1F38]"></div>
      <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-white/40 group-hover:border-[#8A1F38]"></div>
      <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-white/40 group-hover:border-[#8A1F38]"></div>
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white/40 group-hover:border-[#8A1F38]"></div>

      <div className="w-full h-full flex flex-col items-center justify-center p-6 relative overflow-hidden">
        <div className="absolute top-6 left-6 z-10">
          <span className="text-white/40 text-[10px] font-mono uppercase tracking-widest group-hover:text-white/80 transition-colors">
            {title}
          </span>
        </div>
        <div className={cn("origin-center flex justify-center w-full", innerClassName)}>
          {children}
        </div>
      </div>
    </motion.div>
  );
}

export default function AnimatedBento() {
  const [knobValue, setKnobValue] = useState(88);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.2, 0, 0, 1] },
    },
  };

  return (
    <section className="py-24 md:py-32 relative overflow-hidden bg-[#0A0406] font-mono">
      {/* Decorative Technical Borders */}
      <div className="hidden lg:block absolute top-0 left-0 w-full border-t border-white/5" />

      <Container className="relative z-10 mx-auto">
        <motion.div
          className="mb-12 flex flex-col items-start md:items-center text-left md:text-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center text-xs font-bold text-[#8A1F38] mb-8 tracking-widest uppercase"
          >
            <span className="mr-3 opacity-70">{"//"}</span>
            MICRO-INTERACTIONS
          </motion.div>
          <motion.div variants={itemVariants}>
            <Heading as="h2" variant="big" className="text-balance text-white font-sans">
              Interactions that <span className="text-[#8A1F38]">empower</span>
            </Heading>
          </motion.div>
          <motion.p
            variants={itemVariants}
            className="mt-6 text-sm text-white/50 text-pretty max-w-2xl font-mono uppercase tracking-widest"
          >
            Autonomous intelligence widgets for the modern job hunt.
            <br className="block md:hidden mt-2" /> Live ATS feedback, interactive score dials, and instant AI agents.
          </motion.p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[420px]"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
        >
          {/* Top Left: AI Agent Selector */}
          <FeatureCard
            title="[ AI MODEL ORCHESTRATION ]"
            variants={itemVariants}
            className="md:col-span-1 lg:col-span-2"
            innerClassName="scale-[0.8] md:scale-[0.9] mt-6"
          >
            <SelectAIAgent agents={AGENTS} />
          </FeatureCard>

          {/* Top Right: Morphing Button */}
          <FeatureCard
            title="[ AUTONOMOUS ACTION ]"
            variants={itemVariants}
            className="md:col-span-1"
            innerClassName="scale-[0.8] mt-6"
          >
            <MorphingButton
              buttonText="Optimize Resume"
              onSubmit={() => console.log("Optimize trigger")}
            />
          </FeatureCard>

          {/* Bottom Left: Knob Slider */}
          <FeatureCard
            title="[ ATS SCORE TELEMETRY ]"
            variants={itemVariants}
            className="md:col-span-1"
            innerClassName="scale-[0.8] md:scale-[0.9] mt-6"
          >
            <KnobSlider
              value={knobValue}
              onChange={setKnobValue}
              min={0}
              max={100}
              size={220}
            />
          </FeatureCard>

          {/* Bottom Middle: Telemetry Stat in Velvet Burgundy */}
          <motion.div
            key="card-100"
            variants={itemVariants}
            className="hidden lg:block lg:col-span-1 h-full w-full relative border border-[#8A1F38]/30 bg-[#000000]/15 backdrop-blur-sm group hover:border-[#8A1F38]/60 transition-colors"
          >
            {/* Corner Accents - Burgundy Colored */}
            <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#8A1F38]"></div>
            <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-[#8A1F38]"></div>
            <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-[#8A1F38]"></div>
            <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-[#8A1F38]"></div>

            <div className="w-full h-full flex flex-col items-center justify-center p-6 relative overflow-hidden">
              {/* Decorative radial background grid in Burgundy */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(138,31,56,0.18)_1px,transparent_1px)] bg-size-[12px_12px] opacity-40 group-hover:opacity-70 transition-opacity duration-500"></div>

              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="text-5xl lg:text-6xl font-bold text-white tracking-tighter tabular-nums mb-3 font-mono">
                  600+
                </div>
                <div className="text-[#8A1F38] font-bold tracking-widest uppercase text-xs">
                  DIAGNOSTIC CHECKS
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bottom Right: Carousel Slider */}
          <FeatureCard
            title="[ EXECUTIVE PREVIEWS ]"
            variants={itemVariants}
            className="md:col-span-1 lg:col-span-1"
            innerClassName="scale-[0.8] mt-6"
          >
            <CarouselSlider slides={slides} />
          </FeatureCard>
        </motion.div>
      </Container>
    </section>
  );
}
