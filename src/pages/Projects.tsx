import { useState } from "react";
import Reveal from "../components/Reveal";
import Tilt from "../components/Tilt";
import WeddingVisual from "../components/WeddingVisual";
import { ArrowLink, Badge, BrowserFrame, Media, SectionLabel } from "../components/ui";
import { businessPal, projects, service24, type Project } from "../data/content";

type Filter = "all" | "website" | "app";
const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All work" },
  { id: "website", label: "Websites" },
  { id: "app", label: "Apps" },
];

function Icon({ name }: { name: string }) {
  const common = { width: 26, height: 26, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (name === "box") return <svg {...common}><path d="M21 8l-9-5-9 5 9 5 9-5z" /><path d="M3 8v8l9 5 9-5V8" /><path d="M12 13v8" /></svg>;
  if (name === "bot") return <svg {...common}><rect x="4" y="8" width="16" height="12" rx="3" /><path d="M12 8V4" /><circle cx="12" cy="3.5" r="1" /><circle cx="9" cy="13" r="1" /><circle cx="15" cy="13" r="1" /><path d="M9 17h6" /></svg>;
  return <svg {...common}><path d="M3 3v18h18" /><path d="M7 15l4-4 3 3 5-6" /></svg>;
}

function Hero() {
  return (
    <section className="page-pad relative isolate overflow-hidden bg-[#0b2029] pb-20 pt-[150px] text-white lg:pt-[170px]">
      <div className="grid-bg absolute inset-0 -z-10" />
      <div className="drift absolute -left-16 top-10 -z-10 size-[400px] rounded-full bg-[#007e89]/35 blur-[110px]" />
      <div className="drift absolute right-0 top-20 -z-10 size-[380px] rounded-full bg-[#0061ad]/35 blur-[110px]" style={{ animationDelay: "-5s" }} />
      <Reveal><SectionLabel light>OUR PROJECTS · THE PIXEL CREATION PORTFOLIO</SectionLabel></Reveal>
      <Reveal delay={100}>
        <h1 className="mt-7 max-w-[900px] font-display text-[clamp(46px,6vw,84px)] font-medium leading-[1.04] tracking-[-0.04em]">
          Websites, apps and<br /><span className="gradient-text">ideas in motion.</span>
        </h1>
      </Reveal>
      <Reveal delay={200}>
        <p className="mt-7 max-w-[600px] text-lg leading-relaxed text-[#bfd5df]">A look at what we’ve built for clients and ourselves, and the products we’re working on next.</p>
      </Reveal>
      <Reveal delay={300} className="mt-9 flex flex-wrap gap-3.5">
        <ArrowLink href="#live-work">Our work</ArrowLink>
        <ArrowLink href="#upcoming" variant="ghost">Upcoming projects</ArrowLink>
      </Reveal>
    </section>
  );
}

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const flip = index % 2 === 1;
  return (
    <Reveal>
      <article className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className={flip ? "lg:order-2" : ""}>
          <Tilt className="group rounded-xl" max={5}>
            {project.visual === "wedding" && !project.image && !project.video ? (
              <WeddingVisual />
            ) : (
              <BrowserFrame label={project.link?.replace(/^https?:\/\//, "") ?? project.name}>
                <Media image={project.image} video={project.video} alt={`${project.name} preview`} />
              </BrowserFrame>
            )}
          </Tilt>
        </div>
        <div className={flip ? "lg:order-1" : ""}>
          <div className="flex flex-wrap gap-2">{project.tags.map((t) => <Badge key={t}>{t}</Badge>)}</div>
          <div className="mt-5 flex items-center gap-4">
            {project.icon && <img src={project.icon} alt={`${project.name} app icon`} className="size-16 shrink-0 rounded-2xl shadow-[0_10px_30px_-8px_rgb(94_234_212/0.5)] ring-1 ring-white/20 sm:size-20" />}
            <h3 className="font-display text-[clamp(34px,3.6vw,48px)] font-medium leading-[1.05] tracking-[-0.03em]">{project.name}</h3>
          </div>
          <p className="mt-2 font-display text-lg text-[#4fd1d9]">{project.tagline}</p>
          <p className="mt-5 text-base leading-relaxed text-[#9db8c2]">{project.description}</p>
          <ul className="mt-6 space-y-3">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-3 text-sm text-white">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[#007e89] text-[11px] text-white">✓</span>
                {h}
              </li>
            ))}
          </ul>
          {project.link && <div className="mt-8"><ArrowLink href={project.link}>Visit live site</ArrowLink></div>}
        </div>
      </article>
    </Reveal>
  );
}

