"use client";

import { motion, type Variants } from "motion/react";
import Heading from "./heading";
import Container from "./container";
import Checkbox16 from "@/data/contents/components/checkbox/variant-16";
import Switch3 from "@/data/contents/components/switch/variant-3";
import Tabs7 from "@/data/contents/components/tabs/variant-7";
import Breadcrumb7 from "@/data/contents/components/breadcrumb/variant-7";
import { cn } from "@/lib/utils";

function ComponentCard({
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

      <div className="w-full h-full flex flex-col items-center justify-center p-6 relative overflow-hidden text-center">
        <div className="absolute top-6 left-6 z-10">
          <span className="text-white/40 text-[10px] font-mono uppercase tracking-widest group-hover:text-white/80 transition-colors">
            {title}
          </span>
        </div>
        <div className={cn("scale-[0.9] origin-center flex justify-center w-full mt-6", innerClassName)}>
          {children}
        </div>
      </div>
    </motion.div>
  );
}

export default function ComponentsBento() {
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
      <div className="hidden lg:block absolute bottom-0 left-0 w-full border-b border-white/5" />

      <Container className="relative z-10 mx-auto">
        <motion.div
          className="mb-12 flex flex-col items-start md:items-end text-left md:text-right"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center text-xs font-bold text-[#8A1F38] mb-8 tracking-widest uppercase"
          >
            <span className="mr-3 opacity-70 block md:hidden">{"//"}</span>
            MODULAR WORKSPACE UNITS
            <span className="ml-3 opacity-70 hidden md:block">{"//"}</span>
          </motion.div>
          <motion.div variants={itemVariants}>
            <Heading as="h2" variant="big" className="text-balance text-white font-sans text-left md:text-right">
              Career <span className="text-[#8A1F38]">building blocks</span>
            </Heading>
          </motion.div>
          <motion.p
            variants={itemVariants}
            className="mt-6 text-sm text-white/50 text-pretty max-w-lg font-mono uppercase tracking-widest leading-relaxed text-left md:text-right"
          >
            The fundamental architecture of your next career leap.
            Robust, deterministic, and calibrated for modern hiring pipelines.
          </motion.p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6 auto-rows-[240px]"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {/* Top Left - Tabs 7 */}
          <ComponentCard
            title="[ MODULE NAV ]"
            variants={itemVariants}
            className="md:col-span-1"
          >
            <Tabs7 />
          </ComponentCard>

          {/* Top Right - Checkbox 16 */}
          <ComponentCard
            title="[ COMPLIANCE RULE ]"
            variants={itemVariants}
            className="md:col-span-1"
          >
            <Checkbox16 />
          </ComponentCard>

          {/* Bottom Left - Switch 3 */}
          <ComponentCard
            title="[ TELEMETRY STREAM ]"
            variants={itemVariants}
            className="md:col-span-1"
          >
            <Switch3 />
          </ComponentCard>

          {/* Bottom Right - Breadcrumb 7 */}
          <ComponentCard
            title="[ SYSTEM BREADCRUMB ]"
            variants={itemVariants}
            className="md:col-span-1"
          >
            <Breadcrumb7 />
          </ComponentCard>
        </motion.div>
      </Container>
    </section>
  );
}
