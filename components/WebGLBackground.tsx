"use client";

import { useEffect, useRef } from "react";

/**
 * Extremely lightweight ambient background.
 * Uses Canvas 2D (no Three.js) so it stays fast on low-end devices.
 * Respects prefers-reduced-motion.
 */
export default function WebGLBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animationId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;

    // Soft particles – very few for performance
    const PARTICLE_COUNT = prefersReduced ? 12 : 28;
    const particles: {
      x: number;
      y: number;
      r: number;
      vx: number;
      vy: number;
      alpha: number;
    }[] = [];

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5); // cap DPR
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const initParticles = () => {
      particles.length = 0;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: 0.6 + Math.random() * 1.8,
          vx: (Math.random() - 0.5) * 0.15,
          vy: (Math.random() - 0.5) * 0.12,
          alpha: 0.08 + Math.random() * 0.12,
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Soft radial glow top
      const grad = ctx.createRadialGradient(
        width * 0.5,
        -height * 0.1,
        0,
        width * 0.5,
        height * 0.3,
        height * 0.7
      );
      grad.addColorStop(0, "rgba(11, 28, 44, 0.06)");
      grad.addColorStop(1, "rgba(11, 28, 44, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Subtle brass accent bottom-right
      const grad2 = ctx.createRadialGradient(
        width * 0.9,
        height * 0.85,
        0,
        width * 0.9,
        height * 0.85,
        width * 0.45
      );
      grad2.addColorStop(0, "rgba(200, 162, 122, 0.05)");
      grad2.addColorStop(1, "rgba(200, 162, 122, 0)");
      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, width, height);

      if (!prefersReduced) {
        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(11, 28, 44, ${p.alpha})`;
          ctx.fill();
        }
      }

      animationId = requestAnimationFrame(draw);
    };

    resize();
    initParticles();
    draw();

    const onResize = () => {
      resize();
      initParticles();
    };

    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0"
      style={{ opacity: 0.9 }}
    />
  );
}
