"use client";

import React, { useState, useRef, useCallback } from "react";
import { Sliders } from "lucide-react";

export default function HomepageBeforeAfter() {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percent = Math.max(10, Math.min(90, (x / rect.width) * 100));
    setSliderPos(percent);
  }, []);

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging.current) {
      handleMove(e.clientX);
    }
  };

  return (
    <section className="py-20 lg:py-24 bg-[var(--bg)] border-b border-[var(--hairline)] select-none">
      <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-14 lg:mb-16">
          <span className="text-xs font-mono font-medium tracking-wide text-[var(--wine-800)] bg-[var(--wine-50)] px-3.5 py-1 rounded-full border border-[var(--hairline)] inline-block mb-3">
            Real document transformation
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[var(--text-1)] tracking-tight leading-[1.15] mb-4">
            See the difference deterministic auditing makes.
          </h2>
          <p className="text-base sm:text-lg text-[var(--text-2)] leading-relaxed">
            Drag the slider to compare an unoptimized draft with our ATS-calibrated, recruiter-ready resume.
          </p>
        </div>

        {/* Draggable Slider Container */}
        <div className="max-w-4xl mx-auto mb-12">
          <div
            ref={containerRef}
            onMouseDown={() => (isDragging.current = true)}
            onMouseUp={() => (isDragging.current = false)}
            onMouseLeave={() => (isDragging.current = false)}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
            className="relative w-full h-[470px] sm:h-[490px] rounded-[24px] overflow-hidden border border-[var(--hairline)] shadow-soft cursor-ew-resize bg-[var(--surface)]"
          >
            {/* ── BEFORE RESUME (Left Side / Base layer) ── */}
            <div className="absolute inset-0 p-6 sm:p-8 bg-[var(--surface-alt)] text-left overflow-hidden">
              <div className="max-w-xl mx-auto opacity-75">
                {/* Header with Score 42 badge */}
                <div className="flex items-center justify-between border-b border-[var(--status-danger)]/20 pb-3 mb-4">
                  <div>
                    <h3 className="text-base font-medium text-[var(--text-2)] m-0 line-through">
                      Alex K. &bull; Software Engineer
                    </h3>
                    <p className="font-mono text-[11px] text-[var(--text-3)] m-0">alex@mail.com &bull; Chennai</p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[var(--status-danger-bg)] text-[var(--status-danger)] text-xs font-mono font-medium border border-[var(--status-danger)]/20">
                    ATS score: 42 (Poor)
                  </span>
                </div>

                <div className="space-y-4 text-xs text-[var(--text-2)]">
                  <div>
                    <div className="font-mono font-medium text-[var(--text-1)] uppercase text-[10px] tracking-wider mb-1">
                      Summary
                    </div>
                    <p className="m-0 leading-relaxed text-[var(--text-3)] italic">
                      Hardworking software engineer looking for a challenging role in tech. Good team player with knowledge of programming languages.
                    </p>
                  </div>

                  <div>
                    <div className="font-mono font-medium text-[var(--text-1)] uppercase text-[10px] tracking-wider mb-1">
                      Experience
                    </div>
                    <div className="space-y-2">
                      <div>
                        <div className="font-medium text-[var(--text-1)]">Junior Developer &bull; Tech Solutions</div>
                        <ul className="list-disc list-inside space-y-1 text-[var(--text-3)] mt-1">
                          <li>Responsible for working on company website bug fixes.</li>
                          <li>Assisted team members with daily software tasks and meetings.</li>
                          <li>Handled database updates when needed.</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="font-mono font-medium text-[var(--text-1)] uppercase text-[10px] tracking-wider mb-1">
                      Skills
                    </div>
                    <p className="text-[var(--text-3)] m-0">Coding, HTML, Java, Teamwork, Microsoft Office</p>
                  </div>
                </div>
              </div>
            </div>

            {/* ── AFTER RESUME (Right Side / Clipped overlay) ── */}
            <div
              className="absolute inset-0 p-6 sm:p-8 bg-[var(--surface)] text-left overflow-hidden border-l border-[var(--status-success)]/40 shadow-soft"
              style={{
                clipPath: `inset(0 0 0 ${sliderPos}%)`,
              }}
            >
              <div className="max-w-xl mx-auto">
                {/* Header with Score 88 badge */}
                <div className="flex items-center justify-between border-b border-[var(--status-success)]/20 pb-3 mb-4">
                  <div>
                    <h3 className="text-base font-semibold text-[var(--text-1)] m-0">
                      Alex Kumar &bull; Full Stack Software Engineer
                    </h3>
                    <p className="font-mono text-[11px] font-medium text-[var(--wine-700)] m-0">
                      github.com/alexk &bull; linkedin.com/in/alexk &bull; Bengaluru
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[var(--status-success-bg)] text-[var(--status-success)] text-xs font-mono font-medium border border-[var(--status-success)]/20">
                    ATS score: 88 (Excellent)
                  </span>
                </div>

                <div className="space-y-4 text-xs text-[var(--text-1)]">
                  <div>
                    <div className="font-mono font-medium text-[var(--text-1)] uppercase text-[10px] tracking-wider mb-1">
                      Professional summary
                    </div>
                    <p className="m-0 leading-relaxed text-[var(--text-2)]">
                      Full Stack Engineer with 2+ years scaling React, TypeScript, and Node.js microservices. Optimized query execution times by 42% across 150,000 monthly transactions.
                    </p>
                  </div>

                  <div>
                    <div className="font-mono font-medium text-[var(--text-1)] uppercase text-[10px] tracking-wider mb-1">
                      Quantified experience
                    </div>
                    <div className="space-y-2">
                      <div>
                        <div className="flex justify-between font-medium text-[var(--text-1)]">
                          <span>Software Engineer &bull; Razorpay Tech</span>
                          <span className="font-mono text-[var(--text-3)] text-[11px]">2022 to Present</span>
                        </div>
                        <ul className="list-disc list-inside space-y-1 text-[var(--text-2)] mt-1">
                          <li>Architected WebSocket push notifications, cutting checkout latency by 38%.</li>
                          <li>Engineered PostgreSQL indexing pipelines handling ₹14M in daily volume.</li>
                          <li>Introduced automated CI/CD unit testing, boosting code coverage to 92%.</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="font-mono font-medium text-[var(--text-1)] uppercase text-[10px] tracking-wider mb-1">
                      ATS verified tech stack
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {["React", "TypeScript", "Next.js", "PostgreSQL", "Docker", "AWS", "Kafka", "REST APIs"].map((s) => (
                        <span key={s} className="px-2 py-0.5 rounded-full bg-[var(--wine-50)] text-[var(--wine-800)] border border-[var(--hairline)] font-mono text-[10px] font-medium">
                          {s} ✓
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ── DRAGGABLE DIVIDER LINE & HANDLE ── */}
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-[var(--wine-600)] z-20 pointer-events-none"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[var(--wine-600)] text-white shadow-soft flex items-center justify-center border-2 border-[var(--surface)] pointer-events-auto cursor-ew-resize">
                <Sliders size={16} strokeWidth={1.5} />
              </div>
            </div>

            {/* Top Overlay Badges */}
            <div className="absolute top-3 left-4 pointer-events-none z-10">
              <span className="px-2.5 py-1 rounded-full bg-[var(--status-danger)] text-white text-[10px] font-medium font-mono tracking-wider shadow-soft">
                ◀ Before (Score 42)
              </span>
            </div>
            <div className="absolute top-3 right-4 pointer-events-none z-10">
              <span className="px-2.5 py-1 rounded-full bg-[var(--status-success)] text-white text-[10px] font-medium font-mono tracking-wider shadow-soft">
                After (Score 88) ▶
              </span>
            </div>
          </div>
        </div>

        {/* ── 3 CHANGE CALLOUTS BELOW ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto text-left">
          
          <div className="p-6 rounded-[24px] bg-[var(--surface)] border border-[var(--hairline)] shadow-soft hover:shadow-hover transition-all duration-300">
            <div className="w-8 h-8 rounded-full bg-[var(--wine-50)] text-[var(--wine-700)] border border-[var(--hairline)] flex items-center justify-center font-medium text-sm mb-3">
              1
            </div>
            <h4 className="font-semibold text-base text-[var(--text-1)] mb-1">
              Keywords added
            </h4>
            <p className="text-xs text-[var(--text-2)] leading-relaxed m-0">
              18 high-yield technical and role-specific keywords naturally woven into experience and project bullets.
            </p>
          </div>

          <div className="p-6 rounded-[24px] bg-[var(--surface)] border border-[var(--hairline)] shadow-soft hover:shadow-hover transition-all duration-300">
            <div className="w-8 h-8 rounded-full bg-[var(--status-success-bg)] text-[var(--status-success)] border border-[var(--status-success)]/20 flex items-center justify-center font-medium text-sm mb-3">
              2
            </div>
            <h4 className="font-semibold text-base text-[var(--text-1)] mb-1">
              Bullets rewritten
            </h4>
            <p className="text-xs text-[var(--text-2)] leading-relaxed m-0">
              Transformed passive task duty phrases into quantified XYZ achievements with measurable percentage gains.
            </p>
          </div>

          <div className="p-6 rounded-[24px] bg-[var(--surface)] border border-[var(--hairline)] shadow-soft hover:shadow-hover transition-all duration-300">
            <div className="w-8 h-8 rounded-full bg-[var(--wine-50)] text-[var(--wine-700)] border border-[var(--hairline)] flex items-center justify-center font-medium text-sm mb-3">
              3
            </div>
            <h4 className="font-semibold text-base text-[var(--text-1)] mb-1">
              Format fixed
            </h4>
            <p className="text-xs text-[var(--text-2)] leading-relaxed m-0">
              Deterministic single-column layout with 100% verified parser readability across Workday, Greenhouse &amp; Lever.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
