import { useEffect, useRef, useState, type FormEvent } from "react";
import { Hero } from "@/components/hero";
import { FakeLink } from "@/components/fake-link";
import { SvcIcon } from "@/components/icons";
import { Frame, frameDataUri } from "@/components/logo";
import { Magnetic, Tilt } from "@/components/parts/motion";
import { ABOUT, FACTS, PHOTOS, REVIEW, SERVICES } from "@/lib/facts";
import { useContact } from "@/lib/use-contact";

function useInView<T extends HTMLElement>(threshold = 0.25) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { el.classList.add("is-in"); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("is-in"); io.disconnect(); } }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return ref;
}

/** Number that rolls up like an odometer when it scrolls into view. */
function Odo({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(to);
  useEffect(() => {
    const el = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setV(0);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (t: number) => { const k = Math.min(1, (t - t0) / 1400); setV(Math.round(to * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return <span ref={ref} className="tabular-nums">{v}{suffix}</span>;
}

/* 1 · Readouts: four gauges under the hero */
function Readouts() {
  const ref = useInView<HTMLDivElement>(0.3);
  return (
    <section className="relative bg-panel text-paper">
      <div className="ticks-top" aria-hidden="true" />
      <div ref={ref} className="wrap readouts grid grid-cols-2 lg:grid-cols-4">
        <div className="ro" style={{ ["--i" as string]: 0 }}>
          <p className="ro-big"><Odo to={FACTS.years} suffix="+" /></p>
          <p className="ro-l">Years of good, honest repairs in Vancouver</p>
        </div>
        <div className="ro" style={{ ["--i" as string]: 1 }}>
          <img src={PHOTOS.badge.src} alt={PHOTOS.badge.alt} width={110} height={106} className="h-[64px] w-auto rounded-[3px] md:h-[76px]" loading="lazy" />
          <p className="ro-l">BCAA Approved Auto Repair Services</p>
        </div>
        <div className="ro" style={{ ["--i" as string]: 2 }}>
          <p className="ro-big ro-mid">Import <span className="text-amber">+</span><br />Domestic</p>
          <p className="ro-l">Complete automotive service</p>
        </div>
        <div className="ro" style={{ ["--i" as string]: 3 }}>
          <p className="ro-big ro-mid">Fixed<br /><span className="text-amber">once.</span></p>
          <p className="ro-l">We fix it right the first time</p>
        </div>
      </div>
    </section>
  );
}

/* 2 · Services: ten telltales on a light panel; the logo frame is the background pattern */
function Services() {
  const ref = useInView<HTMLDivElement>(0.1);
  return (
    <section id="services" className="relative overflow-hidden bg-paper py-20 text-night md:py-28">
      <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: frameDataUri("#2C6CB6", 0.07), backgroundSize: "120px 75px" }} />
      <div className="wrap relative">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <p className="kicker text-blue-d">What we fix</p>
            <h2 className="mt-3 text-[46px] leading-[0.95] md:text-[76px]">Every light on<br />the <span className="text-blue">dash.</span></h2>
          </div>
          <p className="max-w-[46ch] text-[18px] leading-[1.6] text-slate lg:justify-self-end">From a quick oil change to a transmission, Art's crew handles the whole car, import or domestic. Pick a service for the details, or just call and describe the noise.</p>
        </div>
        <div ref={ref} className="svc-grid mt-12 grid gap-px overflow-hidden rounded-[18px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-5 md:mt-16">
          {SERVICES.map((s, i) => (
            <FakeLink key={s.slug} href={s.href} className="svc group relative flex flex-row items-start gap-4 bg-white p-5 no-underline sm:flex-col sm:p-6 md:p-7" style={{ ["--i" as string]: i }}>
              <span className="svc-lamp grid h-12 w-12 shrink-0 place-items-center rounded-[14px] sm:h-14 sm:w-14"><SvcIcon k={s.icon} className="h-9 w-9" /></span>
              <span>
                <span className="block font-display text-[22px] font-semibold leading-tight">{s.title}</span>
                <span className="mt-1.5 block text-[16px] leading-[1.5] text-slate">{s.desc}</span>
              </span>
              <span className="svc-go mt-auto text-[15px] font-semibold text-blue-d max-sm:hidden">Details →</span>
            </FakeLink>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 3 · About Art: blue slab with the team, the storefront and the shop's own words */
function About() {
  return (
    <section className="arc-top relative overflow-hidden bg-blue py-20 text-white md:py-28">
      <Frame className="pointer-events-none absolute -right-[8%] top-[6%] w-[70%] opacity-[.09] md:w-[46%]" color="#ffffff" />
      <div className="wrap relative grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:items-center">
        <div className="relative">
          <Tilt max={6} className="block">
            <figure className="photo-card relative overflow-hidden rounded-[18px]">
              <img src={PHOTOS.team.src} alt={PHOTOS.team.alt} width={400} height={236} className="aspect-[400/236] w-full object-cover" loading="lazy" />
              <figcaption className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/75 to-transparent px-5 pb-4 pt-10 text-[16px]">Art and his crew</figcaption>
            </figure>
          </Tilt>
          <figure className="photo-card absolute -bottom-10 right-3 w-[46%] overflow-hidden rounded-[14px] border-4 border-blue md:-right-6 md:w-[42%]">
            <img src={PHOTOS.store.src} alt={PHOTOS.store.alt} width={338} height={249} className="aspect-[338/249] w-full object-cover" loading="lazy" />
          </figure>
        </div>
        <div className="max-lg:mt-8">
          <p className="kicker text-amber-l">About Art's</p>
          <h2 className="mt-3 text-[46px] leading-[0.95] md:text-[72px]">Try us once.<br /><span className="text-amber-l">That's usually enough.</span></h2>
          <div className="mt-6 space-y-4 text-[18px] leading-[1.65] text-white/92">
            {ABOUT.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Magnetic><a href={FACTS.phoneHref} className="btn btn-amber">Call {FACTS.phone}</a></Magnetic>
            <FakeLink href="/about" className="btn btn-line">More about Art's</FakeLink>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 4 · The review, from the old site, on the night panel */
function Review() {
  return (
    <section className="relative overflow-hidden bg-night py-20 text-paper md:py-28">
      <div className="speedlines pointer-events-none absolute inset-0 opacity-60" />
      <div className="wrap relative grid gap-8 lg:grid-cols-[220px_1fr]">
        <div className="flex items-start gap-3 lg:flex-col">
          <span className="tell is-lit is-green grid h-14 w-14 place-items-center" aria-hidden="true">
            <svg viewBox="0 0 48 48" className="h-8 w-8"><path d="M10 25l9 9 19-20" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
          <p className="kicker pt-4 text-[#9FB4D4] lg:pt-2">From a customer</p>
        </div>
        <figure>
          <blockquote className="font-display text-[26px] font-medium leading-[1.35] md:text-[34px]">
            “{REVIEW.quote}”
          </blockquote>
          <figcaption className="mt-6 text-[17px] text-[#9FB4D4]">— {REVIEW.who}</figcaption>
        </figure>
      </div>
    </section>
  );
}

/* 5 · Estimate form + where to find the shop */
function Estimate() {
  const { state, send } = useContact();
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const service = String(f.get("service") || "");
    const vehicle = String(f.get("vehicle") || "");
    send({
      name: f.get("name"), email: f.get("email"), phone: f.get("phone"), company_website: f.get("company_website"),
      message: `${service ? `Service: ${service}\n` : ""}${vehicle ? `Vehicle: ${vehicle}\n` : ""}\n${f.get("message")}`,
    });
  };
  return (
    <section id="estimate" className="relative overflow-hidden bg-paper py-20 text-night md:py-28">
      <div className="wrap relative grid gap-10 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <p className="kicker text-blue-d">Estimates</p>
          <h2 className="mt-3 text-[46px] leading-[0.95] md:text-[72px]">Tell us what<br />it's <span className="text-blue">doing.</span></h2>
          <p className="mt-5 max-w-[44ch] text-[18px] leading-[1.6] text-slate">Describe the noise, the light or the job, and we'll get back to you with an estimate. In a hurry? Call the shop.</p>
          <div className="visit mt-8 rounded-[18px] bg-night p-6 text-paper md:p-8">
            <a href={FACTS.phoneHref} className="block font-display text-[40px] font-semibold leading-none no-underline hover:text-amber md:text-[48px]">{FACTS.phone}</a>
            <a href={FACTS.maps} target="_blank" rel="noopener" className="mt-4 block text-[18px] leading-[1.5] no-underline hover:text-amber">{FACTS.street}<br />{FACTS.city}</a>
            <p className="mt-5 text-[16px] text-[#9FB4D4]">We accept {FACTS.payments.join(", ").replace(/, (?=[^,]*$)/, " and ")}.</p>
          </div>
        </div>
        <form onSubmit={submit} className="form rounded-[18px] border border-line bg-white p-6 md:p-9" noValidate={false}>
          {state === "done" ? (
            <div className="grid min-h-[420px] place-items-center text-center" role="status">
              <div>
                <span className="tell is-lit is-green mx-auto grid h-16 w-16 place-items-center"><svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true"><path d="M10 25l9 9 19-20" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
                <p className="mt-5 font-display text-[32px] font-semibold">Thanks, we've got it.</p>
                <p className="mt-2 text-[17px] text-slate">We'll get back to you soon. Need it sooner? Call {FACTS.phone}.</p>
              </div>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="field"><span>Name</span><input name="name" required autoComplete="name" /></label>
              <label className="field"><span>Phone</span><input name="phone" type="tel" autoComplete="tel" /></label>
              <label className="field sm:col-span-2"><span>Email</span><input name="email" type="email" required autoComplete="email" /></label>
              <label className="field"><span>Service</span>
                <select name="service" defaultValue="">
                  <option value="">Not sure yet</option>
                  {SERVICES.map((s) => <option key={s.slug}>{s.title}</option>)}
                  <option>Other</option>
                </select>
              </label>
              <label className="field"><span>Vehicle (year, make, model)</span><input name="vehicle" /></label>
              <label className="field sm:col-span-2"><span>What's it doing?</span><textarea name="message" rows={4} required /></label>
              <input name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
              <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
                <button className="btn btn-blue" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Request an estimate"}</button>
                {state === "error" && <p className="text-[16px] text-[#B42318]" role="alert">That didn't send. Please call {FACTS.phone}.</p>}
              </div>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

export function Home() {
  return (
    <>
      <Hero />
      <Readouts />
      <Services />
      <div className="bg-paper"><About /></div>
      <Review />
      <Estimate />
    </>
  );
}
