import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { PREVIEW_MODE } from "@/lib/site";
import { PREVIEW_OWNER } from "@/lib/preview";
import { FACTS, NAV, SERVICES } from "@/lib/facts";
import { FakeLink } from "@/components/fake-link";
import { Frame, Logo } from "@/components/logo";
import { Magnetic } from "@/components/parts/motion";

// Header logo: stacked logo (1.6:1), so 品味總管 §1 "square or stacked": desktop 64px, phone 46px tall; shrink-0.
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-night/95 text-paper backdrop-blur">
      <div className="wrap flex h-[70px] items-center justify-between gap-4 md:h-[92px]">
        <Link to="/" className="shrink-0 no-underline" aria-label="Art's Automotive Service Centre home">
          <Logo mono="#ffffff" animate className="h-[46px] w-auto md:h-[64px]" />
        </Link>
        <nav className="hidden items-center gap-9 lg:flex" aria-label="Main">
          {NAV.map((m) => (
            <FakeLink key={m.href} href={m.href} className="navlink text-[16px] font-semibold uppercase tracking-[.12em] no-underline">{m.label}</FakeLink>
          ))}
        </nav>
        <div className="flex items-center gap-2 md:gap-3">
          <a href={FACTS.phoneHref} className="btn btn-amber !min-h-[48px] !px-5 max-md:hidden">{FACTS.phone}</a>
          <a href={FACTS.phoneHref} className="grid h-11 w-11 place-items-center rounded-full bg-amber text-night md:hidden" aria-label={`Call ${FACTS.phone}`}>
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" /></svg>
          </a>
          <button className="grid h-11 w-11 place-items-center lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            <span className="relative block h-4 w-6" aria-hidden="true">
              <span className={`absolute left-0 top-0 h-[2px] w-6 bg-paper transition-transform duration-300 ${open ? "translate-y-[7px] rotate-45" : ""}`} />
              <span className={`absolute left-0 top-[7px] h-[2px] w-4 bg-amber transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 top-[14px] h-[2px] w-6 bg-paper transition-transform duration-300 ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>
      {open && (
        <nav className="wrap pb-6 lg:hidden" aria-label="Mobile">
          {NAV.map((m) => (
            <FakeLink key={m.href} href={m.href} className="block border-b border-white/10 py-3 font-display text-[30px] font-semibold no-underline">{m.label}</FakeLink>
          ))}
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#estimate" onClick={() => setOpen(false)} className="btn btn-amber">Get an estimate</a>
            <a href={FACTS.phoneHref} className="btn btn-line">{FACTS.phone}</a>
          </div>
        </nav>
      )}
    </header>
  );
}

/**
 * Footer moment: the odometer. The shop's phone number sits in a row of odometer wheels.
 * They roll into place when the footer comes into view; afterwards moving the cursor across the
 * footer spins the wheels a little, like the trip meter ticking over, and they settle back.
 */
const DIGITS = "6048798555".split("").map(Number);
function Odometer() {
  const box = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const el = box.current!;
    const wheels = [...el.querySelectorAll<HTMLElement>(".odo-w")];
    const place = (extra: number[] = []) => wheels.forEach((w, i) => w.style.setProperty("--d", String(DIGITS[i] + 10 * (extra[i] ?? 0))));
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { el.classList.add("no-anim"); place(); return; }
    wheels.forEach((w) => w.style.setProperty("--d", "0"));
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { place(DIGITS.map(() => 1)); io.disconnect(); } }, { threshold: 0.5 });
    io.observe(el);
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine) return () => io.disconnect();
    const host = el.closest("footer")!;
    let t = 0;
    const move = (e: PointerEvent) => {
      wheels.forEach((w, i) => {
        const b = w.getBoundingClientRect(); const d = Math.abs(e.clientX - (b.left + b.width / 2));
        w.style.setProperty("--nudge", d < 90 ? String(((90 - d) / 90) * 0.35) : "0");
      });
      window.clearTimeout(t);
      t = window.setTimeout(() => wheels.forEach((w) => w.style.setProperty("--nudge", "0")), 600);
    };
    host.addEventListener("pointermove", move);
    return () => { io.disconnect(); host.removeEventListener("pointermove", move); window.clearTimeout(t); };
  }, []);
  const groups = [[0, 3], [3, 6], [6, 10]];
  return (
    <a ref={box} href={FACTS.phoneHref} className="odo inline-flex items-center gap-2 no-underline md:gap-3" aria-label={`Call ${FACTS.phone}`}>
      {groups.map(([a, b], gi) => (
        <span key={gi} className="flex gap-[3px] md:gap-1">
          {DIGITS.slice(a, b).map((_, k) => (
            <span key={k} className="odo-cell" aria-hidden="true">
              <span className="odo-w">
                {Array.from({ length: 30 }, (_, n) => <span key={n}>{n % 10}</span>)}
              </span>
            </span>
          ))}
        </span>
      ))}
    </a>
  );
}

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-night text-paper">
      <div className="ticks-top" aria-hidden="true" />
      <Frame className="pointer-events-none absolute left-1/2 top-[4%] w-[150%] -translate-x-1/2 opacity-[.07] md:top-[6%] md:w-[min(1240px,96%)]" color="#6FA4E3" />
      <div className="wrap relative pt-16 md:pt-24">
        <p className="kicker text-amber">Back on the road</p>
        <p className="mt-3 font-display text-[46px] font-semibold leading-[0.95] md:text-[80px]">One call gets it <span className="text-amber">rolling.</span></p>
        <div className="mt-8 md:mt-10"><Odometer /><p className="mt-3 text-[17px] text-[#B5C4DA]">Call the shop: <a href={FACTS.phoneHref} className="font-semibold text-paper no-underline hover:text-amber">{FACTS.phone}</a></p></div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Magnetic><a href="#estimate" className="btn btn-amber">Get an estimate</a></Magnetic>
          <Magnetic><a href={FACTS.maps} target="_blank" rel="noopener" className="btn btn-line">Directions</a></Magnetic>
        </div>
        <div className="mt-14 grid gap-10 border-t border-white/10 pt-10 md:grid-cols-[1.3fr_1fr_1fr]">
          <div className="text-[16px] leading-[1.7]">
            <Logo mono="#ffffff" className="h-[72px] w-auto" />
            <p className="mt-4 max-w-[38ch] text-[#B5C4DA]">{FACTS.tagline} in Vancouver for over {FACTS.years} years. {FACTS.badge}.</p>
          </div>
          <div className="text-[16px] leading-[1.8]">
            <p className="kicker mb-3 text-[#B5C4DA]">Services</p>
            <div className="grid grid-cols-2 gap-x-6 md:grid-cols-1">
              {SERVICES.slice(0, 6).map((s) => <FakeLink key={s.slug} href={s.href} className="block no-underline hover:text-amber">{s.title}</FakeLink>)}
              <a href="#services" className="block no-underline hover:text-amber">All services →</a>
            </div>
          </div>
          <div className="text-[16px] leading-[1.8]">
            <p className="kicker mb-3 text-[#B5C4DA]">The shop</p>
            <a href={FACTS.maps} target="_blank" rel="noopener" className="block no-underline hover:text-amber">{FACTS.street}<br />{FACTS.city}</a>
            <p className="mt-3 text-[#B5C4DA]">{FACTS.payments.join(" · ")}</p>
          </div>
        </div>
      </div>
      <div className="relative mt-12 border-t border-white/10">
        <div className="wrap flex flex-col gap-1.5 py-5 text-[14px] text-[#B5C4DA] md:flex-row md:flex-wrap md:justify-between">
          <span>© {year} {FACTS.name}</span>
          <span>Design concept for portfolio purposes only. Not the official website of {FACTS.name}.</span>
          <span>Web design by <a href={PREVIEW_OWNER.url} className="no-underline hover:text-amber">{PREVIEW_OWNER.name}</a></span>
          {PREVIEW_MODE && <span className="w-full">Design preview. All images and design © {PREVIEW_OWNER.name} until purchase.</span>}
        </div>
      </div>
    </footer>
  );
}

/** Loader: key-on. The speedo needle sweeps to the stop and back, the logo frame lights, the night lifts. */
export function Loader() {
  return (
    <div className="ld-sheet" aria-hidden="true">
      <div className="ld-stage">
        <svg viewBox="0 0 200 140" className="ld-gauge">
          <path d="M30 120A80 80 0 1 1 170 120" fill="none" stroke="#2C6CB6" strokeWidth="6" strokeLinecap="round" />
          {Array.from({ length: 9 }, (_, i) => {
            const a = ((-210 + i * 30) * Math.PI) / 180;
            return <line key={i} x1={100 + 70 * Math.cos(a)} y1={100 + 70 * Math.sin(a)} x2={100 + 58 * Math.cos(a)} y2={100 + 58 * Math.sin(a)} stroke="#E8EEF6" strokeWidth="3" strokeLinecap="round" />;
          })}
          <g className="ld-needle"><path d="M100 96L164 100L100 104z" fill="#FFB21A" /></g>
          <circle cx="100" cy="100" r="9" fill="#0A1426" stroke="#2C6CB6" strokeWidth="3" />
        </svg>
        <Logo mono="#ffffff" className="ld-logo" />
      </div>
    </div>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </>
  );
}
