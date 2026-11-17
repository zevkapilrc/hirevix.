import Link from "next/link";
import {
  ArrowUpRight01Icon,
  NewTwitterIcon,
  GithubIcon,
  DiscordIcon,
} from "hugeicons-react";
import { cn } from "@/lib/utils";
import LogoIcon from "@/assets/logo-icon";

function Crosshair({ position }: { position: "top-left" | "top-right" | "bottom-left" | "bottom-right" }) {
  const isTop = position.startsWith("top");
  const isLeft = position.endsWith("left");

  return (
    <div
      className={cn(
        "pointer-events-none absolute h-8 w-8",
        isTop ? "top-0" : "bottom-0",
        isLeft ? "left-0" : "right-0"
      )}
    >
      <div
        className={cn(
          "absolute h-full w-px bg-white/10",
          isTop ? "top-0" : "bottom-0",
          isLeft ? "left-4" : "right-4"
        )}
      />
      <div
        className={cn(
          "absolute h-px w-full bg-white/10",
          isTop ? "top-4" : "bottom-4",
          isLeft ? "left-0" : "right-0"
        )}
      />
    </div>
  );
}

function FooterLinkColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="text-[#8A1F38] mb-1 flex gap-2 font-mono text-xs tracking-widest font-bold">
        <span className="opacity-70">{"//"}</span> {title}
      </div>
      {children}
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="text-sm text-white/50 transition-colors hover:text-white font-mono">
      {children}
    </Link>
  );
}

