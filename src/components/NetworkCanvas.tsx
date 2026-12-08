"use client";

import { useEffect, useRef } from "react";

type Node = { x: number; y: number };
type Edge = [number, number];
type Packet = { edge: number; t: number; speed: number; forward: boolean };

/** Deterministic PRNG so the topology is stable between renders. */
function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

/**
 * Hero background: a quiet network topology with a few packets moving between nodes.
 * Pauses when off-screen or the tab is hidden; renders a single static frame for
 * users who prefer reduced motion.
 */
export function NetworkCanvas({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let nodes: Node[] = [];
    let edges: Edge[] = [];
    let packets: Packet[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let inView = true;
    let colors = { line: "", accent: "" };

    const readColors = () => {
      const s = getComputedStyle(document.documentElement);
      colors = { line: s.getPropertyValue("--net-line").trim(), accent: s.getPropertyValue("--accent").trim() };
    };

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const rand = seeded(11);
      const gap = width < 640 ? 84 : 112;
      nodes = [];
      for (let y = gap / 2; y < height; y += gap)
        for (let x = gap / 2; x < width; x += gap) {
          if (rand() < 0.3) continue;
          nodes.push({ x: x + (rand() - 0.5) * gap * 0.55, y: y + (rand() - 0.5) * gap * 0.55 });
        }
      edges = [];
      for (let i = 0; i < nodes.length; i++)
        for (let j = i + 1; j < nodes.length; j++) {
          const d = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
          if (d < gap * 1.5 && rand() < 0.5) edges.push([i, j]);
        }
      const count = Math.min(16, Math.floor(edges.length / 7));
      packets = Array.from({ length: count }, () => ({
        edge: Math.floor(rand() * edges.length),
        t: rand(),
        speed: 0.0025 + rand() * 0.004,
        forward: rand() < 0.5,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = 1;
      ctx.strokeStyle = colors.line;
      ctx.beginPath();
      for (const [i, j] of edges) {
        ctx.moveTo(nodes[i].x, nodes[i].y);
        ctx.lineTo(nodes[j].x, nodes[j].y);
      }
      ctx.stroke();
      ctx.fillStyle = colors.line;
      for (const n of nodes) ctx.fillRect(n.x - 1.5, n.y - 1.5, 3, 3);

      ctx.fillStyle = colors.accent;
      for (const p of packets) {
        const [i, j] = edges[p.edge];
        const a = p.forward ? nodes[i] : nodes[j];
        const b = p.forward ? nodes[j] : nodes[i];
        const x = a.x + (b.x - a.x) * p.t;
        const y = a.y + (b.y - a.y) * p.t;
        ctx.globalAlpha = 0.85;
        ctx.beginPath();
        ctx.arc(x, y, 1.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 0.12;
        ctx.beginPath();
        ctx.arc(x, y, 6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const advance = () => {
      for (const p of packets) {
        p.t += p.speed;
        if (p.t < 1) continue;
        // Arrived: hop onto another edge connected to the destination node.
        const [i, j] = edges[p.edge];
        const end = p.forward ? j : i;
        const options: number[] = [];
        edges.forEach((e, k) => {
          if (k !== p.edge && (e[0] === end || e[1] === end)) options.push(k);
        });
        const next = options.length ? options[Math.floor(Math.random() * options.length)] : Math.floor(Math.random() * edges.length);
        p.edge = next;
        p.forward = edges[next][0] === end || !options.length;
        p.t = 0;
      }
    };

    const loop = () => {
      advance();
      draw();
      frame = requestAnimationFrame(loop);
    };
    const start = () => {
      cancelAnimationFrame(frame);
      if (reduceMotion || !inView || document.hidden || edges.length === 0) return draw();
      frame = requestAnimationFrame(loop);
    };

    readColors();
    build();
    start();

    const resize = new ResizeObserver(() => {
      build();
      start();
    });
    resize.observe(canvas);

    const visibility = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      start();
    });
    visibility.observe(canvas);

    const theme = new MutationObserver(() => {
      readColors();
      draw();
    });
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    document.addEventListener("visibilitychange", start);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visibility.disconnect();
      theme.disconnect();
      document.removeEventListener("visibilitychange", start);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
