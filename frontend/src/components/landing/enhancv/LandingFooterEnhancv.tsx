import React, { useState } from "react";
import Link from "next/link";
import { Globe, ShieldCheck } from "lucide-react";

export function LandingFooterEnhancv() {
  const [selectedLang, setSelectedLang] = useState("English (US)");

  return (
    <footer className="bg-[var(--bg-alt)] border-t border-[var(--hairline)] select-none text-left">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        
        {/* Top Brand + Multi-Column Links */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 lg:gap-12 pb-14 border-b border-[var(--hairline)]">
          
          {/* Brand Col (2 cols on desktop) */}
          <div className="col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2.5 no-underline">
              <div className="w-8 h-8 rounded-full bg-[var(--wine-600)] flex items-center justify-center text-white font-bold text-sm shadow-soft">
                H
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-semibold text-lg tracking-tight text-[var(--text-1)]">
                  HIREVIX
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--wine-500)] inline-block" />
              </div>
            </Link>

            <p className="text-xs text-[var(--text-2)] leading-relaxed max-w-sm m-0">
              Your AI Career Operating System. Deterministic 28-point ATS auditing, verified single-column geometry, and evidence-grounded career tools.
            </p>

            <div className="pt-2 flex items-center gap-3 text-[var(--text-3)]">
              <Link href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--text-1)] transition-colors" aria-label="GitHub">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
              </Link>
              <Link href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--text-1)] transition-colors" aria-label="LinkedIn">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </Link>
              <Link href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--text-1)] transition-colors" aria-label="X / Twitter">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Col 1: Tools and Features */}
          <div className="space-y-3">
            <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[var(--text-1)]">
              Tools &amp; Features
            </div>
            <ul className="space-y-2 text-xs list-none p-0 m-0">
              <li><Link href="/resume-ai" className="text-[var(--text-2)] hover:text-[var(--text-1)] no-underline transition-colors">ATS Analyzer</Link></li>
              <li><Link href="/resume/builder" className="text-[var(--text-2)] hover:text-[var(--text-1)] no-underline transition-colors">Resume Builder</Link></li>
              <li><Link href="/career-path" className="text-[var(--text-2)] hover:text-[var(--text-1)] no-underline transition-colors">Career Radar</Link></li>
              <li><Link href="/jobs" className="text-[var(--text-2)] hover:text-[var(--text-1)] no-underline transition-colors">Job Matching</Link></li>
              <li><Link href="/interview" className="text-[var(--text-2)] hover:text-[var(--text-1)] no-underline transition-colors">STAR Arena</Link></li>
              <li><Link href="/skill-gap" className="text-[var(--text-2)] hover:text-[var(--text-1)] no-underline transition-colors">Skill Gap</Link></li>
            </ul>
          </div>

          {/* Col 2: Resume */}
          <div className="space-y-3">
            <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[var(--text-1)]">
              Resume
            </div>
            <ul className="space-y-2 text-xs list-none p-0 m-0">
              <li><Link href="/templates" className="text-[var(--text-2)] hover:text-[var(--text-1)] no-underline transition-colors">ATS Templates</Link></li>
              <li><Link href="/templates?role=sde" className="text-[var(--text-2)] hover:text-[var(--text-1)] no-underline transition-colors">Tech Examples</Link></li>
              <li><Link href="/templates?role=student" className="text-[var(--text-2)] hover:text-[var(--text-1)] no-underline transition-colors">Fresher Formats</Link></li>
              <li><Link href="/templates?role=executive" className="text-[var(--text-2)] hover:text-[var(--text-1)] no-underline transition-colors">Executive Formats</Link></li>
              <li><Link href="/templates" className="text-[var(--text-2)] hover:text-[var(--text-1)] no-underline transition-colors">LaTeX Alternatives</Link></li>
            </ul>
          </div>

          {/* Col 3: Cover Letters & Resources */}
          <div className="space-y-3">
            <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[var(--text-1)]">
              Resources
            </div>
            <ul className="space-y-2 text-xs list-none p-0 m-0">
              <li><Link href="/resume-ai" className="text-[var(--text-2)] hover:text-[var(--text-1)] no-underline transition-colors">28-Point Audit</Link></li>
              <li><Link href="/resources" className="text-[var(--text-2)] hover:text-[var(--text-1)] no-underline transition-colors">Workday Heuristics</Link></li>
              <li><Link href="/resources" className="text-[var(--text-2)] hover:text-[var(--text-1)] no-underline transition-colors">Taleo OCR Guide</Link></li>
              <li><Link href="/pricing" className="text-[var(--text-2)] hover:text-[var(--text-1)] no-underline transition-colors">Free vs Pro</Link></li>
              <li><Link href="/resources" className="text-[var(--text-2)] hover:text-[var(--text-1)] no-underline transition-colors">Whitepapers</Link></li>
            </ul>
          </div>

          {/* Col 4: Company & Organizations */}
          <div className="space-y-3">
            <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[var(--text-1)]">
              Company
            </div>
            <ul className="space-y-2 text-xs list-none p-0 m-0">
              <li><Link href="/about" className="text-[var(--text-2)] hover:text-[var(--text-1)] no-underline transition-colors">About Us</Link></li>
              <li><Link href="/organizations" className="text-[var(--text-2)] hover:text-[var(--text-1)] no-underline transition-colors">For Universities</Link></li>
              <li><Link href="/privacy" className="text-[var(--text-2)] hover:text-[var(--text-1)] no-underline transition-colors">Privacy &amp; Security</Link></li>
              <li><Link href="/terms" className="text-[var(--text-2)] hover:text-[var(--text-1)] no-underline transition-colors">Terms of Service</Link></li>
              <li><Link href="/contact" className="text-[var(--text-2)] hover:text-[var(--text-1)] no-underline transition-colors">Contact Support</Link></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar: Language Selector UI, Security Badge, Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-3)] font-mono">
          
          <div className="flex items-center gap-2">
            <Globe size={14} strokeWidth={1.5} className="text-[var(--text-2)]" />
            <select
              value={selectedLang}
              onChange={(e) => setSelectedLang(e.target.value)}
              className="bg-[var(--surface)] text-[var(--text-2)] text-xs font-mono py-1 px-2.5 rounded-full border border-[var(--hairline)] focus:outline-none cursor-pointer"
            >
              <option value="English (US)">English (US)</option>
              <option value="English (UK)">English (UK)</option>
              <option value="English (IN)">English (IN)</option>
            </select>
            <span className="ml-2 flex items-center gap-1 text-[var(--status-success)]">
              <ShieldCheck size={13} strokeWidth={1.5} />
              AES-256 Multi-Tenant Isolation
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-[var(--text-1)] no-underline transition-colors">
              Privacy
            </Link>
            <span>&bull;</span>
            <Link href="/terms" className="hover:text-[var(--text-1)] no-underline transition-colors">
              Terms
            </Link>
            <span>&bull;</span>
            <span>&copy; {new Date().getFullYear()} HIREVIX Systems Inc.</span>
          </div>

        </div>

      </div>
    </footer>
  );
}

export default LandingFooterEnhancv;
