import { useEffect, useRef } from "react";

/** A glowing dot + trailing ring that grows over links and buttons. Desktop only. */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const d = dot.current!, r = ring.current!;
    let x = -100, y = -100, rx = -100, ry = -100, hover = false, raf = 0;
    document.documentElement.classList.add("has-cursor");

    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      hover = !!(e.target as Element | null)?.closest?.("a, button, [role=tab], select, label");
      d.style.opacity = r.style.opacity = "1";
    };
    const out = () => { d.style.opacity = r.style.opacity = "0"; };
    const tick = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      d.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${hover ? 0.5 : 1})`;
      r.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%) scale(${hover ? 1.8 : 1})`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", out);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", out);
    };
  }, []);

  return (
    <>
      <div ref={ring} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[100] size-9 rounded-full border border-[#7de8ff]/70 opacity-0 transition-[opacity,scale] duration-200" />
      <div ref={dot} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[100] size-2 rounded-full bg-[#7de8ff] opacity-0 shadow-[0_0_14px_#7de8ff]" />
    </>
  );
}
