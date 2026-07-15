"use client";

import React, { useEffect, useRef } from "react";

interface AnimatedMeshBackgroundProps {
  className?: string;
  /** Intensity of the glow orbs: "subtle" | "medium" | "strong" */
  intensity?: "subtle" | "medium" | "strong";
  /** Tint of the primary orb */
  tint?: "burgundy" | "wine" | "neutral";
  showGrid?: boolean;
  showNoise?: boolean;
  showParticles?: boolean;
  particleCount?: number;
}

const INTENSITY = {
  subtle: { orb1: 0.12, orb2: 0.08, orb3: 0.06 },
  medium: { orb1: 0.20, orb2: 0.14, orb3: 0.10 },
  strong: { orb1: 0.28, orb2: 0.20, orb3: 0.14 },
};

const TINTS = {
  burgundy: ["122,27,62", "155,18,57", "90,18,48"],
  wine:     ["107,15,46", "90,18,48", "66,9,32"],
  neutral:  ["80,20,45",  "100,25,55", "60,12,35"],
};

export function AnimatedMeshBackground({
  className = "",
  intensity = "medium",
  tint = "burgundy",
  showGrid = true,
  showNoise = true,
  showParticles = true,
  particleCount = 18,
}: AnimatedMeshBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number | null>(null);
  const colors = TINTS[tint];
  const alpha = INTENSITY[intensity];

  // Particle system on canvas
  useEffect(() => {
    if (!showParticles) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width  = canvas.offsetWidth  * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };
    resize();
    window.addEventListener("resize", resize);

    const W = () => canvas.offsetWidth;
    const H = () => canvas.offsetHeight;

    type Particle = {
      x: number; y: number;
      vx: number; vy: number;
      r: number; alpha: number; maxAlpha: number;
      life: number; maxLife: number;
    };

    const particles: Particle[] = Array.from({ length: particleCount }, () => ({
      x: Math.random() * W(),
      y: Math.random() * H(),
      vx: (Math.random() - 0.5) * 0.18,
      vy: -(Math.random() * 0.25 + 0.08),
      r: Math.random() * 1.4 + 0.4,
      alpha: 0,
      maxAlpha: Math.random() * 0.5 + 0.15,
      life: Math.random() * 180,
      maxLife: Math.random() * 200 + 120,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, W(), H());
      for (const p of particles) {
        p.life++;
        if (p.life >= p.maxLife) {
          p.life = 0;
          p.x = Math.random() * W();
          p.y = H() + 10;
          p.vx = (Math.random() - 0.5) * 0.18;
          p.vy = -(Math.random() * 0.25 + 0.08);
        }
        const progress = p.life / p.maxLife;
        p.alpha = progress < 0.12
          ? (progress / 0.12) * p.maxAlpha
          : progress > 0.80
          ? ((1 - progress) / 0.20) * p.maxAlpha
          : p.maxAlpha;
        p.x += p.vx;
        p.y += p.vy;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${colors[0]},${p.alpha})`;
        ctx.fill();
      }
      rafRef.current = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      window.removeEventListener("resize", resize);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [showParticles, particleCount, colors]);

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {/* ── Orb 1: Primary (top-right-ish) ── */}
      <div
        className="absolute rounded-full blur-[140px] animate-orb-drift-1"
        style={{
          width: "62vw",
          height: "62vw",
          maxWidth: 900,
          maxHeight: 900,
          top: "-15%",
          right: "-8%",
          background: `rgba(${colors[0]},${alpha.orb1})`,
        }}
      />
      {/* ── Orb 2: Secondary (bottom-left) ── */}
      <div
        className="absolute rounded-full blur-[120px] animate-orb-drift-2"
        style={{
          width: "50vw",
          height: "50vw",
          maxWidth: 720,
          maxHeight: 720,
          bottom: "-10%",
          left: "-6%",
          background: `rgba(${colors[1]},${alpha.orb2})`,
        }}
      />
      {/* ── Orb 3: Accent (center) ── */}
      <div
        className="absolute rounded-full blur-[180px] animate-breathe"
        style={{
          width: "40vw",
          height: "40vw",
          maxWidth: 600,
          maxHeight: 600,
          top: "40%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          background: `rgba(${colors[2]},${alpha.orb3})`,
          animationDuration: "8s",
        }}
      />

      {/* ── Subtle grid overlay ── */}
      {showGrid && (
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.028) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.028) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
      )}

      {/* ── Noise texture ── */}
      {showNoise && (
        <div
          className="absolute inset-0 opacity-[0.40]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.70' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E\")",
            backgroundSize: "256px 256px",
          }}
        />
      )}

      {/* ── Particle canvas ── */}
      {showParticles && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
          style={{ opacity: 0.7 }}
        />
      )}

      {/* ── Vignette ── */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, transparent 40%, rgba(5,5,5,0.7) 100%)",
        }}
      />
    </div>
  );
}

export default AnimatedMeshBackground;
