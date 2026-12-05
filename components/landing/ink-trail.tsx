"use client";

import { useEffect, useRef } from "react";

type Point = { x: number; y: number; t: number; w: number };

const LIFE = 1100; // ms: siyoh qancha vaqtda o'chadi

/**
 * Sichqoncha ortidan qolib, asta o'chadigan qizil ruchka izi.
 * Faqat aniq ko'rsatkichli qurilmalarda va harakat kamaytirilmagan bo'lsa ishlaydi.
 * Kanvas bosishlarni o'tkazib yuboradi (pointer-events: none), forma bilan ishlashga xalaqit bermaydi.
 */
export function InkTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let points: Point[] = [];
    let frame = 0;

    function resize() {
      if (!canvas || !host || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = host.clientWidth * dpr;
      canvas.height = host.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw() {
      if (!ctx || !canvas) return;
      const now = performance.now();
      points = points.filter((p) => now - p.t < LIFE);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      for (let i = 1; i < points.length; i++) {
        const a = points[i - 1];
        const b = points[i];
        if (b.t - a.t > 80) continue; // uzilish: alohida chiziqlar
        const age = (now - b.t) / LIFE;
        ctx.strokeStyle = `rgba(226, 49, 27, ${0.85 * (1 - age)})`;
        ctx.lineWidth = b.w * (1 - age * 0.5);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
      frame = points.length ? requestAnimationFrame(draw) : 0;
    }

    function onMove(e: PointerEvent) {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      if (!host) return;
      const r = host.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const last = points[points.length - 1];
      const speed = last ? Math.hypot(x - last.x, y - last.y) : 0;
      // Tez harakat ingichka chiziq, sekin harakat qalin: haqiqiy ruchkadek.
      const w = Math.max(1.4, 4.2 - speed * 0.06);
      points.push({ x, y, t: performance.now(), w });
      if (!frame) frame = requestAnimationFrame(draw);
    }

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    host.addEventListener("pointermove", onMove);
    return () => {
      ro.disconnect();
      host.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none absolute inset-0 size-full" />;
}