function SocialLink({ href, icon: Icon }: { href: string; icon: React.ElementType }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="flex h-8 w-8 items-center justify-center border border-white/10 bg-white/[0.02] text-white/50 transition-all hover:border-[#8A1F38]/50 hover:text-white hover:bg-[#102844]/20 rounded"
    >
      <Icon className="h-4 w-4" />
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#090305] text-white relative mt-24 overflow-hidden border-t border-white/5 font-mono">
      {/* Decorative Technical Crosshairs */}
      <Crosshair position="top-left" />
      <Crosshair position="top-right" />

      <div className="relative z-10 container mx-auto px-4 pt-20 pb-12 md:px-8 lg:px-12 xl:px-16">
        {/* Top Grid */}
        <div className="relative grid grid-cols-1 gap-12 border-b border-white/5 pb-16 lg:grid-cols-12 lg:gap-8">
          {/* Left Side: Brand & Mission */}
          <div className="flex flex-col items-start pr-0 lg:col-span-5 lg:pr-8">
            <div className="text-[#8A1F38] mb-6 flex items-center gap-2 font-mono text-xs tracking-widest font-bold">
              <span className="opacity-70">{"//"}</span> HIREVIX CAREER OS
            </div>
            <h3 className="mb-6 font-sans text-3xl font-bold tracking-tight text-balance md:text-5xl text-white">
              Know your <br className="hidden lg:block" /> next move.
            </h3>
            <p className="mb-8 max-w-md text-sm leading-relaxed text-pretty text-white/50">
              Hirevix is the autonomous AI Career Operating System—engineered with deterministic ATS validation, live market skill radar, and executive-grade polish.
            </p>

            <Link
              href="/resume/analyze"
              className="text-white bg-[#102844] hover:bg-[#8A1F38] inline-flex w-fit items-center justify-center px-8 py-3.5 text-xs font-bold tracking-widest uppercase transition-all active:scale-[0.96] rounded border border-[#8A1F38]/50 shadow-[0_0_15px_rgba(101,0,21,0.5)]"
            >
              Analyze Resume <ArrowUpRight01Icon className="ml-2 h-4 w-4" />
            </Link>
          </div>

          {/* Right Side: Links */}
          <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:col-span-7 lg:pl-8">
            <FooterLinkColumn title="PRODUCT">
              <FooterLink href="/resume/analyze">ATS Analyzer</FooterLink>
              <FooterLink href="/resume">Resume Builder</FooterLink>
              <FooterLink href="/career-compass">Skill Radar</FooterLink>
              <FooterLink href="/jobs">Job Matches</FooterLink>
            </FooterLinkColumn>

            <FooterLinkColumn title="INTELLIGENCE">
              <FooterLink href="/resume/analyze">Greenhouse Parser</FooterLink>
              <FooterLink href="/resume/analyze">Lever Diagnostics</FooterLink>
              <FooterLink href="/resume/analyze">Workday Formatting</FooterLink>
              <FooterLink href="/pricing">Enterprise Plans</FooterLink>
            </FooterLinkColumn>

            <FooterLinkColumn title="SYSTEM">
              <FooterLink href="/privacy">Privacy Policy</FooterLink>
              <FooterLink href="/terms">Terms of Service</FooterLink>
              <FooterLink href="/support">Support Desk</FooterLink>
            </FooterLinkColumn>
          </div>

          {/* Vertical divider line for desktop */}
          <div className="absolute top-0 bottom-0 left-[41.666%] hidden w-px bg-white/5 lg:block" />
        </div>

        {/* Middle Section (Telemetry Strip) */}
        <div className="relative flex flex-col items-center justify-between gap-6 overflow-hidden border-b border-white/5 py-6 md:flex-row">
          <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.04)_1px,transparent_1px)] bg-size-[16px_16px]" />
          <div className="relative z-10 flex w-full flex-col items-center justify-between gap-6 px-2 md:flex-row">
            <div className="flex items-center gap-3">
              <div className="bg-[#8A1F38] h-2 w-2 animate-pulse rounded-full shadow-[0_0_8px_rgba(138,31,56,0.8)]" />
              <span className="text-[#8A1F38] font-mono text-xs tracking-widest uppercase font-bold">
                ENGINEERED FOR HIGH-CONVICTION CAREERS
              </span>
            </div>

            {/* Loading bar graphic in Burgundy */}
            <div className="hidden items-center gap-[2px] opacity-80 lg:flex">
              {[...Array(30)].map((_, i) => (
                <div
                  key={i}
                  className={cn(
                    "h-4 w-1.5 transition-colors rounded-[1px]",
                    i < 14 ? "bg-[#8A1F38] shadow-[0_0_6px_rgba(138,31,56,0.6)]" : "bg-white/10"
                  )}
                />
              ))}
            </div>

            <div className="text-[#8A1F38] font-mono text-xs tracking-widest">
              {"[ HIREVIX TELEMETRY v3.4 ]"}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col items-start justify-between gap-8 pt-12 xl:flex-row xl:items-center">
          <div className="flex w-full flex-col gap-8 md:flex-row md:items-center md:gap-12 xl:w-auto">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="group relative flex h-8 w-8 items-center justify-center">
                <LogoIcon className="text-[#8A1F38] h-full w-full" />
              </div>
              <span className="font-mono text-base font-bold tracking-wider text-white">
                HIREVIX
              </span>
            </div>

            <div className="hidden flex-col border-l border-white/10 pl-8 md:flex">
              <span className="text-xs tracking-widest text-white/40">
                Your AI Career Operating System.
              </span>
              <span className="text-xs tracking-widest text-[#8A1F38]">
                Fast. Deterministic. Technical.
              </span>
            </div>
          </div>

          <div className="flex w-full flex-col items-start justify-between gap-4 text-xs tracking-widest text-white/40 uppercase md:flex-row md:items-center md:gap-16 xl:w-auto xl:justify-end">
            <div className="flex flex-col gap-1">
              <span>&copy; {new Date().getFullYear()} HIREVIX AI.</span>
              <span>All rights reserved.</span>
            </div>
            <div className="flex gap-4 md:gap-6">
              <Link href="/privacy" className="transition-colors hover:text-white">
                Privacy
              </Link>
              <Link href="/terms" className="transition-colors hover:text-white">
                Terms
              </Link>
            </div>
          </div>

          <div className="flex w-full flex-col items-start gap-3 xl:w-auto xl:items-end">
            <div className="text-[#8A1F38] flex items-center gap-2 font-mono text-xs tracking-widest font-bold">
              <span className="opacity-70">{"//"}</span> NETWORK
            </div>
            <div className="flex items-center gap-4">
              <SocialLink href="https://x.com" icon={NewTwitterIcon} />
              <SocialLink href="https://github.com" icon={GithubIcon} />
              <SocialLink href="#" icon={DiscordIcon} />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Decorative Crosshairs */}
      <Crosshair position="bottom-left" />
      <Crosshair position="bottom-right" />
    </footer>
  );
}
