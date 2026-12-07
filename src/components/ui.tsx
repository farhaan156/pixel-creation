import type { ReactNode } from "react";

export function ArrowLink({
  href,
  children,
  variant = "primary",
  onClick,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost" | "light";
  onClick?: () => void;
}) {
  const styles = {
    primary: "bg-[#007e89] text-white shadow-[0_8px_24px_-8px_rgb(0_126_137/0.8)] hover:bg-[#00929f]",
    ghost: "border border-white/25 bg-white/5 text-white hover:bg-white/10",
    light: "border border-white/15 bg-white/5 text-white hover:border-[#5eead4]",
  }[variant];
  return (
    <a
      href={href}
      onClick={onClick}
      className={`group inline-flex items-center gap-4 rounded-full px-6 py-3.5 text-sm font-semibold transition-all hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5eead4] ${styles}`}
    >
      {children}
      <span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
    </a>
  );
}

export function SectionLabel({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-xs font-semibold tracking-[0.14em] ${light ? "text-[#a8e9e0]" : "text-[#4fd1d9]"}`}>
      <span className={`h-px w-8 ${light ? "bg-[#a8e9e0]" : "bg-[#4fd1d9]"}`} />
      {children}
    </p>
  );
}

/** A browser-window frame for showing websites and web apps. */
export function BrowserFrame({ label, children, dark = true }: { label: string; children: ReactNode; dark?: boolean }) {
  return (
    <div className={`overflow-hidden rounded-xl border shadow-[0_30px_80px_-30px_rgb(0_0_0/0.6)] ${dark ? "border-white/10 bg-[#0b2029]" : "border-[#d9e4e7] bg-white"}`}>
      <div className={`flex items-center gap-3 px-4 py-3 ${dark ? "bg-[#0b2029]" : "bg-[#f0f6f6]"}`}>
        <span className="flex gap-1.5">
          <i className="size-2.5 rounded-full bg-[#ff5f57]" />
          <i className="size-2.5 rounded-full bg-[#febc2e]" />
          <i className="size-2.5 rounded-full bg-[#28c840]" />
        </span>
        <span className={`mx-auto max-w-[60%] truncate rounded-md px-4 py-1 text-[11px] ${dark ? "bg-white/8 text-[#9db8c2]" : "bg-white text-[#526873]"}`}>{label}</span>
        <span className="w-10" />
      </div>
      {children}
    </div>
  );
}

/** Shows a looping muted video if there is one, otherwise the still image. */
export function Media({ image, video, alt }: { image?: string; video?: string; alt: string }) {
  if (video) {
    return <video src={video} poster={image} autoPlay muted loop playsInline preload="metadata" className="aspect-[2.1/1] w-full object-cover" aria-label={alt} />;
  }
  return <img src={image} alt={alt} loading="lazy" className="block h-auto w-full" />;
}

export function Badge({ children, tone = "teal" }: { children: ReactNode; tone?: "teal" | "amber" | "light" }) {
  const t = {
    teal: "bg-[#5eead4]/10 text-[#5eead4]",
    amber: "bg-[#f5b942]/15 text-[#f5c96a]",
    light: "bg-white/10 text-[#a8e9e0]",
  }[tone];
  return <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide ${t}`}>{children}</span>;
}

/** One word of a headline; words slide up in sequence on load. */
export function Word({ i, children }: { i: number; children: ReactNode }) {
  return (
    <span className="word-mask">
      <span className="word" style={{ "--i": i } as React.CSSProperties}>{children}</span>
    </span>
  );
}
