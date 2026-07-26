"use client";

import { useEffect, useRef } from "react";

type Blob = { x: number; y: number; r: number; c: string; dx: number; dy: number; t: number };

export default function AuroraBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let W = 0, H = 0;
    const DPR = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas!.width = W * DPR;
      canvas!.height = H * DPR;
      canvas!.style.width = W + "px";
      canvas!.style.height = H + "px";
      ctx!.setTransform(DPR, 0, 0, DPR, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    let pmx = W / 2, pmy = H / 2;
    const onMove = (e: MouseEvent) => { pmx = e.clientX; pmy = e.clientY; };
    window.addEventListener("mousemove", onMove);

    const blobs: Blob[] = [
      { x: 0.22, y: 0.28, r: 420, c: "124,58,237", dx: 0.04, dy: 0.03, t: 0 },
      { x: 0.78, y: 0.62, r: 380, c: "0,245,255", dx: -0.03, dy: 0.045, t: 2 },
      { x: 0.55, y: 0.15, r: 300, c: "59,130,246", dx: 0.035, dy: -0.02, t: 4 },
    ];

    const count = window.innerWidth < 700 ? 34 : 70;
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.6 + 0.4,
      vx: (Math.random() - 0.5) * 0.18,
      vy: (Math.random() - 0.5) * 0.18,
      a: Math.random() * 0.5 + 0.15,
    }));

    let raf = 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function draw(time: number) {
      ctx!.clearRect(0, 0, W, H);
      ctx!.fillStyle = "#050816";
      ctx!.fillRect(0, 0, W, H);

      blobs.forEach((b) => {
        const t = time * 0.00006 + b.t;
        const bx = (b.x + Math.sin(t) * b.dx) * W;
        const by = (b.y + Math.cos(t * 0.8) * b.dy) * H;
        const grad = ctx!.createRadialGradient(bx, by, 0, bx, by, b.r);
        grad.addColorStop(0, `rgba(${b.c},0.30)`);
        grad.addColorStop(1, `rgba(${b.c},0)`);
        ctx!.fillStyle = grad;
        ctx!.beginPath();
        ctx!.arc(bx, by, b.r, 0, Math.PI * 2);
        ctx!.fill();
      });

      const spot = ctx!.createRadialGradient(pmx, pmy, 0, pmx, pmy, 260);
      spot.addColorStop(0, "rgba(0,245,255,0.07)");
      spot.addColorStop(1, "rgba(0,245,255,0)");
      ctx!.fillStyle = spot;
      ctx!.beginPath();
      ctx!.arc(pmx, pmy, 260, 0, Math.PI * 2);
      ctx!.fill();

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;
        ctx!.beginPath();
        ctx!.fillStyle = `rgba(255,255,255,${p.a})`;
        ctx!.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx!.fill();
      });

      if (!reduced) raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 z-0" />;
}
