"use client";

import {
  CodeIcon,
  PuzzleIcon,
  PaintBoardIcon,
  Layout01Icon,
} from "hugeicons-react";
import { motion, type Variants } from "motion/react";
import Container from "./container";
import Heading from "./heading";
import {
  PremiumComponent,
  ThemingComponent,
  OpenSourceComponent,
  ProductionReadyComponent,
} from "./feature-visuals";
import { cn } from "@/lib/utils";

function FeatureCard({
  title,
  description,
  descriptionClassName,
  icon: Icon,
  variants,
  className,
  children,
}: {
  title: string;
  description: React.ReactNode;
  descriptionClassName?: string;
  icon: React.ElementType;
  variants: Variants;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <motion.div variants={variants} className={cn("h-full w-full", className)}>
      <div className="group relative h-full w-full border border-white/10 bg-[#0E0709]/80 backdrop-blur-md transition-all duration-300 hover:border-[#8A1F38]/40 hover:bg-[#102844]/10">
        {/* Corner Accents */}
        <div className="absolute top-0 left-0 h-2 w-2 border-t border-l border-white/40 group-hover:border-[#8A1F38]"></div>
        <div className="absolute top-0 right-0 h-2 w-2 border-t border-r border-white/40 group-hover:border-[#8A1F38]"></div>
        <div className="absolute bottom-0 left-0 h-2 w-2 border-b border-l border-white/40 group-hover:border-[#8A1F38]"></div>
        <div className="absolute right-0 bottom-0 h-2 w-2 border-r border-b border-white/40 group-hover:border-[#8A1F38]"></div>

        <div className="relative z-10 flex h-full w-full flex-col items-start justify-center overflow-hidden p-8">
          <div className="mb-6 opacity-80 transition-transform duration-300 group-hover:scale-110">
            <Icon className="text-[#8A1F38] h-8 w-8 drop-shadow-[0_0_8px_rgba(138,31,56,0.6)]" />
          </div>
          <h3 className="text-white mb-3 text-xl font-bold tracking-widest uppercase font-mono">
            {title}
          </h3>
          <p className={cn("text-sm leading-relaxed tracking-wider text-white/50 uppercase font-mono", descriptionClassName)}>
            {description}
          </p>
          {children}
        </div>
      </div>
    </motion.div>
  );
}

export default function Features() {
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
    <section className="bg-[#0D0709] relative overflow-hidden py-24 font-mono md:py-32">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-size-[24px_24px]"></div>

      <Container className="relative z-10 mx-auto">
        <motion.div
          className="mb-16 flex flex-col items-start text-left md:items-center md:text-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div
            variants={itemVariants}
            className="text-[#8A1F38] mb-8 inline-flex items-center text-xs font-bold tracking-widest uppercase"
          >
            <span className="mr-3 opacity-70">{"//"}</span>
            FEATURE BENTO
          </motion.div>
          <motion.div variants={itemVariants}>
            <Heading
              as="h2"
              variant="big"
              className="text-white font-sans text-balance"
            >
              Why choose <span className="text-[#8A1F38]">Hirevix</span> OS?
            </Heading>
          </motion.div>
        </motion.div>

        <motion.div
          className="grid auto-rows-[320px] grid-cols-1 gap-6 lg:grid-cols-5"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {/* Top Left: 100% Deterministic ATS */}
          <FeatureCard
            variants={itemVariants}
            className="lg:col-span-2"
            icon={CodeIcon}
            title="Deterministic ATS"
            description="Built to pass Greenhouse, Lever, and Workday. Precision parsing without hallucinated feedback."
            descriptionClassName="max-w-sm text-pretty"
          >
            <OpenSourceComponent />
          </FeatureCard>

          {/* Top Right: 600+ Diagnostic Rules */}
          <FeatureCard
            variants={itemVariants}
            className="lg:col-span-3"
            icon={PuzzleIcon}
            title="600+ Diagnostic Rules"
            description="Deep static analysis evaluates bullet metrics, impact verbs, section schemas, and typography."
            descriptionClassName="max-w-md text-pretty"
          >
            <PremiumComponent />
          </FeatureCard>

          {/* Bottom Left: Live Career Radar */}
          <FeatureCard
            variants={itemVariants}
            className="lg:col-span-3"
            icon={PaintBoardIcon}
            title="Autonomous Radar"
            description="Realtime JD telemetry maps your market positioning, benchmark salary gaps, and missing technical skills."
            descriptionClassName="max-w-lg text-balance"
          >
            <ThemingComponent />
          </FeatureCard>

          {/* Bottom Right: Executive Ready Templates */}
          <FeatureCard
            variants={itemVariants}
            className="lg:col-span-2"
            icon={Layout01Icon}
            title="Executive Ready"
            description="Export clean, two-column and classic single-column PDFs calibrated for human recruiters and ATS bots."
            descriptionClassName="max-w-xs text-pretty"
          >
            <ProductionReadyComponent />
          </FeatureCard>
        </motion.div>
      </Container>
    </section>
  );
}
