"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { GithubIcon, NewTwitterIcon, Menu01Icon, Cancel01Icon } from "hugeicons-react";
import { cn } from "@/lib/utils";
import LogoIcon from "@/assets/logo-icon";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
        scrolled
          ? "bg-[#FFFAF4]/95 backdrop-blur-md border-[#E8DDE3] shadow-[0_4px_24px_-4px_rgba(55,25,49,0.06)] py-3"
          : "bg-[#FFFAF4]/80 backdrop-blur-sm border-[#E8DDE3]/70 py-4"
      )}
    >
      <div className="container mx-auto px-4 md:px-8 lg:px-12 xl:px-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-8 h-8 flex items-center justify-center relative transition-transform duration-300 group-hover:scale-105">
            <LogoIcon className="w-full h-full text-[#371931]" />
          </div>
          <div className="flex flex-col">
            <span className="font-mono font-bold text-sm tracking-widest uppercase text-[#29232A]">
              HIREVIX
            </span>
            <span className="font-mono text-[9px] tracking-wider text-[#6F626B] uppercase">
              AI CAREER OS
            </span>
          </div>
        </Link>

        {/* Center Nav Links */}
        <nav className="hidden lg:flex items-center gap-8 font-mono text-xs uppercase tracking-widest text-[#6F626B]">
          <Link href="/resume/analyze" className="hover:text-[#371931] transition-colors">
            ATS Engine
          </Link>
          <Link href="/resume" className="hover:text-[#371931] transition-colors">
            Resume Builder
          </Link>
          <Link href="/career-compass" className="hover:text-[#371931] transition-colors">
            Radar
          </Link>
          <Link href="/jobs" className="hover:text-[#371931] transition-colors">
            Jobs
          </Link>
        </nav>

        {/* Right side */}
        <div className="hidden md:flex items-center gap-4">
          <div className="flex items-center gap-2">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center h-10 w-10 border border-[#E8DDE3] bg-[#FFFAF4] text-[#6F626B] hover:text-[#371931] hover:bg-[#F1E7EF] transition-all rounded"
              aria-label="GitHub"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center h-10 w-10 border border-[#E8DDE3] bg-[#FFFAF4] text-[#6F626B] hover:text-[#371931] hover:bg-[#F1E7EF] transition-all rounded"
              aria-label="Twitter"
            >
              <NewTwitterIcon className="w-4 h-4" />
            </a>
          </div>
          <Link
            href="/resume/analyze"
            className="flex items-center h-10 bg-[#371931] hover:bg-[#492440] active:bg-[#281323] text-white font-mono font-bold tracking-widest uppercase px-6 text-xs transition-all active:scale-[0.96] rounded shadow-xs border border-[#281323]/25"
          >
            Launch System
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="flex md:hidden items-center gap-4">
          <button
            className="text-[#29232A] p-1"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <Cancel01Icon className="w-6 h-6" /> : <Menu01Icon className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-[#FFFAF4]/98 border-b border-[#E8DDE3] shadow-2xl p-6 flex flex-col gap-4 backdrop-blur-xl">
          <nav className="flex flex-col gap-3 font-mono text-xs uppercase tracking-widest text-[#29232A]">
            <Link
              href="/resume/analyze"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-[#371931] transition-colors py-2 border-b border-[#E8DDE3]"
            >
              ATS Engine
            </Link>
            <Link
              href="/resume"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-[#371931] transition-colors py-2 border-b border-[#E8DDE3]"
            >
              Resume Builder
            </Link>
            <Link
              href="/career-compass"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-[#371931] transition-colors py-2 border-b border-[#E8DDE3]"
            >
              Skill Radar
            </Link>
          </nav>
          <div className="flex items-center justify-center gap-6 p-3 border-t border-[#E8DDE3] mt-2">
            <a href="https://github.com" className="text-[#6F626B] hover:text-[#371931]">
              <GithubIcon className="w-5 h-5" />
            </a>
            <a href="https://x.com" className="text-[#6F626B] hover:text-[#371931]">
              <NewTwitterIcon className="w-5 h-5" />
            </a>
          </div>
          <Link
            href="/resume/analyze"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full text-center bg-[#371931] hover:bg-[#492440] active:bg-[#281323] text-white font-mono font-bold tracking-widest uppercase px-4 py-3 text-xs transition-colors rounded shadow-xs border border-[#281323]/25"
          >
            Launch System
          </Link>
        </div>
      )}
    </header>
  );
}
