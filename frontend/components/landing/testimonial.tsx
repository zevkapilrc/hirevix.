"use client";

import { motion, type Variants } from "motion/react";
import Heading from "./heading";
import Container from "./container";

type Platform = "dm" | "tweet" | "linkedin";

interface Testimonial {
  id: number;
  content: string;
  author: string;
  handle: string;
  avatar: string;
  platform: Platform;
  profileUrl: string;
}

const XIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const DMIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    aria-hidden="true"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
    />
  </svg>
);

const LinkedInIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.64 1.64 0 1 0 0-3.28 1.64 1.64 0 0 0 0 3.28m1.4 9.74v-8.37H5.06v8.37h2.8Z" />
  </svg>
);

const platformConfig: Record<
  Platform,
  { label: string; icon: typeof DMIcon; color: string; bgColor: string }
> = {
  dm: {
    label: "DIRECT FEEDBACK",
    icon: DMIcon,
    color: "text-amber-400",
    bgColor: "bg-amber-500/10 border-amber-500/20",
  },
  tweet: {
    label: "VERIFIED X",
    icon: XIcon,
    color: "text-sky-400",
    bgColor: "bg-sky-500/10 border-sky-500/20",
  },
  linkedin: {
    label: "LINKEDIN VERIFIED",
    icon: LinkedInIcon,
    color: "text-blue-400",
    bgColor: "bg-blue-600/10 border-blue-600/20",
  },
};

const testimonials: Testimonial[] = [
  {
    id: 1,
    content:
      "Hirevix caught 4 missing ATS keywords and fixed my bullet quantification. Interview requests jumped from 1 to 7 within 2 weeks.",
    author: "Arun Sundaram",
    handle: "Staff Engineer @ Stripe",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
    platform: "linkedin",
    profileUrl: "#",
  },
  {
    id: 2,
    content:
      "The ATS telemetry score is brutally honest. Unlike ChatGPT giving polite praise, Hirevix pinpointed exactly where my resume was failing machine filters.",
    author: "Priya Nair",
    handle: "Senior PM @ Microsoft",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop",
    platform: "linkedin",
    profileUrl: "#",
  },
  {
    id: 3,
    content:
      "The Skill Radar feature mapped my transition from Frontend to Fullstack Tech Lead with exact course and bullet recommendations.",
    author: "Marcus Chen",
    handle: "@marcus_dev",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    platform: "tweet",
    profileUrl: "#",
  },
  {
    id: 4,
    content:
      "Went from getting ghosted on Greenhouse to getting an executive screening at Anthropic. The deterministic parser is incredible.",
    author: "Sarah Jenkins",
    handle: "AI Research Engineer",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop",
    platform: "dm",
    profileUrl: "#",
  },
  {
    id: 5,
    content:
      "No generic purple fluff. Just deep engineering polish and actionable career telemetry. Best investment in my job hunt.",
    author: "Karthik Raja",
    handle: "@karthik_swe",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
    platform: "tweet",
    profileUrl: "#",
  },
];

function TestimonialCard({ testimonial: t }: { testimonial: Testimonial }) {
  const platform = platformConfig[t.platform];
  const PlatformIcon = platform.icon;

  return (
    <div className="group relative w-[360px] shrink-0 cursor-crosshair border border-white/10 bg-[#0E0709]/80 backdrop-blur-md transition-all duration-300 hover:border-[#8A1F38]/40 hover:bg-[#49376F]/10 md:w-[450px]">
      {/* Corner Accents */}
      <div className="absolute top-0 left-0 h-2 w-2 border-t border-l border-white/40 group-hover:border-[#8A1F38]" />
      <div className="absolute top-0 right-0 h-2 w-2 border-t border-r border-white/40 group-hover:border-[#8A1F38]" />
      <div className="absolute bottom-0 left-0 h-2 w-2 border-b border-l border-white/40 group-hover:border-[#8A1F38]" />
      <div className="absolute right-0 bottom-0 h-2 w-2 border-r border-b border-white/40 group-hover:border-[#8A1F38]" />

      <div className="flex h-full w-full flex-col p-8 whitespace-normal">
        {/* Platform Badge */}
        <div className="mb-5 flex items-center justify-between">
          <div
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 ${platform.bgColor}`}
          >
            <PlatformIcon className={`h-3 w-3 ${platform.color}`} />
            <span
              className={`text-[10px] font-mono font-bold tracking-widest ${platform.color}`}
            >
              {platform.label}
            </span>
          </div>
          <span className="text-white/30 text-xs font-mono">SYS.VERIFIED</span>
        </div>

        {/* Content */}
        <p className="group-hover:text-white mb-8 grow font-mono text-sm leading-relaxed tracking-wide text-white/80 transition-colors duration-300">
          &quot;{t.content}&quot;
        </p>

        {/* Author Info */}
        <div className="mt-auto flex items-center gap-3 border-t border-white/5 pt-6">
          <div className="group-hover:border-[#8A1F38] relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-white/20 transition-colors duration-300">
            <img
              src={t.avatar}
              alt={t.author}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-bold tracking-widest text-white uppercase font-mono">
              {t.author}
            </span>
            <span className="mt-0.5 text-[10px] tracking-widest text-white/40 font-mono">
              {t.handle}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Testimonial() {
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

  const marqueeItems = [...testimonials, ...testimonials];

  return (
    <section className="bg-[#0B0507] relative overflow-hidden py-24 md:py-32 font-mono">
      {/* Decorative top border */}
      <div className="absolute top-0 left-0 hidden w-full border-t border-white/5 lg:block" />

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
            CANDIDATE INTELLIGENCE
          </motion.div>
          <motion.div variants={itemVariants}>
            <Heading
              as="h2"
              variant="big"
              className="text-white font-sans text-balance"
            >
              Proven in <span className="text-[#8A1F38]">real hiring pipelines</span>
            </Heading>
          </motion.div>
          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-2xl font-mono text-sm leading-relaxed tracking-widest text-pretty text-white/50 uppercase"
          >
            Real feedback from high-conviction job seekers who transformed their resumes and broke through machine ATS filters.
          </motion.p>
        </motion.div>
      </Container>

      {/* Marquee Scroller */}
      <div className="relative mt-8 flex w-full max-w-full overflow-hidden">
        {/* Left/Right Fade Gradients */}
        <div className="from-[#0B0507] pointer-events-none absolute top-0 left-0 z-20 h-full w-32 bg-gradient-to-r to-transparent" />
        <div className="from-[#0B0507] pointer-events-none absolute top-0 right-0 z-20 h-full w-32 bg-gradient-to-l to-transparent" />

        <motion.div
          className="flex gap-6 px-3 whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 35,
          }}
        >
          {marqueeItems.map((t, index) => (
            <TestimonialCard key={`${t.id}-${index}`} testimonial={t} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
