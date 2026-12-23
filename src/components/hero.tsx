import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Dash } from "@/components/dash";
import { FakeLink } from "@/components/fake-link";
import { Magnetic } from "@/components/parts/motion";
import { FACTS, PHOTOS } from "@/lib/facts";

// Hero 工廠 v2 — L01 words left / art right (phones: art on top, words below)
// · B custom "the dash" (instrument cluster: tach follows the cursor, speedo catches up, telltale lights explain themselves)
// · R custom iris (circle opens from the tach) / needle sweep (conic wipe) / louvres (horizontal slats)
// · T custom odometer roll (letters roll up) / backlight flicker (words switch on) / lines slide
// · C custom gear gate (1–4, the current gear fills as the slide runs)
// Heights (品味總管 §1): phone stacks art + words, so max(660, min(760, 100svh−header−24));
// tablet min(74svh, 700); laptop/desktop max(540, min(80svh, 750, 100svh−header−100)).
const HERO_H =
  "h-[max(640px,min(700px,calc(100svh-96px)))] md:h-[min(74svh,700px)] lg:h-[max(540px,min(80svh,750px,calc(100svh-188px)))]";

type Reveal = "none" | "iris" | "sweep" | "louvre";
type Fx = "roll" | "flick" | "slide";
type Slide = { key: string; img?: string; alt?: string; pos?: string; reveal: Reveal; fx: Fx; kicker: string; title: string[]; body: string; ctas: ReactNode };

const SLIDES: Slide[] = [
  {
    key: "dash", reveal: "none", fx: "roll",
    kicker: "Auto repair · 675 Clark Drive, Vancouver",
    title: ["Good & honest", "auto repair."],
    body: `For over ${FACTS.years} years, Art and his crew have fixed import and domestic cars right the first time. Something on your dash lit up? Tap the light.`,
    ctas: (
      <>
        <Magnetic><a href={FACTS.phoneHref} className="btn btn-amber">Call {FACTS.phone}</a></Magnetic>
        <Magnetic><a href="#estimate" className="btn btn-line">Get an estimate</a></Magnetic>
      </>
    ),
  },
  {
    key: "bays", img: PHOTOS.bays.src, alt: PHOTOS.bays.alt, pos: "60% 50%", reveal: "iris", fx: "flick",
    kicker: "Complete automotive service",
    title: ["Import and", "domestic."],
    body: "Engines, brakes, transmissions, electrical, cooling, suspension, exhaust and A/C. One shop for the whole car.",
    ctas: (
      <>
        <a href="#services" className="btn btn-amber">See all services</a>
        <a href={FACTS.phoneHref} className="btn btn-line">{FACTS.phone}</a>
      </>
    ),
  },
  {
    key: "engine", img: PHOTOS.engine.src, alt: PHOTOS.engine.alt, pos: "45% 50%", reveal: "sweep", fx: "slide",
    kicker: "Fixed right the first time",
    title: ["A bad day,", "made shorter."],
    body: "It's always a bad day when your car breaks down. Call for an estimate and let Art and his crew get you back on the road fast.",
    ctas: (
      <>
        <a href="#estimate" className="btn btn-amber">Request an estimate</a>
        <FakeLink href="/about" className="btn btn-line">Meet Art's crew</FakeLink>
      </>
    ),
  },
  {
    key: "brake", img: PHOTOS.brake.src, alt: PHOTOS.brake.alt, pos: "50% 50%", reveal: "louvre", fx: "flick",
    kicker: "BCAA Approved Auto Repair",
    title: ["Brakes you", "can trust."],
    body: "Brake inspection, repair and replacement from a BCAA Approved Auto Repair shop on Clark Drive.",
    ctas: (
      <>
        <FakeLink href="/services/brake-service" className="btn btn-amber">Brake service</FakeLink>
        <a href="#estimate" className="btn btn-line">Get an estimate</a>
      </>
    ),
  },
];

const DUR = 7500;
const SLATS = 7;

function Title({ lines, fx, main }: { lines: string[]; fx: Fx; main: boolean }) {
  const Tag = main ? "h1" : "h2";
  let n = 0;
  return (
    <Tag className={`hx hx-${fx} text-[clamp(44px,min(6vw,10.5svh),96px)] leading-[0.92]`}>
      {lines.map((l, li) => (
        <span key={li} className={`block ${li === lines.length - 1 ? "text-amber" : ""} ${fx !== "flick" ? "overflow-hidden pb-[.08em]" : ""}`}>
          {fx === "slide" ? (
            <span className="hx-p inline-block" style={{ ["--i" as string]: li }}>{l}</span>
          ) : fx === "flick" ? (
            l.split(" ").map((w, wi) => <span key={wi} className="hx-p inline-block pr-[.24em]" style={{ ["--i" as string]: n++ }}>{w}</span>)
          ) : (
            l.split(" ").map((w, wi) => (
              <span key={wi} className="inline-block whitespace-nowrap pr-[.24em]">
                {w.split("").map((c, ci) => <span key={ci} className="hx-p inline-block" style={{ ["--i" as string]: n++ }}>{c}</span>)}
              </span>
            ))
          )}
        </span>
      ))}
    </Tag>
  );
}

