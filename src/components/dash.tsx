import { useEffect, useRef, useState } from "react";
import { SvcIcon } from "@/components/icons";
import { SERVICES, type Service } from "@/lib/facts";

/**
 * Concept A "the dash": an instrument cluster. The tachometer follows the cursor (left = idle,
 * right = redline), the speedometer catches up behind it. Below sit six telltale lights; tapping one
 * lights it and the centre display says what it usually means and which service fixes it.
 * When nobody touches it, the needles sweep once (like a key-on self-test) and the lights take turns.
 */
const LIGHTS = ["engine", "brakes", "oil", "electrical", "cooling", "ac"]
  .map((s) => SERVICES.find((x) => x.slug === s)!) as Service[];

const MEANS: Record<string, string> = {
  engine: "Check engine light: the engine computer has logged a fault. We read the code and find the cause.",
  brakes: "Brake light: low fluid, worn pads or a parking brake still on. Brakes aren't a wait-and-see job.",
  oil: "Oil light: low oil pressure. Pull over safely, then get the oil and filter checked.",
  electrical: "Battery light: the charging system isn't keeping up. Battery, alternator or wiring.",
  cooling: "Temperature light: the engine is running hot. Radiator, coolant, hoses or thermostat.",
  ac: "No cold air? A/C systems lose charge and parts wear. We service and repair them.",
};

// gauge geometry (viewBox 0 0 1000 520)
const A0 = -225, A1 = 45; // sweep from lower-left round to lower-right (270°)
const rad = (d: number) => (d * Math.PI) / 180;
const pt = (cx: number, cy: number, r: number, deg: number) => [cx + r * Math.cos(rad(deg)), cy + r * Math.sin(rad(deg))];

function Ticks({ cx, cy, r, n, major, labels, red }: { cx: number; cy: number; r: number; n: number; major: number; labels: string[]; red?: number }) {
  const out = [];
  for (let i = 0; i <= n; i++) {
    const a = A0 + ((A1 - A0) * i) / n;
    const isMaj = i % major === 0;
    const [x1, y1] = pt(cx, cy, r, a);
    const [x2, y2] = pt(cx, cy, r - (isMaj ? 26 : 12), a);
    const hot = red !== undefined && i >= red;
    out.push(<line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={hot ? "#FF5A47" : "#E8EEF6"} strokeWidth={isMaj ? 5 : 2.5} strokeLinecap="round" opacity={isMaj ? 1 : 0.7} />);
    if (isMaj) {
      const [tx, ty] = pt(cx, cy, r - 52, a);
      out.push(<text key={`t${i}`} x={tx} y={ty + 9} textAnchor="middle" className="dash-num" fill={hot ? "#FF7A6A" : "#E8EEF6"}>{labels[i / major]}</text>);
    }
  }
  return <g>{out}</g>;
}

