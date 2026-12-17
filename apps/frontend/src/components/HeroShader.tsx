"use client";

import { useEffect, useRef } from "react";

export function HeroShader() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let time = 0;

    // Floating particles
    const particles: { x: number; y: number; vx: number; vy: number; size: number; alpha: number }[] = [];
    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random(),
        y: Math.random(),
        vx: (Math.random() - 0.5) * 0.0003,
        vy: (Math.random() - 0.5) * 0.0003,
        size: Math.random() * 1.5 + 0.3,
        alpha: Math.random() * 0.3 + 0.05,
      });
    }

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    const render = () => {
      time += 0.003;
      const { width, height } = canvas;

      // Deep dark base
      ctx.fillStyle = "#030014";
      ctx.fillRect(0, 0, width, height);

      // Subtle aurora blobs - very muted, large, organic
      const cx = width / 2;
      const cy = height / 2;

      // Blob 1: Deep cyan, top-right
      const b1x = cx + Math.sin(time * 0.7) * width * 0.15 + width * 0.1;
      const b1y = cy + Math.cos(time * 0.5) * height * 0.1 - height * 0.15;
      const g1 = ctx.createRadialGradient(b1x, b1y, 0, b1x, b1y, width * 0.4);
      g1.addColorStop(0, "rgba(0, 200, 255, 0.06)");
      g1.addColorStop(0.5, "rgba(0, 150, 200, 0.02)");
      g1.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      // Blob 2: Deep purple, bottom-left
      const b2x = cx + Math.sin(time * 0.4 + 2) * width * 0.12 - width * 0.15;
      const b2y = cy + Math.cos(time * 0.6 + 1) * height * 0.1 + height * 0.1;
      const g2 = ctx.createRadialGradient(b2x, b2y, 0, b2x, b2y, width * 0.35);
      g2.addColorStop(0, "rgba(120, 0, 200, 0.05)");
      g2.addColorStop(0.5, "rgba(80, 0, 150, 0.02)");
      g2.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      // Blob 3: Very subtle pink accent
      const b3x = cx + Math.cos(time * 0.3 + 4) * width * 0.2;
      const b3y = cy + Math.sin(time * 0.8 + 3) * height * 0.15 + height * 0.2;
      const g3 = ctx.createRadialGradient(b3x, b3y, 0, b3x, b3y, width * 0.3);
      g3.addColorStop(0, "rgba(200, 0, 100, 0.03)");
      g3.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = g3;
      ctx.fillRect(0, 0, width, height);

      // Neural network connections (lines between nearby particles)
      const maxDistance = width * 0.12;
      ctx.lineWidth = 0.5;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const p1 = particles[i];
          const p2 = particles[j];
          const dx = p1.x * width - p2.x * width;
          const dy = p1.y * height - p2.y * height;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDistance) {
            const alpha = (1 - dist / maxDistance) * 0.15;
            ctx.beginPath();
            ctx.moveTo(p1.x * width, p1.y * height);
            ctx.lineTo(p2.x * width, p2.y * height);
            ctx.strokeStyle = `rgba(180, 220, 255, ${alpha})`;
            ctx.stroke();
          }
        }
      }

      // Floating particles (subtle dots)
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = 1;
        if (p.x > 1) p.x = 0;
        if (p.y < 0) p.y = 1;
        if (p.y > 1) p.y = 0;

        const px = p.x * width;
        const py = p.y * height;
        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200, 220, 255, ${p.alpha})`;
        ctx.fill();
      }

      // Subtle film grain overlay
      const grainDensity = Math.floor(width * height * 0.00008);
      for (let i = 0; i < grainDensity; i++) {
        const gx = Math.random() * width;
        const gy = Math.random() * height;
        const ga = Math.random() * 0.02;
        ctx.fillStyle = `rgba(255,255,255,${ga})`;
        ctx.fillRect(gx, gy, 1, 1);
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="fixed inset-0 -z-10">
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{ display: "block" }}
      />
    </div>
  );
}
