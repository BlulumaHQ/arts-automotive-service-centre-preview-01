import { ARTS, BAND, FRAME, LOGO_BLUE, LOGO_INK, LOGO_VB, SVC } from "@/lib/logo-paths";

type Props = { className?: string; mono?: string; animate?: boolean; title?: string };

/**
 * The client's logo, traced 1:1 from their PNG (src/lib/logo-paths.ts). Never redrawn.
 * mono = one colour for everything (reversed logo on dark). animate = header logo animation:
 * the frame draws in, ART'S drops letter by letter, the band slides through, SERVICE CENTRE types on.
 */
export function Logo({ className = "", mono, animate = false, title = "Art's Automotive Service Centre" }: Props) {
  const blue = mono ?? LOGO_BLUE;
  const ink = mono ?? LOGO_INK;
  return (
    <svg viewBox={LOGO_VB} className={`${className} ${animate ? "lg-in" : ""}`} role="img" aria-label={title}>
      <g className="lg-frame" fill={ink}>
        {FRAME.map((d, i) => <path key={i} d={d} style={{ ["--i" as string]: i }} />)}
      </g>
      <g className="lg-arts" fill={blue}>
        {ARTS.map((d, i) => <path key={i} d={d} className="lg-l" style={{ ["--i" as string]: i }} />)}
      </g>
      <path className="lg-band" d={BAND} fill={blue} fillRule="evenodd" />
      <g className="lg-svc" fill={ink}>
        {SVC.map((d, i) => <path key={i} d={d} className="lg-c" style={{ ["--i" as string]: i }} />)}
      </g>
    </svg>
  );
}

/** Just the bracket frame from the logo: used as the brand motif (pattern, giant mark, bullets). */
export function Frame({ className = "", color = "currentColor" }: { className?: string; color?: string }) {
  return (
    <svg viewBox={LOGO_VB} className={className} aria-hidden="true">
      <g fill={color}>{FRAME.map((d, i) => <path key={i} d={d} />)}</g>
    </svg>
  );
}

/** Data URI of the frame, for CSS background patterns. */
export function frameDataUri(color: string, opacity = 1) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${LOGO_VB}"><g fill="${color}" fill-opacity="${opacity}">${FRAME.map((d) => `<path d="${d}"/>`).join("")}</g></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

/** Data URI of the blue band alone (without letters), for small bullets. */
export function bandDataUri(color: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 340 1740 310"><path fill="${color}" fill-rule="evenodd" d="${BAND}"/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}
