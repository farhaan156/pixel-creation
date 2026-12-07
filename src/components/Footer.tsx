import { CONTACT_EMAIL } from "../data/content";

export default function Footer() {
  return (
    <footer className="page-pad bg-[#0b2029] py-14 text-[#bfd5df]">
      <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <img src="/assets/logo-full.png" alt="Pixel Creation" className="mb-4 h-24 w-auto" />
          <strong className="sr-only">PIXEL CREATION</strong>
          <span className="mt-1.5 block text-[10px] font-semibold tracking-[0.4em] text-[#5eead4]">SOUTH AFRICA</span>
          <p className="mt-5 max-w-[320px] text-sm leading-relaxed">Three creators. One vision. Extraordinary possibilities. A little pixel, a bigger possibility.</p>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-[#5eead4]">EXPLORE</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><a className="hover:text-white" href="#/">Home</a></li>
            <li><a className="hover:text-white" href="#services">Services</a></li>
            <li><a className="hover:text-white" href="#/projects">Projects</a></li>
            <li><a className="hover:text-white" href="#founders">Founders</a></li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-[#5eead4]">SAY HELLO</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><a className="hover:text-white" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
            <li><a className="hover:text-white" href="#contact">Send us a message ↗</a></li>
          </ul>
        </div>
      </div>
      <p className="mt-12 border-t border-white/10 pt-6 text-xs">© {new Date().getFullYear()} Pixel Creation South Africa</p>
    </footer>
  );
}
