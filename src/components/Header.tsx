import { useEffect, useState } from "react";
import { ArrowLink } from "./ui";

export type Page = "home" | "projects";

const links = [
  { label: "Home", href: "#/", page: "home" as Page },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#/projects", page: "projects" as Page },
  { label: "Our story", href: "#story" },
  { label: "Founders", href: "#founders" },
];

export default function Header({ page }: { page: Page }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled || open ? "glass shadow-[0_1px_0_rgb(255_255_255/0.08)]" : "bg-transparent"}`}>
      <div className="page-pad relative flex h-[76px] items-center justify-between">
        <a href="#/" onClick={close} className="flex items-center gap-3 leading-none text-white" aria-label="Pixel Creation home">
          <img src="/assets/logo-mark.png" alt="" className="size-10 object-contain drop-shadow-[0_0_12px_rgb(94_234_212/0.4)]" />
          <span>
            <strong className="font-display text-[22px] font-bold">PIXEL CREATION</strong>
            <span className="mt-1 block text-[10px] font-semibold tracking-[0.42em] text-[#5eead4]">SOUTH AFRICA</span>
          </span>
        </a>

        <button
          type="button"
          className="rounded-full border border-white/25 px-4 py-2 text-sm font-medium text-white md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="primary-nav"
        >
          {open ? "Close" : "Menu"}
        </button>

        <nav
          id="primary-nav"
          onClick={close}
          className={`${open ? "flex" : "hidden"} glass absolute left-5 right-5 top-[84px] flex-col gap-5 rounded-xl border border-white/10 p-6 md:static md:flex md:flex-row md:items-center md:gap-7 md:border-0 md:bg-transparent md:p-0 md:shadow-none md:backdrop-blur-none`}
        >
          {links.map((l) => {
            const active = l.page === page && (l.page === "projects" || l.href === "#/");
            return (
              <a
                key={l.label}
                href={l.href}
                className={`text-sm font-medium transition-colors hover:text-white ${active ? "text-[#5eead4]" : "text-[#c2d9e1]"}`}
              >
                {l.label}
              </a>
            );
          })}
          <ArrowLink href="#contact">Let’s connect</ArrowLink>
        </nav>
      </div>
      <div className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#5eead4] to-[#7dd3fc] shadow-[0_0_10px_#5eead4]" style={{ width: `${progress}%` }} />
    </header>
  );
}
