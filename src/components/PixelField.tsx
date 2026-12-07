import { useEffect, useRef } from "react";

/**
 * An interactive field of square pixels. They rest as soft white squares and
 * light up light-cyan (with a glow) wherever the cursor / finger passes,
 * then slowly fade back to white.
 */
export default function PixelField({
  className = "",
  cell = 26,
  radius = 120,
}: {
  className?: string;
  cell?: number;
  radius?: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, cols = 0, rows = 0, dpr = 1;
    let energy = new Float32Array(0);
    let phase = new Float32Array(0);
    let mx = -9999, my = -9999;
    let raf = 0, last = 0, onScreen = true;

    const draw = (t: number, dt: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // light up pixels near the pointer
      if (mx > -999) {
        const c0 = Math.max(0, Math.floor((mx - radius) / cell));
        const c1 = Math.min(cols - 1, Math.ceil((mx + radius) / cell));
        const r0 = Math.max(0, Math.floor((my - radius) / cell));
        const r1 = Math.min(rows - 1, Math.ceil((my + radius) / cell));
        for (let r = r0; r <= r1; r++) {
          for (let c = c0; c <= c1; c++) {
            const d = Math.hypot((c + 0.5) * cell - mx, (r + 0.5) * cell - my);
            if (d < radius) {
              const e = Math.pow(1 - d / radius, 0.8);
              const i = r * cols + c;
              if (e > energy[i]) energy[i] = e;
            }
          }
        }
      }

      const decay = Math.pow(0.955, dt / 16.7);
      const size = cell - 5;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          const e = energy[i];
          const ambient = 0.2 + 0.08 * Math.sin(t * 0.0008 + phase[i]);
          const alpha = ambient + e * (0.95 - ambient);
          const R = 255 - (255 - 125) * e;
          const G = 255 - (255 - 232) * e;
          ctx.fillStyle = `rgba(${R | 0},${G | 0},255,${alpha})`;
          if (e > 0.3) {
            ctx.shadowColor = "rgba(125,232,255,0.9)";
            ctx.shadowBlur = 16 * e;
          } else {
            ctx.shadowBlur = 0;
          }
          const grow = e * 2;
          ctx.fillRect(c * cell + 2.5 - grow / 2, r * cell + 2.5 - grow / 2, size + grow, size + grow);
          energy[i] = e < 0.004 ? 0 : e * decay;
        }
      }
      ctx.shadowBlur = 0;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      cols = Math.ceil(w / cell);
      rows = Math.ceil(h / cell);
      energy = new Float32Array(cols * rows);
      phase = Float32Array.from({ length: cols * rows }, () => Math.random() * Math.PI * 2);
      draw(0, 16.7);
    };

    const loop = (t: number) => {
      const dt = Math.min(t - last || 16.7, 60);
      last = t;
      if (onScreen) draw(t, dt);
      raf = requestAnimationFrame(loop);
    };

    const move = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mx = e.clientX - rect.left;
      my = e.clientY - rect.top;
    };
    const leave = () => { mx = my = -9999; };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([en]) => { onScreen = en.isIntersecting; });
    io.observe(canvas);

    if (!reduce) {
      window.addEventListener("pointermove", move, { passive: true });
      window.addEventListener("pointerdown", move, { passive: true });
      document.addEventListener("pointerleave", leave);
      window.addEventListener("blur", leave);
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", move);
      document.removeEventListener("pointerleave", leave);
      window.removeEventListener("blur", leave);
    };
  }, [cell, radius]);

  return <canvas ref={ref} className={`pointer-events-none ${className}`} aria-hidden="true" />;
}
