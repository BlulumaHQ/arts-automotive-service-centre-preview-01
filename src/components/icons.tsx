import type { IconKey } from "@/lib/facts";

/** Dashboard-telltale style line icons, one per service. Drawn for this site, 48×48, stroke = currentColor. */
export function SvcIcon({ k, className = "" }: { k: IconKey; className?: string }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 3, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const body = (() => {
    switch (k) {
      case "engine": // check-engine silhouette
        return <path {...p} d="M8 20v12M8 26h5M13 18h5v-4h10v4h6l4 4h4v-3h3v14h-3v-3h-4l-5 6H18l-5-5v-11z" />;
      case "brake": // circle in brackets with !
        return (<g {...p}><circle cx="24" cy="24" r="11" /><path d="M9 13a17 17 0 0 0 0 22M39 13a17 17 0 0 1 0 22M24 17v9" /><circle cx="24" cy="31" r=".6" strokeWidth="3.4" /></g>);
      case "oil": // oil can with drip
        return (<g {...p}><path d="M6 20h6l3-3h7l3 3h6l11-5-9 12v6H12V24H6z" /><path d="M42 30c0 2-1.4 3.4-2.5 3.4S37 32 37 30s2.5-4 2.5-4 2.5 2 2.5 4z" /></g>);
      case "gears": // two meshing gears
        return (<g {...p}><circle cx="18" cy="20" r="6" /><path d="M18 8v4M18 28v4M6 20h4M26 20h4M9.5 11.5l2.8 2.8M23.7 25.7l2.8 2.8M9.5 28.5l2.8-2.8M23.7 14.3l2.8-2.8" /><circle cx="34" cy="34" r="4" /><path d="M34 26v3M34 39v3M26 34h3M39 34h3" /></g>);
      case "battery":
        return (<g {...p}><rect x="7" y="15" width="34" height="22" rx="2" /><path d="M13 15v-4h6v4M29 15v-4h6v4M13 26h6M29 26h6M32 23v6" /></g>);
      case "temp": // thermometer in waves
        return (<g {...p}><path d="M24 8v18" /><circle cx="24" cy="31" r="5" /><path d="M24 14h5M24 20h5M6 40c3-2.5 6-2.5 9 0s6 2.5 9 0 6-2.5 9 0 6 2.5 9 0" /></g>);
      case "shock": // coil spring
        return (<g {...p}><path d="M24 4v6M24 38v6M14 10h20M14 38h20M16 14l16 4-16 4 16 4-16 4 16 4" /></g>);
      case "exhaust": // muffler with puffs
        return (<g {...p}><rect x="5" y="18" width="24" height="13" rx="6.5" /><path d="M29 24.5h6" /><path d="M38 20a3 3 0 1 1 3 4 3 3 0 1 1-3 4" /></g>);
      case "snow":
        return (<g {...p}><path d="M24 6v36M8.4 15l31.2 18M8.4 33l31.2-18M19 9l5 5 5-5M19 39l5-5 5 5M9 21l7 3-2 7M39 27l-7-3 2-7" /></g>);
      case "wrench":
        return <path {...p} d="M30 6a10 10 0 0 0-9.4 13.4L7 33a4 4 0 0 0 0 5.6l2.4 2.4a4 4 0 0 0 5.6 0l13.6-13.6A10 10 0 0 0 42 18l-6 6-6-2-2-6 6-6c-1.2-2.6-1-4-4-4z" />;
    }
  })();
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      {body}
    </svg>
  );
}
