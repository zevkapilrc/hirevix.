"use client";

import { useState, useEffect } from "react";
import { motion, type Variants, AnimatePresence } from "motion/react";
import Heading from "./heading";
import Container from "./container";

function TemplateCard({ variants, children }: { variants: Variants; children: React.ReactNode }) {
  return (
    <motion.div
      variants={variants}
      className="w-full h-[600px] md:h-[800px] border border-white/10 bg-[#0E0709]/80 backdrop-blur-md relative group cursor-crosshair hover:border-[#8A1F38]/40 hover:bg-[#49376F]/10 transition-colors duration-300"
    >
      {/* Corner Accents */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white/40 group-hover:border-[#8A1F38]"></div>
      <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-white/40 group-hover:border-[#8A1F38]"></div>
      <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-white/40 group-hover:border-[#8A1F38]"></div>
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white/40 group-hover:border-[#8A1F38]"></div>

      {children}
    </motion.div>
  );
}

function BrowserMockup({ children, url }: { children: React.ReactNode; url: string }) {
  return (
    <div className="w-full h-full flex flex-col">
      {/* Tech Header */}
      <div className="h-12 border-b border-white/10 bg-white/5 flex items-center px-4 md:px-6 gap-2 md:gap-4 w-full">
        {/* Techy "traffic lights" */}
        <div className="flex gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#8A1F38] shadow-[0_0_6px_#8A1F38]" />
        </div>
        <div className="ml-2 md:ml-4 flex-1 flex justify-center min-w-0">
          <div className="px-2 md:px-4 py-1 text-[10px] md:text-xs border border-white/10 text-white/60 font-mono w-full max-w-[320px] md:w-80 text-center tracking-widest uppercase truncate bg-black/40 rounded">
            {url}
          </div>
        </div>
        <div className="w-6 md:w-10"></div>
      </div>

      <div className="flex-1 w-full flex flex-col items-center justify-center p-3 md:p-6 relative overflow-hidden">
        {/* Technical background grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-size-[24px_24px]"></div>
        {children}
      </div>
    </div>
  );
}

const TEMPLATE_IMAGES = [
  "https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1200&auto=format&fit=crop",
];

export default function TemplateBento() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TEMPLATE_IMAGES.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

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
    <section className="py-24 md:py-32 relative overflow-hidden bg-[#0D0709] font-mono">
      {/* Decorative Technical Borders */}
      <div className="hidden lg:block absolute top-0 left-0 w-full border-t border-white/5" />

      <Container className="relative z-10 mx-auto">
        <motion.div
          className="mb-16 flex flex-col items-start md:items-center text-left md:text-center"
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
            EXECUTIVE TEMPLATES
          </motion.div>
          <motion.div variants={itemVariants}>
            <Heading as="h2" variant="big" className="text-balance text-white font-sans">
              Production Calibrated <span className="text-[#8A1F38]">Templates</span>
            </Heading>
          </motion.div>
          <motion.p
            variants={itemVariants}
            className="mt-6 text-sm text-white/50 text-pretty max-w-2xl font-mono uppercase tracking-widest leading-relaxed"
          >
            Don&apos;t risk rejected submissions.
            <br className="block md:hidden mt-2" /> Single & two-column layouts engineered for both machine scanners and senior hiring managers.
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          <TemplateCard variants={itemVariants}>
            <BrowserMockup url="[ HIREVIX.AI/TEMPLATES/EXECUTIVE ]">
              <div className="flex-1 w-full border border-[#E6E1EC] flex flex-col items-center justify-center bg-[#F7F5F2] relative z-10 overflow-hidden group-hover:border-[#5F4A8B]/50 transition-colors duration-500 rounded-lg">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentIndex}
                    src={TEMPLATE_IMAGES[currentIndex]}
                    initial={{ opacity: 0, scale: 0.98, filter: "blur(4px)" }}
                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0, scale: 1.02, filter: "blur(4px)" }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    className="w-full h-full object-cover object-top"
                    alt={`Template preview ${currentIndex + 1}`}
                  />
                </AnimatePresence>
              </div>

              <div className="mt-3 md:mt-5 relative z-10 w-full overflow-hidden">
                <p className="text-xs md:text-sm font-bold text-[#575163] tracking-[0.2em] uppercase flex flex-wrap justify-center gap-x-3 md:gap-x-6 gap-y-2">
                  <span className="hover:text-[#5F4A8B] transition-colors cursor-pointer">
                    EXECUTIVE ATS
                  </span>
                  <span className="text-[#E6E1EC]">{"//"}</span>
                  <span className="hover:text-[#5F4A8B] transition-colors cursor-pointer">
                    TECH LEAD TWO-COLUMN
                  </span>
                  <span className="text-[#E6E1EC]">{"//"}</span>
                  <span className="hover:text-[#5F4A8B] transition-colors cursor-pointer">
                    RADAR SCORECARD
                  </span>
                  <span className="text-[#E6E1EC]">{"//"}</span>
                  <span className="hover:text-[#8A1F38] transition-colors cursor-pointer">
                    COVER LETTER
                  </span>
                </p>
              </div>
            </BrowserMockup>
          </TemplateCard>
        </motion.div>
      </Container>
    </section>
  );
}