function LiveWork() {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = projects.filter((p) => filter === "all" || p.kind === filter);
  return (
    <section id="live-work" className="page-pad bg-[#08171d] py-24">
      <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
        <Reveal>
          <SectionLabel>01 / OUR WORK</SectionLabel>
          <h2 className="section-title mt-4">Built by us,<br />loved by people.</h2>
        </Reveal>
        <Reveal delay={100}>
          <div role="tablist" aria-label="Filter projects" className="inline-flex rounded-full border border-white/10 bg-[#0c222b] p-1">
            {filters.map((f) => (
              <button
                key={f.id}
                role="tab"
                aria-selected={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${filter === f.id ? "bg-[#007e89] text-white" : "text-[#9db8c2] hover:text-white"}`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </Reveal>
      </div>

      <div className="mt-16 space-y-24">
        {shown.map((p, i) => <ProjectRow key={p.id} project={p} index={i} />)}
        {shown.length === 0 && <p className="text-[#9db8c2]">Nothing here yet. Check back soon.</p>}
      </div>

      <Reveal className="mt-24">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border-2 border-dashed border-white/20 p-8 sm:flex-row sm:items-center sm:p-10">
          <div>
            <h3 className="font-display text-[28px] font-medium">Your project could be next.</h3>
            <p className="mt-2 max-w-[520px] text-sm leading-relaxed text-[#9db8c2]">More of our client work is on the way. Tell us what you’re dreaming up and we’ll help bring it to life.</p>
          </div>
          <ArrowLink href="#contact">Start a project</ArrowLink>
        </div>
      </Reveal>
    </section>
  );
}

function BusinessPal() {
  const bp = businessPal;
  return (
    <div className="mt-14 overflow-hidden rounded-3xl bg-[#0b2029] text-white">
      {/* intro + screenshot */}
      <div className="relative isolate grid items-center gap-12 p-7 sm:p-12 lg:grid-cols-[.9fr_1.1fr]">
        <div className="drift absolute -left-20 -top-20 -z-10 size-[360px] rounded-full bg-[#e63946]/20 blur-[100px]" />
        <div className="drift absolute -bottom-24 right-0 -z-10 size-[380px] rounded-full bg-[#0061ad]/25 blur-[110px]" style={{ animationDelay: "-6s" }} />
        <Reveal>
          <Badge tone="amber">● Upcoming · Product strategy &amp; overview</Badge>
          <h3 className="mt-6 font-display text-[clamp(44px,5vw,72px)] font-medium leading-[1] tracking-[-0.04em]">{bp.name}</h3>
          <p className="mt-6 text-lg leading-relaxed text-[#bfd5df]">{bp.tagline}</p>
          <div className="mt-8">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#a8e9e0]">INSIDE THE APP</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {bp.insideTheApp.map((c) => <span key={c} className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-[#e3f1f4]">{c}</span>)}
            </div>
          </div>
        </Reveal>
        <Reveal delay={150}>
          <div className="float">
            <BrowserFrame label="Business Pal · Dashboard">
              <Media image={bp.image} video={bp.video} alt="Business Pal dashboard preview" />
            </BrowserFrame>
          </div>
        </Reveal>
      </div>

      {/* capabilities */}
      <div className="border-t border-white/10 p-7 sm:p-12">
        <Reveal><p className="text-[11px] font-semibold tracking-[0.14em] text-[#a8e9e0]">CORE PLATFORM CAPABILITIES</p></Reveal>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {bp.capabilities.map((c, i) => (
            <Reveal key={c.title} delay={i * 100}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition-all hover:-translate-y-1 hover:bg-white/[0.08]">
                <span className="grid size-12 place-items-center rounded-xl bg-[#5eead4]/15 text-[#5eead4]"><Icon name={c.icon} /></span>
                <h4 className="mt-5 font-display text-[22px] font-medium">{c.title}</h4>
                <p className="mt-3 text-sm leading-relaxed text-[#bfd5df]">{c.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* adaptable design */}
      <div className="grid gap-10 border-t border-white/10 p-7 sm:p-12 lg:grid-cols-2">
        <Reveal>
          <p className="text-[11px] font-semibold tracking-[0.14em] text-[#a8e9e0]">ADAPTABLE INDUSTRY DESIGN</p>
          <h4 className="mt-4 font-display text-[clamp(30px,3vw,40px)] font-medium leading-[1.1] tracking-[-0.02em]">One engine. Every kind of business.</h4>
          <div className="mt-6 flex flex-wrap gap-2">
            {bp.industries.map((c) => <span key={c} className="rounded-full bg-[#5eead4]/12 px-4 py-2 text-sm font-medium text-[#a8e9e0]">{c}</span>)}
          </div>
        </Reveal>
        <Reveal delay={120}>
          <ul className="space-y-5">
            {bp.design.map((d) => (
              <li key={d.title} className="flex gap-4">
                <span className="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-[#5eead4] text-xs font-bold text-[#08323a]">✓</span>
                <p className="text-sm leading-relaxed text-[#bfd5df]"><strong className="font-semibold text-white">{d.title}:</strong> {d.text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      {/* setup */}
      <div className="border-t border-white/10 p-7 sm:p-12">
        <Reveal><p className="text-[11px] font-semibold tracking-[0.14em] text-[#a8e9e0]">INSTANT AUTOMATED SETUP</p></Reveal>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {bp.setup.map((s, i) => (
            <Reveal key={s.title} delay={i * 90}>
              <div className="relative h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <span className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-[#5eead4] to-[#7dd3fc] font-display text-base font-bold text-[#08323a]">{i + 1}</span>
                <h4 className="mt-4 font-display text-xl font-medium">{s.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-[#bfd5df]">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* takeaways */}
      <div className="grid gap-5 border-t border-white/10 p-7 sm:p-12 md:grid-cols-2">
        {bp.takeaways.map((t, i) => (
          <Reveal key={t.title} delay={i * 100}>
            <div className="h-full rounded-2xl border-l-4 border-[#5eead4] bg-white/[0.05] p-7">
              <h4 className="font-display text-[22px] font-medium">{t.title}</h4>
              <p className="mt-3 text-sm leading-relaxed text-[#bfd5df]">{t.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

function Service24() {
  return (
    <Reveal className="mt-8">
      <div className="relative isolate overflow-hidden rounded-3xl border border-[#1d4455] bg-gradient-to-br from-[#08161c] to-[#0f2b36] p-7 text-white sm:p-12">
        <div className="grid-bg absolute inset-0 -z-10 opacity-60" />
        <div className="drift absolute -right-16 -top-16 -z-10 size-[320px] rounded-full bg-[#007e89]/30 blur-[90px]" />
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <Badge tone="light"><span className="pulse-dot size-2 rounded-full bg-[#5eead4]" />Passion project · In planning</Badge>
            <h3 className="mt-6 font-display text-[clamp(44px,5vw,72px)] font-medium leading-[1] tracking-[-0.04em]">{service24.name}</h3>
            <p className="mt-3 font-display text-xl text-[#5eead4]">{service24.tagline}</p>
            <p className="mt-5 max-w-[520px] text-base leading-relaxed text-[#bfd5df]">{service24.description}</p>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white">Updates coming soon <span aria-hidden="true">→</span></p>
          </div>
          <ol className="space-y-4">
            {service24.phases.map((p, i) => (
              <li key={p} className="flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <span className="grid size-11 place-items-center rounded-xl bg-[#5eead4]/15 font-display text-lg text-[#5eead4]">0{i + 1}</span>
                <div className="flex-1">
                  <p className="font-display text-xl font-medium">{p}</p>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-1/3 animate-pulse rounded-full bg-gradient-to-r from-[#5eead4] to-[#7dd3fc]" />
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Reveal>
  );
}

function Upcoming() {
  return (
    <section id="upcoming" className="page-pad bg-[#0c222b] py-24">
      <Reveal>
        <SectionLabel>02 / UPCOMING PROJECTS</SectionLabel>
        <h2 className="section-title mt-4">What we’re building next.</h2>
        <p className="mt-5 max-w-[560px] text-base leading-relaxed text-[#9db8c2]">A peek behind the curtain at the products currently taking shape in our studio.</p>
      </Reveal>
      <BusinessPal />
      <Service24 />
    </section>
  );
}

function Cta() {
  return (
    <section className="page-pad bg-[#102d3a] py-20 text-center text-white">
      <Reveal>
        <h2 className="mx-auto max-w-[760px] font-display text-[clamp(38px,4.5vw,60px)] font-medium leading-[1.06] tracking-[-0.03em]">Have an idea worth <span className="gradient-text">building?</span></h2>
        <p className="mx-auto mt-5 max-w-[480px] text-base leading-relaxed text-[#bfd5df]">Let’s turn it into the next project on this page.</p>
        <div className="mt-8 flex justify-center"><ArrowLink href="#contact">Let’s connect</ArrowLink></div>
      </Reveal>
    </section>
  );
}

export default function Projects() {
  return (
    <>
      <Hero />
      <LiveWork />
      <Upcoming />
      <Cta />
    </>
  );
}
