"use client";

import { useEffect, useRef } from "react";
import { HERO_PARTICLES, PORTRAIT_PARTICLES } from "@/lib/data/hero-particles";
import { useTheme } from "@/components/theme-provider";
import { cn } from "@/lib/utils";

type MorphShape = "sphere" | "portrait" | "cat";

const COUNT = HERO_PARTICLES.length / 3;
const PORTRAIT_HOLD_MS = 6800;
const CAT_HOLD_MS = 4000;
const SPHERE_HOLD_MS = 2400;
const INITIAL_MORPH_DELAY_MS = 220;

function resolveThemeRgb(theme: "light" | "dark"): [number, number, number] {
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue("--foreground")
    .trim();
  if (raw.startsWith("#")) {
    const hex = raw.slice(1);
    if (hex.length === 6) {
      return [
        parseInt(hex.slice(0, 2), 16),
        parseInt(hex.slice(2, 4), 16),
        parseInt(hex.slice(4, 6), 16),
      ];
    }
  }
  const match = raw.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/i);
  if (match) {
    return [Number(match[1]), Number(match[2]), Number(match[3])];
  }
  return theme === "dark" ? [232, 229, 223] : [32, 32, 32];
}

function hash01(i: number, salt: number): number {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

/** Build 3D unit-sphere coordinates along a frequency-3 geodesic icosahedron wireframe. */
function buildGeodesicSphere(total: number): [Float32Array, Float32Array, Float32Array] {
  const sx = new Float32Array(total);
  const sy = new Float32Array(total);
  const sz = new Float32Array(total);

  const t = (1 + Math.sqrt(5)) / 2;
  const rawVerts: [number, number, number][] = [
    [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
    [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
    [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1],
  ];
  const baseVerts = rawVerts.map(([x, y, z]) => {
    const l = Math.hypot(x, y, z);
    return [x / l, y / l, z / l] as [number, number, number];
  });

  const faces: [number, number, number][] = [
    [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
    [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
    [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
    [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
  ];

  const freq = 3;
  const verts: [number, number, number][] = [];
  const vertMap = new Map<string, number>();
  const edgeSet = new Set<string>();
  const edges: [number, number][] = [];

  const addVert = (x: number, y: number, z: number): number => {
    const l = Math.hypot(x, y, z);
    const nx = x / l;
    const ny = y / l;
    const nz = z / l;
    const key = `${Math.round(nx * 10000)},${Math.round(ny * 10000)},${Math.round(nz * 10000)}`;
    const existing = vertMap.get(key);
    if (existing !== undefined) return existing;
    const idx = verts.length;
    verts.push([nx, ny, nz]);
    vertMap.set(key, idx);
    return idx;
  };

  const addEdge = (a: number, b: number) => {
    const lo = Math.min(a, b);
    const hi = Math.max(a, b);
    const key = `${lo}:${hi}`;
    if (edgeSet.has(key)) return;
    edgeSet.add(key);
    edges.push([lo, hi]);
  };

  for (const [ia, ib, ic] of faces) {
    const va = baseVerts[ia];
    const vb = baseVerts[ib];
    const vc = baseVerts[ic];
    const grid: number[][] = [];
    for (let i = 0; i <= freq; i++) {
      grid[i] = [];
      for (let j = 0; j <= freq - i; j++) {
        const u = i / freq;
        const v = j / freq;
        const w = 1 - u - v;
        grid[i][j] = addVert(
          va[0] * w + vb[0] * u + vc[0] * v,
          va[1] * w + vb[1] * u + vc[1] * v,
          va[2] * w + vb[2] * u + vc[2] * v
        );
      }
    }
    for (let i = 0; i < freq; i++) {
      for (let j = 0; j < freq - i; j++) {
        const p0 = grid[i][j];
        const p1 = grid[i + 1][j];
        const p2 = grid[i][j + 1];
        addEdge(p0, p1);
        addEdge(p1, p2);
        addEdge(p2, p0);
        if (i + j + 1 < freq) {
          const p3 = grid[i + 1][j + 1];
          addEdge(p1, p3);
          addEdge(p3, p2);
        }
      }
    }
  }

  let cursor = 0;
  for (let i = 0; i < verts.length && cursor < total; i++) {
    sx[cursor] = verts[i][0];
    sy[cursor] = verts[i][1];
    sz[cursor] = verts[i][2];
    cursor++;
  }

  const remaining = Math.max(0, total - cursor);
  const perEdge = Math.floor(remaining / edges.length);
  const extra = remaining % edges.length;

  for (let e = 0; e < edges.length && cursor < total; e++) {
    const [a, b] = edges[e];
    const va = verts[a];
    const vb = verts[b];
    const steps = perEdge + (e < extra ? 1 : 0);
    for (let s = 1; s <= steps && cursor < total; s++) {
      const f = s / (steps + 1);
      const lx = va[0] + (vb[0] - va[0]) * f;
      const ly = va[1] + (vb[1] - va[1]) * f;
      const lz = va[2] + (vb[2] - va[2]) * f;
      const l = Math.hypot(lx, ly, lz);
      sx[cursor] = lx / l;
      sy[cursor] = ly / l;
      sz[cursor] = lz / l;
      cursor++;
    }
  }

  return [sx, sy, sz];
}

export function HeroParticles({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const colorRef = useRef<[number, number, number]>([232, 229, 223]);
  const targetColorRef = useRef<[number, number, number]>([232, 229, 223]);
  const staticRedrawRef = useRef<(() => void) | null>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const next = resolveThemeRgb(theme);
    targetColorRef.current = next;
    if (staticRedrawRef.current) {
      colorRef.current = next;
      staticRedrawRef.current();
    }
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const initialRgb = resolveThemeRgb(
      document.documentElement.classList.contains("dark") ? "dark" : "light"
    );
    colorRef.current = [...initialRgb];
    targetColorRef.current = [...initialRgb];

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Preallocate particle buffers
    const px = new Float32Array(COUNT);
    const py = new Float32Array(COUNT);
    const pw = new Float32Array(COUNT);
    const vx = new Float32Array(COUNT);
    const vy = new Float32Array(COUNT);
    const catX = new Float32Array(COUNT);
    const catY = new Float32Array(COUNT);
    const catW = new Float32Array(COUNT);
    const porX = new Float32Array(COUNT);
    const porY = new Float32Array(COUNT);
    const porW = new Float32Array(COUNT);
    const [sphX, sphY, sphZ] = buildGeodesicSphere(COUNT);
    const springK = new Float32Array(COUNT);
    const phase = new Float32Array(COUNT);

    for (let i = 0; i < COUNT; i++) {
      const idx = i * 3;
      catX[i] = HERO_PARTICLES[idx] / 1000 - 0.5;
      catY[i] = HERO_PARTICLES[idx + 1] / 1000 - 0.5;
      catW[i] = HERO_PARTICLES[idx + 2] / 100;

      porX[i] = PORTRAIT_PARTICLES[idx] / 1000 - 0.5;
      porY[i] = PORTRAIT_PARTICLES[idx + 1] / 1000 - 0.5;
      porW[i] = PORTRAIT_PARTICLES[idx + 2] / 100;

      springK[i] = 0.052 + hash01(i, 4) * 0.036;
      phase[i] = hash01(i, 5) * Math.PI * 2;

      if (reducedMotion) {
        px[i] = porX[i];
        py[i] = porY[i];
        pw[i] = porW[i];
      } else {
        const persp = 2.8 / (2.8 - sphZ[i]);
        px[i] = sphX[i] * 0.36 * persp;
        py[i] = sphY[i] * 0.36 * persp;
        pw[i] = 0.18 + ((sphZ[i] + 1) * 0.5) * 0.74;
      }
    }

    let width = 340;
    let height = 340;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };

    resize();

    const drawFrame = (elapsedSec: number) => {
      if (width <= 0 || height <= 0) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const [r, g, b] = colorRef.current;
      const scale = Math.min(width, height) * 0.92;
      const cx = width * 0.5;
      const cy = height * 0.5;
      ctx.fillStyle = `rgb(${Math.round(r)},${Math.round(g)},${Math.round(b)})`;

      for (let i = 0; i < COUNT; i++) {
        const w = pw[i];
        const shimmer = reducedMotion
          ? 1
          : 0.92 + 0.08 * Math.sin(elapsedSec * 1.4 + phase[i]);
        const alpha = (0.18 + w * 0.78) * shimmer;
        const radius = (0.68 + w * 0.74) * (scale / 312);

        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(cx + px[i] * scale, cy + py[i] * scale, radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    if (reducedMotion) {
      staticRedrawRef.current = () => drawFrame(0);
      drawFrame(0);
      const ro =
        typeof ResizeObserver !== "undefined"
          ? new ResizeObserver(() => {
              resize();
              drawFrame(0);
            })
          : null;
      ro?.observe(canvas);
      return () => {
        staticRedrawRef.current = null;
        ro?.disconnect();
      };
    }

    const startTime = performance.now();
    let mode: MorphShape = "sphere";
    let didInitialMorph = false;
    let modeEnteredAt = startTime;
    let pointerX = 9999;
    let pointerY = 9999;
    let pointerInside = false;
    let inView = true;
    let rafId = 0;
    let lastTime = startTime;
    let preloaderReady =
      !document.documentElement.hasAttribute("data-preloader");
    let preloaderClearedAt = preloaderReady ? startTime : 0;

    const triggerScatterBurst = (strength: number) => {
      for (let i = 0; i < COUNT; i++) {
        const dx = px[i];
        const dy = py[i];
        const dist = Math.hypot(dx, dy) + 0.02;
        const radial = (strength / dist) * (0.35 + hash01(i, 6) * 0.65);
        vx[i] += (dx / dist) * radial - (dy / dist) * radial * 0.7;
        vy[i] += (dy / dist) * radial + (dx / dist) * radial * 0.7;
      }
    };

    const nextShape = (current: MorphShape): MorphShape =>
      current === "portrait"
        ? "cat"
        : current === "cat"
          ? "sphere"
          : "portrait";

    const setMode = (next: MorphShape, now: number) => {
      mode = next;
      modeEnteredAt = now;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const scale = Math.min(rect.width, rect.height) * 0.92;
      pointerX = (e.clientX - rect.left - rect.width * 0.5) / scale;
      pointerY = (e.clientY - rect.top - rect.height * 0.5) / scale;
      pointerInside = true;
    };

    const onPointerLeave = () => {
      pointerInside = false;
      pointerX = 9999;
      pointerY = 9999;
    };

    const onClick = () => {
      if (!preloaderReady) return;
      triggerScatterBurst(0.015);
      setMode(nextShape(mode), performance.now());
    };

    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerleave", onPointerLeave);
    canvas.addEventListener("click", onClick);

    const mo = new MutationObserver(() => {
      if (
        !preloaderReady &&
        !document.documentElement.hasAttribute("data-preloader")
      ) {
        preloaderReady = true;
        preloaderClearedAt = performance.now();
      }
    });
    if (!preloaderReady) {
      mo.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-preloader"],
      });
    }

    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => resize())
        : null;
    ro?.observe(canvas);

    const io =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              inView = entries[0]?.isIntersecting ?? true;
              if (inView && !document.hidden && !rafId) {
                lastTime = performance.now();
                rafId = window.requestAnimationFrame(tick);
              }
            },
            { threshold: 0.01 }
          )
        : null;
    io?.observe(canvas);

    const onVisibility = () => {
      if (!document.hidden && inView && !rafId) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    const tick = (now: number) => {
      rafId = 0;
      if (!inView || document.hidden) return;

      const dt = Math.min(2.2, (now - lastTime) / 16.6667);
      lastTime = now;
      const elapsedSec = (now - startTime) * 0.001;

      // Wait until preloader releases, then cycle sphere -> portrait -> cat -> sphere
      if (preloaderReady) {
        if (!didInitialMorph) {
          if (now - preloaderClearedAt >= INITIAL_MORPH_DELAY_MS) {
            didInitialMorph = true;
            setMode("portrait", now);
          }
        } else if (!pointerInside) {
          const hold =
            mode === "portrait"
              ? PORTRAIT_HOLD_MS
              : mode === "cat"
                ? CAT_HOLD_MS
                : SPHERE_HOLD_MS;
          if (now - modeEnteredAt >= hold) {
            setMode(nextShape(mode), now);
          }
        }
      }

      const wStep = Math.min(1, 0.07 * dt);
      const cStep = Math.min(1, 0.16 * dt);
      const tc = targetColorRef.current;
      const cc = colorRef.current;
      cc[0] += (tc[0] - cc[0]) * cStep;
      cc[1] += (tc[1] - cc[1]) * cStep;
      cc[2] += (tc[2] - cc[2]) * cStep;

      const yaw = elapsedSec * 0.42;
      const pitch = 0.36 + Math.sin(elapsedSec * 0.28) * 0.14;
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const cosX = Math.cos(pitch);
      const sinX = Math.sin(pitch);
      const pointerR = 0.175;
      const pointerR2 = pointerR * pointerR;

      for (let i = 0; i < COUNT; i++) {
        let tx: number;
        let ty: number;
        let tw: number;

        if (mode === "portrait") {
          const breath = 0.0015;
          tx = porX[i] + Math.cos(elapsedSec * 1.05 + phase[i]) * breath;
          ty = porY[i] + Math.sin(elapsedSec * 0.95 + phase[i]) * breath;
          tw = porW[i];
        } else if (mode === "cat") {
          const breath = 0.0018;
          tx = catX[i] + Math.cos(elapsedSec * 1.15 + phase[i]) * breath;
          ty = catY[i] + Math.sin(elapsedSec * 1.05 + phase[i]) * breath;
          tw = catW[i];
        } else {
          // 3D rotation (Y then X) with perspective + z-depth weighting
          const x1 = sphX[i] * cosY + sphZ[i] * sinY;
          const z1 = -sphX[i] * sinY + sphZ[i] * cosY;
          const y2 = sphY[i] * cosX - z1 * sinX;
          const z2 = sphY[i] * sinX + z1 * cosX;
          const persp = 2.8 / (2.8 - z2);
          tx = x1 * 0.36 * persp;
          ty = y2 * 0.36 * persp;
          tw = 0.18 + ((z2 + 1) * 0.5) * 0.74;
        }

        pw[i] += (tw - pw[i]) * wStep;

        const k = springK[i];
        vx[i] += (tx - px[i]) * k * dt;
        vy[i] += (ty - py[i]) * k * dt;

        if (pointerInside) {
          const dx = px[i] - pointerX;
          const dy = py[i] - pointerY;
          const d2 = dx * dx + dy * dy;
          if (d2 < pointerR2 && d2 > 1e-6) {
            const d = Math.sqrt(d2);
            const force = (1 - d / pointerR) * 0.013 * dt;
            vx[i] += (dx / d) * force - (dy / d) * force * 0.45;
            vy[i] += (dy / d) * force + (dx / d) * force * 0.45;
          }
        }

        const damp = Math.pow(0.84, dt);
        vx[i] *= damp;
        vy[i] *= damp;
        px[i] += vx[i] * dt;
        py[i] += vy[i] * dt;
      }

      drawFrame(elapsedSec);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("click", onClick);
      document.removeEventListener("visibilitychange", onVisibility);
      mo.disconnect();
      ro?.disconnect();
      io?.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn(
        "block h-[340px] w-[340px] cursor-pointer select-none text-fg",
        className
      )}
    />
  );
}
