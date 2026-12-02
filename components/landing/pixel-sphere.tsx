"use client";

import { useEffect, useRef } from "react";

const POINTS = 1700;
const BASE = "245,243,255";
const LIT = "167,139,250";
const ACCENT = "139,92,246";

type P = { x: number; y: number; z: number; accent: boolean };

function buildPoints(): P[] {
  const golden = Math.PI * (3 - Math.sqrt(5));
  return Array.from({ length: POINTS }, (_, i) => {
    const y = 1 - (i / (POINTS - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const th = golden * i;
    return { x: Math.cos(th) * r, y, z: Math.sin(th) * r, accent: i % 19 === 0 };
  });
}

/** Decorative interactive sphere made of square pixels. Follows the pointer, bursts on click. */
export function PixelSphere({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pts = buildPoints();
    const mouse = { x: 0, y: 0, active: false };
    let w = 0;
    let h = 0;
    let rotY = 0.6;
    let rotX = -0.3;
    let burst = 0;
    let raf = 0;
    let visible = true;

    function resize() {
      if (!canvas || !ctx) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    }

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h / 2;
      const R = Math.min(w, h) * 0.55 * (1 + burst * 0.18);
      const cell = Math.max(4, Math.round(R / 44));
      const reach = R * 0.5;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      for (const p of pts) {
        const x1 = p.x * cosY + p.z * sinY;
        const z1 = -p.x * sinY + p.z * cosY;
        const y1 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;
        const depth = (z2 + 1) / 2;
        const persp = 1 / (1.6 - depth * 0.6);
        let px = cx + x1 * R * persp;
        let py = cy + y1 * R * persp;

        let lit = false;
        if (mouse.active) {
          const dx = px - mouse.x;
          const dy = py - mouse.y;
          const d = Math.hypot(dx, dy);
          if (d < reach && d > 0.001) {
            const f = 1 - d / reach;
            px += (dx / d) * f * R * 0.16;
            py += (dy / d) * f * R * 0.16;
            lit = f > 0.12;
          }
        }
        px = Math.round(px / cell) * cell;
        py = Math.round(py / cell) * cell;
        const size = Math.max(2, Math.round(cell * (0.45 + 0.55 * depth)));
        const alpha = 0.16 + 0.84 * depth;
        ctx.fillStyle = `rgba(${lit ? LIT : p.accent ? ACCENT : BASE},${alpha.toFixed(2)})`;
        ctx.fillRect(px - size / 2, py - size / 2, size, size);
      }
    }

    function frame() {
      raf = 0;
      if (!visible) return;
      rotY += 0.0045;
      if (mouse.active) {
        const nx = mouse.x / w - 0.5;
        const ny = mouse.y / h - 0.5;
        rotY += nx * 0.012;
        rotX += (-0.3 + ny * 0.7 - rotX) * 0.06;
      } else {
        rotX += (-0.3 - rotX) * 0.04;
      }
      burst *= 0.9;
      draw();
      raf = requestAnimationFrame(frame);
    }

    function start() {
      if (!reduce && visible && !raf) raf = requestAnimationFrame(frame);
    }

    function pos(e: PointerEvent) {
      const rect = canvas!.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
      if (reduce) draw();
    }
    const onLeave = () => {
      mouse.active = false;
      if (reduce) draw();
    };
    const onDown = (e: PointerEvent) => {
      pos(e);
      burst = 1;
      if (reduce) draw();
    };

    canvas.addEventListener("pointermove", pos);
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointerleave", onLeave);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    io.observe(canvas);
    resize();
    start();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("pointermove", pos);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={`touch-pan-y ${className ?? ""}`} />;
}
