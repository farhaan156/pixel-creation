import { useState } from "react";
import ContactForm from "../components/ContactForm";
import Reveal from "../components/Reveal";
import CountUp from "../components/CountUp";
import PixelField from "../components/PixelField";
import Tilt from "../components/Tilt";
import { ArrowLink, Badge, SectionLabel, Word } from "../components/ui";
import { businessPal, founders, principles, projects, services } from "../data/content";

function Hero() {
  return (
    <section className="page-pad relative isolate overflow-hidden bg-[#0b2029] pb-20 pt-[120px] text-white lg:pt-[130px]">
      <div className="grid-bg absolute inset-0 -z-10" />
      <div className="drift absolute -left-20 top-10 -z-10 size-[420px] rounded-full bg-[#007e89]/35 blur-[110px]" />
      <div className="drift absolute bottom-16 right-0 -z-10 size-[460px] rounded-full bg-[#0061ad]/35 blur-[120px]" style={{ animationDelay: "-7s" }} />

      <div className="grid items-center gap-6 lg:grid-cols-[1.05fr_.95fr]">
        <div className="max-w-[680px]">
          <Reveal>
            <p className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold tracking-[0.12em] text-[#a8e9e0]">
              <span className="pulse-dot size-2 rounded-full bg-[#5eead4]" />
              SOUTH AFRICAN ROOTS. LIMITLESS POSSIBILITIES.
            </p>
          </Reveal>
          <h1 className="mt-8 font-display text-[clamp(48px,6vw,86px)] font-medium leading-[1.04] tracking-[-0.04em]">
            <Word i={0}>Big</Word> <Word i={1}>ideas.</Word>
            <br />
            <Word i={2}><span className="gradient-text">Extraordinary</span></Word>
            <br />
            <Word i={3}>digital</Word> <Word i={4}>realities.</Word>
          </h1>
          <Reveal delay={500}>
            <p className="mt-8 max-w-[560px] text-lg leading-relaxed text-[#bfd5df]">
              We’re Pixel Creation. Three creators, one shared vision: to reinvent your ideas into websites and apps that move you forward.
            </p>
          </Reveal>
          <Reveal delay={600} className="mt-9 flex flex-wrap gap-3.5">
            <ArrowLink href="#/projects">See our projects</ArrowLink>
            <ArrowLink href="#contact" variant="ghost">Start a project</ArrowLink>
          </Reveal>
        </div>

        <Reveal delay={250}>
          <div className="relative mx-auto aspect-square w-full max-w-[580px]">
            <PixelField className="fade-edges absolute inset-0 size-full" />
            <div className="pointer-events-none absolute inset-0 grid place-items-center">
              <img src="/assets/logo-full.png" alt="Pixel Creation logo" className="float w-[66%] drop-shadow-[0_0_44px_rgb(94_234_212/0.28)]" />
            </div>
            <p className="pointer-events-none absolute inset-x-0 bottom-3 text-center text-[11px] font-semibold tracking-[0.3em] text-[#7fa3b0]">HOVER THE PIXELS</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Stats() {
  const items = [
    { n: founders.length, label: "Founders", note: "three creators" },
    { n: projects.length + 2, label: "Projects", note: "live and in motion" },
    { n: services.length, label: "Services", note: "landing pages to apps" },
    { n: 1, label: "Vision", note: "one shared goal" },
  ];
  return (
    <section className="page-pad relative -mt-px bg-[#0b2029] pb-16">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {items.map((it, i) => (
          <Reveal key={it.label} delay={i * 90}>
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur">
              <p className="font-display text-[clamp(40px,4.5vw,60px)] font-medium leading-none"><span className="gradient-text"><CountUp to={it.n} /></span></p>
              <p className="mt-3 font-display text-lg text-white">{it.label}</p>
              <p className="text-xs text-[#9db8c2]">{it.note}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Marquee() {
  const row1 = [...principles, ...principles, ...principles, ...principles];
  const tools = ["REACT", "TYPESCRIPT", "VITE", "TAILWIND CSS", "VERCEL", "GITHUB", "UI DESIGN", "WEB APPS"];
  const row2 = [...tools, ...tools, ...tools];
  return (
    <div className="overflow-hidden border-y border-white/10 bg-[#0c222b] py-6" aria-hidden="true">
      <div className="marquee-track flex gap-12">
        {row1.map((item, i) => (
          <span key={i} className="flex items-center gap-12 whitespace-nowrap font-display text-2xl font-medium text-white">
            {item}
            <i className="size-2.5 bg-[#5eead4] shadow-[0_0_12px_#5eead4]" />
          </span>
        ))}
      </div>
      <div className="marquee-rev mt-4 flex gap-12">
        {row2.map((item, i) => (
          <span key={i} className="outline-text-sm flex items-center gap-12 whitespace-nowrap font-display text-4xl font-bold tracking-wide">
            {item}
            <i className="size-2 bg-[#0061ad]" />
          </span>
        ))}
      </div>
    </div>
  );
}

function Services({ onPick }: { onPick: (name: string) => void }) {
  return (
    <section id="services" className="page-pad bg-[#0c222b] py-24">
      <div className="grid items-end gap-8 lg:grid-cols-[1fr_430px]">
        <Reveal>
          <SectionLabel>01 / OUR SERVICES</SectionLabel>
          <h2 className="section-title mt-4">Your next chapter,<br />built for the web.</h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="text-base leading-relaxed text-[#9db8c2]">From your first landing page to a full online store, and custom apps beyond. Choose the right starting point for your ambition.</p>
        </Reveal>
      </div>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <Reveal key={s.name} delay={(i % 3) * 90}>
            <Tilt className="h-full rounded-2xl">
            <button
              type="button"
              onClick={() => {
                onPick(s.name);
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group relative flex h-full min-h-[240px] w-full flex-col gap-4 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-7 text-left transition-all duration-300 hover:-translate-y-1.5 hover:border-[#007e89] hover:bg-[#102d3a] hover:shadow-[0_30px_60px_-30px_rgb(16_45_58/0.7)]"
            >
              <div className="flex justify-between text-xs font-semibold text-[#4fd1d9] transition-colors group-hover:text-[#5eead4]">
                <span>{String(i + 1).padStart(2, "0")}</span>
                <span className="text-xl font-normal transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
              </div>
              <h3 className="font-display text-[22px] font-medium leading-[1.2] text-white transition-colors group-hover:text-white">{s.name}</h3>
              <p className="flex-1 text-sm leading-relaxed text-[#9db8c2] transition-colors group-hover:text-[#c2d9e1]">{s.description}</p>
              <p className="text-xs font-semibold text-[#4fd1d9] transition-colors group-hover:text-[#a8e9e0]">Ideal for: {s.fit}</p>
            </button>
            </Tilt>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-10 flex flex-col justify-between gap-3 text-sm sm:flex-row">
        <span className="text-[#9db8c2]">Not sure where to start? We’ll help you find the right fit.</span>
        <a href="#contact" className="font-semibold text-[#4fd1d9]">Tell us about your idea ↗</a>
      </Reveal>
    </section>
  );
}

function FeaturedWork() {
  const tiles = [
    { name: projects[0].name, label: "Website", text: projects[0].tagline, image: projects[0].image, video: undefined as string | undefined },
    { name: businessPal.name, label: "Upcoming app", text: "One engine for inventory, inquiries and marketing.", image: businessPal.image, video: businessPal.video },
    { name: projects[1].name, label: "App", text: projects[1].tagline, image: undefined, video: undefined as string | undefined, icon: projects[1].icon },
  ];
  return (
    <section className="page-pad bg-[#08171d] py-24">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <Reveal>
          <SectionLabel>02 / SELECTED WORK</SectionLabel>
          <h2 className="section-title mt-4">Things we’ve built,<br />and what’s next.</h2>
        </Reveal>
        <Reveal delay={100}><ArrowLink href="#/projects" variant="light">View all projects</ArrowLink></Reveal>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {tiles.map((t, i) => (
          <Reveal key={t.name} delay={i * 110}>
            <Tilt className="h-full rounded-2xl">
            <a href="#/projects" className="group block overflow-hidden rounded-2xl border border-white/10 bg-[#0c222b] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgb(16_45_58/0.5)]">
              <div className="aspect-[16/10] overflow-hidden bg-[#102d3a]">
                {t.video ? (
                  <video src={t.video} poster={t.image} autoPlay muted loop playsInline preload="metadata" className="size-full object-cover object-left-top" aria-label={`${t.name} preview`} />
                ) : t.image ? (
                  <img src={t.image} alt={t.name} loading="lazy" className="size-full object-cover object-left-top transition-transform duration-700 group-hover:scale-105" />
                ) : (
                  <div className="flex size-full items-center justify-center bg-gradient-to-br from-[#12384a] to-[#0b3a42]">{t.icon ? <img src={t.icon} alt={`${t.name} app icon`} className="size-28 rounded-3xl shadow-[0_20px_50px_-10px_rgb(94_234_212/0.5)] ring-1 ring-white/20 transition-transform duration-700 group-hover:scale-110" /> : <span className="text-5xl">📸</span>}</div>
                )}
              </div>
              <div className="p-6">
                <Badge tone={t.label.startsWith("Upcoming") ? "amber" : "teal"}>{t.label}</Badge>
                <h3 className="mt-3 font-display text-2xl font-medium">{t.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9db8c2]">{t.text}</p>
              </div>
            </a>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Story() {
  const steps = [
    ["Discover the possibility", "Start with the challenge. Find the opportunity."],
    ["Shape the experience", "Bring creative thinking and technical craft together."],
    ["Build what’s next", "Turn a shared vision into a digital reality."],
  ];
  return (
    <section id="story" className="page-pad relative isolate overflow-hidden bg-[#102d3a] py-24">
      <div className="drift absolute -right-24 top-0 -z-10 size-[420px] rounded-full bg-[#007e89]/25 blur-[100px]" />
      <p className="outline-text pointer-events-none absolute -bottom-6 left-0 -z-10 select-none whitespace-nowrap font-display text-[22vw] font-bold leading-none" aria-hidden="true">PIXEL</p>
      <div className="grid gap-14 lg:grid-cols-2 lg:gap-24">
        <Reveal>
          <SectionLabel light>03 / THE PIXEL CREATION STORY</SectionLabel>
          <h2 className="mt-7 font-display text-[clamp(46px,5vw,68px)] font-medium leading-[1.08] tracking-[-0.03em] text-white">
            Not just building.<br /><span className="gradient-text">Reinventing.</span>
          </h2>
        </Reveal>
        <Reveal delay={120} className="space-y-5">
          <h3 className="font-display text-[26px] font-medium text-white">A house of workmanship.</h3>
          <p className="text-[17px] leading-relaxed text-[#bfd5df]">
            Born in the B.Computing program at STADIO by three pioneering students, Pixel Creation is a house of workmanship dedicated to innovation. We don’t just build, we reinvent and elevate ideas into extraordinary digital solutions that bridge challenges and success.
          </p>
          <p className="text-sm font-semibold text-[#a8e9e0]">Every idea deserves more than ordinary.</p>
        </Reveal>
      </div>
      <div className="mt-16 grid gap-6 border-t border-[#34515f] pt-10 sm:grid-cols-3">
        {steps.map((step, i) => (
          <Reveal key={step[0]} delay={i * 110}>
            <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-colors hover:bg-white/[0.08]">
              <p className="font-display text-4xl font-medium text-[#5eead4]/80">0{i + 1}</p>
              <h3 className="mt-4 font-display text-[20px] font-medium text-white">{step[0]}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#bfd5df]">{step[1]}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-5" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
    </svg>
  );
}

function Founders() {
  return (
    <section id="founders" className="page-pad relative isolate overflow-hidden bg-[#08171d] py-24">
      <div className="drift absolute -left-24 top-1/3 -z-10 size-[400px] rounded-full bg-[#0061ad]/25 blur-[110px]" />
      <div className="drift absolute -right-20 bottom-0 -z-10 size-[380px] rounded-full bg-[#007e89]/25 blur-[110px]" style={{ animationDelay: "-6s" }} />
      <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
        <Reveal>
          <SectionLabel>04 / MEET THE FOUNDERS</SectionLabel>
          <h2 className="section-title mt-4">Three minds. One shared vision.</h2>
        </Reveal>
        <Reveal delay={100}><p className="text-sm leading-relaxed text-[#9db8c2]">Different strengths. The same commitment<br className="hidden lg:block" /> to making something extraordinary.</p></Reveal>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {founders.map((f, i) => (
          <Reveal key={f.name} delay={i * 110}>
            <Tilt className="group h-full rounded-2xl">
              <article className="glass h-full min-h-[340px] rounded-2xl border border-white/10 p-8 transition-colors duration-300 group-hover:border-[#5eead4]/40">
                <div className="flex items-center justify-between text-[11px] font-semibold text-[#4fd1d9]">
                  <span>PIXEL / 0{i + 1}</span>
                  <a
                    href={f.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${f.name} on LinkedIn`}
                    className="li-btn grid size-10 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition-all duration-300 hover:bg-[#0a66c2]"
                  >
                    <LinkedInIcon />
                  </a>
                </div>
                <span className="relative mt-5 grid size-[68px] place-items-center">
                  <span className="avatar-ring absolute inset-0 rounded-full" />
                  {f.photo ? (
                    <img src={f.photo} alt={f.name} className="relative size-[62px] rounded-full object-cover" />
                  ) : (
                    <span className="relative grid size-[62px] place-items-center rounded-full bg-[#0b2029] font-display text-xl text-white">
                      {f.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                    </span>
                  )}
                </span>
                <h3 className="mt-6 max-w-[270px] font-display text-[30px] font-medium leading-[1.1] tracking-[-0.03em]">
                  <a href={f.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${f.name} on LinkedIn`} className="underline-offset-4 transition-colors hover:text-[#5eead4] hover:underline">{f.name}</a>
                </h3>
                <p className="mt-4 text-[11px] font-semibold tracking-wider text-[#5eead4]">{f.role}</p>
                <p className="mt-4 text-sm leading-relaxed text-[#9db8c2]">{f.description}</p>
              </article>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Why() {
  return (
    <section className="page-pad grid gap-10 bg-[#0d2b33] py-20 lg:min-h-[400px] lg:grid-cols-[510px_1fr] lg:items-center lg:gap-20">
      <Reveal>
        <SectionLabel>05 / WHY PIXEL CREATION?</SectionLabel>
        <h2 className="mt-4 font-display text-[clamp(38px,4vw,48px)] font-medium leading-[1.1] tracking-[-0.03em]">Technical expertise.<br />Creative craftsmanship.</h2>
      </Reveal>
      <Reveal delay={120}>
        <p className="text-lg leading-relaxed text-[#9db8c2]">Three passionate talents with one unified vision, combining technical expertise and creative craftsmanship to reinvent ideas and build the future together.</p>
        <p className="mt-6 text-base font-semibold text-[#4fd1d9]">Your ambition. Our collective craft.</p>
      </Reveal>
    </section>
  );
}

function Contact({ service, setService }: { service: string; setService: (v: string) => void }) {
  return (
    <section id="contact" className="page-pad grid gap-14 bg-[#0c222b] py-24 lg:grid-cols-[.85fr_1.15fr] lg:items-center lg:gap-24">
      <Reveal>
        <SectionLabel>06 / LET’S CONNECT</SectionLabel>
        <h2 className="mt-6 font-display text-[clamp(46px,5vw,60px)] font-medium leading-[1.06] tracking-[-0.03em]">Great things start<br />with a hello.</h2>
        <p className="mt-7 text-base leading-relaxed text-[#9db8c2]">Have an idea, a challenge, or a “what if”? Send us a quick message. Let’s create something extraordinary together.</p>
        <div className="mt-12">
          <p className="text-[11px] font-semibold tracking-wider text-[#4fd1d9]">SOUTH AFRICAN CREATIVITY. DIGITAL POSSIBILITY.</p>
          <p className="mt-1.5 text-sm text-[#9db8c2]">From your first idea to your next chapter.</p>
        </div>
      </Reveal>
      <Reveal delay={120}><ContactForm service={service} onServiceChange={setService} /></Reveal>
    </section>
  );
}

export default function Home() {
  const [service, setService] = useState("");
  return (
    <>
      <Hero />
      <Stats />
      <Marquee />
      <Services onPick={setService} />
      <FeaturedWork />
      <Story />
      <Founders />
      <Why />
      <Contact service={service} setService={setService} />
    </>
  );
}
