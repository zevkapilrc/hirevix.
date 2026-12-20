"use client";
import React, { useEffect, useRef } from "react";

interface EcosystemVisualProps {
  className?: string;
  animated?: boolean;
  size?: "sm" | "md" | "lg";
}

export default function EcosystemVisual({ className = "", animated = true, size = "lg" }: EcosystemVisualProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const dims = size === "sm" ? 400 : size === "md" ? 560 : 720;
  const cx = dims / 2;
  const cy = dims / 2;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !animated) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frame = 0;
    let animationId: number;

    const nodes = [
      { x: cx, y: cy - 140, r: 28, label: "AI Core", color: "#5F4A8B" },
      { x: cx - 160, y: cy - 40, r: 22, label: "Resume", color: "#A22C5A" },
      { x: cx + 160, y: cy - 40, r: 22, label: "Career", color: "#5F4A8B" },
      { x: cx - 120, y: cy + 100, r: 20, label: "Interview", color: "#0EA5E9" },
      { x: cx + 120, y: cy + 100, r: 20, label: "Skills", color: "#10B981" },
      { x: cx, y: cy + 160, r: 18, label: "Jobs", color: "#F59E0B" },
    ];

    const connections = [
      [0, 1], [0, 2], [0, 3], [0, 4], [0, 5],
      [1, 3], [2, 4], [3, 5], [4, 5],
    ];

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, dims, dims);

      const t = Date.now() / 3000;

      // Background glow
      const bgGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, dims * 0.6);
      bgGrad.addColorStop(0, "rgba(16, 40, 68,0.08)");
      bgGrad.addColorStop(1, "transparent");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, dims, dims);

      // Connections
      connections.forEach(([i, j]) => {
        const a = nodes[i];
        const b = nodes[j];
        const pulse = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t + i + j));
        const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
        grad.addColorStop(0, a.color + Math.floor(40 * pulse).toString(16).padStart(2, "0"));
        grad.addColorStop(1, b.color + Math.floor(40 * pulse).toString(16).padStart(2, "0"));
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5 * pulse;
        ctx.stroke();

        // Data particles
        const px = a.x + (b.x - a.x) * ((t * 0.15 + i * 0.3) % 1);
        const py = a.y + (b.y - a.y) * ((t * 0.15 + i * 0.3) % 1);
        ctx.beginPath();
        ctx.arc(px, py, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = "#5F4A8B";
        ctx.fill();
      });

      // Nodes
      nodes.forEach((node, i) => {
        const pulse = 0.85 + 0.15 * Math.sin(t * 2 + i * 1.2);
        const r = node.r * pulse;

        // Outer glow
        const glow = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, r * 3);
        glow.addColorStop(0, node.color + "22");
        glow.addColorStop(1, "transparent");
        ctx.fillStyle = glow;
        ctx.fillRect(node.x - r * 3, node.y - r * 3, r * 6, r * 6);

        // Node circle
        const grad = ctx.createRadialGradient(node.x - r * 0.3, node.y - r * 0.3, 0, node.x, node.y, r);
        grad.addColorStop(0, node.color + "CC");
        grad.addColorStop(1, node.color + "44");
        ctx.beginPath();
        ctx.arc(node.x, node.y, r, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.strokeStyle = node.color + "66";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Inner ring
        ctx.beginPath();
        ctx.arc(node.x, node.y, r * 0.6, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(255,255,255,0.08)";
        ctx.lineWidth = 1;
        ctx.stroke();

        // Label
        ctx.fillStyle = "rgba(245,245,247,0.9)";
        ctx.font = "11px Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(node.label, node.x, node.y);
      });

      // Center pulse ring
      const ringPulse = 0.5 + 0.5 * Math.sin(t * 1.5);
      ctx.beginPath();
      ctx.arc(cx, cy - 140, 50 + 20 * ringPulse, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(196,72,110,${0.08 * ringPulse})`;
      ctx.lineWidth = 1;
      ctx.stroke();

      animationId = requestAnimationFrame(draw);
    }

    draw();
    return () => cancelAnimationFrame(animationId);
  }, [dims, cx, cy, animated]);

  return (
    <div className={`relative ${className}`}>
      <canvas
        ref={canvasRef}
        width={dims}
        height={dims}
        className="w-full h-full"
        style={{ maxWidth: dims, maxHeight: dims }}
      />
    </div>
  );
}