export function Hero() {
  const [cur, setCur] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  const go = useCallback((n: number) => setCur((n + SLIDES.length) % SLIDES.length), []);
  useEffect(() => { if (matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true); }, []);
  useEffect(() => {
    window.clearTimeout(timer.current);
    if (paused) return;
    const d = cur === 0 ? DUR + 3000 : DUR;
    timer.current = window.setTimeout(() => go(cur + 1), d);
    return () => window.clearTimeout(timer.current);
  }, [cur, paused, go]);

  return (
    <section
      className={`hero relative isolate overflow-hidden bg-night text-paper ${HERO_H}`}
      aria-roledescription="carousel"
      aria-label="Art's Automotive"
      onFocusCapture={() => setPaused(true)}
    >
      <div className="speedlines pointer-events-none absolute inset-0" />
      {SLIDES.map((s, i) => {
        const on = i === cur;
        return (
          <div key={s.key} className={`slide absolute inset-0 ${on ? "is-on" : ""}`} aria-hidden={!on} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${SLIDES.length}`}>
            {s.img ? (
              <div className={`rv rv-${s.reveal} absolute inset-0`}>
                {s.reveal === "louvre" ? (
                  <div className="absolute inset-0 flex flex-col">
                    {Array.from({ length: SLATS }, (_, k) => (
                      <div key={k} className="rv-slat relative w-full flex-1 overflow-hidden" style={{ ["--k" as string]: k }}>
                        <img src={s.img} alt={k === 0 ? s.alt : ""} className="absolute left-0 w-full max-w-none object-cover" style={{ height: `${SLATS * 100}%`, top: `${-k * 100}%`, objectPosition: s.pos }} loading="lazy" />
                      </div>
                    ))}
                  </div>
                ) : (
                  <img src={s.img} alt={s.alt} className="rv-img absolute inset-0 h-full w-full object-cover" style={{ objectPosition: s.pos }} loading={i === 1 ? "eager" : "lazy"} />
                )}
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(9,19,38,.94)_0%,rgba(9,19,38,.78)_40%,rgba(9,19,38,.18)_78%)] max-md:bg-[linear-gradient(0deg,rgba(9,19,38,.97)_0%,rgba(9,19,38,.88)_55%,rgba(9,19,38,.35)_90%)]" />
              </div>
            ) : (
              <div className="absolute inset-0">
                <div className="absolute left-1/2 top-[3%] w-[min(94%,520px)] -translate-x-1/2 md:left-auto md:right-[3%] md:top-1/2 md:w-[52%] md:-translate-x-0 md:-translate-y-[54%] lg:right-[4%] lg:w-[50%]">
                  {on || i === 0 ? <Dash /> : null}
                </div>
              </div>
            )}
            <div className="wrap relative flex h-full flex-col justify-end pb-[84px] md:justify-center md:pb-[70px] lg:pb-[64px]">
              <div className={`hcopy max-w-[600px] ${s.img ? "" : "md:max-w-[46%]"}`}>
                <p className="hin kicker text-amber" style={{ ["--i" as string]: 0 }}>{s.kicker}</p>
                <div className="mt-3 md:mt-4"><Title lines={s.title} fx={s.fx} main={i === 0} /></div>
                <p className="hin mt-4 max-w-[46ch] text-[17px] leading-[1.55] text-paper/90 md:mt-5 md:text-[18px]" style={{ ["--i" as string]: 2 }}>{s.body}</p>
                <div className="hin hero-ctas mt-6 flex flex-wrap gap-3 md:mt-7" style={{ ["--i" as string]: 3 }}>{s.ctas}</div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Controls: a gear gate. Each gear is a slide; the current one fills as it runs. */}
      <div className="wrap pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-end justify-between pb-5 md:pb-6">
        <div className="gate pointer-events-auto flex items-center gap-1" role="tablist" aria-label="Choose slide">
          {SLIDES.map((s, i) => (
            <button key={s.key} role="tab" aria-selected={i === cur} aria-label={`Slide ${i + 1}: ${s.kicker}`} onClick={() => { go(i); setPaused(true); }} className={`gear relative grid h-11 w-11 place-items-center ${i === cur ? "is-on" : ""}`}>
              <span className="gear-fill absolute inset-[5px] rounded-full" style={{ animationDuration: `${i === 0 ? DUR + 3000 : DUR}ms`, animationPlayState: paused ? "paused" : "running" }} key={i === cur ? `on-${cur}` : "off"} />
              <span className="relative font-display text-[16px] font-semibold leading-none">{i + 1}</span>
            </button>
          ))}
        </div>
        <div className="pointer-events-auto flex gap-1.5">
          <button className="sqbtn" onClick={() => { go(cur - 1); setPaused(true); }} aria-label="Previous slide"><span aria-hidden="true">←</span></button>
          <button className="sqbtn" onClick={() => setPaused((p) => !p)} aria-label={paused ? "Play slides" : "Pause slides"}><span aria-hidden="true" className="text-[13px]">{paused ? "▶" : "❚❚"}</span></button>
          <button className="sqbtn" onClick={() => { go(cur + 1); setPaused(true); }} aria-label="Next slide"><span aria-hidden="true">→</span></button>
        </div>
      </div>
    </section>
  );
}
