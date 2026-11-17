"use client";

import { useEffect, useRef } from "react";
import {
  CubeIcon,
  MagicWand01Icon,
  Layout01Icon,
  Copy01Icon,
} from "hugeicons-react";
import { motion, useInView, animate, type Variants } from "motion/react";
import Container from "./container";
import Heading from "./heading";
import { cn } from "@/lib/utils";

const statsData = [
  {
    id: 1,
    value: "98%",
    label: "ATS Pass Rate",
    icon: <CubeIcon className="text-[#8A1F38] h-6 w-6" />,
  },
  {
    id: 2,
    value: "600+",
    label: "Diagnostic Rules",
    icon: <MagicWand01Icon className="text-[#8A1F38] h-6 w-6" />,
  },
  {
    id: 3,
    value: "45+",
    label: "Career Paths",
    icon: <Layout01Icon className="text-[#8A1F38] h-6 w-6" />,
  },
  {
    id: 4,
    value: "10+",
    label: "Executive Templates",
    icon: <Copy01Icon className="text-[#8A1F38] h-6 w-6" />,
  },
];

function CountingNumber({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const numMatch = value.match(/\d+/);
  const number = numMatch ? parseInt(numMatch[0], 10) : 0;
  const suffix = value.replace(/\d+/g, "");

  useEffect(() => {
    if (isInView && ref.current) {
      const controls = animate(0, number, {
        duration: 2.2,
        ease: [0.16, 1, 0.3, 1],
        onUpdate: (latest) => {
          if (ref.current) {
            ref.current.textContent = Math.floor(latest).toString();
          }
        },
      });
      return controls.stop;
    }
  }, [isInView, number]);

  return (
    <span className="tabular-nums">
      <span ref={ref}>0</span>
      {suffix}
    </span>
  );
}

function Crosshair({ position }: { position: "top-left" | "top-right" | "bottom-left" | "bottom-right" }) {
  const isTop = position.startsWith("top");
  const isLeft = position.endsWith("left");

  return (
    <div
      className={cn(
        "absolute z-10 hidden h-4 w-4 lg:block",
        isTop ? "top-0 -translate-y-1/2" : "bottom-0 translate-y-1/2",
        isLeft ? "left-8 -translate-x-1/2 md:left-16" : "right-8 translate-x-1/2 md:right-16"
      )}
    >
      <div className="absolute top-1/2 right-0 left-0 h-px bg-[#8A1F38]/40" />
      <div className="absolute top-0 bottom-0 left-1/2 w-px bg-[#8A1F38]/40" />
    </div>
  );
}

function StatCard({ stat, variants }: { stat: (typeof statsData)[0]; variants: Variants }) {
  return (
    <motion.div
      variants={variants}
      className="group relative border border-white/10 bg-[#0E0709]/90 backdrop-blur-md transition-all duration-300 hover:border-[#8A1F38]/50 hover:bg-[#102844]/10"
    >
      {/* Corner Accents on the box */}
      <div className="absolute top-0 left-0 h-2 w-2 border-t border-l border-white/40 group-hover:border-[#8A1F38]"></div>
      <div className="absolute top-0 right-0 h-2 w-2 border-t border-r border-white/40 group-hover:border-[#8A1F38]"></div>
      <div className="absolute bottom-0 left-0 h-2 w-2 border-b border-l border-white/40 group-hover:border-[#8A1F38]"></div>
      <div className="absolute right-0 bottom-0 h-2 w-2 border-r border-b border-white/40 group-hover:border-[#8A1F38]"></div>

      <div className="flex h-full w-full flex-col items-center justify-center p-10 text-center">
        <div className="mb-6 opacity-90 transition-transform duration-300 group-hover:scale-110 drop-shadow-[0_0_8px_rgba(138,31,56,0.6)]">
          {stat.icon}
        </div>
        <div className="text-white mb-3 font-mono text-4xl font-bold tracking-tight tabular-nums lg:text-5xl">
          <CountingNumber value={stat.value} />
        </div>
        <div className="text-xs font-bold tracking-widest text-white/50 uppercase font-mono">
          {stat.label}
        </div>
      </div>
    </motion.div>
  );
}

export default function Stats() {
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
    <section className="bg-[#0B0507] relative w-full overflow-hidden py-24 font-mono md:py-32">
      {/* Decorative Technical Borders */}
      <div className="absolute top-0 left-0 hidden w-full border-t border-white/5 lg:block" />
      <div className="absolute bottom-0 left-0 hidden w-full border-b border-white/5 lg:block" />
      <div className="absolute top-0 bottom-0 left-8 hidden w-px bg-white/5 md:left-16 lg:block"></div>
      <div className="absolute top-0 right-8 bottom-0 hidden w-px bg-white/5 md:right-16 lg:block"></div>

      {/* Crosshairs at intersections */}
      <Crosshair position="top-left" />
      <Crosshair position="top-right" />
      <Crosshair position="bottom-left" />
      <Crosshair position="bottom-right" />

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
            TELEMETRY BENCHMARK
          </motion.div>
          <motion.div variants={itemVariants}>
            <Heading
              as="h2"
              variant="big"
              className="text-white font-sans text-balance"
            >
              Enterprise Validation <br />
              to <span className="text-[#8A1F38]">maximize conviction</span>
            </Heading>
          </motion.div>
          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-2xl font-mono text-sm tracking-widest text-pretty text-white/50 uppercase"
          >
            Deterministic resume parsing. Unflinching ATS keyword matching.
            <br className="mt-2 block md:hidden" /> Hirevix eliminates guesswork from your career trajectory.
          </motion.p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {statsData.map((stat) => (
            <StatCard key={stat.id} stat={stat} variants={itemVariants} />
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