export function Dash({ compact = false }: { compact?: boolean }) {
  const host = useRef<HTMLDivElement>(null);
  const tachN = useRef<SVGGElement>(null);
  const speedN = useRef<SVGGElement>(null);
  const [lit, setLit] = useState<string>("engine");
  const touched = useRef(false);

  // needles
  useEffect(() => {
    const el = host.current!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    let target = 0.12, rpm = 0, spd = 0, raf = 0, t0 = performance.now(), sweep = !reduce;
    const set = () => {
      tachN.current?.setAttribute("transform", `rotate(${A0 + (A1 - A0) * rpm} 270 270)`);
      speedN.current?.setAttribute("transform", `rotate(${A0 + (A1 - A0) * spd} 730 270)`);
    };
    if (reduce) { rpm = 0.12; spd = 0; set(); return; }
    const host2 = el.closest("section") ?? el;
    const move = (e: PointerEvent) => {
      const b = host2.getBoundingClientRect();
      target = Math.min(0.97, Math.max(0.1, (e.clientX - b.left) / b.width));
      touched.current = true; sweep = false;
    };
    const leave = () => { target = 0.12; };
    if (fine) { host2.addEventListener("pointermove", move as EventListener); host2.addEventListener("pointerleave", leave); }
    const tick = (t: number) => {
      const s = (t - t0) / 1000;
      if (sweep) {
        // key-on self test: needles to the stop and back, then idle
        const k = s < 0.9 ? s / 0.9 : s < 1.8 ? 1 - (s - 0.9) / 0.9 : 0;
        target = 0.12 + 0.85 * Math.sin((k * Math.PI) / 2);
        if (s > 1.8) sweep = false;
      } else if (!touched.current || !fine) {
        target = 0.12 + 0.02 * Math.sin(s * 9) + (fine ? 0 : 0.18 + 0.16 * Math.sin(s * 0.7));
      }
      rpm += (target - rpm) * 0.12;
      const spdTarget = Math.max(0, (rpm - 0.12) * 1.15);
      spd += (spdTarget - spd) * 0.025;
      set();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); host2.removeEventListener("pointermove", move as EventListener); host2.removeEventListener("pointerleave", leave); };
  }, []);

  // lights take turns until someone picks one
  const picked = useRef(false);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (picked.current) return;
      setLit((cur) => LIGHTS[(LIGHTS.findIndex((l) => l.slug === cur) + 1) % LIGHTS.length].slug);
    }, 2600);
    return () => window.clearInterval(id);
  }, []);

  const cur = LIGHTS.find((l) => l.slug === lit)!;
  return (
    <div ref={host} className={`dash relative ${compact ? "is-compact" : ""}`}>
      <div className="relative">
      <svg viewBox="0 0 1000 620" className="relative block h-auto w-full" aria-hidden="true">
        <defs>
          <radialGradient id="dg" cx="50%" cy="45%" r="60%"><stop offset="0" stopColor="#1C3256" /><stop offset="1" stopColor="#0A1426" /></radialGradient>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" /></filter>
        </defs>
        {/* binnacle */}
        <path d="M30 290C30 110 170 22 330 22h340c160 0 300 88 300 268v210c0 60-40 100-100 100H130c-60 0-100-40-100-100z" fill="#08101E" stroke="#21385E" strokeWidth="3" />
        {[270, 730].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy={270} r={222} fill="url(#dg)" stroke="#2C6CB6" strokeWidth="4" />
            <circle cx={cx} cy={270} r={206} fill="none" stroke="#2C6CB6" strokeOpacity=".35" strokeWidth="1.5" />
          </g>
        ))}
        <Ticks cx={270} cy={270} r={196} n={28} major={4} labels={["0", "1", "2", "3", "4", "5", "6", "7"]} red={24} />
        <Ticks cx={730} cy={270} r={196} n={32} major={4} labels={["0", "20", "40", "60", "80", "100", "120", "140", "160"]} />
        <text x={270} y={372} textAnchor="middle" className="dash-cap" fill="#9FB4D4">RPM × 1000</text>
        <text x={730} y={372} textAnchor="middle" className="dash-cap" fill="#9FB4D4">KM/H</text>
        {/* needles */}
        <g ref={tachN} transform={`rotate(${A0} 270 270)`}>
          <path d="M270 262L452 268.5Q458 270 452 271.5L270 278z" fill="#FFB21A" />
          <path d="M270 262L452 268.5Q458 270 452 271.5L270 278z" fill="#FFB21A" filter="url(#glow)" opacity=".55" />
        </g>
        <g ref={speedN} transform={`rotate(${A0} 730 270)`}>
          <path d="M730 262L912 268.5Q918 270 912 271.5L730 278z" fill="#FFB21A" />
        </g>
        {[270, 730].map((cx) => <circle key={cx} cx={cx} cy={270} r={26} fill="#0A1426" stroke="#2C6CB6" strokeWidth="4" />)}
      </svg>

      {/* telltale lights: real buttons */}
      <div className="dash-lights absolute inset-x-[14%] bottom-[4%] flex justify-between" role="group" aria-label="Warning lights: pick one">
        {LIGHTS.map((l) => (
          <button
            key={l.slug}
            type="button"
            aria-pressed={lit === l.slug}
            aria-label={`${l.title}: what this light means`}
            onClick={() => { picked.current = true; setLit(l.slug); }}
            className={`tell grid h-11 w-11 place-items-center md:h-14 md:w-14 ${lit === l.slug ? `is-lit ${l.slug === "brakes" || l.slug === "oil" ? "is-red" : ""}` : ""}`}
          >
            <SvcIcon k={l.icon} className="h-7 w-7 md:h-9 md:w-9" />
          </button>
        ))}
      </div>
      </div>

      <p className="dash-means mx-auto mt-3 max-md:hidden max-w-[54ch] text-center text-[16px] leading-[1.5] text-[#C9D6EA] md:mt-4" aria-live="polite">
        <strong className="mr-2 font-display text-[18px] font-semibold uppercase tracking-[.08em] text-amber">{cur.title}</strong>
        {MEANS[cur.slug]}
      </p>
    </div>
  );
}
