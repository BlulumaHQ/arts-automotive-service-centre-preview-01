import { Link } from "@tanstack/react-router";
import { SvcIcon } from "@/components/icons";
import { FACTS } from "@/lib/facts";

// 404: the check-engine light for pages. The needle rests on zero.
export function NotFound() {
  return (
    <section className="relative overflow-hidden bg-night text-paper">
      <div className="speedlines pointer-events-none absolute inset-0" />
      <div className="wrap relative grid items-center gap-12 py-16 md:grid-cols-[1.1fr_1fr] md:py-24">
        <div>
          <p className="kicker text-amber">Error 404</p>
          <h1 className="mt-4 text-[60px] leading-[0.92] md:text-[104px]">Check page <span className="text-amber">light.</span></h1>
          <p className="mt-6 max-w-[44ch] text-[18px] text-paper/85">The page you were looking for isn't here. Head back to the homepage, or call <a href={FACTS.phoneHref} className="text-paper underline">{FACTS.phone}</a> and talk to a person.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/" className="btn btn-amber">Back to the homepage</Link>
            <a href={FACTS.phoneHref} className="btn btn-line">Call the shop</a>
          </div>
        </div>
        <div className="nf-dial relative mx-auto aspect-square w-[min(80vw,420px)]" aria-hidden="true">
          <svg viewBox="0 0 200 200" className="h-full w-full">
            <circle cx="100" cy="100" r="92" fill="#0F1F3A" stroke="#2C6CB6" strokeWidth="3" />
            {Array.from({ length: 9 }, (_, i) => {
              const a = ((-225 + i * 33.75) * Math.PI) / 180;
              return <line key={i} x1={100 + 82 * Math.cos(a)} y1={100 + 82 * Math.sin(a)} x2={100 + 70 * Math.cos(a)} y2={100 + 70 * Math.sin(a)} stroke="#E8EEF6" strokeWidth="3" strokeLinecap="round" />;
            })}
            <text x="100" y="150" textAnchor="middle" fill="#9FB4D4" style={{ font: "600 13px var(--font-display)", letterSpacing: ".1em" }}>404</text>
            <g className="nf-needle"><path d="M100 95L42 158L105 104z" fill="#FFB21A" /></g>
            <circle cx="100" cy="100" r="10" fill="#0A1426" stroke="#2C6CB6" strokeWidth="3" />
          </svg>
          <span className="tell is-lit absolute left-1/2 top-[28%] grid h-14 w-14 -translate-x-1/2 place-items-center"><SvcIcon k="engine" className="h-9 w-9" /></span>
        </div>
      </div>
    </section>
  );
}
